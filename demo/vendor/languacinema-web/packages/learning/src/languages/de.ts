import type { EvaluationProfile } from './types';

export const de: EvaluationProfile = {
  code: 'de',
  version: 1,
  case: 'nouns_significant',
  caseMeaningPairs: [['Sie', 'sie'], ['Ihr', 'ihr'], ['Ihnen', 'ihnen'], ['Ihre', 'ihre']],
  diacriticFallbacks: true,
  strictDiacriticActivities: ['dictation', 'form_drill'],
  contractions: 'expanded',
  numbers: { authored: 'literal', generated: 'digits_equal_words' },
  negationCues: ['nicht', 'kein', 'keine', 'keinen', 'keinem', 'keiner', 'nie', 'niemals', 'nichts', 'niemand'],
  segmenterLocale: 'de',
};
