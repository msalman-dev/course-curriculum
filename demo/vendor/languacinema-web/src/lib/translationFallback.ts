import { pickTranslation } from '@/lib/languageAvailability';

// English's id, recorded when the language list loads. It is the only fallback for a
// missing translation: every learner except those learning English can read it.
let englishId: string | null = null;
// The language the learner is studying: the content language when a caller doesn't know it,
// so English learners never get English as a "fallback".
let learningId: string | null = null;

export function rememberEnglish(languages: readonly { _id: string; abbreviation?: string }[] | undefined) {
  englishId = languages?.find((l) => l.abbreviation?.toUpperCase() === 'EN')?._id ?? englishId;
}

export function rememberLearning(targetLanguageId: string | null | undefined) {
  learningId = targetLanguageId ?? null;
}

/**
 * The learner's translation, else the English one (`fallback: true`), else null.
 * `contentLanguageId` defaults to the language being learned, so English content never
 * "falls back" to English.
 */
export function pickForLearner<T>(
  rows: readonly T[] | null | undefined,
  languageOf: (row: T) => unknown,
  nativeId: string | null | undefined,
  contentLanguageId?: string | null
): { row: T; fallback: boolean } | null {
  return pickTranslation(rows, languageOf, { nativeId, englishId, contentLanguageId: contentLanguageId ?? learningId });
}
