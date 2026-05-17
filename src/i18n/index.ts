import { ar } from './ar';
import { en } from './en';

export type Language = 'ar' | 'en';
export type TranslationKey = keyof typeof ar;

const translations: Record<Language, typeof ar> = { ar, en };

export function getTranslation(lang: Language, key: TranslationKey): string {
  return translations[lang]?.[key] || translations['ar'][key] || key;
}

export function t(lang: Language, key: TranslationKey, params?: Record<string, string | number>): string {
  let text = getTranslation(lang, key);
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      text = text.replace(`{${k}}`, String(v));
    });
  }
  return text;
}

export function isRTL(lang: Language): boolean {
  return lang === 'ar';
}

export { ar, en };
