// `cloze` composition (§8.5a): gap answers are composed into the frozen frame. An answer is accepted
// if either the composed sentence or the raw text matches an accepted pattern; otherwise the near
// miss of the composed sentence wins over the raw one.
import type { Evaluation, EvaluationStrategy } from './types';
import { matchText, type TextPatternKey } from './textPattern';

export const GAP = /_{3,}/g;

export interface ClozeKey extends TextPatternKey {
  frame: string;
}

export function gapCount(frame: string): number {
  return (frame.match(GAP) ?? []).length;
}

export function composeFrame(frame: string, gaps: readonly string[]): string {
  let i = 0;
  return frame.replace(GAP, () => (gaps[i++] ?? '').trim());
}

export function evaluateCloze(key: ClozeKey, response: { text: string } | { gaps: string[] }): Evaluation {
  const gaps = 'gaps' in response ? response.gaps : null;
  const text = 'text' in response ? response.text : null;
  const raw = gaps ? gaps.join(' ') : (text ?? '');
  const fill = gaps ?? (text !== null && gapCount(key.frame) === 1 ? [text] : null);
  const composed = fill && fill.length === gapCount(key.frame) ? matchText(key, composeFrame(key.frame, fill)) : null;
  const direct = matchText(key, raw);
  if (composed?.match === 'accepted') return { ...composed, via: 'composed' };
  if (direct.match === 'accepted') return { ...direct, via: 'raw' };
  if (composed?.match === 'near_miss') return { ...composed, via: 'composed' };
  if (direct.match === 'near_miss') return { ...direct, via: 'raw' };
  return { match: 'no_match' };
}

export const cloze: EvaluationStrategy<ClozeKey, { text: string } | { gaps: string[] }> = {
  key: 'text_pattern',
  version: 1,
  evaluate: evaluateCloze,
};
