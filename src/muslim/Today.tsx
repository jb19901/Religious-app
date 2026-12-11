import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle, Path, G } from 'react-native-svg';
import { Card, H1, H2, Body, Label, CheckRow, Sprig, Review, LinkText, Pill, useTheme, Button } from '../core/ui';
import { sans, serif } from '../core/theme';
import { longDate, daysBetween } from '../core/dates';
import { useStored } from '../core/storage';
import { useLog } from '../shared/useLog';
import { StreakCard } from '../shared/StreakCard';
import { computeTimes, fmt, nextPrayer, usePrayerSettings, hijriToday, methodLabels } from './prayer';
import { RAMADAN_START_2027, quranLink } from './content';
import { useSeason } from '../shared/season';

/** With a live heading the dial turns like a compass: the gold arrow points at the qibla in the real world,
 *  and reaches the top of the screen when the phone faces it. Without one it is a fixed map-style dial. */
export function QiblaDial({ bearing, heading = null, size = 140 }: { bearing: number; heading?: number | null; size?: number }) {
  const t = useTheme();
  const turn = heading == null ? 0 : -heading;
  const facing = heading != null && Math.abs(((bearing - heading + 540) % 360) - 180) < 5;
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Circle cx="50" cy="50" r="46" fill="#fff" stroke={facing ? t.gold : t.line} strokeWidth={facing ? 3 : 2} />
      <Circle cx="50" cy="50" r="38" fill={t.primarySoft} />
      {heading != null ? <Path d="M50 1 L53 6 L47 6 Z" fill={t.ink} /> : null}
      <G rotation={turn} origin="50,50">
        {[0, 90, 180, 270].map((a) => <Path key={a} d="M50 6 L50 12" stroke={a === 0 ? t.primary : t.muted} strokeWidth={a === 0 ? 2.5 : 1.5} rotation={a} origin="50,50" />)}
      </G>
      <G rotation={bearing + turn} origin="50,50">
        <Path d="M50 14 L57 52 L50 46 L43 52 Z" fill={t.gold} />
        <Path d="M50 86 L55 52 L50 56 L45 52 Z" fill={t.line} />
      </G>
      <Circle cx="50" cy="50" r="4" fill={t.primary} />
    </Svg>
  );
}

export function MuslimToday() {
  const t = useTheme();
  const look = useSeason();
  const [settings] = usePrayerSettings();
  const { isDone, toggle } = useLog();
  const [, force] = useState(0);
  useEffect(() => { const i = setInterval(() => force((x) => x + 1), 30000); return () => clearInterval(i); }, []);
  const [juzRead] = useStored<number[]>('muslim:juzRead', []);
  const s = settings ?? { city: 'Perth', method: null, hanafi: null };
  const times = computeTimes(s);
  const next = nextPrayer(s);
  const mins = Math.max(0, Math.round((next.time.getTime() - Date.now()) / 60000));
  const now = new Date();
  const hijri = hijriToday();
  const toRamadan = daysBetween(now, RAMADAN_START_2027);
  const nextJuz = Array.from({ length: 30 }, (_, i) => i + 1).find((j) => !(juzRead ?? []).includes(j)) ?? 1;
  const isMonThu = now.getDay() === 1 || now.getDay() === 4;

  return (
    <View>
      <Card tint={look.tint} style={{ paddingTop: 22 }}>
        <Sprig style={{ right: -8, top: -8 }} />
        <Label style={{ color: look.key === 'standard' ? t.gold : look.ink }}>{longDate(now)}</Label>
        {hijri ? <Body muted style={{ fontSize: 13, marginTop: -2 }}>{hijri} (est.)</Body> : null}
        <Text style={{ fontFamily: sans, color: t.muted, marginTop: 14 }}>Next: {next.name} in {Math.floor(mins / 60) > 0 ? `${Math.floor(mins / 60)}h ` : ''}{mins % 60}m</Text>
        <H1 style={{ fontSize: 44, marginTop: 2 }}>{fmt(next.time, next.tz)}</H1>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
          <Pill text={`📍 ${times.city.name}`} bg="#FFFFFFAA" />
          {look.key !== 'standard' ? <Pill text={look.note || look.name} bg="#FFFFFFAA" color={look.ink} /> : null}
          {look.key === 'standard' && toRamadan > 0 && toRamadan <= 90 ? <Pill text={`Ramadan in ~${toRamadan} days`} bg="#FFFFFFAA" color="#A8873B" /> : null}
        </View>
      </Card>

      <Card>
        <H2>Today's prayers</H2>
        {times.list.map((p) => (
          <CheckRow key={p.name} title={p.name} done={isDone(p.name.toLowerCase())} onToggle={() => toggle(p.name.toLowerCase())}
            right={<Text style={{ fontFamily: sans, fontSize: 16, color: next.name === p.name ? t.primary : t.muted, fontWeight: next.name === p.name ? '700' : '400' }}>{fmt(p.time, times.city.tz)}</Text>} />
        ))}
        <Body muted style={{ fontSize: 12, marginTop: 8 }}>Sunrise {fmt(times.sunrise, times.city.tz)} · {methodLabels[times.method]} · Asr {times.hanafi ? 'Hanafi' : 'standard'}. Change in Practice → Settings.</Body>
      </Card>

      <StreakCard />

      <Card>
        <H2>Quran today</H2>
        <Body>Juz {nextJuz} of 30 in your reading plan</Body>
        <View style={{ height: 8, backgroundColor: t.primarySoft, borderRadius: 4, marginVertical: 10 }}>
          <View style={{ width: `${((juzRead ?? []).length / 30) * 100}%`, height: 8, backgroundColor: t.gold, borderRadius: 4 }} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <LinkText url={quranLink(nextJuz)}>Open Juz {nextJuz} on Quran.com ↗</LinkText>
          <CheckMini done={isDone('quran')} onPress={() => toggle('quran')} />
        </View>
        <Review note="reading source & translation choice" />
      </Card>

      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <QiblaDial bearing={times.qibla} size={90} />
          <View style={{ flex: 1 }}>
            <H2 style={{ marginBottom: 2 }}>Qibla</H2>
            <Body>{Math.round(times.qibla)}° from true North</Body>
            <Body muted style={{ fontSize: 12 }}>On the phone, the arrow turns with your compass.</Body>
          </View>
        </View>
      </Card>

      <Card>
        <H2>Fasting</H2>
        <CheckRow title={isMonThu ? 'Sunnah fast (Monday/Thursday)' : 'Voluntary fast'} sub={`Suhoor ends ${fmt(times.list[0].time, times.city.tz)} · Iftar ${fmt(times.list[3].time, times.city.tz)}`} done={isDone('fast')} onToggle={() => toggle('fast')} />
        <Review note="fasting guidance wording" />
      </Card>
    </View>
  );
}

function CheckMini({ done, onPress }: { done: boolean; onPress: () => void }) {
  return <Button small kind={done ? 'soft' : 'primary'} title={done ? 'Read ✓' : 'Mark read'} onPress={onPress} />;
}
