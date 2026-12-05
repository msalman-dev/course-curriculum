'use client';

import React, { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import type { ReorderScreen } from '@/types/course';
import { Feedback, RichText } from '../ui';

/**
 * The answer area and word bank are always left to right: the order being built is the order of
 * the sentence in the language being learned, even inside the Arabic interface.
 *
 * Reorder practice (C-10): tap words (or conversation turns) to build the answer in order, tap a
 * placed one to take it back, then Check. Lessons retry until correct (D6); checkpoint items
 * (`singleAttempt`) lock after the first Check. Taps instead of drag-and-drop keep it usable with
 * a keyboard and screen reader.
 */
export const ReorderView: React.FC<{
  screen: ReorderScreen;
  singleAttempt?: boolean;
  onResolved: (firstTryCorrect: boolean) => void;
}> = ({ screen, singleAttempt = false, onResolved }) => {
  const t = useTranslations('lesson.answer');
  const [placed, setPlaced] = useState<number[]>([]); // indexes into screen.items, in the learner's order
  const [result, setResult] = useState<'correct' | 'incorrect' | null>(null);
  const attempts = useRef(0);
  const solved = result === 'correct';
  const locked = solved || (singleAttempt && result !== null);
  const turns = screen.mode === 'turns';

  const place = (i: number) => {
    if (locked) return;
    setResult(null);
    setPlaced((p) => (p.includes(i) ? p : [...p, i]));
  };
  const remove = (i: number) => {
    if (locked) return;
    setResult(null);
    setPlaced((p) => p.filter((x) => x !== i));
  };
  const check = () => {
    attempts.current += 1;
    const answer = placed.map((i) => screen.items[i]);
    const correct = screen.correct_orders.some((order) => order.length === answer.length && order.every((item, k) => item === answer[k]));
    setResult(correct ? 'correct' : 'incorrect');
    if (singleAttempt) onResolved(correct);
    else if (correct) onResolved(attempts.current === 1);
  };

  const chip = (i: number, inAnswer: boolean) => (
    <button
      key={i}
      type="button"
      onClick={() => (inAnswer ? remove(i) : place(i))}
      disabled={locked}
      aria-label={inAnswer ? t('removeItem', { item: screen.items[i] ?? '' }) : t('addItem', { item: screen.items[i] ?? '' })}
      className={cn(
        'rounded-xl border-2 px-3.5 py-2 text-lg font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
        turns && 'w-full text-start',
        inAnswer
          ? solved
            ? 'border-success/35 bg-success/5 text-success'
            : 'border-primary/35 bg-primary/5 text-primary hover:border-primary/50'
          : 'border-border bg-card text-foreground shadow-sm hover:border-primary/35'
      )}
    >
      {screen.items[i]}
    </button>
  );

  return (
    <div className="space-y-5">
      <p dir="auto" className="text-lg font-semibold text-foreground">
        <RichText text={screen.prompt} />
      </p>

      <div
        aria-label={t('yourAnswer')}
        data-content=""
        className={cn(
          'flex min-h-[4.5rem] flex-wrap content-start gap-2 rounded-2xl border-2 border-dashed p-3',
          turns && 'flex-col',
          result === 'incorrect' ? 'border-warning/35 bg-warning/5' : 'border-input bg-card/60'
        )}
      >
        {placed.length ? (
          placed.map((i) => chip(i, true))
        ) : (
          // Interface text inside the left-to-right answer area: it takes its own direction.
          <p dir="auto" className="w-full self-center px-1 text-start text-muted-foreground/80">
            {turns ? t('tapLines') : t('tapWords')}
          </p>
        )}
      </div>

      {!locked && (
        <>
          <div aria-label={t('wordBank')} data-content="" className={cn('flex flex-wrap gap-2', turns && 'flex-col')}>
            {screen.items.map((_, i) => (placed.includes(i) ? null : chip(i, false)))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={check}
              disabled={placed.length !== screen.items.length}
              className="rounded-2xl bg-cinema px-5 py-2.5 font-semibold text-white transition hover:bg-cinema disabled:bg-muted disabled:text-muted-foreground/80"
            >
              {t('check')}
            </button>
            {placed.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setPlaced([]);
                  setResult(null);
                }}
                className="rounded-2xl px-4 py-2.5 font-semibold text-muted-foreground hover:bg-muted"
              >
                {t('clear')}
              </button>
            )}
          </div>
        </>
      )}

      {result && <Feedback tone={result === 'correct' ? 'correct' : 'retry'} message={result === 'correct' ? screen.feedback_correct : screen.feedback_incorrect} />}
    </div>
  );
};
