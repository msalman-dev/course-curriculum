'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useNavigate } from '@/lib/router';
import { Check, Volume2 } from 'lucide-react';
import { useFeedback } from '@/contexts/ExperienceContext';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { GameScaffold, GameCompletion, RoundGate, tipTags, type MissedWord } from './GameChrome';
import { useCombo, useGameTimer, useRoundRecorder, useSourceText, timeBonus } from './session';
import { wordMatchMode } from './visuals';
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

const SCORE_PER_MATCH = 100;
const WRONG_PENALTY = 20;
// Categorical colours for the line joining each matched pair.
const PALETTE = ['#22c55e', '#3b82f6', '#f97316', '#a855f7', '#ec4899', '#06b6d4', '#eab308', '#14b8a6'];

type Mode = 'word-translation' | 'image-word' | 'word-meaning' | 'audio-word';
type Side = 'left' | 'right';
interface Selection {
  id: string;
  side: Side;
}
interface Link {
  left: string;
  right: string;
}
interface Line {
  key: string;
  d: string;
  color: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const leftFace = (it: WordItem, mode: Mode) => (mode === 'image-word' ? it.emoji || it.text : it.text);
const rightFace = (it: WordItem, mode: Mode) =>
  mode === 'word-translation' ? it.translation || it.text : mode === 'word-meaning' ? it.meaning || it.text : it.text;

export const WordMatchGame: React.FC<{ game: GameDef; source: string; mode?: string }> = ({ game, source, mode }) => {
  const t = useTranslations('games');
  const m = (wordMatchMode(mode)?.id ?? 'word-translation') as Mode;
  const { round, error, loading, reload } = useGameRound<WordRound>(game.slug, { source, mode: m });
  return (
    <RoundGate
      game={game}
      loading={loading}
      error={error}
      round={round}
      count={(r) => r.items.length}
      reload={reload}
      emptyMessage={t('wordMatch.empty')}
    >
      {(r) => <Board key={r.items.map((i) => i.id).join('|')} game={game} round={r} mode={m} onPlayAgain={reload} />}
    </RoundGate>
  );
};

const Board: React.FC<{ game: GameDef; round: WordRound; mode: Mode; onPlayAgain: () => void }> = ({ game, round, mode, onPlayAgain }) => {
  const navigate = useNavigate();
  const t = useTranslations('games');
  const feedback = useFeedback();
  const sourceText = useSourceText();
  const combo = useCombo();
  const items = round.items;
  const lang = roundLanguage(round);
  const content = contentProps(lang);
  const isImage = mode === 'image-word';
  const isAudio = mode === 'audio-word';

  const [left] = useState(() => shuffle(items));
  const [right] = useState(() => shuffle(items));
  const [selected, setSelected] = useState<Selection | null>(null);
  const [links, setLinks] = useState<Link[]>([]);
  const [wrong, setWrong] = useState<Selection[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [justMatched, setJustMatched] = useState<string[]>([]);
  const [missed, setMissed] = useState<MissedWord[] | null>(null);
  const finished = !!missed;
  const [elapsed] = useGameTimer(finished);
  const recorder = useRoundRecorder(game, mode);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const areaRef = useRef<HTMLDivElement | null>(null);
  const leftAnchors = useRef<Record<string, HTMLSpanElement | null>>({});
  const rightAnchors = useRef<Record<string, HTMLSpanElement | null>>({});
  const [lines, setLines] = useState<Line[]>([]);

  useEffect(() => {
    if (isAudio) preloadItemAudio(items);
    return () => stopGameAudio();
  }, [isAudio, items]);

  const leftDone = (id: string) => links.some((l) => l.left === id);
  const rightDone = (id: string) => links.some((l) => l.right === id);
  const linkIndex = (id: string, side: Side) => links.findIndex((l) => (side === 'left' ? l.left : l.right) === id);
  const byId = (id: string) => items.find((i) => i.id === id)!;

  // Matched pairs are joined by a coloured curve between their dots.
  const recompute = useCallback(() => {
    const area = areaRef.current;
    if (!area) return;
    const ar = area.getBoundingClientRect();
    const next: Line[] = [];
    links.forEach((l, i) => {
      const ae = leftAnchors.current[l.left];
      const be = rightAnchors.current[l.right];
      if (!ae || !be) return;
      const a = ae.getBoundingClientRect();
      const b = be.getBoundingClientRect();
      const x1 = a.left + a.width / 2 - ar.left;
      const y1 = a.top + a.height / 2 - ar.top;
      const x2 = b.left + b.width / 2 - ar.left;
      const y2 = b.top + b.height / 2 - ar.top;
      // In RTL the first column sits on the right, so the curve leaves towards the left.
      const dx = Math.max(16, Math.abs(x2 - x1) * 0.45) * (x2 >= x1 ? 1 : -1);
      next.push({ key: `${l.left}-${l.right}`, color: PALETTE[i % PALETTE.length], d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`, x1, y1, x2, y2 });
    });
    setLines(next);
  }, [links]);

  useEffect(() => {
    const frame = requestAnimationFrame(recompute);
    window.addEventListener('resize', recompute);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', recompute);
    };
  }, [recompute]);

  const runningScore = Math.max(0, correctCount * SCORE_PER_MATCH - wrongCount * WRONG_PENALTY);

  // Two cards match when they are the same word — or show the same face (two words can share a
  // picture or a translation), so a fair pick is never marked wrong.
  const matches = (l: WordItem, r: WordItem) => l.id === r.id || leftFace(l, mode) === leftFace(r, mode) || rightFace(l, mode) === rightFace(r, mode);

  const finish = (correct: number, wrongs: number) => {
    const accuracy = accuracyOf(correct, correct + wrongs);
    const score = Math.max(0, correct * SCORE_PER_MATCH - wrongs * WRONG_PENALTY) + timeBonus(elapsed, 60, 5);
    const missedIds = recorder.save({ score, time_seconds: elapsed, accuracy, outcome: 'won', source: round.source.id, correct, total: correct + wrongs });
    setMissed(
      missedIds.map((id) => {
        const it = byId(id);
        return { id, text: it.text, hint: it.translation || it.meaning || it.emoji };
      })
    );
  };

  const handlePick = (id: string, side: Side) => {
    if (finished || (side === 'left' ? leftDone(id) : rightDone(id))) return;
    if (side === 'left' && isAudio) void playItemAudio(byId(id), round.speech_locale);
    if (!selected || selected.side === side) {
      setSelected({ id, side });
      if (!(side === 'left' && isAudio)) feedback.select();
      return;
    }
    const leftId = side === 'left' ? id : selected.id;
    const rightId = side === 'right' ? id : selected.id;
    setSelected(null);
    if (matches(byId(leftId), byId(rightId))) {
      recorder.record(leftId, true);
      const next = [...links, { left: leftId, right: rightId }];
      setLinks(next);
      setCorrectCount(correctCount + 1);
      setJustMatched([leftId, rightId]);
      combo.hit();
      if (next.length === items.length) finish(correctCount + 1, wrongCount);
    } else {
      recorder.record(leftId, false);
      combo.miss();
      setWrongCount((w) => w + 1);
      setWrong([
        { id: leftId, side: 'left' },
        { id: rightId, side: 'right' },
      ]);
      window.setTimeout(() => setWrong([]), 600);
    }
  };

  // Arrow keys move between cards (up / down in a column, left / right across); Enter or Space picks.
  const onGridKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-cell]');
    if (!el) return;
    let col = Number(el.dataset.col);
    let row = Number(el.dataset.row);
    const rtl = getComputedStyle(el).direction === 'rtl';
    if (e.key === 'ArrowDown') row += 1;
    else if (e.key === 'ArrowUp') row -= 1;
    else if (e.key === 'ArrowRight') col = rtl ? 0 : 1;
    else if (e.key === 'ArrowLeft') col = rtl ? 1 : 0;
    else return;
    e.preventDefault();
    row = (row + items.length) % items.length;
    gridRef.current?.querySelector<HTMLElement>(`[data-col="${col}"][data-row="${row}"]`)?.focus();
  };

  const isSelected = (id: string, side: Side) => !!selected && selected.id === id && selected.side === side;
  const isWrong = (id: string, side: Side) => wrong.some((w) => w.id === id && w.side === side);
  const lineColor = (id: string, side: Side) => {
    const i = linkIndex(id, side);
    return i >= 0 ? PALETTE[i % PALETTE.length] : undefined;
  };
  const dotCls = (id: string, side: Side) => (linkIndex(id, side) >= 0 ? '' : isSelected(id, side) ? 'bg-primary' : 'bg-border');
  const itemClasses = (id: string, side: Side) => {
    if (linkIndex(id, side) >= 0)
      return cn('cursor-default border-success/40 bg-success/10 text-success', justMatched.includes(id) && 'animate-pop');
    if (isWrong(id, side)) return 'animate-nudge border-warning/60 bg-warning/10 text-warning-ink';
    if (isSelected(id, side)) return 'border-primary bg-primary/10 text-foreground ring-2 ring-primary/25';
    return 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent';
  };

  const tip = <span>{t.rich(isAudio ? 'wordMatch.tipAudio' : isImage ? 'wordMatch.tipImage' : 'wordMatch.tipWords', tipTags)}</span>;

  const back = () => navigate(`/games/${game.slug}`);

  return (
    <GameScaffold
      game={game}
      topicEmoji={round.source.emoji}
      topicTitle={`${sourceText.title(round.source, 'words')} · ${t(`modes.${mode}.short`)}`}
      elapsed={elapsed}
      score={runningScore}
      streak={combo.streak}
      onClose={back}
      progress={{ value: links.length, max: items.length, label: t('wordMatch.matched') }}
      tip={tip}
      completion={
        recorder.end && missed ? <GameCompletion end={recorder.end} missed={missed} language={lang} onPlayAgain={onPlayAgain} onBack={back} /> : null
      }
    >
      <p className="mb-6 text-center text-sm text-muted-foreground">{t(`modes.${mode}.description`)}</p>

      <div ref={areaRef} className="relative">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: 'visible' }} aria-hidden="true">
          {lines.map((l) => (
            <g key={l.key}>
              <path d={l.d} stroke={l.color} strokeWidth={3} fill="none" strokeLinecap="round" />
              <circle cx={l.x1} cy={l.y1} r={4} fill={l.color} />
              <circle cx={l.x2} cy={l.y2} r={4} fill={l.color} />
            </g>
          ))}
        </svg>

        <div ref={gridRef} onKeyDown={onGridKey} className="grid grid-cols-2 gap-x-6 sm:gap-x-16">
          {/* Left: word / picture / sound */}
          <div className="space-y-3">
            {left.map((it, row) => {
              const done = leftDone(it.id);
              return (
                <button
                  key={it.id}
                  type="button"
                  data-cell
                  data-col={0}
                  data-row={row}
                  onClick={() => handlePick(it.id, 'left')}
                  aria-disabled={done || undefined}
                  aria-pressed={isSelected(it.id, 'left')}
                  aria-label={isAudio && !done ? t('wordMatch.playSound') : isImage ? t('wordMatch.picture', { emoji: it.emoji ?? '' }) : undefined}
                  className={cn(
                    'relative flex min-h-[60px] w-full items-center rounded-xl border-2 py-3 pe-7 ps-3 font-semibold transition-[background-color,border-color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:ps-4',
                    isImage || isAudio ? 'justify-center' : 'break-words text-start',
                    itemClasses(it.id, 'left')
                  )}
                >
                  {isImage ? (
                    <span className="text-4xl leading-none">{it.emoji}</span>
                  ) : isAudio ? (
                    <span className="flex items-center gap-2 text-sm">
                      <Volume2 className="h-6 w-6 text-primary" aria-hidden /> {done ? <span {...content}>{it.text}</span> : t('wordMatch.play')}
                    </span>
                  ) : (
                    <span {...content} className="min-w-0">
                      {it.text}
                    </span>
                  )}
                  <span
                    ref={(el) => {
                      leftAnchors.current[it.id] = el;
                    }}
                    aria-hidden
                    className={cn('absolute end-2.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full ring-2 ring-card', dotCls(it.id, 'left'))}
                    style={{ background: lineColor(it.id, 'left') }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: translation / word / meaning */}
          <div className="space-y-3">
            {right.map((it, row) => {
              const done = rightDone(it.id);
              // Translations are in the learner's language; words and meanings in the target language.
              const faceProps = mode === 'word-translation' && it.translation ? { dir: 'auto' as const } : content;
              return (
                <button
                  key={it.id}
                  type="button"
                  data-cell
                  data-col={1}
                  data-row={row}
                  onClick={() => handlePick(it.id, 'right')}
                  aria-disabled={done || undefined}
                  aria-pressed={isSelected(it.id, 'right')}
                  className={cn(
                    'relative flex min-h-[60px] w-full items-center rounded-xl border-2 py-3 pe-3 ps-7 text-start text-sm transition-[background-color,border-color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:pe-8',
                    mode !== 'word-meaning' && 'font-semibold',
                    itemClasses(it.id, 'right')
                  )}
                >
                  <span
                    ref={(el) => {
                      rightAnchors.current[it.id] = el;
                    }}
                    aria-hidden
                    className={cn('absolute start-2.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full ring-2 ring-card', dotCls(it.id, 'right'))}
                    style={{ background: lineColor(it.id, 'right') }}
                  />
                  <span {...faceProps} className={cn('min-w-0 break-words', mode === 'word-translation' && 'w-full text-base')}>
                    {rightFace(it, mode)}
                  </span>
                  {done && <Check className="absolute end-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-success sm:block" aria-hidden />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </GameScaffold>
  );
};
