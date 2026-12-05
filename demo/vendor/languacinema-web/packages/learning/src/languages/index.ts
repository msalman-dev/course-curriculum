import type { EvaluationProfile } from './types';
import { de } from './de';
import { en } from './en';

export type { EvaluationProfile } from './types';
export { de, en };

export const EVALUATION_PROFILES: Readonly<Record<string, EvaluationProfile>> = { en, de };

export function evaluationProfile(code: string): EvaluationProfile {
  const p = EVALUATION_PROFILES[code];
  if (!p) throw new Error(`No evaluation profile for language "${code}"`);
  return p;
}

/** "de@1": stored with every outcome. */
export const profileVersion = (p: EvaluationProfile) => `${p.code}@${p.version}`;

export type AnswerOrigin = 'authored' | 'generated';

/** The number rule for an answer key: authored content is always literal (§8.5a). */
export function numberRuleFor(profile: EvaluationProfile, origin: AnswerOrigin): 'literal' | 'digits_equal_words' {
  return origin === 'authored' ? profile.numbers.authored : profile.numbers.generated;
}
