// PREVIEW FORK of DialogueView (LanguaCinema web/src/components/course-player/screens/DialogueView.tsx)
// for conversations with three or more speakers (LX Design Audit v1, L03-S02). The app's two-sided
// chat puts everyone who isn't the first speaker on the same side, so with three people it is hard
// to tell who speaks. Here every line is in one column with the speaker's avatar and name.
// Dialogues with one or two speakers keep the app's view unchanged (no new field: the rule is the
// number of distinct speakers in the authored lines).
import React from 'react';
import { useTranslations } from 'next-intl';
import { Play } from 'lucide-react';
import type { DialogueScreen } from '@/types/course';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { audioKey, useLessonAudio } from '@/components/course-player/lessonAudioContext';
import { useSpeakerName } from '@/components/course-player/castNames';
import { highlightSpans } from '@/components/course-player/format';
import { Card, LessonImage, RichText, ScreenTitle } from '@/components/course-player/ui';
import { DialogueView } from '@/components/course-player/screens/DialogueView';
import { cn } from '@/lib/utils';
import { SpeakerAvatar } from './SpeakerAvatar';

export const speakerCount = (screen: DialogueScreen) => new Set(screen.lines.map((l) => l.speaker)).size;

export const DialoguePlus: React.FC<{ screen: DialogueScreen }> = ({ screen }) => {
  const t = useTranslations('lesson.player');
  const speakerName = useSpeakerName();
  const { play, playingKey } = useLessonAudio();
  if (speakerCount(screen) < 3) return <DialogueView screen={screen} />;

  const playAll = async () => {
    for (const line of screen.lines) if (!(await play(line.audio))) return;
  };
  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>
      {screen.instruction && <p dir="auto" className="text-lg text-muted-foreground"><RichText text={screen.instruction} /></p>}
      <LessonImage image={screen.image} />
      <Card className="space-y-4">
        <button
          type="button"
          onClick={() => void playAll()}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary/5 px-3 py-1.5 text-sm font-semibold text-primary transition hover:bg-primary/10"
        >
          <Play className="h-4 w-4" aria-hidden /> {t('playConversation')}
        </button>
        <ol className="space-y-3" data-dialogue-column="">
          {screen.lines.map((line, i) => (
            <li key={i} className={cn('flex items-center gap-3 rounded-2xl px-2 py-1.5 transition', playingKey === audioKey(line.audio, false) && 'ring-2 ring-primary/50')}>
              <SpeakerAvatar speaker={line.speaker} />
              <div data-content="" className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-muted-foreground">{speakerName(line.speaker)}</p>
                <p className="text-lg text-foreground">
                  <RichText text={highlightSpans(line.text, line.highlight)} className="[&_strong]:text-primary" />
                </p>
              </div>
              <AudioButton audio={line.audio} size="sm" label={`${speakerName(line.speaker)}: ${line.text}`} />
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
};
