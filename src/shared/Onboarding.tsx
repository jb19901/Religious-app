import React from 'react';
import { View, ScrollView } from 'react-native';
import { H1, Body, Button, Blossom, Leaf, useTheme } from '../core/ui';
import { useEdition } from './edition';

export function Onboarding({ onDone }: { onDone: () => void | Promise<void> }) {
  const t = useTheme();
  const ed = useEdition();
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, backgroundColor: t.bg }} contentContainerStyle={{ flexGrow: 1, padding: 28, justifyContent: 'center' }}>
      <View style={{ alignItems: 'center', marginBottom: 12 }}>
        <ed.HeroArt size={210} />
      </View>
      <H1 style={{ textAlign: 'center', fontSize: 40 }}>{ed.name}</H1>
      <Body muted style={{ textAlign: 'center', marginTop: 8, fontSize: 16 }}>{ed.tagline}</Body>
      <Body style={{ textAlign: 'center', marginTop: 28 }}>{ed.welcome}</Body>
      <View style={{ backgroundColor: '#fff', borderRadius: 18, padding: 16, marginTop: 28, borderWidth: 1, borderColor: t.line }}>
        <Body style={{ fontSize: 14 }}>🔒  Your faith is personal. What you log stays on this phone. {ed.id === 'muslim' ? "We'll ask for your location only to work out prayer times and qibla, and you can say no." : 'No account needed, no ads, no tracking.'}</Body>
      </View>
      <Button style={{ marginTop: 24 }} title="I agree, let's begin" onPress={onDone} />
    </ScrollView>
  );
}
