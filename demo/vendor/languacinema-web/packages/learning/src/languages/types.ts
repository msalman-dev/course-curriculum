// Language evaluation profiles (§8.2). Declarative: the version is recorded on every outcome.
// Course-content metadata (id prefixes, speech locales) stays in shared/contentLanguage.ts.

export interface EvaluationProfile {
  code: string;
  version: number;
  /** How case is judged in typed answers (C3). Spoken answers are never judged on case. */
  case: 'ignored' | 'nouns_significant';
  /** Pronouns or words whose case changes the word (DE: Sie/sie); a miscased one is incorrect. */
  caseMeaningPairs: readonly (readonly [string, string])[];
  /** ä/ö/ü/ß written as ae/oe/ue/ss: accepted with a spelling note, except in strict activities. */
  diacriticFallbacks: boolean;
  strictDiacriticActivities: readonly string[];
  /** Contractions expanded unless the item is contraction-sensitive. */
  contractions: 'expanded';
  /**
   * Number rules by where the expected answer comes from (§8.2, §8.5a):
   * - authored: migrated lesson content keeps today's semantics, digits and number words are different;
   * - generated: engine-built prompts (dictionary recall, line dictation) treat digits and number words
   *   as equal. Declared here; implemented with its own tests in E2.
   */
  numbers: { authored: 'literal'; generated: 'digits_equal_words' };
  /** Negation cues for the evidence rules' negation guard (§8.7). */
  negationCues: readonly string[];
  /** Locale for Intl.Segmenter tile tokenising. */
  segmenterLocale: string;
}
