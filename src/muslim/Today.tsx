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
import { useT, useLang } from '../core/i18n';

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
  const tt = useT();
  const lang = useLang();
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
  const hijri = hijriToday(lang);
  const toRamadan = daysBetween(now, RAMADAN_START_2027);
  const nextJuz = Array.from({ length: 30 }, (_, i) => i + 1).find((j) => !(juzRead ?? []).includes(j)) ?? 1;
  const isMonThu = now.getDay() === 1 || now.getDay() === 4;

  return (
    <View>
      <Card tint={look.tint} style={{ paddingTop: 22 }}>
        <Sprig style={{ right: -8, top: -8 }} />
        <Label style={{ color: look.key === 'standard' ? t.gold : look.ink }}>{longDate(now, lang)}</Label>
        {hijri ? <Body muted style={{ fontSize: 13, marginTop: -2 }}>{tt('{date} (est.)', { date: hijri })}</Body> : null}
        <Text style={{ fontFamily: sans, color: t.muted, marginTop: 14 }}>{tt('Next: {prayer} in {time}', { prayer: tt(next.name), time: Math.floor(mins / 60) > 0 ? tt('{h}h {m}m', { h: Math.floor(mins / 60), m: mins % 60 }) : tt('{m}m', { m: mins % 60 }) })}</Text>
        <H1 style={{ fontSize: 44, marginTop: 2 }}>{fmt(next.time, next.tz, lang)}</H1>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
          <Pill text={`📍 ${tt(times.city.name)}`} bg="#FFFFFFAA" />
          {look.key !== 'standard' ? <Pill text={tt(look.note || look.name)} bg="#FFFFFFAA" color={look.ink} /> : null}
          {look.key === 'standard' && toRamadan > 0 && toRamadan <= 90 ? <Pill text={tt('Ramadan in ~{n} days', { n: toRamadan })} bg="#FFFFFFAA" color="#A8873B" /> : null}
        </View>
      </Card>

      <Card>
        <H2>{tt("Today's prayers")}</H2>
        {times.list.map((p) => (
          <CheckRow key={p.name} title={tt(p.name)} done={isDone(p.name.toLowerCase())} onToggle={() => toggle(p.name.toLowerCase())}
            right={<Text style={{ fontFamily: sans, fontSize: 16, color: next.name === p.name ? t.primary : t.muted, fontWeight: next.name === p.name ? '700' : '400' }}>{fmt(p.time, times.city.tz, lang)}</Text>} />
        ))}
        <Body muted style={{ fontSize: 12, marginTop: 8 }}>{tt('Sunrise {time}', { time: fmt(times.sunrise, times.city.tz, lang) })} · {methodLabels[times.method]} · {tt(times.hanafi ? 'Asr Hanafi' : 'Asr standard')}. {tt('Change in Practice → Settings.')}</Body>
      </Card>

      <StreakCard />

      <Card>
        <H2>{tt('Quran today')}</H2>
        <Body>{tt('Juz {n} of 30 in your reading plan', { n: nextJuz })}</Body>
        <View style={{ height: 8, backgroundColor: t.primarySoft, borderRadius: 4, marginVertical: 10 }}>
          <View style={{ width: `${((juzRead ?? []).length / 30) * 100}%`, height: 8, backgroundColor: t.gold, borderRadius: 4 }} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <LinkText url={quranLink(nextJuz)}>{tt('Open Juz {n} on Quran.com', { n: nextJuz })} ↗</LinkText>
          <CheckMini done={isDone('quran')} onPress={() => toggle('quran')} />
        </View>
        <Review note="reading source & translation choice" />
      </Card>

      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <QiblaDial bearing={times.qibla} size={90} />
          <View style={{ flex: 1 }}>
            <H2 style={{ marginBottom: 2 }}>{tt('Qibla')}</H2>
            <Body>{tt('{deg}° from true North', { deg: Math.round(times.qibla) })}</Body>
            <Body muted style={{ fontSize: 12 }}>{tt('On the phone, the arrow turns with your compass.')}</Body>
          </View>
        </View>
      </Card>

      <Card>
        <H2>{tt('Fasting')}</H2>
        <CheckRow title={tt(isMonThu ? 'Sunnah fast (Monday/Thursday)' : 'Voluntary fast')} sub={tt('Suhoor ends {a} · Iftar {b}', { a: fmt(times.list[0].time, times.city.tz, lang), b: fmt(times.list[3].time, times.city.tz, lang) })} done={isDone('fast')} onToggle={() => toggle('fast')} />
        <Review note="fasting guidance wording" />
      </Card>
    </View>
  );
}

function CheckMini({ done, onPress }: { done: boolean; onPress: () => void }) {
  const tt = useT();
  return <Button small kind={done ? 'soft' : 'primary'} title={tt(done ? 'Read ✓' : 'Mark read')} onPress={onPress} />;
}
