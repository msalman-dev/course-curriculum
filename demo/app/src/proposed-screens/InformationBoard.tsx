// Proposed (A1-C02 Batch C, owner approval 30 Nov 2026; contract: COMPONENT_CONTRACTS.json in
// 00-project/imports/2026-11-29-chatgpt-a1-c02-batch-c-design-v1/source): the Information Board of a
// guided exchange. A scripted information gap, not an AI conversation.
// - Fields not known yet show "?" (screen readers: "Not known yet"). Their values are never rendered,
//   in text or in any accessible name, before the partner reply that states them has displayed
//   (GuidedExchangePlus passes only the values revealed so far).
// - A field revealed after a skipped turn is tagged "shown with help": assisted, never a matched answer.
// - Every label carries its required Arabic meaning, whatever the support setting.
// - Two cards: the current card (the turn's `active_card`) is open and marked "Current" in text; the
//   other is a one-line toggle that opens without exposing anything hidden. One card: always open.
// - It sticks under the lesson header, so the facts stay in view at every learner turn.
// - A polite live region says each newly revealed fact once.
import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown, ClipboardList } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { BoardFieldState, InformationBoard as Board } from './types';

export const InformationBoard: React.FC<{
  board: Board;
  /** "card.field" → value, for fields revealed so far (never earlier). */
  revealed: Record<string, string>;
  states: Record<string, BoardFieldState>;
  active: string | null;
  announcement: string;
}> = ({ board, revealed, states, active, announcement }) => {
  const tp = useTranslations('lessonPreview');
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  const multi = board.cards.length > 1;
  return (
    <section
      data-info-board=""
      data-board-mode={board.mode}
      aria-label={tp('board')}
      className="sticky top-[4.5rem] z-10 space-y-2 rounded-2xl border border-primary/25 bg-card/95 px-3 py-2.5 shadow-sm backdrop-blur"
    >
      {board.cards.map((card) => {
        const current = !multi || card.id === active;
        const open = current || !!opened[card.id];
        return (
          <div
            key={card.id}
            role="group"
            aria-label={card.title}
            aria-current={multi && current ? 'true' : undefined}
            data-board-card={card.id}
            data-current={current ? 'true' : 'false'}
            className={cn('rounded-xl', multi && (current ? 'border-2 border-primary px-2.5 py-2' : 'border border-dashed border-border px-2.5 py-1.5'))}
          >
            <div className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4 shrink-0 text-primary" aria-hidden />
              <span className="text-sm font-semibold text-foreground">{card.title}</span>
              {multi && current && (
                <span data-board-current="" className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                  {tp('boardCurrent')}
                </span>
              )}
              {multi && !current && (
                <button
                  type="button"
                  data-board-toggle={card.id}
                  aria-expanded={open}
                  onClick={() => setOpened((o) => ({ ...o, [card.id]: !o[card.id] }))}
                  className="ms-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  {open ? tp('boardHide', { card: card.title }) : tp('boardShow', { card: card.title })}
                  <ChevronDown className={cn('h-3.5 w-3.5 transition', open && 'rotate-180')} aria-hidden />
                </button>
              )}
            </div>
            {open && (
              <dl className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                {card.fields.map((f) => {
                  const key = `${card.id}.${f.id}`;
                  const state = states[key] ?? (f.value === null ? 'unknown' : 'known');
                  const value = f.value ?? revealed[key] ?? null;
                  return (
                    <div key={f.id} data-board-field={key} data-state={state} className="flex items-baseline gap-1.5">
                      <dt className="text-sm text-muted-foreground">
                        {f.label}{' '}
                        <span lang="ar" dir="rtl" className="text-xs">
                          {f.meaning}
                        </span>
                        :
                      </dt>
                      <dd className="m-0 text-base">
                        {value === null ? (
                          <>
                            <strong aria-hidden className="font-bold text-muted-foreground">?</strong>
                            <span className="sr-only">{tp('boardNotKnown')}</span>
                          </>
                        ) : (
                          <>
                            <strong className={cn('font-bold', state === 'revealed' || state === 'assisted' ? 'text-primary' : 'text-foreground')}>{value}</strong>
                            {state === 'assisted' && (
                              <span data-board-assisted="" className="ms-1 text-xs font-medium text-warning-ink">
                                · {tp('boardWithHelp')}
                              </span>
                            )}
                          </>
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            )}
          </div>
        );
      })}
      <p className="sr-only" aria-live="polite" data-board-announcement="">
        {announcement}
      </p>
    </section>
  );
};
