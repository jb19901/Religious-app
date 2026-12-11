# Setting up subscriptions (RevenueCat + Apple + Google)

Prices live in the stores, not in the code. The app shows whatever price the store gives for the person's country.

## Products (the same for both apps; each app gets its own copy)
| Product ID | Length | Higher tier | Middle tier | Lower tier |
| --- | --- | --- | --- | --- |
| `plus_yearly` | 1 year, 7-day free trial | US$29.99 | US$14.99 | US$9.99 |
| `plus_monthly` | 1 month | see the open price question | | |

Tier countries are listed in `src/shared/pricing.ts`. In App Store Connect and Play Console, start from the US price
and then edit each country by hand to the tier price.

## Steps (after the Apple and Google developer accounts are approved)
1. **App Store Connect:** create the app (bundle ID from `app.config.js`), add a subscription group "Plus" with the two
   products, and set prices per country. Enrol in the App Store Small Business Program (15% instead of 30%).
2. **Google Play Console:** create the app (package name from `app.config.js`), add the two subscriptions with base plans
   and the free-trial offer, and set prices per country. 15% applies to subscriptions automatically.
3. **RevenueCat (free):** create one project per app, add the iOS and Android apps, then create an entitlement called
   `plus` containing both products, and a "default" offering with Annual and Monthly packages.
4. Copy each app's public SDK keys into `eas.json` (`EXPO_PUBLIC_REVENUECAT_IOS_KEY` / `_ANDROID_KEY`).

Until the keys are set, the app shows the preview paywall that takes no money.

## Still to do
- The server does not yet check that circle members have paid (a RevenueCat webhook into Supabase). The app hides
  circles from free users, so this only matters against someone deliberately calling the server.
- Real privacy policy and terms pages (the paywall links are placeholders).
