import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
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
  const t = useTheme();
  const ed = useEdition();
  const [sub] = useSubscribed();
  const [checkIn, setCheckIn] = useStored<string | null>(`${ed.id}:circleCheckIn`, null);
  const [intentions, setIntentions] = useStored(`${ed.id}:intentions`, ed.circle.intentions);
  const [prayedFor, setPrayedFor] = useStored<number[]>(`${ed.id}:prayedFor`, []);
  const [draft, setDraft] = useState('');
  const [invited, setInvited] = useStored<number>(`${ed.id}:invited`, 0);
  if (!sub) return <Paywall />;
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
              <Pressable onPress={() => setPrayedFor(did ? prayedFor.filter((x) => x !== i) : [...(prayedFor ?? []), i])} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Blossom size={18} opacity={did ? 1 : 0.35} />
                <Text style={{ fontFamily: sans, fontSize: 13, color: did ? t.primary : t.muted, fontWeight: '600' }}>{did ? 'You prayed for this' : 'I prayed for this'} · {it.prayed + (did ? 1 : 0)}</Text>
              </Pressable>
            </View>
          );
        })}
        <TextInput value={draft} onChangeText={setDraft} placeholder="Share an intention with your circle…" placeholderTextColor={t.muted} style={{ marginTop: 12, borderWidth: 1, borderColor: t.line, borderRadius: 14, padding: 12, fontFamily: sans, fontSize: 15, color: t.ink, backgroundColor: t.bg }} />
        <Button small kind="soft" style={{ marginTop: 10, alignSelf: 'flex-end' }} title="Share" onPress={() => { if (!draft.trim()) return; setIntentions([{ who: 'You', text: draft.trim(), prayed: 0 }, ...list]); setPrayedFor((prayedFor ?? []).map((x) => x + 1)); setDraft(''); }} />
      </Card>
      <Body muted style={{ fontSize: 12, textAlign: 'center', marginBottom: 20 }}>Prototype: circle members are sample people. Real circles need accounts and a server (next phase).</Body>
    </View>
  );
}
