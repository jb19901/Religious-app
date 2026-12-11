import { Tap } from '../core/haptics';
import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Share, ActivityIndicator } from 'react-native';
import { supabase } from '../core/supabase';
import * as api from './circles';
import { Card, H1, H2, Body, Button, Label, Sprig, Blossom, useTheme, Pill } from '../core/ui';
import { sans } from '../core/theme';
import { useStored } from '../core/storage';
import { dayKey } from '../core/dates';
import { useEdition } from './edition';
import { useSubscribed } from './useLog';
import { Paywall } from './Paywall';

// Circles hold 2 to 10 people (Jack, 11 Dec 2026).
export const CIRCLE_MIN = 2, CIRCLE_MAX = 10;

export function CircleScreen() {
  const [sub] = useSubscribed();
  if (!sub) return <Paywall />;
  return supabase ? <RealCircle /> : <SampleCircle />;
}

// ---------------------------------------------------------------- real circles (Supabase)

function Field(props: React.ComponentProps<typeof TextInput>) {
  const t = useTheme();
  return <TextInput placeholderTextColor={t.muted} autoCorrect={false} {...props} style={[{ marginTop: 10, borderWidth: 1, borderColor: t.line, borderRadius: 14, padding: 12, fontFamily: sans, fontSize: 15, color: t.ink, backgroundColor: t.bg }, props.style as any]} />;
}

function useBusy() {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const run = async (f: () => Promise<void>) => {
    setBusy(true); setErr(null);
    try { await f(); } catch (e: any) { setErr(e.message ?? 'Something went wrong. Please try again.'); }
    setBusy(false);
  };
  return { busy, err, run };
}

function ErrorLine({ text }: { text: string | null }) {
  return text ? <Body style={{ color: '#A0463C', fontSize: 13, marginTop: 8 }}>{text}</Body> : null;
}

function SignIn() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [sent, setSent] = useState(false);
  const { busy, err, run } = useBusy();
  return (
    <Card>
      <H2>Join your circle</H2>
      <Body muted style={{ fontSize: 14 }}>Circles need a simple account so friends can see you checked in. We'll email you a 6-digit code: no password.</Body>
      {!sent ? (
        <>
          <Field value={name} onChangeText={setName} placeholder="Your first name (shown to your circle)" autoCapitalize="words" />
          <Field value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" autoCapitalize="none" />
          <Button style={{ marginTop: 14 }} title={busy ? 'Sending…' : 'Email me a code'} onPress={() => name.trim() && email.includes('@') && run(async () => { await api.sendCode(email); setSent(true); })} />
        </>
      ) : (
        <>
          <Body style={{ marginTop: 10 }}>We sent a code to {email}.</Body>
          <Field value={code} onChangeText={setCode} placeholder="6-digit code" keyboardType="number-pad" maxLength={6} />
          <Button style={{ marginTop: 14 }} title={busy ? 'Checking…' : 'Sign in'} onPress={() => run(() => api.verifyCode(email, code, name))} />
          <Button small kind="ghost" style={{ marginTop: 10, alignSelf: 'center' }} title="Use a different email" onPress={() => { setSent(false); setCode(''); }} />
        </>
      )}
      <ErrorLine text={err} />
    </Card>
  );
}

function StartOrJoin({ onDone }: { onDone: () => void }) {
  const ed = useEdition();
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const { busy, err, run } = useBusy();
  return (
    <View>
      <Card>
        <H2>Start a circle</H2>
        <Body muted style={{ fontSize: 14 }}>A private group of {CIRCLE_MIN} to {CIRCLE_MAX} people who encourage each other. You'll get a code to share.</Body>
        <Field value={name} onChangeText={setName} placeholder={ed.id === 'catholic' ? 'Circle name, e.g. Morning Light' : 'Circle name, e.g. Fajr Friends'} />
        <Button style={{ marginTop: 14 }} title={busy ? 'Creating…' : 'Create circle'} onPress={() => name.trim() && run(async () => { await api.createCircle(ed.id, name); onDone(); })} />
      </Card>
      <Card>
        <H2>Join with a code</H2>
        <Field value={code} onChangeText={(v) => setCode(v.toUpperCase())} placeholder="6-letter code from a friend" autoCapitalize="characters" maxLength={6} />
        <Button kind="soft" style={{ marginTop: 14 }} title={busy ? 'Joining…' : 'Join circle'} onPress={() => code.trim().length === 6 && run(async () => { await api.joinCircle(ed.id, code); onDone(); })} />
      </Card>
      <ErrorLine text={err} />
    </View>
  );
}

function RealCircle() {
  const t = useTheme();
  const ed = useEdition();
  const { session, ready } = api.useSession();
  const me = session?.user.id;
  const { circle, error, refresh } = api.useCircle(ed.id, me);
  const [draft, setDraft] = useState('');
  const { busy, err, run } = useBusy();
  if (!ready) return <ActivityIndicator style={{ marginTop: 40 }} color={t.primary} />;
  if (!session || !me) return <SignIn />;
  if (circle === undefined) return error ? <Card><ErrorLine text={error} /><Button small kind="soft" title="Try again" onPress={refresh} /></Card> : <ActivityIndicator style={{ marginTop: 40 }} color={t.primary} />;
  if (circle === null) return <StartOrJoin onDone={refresh} />;

  const mine = circle.members.find((m) => m.me);
  const left = CIRCLE_MAX - circle.members.length;
  const act = (f: () => Promise<void>) => run(async () => { await f(); await refresh(); });
  const invite = () => Share.share({ message: `Join my ${ed.name} circle "${circle.name}". Get the ${ed.name} app and enter code ${circle.code} in the Circle tab.` }).catch(() => {});
  return (
    <View>
      <Card tint={t.primarySoft} style={{ paddingTop: 24 }}>
        <Sprig style={{ right: -6, top: -10 }} />
        <Label>Your circle</Label>
        <H1 style={{ fontSize: 24, paddingRight: 80 }}>{circle.name}</H1>
        <Body muted style={{ marginTop: 4 }}>{circle.members.length} of {CIRCLE_MAX} members · private · invite only</Body>
        <View style={{ flexDirection: 'row', marginTop: 16, gap: 10, flexWrap: 'wrap' }}>
          {circle.members.map((m) => <Avatar key={m.id} name={m.name} checkedIn={m.checkedIn} />)}
        </View>
        <Button style={{ marginTop: 16 }} title={mine?.checkedIn ? 'Checked in today ✓' : ed.circle.checkInLabel} kind={mine?.checkedIn ? 'soft' : 'primary'} onPress={() => act(() => api.setCheckIn(circle.id, me, !mine?.checkedIn))} />
        <Body muted style={{ fontSize: 12, marginTop: 8, textAlign: 'center' }}>Your circle only sees that you checked in, never your full log.</Body>
        {left > 0
          ? <Button small kind="ghost" style={{ marginTop: 12, alignSelf: 'center' }} title={`Invite with code ${circle.code} · ${left} place${left === 1 ? '' : 's'} left`} onPress={invite} />
          : <Body muted style={{ textAlign: 'center', marginTop: 12 }}>Circle is full ({CIRCLE_MAX} people)</Body>}
        {circle.members.length < CIRCLE_MIN ? <Body muted style={{ fontSize: 12, textAlign: 'center', marginTop: 6 }}>Invite at least one person to get started.</Body> : null}
        <ErrorLine text={err} />
      </Card>

      <Card>
        <H2>{ed.circle.intentionWord}</H2>
        {circle.intentions.length === 0 ? <Body muted style={{ fontSize: 14 }}>Nothing shared yet. Be the first.</Body> : null}
        {circle.intentions.map((it) => (
          <View key={it.id} style={{ paddingVertical: 12, borderBottomWidth: 1, borderColor: t.line }}>
            <Text style={{ fontFamily: sans, fontSize: 12, color: t.muted }}>{it.who}</Text>
            <Body style={{ marginVertical: 4 }}>{it.text}</Body>
            <Tap onPress={() => act(() => api.setPrayed(it.id, me, !it.iPrayed))} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Blossom size={18} opacity={it.iPrayed ? 1 : 0.35} />
              <Text style={{ fontFamily: sans, fontSize: 13, color: it.iPrayed ? t.primary : t.muted, fontWeight: '600' }}>{it.iPrayed ? 'You prayed for this' : 'I prayed for this'} · {it.prayed}</Text>
            </Tap>
          </View>
        ))}
        <Field value={draft} onChangeText={setDraft} placeholder="Share an intention with your circle…" maxLength={300} />
        <Button small kind="soft" style={{ marginTop: 10, alignSelf: 'flex-end' }} title={busy ? 'Sharing…' : 'Share'} onPress={() => draft.trim() && act(async () => { await api.shareIntention(circle.id, me, draft); setDraft(''); })} />
      </Card>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 10, marginBottom: 20 }}>
        <Button small kind="ghost" title="Leave circle" onPress={() => act(() => api.leaveCircle(circle.id, me))} />
        <Button small kind="ghost" title="Sign out" onPress={() => { api.signOut(); }} />
      </View>
    </View>
  );
}

function Avatar({ name, checkedIn }: { name: string; checkedIn: boolean }) {
  const t = useTheme();
  return (
    <View style={{ alignItems: 'center', width: 62 }}>
      <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: checkedIn ? t.primary : '#fff', borderWidth: 2, borderColor: checkedIn ? t.gold : t.line, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontFamily: sans, color: checkedIn ? '#fff' : t.muted, fontWeight: '700' }}>{name[0]}</Text>
      </View>
      <Text numberOfLines={1} style={{ fontFamily: sans, fontSize: 12, color: t.ink, marginTop: 4 }}>{name}</Text>
      <Text style={{ fontFamily: sans, fontSize: 10, color: t.muted }}>{checkedIn ? 'checked in' : 'not yet'}</Text>
    </View>
  );
}

// ---------------------------------------------------------------- sample circle (no server configured)

function SampleCircle() {
  const t = useTheme();
  const ed = useEdition();
  const [checkIn, setCheckIn] = useStored<string | null>(`${ed.id}:circleCheckIn`, null);
  const [intentions, setIntentions] = useStored(`${ed.id}:intentions`, ed.circle.intentions);
  const [prayedFor, setPrayedFor] = useStored<number[]>(`${ed.id}:prayedFor`, []);
  const [draft, setDraft] = useState('');
  const [invited, setInvited] = useStored<number>(`${ed.id}:invited`, 0);
  const checkedToday = checkIn === dayKey(new Date());
  const list = intentions ?? ed.circle.intentions;
  return (
    <View>
      <Card tint={t.primarySoft} style={{ paddingTop: 24 }}>
        <Sprig style={{ right: -6, top: -10 }} />
        <Label>Your circle</Label>
        <H1 style={{ fontSize: 24, paddingRight: 80 }}>Morning Light</H1>
        <Body muted style={{ marginTop: 4 }}>{ed.circle.members.length + 1 + invited} of {CIRCLE_MAX} members · private · invite only</Body>
        <View style={{ flexDirection: 'row', marginTop: 16, gap: 10, flexWrap: 'wrap' }}>
          {[{ name: 'You', checkedIn: checkedToday }, ...ed.circle.members].map((m) => (
            <View key={m.name} style={{ alignItems: 'center', width: 62 }}>
              <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: m.checkedIn ? t.primary : '#fff', borderWidth: 2, borderColor: m.checkedIn ? t.gold : t.line, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontFamily: sans, color: m.checkedIn ? '#fff' : t.muted, fontWeight: '700' }}>{m.name[0]}</Text>
              </View>
              <Text style={{ fontFamily: sans, fontSize: 12, color: t.ink, marginTop: 4 }}>{m.name}</Text>
              <Text style={{ fontFamily: sans, fontSize: 10, color: t.muted }}>{m.checkedIn ? 'checked in' : 'not yet'}</Text>
            </View>
          ))}
        </View>
        <Button style={{ marginTop: 16 }} title={checkedToday ? 'Checked in today ✓' : ed.circle.checkInLabel} kind={checkedToday ? 'soft' : 'primary'} onPress={() => setCheckIn(checkedToday ? null : dayKey(new Date()))} />
        <Body muted style={{ fontSize: 12, marginTop: 8, textAlign: 'center' }}>Your circle only sees that you checked in, never your full log.</Body>
        {(() => { const size = ed.circle.members.length + 1 + (invited ?? 0), left = CIRCLE_MAX - size; return (
          <Button small kind="ghost" style={{ marginTop: 12, alignSelf: 'center' }} title={left > 0 ? `Invite someone · ${left} place${left === 1 ? '' : 's'} left` : 'Circle is full (10 people)'} onPress={() => left > 0 && setInvited((invited ?? 0) + 1)} />
        ); })()}
      </Card>

      <Card>
        <H2>{ed.circle.intentionWord}</H2>
        {list.map((it, i) => {
          const did = (prayedFor ?? []).includes(i);
          return (
            <View key={i} style={{ paddingVertical: 12, borderBottomWidth: 1, borderColor: t.line }}>
              <Text style={{ fontFamily: sans, fontSize: 12, color: t.muted }}>{it.who}</Text>
              <Body style={{ marginVertical: 4 }}>{it.text}</Body>
              <Tap onPress={() => setPrayedFor(did ? prayedFor.filter((x) => x !== i) : [...(prayedFor ?? []), i])} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Blossom size={18} opacity={did ? 1 : 0.35} />
                <Text style={{ fontFamily: sans, fontSize: 13, color: did ? t.primary : t.muted, fontWeight: '600' }}>{did ? 'You prayed for this' : 'I prayed for this'} · {it.prayed + (did ? 1 : 0)}</Text>
              </Tap>
            </View>
          );
        })}
        <TextInput value={draft} onChangeText={setDraft} placeholder="Share an intention with your circle…" placeholderTextColor={t.muted} style={{ marginTop: 12, borderWidth: 1, borderColor: t.line, borderRadius: 14, padding: 12, fontFamily: sans, fontSize: 15, color: t.ink, backgroundColor: t.bg }} />
        <Button small kind="soft" style={{ marginTop: 10, alignSelf: 'flex-end' }} title="Share" onPress={() => { if (!draft.trim()) return; setIntentions([{ who: 'You', text: draft.trim(), prayed: 0 }, ...list]); setPrayedFor((prayedFor ?? []).map((x) => x + 1)); setDraft(''); }} />
      </Card>
      <Body muted style={{ fontSize: 12, textAlign: 'center', marginBottom: 20 }}>Preview: circle members are sample people. Real circles switch on once the app is connected to its server.</Body>
    </View>
  );
}
