import React from 'react';
import { Platform, Pressable, PressableProps } from 'react-native';
import * as Haptics from 'expo-haptics';

// A faint tick on every tap (Jack, 11 Dec 2026). Can be switched off in Me → Settings.
let enabled = true;
export const HAPTICS_KEY = 'app:haptics';
export const hapticsSupported = Platform.OS === 'ios' || Platform.OS === 'android';
export function setHapticsEnabled(on: boolean) { enabled = on; }

/** The lightest haptic each platform offers (the "selection" tick). */
export function tick() {
  if (enabled && hapticsSupported) Haptics.selectionAsync().catch(() => {});
}

/** Pressable that gives a faint tick when tapped. Used for every button in the app. */
export const Tap = React.forwardRef<any, PressableProps>(function Tap({ onPress, ...rest }, ref) {
  return React.createElement(Pressable, { ref, ...rest, onPress: onPress ? (e: any) => { tick(); onPress(e); } : undefined });
});
