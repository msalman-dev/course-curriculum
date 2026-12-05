// One evaluator over a frozen answer key (ARCHITECTURE.md §7.1, §7.3, §8, appendix A.2). The server
// evaluates every attempt with it; clients use the same function on `local_key` for instant feedback
// in local_then_confirm mode. Pure: the outcome depends only on (key, method, value).
import type { AnswerMethod, CorrectnessSource, Result } from '../contracts';
import { normalizeAnswer, type NearMissSpec } from '../shared/answerPattern';
import type { ContentLanguage } from '../shared/contentLanguage';
import { evaluateCloze } from './cloze';
import { evaluateEvidence, type EvidenceSetKey } from './evidenceRules';
import { checkGermanCase, type CaseRule } from './germanCase';
import { matchLiterals } from './literal';
import { digitsToWords } from './numbers';
import { matchText } from './textPattern';
import type { Evaluation, EvaluationKey } from './types';

export const EVALUATOR_VERSION = '1';

/** How a written or spoken answer is matched. */
export interface TextKey {
  /** Authored patterns (answerPattern syntax), or literal answers for `origin: 'literal' | 'generated'`. */
  accepted: string[];
  near_misses: NearMissSpec[];
  language: ContentLanguage;
  /** authored: patterns, numbers literal (§8.5a); literal: learner-written answers; generated: engine prompts (digits = words). */
  origin: 'authored' | 'literal' | 'generated';
  contraction_sensitive?: boolean;
  /** cloze: the frozen frame; gap answers are composed into it (§8.5a). */
  frame?: string;
  /** transform.format: symbols such as @ . - + / must match too. */
  symbols_significant?: boolean;
  /** German typed answers: case rules (C3). */
  case_rule?: CaseRule | null;
  /** ä/ö/ü/ß required (strict activities); a fallback spelling is a near miss. */
  strict_diacritics?: boolean;
  /** What a missing match means: closed items `incorrect`; open writing `unverified` (§8.7). */
  no_match: 'incorrect' | 'unverified';
  feedback_no_match?: string | null;
  /** Constrained items: the approved evidence set decides when no pattern matches (§8.7). */
  evidence_rules?: EvidenceSetKey | null;
}

export interface AnswerKey {
  v: 1;
  /** The answer shown when the policy allows a reveal. */
  expected: string | null;
  explanation?: string | null;
  text?: TextKey;
  /** One correct option id, or several when any of them is right. */
  options?: { correct: string | string[]; feedback: Record<string, string> };
  binary?: { truth: 'true' | 'false' };
  /** Tiles and letter tiles: the composed text of an accepted order. */
  tiles?: { joiner: ' ' | ''; text: Record<string, string>; answers: string[] };
  token?: { wrong: string; correction?: TextKey | null };
  pairs?: { pairs: Array<[string, string]> };
  /** Target evidence (regex): records whether the target form was used; never decides (§8.5). */
  target_evidence?: Array<{ item_key: string | null; pattern: string; label: string | null }>;
  /** Ids the client may send back (§7.2 step 1). */
  presented?: { options?: string[]; tiles?: string[]; tokens?: string[]; left?: string[]; right?: string[] };
  /** Self-check is offered (self-check activities, or after an open answer that couldn't be checked). */
  self_check?: boolean;
  /** Scripted conversation turns: the first branch whose pattern the answer matches is taken. */
  branches?: Array<{ index: number; pattern: string }>;
}

export interface EvaluatedAnswer {
  result: Result;
  correctness_source: CorrectnessSource;
  strategy: EvaluationKey;
  self_rating?: 1 | 2 | 3 | 4;
  feedback: { authored?: string; explanation?: string; heard?: string; message_keys: string[]; spelling?: Array<{ typed: string; correct: string }> };
  target_evidence?: { used: boolean; targets: Array<{ item_key: string | null; label: string | null; used: boolean }> };
  /** Whether the reveal may include the expected answer (a final miss, a skip or "show me"). */
  reveal: boolean;
}

export type AnswerValue = Record<string, unknown>;

/** Ids in the response that the instance never presented; null when every id is known (§7.2 step 1). */
export function invalidIds(key: AnswerKey, method: AnswerMethod, value: AnswerValue): string | null {
  const p = key.presented ?? {};
  const known = (ids: string[] | undefined, id: unknown) => typeof id === 'string' && (ids ?? []).includes(id);
  if ('option_id' in value) {
    const ids = method === 'binary' ? ['true', 'false'] : p.options;
    return known(ids, value.option_id) ? null : `unknown option ${String(value.option_id)}`;
  }
  if ('order' in value) {
    const order = value.order as string[];
    if (!order.every((id) => known(p.tiles, id))) return 'unknown tile';
    if (new Set(order).size !== order.length) return 'a tile is used twice';
    return null;
  }
  if ('token_id' in value) return known(p.tokens, value.token_id) ? null : `unknown token ${String(value.token_id)}`;
  if ('pairs' in value) {
    const pairs = value.pairs as Array<[string, string]>;
    return pairs.every(([l, r]) => known(p.left, l) && known(p.right, r)) ? null : 'unknown pair id';
  }
  return null;
}

/** Which value shapes each method accepts. */
const SHAPES: Record<AnswerMethod, string[]> = {
  typed: ['text', 'gaps', 'none'], spoken: ['transcript', 'none'], tiles: ['order', 'none'], letters: ['order', 'none'],
  choice: ['option_id', 'none'], binary: ['option_id', 'none'], pairs: ['pairs', 'none'], token: ['token_id', 'none'], self: ['self_rating', 'none'],
};
export function shapeMatchesMethod(method: AnswerMethod, value: AnswerValue): boolean {
  return SHAPES[method].some((k) => k in value);
}

const FILLERS: Record<ContentLanguage, RegExp> = {
  en: /\b(?:um+|uh+|erm+|er|hmm+|ah+|uhm+)\b/giu,
  de: /(?:^|\s)(?:äh+m?|ähm|hm+|öh+|ehm)(?=\s|$)/giu,
};
const SYMBOLS = /[@.\-+/:#_]/g;
const symbolsOf = (s: string) => (s.match(SYMBOLS) ?? []).join('');

function matchOnce(k: TextKey, text: string, response: AnswerValue): Evaluation {
  if (k.frame) return evaluateCloze({ accepted: k.accepted, near_misses: k.near_misses, language: k.language, ...(k.contraction_sensitive ? { contractionSensitive: true } : {}), frame: k.frame }, 'gaps' in response ? { gaps: response.gaps as string[] } : { text });
  if (k.origin === 'authored') return matchText({ accepted: k.accepted, near_misses: k.near_misses, language: k.language, ...(k.contraction_sensitive ? { contractionSensitive: true } : {}) }, text);
  if (k.origin === 'generated') {
    return matchLiterals({ answers: k.accepted.map((a) => digitsToWords(a, k.language)), language: k.language }, digitsToWords(text, k.language));
  }
  return matchLiterals({ answers: k.accepted, language: k.language }, text);
}

interface TextVerdict { result: Result; feedback: EvaluatedAnswer['feedback'] }

function judgeText(k: TextKey, text: string, response: AnswerValue, spoken: boolean): TextVerdict {
  const message_keys: string[] = [];
  let m = matchOnce(k, text, response);
  if (m.match === 'accepted' && k.symbols_significant) {
    const typed = symbolsOf(text);
    if (!k.accepted.some((a) => symbolsOf(a.replace(/[()[\]{}|]/g, '')) === typed)) m = { match: 'no_match' };
  }
  if (m.match === 'accepted' && !spoken && k.strict_diacritics && m.spelling?.length) {
    return { result: 'near_miss', feedback: { message_keys: ['learning.feedback.diacritics_required'], spelling: m.spelling } };
  }
  if (m.match === 'accepted' && !spoken && k.case_rule) {
    const c = checkGermanCase(text, k.accepted, k.case_rule);
    if (c.kind === 'incorrect') return { result: 'incorrect', feedback: { message_keys: ['learning.feedback.case_changes_word'] } };
    if (c.kind === 'near_miss') return { result: 'near_miss', feedback: { message_keys: ['learning.feedback.german_noun_case'] } };
  }
  const spelling = m.spelling?.length ? { spelling: m.spelling } : {};
  if (m.match === 'accepted') return { result: 'correct', feedback: { message_keys, ...spelling } };
  if (m.match === 'near_miss') return { result: 'near_miss', feedback: { message_keys, ...(m.feedback ? { authored: m.feedback } : {}), ...spelling } };
  if (k.evidence_rules && !spoken) {
    const e = evaluateEvidence(k.evidence_rules, text);
    if (e.result !== 'unverified') return { result: e.result, feedback: { message_keys: [`learning.feedback.evidence_${e.result}`] } };
  }
  const result: Result = k.no_match === 'incorrect' ? 'incorrect' : 'unverified';
  return { result, feedback: { message_keys: result === 'unverified' ? ['learning.feedback.unverified'] : [], ...(k.feedback_no_match ? { authored: k.feedback_no_match } : {}) } };
}

/** Speech (§8.4): transcript and alternatives, fillers dropped, digits also tried as words; never case. */
function judgeSpeech(k: TextKey, value: AnswerValue): TextVerdict & { heard: string } {
  const transcript = String(value.transcript ?? '');
  const candidates = [transcript, ...((value.alternatives as string[] | undefined) ?? [])]
    .map((t) => t.replace(FILLERS[k.language], ' ').replace(/\s+/g, ' ').trim())
    .flatMap((t) => [t, digitsToWords(t, k.language)]);
  let best: TextVerdict | null = null;
  const rank: Partial<Record<Result, number>> = { correct: 3, near_miss: 2, unverified: 1, incorrect: 0 };
  for (const c of [...new Set(candidates)]) {
    const v = judgeText(k, c, { text: c }, true);
    if (!best || (rank[v.result] ?? 0) > (rank[best.result] ?? 0)) best = v;
    if (v.result === 'correct') break;
  }
  return { ...(best ?? { result: 'incorrect', feedback: { message_keys: [] } }), heard: transcript };
}

function targetEvidence(key: AnswerKey, text: string | null): EvaluatedAnswer['target_evidence'] | undefined {
  if (!key.target_evidence?.length || text === null) return undefined;
  const targets = key.target_evidence.map((t) => {
    const used = (() => { try { return new RegExp(t.pattern, 'iu').test(text); } catch { return false; } })();
    return { item_key: t.item_key, label: t.label, used };
  });
  return { used: targets.some((t) => t.used), targets };
}

const STRATEGY: Record<AnswerMethod, EvaluationKey> = {
  typed: 'text_pattern', spoken: 'speech', tiles: 'tile_order', letters: 'tile_order', choice: 'option',
  binary: 'binary', pairs: 'pair', token: 'token', self: 'self_check',
};

/**
 * Evaluates one response against a frozen key. The caller has checked the shape, the method and the
 * ids (invalidIds). `reveal` says whether this result itself justifies showing the answer.
 */
export function evaluateAnswer(key: AnswerKey, method: AnswerMethod, value: AnswerValue): EvaluatedAnswer {
  let strategy: EvaluationKey = STRATEGY[method];
  const base = { strategy, feedback: { message_keys: [] as string[] }, reveal: false };
  if ('none' in value) return { ...base, result: 'skipped', correctness_source: 'none', feedback: { message_keys: ['learning.result.skipped'] }, reveal: true };
  if (method === 'self') {
    return { ...base, result: 'self_rated', correctness_source: 'self', self_rating: value.self_rating as 1 | 2 | 3 | 4, feedback: { message_keys: ['learning.result.self_rated'] }, reveal: true };
  }
  const explanation = key.explanation ? { explanation: key.explanation } : {};
  let verdict: TextVerdict & { heard?: string };
  let text: string | null = null;
  switch (method) {
    case 'typed': {
      if (!key.text) throw new Error('no text key');
      text = 'gaps' in value ? (value.gaps as string[]).join(' ') : String(value.text ?? '');
      verdict = judgeText(key.text, text, value, false);
      if (key.text.no_match === 'unverified' && verdict.result === 'unverified') strategy = 'model_compare';
      break;
    }
    case 'spoken': {
      if (!key.text) throw new Error('no text key');
      text = String(value.transcript ?? '');
      verdict = judgeSpeech(key.text, value);
      break;
    }
    case 'choice': {
      const id = String(value.option_id);
      const correct = key.options?.correct;
      const ok = Array.isArray(correct) ? correct.includes(id) : id === correct;
      const authored = key.options?.feedback[id];
      verdict = { result: ok ? 'correct' : 'incorrect', feedback: { message_keys: [], ...(authored ? { authored } : {}) } };
      break;
    }
    case 'binary':
      verdict = { result: String(value.option_id) === key.binary?.truth ? 'correct' : 'incorrect', feedback: { message_keys: [] } };
      break;
    case 'tiles':
    case 'letters': {
      const t = key.tiles!;
      const composed = (value.order as string[]).map((id) => t.text[id] ?? '').join(t.joiner);
      const norm = (s: string) => normalizeAnswer(t.joiner === '' ? s.replace(/\s+/g, '') : s);
      verdict = { result: t.answers.some((a) => norm(a) === norm(composed)) ? 'correct' : 'incorrect', feedback: { message_keys: [] } };
      text = composed;
      break;
    }
    case 'token': {
      const right = String(value.token_id) === key.token?.wrong;
      if (!right) { verdict = { result: 'incorrect', feedback: { message_keys: [] } }; break; }
      const fix = key.token?.correction;
      if (!fix) { verdict = { result: 'correct', feedback: { message_keys: [] } }; break; }
      const c = typeof value.correction === 'string' ? judgeText(fix, value.correction, { text: value.correction }, false) : null;
      verdict = c?.result === 'correct' ? c : { result: 'near_miss', feedback: { message_keys: ['learning.feedback.error_found_fix_wrong'] } };
      break;
    }
    case 'pairs': {
      const want = new Set((key.pairs?.pairs ?? []).map(([l, r]) => `${l}|${r}`));
      const got = (value.pairs as Array<[string, string]>).map(([l, r]) => `${l}|${r}`);
      verdict = { result: got.length === want.size && got.every((p) => want.has(p)) ? 'correct' : 'incorrect', feedback: { message_keys: [] } };
      break;
    }
    default:
      throw new Error(`no evaluation for method ${String(method)}`);
  }
  const evidence = targetEvidence(key, text);
  // A matched conversation branch is reported as `learning.conversation.branch.<index>`.
  if (key.branches?.length && key.text && text !== null) {
    const hit = key.branches.find((b) => {
      try { return matchText({ accepted: [b.pattern], near_misses: [], language: key.text!.language }, text!).match === 'accepted'; } catch { return false; }
    });
    if (hit) verdict.feedback.message_keys.push(`learning.conversation.branch.${hit.index}`);
  }
  return {
    strategy,
    result: verdict.result,
    correctness_source: method === 'spoken' ? 'speech_recognition' : 'deterministic',
    feedback: { ...verdict.feedback, ...explanation, ...(verdict.heard !== undefined ? { heard: verdict.heard } : {}) },
    ...(evidence ? { target_evidence: evidence } : {}),
    reveal: verdict.result === 'unverified',
  };
}

/** The key a client may hold in local_then_confirm mode: everything needed to evaluate, nothing else. */
export function localKeyOf(key: AnswerKey): AnswerKey {
  return key;
}
