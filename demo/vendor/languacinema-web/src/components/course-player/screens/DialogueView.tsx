'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DialogueScreen } from '@/types/course';
import { AudioButton } from '../LessonAudio';
import { audioKey, useLessonAudio } from '../lessonAudioContext';
import { useSpeakerName } from '../castNames';
import { highlightSpans } from '../format';
import { Card, LessonImage, RichText, ScreenTitle } from '../ui';

/** Dialogue player (C-06): play the whole conversation or tap one line; the line playing is highlighted. */
export const DialogueView: React.FC<{ screen: DialogueScreen }> = ({ screen }) => {
  const t = useTranslations('lesson.player');
  const speakerName = useSpeakerName();
  const { play, playingKey } = useLessonAudio();
  const firstSpeaker = screen.lines[0]?.speaker;

  const playAll = async () => {
    for (const line of screen.lines) {
      if (!(await play(line.audio))) return; // interrupted, e.g. the learner tapped one line
    }
  };

  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>
      {screen.instruction && <p dir="auto" className="text-lg text-muted-foreground">{screen.instruction}</p>}
      <LessonImage image={screen.image} />
      <Card className="space-y-4">
        <button
          type="button"
          onClick={() => void playAll()}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary/5 px-3 py-1.5 text-sm font-semibold text-primary transition hover:bg-primary/10"
        >
          <Play className="h-4 w-4" aria-hidden /> {t('playConversation')}
        </button>
        <ol className="space-y-3">
          {screen.lines.map((line, i) => {
            const otherSide = line.speaker !== firstSpeaker;
            const active = playingKey === audioKey(line.audio, false);
            return (
              <li key={i} className={cn('flex items-end gap-2', otherSide && 'flex-row-reverse')}>
                <AudioButton audio={line.audio} size="sm" label={`${speakerName(line.speaker)}: ${line.text}`} />
                <div
                  className={cn(
                    'max-w-[80%] rounded-2xl px-4 py-2.5 transition',
                    otherSide ? 'rounded-ee-md bg-muted' : 'rounded-es-md bg-primary/5',
                    active && 'ring-2 ring-primary/50'
                  )}
                >
                  <p data-content="" className="text-xs font-semibold text-muted-foreground">{speakerName(line.speaker)}</p>
                  <p data-content="" className="text-lg text-foreground">
                    <RichText text={highlightSpans(line.text, line.highlight)} className="[&_strong]:text-primary" />
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
};
