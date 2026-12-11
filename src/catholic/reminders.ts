import type { Planned } from '../core/notify';

// Wording FOR ADVISOR REVIEW.
export function useCatholicReminderPlan(enabled: (id: string) => boolean): Planned[] {
  const plan: Planned[] = [];
  if (enabled('morning')) plan.push({ id: 'morning', title: 'Morning Offering', body: 'Begin the day by offering it to God.', daily: { hour: 7, minute: 0 } });
  if (enabled('angelus')) plan.push({ id: 'angelus', title: 'The Angelus', body: 'The angel of the Lord declared unto Mary…', daily: { hour: 12, minute: 0 } });
  if (enabled('rosary')) plan.push({ id: 'rosary', title: 'Time for the Rosary', body: "Today's mysteries are waiting for you.", daily: { hour: 20, minute: 0 } });
  if (enabled('sunday')) plan.push({ id: 'sunday', title: 'Mass tomorrow', body: 'A gentle reminder to plan for Sunday Mass.', weekly: { weekday: 7, hour: 18, minute: 0 } });
  return plan;
}
