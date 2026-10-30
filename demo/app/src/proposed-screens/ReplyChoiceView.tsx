import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { OptionButton, type OptionVisualState } from '@/components/course-player/primitives';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { useLessonAudio } from '@/components/course-player/lessonAudioContext';
import { useSpeakerName } from '@/components/course-player/castNames';
import { Feedback, RichText, ScreenTitle } from '@/components/course-player/ui';
import type { CharacterLine, ReplyChoiceScreen } from './types';

/** A copy in random order (Fisher–Yates), like ChoiceBlock: authored order would give the answer away. */
const shuffled = <T,>(items: readonly T[]): T[] => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
};

const CharacterBubble: React.FC<{ line: CharacterLine }> = ({ line }) => {
  const speakerName = useSpeakerName();
  return (
    <li className="flex items-end gap-2">
      <AudioButton audio={line.audio} size="sm" label={`${speakerName(line.speaker)}: ${line.text}`} />
      <div className="max-w-[80%] rounded-2xl rounded-es-md border border-border bg-card px-4 py-2.5 shadow-sm">
        <p data-content="" className="text-xs font-semibold text-muted-foreground">{speakerName(line.speaker)}</p>
        <p data-content="" className="text-lg text-foreground">{line.text}</p>
      </div>
    </li>
  );
};

/**
 * Reply choice (proposed). A character says something; the learner picks what to say back and
 * the character reacts. A reply that doesn't fit gets a natural reaction plus a short coaching
 * note, and the learner picks again (it stays marked, like ChoiceBlock). The first fitting reply
 * resolves the screen; more than one reply may fit, each with its own continuation.
 *
 * Completed state: once a fitting reply is picked, the prompt and options collapse and the screen
 * reads as a finished conversation (line → your reply → their answer) with one short explanation.
 * Focus moves to that explanation so keyboard and screen-reader users aren't left on a removed button.
 */
export const ReplyChoiceView: React.FC<{ screen: ReplyChoiceScreen; onResolved: (firstTryCorrect: boolean) => void }> = ({ screen, onResolved }) => {
  const t = useTranslations('lesson.player');
  const tp = useTranslations('lessonPreview');
  const { play, autoplay } = useLessonAudio();
  const [options] = useState(() => shuffled(screen.options));
  const [picks, setPicks] = useState<number[]>([]);
  const done = picks.some((i) => options[i]?.correct);
  const lastIndex = picks.length ? (picks[picks.length - 1] as number) : null;
  const last = lastIndex === null ? undefined : options[lastIndex];
  const feedbackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (done) feedbackRef.current?.focus();
  }, [done]);

  useEffect(() => {
    // The character's line plays on open only if the learner's autoplay setting is on, as in the app.
    if (autoplay) void play(screen.turn.audio);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pick = (index: number) => {
    if (done || picks.includes(index)) return;
    const option = options[index];
    if (!option) return;
    setPicks((p) => [...p, index]);
    if (option.reply) void play(option.reply.audio);
    if (option.correct) onResolved(picks.length === 0);
  };

  const stateOf = (index: number): OptionVisualState => (picks.includes(index) ? 'incorrect' : 'idle');

  return (
    <div className="space-y-5">
      {screen.title && <ScreenTitle>{screen.title}</ScreenTitle>}
      {screen.context && (
        <p dir="auto" className="text-lg text-muted-foreground">
          <RichText text={screen.context} />
        </p>
      )}

      <ol className="space-y-3" aria-live="polite">
        <CharacterBubble line={screen.turn} />
        {last && (
          <li className="flex justify-end">
            <p data-content="" className="max-w-[80%] rounded-2xl rounded-ee-md bg-primary px-4 py-2.5 text-lg text-white">
              <span className="sr-only">{tp('yourReply')}: </span>
              {last.text}
            </p>
          </li>
        )}
        {last?.reply && <CharacterBubble key={lastIndex} line={last.reply} />}
      </ol>

      {last && (
        <div ref={feedbackRef} tabIndex={-1} className="outline-none">
          <Feedback tone={last.correct ? 'correct' : 'retry'} message={last.feedback} />
        </div>
      )}

      {!done && (
        <>
          <p dir="auto" className="text-lg font-semibold text-foreground">
            <RichText text={screen.prompt} />
          </p>
          <div className="space-y-3" role="group" aria-label={t('answerOptions')}>
            {options.map((option, i) => (
              <OptionButton key={i} state={stateOf(i)} onClick={() => pick(i)} disabled={picks.includes(i)}>
                <span data-content="">{option.text}</span>
              </OptionButton>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
