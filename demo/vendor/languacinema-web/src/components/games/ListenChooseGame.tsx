'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useNavigate } from '@/lib/router';
import { Volume2, Check, RotateCcw, Snail } from 'lucide-react';
import { answerKey, contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { ContinueButton, GameScaffold, GameCompletion, RoundGate, tipTags, type MissedWord } from './GameChrome';
import { useCombo, useGameTimer, useRoundRecorder, useSourceText, timeBonus } from './session';
import {
  accuracyOf,
  playItemAudio,
  preloadItemAudio,
  roundLanguage,
  shuffle,
  stopGameAudio,
  useGameRound,
  type GameDef,
  type WordItem,
  type WordRound,
} from '@/lib/games';

const SCORE_PER_CORRECT = 100;

interface Question {
  item: WordItem;
  options: string[];
}

const buildQuestions = (round: WordRound): Question[] => {
  const lang = roundLanguage(round);
  const norm = (s: string) => answerKey(s, lang);
  return round.items.map((item) => {
    const seen = new Set([norm(item.text)]);
    const pool = shuffle([...round.items.filter((o) => o.id !== item.id).map((o) => o.text), ...round.distractors.map((d) => d.text)]);
    const wrong: string[] = [];
    for (const t of pool) {
      if (wrong.length === 3) break;
      if (seen.has(norm(t))) continue;
      seen.add(norm(t));
      wrong.push(t);
    }
    return { item, options: shuffle([item.text, ...wrong]) };
  });
};

export const ListenChooseGame: React.FC<{ game: GameDef; source: string; mode?: string }> = ({ game, source }) => {
  const { round, error, loading, reload } = useGameRound<WordRound>(game.slug, { source });
  return (
    <RoundGate game={game} loading={loading} error={error} round={round} count={(r) => r.items.length} reload={reload}>
      {(r) => <Board key={r.items.map((i) => i.id).join('|')} game={game} round={r} onPlayAgain={reload} />}
    </RoundGate>
  );
};

const Board: React.FC<{ game: GameDef; round: WordRound; onPlayAgain: () => void }> = ({ game, round, onPlayAgain }) => {
  const navigate = useNavigate();
  const t = useTranslations('games');
  const sourceText = useSourceText();
  const combo = useCombo();
  const lang = roundLanguage(round);
  const content = contentProps(lang);
  const [questions] = useState(() => buildQuestions(round));
  const [index, setIndex] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [missed, setMissed] = useState<MissedWord[] | null>(null);
  const finished = !!missed;
  const [elapsed] = useGameTimer(finished);
  const recorder = useRoundRecorder(game);
  const latest = useRef<(e: KeyboardEvent) => void>(() => {});

  const q = questions[index];
  const answered = pick !== null;
  const isCorrect = answered && pick === q.item.text;

  const play = (slow = false) => {
    setPlaying(true);
    void playItemAudio(q.item, round.speech_locale, { slow }).finally(() => setPlaying(false));
  };

  useEffect(() => {
    preloadItemAudio(round.items);
    return () => stopGameAudio();
  }, [round.items]);

  // The word plays by itself on each new question.
  useEffect(() => {
    const item = questions[index]?.item;
    if (!item) return;
    const t = window.setTimeout(() => void playItemAudio(item, round.speech_locale), 250);
    return () => window.clearTimeout(t);
  }, [index, questions, round.speech_locale]);

  const choose = (opt: string) => {
    if (answered || finished) return;
    const correct = opt === q.item.text;
    recorder.record(q.item.id, correct);
    setPick(opt);
    if (correct) {
      setCorrectCount((c) => c + 1);
      combo.hit();
    } else combo.miss();
  };

  const next = () => {
    if (!answered || finished) return;
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setPick(null);
      return;
    }
    const accuracy = accuracyOf(correctCount, questions.length);
    const score = correctCount * SCORE_PER_CORRECT + timeBonus(elapsed, questions.length * 10, 3);
    const missedIds = recorder.save({ score, time_seconds: elapsed, accuracy, outcome: 'won', source: round.source.id, correct: correctCount, total: questions.length });
    stopGameAudio();
    setMissed(
      missedIds.map((id) => {
        const it = round.items.find((x) => x.id === id)!;
        return { id, text: it.text, hint: it.translation || it.emoji || it.meaning };
      })
    );
  };

  useEffect(() => {
    latest.current = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (!answered && n >= 1 && n <= q.options.length) choose(q.options[n - 1]);
      else if (answered && e.key === 'Enter' && !(e.target as HTMLElement | null)?.closest('button')) {
        e.preventDefault();
        next();
      } else if (e.key === ' ' && !answered) {
        e.preventDefault();
        play();
      }
    };
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => latest.current(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const back = () => navigate(`/games/${game.slug}`);
  const linkCls =
    'flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

  return (
    <GameScaffold
      game={game}
      topicEmoji={round.source.emoji}
      topicTitle={sourceText.title(round.source, 'words')}
      elapsed={elapsed}
      score={correctCount * SCORE_PER_CORRECT}
      streak={combo.streak}
      onClose={back}
      progress={{ value: index + (answered ? 1 : 0), max: questions.length, label: t('shared.words') }}
      tip={<span>{t.rich('listen.tip', tipTags)}</span>}
      footer={
        answered ? (
          <ContinueButton outcome={isCorrect} onClick={next}>
            {index + 1 < questions.length ? t('shared.continue') : t('shared.finish')}
          </ContinueButton>
        ) : null
      }
      completion={recorder.end && missed ? <GameCompletion end={recorder.end} missed={missed} language={lang} onPlayAgain={onPlayAgain} onBack={back} /> : null}
    >
      <p className="mb-6 text-center text-sm text-muted-foreground">{t('listen.instructions')}</p>

      <div className="rounded-2xl border bg-card p-5 shadow-soft sm:p-6">
        {/* Audio */}
        <div className="mb-6 flex flex-col items-center">
          <button
            type="button"
            onClick={() => play()}
            className={cn(
              'grid h-20 w-20 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift transition-[transform,box-shadow] hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
              playing && 'scale-105 ring-8 ring-primary/15'
            )}
            aria-label={t('shared.playWord')}
          >
            <Volume2 className="h-9 w-9" aria-hidden />
          </button>
          <div className="mt-3 flex items-center gap-2">
            <button type="button" onClick={() => play()} className={linkCls}>
              <RotateCcw className="h-4 w-4" aria-hidden /> {t('shared.replay')}
            </button>
            <button type="button" onClick={() => play(true)} className={linkCls}>
              <Snail className="h-4 w-4" aria-hidden /> {t('shared.slow')}
            </button>
          </div>
        </div>

        {/* Options */}
        <div {...content} className="grid grid-cols-2 gap-3">
          {q.options.map((opt) => {
            const state = answered ? (opt === q.item.text ? 'correct' : opt === pick ? 'wrong' : 'idle') : 'idle';
            return (
              <button
                key={opt}
                type="button"
                onClick={() => choose(opt)}
                disabled={answered}
                className={cn(
                  'flex items-center justify-center gap-2 break-words rounded-xl border-2 px-3 py-4 text-base font-semibold transition-[background-color,border-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-lg',
                  state === 'correct'
                    ? 'border-success/40 bg-success/10 text-success'
                    : state === 'wrong'
                      ? 'animate-nudge border-warning/60 bg-warning/10 text-warning-ink'
                      : answered
                        ? 'border-border bg-card text-muted-foreground'
                        : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent',
                  state === 'correct' && pick === opt && 'animate-pop'
                )}
              >
                {opt}
                {state === 'correct' && <Check className="h-4 w-4 shrink-0" aria-hidden />}
              </button>
            );
          })}
        </div>

        {/* Result */}
        {answered && (
          <div className="mt-6 border-t pt-5" aria-live="polite">
            <p className={cn('mb-2 flex items-center gap-2 font-semibold', isCorrect ? 'text-success' : 'text-warning-ink')}>
              {isCorrect && <Check className="h-5 w-5" aria-hidden />}
              {isCorrect ? t('shared.correct') : t('shared.notQuite')}
            </p>
            <div className="flex items-center gap-3 rounded-xl bg-muted/60 px-4 py-3">
              {q.item.emoji && <span className="text-3xl leading-none">{q.item.emoji}</span>}
              <div className="min-w-0 flex-1">
                <p className="font-bold text-foreground">
                  <bdi {...content}>{q.item.text}</bdi>
                </p>
                {(q.item.translation || q.item.meaning) && (
                  <p className="text-sm text-muted-foreground">
                    <span {...(q.item.translation ? { dir: 'auto' as const } : content)}>{q.item.translation || q.item.meaning}</span>
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => play()}
                aria-label={t('listen.listenAgain')}
                title={t('listen.listenAgain')}
                className="grid h-10 w-10 place-items-center rounded-full text-primary hover:bg-primary/10"
              >
                <Volume2 className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </div>
    </GameScaffold>
  );
};
