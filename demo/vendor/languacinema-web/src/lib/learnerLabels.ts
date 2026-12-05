import type { Language } from '@/types';

// Interface-language labels for API reference data (languages, CEFR levels), used by the
// dashboard, profile, settings and course map.

/** A language's name in the interface language ("EN" → "الإنجليزية"), falling back to the stored name. */
export const languageLabel = (locale: string, lang: Language | null | undefined): string | null => {
  if (!lang) return null;
  try {
    return new Intl.DisplayNames([locale], { type: 'language' }).of(lang.abbreviation.toLowerCase()) || lang.name;
  } catch {
    return lang.name;
  }
};

export const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type CefrLevel = (typeof CEFR_LEVELS)[number];

export const isCefr = (code: string | null | undefined): code is CefrLevel =>
  !!code && (CEFR_LEVELS as readonly string[]).includes(code);
