// Country price tiers Jack approved (Dec 2026). Real prices will come from the App Store / Play Store per country.
export type Tier = { id: 'higher' | 'middle' | 'lower'; label: string; year: string; month: string; examples: string };
export const tiers: Tier[] = [
  { id: 'higher', label: 'Higher', year: '$29.99', month: '$3.99', examples: 'US, UK, Australia, Canada, Gulf states' },
  { id: 'middle', label: 'Middle', year: '$14.99', month: '$2.49', examples: 'Malaysia, Turkey, Poland, Brazil, Mexico' },
  { id: 'lower', label: 'Lower', year: '$9.99', month: '$1.99', examples: 'Indonesia, Pakistan, Egypt, Nigeria, Philippines' },
];
const lower = ['ID', 'PK', 'EG', 'NG', 'BD', 'PH', 'IN', 'KE', 'ET', 'TZ', 'GH', 'MA', 'DZ', 'VN', 'UG'];
const middle = ['MY', 'TR', 'PL', 'BR', 'MX', 'AR', 'CO', 'ZA', 'TH', 'CL', 'PE', 'RO', 'HU', 'JO', 'LB', 'TN', 'RU', 'UA'];
export function tierForRegion(region?: string): Tier {
  const r = (region ?? '').toUpperCase();
  if (lower.includes(r)) return tiers[2];
  if (middle.includes(r)) return tiers[1];
  return tiers[0];
}
export function deviceRegion(): string | undefined {
  try { return new Intl.Locale(Intl.DateTimeFormat().resolvedOptions().locale).maximize().region; } catch { return undefined; }
}
