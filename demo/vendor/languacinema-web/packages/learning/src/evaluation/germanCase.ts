// German case in typed answers (C3, §8.2). After a case-insensitive match, a word written in lower
// case where the accepted answer capitalises it (not sentence-initially) is a near miss ("German nouns
// start with a capital letter"), unless the lower-case form is another word: a pronoun pair
// (Sie/sie) or a separate dictionary entry (Essen/essen), which is incorrect. Spoken answers skip this.
import { SLOT_SAMPLES, ALT_SLOT_SAMPLES } from '../shared/answerPattern';

export interface CaseRule {
  /** Lower-case forms of capitalised accepted words that are separate words (frozen by the server). */
  distinct: string[];
  /** Pronoun pairs from the language profile, capitalised form first. */
  pairs: ReadonlyArray<readonly [string, string]>;
}

export type CaseVerdict = { kind: 'ok' } | { kind: 'near_miss'; words: string[] } | { kind: 'incorrect'; words: string[] };

const WORD = /[\p{L}\p{M}][\p{L}\p{M}'’-]*/gu;
const sentenceStarts = (s: string) => {
  const starts = new Set<number>();
  let i = 0;
  let atStart = true;
  for (const m of s.matchAll(/[\p{L}\p{M}][\p{L}\p{M}'’-]*|[.!?]/gu)) {
    if (/[.!?]/.test(m[0])) { atStart = true; continue; }
    if (atStart) starts.add(i);
    atStart = false;
    i++;
  }
  return starts;
};

/** Capitalised, non-initial words of the accepted forms (slot samples excluded). */
export function capitalisedWords(accepted: readonly string[]): Set<string> {
  const samples = new Set([...Object.values(SLOT_SAMPLES), ...Object.values(ALT_SLOT_SAMPLES)].flatMap((s) => s.toLowerCase().split(/\s+/)));
  const out = new Set<string>();
  for (const pattern of accepted) {
    // The authored pattern as written (the matcher's expansions are normalised to lower case):
    // slots removed, alternatives and optional parts read as plain words.
    const form = pattern.normalize('NFC').replace(/\{[a-z_]+\}/g, ' ').replace(/[()[\]|]/g, ' ');
    const starts = sentenceStarts(form);
    [...form.matchAll(WORD)].forEach((m, i) => {
      const w = m[0];
      if (!starts.has(i) && w[0] !== w[0]!.toLowerCase() && !samples.has(w.toLowerCase())) out.add(w);
    });
  }
  return out;
}

export function checkGermanCase(input: string, accepted: readonly string[], rule: CaseRule): CaseVerdict {
  const capitals = capitalisedWords(accepted);
  if (!capitals.size) return { kind: 'ok' };
  const byLower = new Map([...capitals].map((w) => [w.toLowerCase(), w]));
  const starts = sentenceStarts(input);
  const nearMiss: string[] = [];
  const wrong: string[] = [];
  [...input.normalize('NFC').matchAll(WORD)].forEach((m, i) => {
    const typed = m[0];
    const expected = byLower.get(typed.toLowerCase());
    if (!expected || starts.has(i) || typed === expected || typed[0] !== typed[0]!.toLowerCase()) return;
    const isPair = rule.pairs.some(([cap, low]) => cap === expected && low === typed);
    if (isPair || rule.distinct.includes(typed.toLowerCase())) wrong.push(typed);
    else nearMiss.push(typed);
  });
  if (wrong.length) return { kind: 'incorrect', words: wrong };
  if (nearMiss.length) return { kind: 'near_miss', words: nearMiss };
  return { kind: 'ok' };
}
