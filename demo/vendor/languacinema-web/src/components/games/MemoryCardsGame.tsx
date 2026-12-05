'use client';

import React, { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useNavigate } from '@/lib/router';
import { Layers } from 'lucide-react';
import { useFeedback } from '@/contexts/ExperienceContext';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { GameScaffold, GameCompletion, RoundGate, tipTags, type MissedWord } from './GameChrome';
import { useCombo, useGameTimer, useRoundRecorder, useSourceText, timeBonus } from './session';
import { accuracyOf, roundLanguage, shuffle, useGameRound, type GameDef, type WordItem, type WordRound } from '@/lib/games';

const SCORE_PER_PAIR = 100;
const KNOWN_MISS_PENALTY = 25;

interface Card {
  cid: string;
  itemId: string;
  kind: 'word' | 'partner';
  text: string;
  look: 'word' | 'translation' | 'emoji' | 'meaning';
}

const partnerOf = (it: WordItem): Pick<Card, 'text' | 'look'> =>
  it.translation ? { text: it.translation, look: 'translation' } : it.emoji ? { text: it.emoji, look: 'emoji' } : { text: it.meaning || it.text, look: 'meaning' };

const buildCards = (items: WordItem[]): Card[] =>
  shuffle(
    items.flatMap((it) => [
      { cid: `${it.id}|w`, itemId: it.id, kind: 'word' as const, text: it.text, look: 'word' as const },
      { cid: `${it.id}|p`, itemId: it.id, kind: 'partner' as const, ...partnerOf(it) },
    ])
  );

export const MemoryCardsGame: React.FC<{ game: GameDef; source: string; mode?: string }> = ({ game, source }) => {
  const { round, error, loading, reload } = useGameRound<WordRound>(game.slug, { source });
  return (
    <RoundGate game={game} loading={loading} error={error} round={round} count={(r) => r.items.length} reload={reload}>
      {(r) => <Board key={r.items.map((i) => i.id).join('|')} game={game} round={r} onPlayAgain={reload} />}
    </RoundGate>
  );
};

const FLIP_BACK_MS = 900;

const Board: React.FC<{ game: GameDef; round: WordRound; onPlayAgain: () => void }> = ({ game, round, onPlayAgain }) => {
  const navigate = useNavigate();
  const t = useTranslations('games');
  const feedback = useFeedback();
  const sourceText = useSourceText();
  const combo = useCombo();
  const items = round.items;
  const lang = roundLanguage(round);
  const [cards] = useState(() => buildCards(items));
  const [flipped, setFlipped] = useState<string[]>([]); // face-up, not yet matched
  const [matched, setMatched] = useState<Set<string>>(new Set()); // cids
  const [nudged, setNudged] = useState<string[]>([]); // a pair that didn't match
  const [popped, setPopped] = useState<string[]>([]); // the pair just found
  const [lock, setLock] = useState(false);
  const [moves, setMoves] = useState(0);
  const [knownMisses, setKnownMisses] = useState(0);
  const [missed, setMissed] = useState<MissedWord[] | null>(null);
  const finished = !!missed;
  const [elapsed] = useGameTimer(finished);
  const recorder = useRoundRecorder(game);
  const seen = useRef(new Set<string>());
  const gridRef = useRef<HTMLDivElement | null>(null);

  const byCid = (cid: string) => cards.find((c) => c.cid === cid)!;
  const byItem = (id: string) => items.find((i) => i.id === id)!;
  const totalPairs = items.length;
  const pairsDone = matched.size / 2;

  // A word card pairs with its own partner — or any partner card with the same face.
  const isPair = (a: Card, b: Card) => {
    if (a.kind === b.kind) return false;
    const [w, p] = a.kind === 'word' ? [a, b] : [b, a];
    return w.itemId === p.itemId || partnerOf(byItem(w.itemId)).text === p.text;
  };

  const finish = (misses: number) => {
    const outcomes = recorder.peek();
    const correct = outcomes.filter((o) => o.correct).length;
    const accuracy = accuracyOf(correct, totalPairs);
    const score = Math.max(0, totalPairs * SCORE_PER_PAIR - misses * KNOWN_MISS_PENALTY) + timeBonus(elapsed, 90, 4);
    const missedIds = recorder.save({
      score,
      time_seconds: elapsed,
      accuracy,
      outcome: 'won',
      source: round.source.id,
      details: { moves: moves + 1 },
      correct,
      total: totalPairs,
    });
    setMissed(
      missedIds.map((id) => {
        const it = byItem(id);
        return { id, text: it.text, hint: it.translation || it.meaning || it.emoji };
      })
    );
  };

  const flip = (c: Card) => {
    if (lock || finished || matched.has(c.cid) || flipped.includes(c.cid)) return;
    feedback.flip();
    if (flipped.length === 0) {
      setFlipped([c.cid]);
      seen.current.add(c.cid);
      return;
    }
    const first = byCid(flipped[0]);
    setFlipped([first.cid, c.cid]);
    setMoves((m) => m + 1);
    if (isPair(first, c)) {
      const word = first.kind === 'word' ? first : c;
      recorder.record(word.itemId, true);
      seen.current.add(c.cid);
      const next = new Set(matched).add(first.cid).add(c.cid);
      setLock(true);
      // Let the second card finish turning before the pair lights up.
      window.setTimeout(() => {
        combo.hit();
        setPopped([first.cid, c.cid]);
        setMatched(next);
        setFlipped([]);
        setLock(false);
        if (next.size === cards.length) finish(knownMisses);
      }, 450);
      return;
    }
    // A miss only counts against the first card's word, and only when its partner had already been
    // seen — the learner could have known where it was. Before that, flipping is just exploring.
    const partnerCid = `${first.itemId}|${first.kind === 'word' ? 'p' : 'w'}`;
    const known = seen.current.has(partnerCid);
    if (known) {
      recorder.record(first.itemId, false);
      setKnownMisses((k) => k + 1);
    }
    seen.current.add(c.cid);
    setLock(true);
    window.setTimeout(() => {
      setNudged([first.cid, c.cid]);
      if (known) combo.miss();
    }, 450);
    window.setTimeout(() => {
      setFlipped([]);
      setNudged([]);
      setLock(false);
    }, FLIP_BACK_MS + 250);
  };

  // Arrow keys move around the grid (columns follow the reading direction); Enter or Space flips.
  const onGridKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const grid = gridRef.current;
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-card]');
    if (!grid || !el) return;
    const cols = Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length);
    const rtl = getComputedStyle(grid).direction === 'rtl';
    const i = Number(el.dataset.card);
    let next = i;
    if (e.key === 'ArrowRight') next = i + (rtl ? -1 : 1);
    else if (e.key === 'ArrowLeft') next = i + (rtl ? 1 : -1);
    else if (e.key === 'ArrowDown') next = i + cols;
    else if (e.key === 'ArrowUp') next = i - cols;
    else return;
    e.preventDefault();
    if (next < 0 || next >= cards.length) return;
    grid.querySelector<HTMLElement>(`[data-card="${next}"]`)?.focus();
  };

  const back = () => navigate(`/games/${game.slug}`);

  return (
    <GameScaffold
      game={game}
      topicEmoji={round.source.emoji}
      topicTitle={sourceText.title(round.source, 'words')}
      elapsed={elapsed}
      score={Math.max(0, pairsDone * SCORE_PER_PAIR - knownMisses * KNOWN_MISS_PENALTY)}
      streak={combo.streak}
      onClose={back}
      progress={{ value: pairsDone, max: totalPairs, label: t('memory.pairs') }}
      tip={<span>{t.rich('memory.tip', tipTags)}</span>}
      completion={recorder.end && missed ? <GameCompletion end={recorder.end} missed={missed} language={lang} onPlayAgain={onPlayAgain} onBack={back} /> : null}
    >
      <p className="mb-6 text-center text-sm text-muted-foreground">
        {t('memory.instructions')} <span className="tabular-nums text-muted-foreground/80">{t('memory.flips', { count: moves })}</span>
      </p>

      <div ref={gridRef} onKeyDown={onGridKey} className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {cards.map((c, i) => {
          const done = matched.has(c.cid);
          const up = done || flipped.includes(c.cid);
          const miss = nudged.includes(c.cid);
          return (
            <button
              key={c.cid}
              type="button"
              data-card={i}
              onClick={() => flip(c)}
              aria-disabled={up || undefined}
              aria-label={up ? c.text : t('memory.hiddenCard')}
              className={cn(
                'perspective aspect-[3/4] rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:aspect-square',
                miss && 'animate-nudge',
                popped.includes(c.cid) && 'animate-pop'
              )}
            >
              <span className={cn('preserve-3d relative block h-full w-full transition-transform duration-500 ease-out', up && 'rotate-y-180')}>
                {/* Back of the card */}
                <span
                  aria-hidden
                  className="backface-hidden absolute inset-0 grid place-items-center rounded-xl border-2 border-primary/30 bg-primary text-primary-foreground shadow-soft transition-colors hover:bg-primary/90"
                >
                  <Layers className="h-6 w-6 opacity-80" />
                </span>
                {/* Face */}
                <span
                  aria-hidden
                  className={cn(
                    'backface-hidden rotate-y-180 absolute inset-0 grid place-items-center rounded-xl border-2 p-2 text-center',
                    done
                      ? 'border-success/40 bg-success/10 text-success'
                      : miss
                        ? 'border-warning/60 bg-warning/10 text-warning-ink'
                        : 'border-primary/40 bg-card text-foreground'
                  )}
                >
                  {c.look === 'emoji' ? (
                    <span className="text-4xl leading-none sm:text-5xl">{c.text}</span>
                  ) : (
                    <span
                      {...(c.look === 'translation' ? { dir: 'auto' as const } : contentProps(lang))}
                      className={cn(
                        'min-w-0 break-words leading-snug',
                        c.look === 'word' ? 'text-base font-bold sm:text-lg' : c.look === 'meaning' ? 'text-xs' : 'text-base font-semibold'
                      )}
                    >
                      {c.text}
                    </span>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </GameScaffold>
  );
};
