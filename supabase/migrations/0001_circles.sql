-- Real circles for Rosary Hours and Salah Circle (one Supabase project serves both apps).
-- Privacy: the server only holds what a circle needs. Prayer logs and streaks stay on the phone.

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 40),
  created_at timestamptz not null default now()
);

create table public.circles (
  id uuid primary key default gen_random_uuid(),
  edition text not null check (edition in ('catholic', 'muslim')),
  name text not null check (char_length(name) between 1 and 40),
  invite_code text not null unique,
  created_by uuid not null references auth.users on delete cascade,
  created_at timestamptz not null default now()
);

create table public.circle_members (
  circle_id uuid not null references public.circles on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (circle_id, user_id)
);

-- One row per member per day they checked in. Only a yes, never what they did.
create table public.checkins (
  circle_id uuid not null references public.circles on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  day date not null,
  created_at timestamptz not null default now(),
  primary key (circle_id, user_id, day)
);

create table public.intentions (
  id uuid primary key default gen_random_uuid(),
  circle_id uuid not null references public.circles on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  body text not null check (char_length(body) between 1 and 300),
  created_at timestamptz not null default now()
);

create table public.intention_prayers (
  intention_id uuid not null references public.intentions on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  primary key (intention_id, user_id)
);

create index on public.circle_members (user_id);
create index on public.checkins (circle_id, day);
create index on public.intentions (circle_id, created_at desc);

-- Is the signed-in person in this circle? (security definer avoids recursive policy checks)
create function public.is_member(c uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from circle_members where circle_id = c and user_id = auth.uid());
$$;

alter table public.profiles enable row level security;
alter table public.circles enable row level security;
alter table public.circle_members enable row level security;
alter table public.checkins enable row level security;
alter table public.intentions enable row level security;
alter table public.intention_prayers enable row level security;

-- Profiles: you manage your own; you can see the names of people who share a circle with you.
create policy "own profile" on public.profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy "circle mates' names" on public.profiles for select using (
  exists (select 1 from circle_members a join circle_members b on a.circle_id = b.circle_id
          where a.user_id = auth.uid() and b.user_id = profiles.id));

-- Circles and members: visible to members only. Creating and joining go through the functions below.
create policy "members see circle" on public.circles for select using (public.is_member(id));
create policy "members see members" on public.circle_members for select using (public.is_member(circle_id));
create policy "leave a circle" on public.circle_members for delete using (user_id = auth.uid());

create policy "members see check-ins" on public.checkins for select using (public.is_member(circle_id));
create policy "check in yourself" on public.checkins for insert with check (user_id = auth.uid() and public.is_member(circle_id));
create policy "undo own check-in" on public.checkins for delete using (user_id = auth.uid());

create policy "members see intentions" on public.intentions for select using (public.is_member(circle_id));
create policy "share an intention" on public.intentions for insert with check (user_id = auth.uid() and public.is_member(circle_id));
create policy "delete own intention" on public.intentions for delete using (user_id = auth.uid());

create policy "members see prayers" on public.intention_prayers for select using (
  exists (select 1 from intentions i where i.id = intention_id and public.is_member(i.circle_id)));
create policy "pray for an intention" on public.intention_prayers for insert with check (
  user_id = auth.uid() and exists (select 1 from intentions i where i.id = intention_id and public.is_member(i.circle_id)));
create policy "unpray" on public.intention_prayers for delete using (user_id = auth.uid());

-- Create a circle and join it. Invite codes are 6 letters/digits without look-alikes (0/O, 1/I).
create function public.create_circle(p_edition text, p_name text) returns public.circles
language plpgsql security definer set search_path = public as $$
declare c circles; code text; alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  loop
    code := '';
    for i in 1..6 loop code := code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1); end loop;
    exit when not exists (select 1 from circles where invite_code = code);
  end loop;
  insert into circles (edition, name, invite_code, created_by) values (p_edition, p_name, code, auth.uid()) returning * into c;
  insert into circle_members (circle_id, user_id) values (c.id, auth.uid());
  return c;
end $$;

-- Join with an invite code. Circles hold 2 to 10 people (Jack, 11 Dec 2026).
create function public.join_circle(p_code text, p_edition text) returns public.circles
language plpgsql security definer set search_path = public as $$
declare c circles;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select * into c from circles where invite_code = upper(trim(p_code)) and edition = p_edition for update;
  if c.id is null then raise exception 'code not found'; end if;
  if exists (select 1 from circle_members where circle_id = c.id and user_id = auth.uid()) then return c; end if;
  if (select count(*) from circle_members where circle_id = c.id) >= 10 then raise exception 'circle full'; end if;
  insert into circle_members (circle_id, user_id) values (c.id, auth.uid());
  return c;
end $$;

revoke all on function public.create_circle(text, text) from public, anon;
revoke all on function public.join_circle(text, text) from public, anon;
grant execute on function public.create_circle(text, text) to authenticated;
grant execute on function public.join_circle(text, text) to authenticated;
