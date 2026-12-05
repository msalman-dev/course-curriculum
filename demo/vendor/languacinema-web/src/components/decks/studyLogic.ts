import { answerKey } from '@/lib/languages';

/**
 * Tiles for a word-order exercise. Spaced scripts split on spaces; scripts written without
 * spaces (Chinese, Japanese, Thai…) split into words with Intl.Segmenter when the browser has
 * it, else into characters. Punctuation stays attached to the tile before it.
 */
export function tokenize(text: string, language?: string | null): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  if (/\s/.test(trimmed)) return trimmed.split(/\s+/).filter(Boolean);

  const tokens: string[] = [];
  const Segmenter = (Intl as unknown as { Segmenter?: new (l?: string, o?: { granularity: 'word' }) => { segment: (s: string) => Iterable<{ segment: string; isWordLike?: boolean }> } }).Segmenter;
  const pieces = Segmenter
    ? Array.from(new Segmenter(language || undefined, { granularity: 'word' }).segment(trimmed), (s) => ({ text: s.segment, word: s.isWordLike !== false }))
    : Array.from(trimmed, (ch) => ({ text: ch, word: /[\p{L}\p{N}]/u.test(ch) }));
  for (const piece of pieces) {
    if (!piece.word && tokens.length > 0) tokens[tokens.length - 1] += piece.text;
    else tokens.push(piece.text);
  }
  return tokens.length > 1 ? tokens : Array.from(trimmed);
}

/** How tiles join back into text: with spaces for spaced scripts, directly otherwise. */
export const joinTokens = (tokens: string[], original: string) => tokens.join(/\s/.test(original.trim()) ? ' ' : '');

/** A typed (or spoken) answer matches the target, ignoring case, punctuation and spacing. */
export const isAnswerCorrect = (answer: string, target: string, language?: string | null) => {
  const given = answerKey(answer, language);
  return given !== '' && given === answerKey(target, language);
};

/** "h____ w____" — the first letter of each word, the rest hidden (grapheme-aware). */
export function answerHint(target: string): string {
  return target
    .trim()
    .split(/(\s+)/)
    .map((part) => {
      if (/^\s+$/.test(part)) return part;
      const chars = Array.from(part);
      if (chars.length <= 1) return part;
      return chars[0] + chars.slice(1).map((c) => (/[\p{L}\p{N}]/u.test(c) ? '_' : c)).join('');
    })
    .join('');
}

/**
 * The session queue after grading its first card. Good: the card leaves. Hard: it comes back
 * `gap` cards later (or last, when fewer are left), so it is practised again before the end.
 */
export function nextQueue(queue: string[], grade: 'hard' | 'good', gap = 3): string[] {
  const [current, ...rest] = queue;
  if (current === undefined || grade === 'good') return rest;
  const at = Math.min(gap, rest.length);
  return [...rest.slice(0, at), current, ...rest.slice(at)];
}

/** Fisher–Yates; called from event handlers and state initialisers, never while rendering. */
export function shuffled<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}
