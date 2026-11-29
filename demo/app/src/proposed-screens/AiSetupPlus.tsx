// PREVIEW FORK of AiSetupView (LanguaCinema web/src/components/course-player/screens/ConversationScreens.tsx),
// used when a role-play setup screen carries a role card (LX Design Audit v1, L03-S11; the approved
// `role` extension, here on ai_setup too). The app's setup prints the situation, "You are" and
// "Your goal" as three paragraphs; with a role card the facts are on the card, so the setup is:
// the title, the scenario's short goal (with optional support text), who you talk to, the role card
// and the useful language. The scenario's other fields stay in the data, unchanged.
// Also used when the scenario hides a partner's name until they introduce themselves (LX-03 speaker
// reveal): "You talk to" then lists them as e.g. "New visitor".
// A1-C01 review (29 Nov 2026): the useful language is optional help behind "What can I say?", closed
// by default, so complete answer phrases are never shown before the learner tries.
// Without `role` or a speaker reveal, the app's view is used as it is.
import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Lightbulb } from 'lucide-react';
import type { AiSetupScreen } from '@/types/course';
import { Card, PhraseChips, RichText, ScreenTitle } from '@/components/course-player/ui';
import { AiSetupView } from '@/components/course-player/screens/ConversationScreens';
import { RoleCard, type RoleFacts } from './RoleCard';
import { usePartnerList, type ScenarioPlus } from './AiConversationPlus';

export const AiSetupPlus: React.FC<{ screen: AiSetupScreen & { role?: RoleFacts | null }; scenario: ScenarioPlus | undefined }> = ({ screen, scenario }) => {
  const t = useTranslations('lesson.conversation');
  const [showHelp, setShowHelp] = useState(false);
  const partnerList = usePartnerList();
  if (!scenario || (!screen.role && !scenario.speaker_reveal?.length)) return <AiSetupView screen={screen} scenario={scenario} />;
  const partners = partnerList(scenario);
  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>
      <p dir="auto" data-setup-goal="" className="text-xl font-semibold text-foreground">
        <RichText text={scenario.goal} />
      </p>
      <Card className="px-5 py-3.5">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t('youTalkTo')}</p>
        <p dir="auto" className="mt-0.5 text-lg text-foreground">{partners}</p>
      </Card>
      {screen.role && <RoleCard role={screen.role} />}
      {screen.useful_language.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setShowHelp((v) => !v)}
            aria-expanded={showHelp}
            data-setup-help=""
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <Lightbulb className="h-4 w-4" aria-hidden /> {t('whatCanISay')}
          </button>
          {showHelp && <PhraseChips className="mt-2" phrases={screen.useful_language} />}
        </div>
      )}
    </div>
  );
};
