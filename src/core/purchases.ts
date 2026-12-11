import { Platform } from 'react-native';
import Purchases, { PurchasesPackage, CustomerInfo } from 'react-native-purchases';
import { setStored } from './storage';

// RevenueCat public SDK keys, one per app per store, set in eas.json per edition.
// Prices are NOT in code: they are set per country in App Store Connect and Google Play Console.
const KEY = Platform.select({ ios: process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY, android: process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY });
export const ENTITLEMENT = 'plus';
export const purchasesEnabled = !!KEY && (Platform.OS === 'ios' || Platform.OS === 'android');

let configured = false;
/** Start RevenueCat once and mirror the "plus" entitlement into `${edition}:subscribed`. */
export function startPurchases(edition: string) {
  if (!purchasesEnabled || configured) return;
  configured = true;
  Purchases.configure({ apiKey: KEY! });
  const mirror = (info: CustomerInfo) => setStored(`${edition}:subscribed`, !!info.entitlements.active[ENTITLEMENT]);
  Purchases.addCustomerInfoUpdateListener(mirror);
  Purchases.getCustomerInfo().then(mirror).catch(() => {});
}

export type Plan = { id: 'year' | 'month'; pkg: PurchasesPackage; price: string; trial: string | null };

export async function loadPlans(): Promise<Plan[]> {
  const offerings = await Purchases.getOfferings();
  const cur = offerings.current;
  if (!cur) return [];
  const plans: Plan[] = [];
  const add = (id: 'year' | 'month', pkg: PurchasesPackage | null) => {
    if (!pkg) return;
    const intro = pkg.product.introPrice;
    const trial = intro && intro.price === 0 ? `${intro.periodNumberOfUnits}-${intro.periodUnit.toLowerCase()} free trial` : null;
    plans.push({ id, pkg, price: pkg.product.priceString, trial });
  };
  add('year', cur.annual);
  add('month', cur.monthly);
  return plans;
}

/** Returns true if Plus is now active; false if the person cancelled. Throws on real errors. */
export async function buy(plan: Plan): Promise<boolean> {
  try {
    const { customerInfo } = await Purchases.purchasePackage(plan.pkg);
    return !!customerInfo.entitlements.active[ENTITLEMENT];
  } catch (e: any) {
    if (e?.userCancelled) return false;
    throw new Error(e?.message ?? 'The purchase did not go through.');
  }
}

export async function restore(): Promise<boolean> {
  const info = await Purchases.restorePurchases();
  return !!info.entitlements.active[ENTITLEMENT];
}
