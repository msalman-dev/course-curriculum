'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useNavigate } from '@/lib/router';
import { Eraser, Check, Lightbulb, Delete, Eye, Keyboard } from 'lucide-react';
import { useFeedback } from '@/contexts/ExperienceContext';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { GameScaffold, GameCompletion, RoundGate, tipTags, type MissedWord } from './GameChrome';
import { useCombo, useGameTimer, useRoundRecorder, useSourceText, timeBonus } from './session';
import {
  accuracyOf,
  graphemes,
  lowerIn,
  roundLanguage,
  shuffle,
  stopGameAudio,
  useGameRound,
  type GameDef,
  type WordItem,
  type WordRound,
} from '@/lib/games';

const FIRST_TRY_POINTS = 150;
const LATER_POINTS = 75;

interface Letter {
  tid: string;
  ch: string;
}
type Status = 'idle' | 'wrong' | 'solved' | 'revealed';

/**
 * The word's letters as tiles: whole graphemes (a letter with its accent or vowel sign is one
 * tile) in their own case, since case is part of the spelling (German nouns, names).
 */
const lettersOf = (word: string, lang?: string): Letter[] => graphemes(word, lang).map((ch, i) => ({ tid: `l${i}`, ch }));

const spelled = (letters: Letter[]) => letters.map((l) => l.ch).join('');

/** Shuffle the letters, avoiding the word itself when the letters allow it. */
const scramble = (word: string, lang?: string): Letter[] => {
  const letters = lettersOf(word, lang);
  const target = spelled(letters);
  let out = shuffle(letters);
  for (let i = 0; i < 10 && new Set(letters.map((l) => l.ch)).size > 1 && spelled(out) === target; i++) out = shuffle(letters);
  return out;
};

export const WordScrambleGame: React.FC<{ game: GameDef; source: string; mode?: string }> = ({ game, source }) => {
  const { round, error, loading, reload } = useGameRound<WordRound>(game.slug, { source });
  return (
    <RoundGate game={game} loading={loading} error={error} round={round} count={(r) => r.items.length} reload={reload}>
      {(r) => <Board key={r.items.map((i) => i.id).join('|')} game={game} round={r} onPlayAgain={reload} />}
    </RoundGate>
  );
};

const Hint: React.FC<{ item: WordItem; lang?: string }> = ({ item, lang }) => {
  if (item.translation)
    return (
      <p dir="auto" className="text-2xl sm:text-3xl font-bold text-foreground text-center">
        {item.translation}
      </p>
    );
  if (item.emoji) return <p className="text-6xl text-center leading-none">{item.emoji}</p>;
  return (
    <p {...contentProps(lang)} className="text-center text-lg text-foreground/80">
      {item.meaning}
    </p>
  );
};

const Board: React.FC<{ game: GameDef; round: WordRound; onPlayAgain: () => void }> = ({ game, round, onPlayAgain }) => {
  const navigate = useNavigate();
  const t = useTranslations('games');
  const feedback = useFeedback();
  const sourceText = useSourceText();
  const combo = useCombo();
  const words = round.items;
  const lang = roundLanguage(round);
  const content = contentProps(lang);
  const [index, setIndex] = useState(0);
  const [bank, setBank] = useState<Letter[]>(() => scramble(words[0].text, lang));
  const [answer, setAnswer] = useState<Letter[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [attempts, setAttempts] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<MissedWord[] | null>(null);
  const finished = !!missed;
  const [elapsed] = useGameTimer(finished);
  const recorder = useRoundRecorder(game);
  const latest = useRef<(e: KeyboardEvent) => void>(() => {});

  const w = words[index];
  const busy = status === 'solved' || status === 'revealed' || finished;

  const finish = (correct: number, total: number) => {
    const accuracy = accuracyOf(correct, words.length);
    const final = total + timeBonus(elapsed, words.length * 20, 3);
    const missedIds = recorder.save({ score: final, time_seconds: elapsed, accuracy, outcome: 'won', source: round.source.id, correct, total: words.length });
    setMissed(
      missedIds.map((id) => {
        const it = words.find((x) => x.id === id)!;
        return { id, text: it.text, hint: it.translation || it.emoji || it.meaning };
      })
    );
  };

  const advance = (correct: number, total: number, delay: number) => {
    window.setTimeout(() => {
      if (index + 1 < words.length) {
        setIndex(index + 1);
        setBank(scramble(words[index + 1].text, lang));
        setAnswer([]);
        setStatus('idle');
        setAttempts(0);
      } else finish(correct, total);
    }, delay);
  };

  const check = (built: Letter[]) => {
    if (spelled(built) === spelled(lettersOf(w.text, lang))) {
      const firstTry = attempts === 0;
      combo.hit();
      recorder.record(w.id, firstTry);
      const nextCorrect = correctCount + (firstTry ? 1 : 0);
      const nextScore = score + (firstTry ? FIRST_TRY_POINTS : LATER_POINTS);
      setStatus('solved');
      setCorrectCount(nextCorrect);
      setScore(nextScore);
      advance(nextCorrect, nextScore, 900);
    } else {
      recorder.record(w.id, false);
      combo.miss();
      setAttempts((a) => a + 1);
      setStatus('wrong');
      window.setTimeout(() => setStatus((s) => (s === 'wrong' ? 'idle' : s)), 900);
    }
  };

  const add = (l: Letter) => {
    if (busy) return;
    feedback.tap();
    const nextAnswer = [...answer, l];
    const nextBank = bank.filter((x) => x.tid !== l.tid);
    setAnswer(nextAnswer);
    setBank(nextBank);
    if (nextBank.length === 0) check(nextAnswer);
  };
  const remove = (l: Letter) => {
    if (busy) return;
    setStatus('idle');
    setBank([...bank, l]);
    setAnswer(answer.filter((x) => x.tid !== l.tid));
  };
  const clear = () => {
    if (busy) return;
    setStatus('idle');
    setBank([...bank, ...answer]);
    setAnswer([]);
  };
  const reveal = () => {
    if (busy) return;
    recorder.miss(w.id);
    combo.reset();
    feedback.reveal();
    setStatus('revealed');
    setAnswer(lettersOf(w.text, lang));
    setBank([]);
    advance(correctCount, score, 1600);
  };

  // Typing works too: letters place a matching tile, Backspace takes the last one back.
  useEffect(() => {
    latest.current = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Backspace') {
        const last = answer[answer.length - 1];
        if (last) {
          e.preventDefault();
          remove(last);
        }
        return;
      }
      if (e.key === 'Escape') return clear();
      if (graphemes(e.key, lang).length !== 1 || e.key.trim() === '') return;
      // The exact letter first; otherwise the same letter in the other case.
      const key = e.key.normalize('NFC');
      const tile = bank.find((l) => l.ch === key) ?? bank.find((l) => lowerIn(l.ch, lang) === lowerIn(key, lang));
      if (tile) add(tile);
    };
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => latest.current(e);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      stopGameAudio();
    };
  }, []);

  const back = () => navigate(`/games/${game.slug}`);
  const ansCls =
    status === 'solved'
      ? 'animate-pop border-success/40 bg-success/10'
      : status === 'revealed'
        ? 'border-warning/50 bg-warning/10'
        : status === 'wrong'
          ? 'animate-nudge border-warning/60 bg-warning/10'
          : 'border-border bg-card';
  const tileCls =
    'h-12 min-w-[2.5rem] rounded-xl border-2 px-2 text-lg font-bold transition-[background-color,border-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-w-[2.75rem]';
  const linkCls = 'flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium transition-colors disabled:opacity-40';

  return (
    <GameScaffold
      game={game}
      topicEmoji={round.source.emoji}
      topicTitle={sourceText.title(round.source, 'words')}
      elapsed={elapsed}
      score={score}
      streak={combo.streak}
      onClose={back}
      progress={{ value: index + (busy ? 1 : 0), max: words.length, label: t('shared.words') }}
      tip={
        <span className="inline-flex flex-wrap items-center gap-1.5">
          {t.rich('scramble.tip', { ...tipTags, icon: () => <Keyboard className="inline h-4 w-4 text-muted-foreground" aria-hidden /> })}
        </span>
      }
      completion={recorder.end && missed ? <GameCompletion end={recorder.end} missed={missed} language={lang} onPlayAgain={onPlayAgain} onBack={back} /> : null}
    >
      <div className="mb-5 rounded-2xl border bg-card p-5 shadow-soft sm:p-6">
        <p className="mb-3 flex items-center justify-center gap-1.5 text-center text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          <Lightbulb className="h-3.5 w-3.5 text-warning-ink" aria-hidden /> {t('scramble.spellFor')}
        </p>
        <Hint item={w} lang={lang} />
      </div>

      {/* Answer */}
      <div {...content} className={cn('flex min-h-[76px] flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-3 transition-colors', ansCls)}>
        {answer.length === 0 ? (
          <span dir="auto" className="text-sm text-muted-foreground">
            {t('scramble.placeholder')}
          </span>
        ) : (
          answer.map((l) => (
            <button
              key={l.tid}
              type="button"
              onClick={() => remove(l)}
              disabled={busy}
              className={cn(
                tileCls,
                status === 'solved'
                  ? 'border-success/40 bg-success/10 text-success'
                  : status === 'revealed' || status === 'wrong'
                    ? 'border-warning/50 bg-warning/10 text-warning-ink'
                    : 'border-primary/30 bg-primary/10 text-primary'
              )}
            >
              {l.ch}
            </button>
          ))
        )}
      </div>

      {/* Controls */}
      <div className="mb-5 mt-4 flex min-h-[36px] items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button type="button" onClick={clear} disabled={busy || answer.length === 0} className={cn(linkCls, 'text-muted-foreground hover:bg-muted hover:text-foreground')}>
            <Eraser className="h-4 w-4" aria-hidden /> {t('shared.clear')}
          </button>
          <button
            type="button"
            onClick={() => answer.length && remove(answer[answer.length - 1])}
            disabled={busy || answer.length === 0}
            className={cn(linkCls, 'text-muted-foreground hover:bg-muted hover:text-foreground')}
            aria-label={t('scramble.removeLast')}
            title={t('scramble.removeLast')}
          >
            <Delete className="h-4 w-4 rtl:-scale-x-100" aria-hidden /> {t('scramble.undo')}
          </button>
        </div>
        {status === 'solved' ? (
          <span className="flex items-center gap-1.5 text-sm font-semibold text-success">
            <Check className="h-4 w-4" aria-hidden /> {t('shared.correct')}
          </span>
        ) : status === 'revealed' ? (
          <span className="text-sm font-semibold text-warning-ink">
            {t.rich('scramble.revealed', {
              word: w.text,
              w: (chunks) => (
                <bdi {...content} className="font-bold">
                  {chunks}
                </bdi>
              ),
            })}
          </span>
        ) : status === 'wrong' ? (
          <span className="text-sm font-semibold text-warning-ink">{t('scramble.fixIt')}</span>
        ) : (
          <button type="button" onClick={reveal} className={cn(linkCls, 'text-primary hover:bg-primary/10')}>
            <Eye className="h-4 w-4" aria-hidden /> {t('scramble.showAnswer')}
          </button>
        )}
      </div>

      {/* Letter bank */}
      <div {...content} className="flex min-h-[80px] flex-wrap items-center justify-center gap-2 rounded-2xl border bg-muted/50 p-4">
        {bank.length === 0 ? (
          <span dir="auto" className="text-sm text-muted-foreground">
            {status === 'wrong' || status === 'idle' ? t('scramble.takeBack') : ' '}
          </span>
        ) : (
          bank.map((l) => (
            <button key={l.tid} type="button" onClick={() => add(l)} className={cn(tileCls, 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent')}>
              {l.ch}
            </button>
          ))
        )}
      </div>
    </GameScaffold>
  );
};
