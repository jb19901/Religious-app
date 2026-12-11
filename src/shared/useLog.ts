import { useEffect } from 'react';
import { useStored } from '../core/storage';
import { addDays, dayKey, streakInfo } from '../core/dates';
import { useEdition } from './edition';

type Log = Record<string, string[]>;

export function useLog() {
  const ed = useEdition();
  const [log, setLog, ready] = useStored<Log>(`${ed.id}:log`, {});
  const [seeded, setSeeded, seedReady] = useStored<boolean>(`${ed.id}:seeded`, false);

  // Prototype only: pre-fill a believable past week so streaks and grace days are visible.
  useEffect(() => {
    if (!ready || !seedReady || seeded) return;
    const demo: Log = { ...log };
    const now = new Date();
    for (let i = 1; i <= 12; i++) {
      if (i === 5) continue; // a missed day, forgiven by a grace day
      demo[dayKey(addDays(now, -i))] = ed.coreItems.slice(0, 3 + (i % 3));
    }
    setLog(demo);
    setSeeded(true);
  }, [ready, seedReady, seeded]);

  const safe = log ?? {};
  const isDone = (id: string, d = new Date()) => (safe[dayKey(d)] ?? []).includes(id);
  const toggle = (id: string, d = new Date()) => setLog((p) => {
    const k = dayKey(d); const cur = (p ?? {})[k] ?? [];
    return { ...(p ?? {}), [k]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] };
  });
  const kept = (k: string) => ed.keptRule(safe[k] ?? []);
  const streak = streakInfo(kept);
  return { log: safe, isDone, toggle, kept, streak, doneToday: safe[dayKey(new Date())] ?? [] };
}

export function useSubscribed() {
  const ed = useEdition();
  return useStored<boolean>(`${ed.id}:subscribed`, false);
}
