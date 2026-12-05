'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useFeedback } from '@/contexts/ExperienceContext';
import { useReportSession } from '@/contexts/RewardsContext';
import type { SessionResult } from '@/types/progress';
import type { GameDef, GameKind, GameResultInput, GameStats, HowToPlayStep } from '@/lib/games';

/** Count-up timer in seconds; stops while `finished`. */
export const useGameTimer = (finished: boolean): [number, () => void] => {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (finished) return;
    const id = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [finished]);
  const reset = useCallback(() => setElapsed(0), []);
  return [elapsed, reset];
};

/**
 * Right answers in a row, shared by every game: `hit()` plays the climbing "correct" sound,
 * `miss()` the soft "not yet" one and breaks the run, `reset()` breaks it silently (a word was
 * revealed). The top bar shows a flame from 3 in a row.
 */
export function useCombo() {
  const feedback = useFeedback();
  const run = useRef(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const hit = useCallback(() => {
    const n = run.current + 1;
    run.current = n;
    setStreak(n);
    setBest((b) => Math.max(b, n));
    feedback.correct(n);
    return n;
  }, [feedback]);
  const miss = useCallback(() => {
    run.current = 0;
    setStreak(0);
    feedback.notYet();
  }, [feedback]);
  const reset = useCallback(() => {
    run.current = 0;
    setStreak(0);
  }, []);
  return { streak, best, hit, miss, reset };
}

/** What the end screen shows. `reward` arrives from the server a moment after the round ends. */
export interface RoundEnd {
  score: number;
  correct: number;
  total: number;
  time: number;
  reward: SessionResult | null;
  saving: boolean;
  /** The score beat the learner's stored high score for this game (only after an earlier play). */
  newBest: boolean;
  previousBest: number | null;
}

export type FinishInput = Omit<GameResultInput, 'mode'> & { correct: number; total: number };

export const gameStatsKey = (gameId: string) => ['games', 'stats', gameId] as const;

/**
 * Ends a round once: saves the result, reports the session to the rewards pipeline (the server
 * awards XP; nothing is computed here) and compares the score with the stored high score.
 */
export function useGameEnd(game: Pick<GameDef, '_id' | 'slug'>, mode?: string) {
  const feedback = useFeedback();
  const report = useReportSession();
  const queryClient = useQueryClient();
  const stats = useQuery({
    queryKey: gameStatsKey(game._id),
    queryFn: async (): Promise<GameStats | null> => (await api.getMyGameStats(game._id)).data ?? null,
    staleTime: 0,
    retry: 1,
  });
  const statsRef = useRef(stats.data);
  statsRef.current = stats.data;
  const [end, setEnd] = useState<RoundEnd | null>(null);
  const done = useRef(false);

  const finish = useCallback(
    (input: FinishInput) => {
      if (done.current) return;
      done.current = true;
      const { correct, total, ...result } = input;
      const prev = statsRef.current;
      const previousBest = prev && prev.games_played > 0 ? prev.high_score : null;
      const newBest = previousBest !== null && result.score > previousBest;
      setEnd({ score: result.score, correct, total, time: result.time_seconds, reward: null, saving: true, newBest, previousBest });
      if (newBest) feedback.celebrate();
      else feedback.complete();

      const words = result.items?.length ?? 0;
      void Promise.allSettled([
        api.submitGameResult(game._id, { ...result, mode }),
        report(
          { time_spent: result.time_seconds, kind: 'game', completed: true, correct, total, words_reviewed: words || undefined },
          'extras'
        ),
      ]).then(([, rewarded]) => {
        setEnd((e) => e && { ...e, reward: rewarded.status === 'fulfilled' ? rewarded.value : null, saving: false });
        void queryClient.invalidateQueries({ queryKey: gameStatsKey(game._id) });
        void queryClient.invalidateQueries({ queryKey: ['games', 'summary'] });
        void queryClient.invalidateQueries({ queryKey: ['games', 'recent', game._id] });
        void queryClient.invalidateQueries({ queryKey: ['games', 'sources', game.slug] });
      });
    },
    [feedback, report, queryClient, game._id, game.slug, mode]
  );

  return { end, finish };
}

type SaveInput = Omit<GameResultInput, 'items' | 'mode'> & { correct?: number; total?: number };

/**
 * Per-round bookkeeping shared by the games: the first answer for each item decides whether it
 * counts as correct (missed words come back first in Today's mix), and the round ends once.
 */
export function useRoundRecorder(game: Pick<GameDef, '_id' | 'slug'>, mode?: string) {
  const outcomes = useRef(new Map<string, boolean>());
  const { end, finish } = useGameEnd(game, mode);

  /** Keep the first outcome only; later attempts don't change it. */
  const record = useCallback((id: string, correct: boolean) => {
    if (!outcomes.current.has(id)) outcomes.current.set(id, correct);
  }, []);

  /** Mark an item missed even if it was answered before (e.g. revealed). */
  const miss = useCallback((id: string) => {
    outcomes.current.set(id, false);
  }, []);

  /** End the round. Returns the ids of the words missed this round. */
  const save = useCallback(
    (result: SaveInput): string[] => {
      const items = [...outcomes.current].map(([id, correct]) => ({ id, correct }));
      finish({
        ...result,
        items,
        correct: result.correct ?? items.filter((i) => i.correct).length,
        total: result.total ?? items.length,
      });
      return items.filter((i) => !i.correct).map((i) => i.id);
    },
    [finish]
  );

  /** Outcomes so far (call from handlers, not during render). */
  const peek = useCallback(() => [...outcomes.current].map(([id, correct]) => ({ id, correct })), []);

  return { record, miss, save, peek, end };
}

/** Bonus for finishing fast: `perSecond` points for every second under `par`. */
export const timeBonus = (elapsed: number, par: number, perSecond: number) => Math.max(0, par - elapsed) * perSecond;

/**
 * The game catalog is stored in one language. Show the interface-language name, description
 * and steps from messages (games.catalog.<slug>) when they exist, else the stored text.
 */
export function useGameText() {
  const t = useTranslations('games');
  return useMemo(() => {
    const key = (slug: string, field: string) => `catalog.${slug}.${field}` as 'catalog.word-match.title';
    const text = (game: Pick<GameDef, 'slug'>, field: 'title' | 'description', fallback: string) =>
      t.has(key(game.slug, field)) ? t(key(game.slug, field)) : fallback;
    return {
      title: (game: Pick<GameDef, 'slug' | 'title'>) => text(game, 'title', game.title),
      description: (game: Pick<GameDef, 'slug' | 'description'>) => text(game, 'description', game.description),
      steps: (game: Pick<GameDef, 'slug' | 'how_to_play'>): HowToPlayStep[] => {
        const k = `catalog.${game.slug}.steps` as 'catalog.word-match.steps';
        return t.has(k) ? (t.raw(k) as HowToPlayStep[]) : (game.how_to_play ?? []);
      },
    };
  }, [t]);
}

/**
 * The server names the learner's own word sources (Today's mix, review words, chapter, films) in
 * English. Show those in the interface language; theme, topic and film titles are content and stay.
 */
export function useSourceText() {
  const t = useTranslations('games');
  const title = useCallback(
    (source: { id: string; title: string }, kind: GameKind): string => {
      switch (source.id) {
        case 'mix':
          return kind === 'scenes' ? t('sources.mixedScenes') : t('sources.mix');
        case 'review':
          return t('sources.review');
        case 'films':
          return t('sources.films');
        case 'course': {
          const name = source.title.replace(/^Chapter:\s*/, '').trim();
          return name && name !== source.title ? t('sources.courseNamed', { title: name }) : t('sources.course');
        }
        default:
          return source.title;
      }
    },
    [t]
  );
  const description = useCallback(
    (source: { id: string; description?: string }, kind: GameKind): string | undefined => {
      switch (source.id) {
        case 'mix':
          return kind === 'scenes' ? t('sources.mixedScenesDescription') : t('sources.mixDescription');
        case 'review':
          return t('sources.reviewDescription');
        case 'course':
          return t('sources.courseDescription');
        case 'films':
          return t('sources.filmsDescription');
        default:
          return source.description;
      }
    },
    [t]
  );
  return { title, description };
}

/** The catalog's "2 min" estimates, in the interface language (anything else is shown as is). */
export function useEstimatedTime() {
  const tc = useTranslations('common');
  return useCallback(
    (value: string | null | undefined): string | null => {
      if (!value) return null;
      const m = /^\s*(\d+)\s*min/i.exec(value);
      return m ? tc('minutes', { count: Number(m[1]) }) : value;
    },
    [tc]
  );
}
