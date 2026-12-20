import { Tap } from '../core/haptics';
import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Card, H1, H2, Body, Label, Button, Expander, Review, Guess, Sprig, Pill, useTheme, Blossom } from '../core/ui';
import { sans, serif } from '../core/theme';
import { addDays, dayKey, daysBetween, shortDate } from '../core/dates';
import { useStored } from '../core/storage';
import { useLog, useSubscribed } from '../shared/useLog';
import { Paywall } from '../shared/Paywall';
import { mysterySetFor } from './content';
import { useCatholicTexts } from './texts';
import { useT, useLang } from '../core/i18n';
import { ashWednesday, easter, goodFriday } from './liturgy';

function Rosary() {
  const t = useTheme();
  const tt = useT();
  const { toggle, isDone } = useLog();
  const m = useCatholicTexts().mysteries[mysterySetFor(new Date())];
  const [decade, setDecade] = useState(-1); // -1 = not started, 0..4 decades, 5 = finished
  const [bead, setBead] = useState(0);
  if (decade === -1) {
    return (
      <Card tint={t.primarySoft} style={{ paddingTop: 22 }}>
        <Sprig style={{ right: -8, top: -8 }} />
        <Label>{tt('Pray the Rosary')}</Label>
        <H1 style={{ fontSize: 24, paddingRight: 80 }}>{m.set}</H1>
        <Body muted style={{ marginTop: 6, marginBottom: 10 }}>{tt('About 20 minutes. Tap once for each Hail Mary.')}</Body>
        <View style={{ marginBottom: 14, gap: 6 }}>
          {m.list.map((x, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 8 }}>
              <Text style={{ fontFamily: serif, fontSize: 16, color: t.gold, width: 16, fontVariant: ['lining-nums'] }}>{i + 1}</Text>
              <View style={{ flex: 1 }}>
                <Body style={{ fontSize: 14, lineHeight: 19 }}>{x.title}</Body>
                <Body muted style={{ fontSize: 12, lineHeight: 17 }}>{tt('Fruit: {fruit}', { fruit: x.fruit })}</Body>
              </View>
            </View>
          ))}
        </View>
        <Review note="fruits of the mysteries" />
        <Button style={{ marginTop: 8 }} title={isDone('rosary') ? tt('Pray again') : tt('Begin')} onPress={() => { setDecade(0); setBead(0); }} />
      </Card>
    );
  }
  if (decade === 5) {
    return (
      <Card tint={t.primarySoft} style={{ alignItems: 'center' }}>
        <Blossom size={64} />
        <H2 style={{ marginTop: 10 }}>{tt('Rosary complete')}</H2>
        <Body muted style={{ textAlign: 'center' }}>{tt('Close with the Hail, Holy Queen.')}</Body>
        <Button style={{ marginTop: 12 }} kind="soft" title={tt('Done')} onPress={() => setDecade(-1)} />
      </Card>
    );
  }
  const tap = () => {
    if (bead < 10) setBead(bead + 1);
    if (bead + 1 >= 10) {
      setTimeout(() => {
        if (decade === 4) { if (!isDone('rosary')) toggle('rosary'); setDecade(5); } else { setDecade(decade + 1); setBead(0); }
      }, 450);
    }
  };
  return (
    <Card tint={t.primarySoft}>
      <Label>{tt('Decade {n} of 5', { n: decade + 1 })}</Label>
      <H2 style={{ fontSize: 22 }}>{m.list[decade].title}</H2>
      <Pill text={tt('Fruit: {fruit}', { fruit: m.list[decade].fruit })} />
      <Body muted style={{ fontSize: 13, marginTop: 6 }}>{tt('Our Father · 10 Hail Marys · Glory Be')}</Body>
      <Tap onPress={tap} style={{ marginTop: 16, alignItems: 'center', paddingVertical: 18, backgroundColor: '#fff', borderRadius: 20 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, width: 260 }}>
          {Array.from({ length: 10 }, (_, i) => (
            <View key={i} style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: i < bead ? t.primary : t.primarySoft, borderWidth: 1, borderColor: i < bead ? t.gold : t.line }} />
          ))}
        </View>
        <Text style={{ fontVariant: ['lining-nums'], fontFamily: serif, fontSize: 32, color: t.ink, marginTop: 12 }}>{bead} / 10</Text>
        <Text style={{ fontFamily: sans, color: t.muted, fontSize: 13 }}>{tt('Tap anywhere here for each Hail Mary')}</Text>
      </Tap>
      <Button small kind="ghost" style={{ marginTop: 12, alignSelf: 'center' }} title={tt('End early')} onPress={() => setDecade(-1)} />
    </Card>
  );
}

function Lent() {
  const t = useTheme();
  const tt = useT();
  const lang = useLang();
  const sd = (d: Date) => shortDate(d, lang);
  const [sub] = useSubscribed();
  const [showPay, setShowPay] = useState(false);
  const now = new Date();
  const y = now.getMonth() >= 3 ? now.getFullYear() + 1 : now.getFullYear();
  const ash = ashWednesday(y), gf = goodFriday(y), eas = easter(y);
  const dToAsh = daysBetween(now, ash);
  const fridays = Array.from({ length: 6 }, (_, i) => addDays(ash, 2 + 7 * i));
  const [sacrifice, setSacrifice] = useStored<string | null>('catholic:sacrifice', null);
  const options = ['Social media', 'Sweets', 'Coffee', 'Alcohol', 'Complaining', 'Add 10 minutes of prayer'];
  if (showPay) return <View><Paywall onClose={() => setShowPay(false)} /><Button kind="ghost" title={tt('Back')} onPress={() => setShowPay(false)} /></View>;
  return (
    <Card tint="#EEE9F6" style={{ paddingTop: 22 }}>
      <Sprig style={{ right: -8, top: -8 }} />
      <Label style={{ color: '#6E5D9E' }}>{tt('Lent {year}', { year: y })}</Label>
      <H1 style={{ fontSize: 24, paddingRight: 80 }}>{dToAsh > 0 ? tt('Begins in {n} days', { n: dToAsh }) : tt('Walk with Christ to Easter')}</H1>
      <Body muted style={{ marginTop: 4 }}>{tt('Ash Wednesday {a} · Good Friday {b} · Easter {c}', { a: sd(ash), b: sd(gf), c: sd(eas) })}</Body>

      <View style={{ marginTop: 14, gap: 8 }}>
        <Body>• {tt('Fast and abstinence: Ash Wednesday and Good Friday')}</Body>
        <Body>• {tt('No meat on Fridays: {dates}', { dates: fridays.map(sd).join(', ') })}</Body>
        <Body>• {tt('Stations of the Cross each Friday')}</Body>
      </View>
      <Review note="fasting rules vary by bishops' conference" />

      <Label style={{ marginTop: 14 }}>{tt('My Lenten sacrifice')}</Label>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {options.map((o) => (
          <Tap key={o} onPress={() => setSacrifice(o)} style={{ paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, backgroundColor: sacrifice === o ? '#6E5D9E' : '#fff' }}>
            <Text style={{ fontFamily: sans, fontSize: 13, color: sacrifice === o ? '#fff' : '#6E5D9E' }}>{tt(o)}</Text>
          </Tap>
        ))}
      </View>

      <View style={{ marginTop: 16, backgroundColor: '#fff', borderRadius: 16, padding: 14 }}>
        <H2 style={{ fontSize: 17 }}>{tt('40 days of guided reflections')} {sub ? '' : '🔒'}</H2>
        <Body muted style={{ fontSize: 13 }}>{tt('A short daily reading, reflection and one small action, shared with your circle.')}</Body>
        {sub ? <Pill text={tt('Unlocked · starts on Ash Wednesday')} /> : <Button small style={{ marginTop: 10, alignSelf: 'flex-start' }} kind="gold" title={tt('Unlock with Plus')} onPress={() => setShowPay(true)} />}
        <Review note="reflection texts to be written" />
      </View>
    </Card>
  );
}

function SacramentTracker() {
  const t = useTheme();
  const tt = useT();
  const { isDone, toggle } = useLog();
  const [confessions, setConfessions] = useStored<string[]>('catholic:confessions', []);
  const now = new Date();
  const lastSun = addDays(now, -now.getDay());
  const sundays = Array.from({ length: 8 }, (_, i) => addDays(lastSun, -7 * (7 - i)));
  const last = (confessions ?? []).slice(-1)[0];
  const since = last ? daysBetween(new Date(last), now) : null;
  return (
    <Card>
      <H2>{tt('Sunday Mass')}</H2>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
        {sundays.map((s) => {
          const ok = isDone('mass', s);
          return (
            <Tap key={dayKey(s)} onPress={() => toggle('mass', s)} style={{ alignItems: 'center', gap: 4 }}>
              <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: ok ? t.primary : t.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: ok ? '#fff' : t.muted, fontSize: 12 }}>{ok ? '✓' : ''}</Text>
              </View>
              <Text style={{ fontFamily: sans, fontSize: 10, color: t.muted }}>{s.getDate()}/{s.getMonth() + 1}</Text>
            </Tap>
          );
        })}
      </View>
      <Body muted style={{ fontSize: 12, marginTop: 6 }}>{tt('Tap a Sunday to mark it.')}</Body>

      <H2 style={{ marginTop: 18 }}>{tt('Confession')}</H2>
      <Body>{since == null ? tt('Not logged yet.') : since === 0 ? tt('Last confession: today. Peace be with you.') : tt(since === 1 ? 'Last confession: {n} day ago.' : 'Last confession: {n} days ago.', { n: since })}</Body>
      <Button small kind="soft" style={{ marginTop: 10, alignSelf: 'flex-start' }} title={tt('I went to confession today')} onPress={() => setConfessions([...(confessions ?? []), dayKey(now)])} />
      <Body muted style={{ fontSize: 12, marginTop: 8 }}>{tt('Only the date is saved, on this phone. Never anything else.')}</Body>
    </Card>
  );
}

export function CatholicPractice() {
  const tt = useT();
  const tx = useCatholicTexts();
  return (
    <View>
      <Rosary />
      <Lent />
      <SacramentTracker />
      <Card>
        <H2>{tt('Prayers')}</H2>
        <Review note="all prayer texts" />
        <Expander title={tx.angelusTitle}>
          {tx.angelus.map(([v, r], i) => (
            <View key={i} style={{ marginBottom: 8 }}>
              <Body>℣. {v}</Body>
              <Body muted>℟. {r}</Body>
              {i < 3 ? <Body muted style={{ fontSize: 13 }}>{tx.hailMaryCue}</Body> : null}
            </View>
          ))}
        </Expander>
        {tx.prayers.map((p) => <Expander key={p.id} title={p.title}><Body style={{ lineHeight: 24 }}>{p.text}</Body></Expander>)}
        <Expander title={tx.examenTitle}>{tx.examen.map((s, i) => <Body key={s}>{i + 1}. {s}</Body>)}</Expander>
        <Expander title={tx.stationsTitle}>{tx.stations.map((s, i) => <Body key={s}>{i + 1}. {s}</Body>)}</Expander>
      </Card>
    </View>
  );
}
