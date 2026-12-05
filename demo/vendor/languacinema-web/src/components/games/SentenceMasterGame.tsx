'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useNavigate } from '@/lib/router';
import { Eraser, Check, Lightbulb, Languages } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { useFeedback } from '@/contexts/ExperienceContext';
import { answerKey, contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { ContinueButton, GameScaffold, GameCompletion, RoundGate, tipTags } from './GameChrome';
import { useCombo, useGameTimer, useRoundRecorder, timeBonus } from './session';
import { accuracyOf, shuffle, useGameRound, type GameDef, type GrammarQuestion, type GrammarRound } from '@/lib/games';

const SCORE_PER_CORRECT = 100;

interface Token {
  tid: string;
  text: string;
}

/** Word tiles for a sentence, keeping their capitals but not the punctuation around words (it gives the order away). */
const tilesFor = (sentence: string): Token[] => {
  const words = sentence
    .split(/\s+/u)
    .map((w) => w.replace(/^[\p{Ps}\p{Pi}¿¡"]+/u, '').replace(/(?:(?!')[\p{Pe}\p{Pf}\p{Po}])+$/u, ''))
    .filter(Boolean)
    .map((text, i) => ({ tid: `t${i}`, text }));
  let out = shuffle(words);
  for (let i = 0; i < 10 && words.length > 1 && out.every((t, j) => t.tid === words[j].tid); i++) out = shuffle(words);
  return out;
};

const correctTextOf = (q: GrammarQuestion): string => {
  if (q.type === 'error' && q.tokens && q.wrong_index != null) {
    const t = [...q.tokens];
    t[q.wrong_index] = q.correction ?? t[q.wrong_index];
    return t.join(' ');
  }
  return q.answer ?? '';
};

const QUESTION_TYPES = new Set<string>(['order', 'transform', 'blank', 'choice', 'error']);

export const SentenceMasterGame: React.FC<{ game: GameDef; source: string; mode?: string }> = ({ game, source }) => {
  const t = useTranslations('games');
  const { round, error, loading, reload } = useGameRound<GrammarRound>(game.slug, { source });
  return (
    <RoundGate
      game={game}
      loading={loading}
      error={error}
      round={round}
      count={(r) => r.questions.length}
      min={1}
      reload={reload}
      emptyMessage={t('sentence.empty')}
    >
      {(r) => <Board key={r.source.id + r.questions.map((x) => x.key).join('|')} game={game} round={r} onPlayAgain={reload} />}
    </RoundGate>
  );
};

const Board: React.FC<{ game: GameDef; round: GrammarRound; onPlayAgain: () => void }> = ({ game, round, onPlayAgain }) => {
  const navigate = useNavigate();
  const t = useTranslations('games');
  const feedback = useFeedback();
  const combo = useCombo();
  const lang = round.language;
  const content = contentProps(lang);
  // Case- and punctuation-insensitive word sequence.
  const normalize = (v: string) => answerKey(v, lang);
  const questions = round.questions;
  const [index, setIndex] = useState(0);

  const initialTiles = (q?: GrammarQuestion) => (q && (q.type === 'order' || q.type === 'transform') && q.answer ? tilesFor(q.answer) : []);
  const [bank, setBank] = useState<Token[]>(() => initialTiles(questions[0]));
  const [arranged, setArranged] = useState<Token[]>([]);
  const [pick, setPick] = useState<string | null>(null);
  const [errPick, setErrPick] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [elapsed] = useGameTimer(finished);
  const recorder = useRoundRecorder(game);
  const latest = useRef<(e: KeyboardEvent) => void>(() => {});

  const q = questions[index];

  const submit = (correct: boolean) => {
    if (answered) return;
    recorder.record(q.key, correct);
    setAnswered(true);
    setIsCorrect(correct);
    if (correct) {
      setCorrectCount((c) => c + 1);
      combo.hit();
    } else combo.miss();
  };

  const next = () => {
    if (!answered || finished) return;
    if (index + 1 < questions.length) {
      const nq = questions[index + 1];
      setIndex(index + 1);
      setAnswered(false);
      setIsCorrect(false);
      setPick(null);
      setErrPick(null);
      setArranged([]);
      setBank(initialTiles(nq));
      return;
    }
    const accuracy = accuracyOf(correctCount, questions.length);
    const score = correctCount * SCORE_PER_CORRECT + timeBonus(elapsed, questions.length * 25, 2);
    recorder.save({ score, time_seconds: elapsed, accuracy, outcome: 'won', source: round.source.id, correct: correctCount, total: questions.length });
    setFinished(true);
  };

  // Order / Transform
  const addToken = (t: Token) => {
    if (answered) return;
    feedback.tap();
    setArranged([...arranged, t]);
    setBank(bank.filter((x) => x.tid !== t.tid));
  };
  const removeToken = (t: Token) => {
    if (answered) return;
    setBank([...bank, t]);
    setArranged(arranged.filter((x) => x.tid !== t.tid));
  };
  const clearArranged = () => {
    if (answered) return;
    setBank([...bank, ...arranged]);
    setArranged([]);
  };
  const checkOrder = () => {
    if (answered || bank.length > 0 || !q.answer) return;
    submit(normalize(arranged.map((t) => t.text).join(' ')) === normalize(q.answer));
  };

  useEffect(() => {
    latest.current = (e: KeyboardEvent) => {
      // A focused button handles Enter itself.
      if (e.key !== 'Enter' || (e.target as HTMLElement | null)?.closest('button')) return;
      if (answered) next();
      else if ((q.type === 'order' || q.type === 'transform') && bank.length === 0) checkOrder();
    };
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => latest.current(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const back = () => navigate(`/games/${game.slug}`);

  const choiceCls = (state: 'correct' | 'wrong' | 'idle') =>
    state === 'correct'
      ? 'border-success/40 bg-success/10 text-success'
      : state === 'wrong'
        ? 'animate-nudge border-warning/60 bg-warning/10 text-warning-ink'
        : answered
          ? 'border-border bg-card text-muted-foreground'
          : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent';
  const optionCls = 'rounded-xl border-2 font-semibold transition-[background-color,border-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

  // ---- type renderers ----
  const renderOrder = () => {
    const answerCls = answered
      ? isCorrect
        ? 'animate-pop border-success/40 bg-success/10'
        : 'animate-nudge border-warning/60 bg-warning/10'
      : 'border-border bg-card';
    return (
      <>
        {q.type === 'transform' && (
          <div className="mb-4 text-center">
            <p dir="auto" className="text-sm font-semibold text-primary">
              {q.prompt}
            </p>
            {q.base && (
              <p {...content} className="mt-1 text-lg text-foreground">
                “{q.base}”
              </p>
            )}
          </div>
        )}
        <div {...content} className={cn('flex min-h-[76px] flex-wrap content-start gap-2 rounded-2xl border-2 border-dashed p-3 transition-colors', answerCls)}>
          {arranged.length === 0 ? (
            <span dir="auto" className="mx-auto self-center text-sm text-muted-foreground">
              {t('sentence.buildPlaceholder')}
            </span>
          ) : (
            arranged.map((tk) => (
              <button
                key={tk.tid}
                type="button"
                onClick={() => removeToken(tk)}
                disabled={answered}
                className={cn(
                  optionCls,
                  'px-3.5 py-2',
                  answered
                    ? isCorrect
                      ? 'border-success/40 bg-success/10 text-success'
                      : 'border-warning/60 bg-warning/10 text-warning-ink'
                    : 'border-primary/30 bg-primary/10 text-primary hover:border-primary/50'
                )}
              >
                {tk.text}
              </button>
            ))
          )}
        </div>

        {!answered && (
          <>
            <div className="mt-3 flex items-center">
              <button
                type="button"
                onClick={clearArranged}
                disabled={arranged.length === 0}
                className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40"
              >
                <Eraser className="h-4 w-4" aria-hidden /> {t('shared.clear')}
              </button>
            </div>
            <div {...content} className="mt-3 flex min-h-[64px] flex-wrap items-center justify-center gap-2 rounded-2xl border bg-muted/50 p-4">
              {bank.map((tk) => (
                <button
                  key={tk.tid}
                  type="button"
                  onClick={() => addToken(tk)}
                  className={cn(optionCls, 'border-border bg-card px-3.5 py-2 text-foreground hover:border-primary/40 hover:bg-accent')}
                >
                  {tk.text}
                </button>
              ))}
              {bank.length === 0 && (
                <span dir="auto" className="text-sm text-muted-foreground">
                  {t('sentence.allPlaced')}
                </span>
              )}
            </div>
          </>
        )}
      </>
    );
  };

  const renderBlank = () => {
    const [before, after = ''] = (q.text ?? '').split(/_{2,}/);
    const slotCls = !answered
      ? 'border-dashed border-input text-muted-foreground'
      : isCorrect
        ? 'animate-pop border-success/40 bg-success/10 text-success'
        : 'border-warning/60 bg-warning/10 text-warning-ink';
    return (
      <>
        <p {...content} className="mb-6 text-center text-xl leading-relaxed text-foreground">
          {before}
          <span className={cn('mx-1 inline-flex min-w-[80px] items-center justify-center rounded-lg border-2 px-3 py-1 align-middle font-semibold', slotCls)}>
            {pick || '____'}
          </span>
          {after}
        </p>
        <div {...content} className="flex flex-wrap justify-center gap-2">
          {(q.options ?? []).map((opt) => {
            const state = answered ? (opt === q.answer ? 'correct' : opt === pick ? 'wrong' : 'idle') : 'idle';
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  if (answered) return;
                  setPick(opt);
                  submit(opt === q.answer);
                }}
                disabled={answered}
                className={cn(optionCls, 'px-5 py-2.5', choiceCls(state))}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </>
    );
  };

  const renderChoice = () => (
    <>
      <p dir="auto" className="mb-5 text-center text-base text-muted-foreground">
        {q.prompt}
      </p>
      <div {...content} className="space-y-3">
        {(q.options ?? []).map((opt) => {
          const state = answered ? (opt === q.answer ? 'correct' : opt === pick ? 'wrong' : 'idle') : 'idle';
          return (
            <button
              key={opt}
              type="button"
              onClick={() => {
                if (answered) return;
                setPick(opt);
                submit(opt === q.answer);
              }}
              disabled={answered}
              className={cn(optionCls, 'flex w-full items-center justify-between gap-2 px-5 py-4 text-start font-medium', choiceCls(state), state === 'correct' && pick === opt && 'animate-pop')}
            >
              {opt}
              {state === 'correct' && <Check className="h-5 w-5 shrink-0" aria-hidden />}
            </button>
          );
        })}
      </div>
    </>
  );

  const renderError = () => (
    <>
      <p className="mb-5 text-center text-base text-muted-foreground">{t('sentence.tapIncorrect')}</p>
      <div {...content} className="flex flex-wrap justify-center gap-2">
        {(q.tokens ?? []).map((tk, i) => {
          const state = answered ? (i === q.wrong_index ? 'correct' : i === errPick ? 'wrong' : 'idle') : 'idle';
          return (
            <button
              key={i}
              type="button"
              onClick={() => {
                if (answered) return;
                setErrPick(i);
                submit(i === q.wrong_index);
              }}
              disabled={answered}
              className={cn(optionCls, 'px-4 py-2.5', choiceCls(state), state === 'wrong' && 'line-through')}
            >
              {tk}
            </button>
          );
        })}
      </div>
    </>
  );

  const showTranslation = !!q.translation && (q.type === 'order' || q.type === 'transform');
  const isOrder = q.type === 'order' || q.type === 'transform';

  return (
    <GameScaffold
      game={game}
      topicEmoji={round.source.emoji}
      topicTitle={round.source.title}
      elapsed={elapsed}
      score={correctCount * SCORE_PER_CORRECT}
      streak={combo.streak}
      onClose={back}
      progress={{ value: index + (answered ? 1 : 0), max: questions.length, label: t('sentence.questions') }}
      tip={<span>{t.rich('sentence.tip', tipTags)}</span>}
      footer={
        answered ? (
          <ContinueButton outcome={isCorrect} onClick={next}>
            {index + 1 < questions.length ? t('shared.continue') : t('shared.finish')}
          </ContinueButton>
        ) : isOrder ? (
          <ContinueButton onClick={checkOrder} disabled={bank.length > 0}>
            {t('shared.check')}
          </ContinueButton>
        ) : null
      }
      completion={recorder.end && finished ? <GameCompletion end={recorder.end} onPlayAgain={onPlayAgain} onBack={back} /> : null}
    >
      <div className="mb-4 text-center">
        <Badge variant="default" className="uppercase tracking-wide">
          {QUESTION_TYPES.has(q.type) ? t(`sentence.types.${q.type}`) : t('sentence.question')}
        </Badge>
        {showTranslation && (
          <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
            <Languages className="h-4 w-4 shrink-0 text-muted-foreground/80" aria-hidden />
            <span dir="auto">{q.translation}</span>
          </p>
        )}
      </div>

      <div className="rounded-2xl border bg-card p-5 shadow-soft sm:p-6">
        {isOrder && renderOrder()}
        {q.type === 'blank' && renderBlank()}
        {q.type === 'choice' && renderChoice()}
        {q.type === 'error' && renderError()}

        {/* Result + explanation */}
        {answered && (
          <div className="mt-6 border-t pt-5" aria-live="polite">
            <p className={cn('mb-2 flex items-center gap-2 font-semibold', isCorrect ? 'text-success' : 'text-warning-ink')}>
              {isCorrect && <Check className="h-5 w-5" aria-hidden />}
              {isCorrect ? t('shared.correct') : t('shared.notQuite')}
            </p>
            {(!isCorrect || q.type === 'error') && (
              <p className="mb-2 text-sm text-muted-foreground">
                {q.type === 'error' ? t('sentence.correctSentence') : t('sentence.answer')}{' '}
                <bdi {...content} className="font-semibold text-foreground">
                  {correctTextOf(q)}
                </bdi>
              </p>
            )}
            {q.explanation && (
              <div className="flex items-start gap-2 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning-ink">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span dir="auto">{q.explanation}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </GameScaffold>
  );
};
