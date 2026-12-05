import type { EvaluationProfile } from './types';

export const en: EvaluationProfile = {
  code: 'en',
  version: 1,
  case: 'ignored',
  caseMeaningPairs: [],
  diacriticFallbacks: false,
  strictDiacriticActivities: [],
  contractions: 'expanded',
  numbers: { authored: 'literal', generated: 'digits_equal_words' },
  negationCues: ['not', "n't", 'never', 'no', 'nobody', 'nothing', 'neither', 'nor', 'cannot'],
  segmenterLocale: 'en',
};
