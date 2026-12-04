'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { bn } from './bn';
import { en, type Dictionary } from './en';

export type Language = 'en' | 'bn';

export const LANGUAGE_STORAGE_KEY = 'hellocare-lang';

const dictionaries: Record<Language, Dictionary> = {
  en,
  bn,
};

function resolvePath(dict: Dictionary, key: string, fallback?: string): string {
  const parts = key.split('.');
  let current: unknown = dict;

  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return fallback ?? key;
    }
  }

  if (typeof current === 'string' || typeof current === 'number') {
    return String(current);
  }

  return fallback ?? key;
}

export interface LanguageContextValue {
  lang: Language;
  language: Language;
  setLang: (lang: Language) => void;
  setLanguage: (lang: Language) => void;
  toggleLang: () => void;
  dict: Dictionary;
  t: (key: string, fallback?: string) => string;
}

const defaultTranslator = (key: string, fallback?: string): string =>
  resolvePath(en, key, fallback);

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  language: 'en',
  setLang: () => {},
  setLanguage: () => {},
  toggleLang: () => {},
  dict: en,
  t: defaultTranslator,
});

export interface LanguageProviderProps {
  children: ReactNode;
  defaultLang?: Language;
}

export function LanguageProvider({
  children,
  defaultLang = 'en',
}: LanguageProviderProps) {
  const [lang, setLangState] = useState<Language>(defaultLang);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (stored === 'en' || stored === 'bn') {
        setLangState(stored);
        document.documentElement.lang = stored;
        return;
      }
    } catch {
      // Ignore storage access failures in restricted environments.
    }
    document.documentElement.lang = defaultLang;
  }, [defaultLang]);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = nextLang;
    }
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage write errors (e.g. private mode).
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'bn' : 'en');
  }, [lang, setLang]);

  const dict = dictionaries[lang];

  const t = useCallback(
    (key: string, fallback?: string) => resolvePath(dict, key, fallback),
    [dict],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      language: lang,
      setLang,
      setLanguage: setLang,
      toggleLang,
      dict,
      t,
    }),
    [lang, setLang, toggleLang, dict, t],
  );

  return React.createElement(LanguageContext.Provider, { value }, children);
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

export { en, bn };
export type { Dictionary };
