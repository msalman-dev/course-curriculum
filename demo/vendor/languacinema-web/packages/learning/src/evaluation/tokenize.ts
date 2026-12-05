// Tile tokenising (§8.2, §8.3): `Intl.Segmenter` words for the content's locale; tokens are referenced
// by id (`t<index>`) over the tokenisation frozen in the issued instance.

export interface Token { id: string; text: string }

/** Word tokens of a sentence, punctuation attached to the preceding word ("Hello," "world!"). */
export function wordTokens(text: string, locale: string): Token[] {
  const out: string[] = [];
  const seg = new Intl.Segmenter(locale, { granularity: 'word' });
  for (const s of seg.segment(text.trim())) {
    if (s.isWordLike) out.push(s.segment);
    else if (s.segment.trim() && out.length) out[out.length - 1] += s.segment.trim();
    else if (s.segment.trim()) out.push(s.segment.trim());
  }
  return out.map((t, i) => ({ id: `t${i}`, text: t }));
}

/** Letter tiles of a word (grapheme clusters, so "ä" or an emoji is one tile). */
export function letterTokens(text: string, locale: string): Token[] {
  const seg = new Intl.Segmenter(locale, { granularity: 'grapheme' });
  return [...seg.segment(text.trim())].filter((s) => s.segment.trim()).map((s, i) => ({ id: `l${i}`, text: s.segment }));
}
