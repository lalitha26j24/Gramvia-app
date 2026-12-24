import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

import { TRANSLATIONS, type TranslationStrings } from '@/i18n/translations';
import { getStoredJson, setStoredJson } from '@/services/storage';
import type { AppLanguage } from '@/types/civic';

const LANG_STORAGE_KEY = 'gramvia_lang_v1';

interface I18nContextValue {
  language: AppLanguage;
  t: TranslationStrings;
  setLanguage: (lang: AppLanguage) => void;
  speechLocale: string;
  bhashiniStatus: string;
}

const SPEECH_LOCALES: Record<AppLanguage, string> = {
  en: 'en-IN',
  ta: 'ta-IN',
  hi: 'hi-IN',
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<AppLanguage>('en');

  useEffect(() => {
    let active = true;
    getStoredJson<{ language: AppLanguage }>(LANG_STORAGE_KEY).then((data) => {
      if (active && data?.language && TRANSLATIONS[data.language]) {
        setLanguageState(data.language);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const setLanguage = useCallback((lang: AppLanguage) => {
    setLanguageState(lang);
    void setStoredJson(LANG_STORAGE_KEY, { language: lang });
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      t: TRANSLATIONS[language],
      setLanguage,
      speechLocale: SPEECH_LOCALES[language],
      bhashiniStatus: 'Local offline translation active (BHASHINI API requires authorized key).',
    }),
    [language, setLanguage],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return ctx;
}

