import React from 'react';
import { View, Text } from 'react-native';
import { Card, H1, H2, Body, Label, CheckRow, Sprig, Review, LinkText, Pill, useTheme, Blossom } from '../core/ui';
import { longDate, daysBetween } from '../core/dates';
import { useLog } from '../shared/useLog';
import { StreakCard } from '../shared/StreakCard';
import { ashWednesday, goodFriday } from './liturgy';
import { useSeason } from '../shared/season';
import { saintFor, mysterySetFor, readingsLinks } from './content';
import { useCatholicTexts } from './texts';
import { useT, useLang } from '../core/i18n';

export function CatholicToday() {
  const t = useTheme();
  const now = new Date();
  const tt = useT();
  const lang = useLang();
  const tx = useCatholicTexts();
  const look = useSeason();
  const season = { name: tt(look.name), color: look.tint, ink: look.ink, note: look.note ? tt(look.note) : '' };
  const { isDone, toggle } = useLog();
  const saint = saintFor(now);
  const isSunday = now.getDay() === 0;
  const isFriday = now.getDay() === 5;
  const y = now.getMonth() >= 3 ? now.getFullYear() + 1 : now.getFullYear();
  const ash = ashWednesday(y);
  const toLent = daysBetween(now, ash);
  const inLent = look.key === 'lent' || look.key === 'laetare';
  const fastDay = daysBetween(now, ash) === 0 || daysBetween(now, goodFriday(y)) === 0;
  const hour = now.getHours();

  return (
    <View>
      <Card tint={season.color} style={{ paddingTop: 22 }}>
        <Sprig style={{ right: -8, top: -8 }} />
        <Label style={{ color: season.ink }}>{longDate(now, lang)}</Label>
        <H1 style={{ paddingRight: 80 }}>{tt(hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening')}</H1>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
          <Pill text={season.name} bg="#FFFFFFAA" color={season.ink} />
          {toLent > 0 && toLent <= 70 ? <Pill text={tt('Lent in {n} days', { n: toLent })} bg="#FFFFFFAA" color={season.ink} /> : null}
        </View>
        <Body muted style={{ marginTop: 8 }}>{season.note}</Body>
      </Card>

      <Card>
        <H2>{tt("Today's practice")}</H2>
        <CheckRow title={tt('Morning Offering')} sub={tt('A minute to give the day to God')} done={isDone('offering')} onToggle={() => toggle('offering')} />
        <CheckRow title={tx.angelusTitle} sub={tt('Traditionally at 6am, noon and 6pm')} done={isDone('angelus')} onToggle={() => toggle('angelus')} />
        <CheckRow title={tt('The Rosary')} sub={tx.mysteries[mysterySetFor(now)].set} done={isDone('rosary')} onToggle={() => toggle('rosary')} />
        <CheckRow title={tt('Daily Mass readings')} sub={tt('Read from an official source')} done={isDone('readings')} onToggle={() => toggle('readings')} />
        {isSunday ? <CheckRow title={tt('Sunday Mass')} sub={tt("The Lord's Day")} done={isDone('mass')} onToggle={() => toggle('mass')} /> : null}
        {inLent && isFriday ? <CheckRow title={tt('Friday abstinence')} sub={tt('No meat today (Lenten Friday)')} done={isDone('abstain')} onToggle={() => toggle('abstain')} /> : null}
        {fastDay ? <CheckRow title={tt('Fast and abstinence')} sub={tt('Ash Wednesday / Good Friday')} done={isDone('fast')} onToggle={() => toggle('fast')} /> : null}
        <CheckRow title={tx.examenTitle} sub={tt('Five quiet steps before sleep')} done={isDone('examen')} onToggle={() => toggle('examen')} />
        <Review note="practice list" />
      </Card>

      <StreakCard />

      <Card tint={t.primarySoft}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Blossom size={30} color="#fff" />
          <View style={{ flex: 1 }}>
            <Label>{tt('Saint of the day')}</Label>
            <H2 style={{ marginBottom: 0 }}>{saint ?? tt('Coming soon')}</H2>
          </View>
        </View>
        <Body muted style={{ marginTop: 8, fontSize: 14 }}>{tt(saint ? 'A short life and a line to pray will sit here.' : 'The full calendar of saints will come from an approved source.')}</Body>
        <Review note="saints calendar & bios" />
      </Card>

      <Card>
        <H2>{tt("Today's readings")}</H2>
        <Body muted style={{ fontSize: 14, marginBottom: 10 }}>{tt('Mass readings are copyrighted, so we open them from official sources.')}</Body>
        {readingsLinks.map((l) => <View key={l.url} style={{ paddingVertical: 6 }}><LinkText url={l.url}>{l.label}  ↗</LinkText></View>)}
        <Review note="which sources per country" />
      </Card>
    </View>
  );
}
