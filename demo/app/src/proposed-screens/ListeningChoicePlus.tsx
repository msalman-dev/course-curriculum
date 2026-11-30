// PREVIEW FORK of LanguaCinema web/src/components/course-player/screens/ChoiceBlock.tsx, for choice
// screens with an audio stimulus only (LX reset, 30 Nov 2026: "compact listening player").
// Same behaviour as the app's ChoiceBlock: shuffled options, retries until right (one pick when
// scored), replay limits, autoplay setting, and the transcript only after answering when
// `transcript_after` is true. The change is the presentation: instead of a padded card with a large
// play button beside an empty text area (the transcript is hidden), one slim bar with the play and
// slow buttons and a short status ("Listen" → "Playing…" → "Listen again"). The status follows the
// real playback state of the audio player; nothing pretends to be a waveform.
//
// Shared Audio Comprehension (owner approval 30 Nov 2026): a question of a "listening" group gets the
// group's `source` instead of a stimulus. "Listen" plays the whole conversation, line by line, each
// in its speaker's voice ("Slow" the same, slower); the words are never shown here (the dialogue
// screen after the group shows them). It plays by itself only on the group's first question, and
// only with the learner's autoplay setting. Leaving the screen stops it (the audio provider cancels).
// If the audio can't play, the learner sees "Audio unavailable" and may show the words; an answer
// after that is never recorded as right on the first try.
import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Headphones, Snail, Volume2 } from 'lucide-react';
import { OptionButton, type OptionVisualState } from '@/components/course-player/primitives';
import type { LcOption, LcStimulus } from '@/types/course';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { audioKey, useLessonAudio } from '@/components/course-player/lessonAudioContext';
import { Feedback, RichText } from '@/components/course-player/ui';
import { cn } from '@/lib/utils';
import type { ListeningLine } from './types';

const shuffled = <T,>(items: readonly T[]): T[] => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
};

export const ListeningChoicePlus: React.FC<{
  prompt: string;
  /** A single clip (an ordinary listening item)… */
  stimulus?: LcStimulus & { audio: NonNullable<LcStimulus['audio']> };
  /** …or a listening group's whole conversation. */
  source?: ListeningLine[];
  /** Play the conversation by itself (the group's first question, with the autoplay setting on). */
  autoplaySource?: boolean;
  contextLines?: string[];
  options: LcOption[];
  transcriptAfter?: boolean;
  maxReplays?: number | null;
  singleAttempt?: boolean;
  onResolved: (firstTryCorrect: boolean) => void;
}> = ({ prompt, stimulus, source, autoplaySource = false, contextLines, options: authored, transcriptAfter, maxReplays, singleAttempt = false, onResolved }) => {
  const t = useTranslations('lesson.player');
  const tp = useTranslations('lessonPreview');
  const { play, autoplay, playingKey } = useLessonAudio();
  const [options] = useState(() => shuffled(authored));
  const [picks, setPicks] = useState<number[]>([]);
  const [replaysUsed, setReplaysUsed] = useState(0);
  const [heard, setHeard] = useState(false);
  const done = singleAttempt ? picks.length > 0 : picks.some((i) => options[i]?.correct);
  const lastPick = picks.length ? options[picks[picks.length - 1] as number] : undefined;
  const limited = maxReplays !== null && maxReplays !== undefined && !done;
  const replaysLeft = limited ? Math.max(maxReplays - replaysUsed, 0) : Infinity;
  const lines = source ?? [];
  const audio = stimulus?.audio ?? lines[0]?.audio;
  const keys = new Set(source ? lines.flatMap((l) => [audioKey(l.audio, false), audioKey(l.audio, true)]) : audio ? [audioKey(audio, false), audioKey(audio, true)] : []);
  const [sequence, setSequence] = useState(false); // the conversation is being played through
  const [unavailable, setUnavailable] = useState(false);
  const [wordsShown, setWordsShown] = useState(false);
  const run = useRef(0);
  const alive = useRef(true);
  const playing = sequence || (playingKey !== null && keys.has(playingKey));

  /** Plays every line in order; stops if another play starts or the screen goes away. */
  const playAll = async (slow = false) => {
    const mine = ++run.current;
    setSequence(true);
    let played = 0;
    for (const line of lines) {
      if (!alive.current || mine !== run.current) return;
      const ok = await play(line.audio, slow);
      if (!ok) {
        if (mine === run.current && alive.current && played === 0) setUnavailable(true);
        break;
      }
      played++;
    }
    if (mine === run.current && alive.current) setSequence(false);
  };

  useEffect(() => {
    alive.current = true;
    if (source) {
      if (autoplay && autoplaySource) void playAll();
    } else if (audio && autoplay) void play(audio);
    return () => {
      alive.current = false;
      run.current++;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (playing) setHeard(true);
  }, [playing]);

  const pick = (index: number) => {
    if (done || picks.includes(index)) return;
    const correct = !!options[index]?.correct;
    setPicks((p) => [...p, index]);
    // Answered after the audio failed and the words were shown: never "right on the first try".
    if (singleAttempt) onResolved(correct && !wordsShown);
    else if (correct) onResolved(picks.length === 0 && !wordsShown);
  };
  const stateOf = (index: number): OptionVisualState => {
    if (picks.includes(index)) return options[index]?.correct ? 'correct' : 'incorrect';
    if (singleAttempt && done && options[index]?.correct) return 'correct';
    return done ? 'muted' : 'idle';
  };
  const status = playing ? tp('listenPlaying') : heard ? tp('listenAgain') : tp('listen');
  const transcript = !source && transcriptAfter && done && audio ? (stimulus?.text ?? audio.text) : null;
  const tl = useTranslations('lesson.player');
  const seqButton = (slow: boolean) => (
    <button
      type="button"
      data-listening-play={slow ? 'slow' : 'normal'}
      onClick={() => {
        if (limited) setReplaysUsed((n) => n + 1);
        void playAll(slow);
      }}
      aria-label={slow ? tp('listenConversationSlow') : tp('listenConversation')}
      title={slow ? tp('listenConversationSlow') : tp('listenConversation')}
      className={cn(
        'grid shrink-0 place-items-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2',
        slow ? 'h-9 w-9 border border-border bg-card text-muted-foreground hover:border-primary/35 hover:text-primary' : 'h-12 w-12 bg-primary text-white shadow-md shadow-primary/25 hover:bg-primary/90',
        playing && !slow && 'ring-4 ring-primary/25'
      )}
    >
      {slow ? <Snail className="h-4 w-4" aria-hidden /> : <Volume2 className="h-5 w-5" aria-hidden />}
    </button>
  );

  return (
    <div className="space-y-4">
      <p dir="auto" className="text-lg font-semibold text-foreground">
        <RichText text={prompt} />
      </p>

      <div data-listening-player="" data-state={playing ? 'playing' : heard ? 'played' : 'ready'} className={cn('flex items-center gap-3 rounded-2xl border bg-card px-3 py-2 shadow-sm', playing ? 'border-primary/50' : 'border-border/80')}>
        {replaysLeft > 0 && source ? (
          <span className="inline-flex items-center gap-2">
            {seqButton(false)}
            {seqButton(true)}
          </span>
        ) : replaysLeft > 0 && audio ? (
          <span onClickCapture={() => limited && setReplaysUsed((n) => n + 1)}>
            <AudioButton audio={audio} size="md" showSlow label={t('theAudio')} />
          </span>
        ) : (
          <Headphones className="h-5 w-5 text-muted-foreground" aria-hidden />
        )}
        <div className="min-w-0">
          <p aria-live="polite" className={cn('text-sm font-semibold', unavailable ? 'text-warning-ink' : playing ? 'text-primary' : 'text-foreground')}>
            {unavailable ? tp('audioUnavailable') : replaysLeft > 0 ? (source ? (playing ? tp('listenPlaying') : heard ? tp('listenConversationAgain') : tp('listenConversation')) : status) : tl('noReplays')}
          </p>
          {unavailable && !wordsShown && (
            <button type="button" data-show-words="" onClick={() => setWordsShown(true)} className="text-xs font-semibold text-primary underline underline-offset-2">
              {tp('showWordsInstead')}
            </button>
          )}
          {limited && replaysLeft > 0 && <p className="text-xs text-muted-foreground">{t('replaysLeft', { count: replaysLeft })}</p>}
        </div>
      </div>
      {source && unavailable && wordsShown && (
        <ol data-transcript="" data-assisted="" className="space-y-1 rounded-2xl bg-muted/50 px-3 py-2 text-base">
          {lines.map((l, i) => (
            <li key={i}>{l.text}</li>
          ))}
        </ol>
      )}
      {transcript && (
        <p data-content="" data-transcript="" className="px-1 text-lg font-semibold text-foreground">
          {transcript}
        </p>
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
