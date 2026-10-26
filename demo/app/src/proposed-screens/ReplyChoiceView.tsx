import React, { useEffect, useState } from 'react';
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
      <div className="max-w-[80%] rounded-2xl rounded-es-md border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
        <p dir="ltr" className="text-xs font-semibold text-slate-500">{speakerName(line.speaker)}</p>
        <p dir="ltr" className="text-lg text-slate-900">{line.text}</p>
      </div>
    </li>
  );
};

/**
 * Reply choice (proposed). A character says something; the learner picks what to say back and
 * the character reacts. A reply that doesn't fit gets a natural reaction plus a short coaching
 * note, and the learner picks again (it stays marked, like ChoiceBlock). The first fitting reply
 * resolves the screen; more than one reply may fit, each with its own continuation.
 */
export const ReplyChoiceView: React.FC<{ screen: ReplyChoiceScreen; onResolved: (firstTryCorrect: boolean) => void }> = ({ screen, onResolved }) => {
  const t = useTranslations('lesson.player');
  const tp = useTranslations('lessonPreview');
  const { play } = useLessonAudio();
  const [options] = useState(() => shuffled(screen.options));
  const [picks, setPicks] = useState<number[]>([]);
  const done = picks.some((i) => options[i]?.correct);
  const lastIndex = picks.length ? (picks[picks.length - 1] as number) : null;
  const last = lastIndex === null ? undefined : options[lastIndex];

  useEffect(() => {
    void play(screen.turn.audio);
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

  const stateOf = (index: number): OptionVisualState => {
    if (picks.includes(index)) return options[index]?.correct ? 'correct' : 'incorrect';
    return done ? 'muted' : 'idle';
  };

  return (
    <div className="space-y-5">
      {screen.title && <ScreenTitle>{screen.title}</ScreenTitle>}
      {screen.context && (
        <p dir="auto" className="text-lg text-slate-600">
          <RichText text={screen.context} />
        </p>
      )}

      <ol className="space-y-3" aria-live="polite">
        <CharacterBubble line={screen.turn} />
        {last && (
          <li className="flex justify-end">
            <p dir="ltr" className="max-w-[80%] rounded-2xl rounded-ee-md bg-blue-600 px-4 py-2.5 text-lg text-white">
              <span className="sr-only">{tp('yourReply')}: </span>
              {last.text}
            </p>
          </li>
        )}
        {last?.reply && <CharacterBubble key={lastIndex} line={last.reply} />}
      </ol>

      {last && <Feedback tone={last.correct ? 'correct' : 'retry'} message={last.feedback} />}

      <p dir="auto" className="text-lg font-semibold text-slate-900">
        <RichText text={screen.prompt} />
      </p>
      <div className="space-y-3" role="group" aria-label={t('answerOptions')}>
        {options.map((option, i) => (
          <OptionButton key={i} state={stateOf(i)} onClick={() => pick(i)} disabled={done || picks.includes(i)}>
            <span dir="ltr">{option.text}</span>
          </OptionButton>
        ))}
      </div>
    </div>
  );
};
