import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Eye, Headphones, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DialogueView } from '@/components/course-player/screens/DialogueView';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { audioKey, useLessonAudio } from '@/components/course-player/lessonAudioContext';
import { useSpeakerName } from '@/components/course-player/castNames';
import { LessonImage, ScreenTitle } from '@/components/course-player/ui';
import type { ListenFirstDialogueScreen } from './types';

/**
 * Dialogue with the proposed `listen_first` flag. Same layout as the app's DialogueView, but the
 * words stay hidden until the learner has heard the whole conversation once (or chooses to show
 * them), so the first contact is listening. After that, the real DialogueView takes over.
 */
export const ListenFirstDialogueView: React.FC<{ screen: ListenFirstDialogueScreen }> = ({ screen }) => {
  const t = useTranslations('lesson.player');
  const tp = useTranslations('lessonPreview');
  const speakerName = useSpeakerName();
  const { play, playingKey } = useLessonAudio();
  const [revealed, setRevealed] = useState(false);
  const firstSpeaker = screen.lines[0]?.speaker;

  if (!screen.listen_first || revealed) return <DialogueView screen={screen} />;

  const playAll = async () => {
    for (const line of screen.lines) {
      if (!(await play(line.audio))) return; // interrupted: keep the words hidden
    }
    setRevealed(true);
  };

  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>
      {screen.instruction && <p dir="auto" className="text-lg text-muted-foreground">{screen.instruction}</p>}
      <LessonImage image={screen.image} />
      <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void playAll()}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary/5 px-3 py-1.5 text-sm font-semibold text-primary transition hover:bg-primary/10"
          >
            <Play className="h-4 w-4" aria-hidden /> {t('playConversation')}
          </button>
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-muted-foreground transition hover:bg-muted"
          >
            <Eye className="h-4 w-4" aria-hidden /> {tp('showWords')}
          </button>
        </div>
        <p dir="auto" className="flex items-start gap-2 text-sm text-muted-foreground">
          <Headphones className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {tp('listenFirst')}
        </p>
        <ol className="space-y-3">
          {screen.lines.map((line, i) => {
            const otherSide = line.speaker !== firstSpeaker;
            const active = playingKey === audioKey(line.audio, false);
            // Placeholder bars roughly as long as the hidden line.
            const width = Math.min(100, Math.max(30, line.text.length * 2.2));
            return (
              <li key={i} className={cn('flex items-end gap-2', otherSide && 'flex-row-reverse')}>
                <AudioButton audio={line.audio} size="sm" label={speakerName(line.speaker)} />
                <div
                  className={cn(
                    'w-[70%] max-w-[80%] rounded-2xl px-4 py-2.5 transition',
                    otherSide ? 'rounded-ee-md bg-muted' : 'rounded-es-md bg-primary/5',
                    active && 'ring-2 ring-primary/50'
                  )}
                >
                  <p data-content="" className="text-xs font-semibold text-muted-foreground">{speakerName(line.speaker)}</p>
                  <div aria-label={tp('hiddenLine')} className="mt-2 space-y-1.5 py-1">
                    <span className="block h-2.5 rounded-full bg-muted-foreground/30" style={{ width: `${width}%` }} />
                    {line.text.length > 45 && <span className="block h-2.5 w-2/5 rounded-full bg-muted-foreground/30" />}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};
