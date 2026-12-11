import React, { createContext, useContext, useState } from 'react';
import { View, Text, Pressable, StyleSheet, ViewStyle, TextStyle, Linking } from 'react-native';
import Svg, { Circle, Ellipse, G, Path } from 'react-native-svg';
import { Theme, serif, sans } from './theme';

export const ThemeCtx = createContext<Theme>(null as any);
export const useTheme = () => useContext(ThemeCtx);
/** Edition-specific corner ornament for hero cards. */
export const CornerCtx = createContext<React.ComponentType<{ size?: number }> | null>(null);

/** Soft five-petal blossom used as the app's floral accent. */
export function Blossom({ size = 40, color, center, opacity = 1, rotate = 0 }: { size?: number; color?: string; center?: string; opacity?: number; rotate?: number }) {
  const t = useTheme();
  const petals = [0, 72, 144, 216, 288];
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" style={{ opacity }}>
      <G rotation={rotate} origin="50,50">
        {petals.map((a) => (
          <Ellipse key={a} cx="50" cy="27" rx="15" ry="22" fill={color ?? t.petal} rotation={a} origin="50,50" />
        ))}
        <Circle cx="50" cy="50" r="10" fill={center ?? t.gold} opacity={0.85} />
      </G>
    </Svg>
  );
}

export function Leaf({ size = 28, rotate = 0, opacity = 1 }: { size?: number; rotate?: number; opacity?: number }) {
  const t = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" style={{ opacity }}>
      <G rotation={rotate} origin="50,50">
        <Path d="M50 92 C20 70 18 30 50 8 C82 30 80 70 50 92 Z" fill={t.leaf} />
        <Path d="M50 88 L50 16" stroke="#FFFFFF" strokeWidth="3" opacity={0.6} />
      </G>
    </Svg>
  );
}

/** A small sprig of blossoms + leaves for corners of hero cards. */
export function Sprig({ style }: { style?: ViewStyle }) {
  const t = useTheme();
  const Corner = useContext(CornerCtx);
  if (Corner) return <Corner />;
  return (
    <View pointerEvents="none" style={[{ position: 'absolute', width: 110, height: 90 }, style]}>
      <View style={{ position: 'absolute', right: 34, top: 30 }}><Leaf size={34} rotate={-50} /></View>
      <View style={{ position: 'absolute', right: 6, top: 52 }}><Leaf size={28} rotate={200} opacity={0.8} /></View>
      <View style={{ position: 'absolute', right: 0, top: 0 }}><Blossom size={56} /></View>
      <View style={{ position: 'absolute', right: 48, top: 4 }}><Blossom size={30} color={t.petalDeep} rotate={20} opacity={0.75} /></View>
    </View>
  );
}

export function Card({ children, style, tint }: { children: React.ReactNode; style?: ViewStyle; tint?: string }) {
  const t = useTheme();
  return <View style={[styles.card, { backgroundColor: tint ?? t.card, borderColor: t.gold + '55' }, style]}>{children}</View>;
}

export function H1({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  const t = useTheme();
  return <Text style={[{ fontFamily: serif, fontSize: 32, color: t.ink, letterSpacing: 0.3, fontVariant: ['lining-nums'] }, style]}>{children}</Text>;
}
export function H2({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  const t = useTheme();
  return <Text style={[{ fontFamily: serif, fontSize: 22, color: t.ink, marginBottom: 6, fontVariant: ['lining-nums'] }, style]}>{children}</Text>;
}
export function Body({ children, style, muted }: { children: React.ReactNode; style?: TextStyle; muted?: boolean }) {
  const t = useTheme();
  return <Text style={[{ fontFamily: sans, fontSize: 15, lineHeight: 22, color: muted ? t.muted : t.ink }, style]}>{children}</Text>;
}
export function Label({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  const t = useTheme();
  return <Text style={[{ fontFamily: sans, fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: t.gold, fontWeight: '600', marginBottom: 6 }, style]}>{children}</Text>;
}

/** Marks religious text that is placeholder and must be checked by the edition's advisor. */
export function Review({ note }: { note?: string }) {
  return (
    <View style={styles.review}>
      <Text style={styles.reviewText}>FOR ADVISOR REVIEW{note ? ` · ${note}` : ''}</Text>
    </View>
  );
}
/** Marks a product/technical guess Jack should confirm. */
export function Guess({ children }: { children: React.ReactNode }) {
  return (
    <View style={[styles.review, { backgroundColor: '#EEF0FA', borderColor: '#CDD3EE' }]}>
      <Text style={[styles.reviewText, { color: '#5D6698' }]}>GUESS · {children}</Text>
    </View>
  );
}

export function Button({ title, onPress, kind = 'primary', style, small }: { title: string; onPress: () => void; kind?: 'primary' | 'soft' | 'ghost' | 'gold'; style?: ViewStyle; small?: boolean }) {
  const t = useTheme();
  const bg = kind === 'primary' ? t.primary : kind === 'soft' ? t.primarySoft : kind === 'gold' ? t.gold : 'transparent';
  const fg = kind === 'primary' || kind === 'gold' ? '#FFFFFF' : t.primary;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ backgroundColor: bg, paddingVertical: small ? 8 : 13, paddingHorizontal: small ? 14 : 20, borderRadius: 999, alignItems: 'center', opacity: pressed ? 0.75 : 1, borderWidth: kind === 'ghost' ? 1 : 0, borderColor: t.primary }, style]}>
      <Text style={{ color: fg, fontFamily: sans, fontWeight: '600', fontSize: small ? 13 : 15 }}>{title}</Text>
    </Pressable>
  );
}

export function CheckRow({ title, sub, done, onToggle, right, locked }: { title: string; sub?: string; done: boolean; onToggle: () => void; right?: React.ReactNode; locked?: boolean }) {
  const t = useTheme();
  return (
    <Pressable onPress={onToggle} style={({ pressed }) => [styles.row, { borderColor: t.line, opacity: pressed ? 0.7 : 1 }]}>
      <View style={[styles.check, { borderColor: done ? t.primary : t.line, backgroundColor: done ? t.primary : '#fff' }]}>
        {done ? <Text style={{ color: '#fff', fontSize: 14, fontWeight: '700' }}>✓</Text> : null}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: sans, fontSize: 16, color: t.ink, textDecorationLine: done ? 'line-through' : 'none', opacity: done ? 0.6 : 1 }}>{title}{locked ? '  🔒' : ''}</Text>
        {sub ? <Text style={{ fontFamily: sans, fontSize: 13, color: t.muted, marginTop: 2 }}>{sub}</Text> : null}
      </View>
      {right}
    </Pressable>
  );
}

export function LinkText({ url, children }: { url: string; children: React.ReactNode }) {
  const t = useTheme();
  return <Text onPress={() => Linking.openURL(url)} style={{ color: t.primary, fontFamily: sans, fontSize: 15, fontWeight: '600' }}>{children}</Text>;
}

export function Expander({ title, children, tag }: { title: string; children: React.ReactNode; tag?: React.ReactNode }) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <View style={{ borderBottomWidth: 1, borderColor: t.line }}>
      <Pressable onPress={() => setOpen(!open)} style={{ paddingVertical: 14, flexDirection: 'row', alignItems: 'center' }}>
        <Text style={{ flex: 1, fontFamily: serif, fontSize: 19, color: t.ink }}>{title}</Text>
        <Text style={{ color: t.muted, fontSize: 18 }}>{open ? '−' : '+'}</Text>
      </Pressable>
      {open ? <View style={{ paddingBottom: 14 }}>{tag}{children}</View> : null}
    </View>
  );
}

export function Pill({ text, color, bg }: { text: string; color?: string; bg?: string }) {
  const t = useTheme();
  return (
    <View style={{ alignSelf: 'flex-start', backgroundColor: bg ?? t.primarySoft, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 }}>
      <Text style={{ fontFamily: sans, fontSize: 12, color: color ?? t.primary, fontWeight: '600' }}>{text}</Text>
    </View>
  );
}

export function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  const t = useTheme();
  return (
    <Pressable onPress={() => onChange(!on)} style={{ width: 46, height: 28, borderRadius: 14, backgroundColor: on ? t.primary : t.line, padding: 3, justifyContent: 'center' }}>
      <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: '#fff', alignSelf: on ? 'flex-end' : 'flex-start' }} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 18, padding: 20, marginBottom: 16, borderWidth: 0.75, shadowColor: '#A08A5A', shadowOpacity: 0.08, shadowRadius: 18, shadowOffset: { width: 0, height: 4 }, elevation: 2, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, gap: 12 },
  check: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  review: { alignSelf: 'flex-start', backgroundColor: '#FFF6E5', borderColor: '#F0DDB0', borderWidth: 1, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, marginVertical: 6 },
  reviewText: { fontSize: 10, letterSpacing: 0.8, color: '#A07C2C', fontWeight: '700', fontFamily: sans },
});
