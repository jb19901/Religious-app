import { createContext, useContext } from 'react';
import { es } from '../i18n/es';
import { zh } from '../i18n/zh';
import { tl } from '../i18n/tl';
import { vi } from '../i18n/vi';

/**
 * The five most-spoken languages in US homes (US Census, American Community Survey):
 * English, Spanish, Chinese, Tagalog, Vietnamese. Jack asked for these on 20 Dec 2026.
 * Chinese uses Simplified characters (a guess; Traditional can be added as its own language).
 */
export type Lang = 'en' | 'es' | 'zh' | 'tl' | 'vi';
export const LANGS: { id: Lang; name: string }[] = [
  { id: 'en', name: 'English' },
  { id: 'es', name: 'Español' },
  { id: 'zh', name: '中文' },
  { id: 'tl', name: 'Tagalog' },
  { id: 'vi', name: 'Tiếng Việt' },
];
export const LANG_KEY = 'app:lang';

/** Locale used for dates and times in each language. */
export const localeOf: Record<Lang, string> = { en: 'en-GB', es: 'es-US', zh: 'zh-CN', tl: 'fil-PH', vi: 'vi-VN' };

/**
 * Screen text is written in English in the code and looked up here by that same English text.
 * Anything missing from a dictionary shows in English, so nothing breaks while translations catch up.
 * Menu and screen wording are our own translations, FOR NATIVE-SPEAKER REVIEW.
 */
const dicts: Record<Exclude<Lang, 'en'>, Record<string, string>> = { es, zh, tl, vi };

export function tr(lang: Lang, text: string, vars?: Record<string, string | number>) {
  let out = lang === 'en' ? text : dicts[lang]?.[text] ?? text;
  if (vars) for (const k of Object.keys(vars)) out = out.split(`{${k}}`).join(String(vars[k]));
  return out;
}

export const LangCtx = createContext<Lang>('en');
export const useLang = () => useContext(LangCtx);
export type T = (text: string, vars?: Record<string, string | number>) => string;
export function useT(): T {
  const lang = useLang();
  return (text, vars) => tr(lang, text, vars);
}

/** The phone's language, if it is one of ours; otherwise English. */
export function deviceLang(): Lang {
  try {
    const code = Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase();
    if (code.startsWith('es')) return 'es';
    if (code.startsWith('zh')) return 'zh';
    if (code.startsWith('fil') || code.startsWith('tl')) return 'tl';
    if (code.startsWith('vi')) return 'vi';
  } catch {}
  return 'en';
}
