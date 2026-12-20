import { Tap } from '../core/haptics';
import React, { useEffect, useState } from 'react';
import { View, Pressable, Text, Linking, ActivityIndicator, Platform } from 'react-native';
import { purchasesEnabled, loadPlans, buy, restore, Plan } from '../core/purchases';
import { Card, H1, H2, Body, Button, Guess, Sprig, useTheme, Label } from '../core/ui';
import { sans } from '../core/theme';
import { useEdition } from './edition';
import { useSubscribed } from './useLog';
import { tiers, tierForRegion, deviceRegion } from './pricing';
import { useT } from '../core/i18n';

function Benefits() {
  const t = useTheme();
  const ed = useEdition();
  const tt = useT();
  return (
    <Card tint={t.primarySoft} style={{ paddingTop: 28 }}>
      <Sprig style={{ right: -6, top: -8 }} />
      <Label>{ed.name} Plus</Label>
      <H1 style={{ fontSize: 26, marginBottom: 8, paddingRight: 70 }}>{tt('Walk it together')}</H1>
      <Body>{tt('Your daily practice is always free. Plus adds:')}</Body>
      <View style={{ marginTop: 10, gap: 6 }}>
        <Body>✿  {tt('A private circle of 2 to 10 people to check in with')}</Body>
        <Body>✿  {tt('Shared prayer intentions')}</Body>
        <Body>✿  {tt('The full {program}', { program: tt(ed.seasonalProgram) })}</Body>
      </View>
    </Card>
  );
}

// Apple requires these links on the paywall. Placeholder addresses until the website exists.
const TERMS = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
const PRIVACY_URL = process.env.EXPO_PUBLIC_PRIVACY_URL ?? 'https://example.com/privacy';

function StorePaywall({ onClose }: { onClose?: () => void }) {
  const t = useTheme();
  const tt = useT();
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [pick, setPick] = useState<'year' | 'month'>('year');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => { loadPlans().then(setPlans).catch(() => { setPlans([]); setMsg(tt("We couldn't reach the store. Check your connection and try again.")); }); }, []);
  const go = async (f: () => Promise<boolean>, none: string) => {
    setBusy(true); setMsg(null);
    try { if (await f()) onClose?.(); else setMsg(none); } catch (e: any) { setMsg(e.message); }
    setBusy(false);
  };
  const chosen = plans?.find((p) => p.id === pick) ?? plans?.[0];
  return (
    <View>
      <Benefits />
      <Card>
        {plans === null ? <ActivityIndicator color={t.primary} /> : plans.map((p) => (
          <Tap key={p.id} onPress={() => setPick(p.id)} style={{ flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 16, borderWidth: 1.5, borderColor: chosen?.id === p.id ? t.primary : t.line, marginBottom: 10, backgroundColor: chosen?.id === p.id ? t.primarySoft : '#fff' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: sans, fontSize: 16, fontWeight: '600', color: t.ink }}>{tt(p.id === 'year' ? 'Yearly' : 'Monthly')}</Text>
              <Text style={{ fontFamily: sans, fontSize: 13, color: t.muted }}>{p.trial ? tt('Includes a {trial}', { trial: p.trial }) : tt(p.id === 'year' ? 'Best value' : 'Cancel any time')}</Text>
            </View>
            <Text style={{ fontFamily: sans, fontSize: 17, fontWeight: '700', color: t.ink }}>{p.price}<Text style={{ fontSize: 13, fontWeight: '400', color: t.muted }}>{tt(p.id === 'year' ? ' / year' : ' / month')}</Text></Text>
          </Tap>
        ))}
        {chosen ? <Button title={tt(busy ? 'One moment…' : chosen.trial ? 'Start free trial' : 'Subscribe')} onPress={() => !busy && go(() => buy(chosen), '')} /> : null}
        {msg ? <Body style={{ color: '#A0463C', fontSize: 13, marginTop: 8, textAlign: 'center' }}>{tt(msg)}</Body> : null}
        <Body muted style={{ fontSize: 11, textAlign: 'center', marginTop: 10 }}>
          {chosen ? `${chosen.trial ? tt('After the {trial}, ', { trial: chosen.trial }) : ''}${tt(chosen.id === 'year' ? '{price} is charged each year to your {account} until you cancel.' : '{price} is charged each month to your {account} until you cancel.', { price: chosen.price, account: Platform.OS === 'ios' ? 'Apple ID' : tt('Google Play account') })} ${tt('Cancel at least 24 hours before renewal in your {store} subscriptions.', { store: Platform.OS === 'ios' ? 'App Store' : 'Play Store' })}` : ''}
        </Body>
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 16, marginTop: 10 }}>
          <Text onPress={() => !busy && go(restore, tt('No earlier purchase found for this account.'))} style={{ fontFamily: sans, fontSize: 13, color: t.primary }}>{tt('Restore purchase')}</Text>
          <Text onPress={() => Linking.openURL(TERMS)} style={{ fontFamily: sans, fontSize: 13, color: t.primary }}>{tt('Terms')}</Text>
          <Text onPress={() => Linking.openURL(PRIVACY_URL)} style={{ fontFamily: sans, fontSize: 13, color: t.primary }}>{tt('Privacy')}</Text>
        </View>
      </Card>
    </View>
  );
}

export function Paywall({ onClose }: { onClose?: () => void }) {
  return purchasesEnabled ? <StorePaywall onClose={onClose} /> : <PreviewPaywall onClose={onClose} />;
}

/** Used in the web preview and before store accounts exist: shows the planned prices, takes no money. */
function PreviewPaywall({ onClose }: { onClose?: () => void }) {
  const t = useTheme();
  const ed = useEdition();
  const tt = useT();
  const [, setSub] = useSubscribed();
  const [tierId, setTierId] = useState(tierForRegion(deviceRegion()).id);
  const [plan, setPlan] = useState<'year' | 'month'>('year');
  const tier = tiers.find((x) => x.id === tierId)!;
  return (
    <View>
      <Card tint={t.primarySoft} style={{ paddingTop: 28 }}>
        <Sprig style={{ right: -6, top: -8 }} />
        <Label>{ed.name} Plus</Label>
        <H1 style={{ fontSize: 26, marginBottom: 8, paddingRight: 70 }}>{tt('Walk it together')}</H1>
        <Body>{tt('Your daily practice is always free. Plus adds:')}</Body>
        <View style={{ marginTop: 10, gap: 6 }}>
          <Body>✿  {tt('A private circle of 2 to 10 people to check in with')}</Body>
          <Body>✿  {tt('Shared prayer intentions')}</Body>
          <Body>✿  {tt('The full {program}', { program: tt(ed.seasonalProgram) })}</Body>
        </View>
      </Card>
      <Card>
        {(['year', 'month'] as const).map((p) => (
          <Tap key={p} onPress={() => setPlan(p)} style={{ flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 16, borderWidth: 1.5, borderColor: plan === p ? t.primary : t.line, marginBottom: 10, backgroundColor: plan === p ? t.primarySoft : '#fff' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: sans, fontSize: 16, fontWeight: '600', color: t.ink }}>{tt(p === 'year' ? 'Yearly' : 'Monthly')}</Text>
              <Text style={{ fontFamily: sans, fontSize: 13, color: t.muted }}>{tt(p === 'year' ? 'Best value' : 'Cancel any time')}</Text>
            </View>
            <Text style={{ fontFamily: sans, fontSize: 17, fontWeight: '700', color: t.ink }}>{p === 'year' ? tier.year : tier.month}<Text style={{ fontSize: 13, fontWeight: '400', color: t.muted }}>{tt(p === 'year' ? ' / year' : ' / month')}</Text></Text>
          </Tap>
        ))}
        <Button title={tt('Start 7-day free trial')} onPress={() => { setSub(true); onClose?.(); }} />
        <Body muted style={{ fontSize: 12, textAlign: 'center', marginTop: 8 }}>{tt('Preview: no payment is taken. Tapping unlocks Plus on this device.')}</Body>
        <Guess>7-day free trial length</Guess>
      </Card>
      <Card>
        <Label>{tt('Preview only: price tier by country')}</Label>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
          {tiers.map((x) => (
            <Tap key={x.id} onPress={() => setTierId(x.id)} style={{ flex: 1, padding: 8, borderRadius: 12, backgroundColor: x.id === tierId ? t.primary : t.primarySoft }}>
              <Text style={{ textAlign: 'center', fontFamily: sans, fontSize: 13, fontWeight: '600', color: x.id === tierId ? '#fff' : t.primary }}>{tt(x.label)}</Text>
            </Tap>
          ))}
        </View>
        <Body muted style={{ fontSize: 12, marginTop: 8 }}>{tt(tier.examples)}</Body>
      </Card>
    </View>
  );
}
