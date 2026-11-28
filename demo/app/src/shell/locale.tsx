import React, { createContext, useContext, useEffect, useState } from 'react';
import { IntlProvider } from 'next-intl';
import { MESSAGES } from '../data';
import { store } from './storage';

type Locale = 'en' | 'ar';
type Support = 'ar' | null;
const LocaleContext = createContext<{ locale: Locale; setLocale: (l: Locale) => void; support: Support; setSupport: (s: Support) => void }>({
  locale: 'en',
  setLocale: () => undefined,
  support: 'ar',
  setSupport: () => undefined,
});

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
  // Support language for lesson guidance, separate from the interface language (ENG-01): changing
  // it never changes the English content, audio or answers.
  const [support, setSupportState] = useState<Support>(store.get().support === undefined ? 'ar' : (store.get().support ?? null));
  const setSupport = (s: Support) => {
    store.update((st) => void (st.support = s));
    setSupportState(s);
  };
  return (
    <LocaleContext.Provider value={{ locale, setLocale, support, setSupport }}>
      <IntlProvider locale={locale} messages={MESSAGES[locale]}>
        {children}
      </IntlProvider>
    </LocaleContext.Provider>
  );
};

export const useLocaleSwitch = () => useContext(LocaleContext);
