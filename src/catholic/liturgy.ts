import { addDays, startOfDay } from '../core/dates';

// Gregorian computus (Meeus/Jones/Butcher)
export function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, month - 1, day);
}
export const ashWednesday = (y: number) => addDays(easter(y), -46);
export const goodFriday = (y: number) => addDays(easter(y), -2);
export const pentecost = (y: number) => addDays(easter(y), 49);
export function adventStart(y: number) {
  const xmas = new Date(y, 11, 25); const dow = xmas.getDay();
  return addDays(xmas, -(dow === 0 ? 28 : dow + 21));
}

export type Season = { name: string; color: string; ink: string; note: string };
export function seasonFor(date: Date): Season {
  const d = startOfDay(date), y = d.getFullYear();
  const ash = ashWednesday(y), eas = easter(y), pent = pentecost(y), adv = adventStart(y);
  // Christmas season approximated to end on 12 Jan (Baptism of the Lord moves each year).
  if (d >= adv && d < new Date(y, 11, 25)) return { name: 'Advent', color: '#F0ECF7', ink: '#6E5D9E', note: 'A season of hopeful waiting' };
  if (d >= new Date(y, 11, 25) || d <= new Date(y, 0, 12)) return { name: 'Christmas', color: '#FBF1D9', ink: '#A8873B', note: 'Christ is born' };
  if (d >= ash && d < addDays(eas, -3)) return { name: 'Lent', color: '#F0ECF7', ink: '#6E5D9E', note: 'Prayer, fasting and almsgiving' };
  if (d >= addDays(eas, -3) && d < eas) return { name: 'Easter Triduum', color: '#F3E3E6', ink: '#9A4E5E', note: 'The three holiest days' };
  if (d >= eas && d <= pent) return { name: 'Easter', color: '#FBF1D9', ink: '#A8873B', note: 'He is risen' };
  return { name: 'Ordinary Time', color: '#E5F0E2', ink: '#5E8A58', note: 'Growing in faith day by day' };
}

// ---- Seasonal looks (Jack, 10 Dec 2026: blue is the standard colour; follow the Church's seasons) ----
import type { SeasonLook } from '../shared/season';
export const catholicSeasons: Record<string, SeasonLook> = {
  ordinary: { key: 'ordinary', name: 'Ordinary Time', note: 'Growing in faith day by day', primary: '#5B7DB1', primarySoft: '#EDF2F9', tint: '#EEF3FA', ink: '#3F5F92' },
  advent: { key: 'advent', name: 'Advent', note: 'A season of hopeful waiting', primary: '#76599F', primarySoft: '#F1EDF7', tint: '#F1EDF7', ink: '#5E4785' },
  gaudete: { key: 'gaudete', name: 'Gaudete Sunday', note: 'Rejoice! The Lord is near', primary: '#C0708B', primarySoft: '#FAEDF1', tint: '#FAEDF1', ink: '#9A4F69' },
  christmas: { key: 'christmas', name: 'Christmas', note: 'Christ is born', primary: '#B08A3E', primarySoft: '#FBF5E6', tint: '#FDF8EC', ink: '#8E6D2C' },
  lent: { key: 'lent', name: 'Lent', note: 'Prayer, fasting and almsgiving', primary: '#6E5596', primarySoft: '#F0ECF6', tint: '#F0ECF6', ink: '#56407C' },
  laetare: { key: 'laetare', name: 'Laetare Sunday', note: 'Rejoice, Jerusalem', primary: '#C0708B', primarySoft: '#FAEDF1', tint: '#FAEDF1', ink: '#9A4F69' },
  triduum: { key: 'triduum', name: 'Easter Triduum', note: 'The three holiest days', primary: '#A8463F', primarySoft: '#F8EAE8', tint: '#F8EAE8', ink: '#87352F' },
  easter: { key: 'easter', name: 'Easter', note: 'He is risen, alleluia', primary: '#B08A3E', primarySoft: '#FBF5E6', tint: '#FDF8EC', ink: '#8E6D2C' },
  pentecost: { key: 'pentecost', name: 'Pentecost', note: 'Come, Holy Spirit', primary: '#B04A3E', primarySoft: '#F9EAE7', tint: '#F9EAE7', ink: '#8C382F' },
};
export function catholicSeasonKey(date: Date): string {
  const d = startOfDay(date), y = d.getFullYear();
  const ash = ashWednesday(y), eas = easter(y), pent = pentecost(y), adv = adventStart(y);
  const same = (a: Date, b: Date) => startOfDay(a).getTime() === startOfDay(b).getTime();
  if (same(d, addDays(adv, 14))) return 'gaudete';
  if (same(d, addDays(ash, 25))) return 'laetare';
  if (same(d, pent)) return 'pentecost';
  const s = seasonFor(d).name;
  return { Advent: 'advent', Christmas: 'christmas', Lent: 'lent', 'Easter Triduum': 'triduum', Easter: 'easter' }[s] ?? 'ordinary';
}
