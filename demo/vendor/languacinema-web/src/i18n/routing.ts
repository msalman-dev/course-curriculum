import { defineRouting } from 'next-intl/routing';
import { isRtlLanguage } from '@/lib/languages';

export const routing = defineRouting({
  locales: ['ar', 'en'],
  // Interface languages. Adding one: add it here, add messages/<locale>/, and it gets its own
  // URL prefix; direction comes from the language (lib/languages.ts). The default keeps "/"
  // stable for existing links; browsers that prefer another interface language are
  // redirected to it on their first visit.
  defaultLocale: 'ar',
  localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];

export const localeDirection = (locale: string): 'rtl' | 'ltr' => (isRtlLanguage(locale) ? 'rtl' : 'ltr');
