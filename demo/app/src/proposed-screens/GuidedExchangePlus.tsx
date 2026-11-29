// PREVIEW FORK of LanguaCinema web/src/components/course-player/screens/GuidedExchangeView.tsx.
// Proposed behaviour, marked "PREVIEW": the situation and goal sit in a "Your details" panel that
// collapses once the learner starts replying (it can be reopened), and the screen-wide phrase bank
// is only shown when the learner turns don't carry their own per-turn `phrases`. The proposed `role`
// facts card (RoleCard) stays visible throughout, even when the panel is collapsed. Proposed
// `speaker_reveal` (LX-03): see ScriptedConversationPlus.
import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { GuidedExchangeScreen } from '@/types/course';
import { PhraseChips, ScreenTitle } from '@/components/course-player/ui';
import { ScriptedConversationPlus } from './ScriptedConversationPlus';
import { RoleCard, type RoleFacts } from './RoleCard';
import type { SpeakerReveal } from './types';

export const GuidedExchangePlus: React.FC<{ screen: GuidedExchangeScreen; onResolved: (firstTryCorrect: boolean) => void }> = ({ screen, onResolved }) => {
  const t = useTranslations('lesson.conversation');
  const tp = useTranslations('lessonPreview');
  const [open, setOpen] = useState(true);
  const role = (screen as GuidedExchangeScreen & { role?: RoleFacts | null }).role;
  const perTurnPhrases = screen.turns.some((turn) => 'learner' in turn && Array.isArray((turn.learner as { phrases?: unknown }).phrases));

  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title || t('practiceTitle')}</ScreenTitle>
      {role && <RoleCard role={role} />}
      <div className="rounded-2xl bg-primary/5 text-primary">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start text-sm font-semibold"
        >
          {tp('yourDetails')}
          <ChevronDown className={cn('h-4 w-4 shrink-0 transition', open && 'rotate-180')} aria-hidden />
        </button>
        {open && (
          <div className="space-y-2 px-4 pb-4">
            <p dir="auto">{screen.situation}</p>
            <p dir="auto">
              <span className="font-semibold">{t('yourGoal')}: </span>
              {screen.goal}
            </p>
          </div>
        )}
      </div>
      {!perTurnPhrases && <PhraseChips phrases={screen.phrase_bank} />}
      <ScriptedConversationPlus
        inputId={`answer-${screen.id}`}
        contentId={screen.id}
        turns={screen.turns}
        allowTyping={screen.text_fallback ?? true}
        successMessage={screen.feedback_success ?? t('completed')}
        onResolved={onResolved}
        onLearnerReply={() => setOpen(false)}
        reveal={(screen as GuidedExchangeScreen & { speaker_reveal?: SpeakerReveal[] }).speaker_reveal}
      />
    </div>
  );
};
