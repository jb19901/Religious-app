// Placeholder religious content for the Muslim advisor to review.
export const RAMADAN_START_2027 = new Date(2027, 1, 8);  // ~8 Feb 2027, depends on moon sighting
export const EID_FITR_2027 = new Date(2027, 2, 10);       // ~10 Mar 2027, estimate

export const dhikr = [
  { arabic: 'سُبْحَانَ ٱللَّٰهِ', translit: 'SubhanAllah', meaning: 'Glory be to God', count: 33 },
  { arabic: 'ٱلْحَمْدُ لِلَّٰهِ', translit: 'Alhamdulillah', meaning: 'All praise is due to God', count: 33 },
  { arabic: 'ٱللَّٰهُ أَكْبَرُ', translit: 'Allahu Akbar', meaning: 'God is the Greatest', count: 34 },
];

export const quranLink = (juz: number) => `https://quran.com/juz/${juz}`;

// ---- Seasonal looks (Jack, 10 Dec 2026: green is the standard colour; change with the Islamic year) ----
// Which occasions get a look, and their colours, are guesses for the Muslim advisor to review.
import type { SeasonLook } from '../shared/season';
export const muslimSeasons: Record<string, SeasonLook> = {
  standard: { key: 'standard', name: 'Everyday', note: '', primary: '#356E5C', primarySoft: '#EAF1EC', tint: '#EAF1EC', ink: '#2B5A4B' },
  ramadan: { key: 'ramadan', name: 'Ramadan', note: 'Ramadan Mubarak', primary: '#2F4B7C', primarySoft: '#EAEEF6', tint: '#EAEEF6', ink: '#263E66' },
  laylatulqadr: { key: 'laylatulqadr', name: 'Last ten nights', note: 'Seek Laylat al-Qadr', primary: '#283A66', primarySoft: '#E8EBF4', tint: '#E8EBF4', ink: '#1F2F54' },
  eidfitr: { key: 'eidfitr', name: 'Eid al-Fitr', note: 'Eid Mubarak', primary: '#B08A3E', primarySoft: '#FBF5E6', tint: '#FDF8EC', ink: '#8E6D2C' },
  dhulhijjah: { key: 'dhulhijjah', name: 'First ten days of Dhul Hijjah', note: 'The best days of the year', primary: '#2E7A78', primarySoft: '#E6F2F1', tint: '#E6F2F1', ink: '#236160' },
  eidadha: { key: 'eidadha', name: 'Eid al-Adha', note: 'Eid Mubarak', primary: '#B08A3E', primarySoft: '#FBF5E6', tint: '#FDF8EC', ink: '#8E6D2C' },
  mawlid: { key: 'mawlid', name: 'Mawlid', note: 'Mawlid an-Nabi', primary: '#4F8A6C', primarySoft: '#EDF5EF', tint: '#EEF6EF', ink: '#3C6E55' },
  muharram: { key: 'muharram', name: 'Muharram', note: 'A new Islamic year', primary: '#4A6660', primarySoft: '#EDF1F0', tint: '#EDF1F0', ink: '#3A524D' },
};
/** Hijri month (1-12) and day from the Umm al-Qura calendar; real dates depend on moon sighting. */
export function hijriParts(date: Date): { month: number; day: number } | null {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { month: 'numeric', day: 'numeric' }).formatToParts(date);
    const month = Number(parts.find((p) => p.type === 'month')?.value), day = Number(parts.find((p) => p.type === 'day')?.value);
    return month && day ? { month, day } : null;
  } catch { return null; }
}
export function muslimSeasonKey(date: Date): string {
  const h = hijriParts(date);
  if (!h) return 'standard';
  if (h.month === 9) return h.day >= 21 ? 'laylatulqadr' : 'ramadan';
  if (h.month === 10 && h.day <= 3) return 'eidfitr';
  if (h.month === 12 && h.day <= 9) return 'dhulhijjah';
  if (h.month === 12 && h.day <= 13) return 'eidadha';
  if (h.month === 1 && h.day <= 10) return 'muharram';
  if (h.month === 3 && h.day === 12) return 'mawlid'; // optional: shown only if the user turns it on
  return 'standard';
}
