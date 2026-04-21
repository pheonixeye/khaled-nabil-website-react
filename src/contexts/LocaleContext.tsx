import { createContext, useContext, useEffect } from 'react';
import type { ReactNode } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import en from '../i18n/en';
import ar from '../i18n/ar';
import type { TranslationKey } from '../i18n/en';

type Locale = 'en' | 'ar';

interface LocaleContextType {
  locale: Locale;
  t: (key: TranslationKey) => string;
  switchLocale: () => void;
  dir: 'ltr' | 'rtl';
  localizedField: (fieldBase: string) => string;
}

const translations = { en, ar };

const LocaleContext = createContext<LocaleContextType | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { lang } = useParams<{ lang: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const locale: Locale = lang === 'ar' ? 'ar' : 'en';
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const t = (key: TranslationKey): string => {
    return translations[locale][key] || translations['en'][key] || key;
  };

  const switchLocale = () => {
    const newLocale = locale === 'en' ? 'ar' : 'en';
    const currentPath = location.pathname;
    const pathWithoutLang = currentPath.replace(/^\/(en|ar)/, '');
    navigate(`/${newLocale}${pathWithoutLang || ''}`);
  };

  const localizedField = (fieldBase: string): string => {
    return `${fieldBase}_${locale}`;
  };

  return (
    <LocaleContext.Provider value={{ locale, t, switchLocale, dir, localizedField }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx;
}
