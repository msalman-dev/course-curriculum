// `evidence_rules@1` for constrained writing (§8.7). Each required fact is a bound clause pattern (a
// case-insensitive regular expression) matched within one clause. A negation cue in that clause, or
// two different values for the same slot, leaves the fact not established. All facts and no
// contradiction → correct; an approved definitive contradiction → incorrect; anything else → unverified.

/** `allow_negation`: a negation in the fact's clause doesn't contradict it (a refusal like "I can't come", or "don't forget"). */
export interface EvidenceElement { id: string; label: string; pattern: string; slot?: string; definitive?: boolean; allow_negation?: boolean }
export interface EvidenceSetKey { version: number; required: EvidenceElement[]; contradictions: EvidenceElement[]; negation_cues: readonly string[] }
export interface EvidenceVerdict { result: 'correct' | 'incorrect' | 'unverified'; established: string[]; missing: string[]; contradicted: string[] }

/**
 * Clauses: sentences, then parts joined by ; or by "but"/"aber"/"and then", and a contrast after a comma
 * (", not Saturday" / ", nicht Samstag"), so the negation of the contrasted part doesn't reach the fact before it.
 * An opening "No," / "Nein," (a correction's answer word) is its own clause too. The dot of a common
 * abbreviation ("11 a.m.", "e.g.", "Mr.", "z.B.") doesn't end a clause.
 */
const ABBREVIATION = /\b(a\.m|p\.m|e\.g|i\.e|z\.\s?b|d\.\s?h|u\.\s?a|mr|mrs|ms|dr|st|etc|vs|usw|bzw|ca)\./giu;
const KEPT_DOT = '\u2024'; // one dot leader: a stand-in for an abbreviation's dot while splitting

export function clauses(text: string): string[] {
  return text.replace(ABBREVIATION, (_m, abbr: string) => `${abbr.replace(/\./g, KEPT_DOT)}${KEPT_DOT}`).replace(/^\s*(no|nein)\s*[,!]\s*/i, '$1. ').split(/[.!?](?=\s|$)|[;\n]+|,\s*(?:but|aber|and then|und dann)\b|\s+(?:but|aber)\s+|,\s*(?=(?:not|nicht)\b)/i).map((c) => c.trim().replaceAll(KEPT_DOT, '.')).filter(Boolean);
}

const hasNegation = (clause: string, cues: readonly string[]) =>
  cues.some((cue) => (cue.startsWith("n't") ? clause.toLowerCase().includes("n't") : new RegExp(`(^|[^\\p{L}])${cue}([^\\p{L}]|$)`, 'iu').test(clause)));

export function evaluateEvidence(key: EvidenceSetKey, text: string): EvidenceVerdict {
  const parts = clauses(text);
  const established: string[] = [];
  const missing: string[] = [];
  const contradicted: string[] = [];
  for (const el of key.required) {
    const re = new RegExp(el.pattern, 'iu');
    const hits = parts.filter((c) => re.test(c));
    // Every value the fact's slot takes anywhere in the answer: two different ones contradict.
    const values = new Set(hits.flatMap((c) => [...c.matchAll(new RegExp(el.pattern, 'giu'))].map((m) => m[1]?.toLowerCase())).filter(Boolean));
    if (!hits.length) missing.push(el.id);
    else if ((!el.allow_negation && hits.some((c) => hasNegation(c, key.negation_cues))) || values.size > 1) contradicted.push(el.id);
    else established.push(el.id);
  }
  const definitive = key.contradictions.filter((c) => parts.some((p) => new RegExp(c.pattern, 'iu').test(p)));
  for (const c of definitive) contradicted.push(c.id);
  if (definitive.some((c) => c.definitive)) return { result: 'incorrect', established, missing, contradicted };
  if (!missing.length && !contradicted.length) return { result: 'correct', established, missing, contradicted };
  return { result: 'unverified', established, missing, contradicted };
}
