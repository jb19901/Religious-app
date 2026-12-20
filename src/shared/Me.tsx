import { Tap } from '../core/haptics';
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Card, H2, Body, Button, Label, Toggle, useTheme, Guess } from '../core/ui';
import { sans } from '../core/theme';
import { useStored, clearAll } from '../core/storage';
import { useEdition } from './edition';
import { useSubscribed } from './useLog';
import { purchasesEnabled } from '../core/purchases';
import { HAPTICS_KEY, setHapticsEnabled, tick } from '../core/haptics';
import { useT } from '../core/i18n';
import { LanguageChips } from './Language';

function Row({ title, sub, right }: { title: string; sub?: string; right: React.ReactNode }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderColor: t.line, gap: 12 }}>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: sans, fontSize: 15, color: t.ink }}>{title}</Text>
        {sub ? <Text style={{ fontFamily: sans, fontSize: 12, color: t.muted, marginTop: 2 }}>{sub}</Text> : null}
      </View>
      {right}
    </View>
  );
}

export function MeScreen({ reminders }: { reminders: { id: string; title: string; sub: string }[] }) {
  const ed = useEdition();
  const tt = useT();
  const [sub, setSub] = useSubscribed();
  const [rem, setRem] = useStored<Record<string, boolean>>(`${ed.id}:reminders`, {});
  const [haptics, setHaptics] = useStored<boolean>(HAPTICS_KEY, true);
  const [share, setShare] = useStored<boolean>(`${ed.id}:shareCheckins`, true);
  return (
    <View>
      <Card>
        <H2>{tt('Language')}</H2>
        <Body muted style={{ fontSize: 13, marginBottom: 10 }}>{tt('Menus and prayers change to the language you pick.')}</Body>
        <LanguageChips />
      </Card>
      <Card>
        <H2>{tt('Reminders')}</H2>
        {reminders.map((r) => (
          <Row key={r.id} title={tt(r.title)} sub={tt(r.sub)} right={<Toggle on={(rem ?? {})[r.id] ?? true} onChange={(v) => setRem({ ...(rem ?? {}), [r.id]: v })} />} />
        ))}
        <Row title={tt('Gentle vibration')} sub={tt('A faint tick when you tap a button')} right={<Toggle on={haptics ?? true} onChange={(v) => { setHaptics(v); setHapticsEnabled(v); if (v) tick(); }} />} />
        <Body muted style={{ fontSize: 12, marginTop: 8 }}>{tt('Alerts arrive on your phone even when the app is closed. The web preview only saves your choices.')}</Body>
      </Card>
      <Card>
        <H2>{tt('Privacy')}</H2>
        <Body muted style={{ fontSize: 14 }}>{tt('Your faith is personal. Your practice log stays on this phone. No ads, no tracking, and we never sell data.')}</Body>
        <Row title={tt('Share check-ins with my circle')} sub={tt('Only a yes/no for today, never details')} right={<Toggle on={share ?? true} onChange={setShare} />} />
        <Guess>cloud backup is off until accounts exist</Guess>
      </Card>
      <Card>
        <H2>{ed.name} Plus</H2>
        {purchasesEnabled
          ? <Row title={tt(sub ? 'Plus is active' : 'Free plan')} sub={tt(sub ? 'Manage or cancel in your store subscriptions' : 'Daily practice is free forever. Open the Circle tab to try Plus.')} right={null} />
          : <Row title={tt(sub ? 'Plus is active (preview)' : 'Free plan')} sub={tt(sub ? 'Circle and seasonal program unlocked' : 'Daily practice is free forever')} right={<Toggle on={!!sub} onChange={setSub} />} />}
      </Card>
      <SeasonPicker />
      <Card>
        <Label>Prototype tools</Label>
        <Button kind="ghost" small title="Reset this edition (clears demo data)" onPress={() => clearAll(`${ed.id}:`)} />
        <Body muted style={{ fontSize: 12, marginTop: 10 }}>Content marked "For advisor review" is placeholder text that our {ed.id === 'catholic' ? 'Catholic' : 'Muslim'} advisor must approve before launch.</Body>
      </Card>
    </View>
  );
}

function SeasonPicker() {
  const t = useTheme();
  const ed = useEdition();
  const tt = useT();
  const [preview, setPreview] = useStored<string | null>(`${ed.id}:seasonPreview`, null);
  const [optIn, setOptIn] = useStored<Record<string, boolean>>(`${ed.id}:optionalSeasons`, {});
  const on = (k: string) => !!(optIn ?? {})[k];
  const isOptional = (k: string) => !!ed.optionalSeasons?.some((o) => o.key === k);
  const todayRaw = ed.seasonKey(new Date());
  const today = ed.seasons[isOptional(todayRaw) && !on(todayRaw) ? ed.standardSeason : todayRaw];
  const chip = (key: string | null, label: string, colour: string) => {
    const on = (preview ?? null) === key;
    return (
      <Tap key={label} onPress={() => setPreview(key)} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1, borderColor: on ? colour : t.line, backgroundColor: on ? colour : '#fff', marginRight: 6, marginBottom: 6 }}>
        <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: on ? '#fff' : colour }} />
        <Text style={{ fontFamily: sans, fontSize: 13, color: on ? '#fff' : t.ink }}>{label}</Text>
      </Tap>
    );
  };
  return (
    <Card>
      <H2>{tt('Seasonal colours')}</H2>
      <Body muted style={{ fontSize: 13, marginBottom: 10 }}>{tt(ed.id === 'catholic' ? "The app changes colour with the Church's seasons." : 'The app changes colour with the Islamic year.')} {tt('Today: {season}. Tap a season to preview it.', { season: tt(today.name) })}</Body>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {chip(null, tt('Follow today'), today.primary)}
        {Object.values(ed.seasons).filter((s) => !isOptional(s.key) || on(s.key)).map((s) => chip(s.key, tt(s.name), s.primary))}
      </View>
      {(ed.optionalSeasons ?? []).map((o) => (
        <Row key={o.key} title={tt(o.label)} sub={`${tt(o.sub)}. ${tt('Optional, off unless you turn it on.')}`} right={<Toggle on={on(o.key)} onChange={(v) => { setOptIn({ ...(optIn ?? {}), [o.key]: v }); if (!v && preview === o.key) setPreview(null); }} />} />
      ))}
      {ed.id === 'muslim' ? <Guess>which occasions get colours, and Mawlid off by default, for the advisor</Guess> : <Guess>Ordinary Time stays blue (brand) instead of liturgical green</Guess>}
    </Card>
  );
}
