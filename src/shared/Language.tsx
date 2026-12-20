import React from 'react';
import { View, Text } from 'react-native';
import { Tap } from '../core/haptics';
import { useTheme } from '../core/ui';
import { sans } from '../core/theme';
import { useStored } from '../core/storage';
import { LANGS, LANG_KEY, Lang, deviceLang, useLang } from '../core/i18n';

/** The person's chosen language, saved on the phone. Starts from the phone's own language. */
export function useLangSetting() {
  return useStored<Lang | null>(LANG_KEY, null);
}
export function useResolvedLang(): Lang {
  const [lang] = useLangSetting();
  return lang ?? deviceLang();
}

/** A row of language chips, each written in its own language so anyone can find theirs. */
export function LanguageChips({ center }: { center?: boolean }) {
  const t = useTheme();
  const current = useLang();
  const [, setLang] = useLangSetting();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: center ? 'center' : 'flex-start' }}>
      {LANGS.map((l) => {
        const on = l.id === current;
        return (
          <Tap key={l.id} onPress={() => setLang(l.id)} accessibilityRole="button" accessibilityState={{ selected: on }}
            style={{ paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1, borderColor: on ? t.primary : t.line, backgroundColor: on ? t.primary : '#fff', marginRight: 6, marginBottom: 6 }}>
            <Text style={{ fontFamily: sans, fontSize: 13, color: on ? '#fff' : t.ink }}>{l.name}</Text>
          </Tap>
        );
      })}
    </View>
  );
}
