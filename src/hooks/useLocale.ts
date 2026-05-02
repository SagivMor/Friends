import { useEffect, useState } from 'react';
import { defaultLanguage, type Language } from '../i18n';

const storageKey = 'heartstrings.locale';

export function useLocale() {
  const [locale, setLocale] = useState<Language>(defaultLanguage);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey) as Language | null;
    if (stored === 'en' || stored === 'he') {
      setLocale(stored);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, locale);
  }, [locale]);

  return { locale, setLocale };
}
