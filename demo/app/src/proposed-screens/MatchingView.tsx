import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Volume2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLessonAudio } from '@/components/course-player/lessonAudioContext';
import { Feedback, RichText, ScreenTitle } from '@/components/course-player/ui';
import type { MatchingItem, MatchingScreen } from './types';

/** Deterministic shuffle from the screen id, so a reload shows the same order (reproducible resume). */
function seededOrder<T>(items: readonly T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rand = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

// One colour per pair, so the learner sees which items they joined (plus a number: never colour alone).
const PAIR_TONES = ['bg-primary/10 border-primary/50', 'bg-streak/10 border-streak/50', 'bg-success/10 border-success/40', 'bg-warning/10 border-warning/50', 'bg-muted border-foreground/30', 'bg-primary/5 border-primary/30'];

/**
 * Matching (proposed, ENG-04). Two columns; tap an item on each side to pair them (no dragging),
 * tap a paired item to undo. When every row is paired, Check grades the whole mapping as one
 * recognition answer. Right pairs lock in; wrong pairs come apart with the retry message and the
 * learner tries those again. First-try correct means the whole mapping was right on the first check.
 * Tapping an item with audio also plays it.
 */
export const MatchingView: React.FC<{ screen: MatchingScreen; onResolved: (firstTryCorrect: boolean) => void }> = ({ screen, onResolved }) => {
  const tp = useTranslations('lessonPreview');
  const { play } = useLessonAudio();
  const answer = useMemo(() => new Map(screen.pairs.map(([l, r]) => [l, r])), [screen.pairs]);
  const left = useMemo(() => seededOrder(screen.left, `${screen.id}:left`), [screen.left, screen.id]);
  // The right column never starts in the same order as its partners on the left.
  const right = useMemo(() => {
    let order = seededOrder(screen.right, `${screen.id}:right`);
    const aligned = (o: MatchingItem[]) => o.every((r, i) => answer.get(left[i]?.id ?? '') === r.id);
    if (order.length > 1 && aligned(order)) order = [...order.slice(1), order[0] as MatchingItem];
    return order;
  }, [screen.right, screen.id, left, answer]);

  const [links, setLinks] = useState<Map<string, string>>(new Map()); // left id → right id
  const [locked, setLocked] = useState<Set<string>>(new Set()); // left ids graded right
  const [selected, setSelected] = useState<{ side: 'left' | 'right'; id: string } | null>(null);
  const [checks, setChecks] = useState(0);
  const [result, setResult] = useState<'right' | 'retry' | null>(null);
  const resolved = useRef(false);
  const done = locked.size === screen.left.length;

  useEffect(() => {
    if (done && !resolved.current) {
      resolved.current = true;
      onResolved(checks === 1);
    }
  }, [done, checks, onResolved]);

  const pairNumber = (leftId: string) => [...links.keys()].indexOf(leftId);
  const leftOf = (rightId: string) => [...links.entries()].find(([, r]) => r === rightId)?.[0];

  const tap = (side: 'left' | 'right', item: MatchingItem) => {
    if (done) return;
    if (item.audio) void play(item.audio);
    const linkedLeft = side === 'left' ? (links.has(item.id) ? item.id : undefined) : leftOf(item.id);
    if (linkedLeft && locked.has(linkedLeft)) return;
    setResult(null);
    if (linkedLeft) {
      // Undo this pair.
      setLinks((m) => {
        const next = new Map(m);
        next.delete(linkedLeft);
        return next;
      });
      setSelected(null);
      return;
    }
    if (!selected || selected.side === side) {
      setSelected(selected?.id === item.id ? null : { side, id: item.id });
      return;
    }
    const l = side === 'left' ? item.id : selected.id;
    const r = side === 'right' ? item.id : selected.id;
    setLinks((m) => new Map(m).set(l, r));
    setSelected(null);
  };

  const check = () => {
    setChecks((n) => n + 1);
    const nowLocked = new Set(locked);
    const wrong: string[] = [];
    for (const [l, r] of links) {
      if (answer.get(l) === r) nowLocked.add(l);
      else wrong.push(l);
    }
    setLocked(nowLocked);
    if (wrong.length) {
      setLinks((m) => {
        const next = new Map(m);
        for (const l of wrong) next.delete(l);
        return next;
      });
      setResult('retry');
    } else setResult('right');
  };

  const allLinked = links.size === screen.left.length;

  const cell = (side: 'left' | 'right', item: MatchingItem) => {
    const leftId = side === 'left' ? (links.has(item.id) ? item.id : undefined) : leftOf(item.id);
    const n = leftId ? pairNumber(leftId) : -1;
    const isLocked = !!leftId && locked.has(leftId);
    const isSelected = selected?.side === side && selected.id === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => tap(side, item)}
        aria-pressed={isSelected || n >= 0}
        disabled={isLocked}
        lang={item.lang}
        dir={item.lang === 'ar' ? 'rtl' : undefined}
        className={cn(
          'flex min-h-14 w-full items-center justify-between gap-2 rounded-2xl border-2 px-4 py-3 text-start text-lg font-semibold transition',
          isLocked
            ? 'border-success/50 bg-success/10 text-foreground'
            : n >= 0
              ? PAIR_TONES[n % PAIR_TONES.length]
              : isSelected
                ? 'border-primary bg-primary/5 ring-2 ring-primary/30'
                : 'border-border bg-card hover:border-primary/40'
        )}
      >
        <span data-content={item.lang ? undefined : ''}>{item.text}</span>
        <span className="flex shrink-0 items-center gap-1 text-sm text-muted-foreground" aria-hidden>
          {item.audio && <Volume2 className="h-4 w-4" />}
          {n >= 0 && <span className="grid h-6 w-6 place-items-center rounded-full bg-background text-xs font-bold text-foreground">{n + 1}</span>}
        </span>
      </button>
    );
  };

  return (
    <div className="space-y-5">
      {screen.title && <ScreenTitle>{screen.title}</ScreenTitle>}
      <p dir="auto" className="text-lg text-foreground/80">
        <RichText text={screen.prompt} />
      </p>
      <div className="grid grid-cols-2 gap-3" dir="ltr">
        <div className="space-y-3">{left.map((item) => cell('left', item))}</div>
        <div className="space-y-3">{right.map((item) => cell('right', item))}</div>
      </div>
      {result === 'right' && <Feedback tone="correct" message={screen.feedback_success} />}
      {result === 'retry' && <Feedback tone="retry" message={screen.feedback_retry} />}
      {!done && (
        <button
          type="button"
          onClick={check}
          disabled={!allLinked}
          className="h-12 w-full rounded-2xl border-2 border-primary font-semibold text-primary transition hover:bg-primary/5 disabled:border-border disabled:text-muted-foreground"
        >
          {tp('check')}
        </button>
      )}
    </div>
  );
};
