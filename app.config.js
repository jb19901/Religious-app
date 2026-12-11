// Builds one of two store apps from this codebase. Pick with EXPO_PUBLIC_EDITION=catholic or =muslim.
// Store IDs below are first guesses: they become permanent once a build is uploaded, so confirm before then.
const EDITIONS = {
  catholic: {
    name: 'Rosary Path',
    slug: 'rosary-path',
    id: 'com.rosarypath.app',
    scheme: 'rosarypath',
    plugins: [['expo-notifications', {}]],
  },
  muslim: {
    name: 'Salah Circle',
    slug: 'salah-circle',
    id: 'com.salahcircle.app',
    scheme: 'salahcircle',
    plugins: [
      ['expo-location', { locationWhenInUsePermission: 'Salah Circle uses your location only on this phone, to work out prayer times and the qibla direction.' }],
      ['expo-notifications', {}],
    ],
  },
};

module.exports = ({ config }) => {
  const key = process.env.EXPO_PUBLIC_EDITION;
  const ed = EDITIONS[key];
  if (!ed) return config; // web preview: both editions, edition switcher
  return {
    ...config,
    name: ed.name,
    slug: ed.slug,
    scheme: ed.scheme,
    ios: { ...config.ios, bundleIdentifier: ed.id, infoPlist: { ITSAppUsesNonExemptEncryption: false } },
    android: { ...config.android, package: ed.id, permissions: key === 'muslim' ? ['ACCESS_COARSE_LOCATION', 'ACCESS_FINE_LOCATION'] : [] },
    plugins: [...(config.plugins ?? []), ...ed.plugins],
  };
};
