// `text_pattern` (§8.1): the existing, server-tested answer-pattern matcher, unchanged. Authored
// content keeps today's semantics (§8.5a): no number-word folding, authored near misses first-class.
import { classifyAnswer, type NearMissSpec } from '../shared/answerPattern';
import type { ContentLanguage } from '../shared/contentLanguage';
import type { Evaluation, EvaluationStrategy } from './types';

export interface TextPatternKey {
  accepted: string[];
  near_misses: NearMissSpec[];
  language?: ContentLanguage;
  contractionSensitive?: boolean;
  /** Authored (migrated lesson content, the default) or engine-generated (§8.5a). */
  origin?: 'authored' | 'generated';
}

export function matchText(key: TextPatternKey, text: string): Evaluation {
  if (key.origin === 'generated') {
    // Engine-generated keys fold number words into digits (§8.2). That rule ships with its own tests in
    // E2; until then nothing may evaluate a generated key with authored (literal) semantics by accident.
    throw new Error('text_pattern: number folding for engine-generated prompts is not implemented yet (E2)');
  }
  const options = { ...(key.language ? { language: key.language } : {}), ...(key.contractionSensitive ? { contractionSensitive: true } : {}) };
  const r = classifyAnswer(text, { accepted: key.accepted, near_misses: key.near_misses }, options);
  if (r.result === 'accepted') return { match: 'accepted', ...(r.spelling ? { spelling: r.spelling } : {}) };
  if (r.result === 'near_miss') return { match: 'near_miss', feedback: r.feedback, ...(r.spelling ? { spelling: r.spelling } : {}) };
  return { match: 'no_match' };
}

export const textPattern: EvaluationStrategy<TextPatternKey, { text: string }> = {
  key: 'text_pattern',
  version: 1,
  evaluate: (key, response) => matchText(key, response.text),
};

/** `transform.format`: the same matcher; numbers literal, punctuation and symbols significant (§8.5a). */
export const formatConversion: EvaluationStrategy<TextPatternKey, { text: string }> = {
  key: 'text_pattern',
  version: 1,
  evaluate: (key, response) => matchText(key, response.text),
};
