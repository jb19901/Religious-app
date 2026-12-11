import { useCallback, useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../core/supabase';
import { dayKey } from '../core/dates';
import type { EditionId } from './edition';

export type Member = { id: string; name: string; checkedIn: boolean; me: boolean };
export type Intention = { id: string; who: string; text: string; prayed: number; iPrayed: boolean; mine: boolean };
export type CircleView = { id: string; name: string; code: string; members: Member[]; intentions: Intention[] };

const sb = () => { if (!supabase) throw new Error('Circles are not connected yet'); return supabase; };
const fail = (e: { message: string } | null) => { if (e) throw new Error(friendly(e.message)); };
function friendly(m: string) {
  if (m.includes('circle full')) return 'That circle already has 10 people.';
  if (m.includes('code not found')) return "We couldn't find a circle with that code.";
  if (m.toLowerCase().includes('token has expired') || m.toLowerCase().includes('invalid')) return 'That code didn\'t work. Check it, or ask for a new one.';
  return m;
}

// ---------- Sign-in: email + 6-digit code (no passwords). Apple/Google sign-in come with store builds.
export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(!supabase);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  return { session, ready };
}
export async function sendCode(email: string) {
  const { error } = await sb().auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: true } });
  fail(error);
}
export async function verifyCode(email: string, code: string, name: string) {
  const { data, error } = await sb().auth.verifyOtp({ email: email.trim(), token: code.trim(), type: 'email' });
  fail(error);
  if (data.user && name.trim()) {
    fail((await sb().from('profiles').upsert({ id: data.user.id, display_name: name.trim().slice(0, 40) })).error);
  }
}
export const signOut = () => sb().auth.signOut();

// ---------- Circles
export async function createCircle(edition: EditionId, name: string) {
  fail((await sb().rpc('create_circle', { p_edition: edition, p_name: name.trim().slice(0, 40) })).error);
}
export async function joinCircle(edition: EditionId, code: string) {
  fail((await sb().rpc('join_circle', { p_code: code, p_edition: edition })).error);
}
export async function leaveCircle(circleId: string, me: string) {
  fail((await sb().from('circle_members').delete().eq('circle_id', circleId).eq('user_id', me)).error);
}

export async function loadCircle(edition: EditionId, me: string): Promise<CircleView | null> {
  const s = sb();
  const { data: circles, error } = await s.from('circles').select('id, name, invite_code').eq('edition', edition).order('created_at').limit(1);
  fail(error);
  const c = circles?.[0];
  if (!c) return null;
  const today = dayKey(new Date());
  const [mem, chk, ints] = await Promise.all([
    s.from('circle_members').select('user_id, joined_at').eq('circle_id', c.id).order('joined_at'),
    s.from('checkins').select('user_id').eq('circle_id', c.id).eq('day', today),
    s.from('intentions').select('id, user_id, body, created_at, intention_prayers(user_id)').eq('circle_id', c.id).order('created_at', { ascending: false }).limit(30),
  ]);
  fail(mem.error); fail(chk.error); fail(ints.error);
  const ids = (mem.data ?? []).map((m) => m.user_id);
  const { data: profs, error: pe } = await s.from('profiles').select('id, display_name').in('id', ids);
  fail(pe);
  const nameOf = (id: string) => (id === me ? 'You' : profs?.find((p) => p.id === id)?.display_name ?? 'Friend');
  const checked = new Set((chk.data ?? []).map((x) => x.user_id));
  return {
    id: c.id, name: c.name, code: c.invite_code,
    members: ids.map((id) => ({ id, name: nameOf(id), checkedIn: checked.has(id), me: id === me })).sort((a, b) => Number(b.me) - Number(a.me)),
    intentions: (ints.data ?? []).map((i: any) => ({
      id: i.id, who: nameOf(i.user_id), text: i.body, mine: i.user_id === me,
      prayed: (i.intention_prayers ?? []).length, iPrayed: (i.intention_prayers ?? []).some((p: any) => p.user_id === me),
    })),
  };
}

export async function setCheckIn(circleId: string, me: string, on: boolean) {
  const day = dayKey(new Date());
  const q = sb().from('checkins');
  fail((on ? await q.upsert({ circle_id: circleId, user_id: me, day }) : await q.delete().match({ circle_id: circleId, user_id: me, day })).error);
}
export async function shareIntention(circleId: string, me: string, text: string) {
  fail((await sb().from('intentions').insert({ circle_id: circleId, user_id: me, body: text.trim().slice(0, 300) })).error);
}
export async function setPrayed(intentionId: string, me: string, on: boolean) {
  const q = sb().from('intention_prayers');
  fail((on ? await q.upsert({ intention_id: intentionId, user_id: me }) : await q.delete().match({ intention_id: intentionId, user_id: me })).error);
}

/** Loads the person's circle and refreshes it every minute while the tab is open. */
export function useCircle(edition: EditionId, me: string | undefined) {
  const [circle, setCircle] = useState<CircleView | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const refresh = useCallback(async () => {
    if (!me) return;
    try { setCircle(await loadCircle(edition, me)); setError(null); } catch (e: any) { setError(e.message); }
  }, [edition, me]);
  useEffect(() => { refresh(); const i = setInterval(refresh, 60000); return () => clearInterval(i); }, [refresh]);
  return { circle, error, refresh };
}
