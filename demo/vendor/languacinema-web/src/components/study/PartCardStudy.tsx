'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { StudyCardRunner } from '@/components/study/cards/StudyCardRunner';
import type { StudyCardItem } from '@/components/study/cards/types';
import { hydrateExerciseItems } from '@/lib/study/hydrateExerciseItems';
import { api } from '@/lib/api';
import { Loading } from '@/components/common/Loading';
import { useAuth } from '@/contexts/AuthContext';
import { useReportSession } from '@/contexts/RewardsContext';
import type { PartCard, PartDetail } from '@/types';

interface PartCardStudyProps {
  part: PartDetail | null;
  cards: PartCard[];
  onExit: () => void;
  backLabel: string;
  /** Rewards pipeline kind: film_part (films, YouTube) or reading (novels). */
  kind: 'film_part' | 'reading';
  sourceLanguageId?: string;
  targetLanguageId?: string;
  /** Code of the language being learned. */
  languageCode?: string;
}

/**
 * Study mode for a part with an authored card list but no stages — one shared page for
 * novels, movies and YouTube videos. Cue cards carry their own clip and play it themselves.
 * The part's own cues are deliberately absent; the author decides what is studied here.
 */
export const PartCardStudy: React.FC<PartCardStudyProps> = ({
  part,
  cards,
  onExit,
  backLabel,
  kind,
  sourceLanguageId,
  targetLanguageId,
  languageCode,
}) => {
  const t = useTranslations('study');
  const { isAuthenticated } = useAuth();
  const report = useReportSession();
  const [items, setItems] = useState<StudyCardItem[] | null>(null);

  // Reorder cards need their anchor sentence, which the resolver doesn't inline.
  useEffect(() => {
    let alive = true;
    hydrateExerciseItems(cards.filter((c) => c.is_active !== false) as StudyCardItem[], sourceLanguageId).then((hydrated) => {
      if (alive) setItems(hydrated);
    });
    return () => { alive = false; };
  }, [cards, sourceLanguageId]);

  if (!items) return <Loading label={t('cards.loading')} />;

  return (
    <StudyCardRunner
      items={items}
      sourceLanguageId={sourceLanguageId}
      targetLanguageId={targetLanguageId}
      languageCode={languageCode}
      // A failed review must not strand the learner mid-deck: the card advances
      // either way, and the lost review just means this card comes round again.
      onGrade={async (item, difficulty, correct) => {
        if (!isAuthenticated) return;
        await api.submitPartCardReview(item._id, { difficulty, correct: correct ?? null }).catch(() => undefined);
      }}
      onFinish={({ timeSpentSec, goodCount, total, cards: count }) =>
        report({ time_spent: timeSpentSec, kind, correct: goodCount, total, completed: true, sentences_reviewed: count }, 'extras')
      }
      rewarded={isAuthenticated}
      onExit={onExit}
      backLabel={backLabel}
      completeTitle={t('end.partComplete')}
      completeSubtitle={part?.title}
      emptyMessage={t('cards.empty')}
    />
  );
};
