// Which language a piece of authored course content is in, read from its id.
//
// The id prefix is the language metadata: German content uses DE-prefixed ids ("DE-A1-C01",
// "DE-A1-C01-L01-S01", "DE-A1-C01-AI-01"; images "de-a1-c01-l01-s01-…"); English content keeps
// its original unprefixed ids ("A1-C01…"), so every existing English file stays valid unchanged.
// Every chapter, lesson, screen and scenario payload carries its id, so the importer, validator,
// matcher, speech recognition and audio can all tell the language without a separate field.
//
// Dependency-free; single source in @languacinema/learning, re-exported by server, web and mobile.

export const CONTENT_LANGUAGES = ['en', 'de'] as const;
export type ContentLanguage = (typeof CONTENT_LANGUAGES)[number];

interface LanguageProfile {
  /** Prefix on chapter/lesson/screen/scenario ids ("" = unprefixed). */
  idPrefix: string;
  /** Upper-case code used for the course tree and Language documents ("EN-A1"). */
  courseCode: string;
  /** Web Speech API locale for the learner's spoken answers. */
  speechLocale: string;
}

export const LANGUAGE_PROFILES: Record<ContentLanguage, LanguageProfile> = {
  en: { idPrefix: '', courseCode: 'EN', speechLocale: 'en-GB' },
  de: { idPrefix: 'DE-', courseCode: 'DE', speechLocale: 'de-DE' },
};

const PREFIXED = /^([A-Z]{2})-(?=[ABC]\d-C\d{2})/;

/**
 * The content language of an id: "DE-A1-C01-L01-S01" → "de", "A1-C01" → "en".
 * Returns null for a prefix that is not a supported content language ("FR-A1-C01").
 */
export function contentLanguageOf(id: string): ContentLanguage | null {
  const match = PREFIXED.exec(id);
  if (!match) return 'en';
  const code = match[1]!.toLowerCase();
  const language = CONTENT_LANGUAGES.find((l) => l === code && LANGUAGE_PROFILES[l].idPrefix !== '');
  return language ?? null;
}

/** Content language for runtime use; unknown prefixes fall back to English (the validator rejects them). */
export function runtimeLanguageOf(id: string | undefined): ContentLanguage {
  return (id && contentLanguageOf(id)) || 'en';
}

/** Speech-recognition locale for content with this id. */
export function speechLocaleFor(id: string | undefined): string {
  return LANGUAGE_PROFILES[runtimeLanguageOf(id)].speechLocale;
}

/** Course code ("EN", "DE") that content with this id must be imported into. */
export function courseCodeOf(id: string): string | null {
  const language = contentLanguageOf(id);
  return language ? LANGUAGE_PROFILES[language].courseCode : null;
}
