import React, { useState } from 'react';
import { View, Text, Pressable, Platform, useWindowDimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { CormorantGaramond_500Medium } from '@expo-google-fonts/cormorant-garamond/500Medium';
import { CormorantGaramond_600SemiBold } from '@expo-google-fonts/cormorant-garamond/600SemiBold';
import { ThemeCtx, CornerCtx, Blossom, Leaf } from './src/core/ui';
import { serif, sans } from './src/core/theme';
import { EditionCtx, Edition } from './src/shared/edition';
import { Shell } from './src/shared/Shell';
import { SeasonCtx } from './src/shared/season';
import { useStored } from './src/core/storage';
import { catholic, catholicReminders } from './src/catholic';
import { muslim, muslimReminders } from './src/muslim';
import { LangCtx } from './src/core/i18n';
import { useResolvedLang } from './src/shared/Language';

// Which edition this build is. Store builds set EXPO_PUBLIC_EDITION=catholic or =muslim.
// The web preview leaves it unset and shows a switcher.
const BUILD_EDITION = process.env.EXPO_PUBLIC_EDITION as 'catholic' | 'muslim' | undefined;
const editions = { catholic, muslim };
const reminders = { catholic: catholicReminders, muslim: muslimReminders };

function EditionApp({ ed, topInset }: { ed: Edition; topInset?: number }) {
  // Colours follow the current season; the Me tab can preview other seasons.
  const [preview] = useStored<string | null>(`${ed.id}:seasonPreview`, null);
  const [optIn] = useStored<Record<string, boolean>>(`${ed.id}:optionalSeasons`, {});
  let todayKey = ed.seasonKey(new Date());
  if (ed.optionalSeasons?.some((o) => o.key === todayKey) && !(optIn ?? {})[todayKey]) todayKey = ed.standardSeason;
  const look = ed.seasons[preview ?? ''] ?? ed.seasons[todayKey] ?? ed.seasons[ed.standardSeason];
  const theme = { ...ed.theme, primary: look.primary, primarySoft: look.primarySoft };
  // Language is shared by both editions and saved on the phone (Me → Language).
  const lang = useResolvedLang();
  return (
   <LangCtx.Provider value={lang}>
    <EditionCtx.Provider value={ed}>
     <SeasonCtx.Provider value={look}>
      <ThemeCtx.Provider value={theme}>
        <CornerCtx.Provider value={ed.CornerArt}>
          <Shell key={ed.id} reminders={reminders[ed.id]} topInset={topInset} />
        </CornerCtx.Provider>
      </ThemeCtx.Provider>
     </SeasonCtx.Provider>
    </EditionCtx.Provider>
   </LangCtx.Provider>
  );
}

function WebPreview() {
  const initial = (typeof window !== 'undefined' && window.location.hash === '#muslim') ? 'muslim' : 'catholic';
  const [id, setId] = useState<'catholic' | 'muslim'>(initial);
  const { width, height } = useWindowDimensions();
  const ed = editions[id];
  const framed = width > 520;
  const pick = (x: 'catholic' | 'muslim') => { setId(x); if (typeof window !== 'undefined') window.location.hash = x; };
  return (
    <ThemeCtx.Provider value={ed.theme}>
      <View style={{ flex: 1, backgroundColor: framed ? '#F4EFE8' : ed.theme.bg, alignItems: 'center', minHeight: height }}>
        {framed ? (
          <>
            <View pointerEvents="none" style={{ position: 'absolute', left: 30, top: 60, opacity: 0.35, transform: [{ scaleX: -1 }] }}><View style={{ width: 240, height: 260 }}><ed.CornerArt size={230} /></View></View>
            <View pointerEvents="none" style={{ position: 'absolute', right: 30, bottom: 40, opacity: 0.35 }}><View style={{ width: 240, height: 260 }}><ed.CornerArt size={230} /></View></View>
          </>
        ) : null}
        <View style={{ flexDirection: 'row', gap: 8, paddingVertical: framed ? 18 : 8, alignItems: 'center' }}>
          {framed ? <Text style={{ fontFamily: sans, color: '#8C909C', fontSize: 13, marginRight: 6 }}>Prototype preview:</Text> : null}
          {(['catholic', 'muslim'] as const).map((x) => (
            <Pressable key={x} onPress={() => pick(x)} style={{ paddingHorizontal: 14, paddingVertical: 7, borderRadius: 999, backgroundColor: id === x ? editions[x].theme.primary : '#fff', borderWidth: 1, borderColor: editions[x].theme.line }}>
              <Text style={{ fontFamily: serif, fontSize: 14, color: id === x ? '#fff' : editions[x].theme.ink }}>{editions[x].name}</Text>
            </Pressable>
          ))}
        </View>
        <View style={framed
          ? { width: 390, height: Math.min(844, height - 90), borderRadius: 44, overflow: 'hidden', borderWidth: 10, borderColor: '#FFFFFF', backgroundColor: ed.theme.bg, shadowColor: '#9C8B70', shadowOpacity: 0.25, shadowRadius: 30, shadowOffset: { width: 0, height: 10 } }
          : { flex: 1, width: '100%' }}>
          <EditionApp ed={ed} topInset={framed ? 14 : 0} />
        </View>
      </View>
    </ThemeCtx.Provider>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({ CormorantGaramond_500Medium, CormorantGaramond_600SemiBold });
  if (!fontsLoaded) return <View style={{ flex: 1, backgroundColor: '#FBF8F4' }} />;
  if (Platform.OS === 'web' && !BUILD_EDITION) return <WebPreview />;
  const ed = editions[BUILD_EDITION ?? 'catholic'];
  return (
    <>
      <StatusBar style="dark" />
      <EditionApp ed={ed} topInset={50} />
    </>
  );
}
