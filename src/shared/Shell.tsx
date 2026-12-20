import { Tap } from '../core/haptics';
import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, Platform, AppState } from 'react-native';
import { syncReminders } from '../core/notify';
import { startPurchases } from '../core/purchases';
import { HAPTICS_KEY, setHapticsEnabled } from '../core/haptics';
import { useTheme, Blossom, Label } from '../core/ui';
import { sans, serif } from '../core/theme';
import { useEdition } from './edition';
import { useStored } from '../core/storage';
import { CircleScreen } from './Circle';
import { MeScreen } from './Me';
import { Onboarding } from './Onboarding';
import { PageTurn } from '../core/PageTurn';
import { useT } from '../core/i18n';

/** Keeps the phone's scheduled reminders in step with the switches in Me and today's prayer times. */
function ReminderSync({ ask }: { ask: boolean }) {
  const ed = useEdition();
  const [rem] = useStored<Record<string, boolean>>(`${ed.id}:reminders`, {});
  const [, wake] = useState(0);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => { if (st === 'active') wake((x) => x + 1); });
    return () => sub.remove();
  }, []);
  const plan = ed.useReminderPlan((id) => (rem ?? {})[id] ?? true);
  useEffect(() => { syncReminders(plan, ask).catch(() => {}); }, [plan, ask]);
  return null;
}

export function Shell({ reminders, topInset = 0 }: { reminders: { id: string; title: string; sub: string }[]; topInset?: number }) {
  const t = useTheme();
  const ed = useEdition();
  const tt = useT();
  const [tab, setTab] = useState(0);
  useEffect(() => { startPurchases(ed.id); }, [ed.id]);
  const [haptics] = useStored<boolean>(HAPTICS_KEY, true);
  useEffect(() => { setHapticsEnabled(haptics ?? true); }, [haptics]);
  const [consent, setConsent, ready] = useStored<boolean>(`${ed.id}:consent`, false);
  const scroll = useRef<any>(null);
  if (!ready) return <View style={{ flex: 1, backgroundColor: t.bg }} />;
  if (!consent) return <Onboarding onDone={async () => { await ed.afterConsent?.().catch(() => {}); setConsent(true); }} />;

  const tabs = [
    { label: tt('Today'), glyph: '☀︎', el: <ed.Today /> },
    { label: tt(ed.practiceTab), glyph: ed.id === 'catholic' ? '✝︎' : '☾', el: <ed.Practice /> },
    { label: tt('Circle'), glyph: '♡', el: <CircleScreen /> },
    { label: tt('Me'), glyph: '❀', el: <MeScreen reminders={reminders} /> },
  ];
  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <ReminderSync ask />
      <View style={{ paddingTop: topInset + 10, paddingHorizontal: 20, paddingBottom: 8, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text style={{ color: t.gold, fontSize: 14 }}>✦</Text>
        <Text style={{ fontFamily: serif, fontSize: 22, color: t.ink, letterSpacing: 0.5 }}>{ed.name}</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} ref={scroll} style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <PageTurn page={tab}>{tabs[tab].el}</PageTurn>
      </ScrollView>
      <View style={{ flexDirection: 'row', borderTopWidth: 1, borderColor: t.line, backgroundColor: '#FFFFFFEE', paddingBottom: Platform.OS === 'ios' ? 24 : 8, paddingTop: 8 }}>
        {tabs.map((x, i) => (
          <Tap key={i} onPress={() => { setTab(i); scroll.current?.scrollTo({ y: 0, animated: false }); }} style={{ flex: 1, alignItems: 'center', gap: 2 }}>
            <Text style={{ fontSize: 20, color: i === tab ? t.primary : t.muted }}>{x.glyph}</Text>
            <Text style={{ fontFamily: sans, fontSize: 11, color: i === tab ? t.primary : t.muted, fontWeight: i === tab ? '700' : '400' }}>{x.label}</Text>
          </Tap>
        ))}
      </View>
    </View>
  );
}
