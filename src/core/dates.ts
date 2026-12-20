import { Lang, localeOf } from './i18n';

export const dayKey = (d: Date) => {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
};
export const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const startOfDay = (d: Date) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
export const daysBetween = (a: Date, b: Date) => Math.round((startOfDay(b).getTime() - startOfDay(a).getTime()) / 86400000);
export const longDate = (d: Date, lang: Lang = 'en') => d.toLocaleDateString(localeOf[lang], { weekday: 'long', day: 'numeric', month: 'long' });
export const shortDate = (d: Date, lang: Lang = 'en') => d.toLocaleDateString(localeOf[lang], { day: 'numeric', month: 'short' });

/**
 * Streak with "grace days": one missed day in any 7 is forgiven, so a single slip
 * doesn't wipe out weeks of effort. Two misses in a row end the streak.
 * (Product guess — tweak after user testing.)
 */
export function streakInfo(kept: (key: string) => boolean, today = new Date()) {
  let d = kept(dayKey(today)) ? today : addDays(today, -1);
  let count = 0, lastMiss = -99, graceUsed = false;
  for (let i = 0; i < 400; i++) {
    if (kept(dayKey(addDays(d, -i)))) { count++; continue; }
    if (i - lastMiss >= 7 && kept(dayKey(addDays(d, -i - 1)))) { lastMiss = i; if (i === 0) graceUsed = true; continue; }
    break;
  }
  const missedYesterday = !kept(dayKey(addDays(today, -1)));
  return { count, graceUsed, missedYesterday };
}
