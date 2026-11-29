// PREVIEW FORK of AiConversationView (LanguaCinema web/src/components/course-player/screens/ConversationScreens.tsx).
// The same scripted role-play (D16), through ScriptedConversationPlus (a superset of the app's
// ScriptedConversation: same matching, support ladder and turn reports for checkpoint scoring), with:
//   - the role card (`role` on ai_conversation, owner approval 28 Nov 2026), pinned under the header;
//   - speaker reveal (LX-03, A1-C01 Batch B): `ai_scenarios[].speaker_reveal`. Until a character's
//     introduction line displays, the header lists them as e.g. "New visitor", and so do their lines;
//   - narrator scene dividers with an optional label (`ai_scenarios[].dividers`, e.g. "Later").
// Learner-facing text never says "AI": this is a scripted role-play.
import React, { useCallback, useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { Lightbulb, RotateCcw } from 'lucide-react';
import type { TurnReport } from '@/lib/course/checkpointScoring';
import type { AiConversationScreen, LcScenario, LearnerDetails } from '@/types/course';
import { useSpeakerName } from '@/components/course-player/castNames';
import { PhraseChips, RichText, ScreenTitle } from '@/components/course-player/ui';
import { PendingScreenView } from '@/components/course-player/screens/TeachingScreens';
import { ScriptedConversationPlus } from './ScriptedConversationPlus';
import { RoleCard, type RoleFacts } from './RoleCard';
import type { SceneDivider, SpeakerReveal } from './types';

export type ScenarioPlus = LcScenario & { speaker_reveal?: SpeakerReveal[]; dividers?: SceneDivider[] };

/** Partner names for a header, with not-yet-introduced characters under their "before" label. */
export function usePartnerList(): (scenario: ScenarioPlus, named?: string[]) => string {
  const format = useFormatter();
  const speakerName = useSpeakerName();
  return (scenario, named = []) =>
    format.list(
      scenario.characters.map((c) => {
        const rule = scenario.speaker_reveal?.find((r) => r.speaker === c.id);
        return rule && !named.includes(c.id) ? rule.before : speakerName(c.id);
      }),
      { type: 'conjunction' }
    );
}

export const AiConversationPlus: React.FC<{
  screen: AiConversationScreen & { role?: RoleFacts | null };
  scenario: ScenarioPlus | undefined;
  helpPhrases: string[];
  assessment?: boolean;
  retry?: { startAt: number; learner: LearnerDetails } | null;
  onReport?: (turns: TurnReport[], learner: LearnerDetails) => void;
  onResolved: (firstTryCorrect: boolean) => void;
}> = ({ screen, scenario, helpPhrases, assessment = false, retry = null, onReport, onResolved }) => {
  const t = useTranslations('lesson.conversation');
  const [showHelp, setShowHelp] = useState(false);
  const [named, setNamed] = useState<string[]>([]);
  const partners = usePartnerList();
  const onRevealChange = useCallback((list: string[]) => setNamed(list), []);
  if (!scenario) return <PendingScreenView screen={null} />;

  return (
    <div className="space-y-5">
      {screen.role && <RoleCard role={screen.role} />}
      <div className="space-y-1">
        <ScreenTitle>{scenario.title}</ScreenTitle>
        <p data-partners="" className="text-muted-foreground">{t('withPartners', { names: partners(scenario, named) })}</p>
        <p dir="auto" className="text-muted-foreground">
          <RichText text={scenario.goal} />
        </p>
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
      <ScriptedConversationPlus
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
        reveal={scenario.speaker_reveal}
        onRevealChange={onRevealChange}
        dividers={scenario.dividers}
      />
    </div>
  );
};
