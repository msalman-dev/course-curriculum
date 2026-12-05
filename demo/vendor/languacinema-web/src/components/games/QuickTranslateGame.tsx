'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useNavigate } from '@/lib/router';
import { Check, Volume2, Timer } from 'lucide-react';
import { useFeedback } from '@/contexts/ExperienceContext';
import { answerKey, contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { GameScaffold, GameCompletion, RoundGate, tipTags, type MissedWord } from './GameChrome';
import { useCombo, useGameTimer, useRoundRecorder, useSourceText } from './session';
import { accuracyOf, playItemAudio, roundLanguage, shuffle, stopGameAudio, useGameRound, type GameDef, type WordItem, type WordRound } from '@/lib/games';

const QUESTION_MS = 10_000;
const BASE_POINTS = 100;
const SPEED_POINTS = 50;

interface Question {
  item: WordItem;
  answer: string;
  options: string[];
}

// Translations are in the learner's language, whatever it is.
const norm = (s: string) => answerKey(s);

/** The right translation plus three different ones from the round's other words and distractors. */
const buildQuestions = (round: WordRound): Question[] => {
  const withTranslation = round.items.filter((it) => it.translation);
  return withTranslation.map((item) => {
    const answer = item.translation!;
    const seen = new Set([norm(answer)]);
    const pool = shuffle([
      ...withTranslation.filter((o) => o.id !== item.id).map((o) => o.translation!),
      ...round.distractors.map((d) => d.translation).filter((t): t is string => !!t),
    ]);
    const wrong: string[] = [];
    for (const t of pool) {
      if (wrong.length === 3) break;
      if (seen.has(norm(t))) continue;
      seen.add(norm(t));
      wrong.push(t);
    }
    return { item, answer, options: shuffle([answer, ...wrong]) };
  });
};

export const QuickTranslateGame: React.FC<{ game: GameDef; source: string; mode?: string }> = ({ game, source }) => {
  const { round, error, loading, reload } = useGameRound<WordRound>(game.slug, { source });
  return (
    <RoundGate game={game} loading={loading} error={error} round={round} count={(r) => r.items.filter((i) => i.translation).length} reload={reload}>
      {(r) => <Board key={r.items.map((i) => i.id).join('|')} game={game} round={r} onPlayAgain={reload} />}
    </RoundGate>
  );
};

const Board: React.FC<{ game: GameDef; round: WordRound; onPlayAgain: () => void }> = ({ game, round, onPlayAgain }) => {
  const navigate = useNavigate();
  const t = useTranslations('games');
  const feedback = useFeedback();
  const sourceText = useSourceText();
  const combo = useCombo();
  const lang = roundLanguage(round);
  const [questions] = useState(() => buildQuestions(round));
  const [index, setIndex] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<MissedWord[] | null>(null);
  const finished = !!missed;
  const [elapsed] = useGameTimer(finished);
  const recorder = useRoundRecorder(game);
  const shownAt = useRef(0);
  const latest = useRef<{ choose: (opt: string | null) => void; options: string[] }>({ choose: () => {}, options: [] });

  const q = questions[index];

  const finish = (correct: number, total: number) => {
    const accuracy = accuracyOf(correct, questions.length);
    const missedIds = recorder.save({ score: total, time_seconds: elapsed, accuracy, outcome: 'won', source: round.source.id, correct, total: questions.length });
    setMissed(
      missedIds.map((id) => {
        const it = questions.find((x) => x.item.id === id)!.item;
        return { id, text: it.text, hint: it.translation };
      })
    );
  };

  const choose = (opt: string | null) => {
    if (locked || finished || !q) return;
    const correct = opt !== null && opt === q.answer;
    const left = Math.max(0, QUESTION_MS - (Date.now() - shownAt.current));
    const points = correct ? BASE_POINTS + Math.round((left / QUESTION_MS) * SPEED_POINTS) : 0;
    recorder.record(q.item.id, correct);
    if (correct) combo.hit();
    else combo.miss();
    const nextCorrect = correctCount + (correct ? 1 : 0);
    const nextScore = score + points;
    setPick(opt);
    setTimedOut(opt === null);
    setLocked(true);
    setCorrectCount(nextCorrect);
    setScore(nextScore);
    window.setTimeout(
      () => {
        if (index + 1 < questions.length) {
          setIndex(index + 1);
          setPick(null);
          setTimedOut(false);
          setLocked(false);
        } else finish(nextCorrect, nextScore);
      },
      correct ? 650 : 1500
    );
  };

  // Keep the latest handler for the timer and keyboard listeners.
  useEffect(() => {
    latest.current = { choose, options: q?.options ?? [] };
  });

  // Each question has its own clock; running out counts as a miss.
  useEffect(() => {
    if (locked || finished) return;
    shownAt.current = Date.now();
    const id = window.setTimeout(() => latest.current.choose(null), QUESTION_MS);
    // The last three seconds tick.
    const ticks = [3, 2, 1].map((n) => window.setTimeout(() => feedback.tick(), QUESTION_MS - n * 1000));
    return () => {
      window.clearTimeout(id);
      ticks.forEach((x) => window.clearTimeout(x));
    };
  }, [index, locked, finished, feedback]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 4) {
        const opt = latest.current.options[n - 1];
        if (opt) latest.current.choose(opt);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      stopGameAudio();
    };
  }, []);

  const back = () => navigate(`/games/${game.slug}`);
  if (!q) return null;

  return (
    <GameScaffold
      game={game}
      topicEmoji={round.source.emoji}
      topicTitle={sourceText.title(round.source, 'words')}
      elapsed={elapsed}
      score={score}
      streak={combo.streak}
      onClose={back}
      progress={{ value: index + (locked ? 1 : 0), max: questions.length, label: t('shared.words') }}
      tip={<span>{t.rich('quick.tip', tipTags)}</span>}
      completion={recorder.end && missed ? <GameCompletion end={recorder.end} missed={missed} language={lang} onPlayAgain={onPlayAgain} onBack={back} /> : null}
    >
      <style>{'@keyframes qt-shrink { from { width: 100%; } to { width: 0%; } }'}</style>
      <p className="mb-4 text-center text-sm text-muted-foreground">{t('quick.instructions')}</p>

      <div className="rounded-2xl border bg-card p-5 shadow-soft sm:p-6">
        {/* Per-question clock */}
        <div className="mb-5 flex items-center gap-2">
          <Timer className={cn('h-4 w-4 shrink-0', timedOut ? 'text-warning-ink' : 'text-primary')} aria-hidden />
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden>
            <div
              key={index}
              className={cn('h-full rounded-full', locked ? 'bg-muted-foreground/30' : 'bg-primary')}
              style={{ animation: `qt-shrink ${QUESTION_MS}ms linear forwards`, animationPlayState: locked ? 'paused' : 'running' }}
            />
          </div>
        </div>

        <div className="mb-6 flex items-center justify-center gap-3">
          <p {...contentProps(lang)} className="break-words text-center text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {q.item.text}
          </p>
          <button
            type="button"
            onClick={() => void playItemAudio(q.item, round.speech_locale)}
            aria-label={t('shared.listen')}
            title={t('shared.listen')}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Volume2 className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {q.options.map((opt, i) => {
            const state = locked ? (opt === q.answer ? 'correct' : opt === pick ? 'wrong' : 'idle') : 'idle';
            return (
              <button
                key={opt}
                type="button"
                onClick={() => choose(opt)}
                disabled={locked}
                className={cn(
                  'relative flex items-center justify-center rounded-xl border-2 px-10 py-4 text-lg font-semibold transition-[background-color,border-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  state === 'correct'
                    ? 'border-success/40 bg-success/10 text-success'
                    : state === 'wrong'
                      ? 'animate-nudge border-warning/60 bg-warning/10 text-warning-ink'
                      : locked
                        ? 'border-border bg-card text-muted-foreground'
                        : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent',
                  state === 'correct' && pick === opt && 'animate-pop'
                )}
              >
                <span className="absolute start-3 top-1/2 hidden -translate-y-1/2 text-xs font-bold text-muted-foreground/70 sm:block" aria-hidden>
                  {i + 1}
                </span>
                <span dir="auto">{opt}</span>
                {state === 'correct' && <Check className="absolute end-3 top-1/2 h-5 w-5 -translate-y-1/2" aria-hidden />}
              </button>
            );
          })}
        </div>
        {timedOut && <p className="mt-4 text-center text-sm font-semibold text-warning-ink">{t('shared.timesUp')}</p>}
      </div>
    </GameScaffold>
  );
};
