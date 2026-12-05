// Literal answers: text the learner wrote themselves (custom_qa), not authored patterns. The
// answer-pattern grammar has no escapes, so a literal containing ( ) [ ] { } | can't be compiled
// to a pattern. Plain literals go through text_pattern (its normalisation, contractions and German
// spelling fallbacks); literals with pattern characters are compared after the matcher's own
// normalisation, so "(a)" is never read as an alternative.
import { normalizeAnswer } from '../shared/answerPattern';
import type { ContentLanguage } from '../shared/contentLanguage';
import { matchText } from './textPattern';
import type { Evaluation, EvaluationStrategy } from './types';

const PATTERN_SYNTAX = /[()[\]{}|]/;

export interface LiteralKey {
  /** The accepted answers, as written. */
  answers: string[];
  language?: ContentLanguage;
}

export function matchLiterals(key: LiteralKey, text: string): Evaluation {
  const options = key.language ? { language: key.language } : {};
  const plain = key.answers.filter((a) => a.trim() && !PATTERN_SYNTAX.test(a));
  if (plain.length) {
    const r = matchText({ accepted: plain, near_misses: [], ...options }, text);
    if (r.match === 'accepted') return r;
  }
  const typed = normalizeAnswer(text, options);
  const special = key.answers.filter((a) => PATTERN_SYNTAX.test(a));
  if (typed && special.some((a) => normalizeAnswer(a, options) === typed)) return { match: 'accepted' };
  return { match: 'no_match' };
}

export const literalText: EvaluationStrategy<LiteralKey, { text: string }> = {
  key: 'text_pattern',
  version: 1,
  evaluate: (key, response) => matchLiterals(key, response.text),
};
