import React, { createContext, useContext, useState, useEffect } from 'react';
import { copy, type Copy, type Language } from '../data/content.ts';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  /** The full bilingual copy deck for the active language. */
  t: Copy;
  /** Pick between an English/Bengali pair coming from the structured data files. */
  pick: <T>(en: T, bn: T) => T;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'chuti_nokkhottrobari_lang_v2';
// Older builds spelled the brand with a doubled t; clear those keys on read.
const LEGACY_STORAGE_KEYS = ['chuti_nokkhottobari_lang_v2', 'chuti_nokkhottobari_lang'];

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      if (typeof window !== 'undefined' && window.location.search) {
        const urlParams = new URLSearchParams(window.location.search);
        const queryLang = urlParams.get('lang');
        if (queryLang === 'bn' || queryLang === 'en') return queryLang;
      }
      if (typeof window !== 'undefined' && window.localStorage) {
        LEGACY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'bn') return saved;
    } catch {
      // Ignore local storage error in restricted environments
    }
    return 'bn';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  };

  const toggleLanguage = () => setLanguage(language === 'bn' ? 'en' : 'bn');

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const pick = <T,>(en: T, bn: T): T => (language === 'bn' ? bn : en);

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, toggleLanguage, t: copy[language], pick }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
