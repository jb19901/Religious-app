import { Edition } from '../shared/edition';
import { catholicTheme } from '../core/theme';
import { CatholicToday } from './Today';
import { CatholicPractice } from './Practice';
import { CrossBouquet, CatholicCorner } from './Art';
import { catholicSeasons, catholicSeasonKey } from './liturgy';
import { useCatholicReminderPlan } from './reminders';

export const catholic: Edition = {
  id: 'catholic',
  name: 'Rosary Hours',
  tagline: 'A gentle daily companion for Catholic life',
  theme: catholicTheme,
  welcome: 'Each day we\'ll show you a few simple practices: prayer, the Rosary, the readings, and the seasons of the Church. Small steps, kept with love.',
  greeting: () => 'Peace be with you',
  practiceTab: 'Pray',
  HeroArt: CrossBouquet,
  CornerArt: CatholicCorner,
  seasons: catholicSeasons,
  seasonKey: catholicSeasonKey,
  standardSeason: 'ordinary',
  Today: CatholicToday,
  Practice: CatholicPractice,
  coreItems: ['offering', 'angelus', 'rosary', 'readings', 'examen'],
  keptRule: (ids) => ids.length > 0,
  seasonalProgram: 'Lent and Advent programs',
  useReminderPlan: useCatholicReminderPlan,
  circle: {
    checkInLabel: 'I prayed today',
    intentionWord: 'Prayer intentions',
    members: [
      { name: 'Maria', checkedIn: true },
      { name: 'Thomas', checkedIn: true },
      { name: 'Grace', checkedIn: false },
    ],
    intentions: [
      { who: 'Maria', text: 'For my mother, who has surgery on Friday.', prayed: 3 },
      { who: 'Thomas', text: 'For patience with my kids this week.', prayed: 2 },
      { who: 'Grace', text: 'Thanksgiving for a new job.', prayed: 4 },
    ],
  },
};

export const catholicReminders = [
  { id: 'morning', title: 'Morning Offering', sub: '7:00 am' },
  { id: 'angelus', title: 'Angelus bell', sub: '12:00 noon' },
  { id: 'rosary', title: 'Rosary', sub: '8:00 pm' },
  { id: 'sunday', title: 'Sunday Mass', sub: 'Saturday evening nudge' },
];
