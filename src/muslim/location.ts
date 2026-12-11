import { Platform } from 'react-native';
import * as Location from 'expo-location';
import { nearestCity } from './prayer';

export type GpsPlace = { lat: number; lon: number; tz: string; label: string };

/** Ask for permission and read the phone's position. Returns null if the person says no. */
export async function locateMe(): Promise<GpsPlace | null> {
  try {
    const perm = await Location.requestForegroundPermissionsAsync();
    if (!perm.granted) return null;
    // Prayer times only need a rough position, so prefer the fast, low-power reading.
    const pos = (await Location.getLastKnownPositionAsync()) ?? (await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }));
    const lat = pos.coords.latitude, lon = pos.coords.longitude;
    let label = 'My location';
    if (Platform.OS !== 'web') {
      try {
        const [a] = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lon });
        label = a?.city || a?.subregion || a?.region || label;
      } catch {}
    }
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || nearestCity({ lat, lon }).tz;
    return { lat: Math.round(lat * 1000) / 1000, lon: Math.round(lon * 1000) / 1000, tz, label };
  } catch {
    return null;
  }
}
