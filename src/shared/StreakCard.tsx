import React from 'react';
import { View, Text } from 'react-native';
import { Card, Body, H2, Blossom, useTheme } from '../core/ui';
import { addDays, dayKey } from '../core/dates';
import { sans } from '../core/theme';
import { useLog } from './useLog';
import { useT, useLang, localeOf } from '../core/i18n';

export function StreakCard() {
  const t = useTheme();
  const { streak, kept } = useLog();
  const tt = useT();
  const lang = useLang();
  const days = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i - 6));
  return (
    <Card>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flex: 1 }}>
          <H2 style={{ marginBottom: 2 }}>{tt(streak.count === 1 ? '{n} day on the path' : '{n} days on the path', { n: streak.count })}</H2>
          <Body muted style={{ fontSize: 13 }}>{tt('One grace day each week keeps a single slip from breaking your rhythm.')}</Body>
        </View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 }}>
        {days.map((d) => {
          const ok = kept(dayKey(d));
          const isToday = dayKey(d) === dayKey(new Date());
          return (
            <View key={dayKey(d)} style={{ alignItems: 'center', gap: 4 }}>
              <View style={{ width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: 17, borderWidth: isToday ? 1.5 : 0, borderColor: t.gold, borderStyle: 'dashed' }}>
                {ok ? <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: t.primary, borderWidth: 2, borderColor: t.gold, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#fff', fontSize: 10 }}>✦</Text></View> : <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: t.line }} />}
              </View>
              <Text style={{ fontFamily: sans, fontSize: 11, color: t.muted }}>{d.toLocaleDateString(localeOf[lang], { weekday: 'narrow' })}</Text>
            </View>
          );
        })}
      </View>
      {streak.missedYesterday ? (
        <View style={{ marginTop: 14, backgroundColor: t.sky, borderRadius: 14, padding: 12 }}>
          <Body style={{ fontSize: 14 }}>{tt("Yesterday slipped by, and that's alright.")} {streak.graceUsed ? tt('A grace day is holding your place.') + ' ' : ''}{tt('Begin again with one small step today.')}</Body>
        </View>
      ) : null}
    </Card>
  );
}
