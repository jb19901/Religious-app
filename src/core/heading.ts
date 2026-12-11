import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import * as Location from 'expo-location';

/** Live compass heading in degrees from true North (null on web or without permission). */
export function useHeading(active = true): number | null {
  const [heading, setHeading] = useState<number | null>(null);
  useEffect(() => {
    if (!active || Platform.OS === 'web') return;
    let sub: Location.LocationSubscription | null = null;
    let alive = true;
    (async () => {
      try {
        const perm = await Location.getForegroundPermissionsAsync();
        if (!perm.granted) return;
        const s = await Location.watchHeadingAsync((h) => {
          const v = h.trueHeading >= 0 ? h.trueHeading : h.magHeading;
          if (alive) setHeading(v);
        });
        if (alive) sub = s; else s.remove();
      } catch {}
    })();
    return () => { alive = false; sub?.remove(); };
  }, [active]);
  return heading;
}
