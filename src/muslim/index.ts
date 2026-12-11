import { Edition } from '../shared/edition';
import { muslimTheme } from '../core/theme';
import { MuslimToday } from './Today';
import { MuslimPractice } from './Practice';
import { MihrabTree, MuslimCorner } from './Art';
import { muslimSeasons, muslimSeasonKey } from './content';
import { useMuslimReminderPlan } from './reminders';
import { locateMe } from './location';
import { GPS, PrayerSettings } from './prayer';
import { getStored, setStored } from '../core/storage';

export const muslim: Edition = {
  id: 'muslim',
  name: 'Salah Circle',
  tagline: 'A calm daily companion for your salah and deen',
  theme: muslimTheme,
  welcome: 'Each day we\'ll show your five prayers at your local times, your Quran portion, fasting and dhikr. Small, steady steps, with no guilt when you slip.',
  greeting: () => 'Assalamu alaikum',
  practiceTab: 'Practice',
  HeroArt: MihrabTree,
  CornerArt: MuslimCorner,
  seasons: muslimSeasons,
  seasonKey: muslimSeasonKey,
  standardSeason: 'standard',
  optionalSeasons: [{ key: 'mawlid', label: 'Mark Mawlid', sub: 'Show Mawlid an-Nabi colours on 12 Rabi al-Awwal' }],
  Today: MuslimToday,
  Practice: MuslimPractice,
  coreItems: ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'quran', 'dhikr'],
  keptRule: (ids) => ids.length > 0,
  seasonalProgram: 'Ramadan program',
  useReminderPlan: useMuslimReminderPlan,
  // Prayer times need a location: ask right after the welcome screen. Saying no keeps the city list.
  afterConsent: async () => {
    const place = await locateMe();
    if (!place) return;
    const key = 'muslim:prayerSettings';
    const cur = await getStored<PrayerSettings>(key, { city: 'Perth', method: null, hanafi: null });
    setStored(key, { ...cur, city: GPS, gps: place });
  },
  circle: {
    checkInLabel: 'I prayed all five today',
    intentionWord: 'Dua requests',
    members: [
      { name: 'Aisha', checkedIn: true },
      { name: 'Yusuf', checkedIn: false },
      { name: 'Maryam', checkedIn: true },
    ],
    intentions: [
      { who: 'Aisha', text: 'Please make dua for my exams next week.', prayed: 3 },
      { who: 'Yusuf', text: 'For my father\'s recovery.', prayed: 4 },
      { who: 'Maryam', text: 'That I keep up Fajr this winter.', prayed: 2 },
    ],
  },
};

export const muslimReminders = [
  { id: 'fajr', title: 'Fajr adhan', sub: 'At prayer time' },
  { id: 'dhuhr', title: 'Dhuhr adhan', sub: 'At prayer time' },
  { id: 'asr', title: 'Asr adhan', sub: 'At prayer time' },
  { id: 'maghrib', title: 'Maghrib adhan', sub: 'At prayer time' },
  { id: 'isha', title: 'Isha adhan', sub: 'At prayer time' },
  { id: 'quran', title: 'Quran reminder', sub: 'After Isha' },
];
