// ALL religious text here is placeholder for the Catholic advisor to review.

import type { MysterySetId } from './texts';
// Prayer texts, mystery names and their fruits, in every app language, are in ./texts.ts.

/** Which days each set of mysteries is prayed (0 = Sunday). */
export const mysteryDays: Record<MysterySetId, number[]> = { joyful: [1, 6], sorrowful: [2, 5], glorious: [0, 3], luminous: [4] };
export const mysterySetFor = (d: Date) => (Object.keys(mysteryDays) as MysterySetId[]).find((k) => mysteryDays[k].includes(d.getDay()))!;

// Small sample of fixed-date saints/feasts (General Roman Calendar). Full calendar to come from advisor-approved source.
const saints: Record<string, string> = {
  '12-03': 'St Francis Xavier', '12-06': 'St Nicholas', '12-07': 'St Ambrose', '12-08': 'The Immaculate Conception', '12-09': 'St Juan Diego',
  '12-10': 'Our Lady of Loreto', '12-11': 'St Damasus I', '12-12': 'Our Lady of Guadalupe', '12-13': 'St Lucy', '12-14': 'St John of the Cross', '12-21': 'St Peter Canisius',
  '12-25': 'The Nativity of the Lord', '12-26': 'St Stephen', '12-27': 'St John, Apostle', '12-28': 'The Holy Innocents', '12-29': 'St Thomas Becket', '12-31': 'St Sylvester I',
  '01-01': 'Mary, Mother of God', '01-02': 'Sts Basil and Gregory Nazianzen', '01-03': 'The Most Holy Name of Jesus', '01-07': 'St Raymond of Penyafort', '01-13': 'St Hilary',
  '01-17': 'St Anthony, Abbot', '01-20': 'St Sebastian', '01-21': 'St Agnes', '01-22': 'St Vincent', '01-24': 'St Francis de Sales', '01-25': 'The Conversion of St Paul',
  '01-26': 'Sts Timothy and Titus', '01-27': 'St Angela Merici', '01-28': 'St Thomas Aquinas', '01-31': 'St John Bosco',
  '02-02': 'The Presentation of the Lord', '02-03': 'St Blaise', '02-05': 'St Agatha', '02-06': 'St Paul Miki and Companions', '02-08': 'St Josephine Bakhita',
  '02-10': 'St Scholastica', '02-11': 'Our Lady of Lourdes', '02-14': 'Sts Cyril and Methodius', '02-21': 'St Peter Damian', '02-22': 'The Chair of St Peter', '02-23': 'St Polycarp',
  '03-07': 'Sts Perpetua and Felicity', '03-08': 'St John of God', '03-09': 'St Frances of Rome', '03-17': 'St Patrick', '03-18': 'St Cyril of Jerusalem', '03-19': 'St Joseph', '03-25': 'The Annunciation of the Lord',
};
export function saintFor(d: Date) {
  const k = `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return saints[k];
}

export const readingsLinks = [
  { label: 'Vatican News · Word of the Day', url: 'https://www.vaticannews.va/en/word-of-the-day.html' },
  { label: 'USCCB · Daily Readings (US)', url: 'https://bible.usccb.org/daily-bible-reading' },
];
