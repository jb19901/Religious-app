import React, { useState } from 'react';
import { View, Pressable, Text } from 'react-native';
import { Card, H1, H2, Body, Button, Guess, Sprig, useTheme, Label } from '../core/ui';
import { sans } from '../core/theme';
import { useEdition } from './edition';
import { useSubscribed } from './useLog';
import { tiers, tierForRegion, deviceRegion } from './pricing';

export function Paywall({ onClose }: { onClose?: () => void }) {
  const t = useTheme();
  const ed = useEdition();
  const [, setSub] = useSubscribed();
  const [tierId, setTierId] = useState(tierForRegion(deviceRegion()).id);
  const [plan, setPlan] = useState<'year' | 'month'>('year');
  const tier = tiers.find((x) => x.id === tierId)!;
  return (
    <View>
      <Card tint={t.primarySoft} style={{ paddingTop: 28 }}>
        <Sprig style={{ right: -6, top: -8 }} />
        <Label>{ed.name} Plus</Label>
        <H1 style={{ fontSize: 26, marginBottom: 8, paddingRight: 70 }}>Walk it together</H1>
        <Body>Your daily practice is always free. Plus adds:</Body>
        <View style={{ marginTop: 10, gap: 6 }}>
          <Body>✿  A private circle of 2 to 10 people to check in with</Body>
          <Body>✿  Shared prayer intentions</Body>
          <Body>✿  The full {ed.seasonalProgram}</Body>
        </View>
      </Card>
      <Card>
        {(['year', 'month'] as const).map((p) => (
          <Pressable key={p} onPress={() => setPlan(p)} style={{ flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 16, borderWidth: 1.5, borderColor: plan === p ? t.primary : t.line, marginBottom: 10, backgroundColor: plan === p ? t.primarySoft : '#fff' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: sans, fontSize: 16, fontWeight: '600', color: t.ink }}>{p === 'year' ? 'Yearly' : 'Monthly'}</Text>
              <Text style={{ fontFamily: sans, fontSize: 13, color: t.muted }}>{p === 'year' ? 'Best value' : 'Cancel any time'}</Text>
            </View>
            <Text style={{ fontFamily: sans, fontSize: 17, fontWeight: '700', color: t.ink }}>{p === 'year' ? tier.year : tier.month}<Text style={{ fontSize: 13, fontWeight: '400', color: t.muted }}>{p === 'year' ? ' / year' : ' / month'}</Text></Text>
          </Pressable>
        ))}
        <Button title="Start 7-day free trial" onPress={() => { setSub(true); onClose?.(); }} />
        <Body muted style={{ fontSize: 12, textAlign: 'center', marginTop: 8 }}>Prototype: no payment is taken. Tapping unlocks Plus on this device.</Body>
        <Guess>7-day free trial length</Guess>
      </Card>
      <Card>
        <Label>Preview only: price tier by country</Label>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
          {tiers.map((x) => (
            <Pressable key={x.id} onPress={() => setTierId(x.id)} style={{ flex: 1, padding: 8, borderRadius: 12, backgroundColor: x.id === tierId ? t.primary : t.primarySoft }}>
              <Text style={{ textAlign: 'center', fontFamily: sans, fontSize: 13, fontWeight: '600', color: x.id === tierId ? '#fff' : t.primary }}>{x.label}</Text>
            </Pressable>
          ))}
        </View>
        <Body muted style={{ fontSize: 12, marginTop: 8 }}>{tier.examples}</Body>
      </Card>
    </View>
  );
}
