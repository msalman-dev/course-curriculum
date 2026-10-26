import React, { createContext, useContext, useEffect, useState } from 'react';
import { IntlProvider } from 'next-intl';
import { MESSAGES } from '../data';
import { store } from './storage';

type Locale = 'en' | 'ar';
const LocaleContext = createContext<{ locale: Locale; setLocale: (l: Locale) => void }>({ locale: 'en', setLocale: () => undefined });

/**
 * Interface language, like the app's locale (Arabic is the app's default; English here, since the
 * preview's readers review English content). Arabic switches the shell to right-to-left; lesson
 * content keeps its own direction, exactly as the player components already handle it.
 */
export const LocaleProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(store.get().locale ?? 'en');
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);
  const setLocale = (l: Locale) => {
    store.update((s) => void (s.locale = l));
    setLocaleState(l);
  };
  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <IntlProvider locale={locale} messages={MESSAGES[locale]}>
        {children}
      </IntlProvider>
    </LocaleContext.Provider>
  );
};

export const useLocaleSwitch = () => useContext(LocaleContext);
