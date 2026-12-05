'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import type { GuidedExchangeScreen } from '@/types/course';
import { PhraseChips, ScreenTitle } from '../ui';
import { ScriptedConversation } from './ScriptedConversation';

/** Guided exchange (C-11 multi-turn): the situation, goal and phrase bank stay visible above the conversation. */
export const GuidedExchangeView: React.FC<{ screen: GuidedExchangeScreen; onResolved: (firstTryCorrect: boolean) => void }> = ({
  screen,
  onResolved,
}) => {
  const t = useTranslations('lesson.conversation');
  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title || t('practiceTitle')}</ScreenTitle>
      <p dir="auto" className="text-lg text-muted-foreground">{screen.situation}</p>
      <div className="rounded-2xl bg-primary/5 px-4 py-3 text-primary">
        <p className="text-sm font-semibold">{t('yourGoal')}</p>
        <p dir="auto">{screen.goal}</p>
      </div>
      <PhraseChips phrases={screen.phrase_bank} />
      <ScriptedConversation
        inputId={`answer-${screen.id}`}
        contentId={screen.id}
        turns={screen.turns}
        allowTyping={screen.text_fallback ?? true}
        successMessage={screen.feedback_success ?? t('completed')}
        onResolved={onResolved}
      />
    </div>
  );
};
