'use client';

import { useCallback, useRef, useState } from 'react';
import { useFeedback } from '@/contexts/ExperienceContext';
import { useReportSession } from '@/contexts/RewardsContext';
import type { ActivityKind, SessionResult } from '@/types/progress';
import type { SessionNumbers } from './SessionEnd';

/**
 * One part-study session: first-try answers (for the streak badge and the score), the time,
 * and the single report to the rewards pipeline when it ends. The server awards the XP; the
 * end screen shows it, so only goals and achievements are announced ('extras').
 * Leaving early still reports the minutes (not as completed), as the course player does.
 */
export function useStudySession(kind: Extract<ActivityKind, 'film_part' | 'reading'>) {
  const report = useReportSession();
  const feedback = useFeedback();
  const startedAt = useRef(Date.now());
  const answers = useRef<Record<string, boolean>>({});
  const finished = useRef(false);
  const [streak, setStreak] = useState(0);
  const [end, setEnd] = useState<{ numbers: SessionNumbers; reward: SessionResult | null } | null>(null);

  const numbers = useCallback((): SessionNumbers => {
    const values = Object.values(answers.current);
    return {
      correct: values.filter(Boolean).length,
      total: values.length,
      timeSpentSec: Math.round((Date.now() - startedAt.current) / 1000),
    };
  }, []);

  /** A checked answer's first try. Counted once per item, however often it is retried. */
  const answer = useCallback((key: string, firstTryCorrect: boolean) => {
    if (key in answers.current) return;
    answers.current[key] = firstTryCorrect;
    setStreak((n) => (firstTryCorrect ? n + 1 : 0));
  }, []);

  /** Items answered again (a conversation started over) count afresh. */
  const forget = useCallback((keys: string[]) => {
    keys.forEach((k) => delete answers.current[k]);
  }, []);

  const finish = useCallback(
    (sentencesReviewed: number) => {
      if (finished.current) return;
      finished.current = true;
      const n = numbers();
      setEnd({ numbers: n, reward: null });
      feedback.celebrate({ sound: 'complete' });
      void report(
        { time_spent: n.timeSpentSec, kind, correct: n.correct, total: n.total, completed: true, sentences_reviewed: sentencesReviewed },
        'extras'
      ).then((reward) => reward && setEnd({ numbers: n, reward }));
    },
    [feedback, kind, numbers, report]
  );

  const leave = useCallback(() => {
    if (finished.current) return;
    const n = numbers();
    if (n.total === 0 && n.timeSpentSec < 30) return;
    finished.current = true;
    void report({ time_spent: n.timeSpentSec, kind, correct: n.correct, total: n.total }, 'none');
  }, [kind, numbers, report]);

  /** Practise again: a new session. */
  const restart = useCallback(() => {
    answers.current = {};
    finished.current = false;
    startedAt.current = Date.now();
    setStreak(0);
    setEnd(null);
  }, []);

  return { streak, answer, forget, finish, leave, restart, end };
}
