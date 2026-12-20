import { Coordinates, CalculationMethod, PrayerTimes, Qibla, Madhab, CalculationParameters } from 'adhan';
import { useStored } from '../core/storage';
import { Lang, localeOf } from '../core/i18n';

export type City = { name: string; lat: number; lon: number; tz: string; method: MethodId; hanafi?: boolean };
export type MethodId = 'MuslimWorldLeague' | 'Egyptian' | 'Karachi' | 'UmmAlQura' | 'Dubai' | 'MoonsightingCommittee' | 'NorthAmerica' | 'Kuwait' | 'Qatar' | 'Singapore' | 'Turkey' | 'Tehran';

export const methodLabels: Record<MethodId, string> = {
  MuslimWorldLeague: 'Muslim World League', Egyptian: 'Egyptian General Authority', Karachi: 'University of Islamic Sciences, Karachi',
  UmmAlQura: 'Umm al-Qura, Makkah', Dubai: 'Dubai', MoonsightingCommittee: 'Moonsighting Committee', NorthAmerica: 'ISNA (North America)',
  Kuwait: 'Kuwait', Qatar: 'Qatar', Singapore: 'Singapore / Malaysia / Indonesia', Turkey: 'Diyanet (Turkey)', Tehran: 'Tehran',
};

// Regional default methods are a first guess; the Muslim advisor should confirm per country.
export const cities: City[] = [
  { name: 'Perth', lat: -31.9523, lon: 115.8613, tz: 'Australia/Perth', method: 'MuslimWorldLeague' },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093, tz: 'Australia/Sydney', method: 'MuslimWorldLeague' },
  { name: 'London', lat: 51.5074, lon: -0.1278, tz: 'Europe/London', method: 'MoonsightingCommittee' },
  { name: 'New York', lat: 40.7128, lon: -74.006, tz: 'America/New_York', method: 'NorthAmerica' },
  { name: 'Toronto', lat: 43.6532, lon: -79.3832, tz: 'America/Toronto', method: 'NorthAmerica' },
  { name: 'Jakarta', lat: -6.2088, lon: 106.8456, tz: 'Asia/Jakarta', method: 'Singapore' },
  { name: 'Kuala Lumpur', lat: 3.139, lon: 101.6869, tz: 'Asia/Kuala_Lumpur', method: 'Singapore' },
  { name: 'Karachi', lat: 24.8607, lon: 67.0011, tz: 'Asia/Karachi', method: 'Karachi', hanafi: true },
  { name: 'Lahore', lat: 31.5497, lon: 74.3436, tz: 'Asia/Karachi', method: 'Karachi', hanafi: true },
  { name: 'Dhaka', lat: 23.8103, lon: 90.4125, tz: 'Asia/Dhaka', method: 'Karachi', hanafi: true },
  { name: 'Cairo', lat: 30.0444, lon: 31.2357, tz: 'Africa/Cairo', method: 'Egyptian' },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708, tz: 'Asia/Dubai', method: 'Dubai' },
  { name: 'Riyadh', lat: 24.7136, lon: 46.6753, tz: 'Asia/Riyadh', method: 'UmmAlQura' },
  { name: 'Istanbul', lat: 41.0082, lon: 28.9784, tz: 'Europe/Istanbul', method: 'Turkey', hanafi: true },
  { name: 'Lagos', lat: 6.5244, lon: 3.3792, tz: 'Africa/Lagos', method: 'MuslimWorldLeague' },
];

/** city is a name from the list, or 'gps' to use the phone's saved position in gps. */
export type PrayerSettings = { city: string; method: MethodId | null; hanafi: boolean | null; gps?: { lat: number; lon: number; tz: string; label: string } };
export const GPS = 'gps';

function distanceKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

/** The listed city closest to a point, used for the regional default method. */
export function nearestCity(p: { lat: number; lon: number }): City {
  return cities.reduce((best, c) => (distanceKm(p, c) < distanceKm(p, best) ? c : best), cities[0]);
}
export function usePrayerSettings() {
  return useStored<PrayerSettings>('muslim:prayerSettings', { city: 'Perth', method: null, hanafi: null });
}

export const prayerNames = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const;

function cityDate(tz: string, offsetDays = 0) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const [y, m, d] = parts.split('-').map(Number);
  return new Date(y, m - 1, d + offsetDays);
}

export function resolve(s: PrayerSettings) {
  let city: City;
  if (s.city === GPS && s.gps) {
    const near = nearestCity(s.gps);
    city = { name: s.gps.label, lat: s.gps.lat, lon: s.gps.lon, tz: s.gps.tz, method: near.method, hanafi: near.hanafi };
  } else {
    city = cities.find((c) => c.name === s.city) ?? cities[0];
  }
  const method = s.method ?? city.method;
  const hanafi = s.hanafi ?? !!city.hanafi;
  return { city, method, hanafi };
}

export function computeTimes(s: PrayerSettings, offsetDays = 0) {
  const { city, method, hanafi } = resolve(s);
  const params: CalculationParameters = (CalculationMethod as any)[method]();
  params.madhab = hanafi ? Madhab.Hanafi : Madhab.Shafi;
  const coords = new Coordinates(city.lat, city.lon);
  const pt = new PrayerTimes(coords, cityDate(city.tz, offsetDays), params);
  const list = [pt.fajr, pt.dhuhr, pt.asr, pt.maghrib, pt.isha].map((t, i) => ({ name: prayerNames[i], time: t }));
  return { city, method, hanafi, list, sunrise: pt.sunrise, qibla: Qibla(coords) };
}

export const fmt = (d: Date, tz: string, lang: Lang = 'en') => d.toLocaleTimeString(localeOf[lang], { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz });

export function nextPrayer(s: PrayerSettings) {
  const now = Date.now();
  const today = computeTimes(s);
  const n = today.list.find((p) => p.time.getTime() > now);
  if (n) return { ...n, tz: today.city.tz };
  const tm = computeTimes(s, 1);
  return { ...tm.list[0], tz: tm.city.tz };
}

export function hijriToday(lang: Lang = 'en'): string | null {
  try {
    return new Intl.DateTimeFormat(`${localeOf[lang]}-u-ca-islamic-umalqura`, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  } catch { return null; }
}
