import type { routing } from './routing';
import type en from './en-messages';

// Typed keys: t('…') autocompletes and misspelled keys fail the type check.
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof en;
  }
}
