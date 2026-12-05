'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useNavigate } from '@/lib/router';
import { Volume2, Snail, Lightbulb, Check, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { answerKey, contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { ContinueButton, GameScaffold, GameCompletion, RoundGate, tipTags, useGameTimer } from './GameChrome';
import { useCombo, useGameEnd, useSourceText } from './session';
import {
  useGameRound,
  graphemes,
  lowerIn,
  playItemAudio,
  preloadItemAudio,
  roundLanguage,
  stopGameAudio,
  accuracyOf,
  type GameDef,
  type WordRound,
} from '@/lib/games';

// Spell It: hear a word, type it. A wrong first try shows a hint (translation or picture);
// a wrong second try reveals the answer. Revealing letters costs points.

const FIRST_TRY = 100;
const SECOND_TRY = 50;
const LETTER_COST = 20;
const WIN_ACCURACY = 70;

const isLetter = (ch: string) => /\p{L}/u.test(ch);

export const SpellItGame: React.FC<{ game: GameDef; source: string; mode?: string }> = ({ game, source, mode }) => {
  const navigate = useNavigate();
  const { round, error, loading, reload } = useGameRound<WordRound>(game.slug, { source, mode });

  return (
    <RoundGate game={game} loading={loading} error={error} round={round} count={(r) => r.items?.length ?? 0} min={1} reload={() => void reload()}>
      {(r) => <SpellBoard game={game} round={r} source={source} mode={mode} onPlayAgain={() => void reload()} onBack={() => navigate(`/games/${game.slug}`)} />}
    </RoundGate>
  );
};

interface BoardProps {
  game: GameDef;
  round: WordRound;
  source: string;
  mode?: string;
  onPlayAgain: () => void;
  onBack: () => void;
}

type Status = 'typing' | 'correct' | 'revealed';

const SpellBoard: React.FC<BoardProps> = ({ game, round, source, mode, onPlayAgain, onBack }) => {
  const t = useTranslations('games');
  const sourceText = useSourceText();
  const combo = useCombo();
  const { end, finish } = useGameEnd(game, mode);
  const lang = roundLanguage(round);
  const content = contentProps(lang);
  // Case and punctuation don't count; letters and accents do.
  const norm = (v: string) => answerKey(v, lang);
  const items = round.items;
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [attempt, setAttempt] = useState(0); // wrong tries so far on this word
  const [reveals, setReveals] = useState(0);
  const [status, setStatus] = useState<Status>('typing');
  const [lastTry, setLastTry] = useState('');
  const [earned, setEarned] = useState(0);
  const [score, setScore] = useState(0);
  const [firsts, setFirsts] = useState<{ id: string; correct: boolean }[]>([]);
  const [finished, setFinished] = useState(false);
  const [elapsed] = useGameTimer(finished);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const item = items[index]!;
  const answer = item.text;
  const chars = graphemes(answer, lang);
  const letterSlots = chars.map((ch, i) => ({ ch, i })).filter(({ ch }) => isLetter(ch));
  const maxReveals = Math.max(0, letterSlots.length - 1);
  const correctFirst = firsts.filter((f) => f.correct).length;
  const accuracy = accuracyOf(correctFirst, firsts.length);

  useEffect(() => {
    preloadItemAudio(items);
  }, [items]);

  // Say each word as it arrives.
  useEffect(() => {
    if (!finished) void playItemAudio(item, round.speech_locale);
  }, [item, round.speech_locale, finished]);

  useEffect(() => () => stopGameAudio(), []);

  useEffect(() => {
    if (status === 'typing') inputRef.current?.focus();
    else nextRef.current?.focus();
  }, [status, index]);

  const play = (slow = false) => {
    void playItemAudio(item, round.speech_locale, { slow });
    if (status === 'typing') inputRef.current?.focus();
  };

  const revealLetter = () => {
    if (status !== 'typing' || reveals >= maxReveals) return;
    const n = reveals + 1;
    setReveals(n);
    // Put the revealed letters at the start of the input, keeping anything typed after them.
    const upto = letterSlots[n - 1]!.i + 1;
    const prefix = chars.slice(0, upto).join('');
    setInput((v) => (norm(v).startsWith(norm(prefix)) ? v : prefix + graphemes(v, lang).slice(upto).join('')));
    inputRef.current?.focus();
  };

  const submit = () => {
    if (status !== 'typing' || !input.trim()) return;
    const ok = norm(input) === norm(answer);
    if (attempt === 0) setFirsts((f) => [...f, { id: item.id, correct: ok && reveals === 0 }]);
    if (ok) combo.hit();
    else combo.miss();
    if (ok) {
      const points = Math.max(0, (attempt === 0 ? FIRST_TRY : SECOND_TRY) - reveals * LETTER_COST);
      setEarned(points);
      setScore((s) => s + points);
      setStatus('correct');
      return;
    }
    setLastTry(input);
    if (attempt === 0) {
      setAttempt(1);
      inputRef.current?.select();
    } else {
      setEarned(0);
      setStatus('revealed');
      void playItemAudio(item, round.speech_locale);
    }
  };

  const next = () => {
    if (status === 'typing') return;
    if (index + 1 < items.length) {
      setIndex(index + 1);
      setInput('');
      setAttempt(0);
      setReveals(0);
      setLastTry('');
      setEarned(0);
      setStatus('typing');
      return;
    }
    stopGameAudio();
    setFinished(true);
    finish({
      score,
      time_seconds: elapsed,
      accuracy,
      outcome: accuracy >= WIN_ACCURACY ? 'won' : 'lost',
      source,
      items: firsts,
      correct: correctFirst,
      total: firsts.length,
    });
  };

  const hint = item.emoji || item.translation || item.meaning;
  const compact = chars.length > 8;
  const typed = graphemes(input, lang);
  const tried = graphemes(lastTry, lang);

  const linkCls =
    'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

  return (
    <GameScaffold
      game={game}
      topicEmoji={round.source.emoji}
      topicTitle={sourceText.title(round.source, 'words')}
      elapsed={elapsed}
      score={score}
      streak={combo.streak}
      onClose={onBack}
      progress={{ value: index + (status === 'typing' ? 0 : 1), max: items.length, label: t('shared.words') }}
      tip={<span>{t.rich('spell.tip', { ...tipTags, cost: LETTER_COST })}</span>}
      footer={
        status === 'typing' ? (
          <ContinueButton type="submit" form="spell-form" disabled={!input.trim()}>
            {t('shared.check')}
          </ContinueButton>
        ) : (
          <ContinueButton ref={nextRef} outcome={status === 'correct'} onClick={next}>
            {index + 1 < items.length ? t('shared.next') : t('shared.finish')} <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
          </ContinueButton>
        )
      }
      completion={
        finished && end ? (
          <GameCompletion
            end={end}
            title={accuracy >= WIN_ACCURACY ? t('spell.won') : t('spell.lost')}
            subtitle={t('spell.summary', { correct: correctFirst, total: items.length })}
            language={lang}
            onPlayAgain={onPlayAgain}
            onBack={onBack}
            missed={items
              .filter((it) => firsts.some((f) => f.id === it.id && !f.correct))
              .map((it) => ({ id: it.id, text: it.text, hint: [it.emoji, it.translation].filter(Boolean).join(' ') || it.meaning }))}
          />
        ) : null
      }
    >
      <p className="mb-4 text-center text-sm text-muted-foreground">{t('spell.instructions')}</p>

      <div className="rounded-3xl border bg-card p-5 shadow-soft sm:p-8">
        {/* Audio */}
        <div className="mb-6 flex flex-col items-center">
          <button
            type="button"
            onClick={() => play(false)}
            className="grid h-20 w-20 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label={t('shared.playWord')}
          >
            <Volume2 className="h-9 w-9" aria-hidden />
          </button>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => play(false)} className={linkCls}>
              <Volume2 className="h-4 w-4" aria-hidden /> {t('shared.replay')}
            </button>
            <button type="button" onClick={() => play(true)} className={linkCls}>
              <Snail className="h-4 w-4" aria-hidden /> {t('shared.slow')}
            </button>
          </div>
        </div>

        {/* Letter guide */}
        <div {...content} className="mb-5 flex flex-wrap justify-center gap-1 sm:gap-1.5" aria-label={t('spell.letters', { count: letterSlots.length })}>
          {chars.map((ch, i) => {
            if (!isLetter(ch)) {
              return (
                <span key={i} className={cn('flex items-end justify-center text-xl font-bold text-muted-foreground', compact ? 'w-3' : 'w-5')}>
                  {ch === ' ' ? '' : ch}
                </span>
              );
            }
            const revealedSlot = letterSlots.findIndex((sl) => sl.i === i) < reveals;
            let cls = 'border-border bg-muted/50 text-foreground';
            let shownCh = typed[i] ?? '';
            if (status === 'correct') {
              cls = 'border-success/40 bg-success/10 text-success';
              shownCh = ch;
            } else if (status === 'revealed') {
              const right = lowerIn(tried[i] ?? '', lang) === lowerIn(ch, lang);
              cls = right ? 'border-success/40 bg-success/10 text-success' : 'border-warning/60 bg-warning/10 text-warning-ink';
              shownCh = ch;
            } else if (revealedSlot) {
              cls = 'border-warning/50 bg-warning/10 text-warning-ink';
              shownCh = ch;
            } else if (shownCh) {
              cls = 'border-primary/40 bg-card text-foreground';
            }
            return (
              <span
                key={i}
                className={cn(
                  'flex items-center justify-center rounded-lg border-2 font-bold transition-colors',
                  compact ? 'h-9 w-7 text-lg' : 'h-12 w-10 text-2xl',
                  status === 'correct' && 'animate-pop',
                  cls
                )}
              >
                {shownCh}
              </span>
            );
          })}
        </div>

        {status === 'typing' ? (
          <form
            id="spell-form"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="space-y-3"
          >
            <input
              key={index}
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoFocus
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={answer.length + 4}
              {...content}
              aria-label={t('spell.typeWord')}
              placeholder={t('spell.placeholder')}
              className={cn(
                'h-14 w-full rounded-xl border-2 bg-background px-4 text-center text-xl font-semibold tracking-wide text-foreground outline-none transition-colors placeholder:text-muted-foreground/70',
                attempt > 0 ? 'animate-nudge border-warning/60 focus:border-warning' : 'border-input focus:border-primary'
              )}
            />

            {attempt > 0 && (
              <div className="rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning-ink" aria-live="polite">
                <p className="mb-0.5 font-semibold">{t('spell.oneMoreTry')}</p>
                {hint && (
                  <p className="flex flex-wrap items-center gap-2">
                    <span>{t('spell.hint')}</span>
                    {item.emoji && <span className="text-2xl leading-none">{item.emoji}</span>}
                    {item.translation ? (
                      <span dir="auto" className="font-semibold">
                        {item.translation}
                      </span>
                    ) : !item.emoji && item.meaning ? (
                      <span {...content}>{item.meaning}</span>
                    ) : null}
                  </p>
                )}
              </div>
            )}

            <div className="flex justify-center">
              <Button
                type="button"
                variant="outline"
                onClick={revealLetter}
                disabled={reveals >= maxReveals}
                className="gap-1.5"
                title={t('spell.revealTitle', { cost: LETTER_COST })}
              >
                <Lightbulb className="h-4 w-4 text-warning-ink" aria-hidden />
                <span className="hidden sm:inline">{t('spell.reveal')}</span>
                <span className="sm:hidden">{t('spell.revealShort')}</span>
                <span dir="ltr" className="text-xs text-muted-foreground">
                  −{LETTER_COST}
                </span>
              </Button>
            </div>
          </form>
        ) : (
          <div className="pt-1 text-center" aria-live="polite">
            <p className={cn('mb-1 flex items-center justify-center gap-2 font-bold', status === 'correct' ? 'text-success' : 'text-warning-ink')}>
              {status === 'correct' && <Check className="h-5 w-5" aria-hidden />}
              {status === 'correct' ? (earned > 0 ? t('shared.correctPoints', { points: earned }) : t('shared.correct')) : t('spell.theWordWas')}
            </p>
            {status === 'revealed' && (
              <p {...content} className="mb-1 text-2xl font-extrabold text-foreground">
                {answer}
              </p>
            )}
            {(item.translation || item.emoji) && (
              <p className="flex items-center justify-center gap-2 text-muted-foreground">
                {item.emoji && <span className="text-xl">{item.emoji}</span>}
                {item.translation && <span dir="auto">{item.translation}</span>}
              </p>
            )}
          </div>
        )}
      </div>
    </GameScaffold>
  );
};
