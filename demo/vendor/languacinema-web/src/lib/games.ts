import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { SERVER_URL } from '@/lib/config';

// Games play the learner's own words. The server builds every round from a word source —
// Today's mix, review decks, the current course chapter, film words, or a starter theme —
// and each game keeps only items it can use (see server/src/modules/games/games.play.ts).

export type GameSkill = 'recognise' | 'recall' | 'spell' | 'listen' | 'grammar';
export type GameKind = 'words' | 'grammar' | 'scenes';

export interface HowToPlayStep {
  title: string;
  description?: string;
  icon?: string | null;
}

export interface GameDef {
  _id: string;
  title: string;
  slug: string;
  description: string;
  category: 'vocabulary' | 'grammar' | 'listening' | 'speaking';
  level_min: string | null;
  level_max: string | null;
  estimated_time: string | null;
  icon: string | null;
  color: string;
  is_featured: boolean;
  sort_order: number;
  players_count?: number;
  how_to_play: HowToPlayStep[];
  content_source?: { type: 'words' | 'grammar' | 'scenes' };
  config?: { skill?: GameSkill; needs?: string; round_size?: number };
}

export const gameKind = (game: Pick<GameDef, 'content_source'>): GameKind =>
  game.content_source?.type === 'grammar' ? 'grammar' : game.content_source?.type === 'scenes' ? 'scenes' : 'words';

/** Skills in the order the Games page groups them. Names live in messages: games.skills.<id>. */
export const SKILL_ORDER: GameSkill[] = ['recognise', 'recall', 'spell', 'listen', 'grammar'];

/** Where a round's content comes from. Ids: mix · review · course · films · theme:<slug> · topic:<slug> · movie:<id> · youtube:<id> */
export interface GameSource {
  id: string;
  kind: 'mix' | 'review' | 'course' | 'films' | 'theme' | 'topic' | 'movie' | 'youtube';
  title: string;
  description?: string;
  emoji?: string;
  accent?: string;
  level?: string;
  count: number;
  thumbnail_url?: string | null;
  watched?: boolean;
  best_accuracy: number | null;
  plays: number;
  last_played: string | null;
}

export interface GameSources {
  kind: GameKind;
  /** Words can be voiced by the server (English, German). Otherwise games use the browser's voice. */
  voiced?: boolean;
  sources: GameSource[];
}

// ---- Rounds ----

export interface WordItem {
  /** Source-scoped id; send it back in results and to `playItemAudio`. */
  id: string;
  text: string;
  translation: string | null; // in the learner's language
  meaning: string | null; // simple definition in the target language
  emoji: string | null; // picture for image modes
  word_id: string | null;
  source: 'review' | 'course' | 'films' | 'theme';
  audio: boolean;
}

export interface WordRound {
  kind: 'words';
  /** ISO code of the language the words are in (the learner's target language). */
  language?: string;
  voiced: boolean;
  source: { id: string; title: string; emoji?: string };
  items: WordItem[];
  /** Other words from the learner's pool, for wrong options. Never one of `items`. */
  distractors: { text: string; translation: string | null; emoji: string | null }[];
  /** BCP-47 locale of the target language, for the browser voice fallback. */
  speech_locale: string;
}

export type QuestionType = 'order' | 'transform' | 'blank' | 'choice' | 'error';

export interface GrammarQuestion {
  key: string;
  type: QuestionType;
  level?: string | null;
  answer?: string | null;
  prompt?: string | null;
  base?: string | null;
  text?: string | null;
  options?: string[];
  tokens?: string[];
  wrong_index?: number | null;
  correction?: string | null;
  explanation?: string | null;
  /** Meaning of `answer` in the learner's language (order questions). */
  translation?: string | null;
}

export interface GrammarRound {
  kind: 'grammar';
  language?: string;
  source: { id: string; title: string; emoji?: string; level?: string };
  questions: GrammarQuestion[];
}

export interface SceneClip {
  type: 'youtube' | 'movie';
  youtubeId?: string;
  videoUrl?: string | null;
  start: number;
  end: number;
  thumbnailUrl?: string | null;
}

export interface Scene {
  id: string;
  before: string;
  answer: string;
  after: string;
  options: string[];
  translation: string | null;
  clip: SceneClip;
  title: string;
}

export interface SceneRound {
  kind: 'scenes';
  language?: string;
  source: { id: string; title: string; emoji?: string };
  scenes: Scene[];
}

export type GameRound = WordRound | GrammarRound | SceneRound;

/** Load one round; `reload()` fetches a fresh one (Play again). */
export function useGameRound<T extends GameRound>(slug: string | undefined, params: { source?: string; mode?: string; size?: number }) {
  const [round, setRound] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { source, mode, size } = params;

  const load = useCallback(async () => {
    if (!slug) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.getGameRound<T>(slug, { source, mode, size });
      if (res.success && res.data) setRound(res.data);
      else setError(res.message || 'Could not load this game');
    } catch (e: unknown) {
      const message = (e as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setError(message || 'Could not load this game');
    } finally {
      setLoading(false);
    }
  }, [slug, source, mode, size]);

  useEffect(() => {
    void load();
  }, [load]);

  return { round, error, loading, reload: load };
}

// ---- Results ----

export interface GameResultInput {
  score: number;
  time_seconds: number;
  accuracy: number; // 0–100
  outcome: 'won' | 'lost';
  source?: string;
  mode?: string;
  /** Per-word outcomes: missed words come back first in Today's mix. */
  items?: { id: string; correct: boolean }[];
  details?: Record<string, unknown>;
}

export interface GameStats {
  games_played: number;
  high_score: number;
  best_time: number | null;
  accuracy: number;
  wins: number;
  losses: number;
  last_played: string | null;
}

export interface GameResultRow {
  _id: string;
  outcome: 'won' | 'lost';
  score: number;
  time_seconds: number;
  accuracy: number;
  topic_id?: string | null;
  mode?: string | null;
  createdAt: string;
}

export interface GameSummary {
  high_score: number;
  best_accuracy: number;
  games_played: number;
  last_played: string;
}

/** 0–100 from correct / attempts. */
export const accuracyOf = (correct: number, attempts: number) => (attempts > 0 ? Math.round((correct / attempts) * 100) : 0);

// ---- Audio ----

const audioUrls = new Map<string, Promise<string | null>>();
let player: HTMLAudioElement | null = null;

export function stopGameAudio() {
  player?.pause();
  try {
    window.speechSynthesis?.cancel();
  } catch {
    // Not available.
  }
}

function speakWithBrowser(text: string, locale: string, slow: boolean): Promise<void> {
  return new Promise((resolve) => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = locale;
      u.rate = slow ? 0.7 : 0.95;
      u.onend = () => resolve();
      u.onerror = () => resolve();
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {
      resolve();
    }
  });
}

/**
 * Play a word: the server's narrator voice (cached) when the item can be voiced, otherwise the
 * browser's voice. Resolves when playback ends.
 */
export async function playItemAudio(item: Pick<WordItem, 'id' | 'text' | 'audio'>, locale: string, opts: { slow?: boolean } = {}): Promise<void> {
  const slow = !!opts.slow;
  stopGameAudio();
  if (item.audio) {
    const key = `${item.id}|${slow}`;
    if (!audioUrls.has(key)) {
      audioUrls.set(
        key,
        api
          .getGameItemAudio(item.id, slow)
          .then((r) => (r.success && r.data ? mediaUrl(r.data.audioUrl) : null))
          .catch(() => null)
      );
    }
    const url = await audioUrls.get(key)!;
    if (url) {
      player ??= new Audio();
      player.src = url;
      const done = new Promise<void>((resolve) => {
        player!.onended = () => resolve();
        player!.onerror = () => resolve();
      });
      try {
        await player.play();
        return done;
      } catch {
        // Autoplay blocked or bad file: fall through to the browser voice.
      }
    }
  }
  return speakWithBrowser(item.text, locale, slow);
}

/** Preload a round's audio so the first play is instant. */
export function preloadItemAudio(items: Pick<WordItem, 'id' | 'audio'>[]) {
  for (const it of items) {
    if (!it.audio) continue;
    const key = `${it.id}|false`;
    if (audioUrls.has(key)) continue;
    audioUrls.set(
      key,
      api
        .getGameItemAudio(it.id)
        .then((r) => (r.success && r.data ? mediaUrl(r.data.audioUrl) : null))
        .catch(() => null)
    );
  }
}

export const mediaUrl = (path?: string | null) => (!path ? null : /^(https?:|data:|blob:)/.test(path) ? path : `${SERVER_URL}${path}`);

export function shuffle<T>(input: T[]): T[] {
  const a = [...input];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

export const formatTime = (seconds: number | null | undefined): string => {
  if (seconds === null || seconds === undefined) return '--:--';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

/** ISO code of a round's content language (older servers only send the speech locale). */
export const roundLanguage = (round: { language?: string; speech_locale?: string }): string | undefined =>
  round.language || round.speech_locale?.split('-')[0] || undefined;

const segmenters = new Map<string, Intl.Segmenter | null>();

/**
 * The user-perceived characters of `text` (so "é", "ö" typed with a combining mark, or Hindi
 * conjuncts stay whole), via Intl.Segmenter when the browser has it.
 */
export function graphemes(text: string, code?: string): string[] {
  const key = code ?? '';
  if (!segmenters.has(key)) {
    let seg: Intl.Segmenter | null = null;
    try {
      seg = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter(code || undefined, { granularity: 'grapheme' }) : null;
    } catch {
      seg = null;
    }
    segmenters.set(key, seg);
  }
  const seg = segmenters.get(key);
  return seg ? Array.from(seg.segment(text.normalize('NFC')), (s) => s.segment) : Array.from(text.normalize('NFC'));
}

/** Lower case by the language's own rules (Turkish dotted i, …). */
export const lowerIn = (text: string, code?: string): string => {
  try {
    return text.toLocaleLowerCase(code || undefined);
  } catch {
    return text.toLowerCase();
  }
};
