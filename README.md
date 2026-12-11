# Rosary Hours + Salah Circle (prototype)

One shared Expo (React Native) codebase, two faith editions. Runs on iPhone, Android and web.

## Run it
    npm install
    EXPO_PUBLIC_EDITION=catholic npx expo start   # Rosary Hours
    EXPO_PUBLIC_EDITION=muslim npx expo start     # Salah Circle
    npx expo start --web                           # web preview with an edition switcher

## Where things live
- `src/core/` theme (light, angelic, floral palette), shared UI, storage (on-device only), dates & streaks
- `src/shared/` app shell, tabs, onboarding/consent, Circle (paid), Paywall (mock), Me/settings
- `src/catholic/` liturgical calendar, rosary, Lent, saints, prayers
- `src/muslim/` prayer times (adhan library), qibla, dhikr, Quran plan, Ramadan, qada

## Not real yet
- Payments (paywall is a mock), circle members (sample people, needs accounts + server),
  push notifications/adhan alerts, GPS location and live compass, app icons.
- Anything tagged FOR ADVISOR REVIEW is placeholder religious content.
