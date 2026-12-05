'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useNavigate } from '@/lib/router';
import { Check, X, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProgressRing } from '@/components/ui/Progress';
import { useFeedback } from '@/contexts/ExperienceContext';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { GameScaffold, GameCompletion, RoundGate, tipTags } from './GameChrome';
import { useCombo, useGameEnd, useSourceText } from './session';
import { useGameRound, shuffle, accuracyOf, lowerIn, roundLanguage, type GameDef, type WordRound, type WordItem } from '@/lib/games';

// Speed Round: 60 seconds of true/false. Each card pairs a word with a translation or a picture;
// about half the pairs are right. Correct answers in a row raise a points multiplier.

const DURATION = 60;
const POINTS = 10;
const WIN_ACCURACY = 70;
const FLASH_RIGHT_MS = 260;
const FLASH_WRONG_MS = 900;

type PartnerKind = 'translation' | 'emoji' | 'meaning';

interface Card {
  key: number;
  item: WordItem;
  kind: PartnerKind;
  partner: string;
  right: string;
  truth: boolean;
}

interface Flash {
  card: Card;
  correct: boolean;
  points: number;
}

const multiplierOf = (streak: number) => (streak >= 15 ? 4 : streak >= 10 ? 3 : streak >= 5 ? 2 : 1);

const partnerOf = (it: { translation: string | null; emoji: string | null; meaning?: string | null }, kind: PartnerKind) =>
  (kind === 'emoji' ? it.emoji : kind === 'translation' ? it.translation : it.meaning ?? null) || null;

const kindsOf = (it: WordItem): PartnerKind[] => {
  const kinds: PartnerKind[] = [];
  if (it.translation) kinds.push('translation');
  if (it.emoji) kinds.push('emoji');
  if (!kinds.length && it.meaning) kinds.push('meaning');
  return kinds;
};

const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)]!;

function makeCard(item: WordItem, round: WordRound, key: number): Card {
  const kind = pick(kindsOf(item));
  const right = partnerOf(item, kind)!;
  const lang = roundLanguage(round);
  const own = lowerIn(item.text, lang);
  const wrongs = [
    ...round.items.filter((it) => it.id !== item.id && lowerIn(it.text, lang) !== own).map((it) => partnerOf(it, kind)),
    ...round.distractors.filter((d) => lowerIn(d.text, lang) !== own).map((d) => partnerOf(d, kind)),
  ].filter((v): v is string => !!v && v !== right);
  const truth = wrongs.length === 0 || Math.random() < 0.5;
  return { key, item, kind, right, truth, partner: truth ? right : pick(wrongs) };
}

/** A fresh pass over the items, never starting with the word just shown. */
function reshuffle(items: WordItem[], lastId?: string): WordItem[] {
  const order = shuffle(items);
  if (order.length > 1 && order[0]!.id === lastId) [order[0], order[1]] = [order[1]!, order[0]!];
  return order;
}

// ---- Round gate: loading / empty / board ----

export const SpeedRoundGame: React.FC<{ game: GameDef; source: string; mode?: string }> = ({ game, source, mode }) => {
  const navigate = useNavigate();
  const { round, error, loading, reload } = useGameRound<WordRound>(game.slug, { source, mode });
  const usableOf = (r: WordRound) => (r.items ?? []).filter((it) => kindsOf(it).length > 0);

  return (
    <RoundGate game={game} loading={loading} error={error} round={round} count={(r) => usableOf(r).length} min={2} reload={() => void reload()}>
      {(r) => (
        <SpeedBoard
          game={game}
          round={{ ...r, items: usableOf(r) }}
          source={source}
          mode={mode}
          onPlayAgain={() => void reload()}
          onBack={() => navigate(`/games/${game.slug}`)}
        />
      )}
    </RoundGate>
  );
};

// ---- Board ----

interface BoardProps {
  game: GameDef;
  round: WordRound;
  source: string;
  mode?: string;
  onPlayAgain: () => void;
  onBack: () => void;
}

const SpeedBoard: React.FC<BoardProps> = ({ game, round, source, mode, onPlayAgain, onBack }) => {
  const t = useTranslations('games');
  const feedback = useFeedback();
  const sourceText = useSourceText();
  const combo = useCombo();
  const { end, finish } = useGameEnd(game, mode);
  const content = contentProps(roundLanguage(round));
  const [phase, setPhase] = useState<'ready' | 'playing' | 'done'>('ready');
  const [deadline, setDeadline] = useState(0);
  const [remaining, setRemaining] = useState(DURATION);
  const [order, setOrder] = useState(() => reshuffle(round.items));
  const [pos, setPos] = useState(0);
  const [card, setCard] = useState(() => makeCard(order[0]!, round, 0));
  const [flash, setFlash] = useState<Flash | null>(null);
  const [answered, setAnswered] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [score, setScore] = useState(0);
  const [firsts, setFirsts] = useState<Record<string, boolean>>({});
  const flashTimer = useRef<number | null>(null);
  const saved = useRef(false);
  const lastSecond = useRef(DURATION);

  const accuracy = accuracyOf(correct, answered);
  const multiplier = multiplierOf(combo.streak);
  const bestStreak = combo.best;

  // Countdown from a fixed deadline so a slow tab can't stretch the minute.
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      // The last three seconds tick.
      if (left !== lastSecond.current) {
        lastSecond.current = left;
        if (left > 0 && left <= 3) feedback.tick();
      }
      setRemaining(left);
      if (left === 0) setPhase('done');
    }, 200);
    return () => window.clearInterval(id);
  }, [phase, deadline, feedback]);

  useEffect(() => () => {
    if (flashTimer.current) window.clearTimeout(flashTimer.current);
  }, []);

  // Save once when time is up.
  useEffect(() => {
    if (phase !== 'done' || saved.current) return;
    saved.current = true;
    finish({
      score,
      time_seconds: DURATION,
      accuracy,
      outcome: answered > 0 && accuracy >= WIN_ACCURACY ? 'won' : 'lost',
      source,
      items: Object.entries(firsts).map(([id, ok]) => ({ id, correct: ok })),
      details: { answered, correct, best_streak: bestStreak },
      correct,
      total: answered,
    });
  }, [phase, finish, score, accuracy, answered, correct, bestStreak, firsts, source]);

  const start = () => {
    if (phase !== 'ready') return;
    setDeadline(Date.now() + DURATION * 1000);
    setRemaining(DURATION);
    setPhase('playing');
  };

  const advance = () => {
    let nextOrder = order;
    let nextPos = pos + 1;
    if (nextPos >= order.length) {
      nextOrder = reshuffle(round.items, card.item.id);
      nextPos = 0;
      setOrder(nextOrder);
    }
    setPos(nextPos);
    setCard(makeCard(nextOrder[nextPos]!, round, card.key + 1));
    setFlash(null);
  };

  const answer = (saysTrue: boolean) => {
    if (phase !== 'playing' || flash) return;
    const ok = saysTrue === card.truth;
    const points = ok ? POINTS * multiplier : 0;
    setAnswered((n) => n + 1);
    if (ok) {
      setCorrect((n) => n + 1);
      setScore((s) => s + points);
      combo.hit();
    } else {
      combo.miss();
    }
    if (!(card.item.id in firsts)) setFirsts((f) => ({ ...f, [card.item.id]: ok }));
    setFlash({ card, correct: ok, points });
    flashTimer.current = window.setTimeout(advance, ok ? FLASH_RIGHT_MS : FLASH_WRONG_MS);
  };

  // Keyboard: ← / F = false, → / J = true; Enter or Space starts.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (phase === 'ready' && (k === 'enter' || k === ' ' || k === 'arrowleft' || k === 'arrowright')) {
        e.preventDefault();
        start();
      } else if (phase === 'playing') {
        if (k === 'arrowleft' || k === 'f') {
          e.preventDefault();
          answer(false);
        } else if (k === 'arrowright' || k === 'j') {
          e.preventDefault();
          answer(true);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const shown = flash?.card ?? card;
  const low = remaining <= 10;
  const won = answered > 0 && accuracy >= WIN_ACCURACY;

  return (
    <GameScaffold
      game={game}
      topicEmoji={round.source.emoji}
      topicTitle={sourceText.title(round.source, 'words')}
      elapsed={remaining}
      countdown
      score={score}
      streak={combo.streak}
      onClose={onBack}
      progress={{ value: DURATION - remaining, max: DURATION, label: t('speed.time') }}
      tip={<span>{t.rich('speed.tip', tipTags)}</span>}
      completion={
        phase === 'done' && end ? (
          <GameCompletion
            end={end}
            title={won ? t('speed.won') : t('speed.lost')}
            subtitle={t('speed.summary', { correct, answered, best: bestStreak })}
            language={roundLanguage(round)}
            onPlayAgain={onPlayAgain}
            onBack={onBack}
            missed={round.items
              .filter((it) => firsts[it.id] === false)
              .map((it) => ({ id: it.id, text: it.text, hint: [it.emoji, it.translation].filter(Boolean).join(' ') || it.meaning }))}
          />
        ) : null
      }
    >
      {/* Countdown + multiplier */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <Countdown remaining={remaining} low={low && phase === 'playing'} />
        <span
          key={multiplier}
          className={cn(
            'rounded-full px-3.5 py-1.5 text-base font-extrabold tabular-nums transition-colors',
            multiplier > 1 ? 'animate-bounce-in bg-streak text-streak-foreground shadow-sm' : 'bg-muted text-muted-foreground'
          )}
          aria-label={t('speed.multiplier', { value: multiplier })}
          dir="ltr"
        >
          ×{multiplier}
        </span>
      </div>

      {/* Card */}
      <div
        key={flash ? `${shown.key}-flash` : shown.key}
        className={cn(
          'flex min-h-[16rem] flex-col items-center justify-center rounded-3xl border-2 px-5 py-8 text-center shadow-soft transition-colors duration-150 sm:py-10',
          flash ? (flash.correct ? 'animate-pop border-success/40 bg-success/10' : 'animate-nudge border-warning/60 bg-warning/10') : 'border-border bg-card'
        )}
        aria-live="polite"
      >
        {phase === 'ready' ? (
          <>
            <span className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-streak/10 text-streak" aria-hidden>
              <Zap className="h-8 w-8" />
            </span>
            <p className="mb-1 text-2xl font-bold tracking-tight text-foreground">{t('speed.readyTitle')}</p>
            <p className="mb-6 max-w-sm text-muted-foreground">{t('speed.readyBody')}</p>
            <Button onClick={start} size="lg" autoFocus>
              {t('speed.start')}
            </Button>
          </>
        ) : (
          <>
            <p className="max-w-full break-words text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl" {...content}>
              {shown.item.text}
            </p>
            <p className="my-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{t('speed.matches')}</p>
            {shown.kind === 'emoji' ? (
              <p className="text-6xl leading-none sm:text-7xl" role="img" aria-label={t('speed.picture')}>
                {shown.partner}
              </p>
            ) : (
              <p
                className={cn('max-w-full break-words font-bold text-primary', shown.kind === 'meaning' ? 'text-lg' : 'text-2xl sm:text-3xl')}
                {...(shown.kind === 'meaning' ? content : { dir: 'auto' as const })}
              >
                {shown.partner}
              </p>
            )}
            <div className="mt-4 flex h-12 flex-col items-center justify-center">
              {flash && (
                <>
                  <p className={cn('flex items-center gap-1.5 font-bold', flash.correct ? 'text-success' : 'text-warning-ink')}>
                    {flash.correct ? <Check className="h-5 w-5" aria-hidden /> : null}
                    {flash.correct ? <span dir="ltr">+{flash.points}</span> : flash.card.truth ? t('speed.itWasTrue') : t('speed.itWasFalse')}
                  </p>
                  {!flash.correct && !flash.card.truth && (
                    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <span {...content} className="font-semibold">
                        {flash.card.item.text}
                      </span>{' '}
                      =
                      <span dir="auto" className={flash.card.kind === 'emoji' ? 'text-xl' : ''}>
                        {flash.card.right}
                      </span>
                    </p>
                  )}
                </>
              )}
            </div>
          </>
        )}
      </div>

      {/* Answer buttons: kept left = false, right = true so they match the ← / → keys in RTL too. */}
      <div dir="ltr" className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => answer(false)}
          disabled={phase !== 'playing' || !!flash}
          aria-label={t('speed.false')}
          className="flex h-20 flex-col items-center justify-center gap-0.5 rounded-2xl border-2 border-border bg-card text-foreground shadow-soft transition-[background-color,border-color,transform] hover:border-warning/60 hover:bg-warning/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60 sm:h-24"
        >
          <X className="h-9 w-9 text-warning-ink" strokeWidth={3} aria-hidden />
          <span dir="auto" className="hidden text-xs font-semibold text-muted-foreground sm:block">
            {t('speed.falseKeys')}
          </span>
        </button>
        <button
          type="button"
          onClick={() => answer(true)}
          disabled={phase !== 'playing' || !!flash}
          aria-label={t('speed.true')}
          className="flex h-20 flex-col items-center justify-center gap-0.5 rounded-2xl border-2 border-border bg-card text-foreground shadow-soft transition-[background-color,border-color,transform] hover:border-success/50 hover:bg-success/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60 sm:h-24"
        >
          <Check className="h-9 w-9 text-success" strokeWidth={3} aria-hidden />
          <span dir="auto" className="hidden text-xs font-semibold text-muted-foreground sm:block">
            {t('speed.trueKeys')}
          </span>
        </button>
      </div>
    </GameScaffold>
  );
};

const Countdown: React.FC<{ remaining: number; low: boolean }> = ({ remaining, low }) => {
  const t = useTranslations('games');
  return (
    <div className="flex items-center gap-3">
      <ProgressRing value={(remaining / DURATION) * 100} size={64} stroke={6} tone={low ? 'warning' : 'primary'} label={t('speed.secondsLeftAria', { count: remaining })}>
        <span className={cn('text-xl font-extrabold tabular-nums', low ? 'text-warning-ink' : 'text-foreground')}>{remaining}</span>
      </ProgressRing>
      <span className="hidden text-sm font-medium text-muted-foreground sm:inline">{t('speed.secondsLeft')}</span>
    </div>
  );
};
