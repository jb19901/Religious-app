import { useMemo } from 'react';
import type { Planned } from '../core/notify';
import { computeTimes, usePrayerSettings } from './prayer';
import { tr, useLang } from '../core/i18n';

const DAYS_AHEAD = 6; // 5 prayers + Quran x 6 days = 36 alerts, under the iOS limit of 64

// Wording FOR ADVISOR REVIEW.
export function useMuslimReminderPlan(enabled: (id: string) => boolean): Planned[] {
  const [s] = usePrayerSettings();
  const lang = useLang();
  const t = (x: string, v?: Record<string, string>) => tr(lang, x, v);
  const settings = s ?? { city: 'Perth', method: null, hanafi: null };
  const dayKey = new Date().toDateString(); // re-plan when the day changes
  const flags = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'quran'].map(enabled).join();
  return useMemo(() => {
    const plan: Planned[] = [];
    for (let d = 0; d < DAYS_AHEAD; d++) {
      const times = computeTimes(settings, d);
      for (const p of times.list) {
        const id = p.name.toLowerCase();
        if (enabled(id)) plan.push({ id: `${id}-${d}`, title: t(p.name), body: t("It's time for {prayer} in {city}.", { prayer: t(p.name), city: t(times.city.name) }), at: p.time });
      }
      if (enabled('quran')) {
        const isha = times.list[4].time;
        plan.push({ id: `quran-${d}`, title: t('Your Quran portion'), body: t("A few minutes with today's reading."), at: new Date(isha.getTime() + 30 * 60000) });
      }
    }
    return plan;
  }, [JSON.stringify(settings), dayKey, flags, lang]);
}
