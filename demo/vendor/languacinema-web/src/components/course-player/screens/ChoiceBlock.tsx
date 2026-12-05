'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { OptionButton, type OptionVisualState } from '@/components/course-player/primitives';
import type { LcOption, LcStimulus } from '@/types/course';
import { AudioButton } from '../LessonAudio';
import { useLessonAudio } from '../lessonAudioContext';
import { Feedback, RichText } from '../ui';

/** A copy in random order (Fisher–Yates). */
const shuffled = <T,>(items: readonly T[]): T[] => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
};

/**
 * Choice practice (C-09). In lessons the learner retries until correct (D6): each wrong pick
 * shows that option's feedback and stays marked; the first correct pick resolves the item.
 * Checkpoint items (`singleAttempt`) resolve on the first pick and then show the right answer.
 *
 * Options are shown in a random order, decided once when the item appears: authored content
 * almost always lists the correct option first, so the authored order would give it away.
 */
export const ChoiceBlock: React.FC<{
  prompt: string;
  stimulus?: LcStimulus | null;
  contextLines?: string[];
  options: LcOption[];
  transcriptAfter?: boolean;
  /** Replays allowed after the automatic first play; null/undefined = unlimited (D7). */
  maxReplays?: number | null;
  singleAttempt?: boolean;
  onResolved: (firstTryCorrect: boolean) => void;
}> = ({ prompt, stimulus, contextLines, options: authored, transcriptAfter, maxReplays, singleAttempt = false, onResolved }) => {
  const t = useTranslations('lesson.player');
  const { play, autoplay } = useLessonAudio();
  const [options] = useState(() => shuffled(authored));
  const [picks, setPicks] = useState<number[]>([]);
  const [replaysUsed, setReplaysUsed] = useState(0);
  const done = singleAttempt ? picks.length > 0 : picks.some((i) => options[i]?.correct);
  const lastPick = picks.length ? options[picks[picks.length - 1] as number] : undefined;
  const limited = maxReplays !== null && maxReplays !== undefined && !done;
  const replaysLeft = limited ? Math.max(maxReplays - replaysUsed, 0) : Infinity;

  // Listening items start with the audio (this first play is not a replay).
  useEffect(() => {
    if (stimulus?.audio && autoplay) void play(stimulus.audio);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stimulus?.audio, play]);

  const pick = (index: number) => {
    if (done || picks.includes(index)) return;
    const correct = !!options[index]?.correct;
    setPicks((p) => [...p, index]);
    if (singleAttempt) onResolved(correct);
    else if (correct) onResolved(picks.length === 0);
  };

  const stateOf = (index: number): OptionVisualState => {
    if (picks.includes(index)) return options[index]?.correct ? 'correct' : 'incorrect';
    if (singleAttempt && done && options[index]?.correct) return 'correct';
    return done ? 'muted' : 'idle';
  };

  return (
    <div className="space-y-5">
      <p dir="auto" className="text-lg font-semibold text-foreground">
        <RichText text={prompt} />
      </p>

      {stimulus && (
        <div className="flex items-center gap-4 rounded-3xl border border-border/80 bg-card p-5 shadow-sm">
          {stimulus.audio &&
            (replaysLeft > 0 ? (
              <span onClickCapture={() => limited && setReplaysUsed((n) => n + 1)}>
                <AudioButton audio={stimulus.audio} size="lg" showSlow label={t('theAudio')} />
              </span>
            ) : (
              <p className="text-sm text-muted-foreground">{t('noReplays')}</p>
            ))}
          <div className="min-w-0 space-y-1">
            {stimulus.text && (!stimulus.audio || (transcriptAfter && done)) && <p data-content="" className="text-2xl font-bold text-foreground">{stimulus.text}</p>}
            {stimulus.audio && !stimulus.text && transcriptAfter && done && <p data-content="" className="text-2xl font-bold text-foreground">{stimulus.audio.text}</p>}
            {limited && replaysLeft > 0 && (
              <p className="text-sm text-muted-foreground">{t('replaysLeft', { count: replaysLeft })}</p>
            )}
          </div>
        </div>
      )}

      {contextLines && contextLines.length > 0 && (
        <div data-content="" className="space-y-1 rounded-2xl bg-muted/50 px-4 py-3 text-foreground/80">
          {contextLines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      )}

      <div className="space-y-3" role="group" aria-label={t('answerOptions')}>
        {options.map((option, i) => (
          <OptionButton key={i} state={stateOf(i)} onClick={() => pick(i)} disabled={done || picks.includes(i)}>
            {option.text}
          </OptionButton>
        ))}
      </div>

      {lastPick && <Feedback tone={lastPick.correct ? 'correct' : 'retry'} message={lastPick.feedback} />}
    </div>
  );
};
