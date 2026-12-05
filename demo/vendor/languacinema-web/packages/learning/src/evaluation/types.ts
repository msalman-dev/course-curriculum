// Evaluation strategy contracts (ARCHITECTURE.md §8, appendix A.2). A strategy is a pure function
// of (frozen key, response, profile); its key@version is stored on every outcome.
import type { EvaluationClass, Result } from '../contracts';

export const EVALUATION_KEYS = [
  'text_pattern',
  'speech',
  'option',
  'binary',
  'pair',
  'tile_order',
  'token',
  'model_compare',
  'self_check',
  'target_evidence',
  'evidence_rules',
  'human_review',
] as const;
export type EvaluationKey = (typeof EVALUATION_KEYS)[number];

/** What a deterministic matcher found, before the item's evaluation class turns it into a result. */
export type MatchResult = 'accepted' | 'near_miss' | 'no_match';

export interface Evaluation {
  match: MatchResult;
  /** The authored feedback of a matched near miss. */
  feedback?: string;
  /** Spelling fixes (German fallbacks) to show. */
  spelling?: Array<{ typed: string; correct: string }>;
  /** Which form matched (cloze: the raw text or the composed frame). */
  via?: 'raw' | 'composed';
}

export interface EvaluationStrategy<Key, Response> {
  key: EvaluationKey;
  version: number;
  evaluate(key: Key, response: Response): Evaluation;
}

/**
 * Turns a match into an outcome result by evaluation class (§8.7). Closed items are authoritative
 * both ways; constrained and open writing never become `incorrect` through a missing match.
 */
export function resultFor(match: MatchResult, evaluationClass: EvaluationClass): Result {
  if (match === 'accepted') return 'correct';
  if (match === 'near_miss') return 'near_miss';
  return evaluationClass === 'closed' ? 'incorrect' : 'unverified';
}
