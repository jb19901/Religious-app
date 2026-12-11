import { Platform } from 'react-native';

// Light, breezy, a little angelic, with soft floral accents (Jack's direction, Dec 2026).
export type Theme = {
  bg: string; card: string; ink: string; muted: string; line: string;
  gold: string; primary: string; primarySoft: string; petal: string; petalDeep: string; leaf: string; sky: string;
};

const base = {
  bg: '#FBF8F4',      // warm ivory
  card: '#FFFFFF',
  ink: '#3B3F4C',     // soft slate, never pure black
  muted: '#8C909C',
  line: '#EFE8DE',
  gold: '#B8924A',    // gilded gold
  leaf: '#BFD6B8',    // sage leaf
  sky: '#EAF2FA',     // pale morning sky
};

export const catholicTheme: Theme = {
  ...base,
  primary: '#5B7DB1',     // Marian blue, deepened for a regal feel
  primarySoft: '#EDF2F9',
  petal: '#F4CDD4',       // blush rose
  petalDeep: '#F5C98B',   // butter peach
};

export const muslimTheme: Theme = {
  ...base,
  bg: '#FBF6EC',          // warm cream, like illuminated paper
  primary: '#356E5C',     // deep emerald, from the mihrab art
  primarySoft: '#EAF1EC',
  petal: '#F1AE9F',       // soft coral
  petalDeep: '#E58E7E',
  gold: '#C9A45C',
};

// Elegant display serif (Cormorant Garamond, loaded in App.tsx), with system fallbacks.
export const serif = Platform.select({ web: 'CormorantGaramond_600SemiBold, Georgia, serif', default: 'CormorantGaramond_600SemiBold' });
export const sans = Platform.select({ ios: 'System', android: 'sans-serif', default: '-apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' });
