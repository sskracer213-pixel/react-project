import { useEffect, useCallback } from 'react';
import { STORAGE_KEYS, saveToStorage } from '../utils/storage';
import { TRANSLATIONS } from '../data/translations';

export function useLanguage() {
  const language = 'en';

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.LANGUAGE, 'en');
    document.documentElement.lang = 'en';
  }, []);

  const toggleLanguage = useCallback(() => {
    // English-only display
  }, []);

  const t = TRANSLATIONS.en;

  return { language, setLanguage: toggleLanguage, toggleLanguage, t };
}
