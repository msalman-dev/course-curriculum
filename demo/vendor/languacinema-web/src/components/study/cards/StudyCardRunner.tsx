'use client';

import React, { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useFeedback } from '@/contexts/ExperienceContext';
import { PlayerAction, PlayerShell } from '@/components/study/player/PlayerShell';
import { SessionEnd, type SessionNumbers } from '@/components/study/player/SessionEnd';
import type { SessionResult } from '@/types/progress';
import { StudyCard } from './StudyCard';
import type { StudyCardItem } from './types';

export interface StudyCardRunnerProps {
  items: StudyCardItem[];
  sourceLanguageId?: string;
  targetLanguageId?: string;
  /** Code of the language being learned (content direction, speech recognition, answer matching). */
  languageCode?: string;
  /** @deprecated alias of `languageCode`. */
  speechLangAbbr?: string;
  /** Persist the review. `correct` is the first try of a checked answer; undefined for cards without one. */
  onGrade?: (item: StudyCardItem, difficulty: 'hard' | 'good', correct?: boolean) => Promise<void> | void;
  /**
   * Called once, after the last card. `goodCount`/`total` = first-try right / checked answers.
   * Return the rewards result to show it on the end screen.
   */
  onFinish?: (summary: { timeSpentSec: number; goodCount: number; total: number; cards: number }) => Promise<SessionResult | null | void> | void;
  onExit: () => void;
  backLabel?: string;
  emptyMessage?: string;
  completeTitle?: string;
  completeSubtitle?: string;
  /** Show XP on the end screen (signed-in learners whose session is reported). */
  rewarded?: boolean;
  /** Extra secondary actions on the end screen. */
  endExtras?: React.ReactNode;
}

/**
 * Runs an ordered list of study cards in the shared player frame: progress and streak on
 * top, one card at a time, its single action at the bottom, and an end screen with the
 * session's numbers. Knows nothing about where the cards came from — tree-node lessons
 * and part study both mount this and supply their own persistence via `onGrade`/`onFinish`.
 */
export const StudyCardRunner: React.FC<StudyCardRunnerProps> = ({
  items,
  sourceLanguageId,
  targetLanguageId,
  languageCode,
  speechLangAbbr,
  onGrade,
  onFinish,
  onExit,
  backLabel: backLabelProp,
  emptyMessage: emptyMessageProp,
  completeTitle: completeTitleProp,
  completeSubtitle,
  rewarded = false,
  endExtras,
}) => {
  const t = useTranslations('lesson.runner');
  const feedback = useFeedback();
  const backLabel = backLabelProp ?? t('back');
  const emptyMessage = emptyMessageProp ?? t('empty');
  const completeTitle = completeTitleProp ?? t('complete');
  const [idx, setIdx] = useState(0);
  const [streak, setStreak] = useState(0);
  const [end, setEnd] = useState<{ numbers: SessionNumbers; reward: SessionResult | null } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const firstTries = useRef<Record<string, boolean>>({});
  const startedAt = useRef<number>(Date.now());

  const current = items[idx];

  const noteAnswer = (id: string, ok: boolean) => {
    if (id in firstTries.current) return;
    firstTries.current[id] = ok;
    setStreak((n) => (ok ? n + 1 : 0));
  };

  const grade = async (difficulty: 'hard' | 'good', outcome?: { correct: boolean | null }) => {
    if (!current || submitting) return;
    const correct = outcome?.correct ?? null;
    if (correct !== null) noteAnswer(current._id, correct);
    setSubmitting(true);
    try {
      await onGrade?.(current, difficulty, correct ?? undefined);
    } catch {
      // A failed save must not strand the learner; the card simply comes round again.
    }
    setSubmitting(false);
    if (idx < items.length - 1) {
      setIdx(idx + 1);
      window.scrollTo({ top: 0 });
      return;
    }
    const values = Object.values(firstTries.current);
    const numbers: SessionNumbers = {
      correct: values.filter(Boolean).length,
      total: values.length,
      timeSpentSec: Math.round((Date.now() - startedAt.current) / 1000),
    };
    setEnd({ numbers, reward: null });
    feedback.celebrate({ sound: 'complete' });
    try {
      const reward = await onFinish?.({ timeSpentSec: numbers.timeSpentSec, goodCount: numbers.correct, total: numbers.total, cards: items.length });
      if (reward) setEnd({ numbers, reward });
    } catch {
      /* the session itself is done */
    }
  };

  const again = () => {
    firstTries.current = {};
    startedAt.current = Date.now();
    setIdx(0);
    setStreak(0);
    setEnd(null);
  };

  if (items.length === 0) {
    return (
      <PlayerShell onExit={onExit} progress={null} streak={0}>
        <EmptyState title={emptyMessage} action={<Button onClick={onExit}>{backLabel}</Button>} />
      </PlayerShell>
    );
  }

  return (
    <PlayerShell onExit={onExit} progress={end ? null : (idx / items.length) * 100} streak={streak}>
      {end ? (
        <>
          <SessionEnd title={completeTitle} subtitle={completeSubtitle} numbers={end.numbers} reward={end.reward} rewarded={rewarded}>
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="outline" onClick={again}>
                <RotateCcw className="h-4 w-4" aria-hidden /> {t('again')}
              </Button>
              {endExtras}
            </div>
          </SessionEnd>
          <PlayerAction onClick={onExit}>{backLabel}</PlayerAction>
        </>
      ) : (
        <StudyCard
          key={`${current!._id}-${idx}`}
          item={current!}
          submitting={submitting}
          onGrade={grade}
          onAnswer={(ok) => noteAnswer(current!._id, ok)}
          sourceLanguageId={sourceLanguageId}
          targetLanguageId={targetLanguageId}
          languageCode={languageCode ?? speechLangAbbr}
        />
      )}
    </PlayerShell>
  );
};
