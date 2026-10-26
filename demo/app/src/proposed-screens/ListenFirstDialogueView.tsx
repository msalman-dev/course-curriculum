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
      {screen.instruction && <p dir="auto" className="text-lg text-slate-600">{screen.instruction}</p>}
      <LessonImage image={screen.image} />
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void playAll()}
            className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
          >
            <Play className="h-4 w-4" aria-hidden /> {t('playConversation')}
          </button>
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-slate-500 transition hover:bg-slate-100"
          >
            <Eye className="h-4 w-4" aria-hidden /> {tp('showWords')}
          </button>
        </div>
        <p dir="auto" className="flex items-start gap-2 text-sm text-slate-500">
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
                    otherSide ? 'rounded-ee-md bg-slate-100' : 'rounded-es-md bg-blue-50',
                    active && 'ring-2 ring-blue-400'
                  )}
                >
                  <p dir="ltr" className="text-xs font-semibold text-slate-500">{speakerName(line.speaker)}</p>
                  <div aria-label={tp('hiddenLine')} className="mt-2 space-y-1.5 py-1">
                    <span className="block h-2.5 rounded-full bg-slate-300/70" style={{ width: `${width}%` }} />
                    {line.text.length > 45 && <span className="block h-2.5 w-2/5 rounded-full bg-slate-300/70" />}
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
