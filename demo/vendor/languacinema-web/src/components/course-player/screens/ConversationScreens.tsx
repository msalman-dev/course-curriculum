'use client';

import React, { useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { Lightbulb, RotateCcw } from 'lucide-react';
import type { TurnReport } from '@/lib/course/checkpointScoring';
import type { AiConversationScreen, AiSetupScreen, LcScenario, LearnerDetails } from '@/types/course';
import { useSpeakerName } from '../castNames';
import { Card, PhraseChips, ScreenTitle } from '../ui';
import { PendingScreenView } from './TeachingScreens';
import { ScriptedConversation } from './ScriptedConversation';

// Conversation practice (C-12 setup, C-13 live). Learner-facing text never says "AI" (D16):
// the partner is a scripted conversation.

/** "Leo", "Leo and Mia", or "Leo, Alex, Maya and Mia" (in the interface language) for the scenario's partners. */
const partnerNames = (
  scenario: LcScenario,
  speakerName: (id: string) => string,
  list: (names: string[]) => string
): string => list(scenario.characters.map((c) => speakerName(c.id)));

export const AiSetupView: React.FC<{ screen: AiSetupScreen; scenario: LcScenario | undefined }> = ({ screen, scenario }) => {
  const t = useTranslations('lesson.conversation');
  const format = useFormatter();
  const speakerName = useSpeakerName();
  if (!scenario) return <PendingScreenView screen={null} />;
  const list = (names: string[]) => format.list(names, { type: 'conjunction' });
  const rows: [string, string][] = [
    [t('youAre'), scenario.learner_role],
    [t('youTalkTo'), partnerNames(scenario, speakerName, list)],
    [t('yourGoal'), scenario.goal],
  ];
  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>
      <p dir="auto" className="text-lg text-muted-foreground">{scenario.situation}</p>
      <Card className="divide-y divide-border p-0">
        {rows.map(([label, value]) => (
          <div key={label} className="px-5 py-3.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
            <p dir="auto" className="mt-0.5 text-lg text-foreground">{value}</p>
          </div>
        ))}
      </Card>
      {screen.useful_language.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-muted-foreground">{t('usefulLanguage')}</p>
          <PhraseChips phrases={screen.useful_language} />
        </div>
      )}
    </div>
  );
};

export const AiConversationView: React.FC<{
  screen: AiConversationScreen;
  scenario: LcScenario | undefined;
  helpPhrases: string[];
  /** Checkpoint conversation: step-by-step support and a turn report for scoring. */
  assessment?: boolean;
  /** "Try that part again": start at this turn with the name/place captured in the first attempt. */
  retry?: { startAt: number; learner: LearnerDetails } | null;
  onReport?: (turns: TurnReport[], learner: LearnerDetails) => void;
  onResolved: (firstTryCorrect: boolean) => void;
}> = ({ screen, scenario, helpPhrases, assessment = false, retry = null, onReport, onResolved }) => {
  const t = useTranslations('lesson.conversation');
  const format = useFormatter();
  const [showHelp, setShowHelp] = useState(false);
  const speakerName = useSpeakerName();
  if (!scenario) return <PendingScreenView screen={null} />;
  const list = (names: string[]) => format.list(names, { type: 'conjunction' });

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <ScreenTitle>{scenario.title}</ScreenTitle>
        <p className="text-muted-foreground">{t('withPartners', { names: partnerNames(scenario, speakerName, list) })}</p>
        <p dir="auto" className="text-muted-foreground">{scenario.goal}</p>
      </div>
      {retry && (
        <p className="flex items-center gap-2 rounded-2xl bg-warning/5 px-4 py-3 text-warning-ink">
          <RotateCcw className="h-4 w-4 shrink-0" aria-hidden /> {t('retryPart')}
        </p>
      )}
      {helpPhrases.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setShowHelp((s) => !s)}
            aria-expanded={showHelp}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <Lightbulb className="h-4 w-4" aria-hidden /> {t('whatCanISay')}
          </button>
          {showHelp && <PhraseChips className="mt-2" phrases={helpPhrases} />}
        </div>
      )}
      <ScriptedConversation
        inputId={`answer-${screen.id}`}
        contentId={screen.id}
        turns={scenario.turns}
        allowTyping
        successMessage={scenario.feedback_success ?? scenario.feedback_examples?.strength[0] ?? t('completed')}
        assessment={assessment}
        startAt={retry?.startAt ?? 0}
        initialLearner={retry?.learner}
        onReport={onReport}
        onResolved={onResolved}
      />
    </div>
  );
};
