// ALL religious text here is placeholder for the Catholic advisor to review.
// Traditional prayers below are public-domain English versions; wording varies by country.

export const mysteries: Record<string, { set: string; days: number[]; list: string[] }> = {
  joyful: { set: 'Joyful Mysteries', days: [1, 6], list: ['The Annunciation', 'The Visitation', 'The Nativity', 'The Presentation in the Temple', 'The Finding in the Temple'] },
  sorrowful: { set: 'Sorrowful Mysteries', days: [2, 5], list: ['The Agony in the Garden', 'The Scourging at the Pillar', 'The Crowning with Thorns', 'The Carrying of the Cross', 'The Crucifixion'] },
  glorious: { set: 'Glorious Mysteries', days: [0, 3], list: ['The Resurrection', 'The Ascension', 'The Descent of the Holy Spirit', 'The Assumption of Mary', 'The Coronation of Mary'] },
  luminous: { set: 'Luminous Mysteries', days: [4], list: ['The Baptism of Jesus', 'The Wedding at Cana', 'The Proclamation of the Kingdom', 'The Transfiguration', 'The Institution of the Eucharist'] },
};
export const mysteriesFor = (d: Date) => Object.values(mysteries).find((m) => m.days.includes(d.getDay()))!;

export const prayers: { title: string; text: string }[] = [
  { title: 'Sign of the Cross', text: 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.' },
  { title: 'Our Father', text: 'Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.' },
  { title: 'Hail Mary', text: 'Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.' },
  { title: 'Glory Be', text: 'Glory be to the Father, and to the Son, and to the Holy Spirit, as it was in the beginning, is now, and ever shall be, world without end. Amen.' },
  { title: 'Fatima Prayer', text: 'O my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to heaven, especially those in most need of thy mercy.' },
  { title: 'Hail, Holy Queen', text: 'Hail, holy Queen, Mother of mercy, our life, our sweetness and our hope. To thee do we cry, poor banished children of Eve; to thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us, and after this our exile show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary. Pray for us, O holy Mother of God, that we may be made worthy of the promises of Christ. Amen.' },
  { title: 'Morning Offering', text: 'O Jesus, through the Immaculate Heart of Mary, I offer you my prayers, works, joys and sufferings of this day, for all the intentions of your Sacred Heart, in union with the Holy Sacrifice of the Mass throughout the world. Amen.' },
];

export const angelus = [
  ['The Angel of the Lord declared unto Mary,', 'And she conceived of the Holy Spirit.'],
  ['Behold the handmaid of the Lord.', 'Be it done unto me according to thy word.'],
  ['And the Word was made flesh,', 'And dwelt among us.'],
  ['Pray for us, O holy Mother of God,', 'That we may be made worthy of the promises of Christ.'],
];

export const stations = [
  'Jesus is condemned to death', 'Jesus carries his cross', 'Jesus falls the first time', 'Jesus meets his mother',
  'Simon of Cyrene helps Jesus carry the cross', 'Veronica wipes the face of Jesus', 'Jesus falls the second time',
  'Jesus meets the women of Jerusalem', 'Jesus falls the third time', 'Jesus is stripped of his garments',
  'Jesus is nailed to the cross', 'Jesus dies on the cross', 'Jesus is taken down from the cross', 'Jesus is laid in the tomb',
];

export const examen = ['Give thanks for today\'s gifts', 'Ask the Holy Spirit for light', 'Look back over the day', 'Ask forgiveness where you fell short', 'Resolve one step for tomorrow'];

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
