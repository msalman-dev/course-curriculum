// Which languages a learner may pick as "I want to learn" and "I speak".
// Single source in @languacinema/learning; server, web and mobile re-export it.

/**
 * - live: anyone can learn it.
 * - beta: only admins can pick it, to play a course through before learners see it.
 * - coming_soon: listed but not selectable.
 * - hidden: not listed. The default for a new language.
 */
export const LEARN_STATUSES = ['live', 'beta', 'coming_soon', 'hidden'] as const;
export type LearnStatus = (typeof LEARN_STATUSES)[number];

export interface AvailabilityFields {
  _id: unknown;
  learn_status?: LearnStatus | null;
  speak_enabled?: boolean | null;
}

export interface LanguageOption<L> {
  language: L;
  selectable: boolean;
  badge: 'beta' | 'coming_soon' | null;
}

/** The server stores 'Admin'; older client types say 'admin'. */
export const isAdminRole = (role: unknown): boolean => String(role ?? '').toLowerCase() === 'admin';

export const learnStatusOf = (language: AvailabilityFields): LearnStatus => language.learn_status ?? 'hidden';

export function canLearn(language: AvailabilityFields, isAdmin: boolean): boolean {
  const status = learnStatusOf(language);
  return status === 'live' || (status === 'beta' && isAdmin);
}

/** "I speak" languages are the ones explanations and translations are written in. */
export const canSpeak = (language: AvailabilityFields): boolean => language.speak_enabled === true;

const isCurrent = (language: AvailabilityFields, currentId?: string | null) =>
  !!currentId && String(language._id) === String(currentId);

/**
 * Options for "I want to learn". The learner's current language always stays listed,
 * so someone learning a language that was hidden later still sees it.
 */
export function learnOptions<L extends AvailabilityFields>(
  languages: L[],
  { isAdmin, currentId }: { isAdmin: boolean; currentId?: string | null }
): LanguageOption<L>[] {
  return languages.flatMap((language): LanguageOption<L>[] => {
    const status = learnStatusOf(language);
    if (canLearn(language, isAdmin)) return [{ language, selectable: true, badge: status === 'beta' ? 'beta' : null }];
    if (status === 'coming_soon') return [{ language, selectable: isCurrent(language, currentId), badge: 'coming_soon' }];
    return isCurrent(language, currentId) ? [{ language, selectable: true, badge: null }] : [];
  });
}

/** Options for "I speak", keeping the learner's current choice listed. */
export const speakOptions = <L extends AvailabilityFields>(languages: L[], currentId?: string | null): L[] =>
  languages.filter((language) => canSpeak(language) || isCurrent(language, currentId));

// ── Translation fallback ──────────────────────────────────────────────────────

export interface TranslationContext {
  /** The learner's "I speak" language. */
  nativeId?: string | null;
  /** English: the one fallback, readable by learners of every course except English. */
  englishId?: string | null;
  /** The language of the content being translated. English content never falls back to English. */
  contentLanguageId?: string | null;
}

/** A language reference that may be an id or a populated `{ _id }` document. */
export const languageIdOf = (ref: unknown): string =>
  typeof ref === 'object' && ref !== null ? String((ref as { _id?: unknown })._id ?? '') : String(ref ?? '');

/**
 * The translation a learner should read: their own language, else English (marked as a
 * fallback), else nothing. Never another language they may not read.
 */
export function pickTranslation<T>(
  rows: readonly T[] | null | undefined,
  languageOf: (row: T) => unknown,
  { nativeId, englishId, contentLanguageId }: TranslationContext
): { row: T; fallback: boolean } | null {
  if (!rows?.length) return null;
  const inLanguage = (id: string) => rows.find((row) => languageIdOf(languageOf(row)) === id);

  const native = nativeId ? inLanguage(String(nativeId)) : undefined;
  if (native) return { row: native, fallback: false };

  const english = String(englishId ?? '');
  if (!english || english === String(nativeId ?? '') || english === String(contentLanguageId ?? '')) return null;
  const fallback = inLanguage(english);
  return fallback ? { row: fallback, fallback: true } : null;
}
