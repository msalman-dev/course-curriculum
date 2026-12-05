/**
 * Language facts the interface needs, keyed by ISO 639-1 code (any case). Nothing here
 * assumes a particular native or target language: adding a language to the platform should
 * need, at most, an entry in SPEECH_LOCALES.
 */

const RTL = new Set(['ar', 'he', 'iw', 'fa', 'ur', 'ps', 'yi', 'dv', 'ckb', 'sd', 'ug']);

const base = (code: string | null | undefined) => (code ?? '').toLowerCase().split(/[-_]/)[0] ?? '';

export const isRtlLanguage = (code: string | null | undefined) => RTL.has(base(code));

/** `dir` for text in a given language. Unknown → "auto", so the browser decides. */
export const textDirection = (code: string | null | undefined): 'ltr' | 'rtl' | 'auto' =>
  !code ? 'auto' : isRtlLanguage(code) ? 'rtl' : 'ltr';

/** Props for an element holding text in `code`: correct `lang` (screen readers, fonts, line breaking) and `dir`. */
export const contentProps = (code: string | null | undefined): { lang?: string; dir: 'ltr' | 'rtl' | 'auto' } =>
  code ? { lang: base(code), dir: textDirection(code) } : { dir: 'auto' };

/**
 * The regional variant used for speech recognition and browser TTS. Building it as
 * `${code}-${CODE}` gives invalid tags (en-EN, ar-AR, ja-JA), so known languages are listed;
 * anything else uses the bare code, which browsers accept.
 */
const SPEECH_LOCALES: Record<string, string> = {
  en: 'en-GB',
  de: 'de-DE',
  ar: 'ar-SA',
  es: 'es-ES',
  fr: 'fr-FR',
  it: 'it-IT',
  pt: 'pt-PT',
  nl: 'nl-NL',
  tr: 'tr-TR',
  ru: 'ru-RU',
  uk: 'uk-UA',
  pl: 'pl-PL',
  sv: 'sv-SE',
  el: 'el-GR',
  he: 'he-IL',
  fa: 'fa-IR',
  ur: 'ur-PK',
  hi: 'hi-IN',
  zh: 'zh-CN',
  ja: 'ja-JP',
  ko: 'ko-KR',
};

export const speechLocale = (code: string | null | undefined, fallback = 'en-GB'): string => {
  const b = base(code);
  return b ? (SPEECH_LOCALES[b] ?? b) : fallback;
};

/** A language's name in the interface language ("de" in an English UI → "German"). */
export const displayLanguageName = (interfaceLocale: string, code: string | null | undefined, fallback = ''): string => {
  const b = base(code);
  if (!b) return fallback;
  try {
    return new Intl.DisplayNames([interfaceLocale], { type: 'language' }).of(b) || fallback || b.toUpperCase();
  } catch {
    return fallback || b.toUpperCase();
  }
};

/** A language's own name for itself ("de" → "Deutsch"), for pickers. */
export const endonym = (code: string | null | undefined, fallback = ''): string => displayLanguageName(base(code), code, fallback);

/**
 * Letter-and-punctuation-insensitive comparison key for typed answers: case folding in the
 * language's own rules, Unicode punctuation removed (¿¡«»،؟、。 included), Arabic tashkeel and
 * tatweel removed, whitespace collapsed. Accents are kept: "schon" and "schön" are different words.
 */
export const answerKey = (text: string, code?: string | null): string => {
  let s = text.normalize('NFC');
  try {
    s = s.toLocaleLowerCase(base(code) || undefined);
  } catch {
    s = s.toLowerCase();
  }
  return s
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[’‘`´]/g, "'")
    .replace(/[\p{P}\p{S}]/gu, (ch) => (ch === "'" ? "'" : ' '))
    .replace(/\s+/g, ' ')
    .trim();
};
