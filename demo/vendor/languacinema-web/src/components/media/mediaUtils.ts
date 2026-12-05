'use client';

import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { languageIdOf } from '@/lib/languageAvailability';

/** Films, videos and book chapters share the watch / parts / read-along screens. */
export type MediaKind = 'movie' | 'video' | 'chapter';

/** "1:05", "12:40", "1:02:03". Times are content, so callers render them `dir="ltr"`. */
export function formatClock(seconds: number | null | undefined): string {
  if (seconds == null || !Number.isFinite(seconds) || seconds < 0) return '0:00';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const ss = s.toString().padStart(2, '0');
  return h > 0 ? `${h}:${m.toString().padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

/** The 11-character id in any YouTube URL form, or null. */
export function extractYouTubeId(url?: string | null): string | null {
  if (!url) return null;
  const match = url.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/);
  return match && match[2]?.length === 11 ? match[2] : null;
}

export const youtubeThumb = (youtubeId: string, size: 'hq' | 'max' = 'hq') =>
  `https://img.youtube.com/vi/${youtubeId}/${size === 'max' ? 'maxresdefault' : 'hqdefault'}.jpg`;

/**
 * The ISO code of a content language id (falls back to the language being learned), for
 * `contentProps()`, `speechLocale()` and the like. Content without a known language gets
 * `undefined`, which `contentProps` turns into `dir="auto"`.
 */
export function useLanguageCode(languageId?: unknown): string | undefined {
  const { languages, currentTarget } = useLanguagePrefs();
  const id = languageId ? languageIdOf(languageId) : null;
  const lang = id ? languages.find((l) => l._id === id) : currentTarget;
  return lang?.abbreviation?.toLowerCase() || undefined;
}

/** Wrap every match of `query` (case-insensitive, any script) in a <mark>. */
export function splitMatches(text: string, query: string): { text: string; match: boolean }[] {
  const q = query.trim();
  if (!q) return [{ text, match: false }];
  const lower = text.toLocaleLowerCase();
  const ql = q.toLocaleLowerCase();
  const out: { text: string; match: boolean }[] = [];
  let i = 0;
  while (i < text.length) {
    const at = lower.indexOf(ql, i);
    if (at === -1) {
      out.push({ text: text.slice(i), match: false });
      break;
    }
    if (at > i) out.push({ text: text.slice(i, at), match: false });
    out.push({ text: text.slice(at, at + q.length), match: true });
    i = at + q.length;
  }
  return out;
}

/** Split on a whole word (letters/digits of any script around it don't count as a boundary). */
export function splitWord(text: string, word: string): { text: string; match: boolean }[] {
  const w = word.trim();
  if (!w) return [{ text, match: false }];
  const escaped = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let re: RegExp;
  try {
    re = new RegExp(`(?<![\\p{L}\\p{N}])(${escaped})(?![\\p{L}\\p{N}])`, 'giu');
  } catch {
    return splitMatches(text, w);
  }
  const out: { text: string; match: boolean }[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    const at = m.index ?? 0;
    if (at > last) out.push({ text: text.slice(last, at), match: false });
    out.push({ text: m[0], match: true });
    last = at + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last), match: false });
  return out.length ? out : [{ text, match: false }];
}
