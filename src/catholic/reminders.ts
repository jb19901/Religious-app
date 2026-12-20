import type { Planned } from '../core/notify';
import { tr, useLang } from '../core/i18n';
import { catholicTexts } from './texts';

// Wording FOR ADVISOR REVIEW.
export function useCatholicReminderPlan(enabled: (id: string) => boolean): Planned[] {
  const lang = useLang();
  const t = (x: string) => tr(lang, x);
  const angelus = catholicTexts[lang].angelus[0][0].replace(/[,.，。]$/, '…');
  const plan: Planned[] = [];
  if (enabled('morning')) plan.push({ id: 'morning', title: t('Morning Offering'), body: t('Begin the day by offering it to God.'), daily: { hour: 7, minute: 0 } });
  if (enabled('angelus')) plan.push({ id: 'angelus', title: catholicTexts[lang].angelusTitle, body: angelus, daily: { hour: 12, minute: 0 } });
  if (enabled('rosary')) plan.push({ id: 'rosary', title: t('Time for the Rosary'), body: t("Today's mysteries are waiting for you."), daily: { hour: 20, minute: 0 } });
  if (enabled('sunday')) plan.push({ id: 'sunday', title: t('Mass tomorrow'), body: t('A gentle reminder to plan for Sunday Mass.'), weekly: { weekday: 7, hour: 18, minute: 0 } });
  return plan;
}
