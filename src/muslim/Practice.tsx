import { Tap } from '../core/haptics';
import { useHeading } from '../core/heading';
import { locateMe } from './location';
import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Card, H1, H2, Body, Label, Button, Review, Guess, Sprig, Pill, useTheme, Blossom } from '../core/ui';
import { sans, serif } from '../core/theme';
import { addDays, dayKey, daysBetween, shortDate } from '../core/dates';
import { useStored } from '../core/storage';
import { useLog, useSubscribed } from '../shared/useLog';
import { Paywall } from '../shared/Paywall';
import { cities, methodLabels, MethodId, usePrayerSettings, resolve, computeTimes, fmt, GPS } from './prayer';
import { dhikr, RAMADAN_START_2027, EID_FITR_2027, quranLink } from './content';
import { QiblaDial } from './Today';
import { useT, useLang } from '../core/i18n';

function Tasbih() {
  const t = useTheme();
  const tt = useT();
  const { toggle, isDone } = useLog();
  const [step, setStep] = useState(0);
  const [n, setN] = useState(0);
  const cur = dhikr[Math.min(step, 2)];
  const finished = step >= 3;
  const tap = () => {
    if (finished) return;
    if (n + 1 >= cur.count) {
      if (step === 2 && !isDone('dhikr')) toggle('dhikr');
      setStep(step + 1); setN(0);
    } else setN(n + 1);
  };
  return (
    <Card tint={t.primarySoft} style={{ paddingTop: 22 }}>
      <Sprig style={{ right: -8, top: -8 }} />
      <Label>{tt('Dhikr after prayer')}</Label>
      {finished ? (
        <View style={{ alignItems: 'center', paddingVertical: 10 }}>
          <Blossom size={60} />
          <H2 style={{ marginTop: 8 }}>{tt('Complete · 100')}</H2>
          <Button small kind="soft" title={tt('Start again')} onPress={() => { setStep(0); setN(0); }} />
        </View>
      ) : (
        <Tap onPress={tap} style={{ alignItems: 'center', backgroundColor: '#fff', borderRadius: 20, paddingVertical: 20, marginTop: 10 }}>
          <Text style={{ fontSize: 30, color: t.ink, writingDirection: 'rtl' }}>{cur.arabic}</Text>
          <Text style={{ fontVariant: ['lining-nums'], fontFamily: serif, fontSize: 18, color: t.ink, marginTop: 6 }}>{cur.translit}</Text>
          <Text style={{ fontFamily: sans, fontSize: 13, color: t.muted }}>{tt(cur.meaning)}</Text>
          <Text style={{ fontVariant: ['lining-nums'], fontFamily: serif, fontSize: 40, color: t.primary, marginTop: 10 }}>{n}<Text style={{ fontSize: 18, color: t.muted }}> / {cur.count}</Text></Text>
          <Text style={{ fontFamily: sans, fontSize: 12, color: t.muted }}>{tt('Tap here to count')}</Text>
        </Tap>
      )}
      <Review note="dhikr text & transliteration" />
    </Card>
  );
}

function Ramadan() {
  const t = useTheme();
  const tt = useT();
  const lang = useLang();
  const sd = (d: Date) => shortDate(d, lang);
  const [sub] = useSubscribed();
  const [pay, setPay] = useState(false);
  const [settings] = usePrayerSettings();
  const [fasts, setFasts] = useStored<number[]>('muslim:ramadanFasts', []);
  const toR = daysBetween(new Date(), RAMADAN_START_2027);
  const times = computeTimes(settings ?? { city: 'Perth', method: null, hanafi: null });
  if (pay) return <View><Paywall onClose={() => setPay(false)} /><Button kind="ghost" title={tt('Back')} onPress={() => setPay(false)} /></View>;
  return (
    <Card tint="#FBF3E3" style={{ paddingTop: 22 }}>
      <Sprig style={{ right: -8, top: -8 }} />
      <Label style={{ color: '#A8873B' }}>Ramadan 1448</Label>
      <H1 style={{ fontSize: 24, paddingRight: 80 }}>{toR > 0 ? tt('Begins in about {n} days', { n: toR }) : tt('Ramadan Mubarak')}</H1>
      <Body muted style={{ marginTop: 4 }}>{tt('Expected {a} to Eid al-Fitr ~{b}, depending on the moon.', { a: sd(RAMADAN_START_2027), b: sd(EID_FITR_2027) })}</Body>
      <Body style={{ marginTop: 10 }}>{tt('Today in {city}: suhoor ends {a}, iftar {b}', { city: times.city.name, a: fmt(times.list[0].time, times.city.tz, lang), b: fmt(times.list[3].time, times.city.tz, lang) })}</Body>

      <Label style={{ marginTop: 16 }}>{tt('30 fasts')}</Label>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => {
          const ok = (fasts ?? []).includes(d);
          return (
            <Tap key={d} onPress={() => setFasts(ok ? fasts.filter((x) => x !== d) : [...(fasts ?? []), d])} style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: ok ? t.gold : '#fff', borderWidth: 1, borderColor: ok ? t.gold : t.line }}>
              <Text style={{ fontFamily: sans, fontSize: 12, color: ok ? '#fff' : t.muted }}>{d}</Text>
            </Tap>
          );
        })}
      </View>
      <Body muted style={{ fontSize: 12, marginTop: 6 }}>{tt('Missed fasts can be logged to make up after Ramadan.')}</Body>

      <View style={{ marginTop: 16, backgroundColor: '#fff', borderRadius: 16, padding: 14 }}>
        <H2 style={{ fontSize: 17 }}>{tt('Ramadan program')} {sub ? '' : '🔒'}</H2>
        <Body muted style={{ fontSize: 13 }}>{tt('One juz a day to finish the Quran, taraweeh check-ins, daily dua, last-ten-nights reminders, and your circle alongside you.')}</Body>
        {sub ? <Pill text={tt('Unlocked · starts with the new moon')} /> : <Button small style={{ marginTop: 10, alignSelf: 'flex-start' }} kind="gold" title={tt('Unlock with Plus')} onPress={() => setPay(true)} />}
        <Review note="program content to be written" />
      </View>
    </Card>
  );
}

function QuranPlan() {
  const t = useTheme();
  const tt = useT();
  const [read, setRead] = useStored<number[]>('muslim:juzRead', []);
  const r = read ?? [];
  return (
    <Card>
      <H2>{tt('Quran khatm')}</H2>
      <Body muted style={{ fontSize: 13, marginBottom: 10 }}>{tt('{n} of 30 juz read. Tap a juz when you finish it.', { n: r.length })}</Body>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {Array.from({ length: 30 }, (_, i) => i + 1).map((j) => {
          const ok = r.includes(j);
          return (
            <Tap key={j} onPress={() => setRead(ok ? r.filter((x) => x !== j) : [...r, j])} style={{ width: 44, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: ok ? t.primary : t.primarySoft }}>
              <Text style={{ fontFamily: sans, fontSize: 13, color: ok ? '#fff' : t.primary, fontWeight: '600' }}>{j}</Text>
            </Tap>
          );
        })}
      </View>
    </Card>
  );
}

function Qada() {
  const t = useTheme();
  const tt = useT();
  const [n, setN] = useStored<number>('muslim:qada', 0);
  return (
    <Card>
      <H2>{tt('Make-up prayers (qada)')}</H2>
      <Body muted style={{ fontSize: 13 }}>{tt('Missed a prayer? No shame. Note it and make it up when you can.')}</Body>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 12 }}>
        <Button small kind="soft" title={tt('− made one up')} onPress={() => setN(Math.max(0, (n ?? 0) - 1))} />
        <Text style={{ fontVariant: ['lining-nums'], fontFamily: serif, fontSize: 30, color: t.ink }}>{n ?? 0}</Text>
        <Button small kind="soft" title={tt('+ missed one')} onPress={() => setN((n ?? 0) + 1)} />
      </View>
      <Review note="qada wording" />
    </Card>
  );
}

function Settings() {
  const t = useTheme();
  const tt = useT();
  const [s, setS] = usePrayerSettings();
  const cur = s ?? { city: 'Perth', method: null, hanafi: null };
  const r = resolve(cur);
  const [open, setOpen] = useState<'city' | 'method' | null>(null);
  const [locating, setLocating] = useState(false);
  const [locNote, setLocNote] = useState<string | null>(null);
  const chip = (label: string, on: boolean, onPress: () => void) => (
    <Tap key={label} onPress={onPress} style={{ paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, backgroundColor: on ? t.primary : t.primarySoft, marginRight: 6, marginBottom: 6 }}>
      <Text style={{ fontFamily: sans, fontSize: 13, color: on ? '#fff' : t.primary }}>{label}</Text>
    </Tap>
  );
  return (
    <Card>
      <H2>{tt('Prayer time settings')}</H2>
      <Label style={{ marginTop: 8 }}>{tt('Location')}</Label>
      <Tap onPress={() => setOpen(open === 'city' ? null : 'city')}><Body>📍 {tt(r.city.name)}{cur.city === GPS ? ` (${tt('my location')})` : ''}  <Text style={{ color: t.primary }}>{tt('change')}</Text></Body></Tap>
      {open === 'city' ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
        {chip(tt(locating ? 'Finding you…' : 'Use my location'), cur.city === GPS, async () => {
          setLocating(true); setLocNote(null);
          const place = await locateMe();
          setLocating(false);
          if (place) { setS({ ...cur, city: GPS, gps: place }); setOpen(null); }
          else setLocNote(tt('Location is off for this app. Turn it on in your phone settings, or pick a city.'));
        })}
        {cities.map((c) => chip(c.name, cur.city !== GPS && c.name === r.city.name, () => { setS({ ...cur, city: c.name }); setOpen(null); }))}
      </View> : null}
      {locNote ? <Body muted style={{ fontSize: 12 }}>{locNote}</Body> : null}

      <Label style={{ marginTop: 14 }}>{tt('Calculation method')}</Label>
      <Tap onPress={() => setOpen(open === 'method' ? null : 'method')}><Body>{methodLabels[r.method]}{cur.method ? '' : ` (${tt('regional default')})`}  <Text style={{ color: t.primary }}>{tt('change')}</Text></Body></Tap>
      {open === 'method' ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
        {chip(tt('Regional default'), !cur.method, () => { setS({ ...cur, method: null }); setOpen(null); })}
        {(Object.keys(methodLabels) as MethodId[]).map((m) => chip(methodLabels[m], cur.method === m, () => { setS({ ...cur, method: m }); setOpen(null); }))}
      </View> : null}

      <Label style={{ marginTop: 14 }}>{tt('Asr time')}</Label>
      <View style={{ flexDirection: 'row' }}>
        {chip(tt("Standard (Shafi'i, Maliki, Hanbali)"), !r.hanafi, () => setS({ ...cur, hanafi: false }))}
        {chip('Hanafi', r.hanafi, () => setS({ ...cur, hanafi: true }))}
      </View>
      <Guess>regional default method per country</Guess>
    </Card>
  );
}

export function MuslimPractice() {
  const t = useTheme();
  const tt = useT();
  const [s] = usePrayerSettings();
  const times = computeTimes(s ?? { city: 'Perth', method: null, hanafi: null });
  const heading = useHeading();
  return (
    <View>
      <Ramadan />
      <Tasbih />
      <Card style={{ alignItems: 'center' }}>
        <H2>{tt('Qibla')}</H2>
        <QiblaDial bearing={times.qibla} heading={heading} size={180} />
        <Body style={{ marginTop: 8 }}>{tt('{deg}° from true North in {city}', { deg: Math.round(times.qibla), city: tt(times.city.name) })}</Body>
        {heading != null
          ? <Body muted style={{ fontSize: 12, marginTop: 4, textAlign: 'center' }}>{tt(Math.abs(((times.qibla - heading + 540) % 360) - 180) < 5 ? 'You are facing the qibla.' : 'Hold your phone flat and turn until the gold arrow points to the top.')} {tt('Keep away from metal and magnets.')}</Body>
          : <Body muted style={{ fontSize: 12, marginTop: 4, textAlign: 'center' }}>{tt('On your phone the dial turns with you, once location is allowed.')}</Body>}
      </Card>
      <QuranPlan />
      <Qada />
      <Settings />
    </View>
  );
}
