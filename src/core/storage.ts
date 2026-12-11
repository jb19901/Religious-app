import { useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Everything is stored on the device only (privacy-first). No account, no server.
const listeners = new Map<string, Set<(v: any) => void>>();
const cache = new Map<string, any>();

export function useStored<T>(key: string, initial: T): [T, (v: T | ((p: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(cache.has(key) ? cache.get(key) : initial);
  const [ready, setReady] = useState(cache.has(key));

  useEffect(() => {
    let alive = true;
    const l = (v: any) => alive && setValue(v);
    if (!listeners.has(key)) listeners.set(key, new Set());
    listeners.get(key)!.add(l);
    if (!cache.has(key)) {
      const done = (v: any) => { cache.set(key, v); if (!alive) return; setValue(v); setReady(true); };
      // Storage can be unavailable (e.g. sandboxed web preview): fall back to memory.
      Promise.resolve().then(() => AsyncStorage.getItem(key))
        .then((raw) => done(raw != null ? JSON.parse(raw) : initial))
        .catch(() => done(initial));
    }
    return () => { alive = false; listeners.get(key)!.delete(l); };
  }, [key]);

  const set = useCallback((v: T | ((p: T) => T)) => {
    const prev = cache.has(key) ? cache.get(key) : initial;
    setStored(key, typeof v === 'function' ? (v as any)(prev) : v);
  }, [key]);

  return [value, set, ready];
}

/** Save a value from outside a component (e.g. after an async permission prompt). */
export function setStored<T>(key: string, next: T) {
  cache.set(key, next);
  Promise.resolve().then(() => AsyncStorage.setItem(key, JSON.stringify(next))).catch(() => {});
  listeners.get(key)?.forEach((l) => l(next));
}

/** Read a value from outside a component. */
export async function getStored<T>(key: string, initial: T): Promise<T> {
  if (cache.has(key)) return cache.get(key) ?? initial;
  try { const raw = await AsyncStorage.getItem(key); return raw != null ? JSON.parse(raw) : initial; } catch { return initial; }
}

export async function clearAll(prefix: string) {
  let keys: string[] = [];
  try { keys = (await AsyncStorage.getAllKeys()).filter((k) => k.startsWith(prefix)); await AsyncStorage.removeMany(keys); } catch {}
  keys = Array.from(new Set([...keys, ...Array.from(cache.keys()).filter((k) => k.startsWith(prefix))]));
  keys.forEach((k) => { cache.delete(k); listeners.get(k)?.forEach((l) => l(undefined)); });
}
