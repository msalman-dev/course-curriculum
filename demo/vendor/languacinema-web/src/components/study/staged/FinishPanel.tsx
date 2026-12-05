'use client';

import React, { useEffect, useState } from 'react';
import { CalendarClock, ListChecks, RotateCcw } from 'lucide-react';
import { useFormatter, useTranslations } from 'next-intl';
import { api } from '@/lib/api';
import { reviewVariant } from '@/lib/study/stagedLesson';
import type { DuePartCard, PartCard, PartCardReviewBody } from '@/types';
import { ProduceTask } from './ProduceTask';

/**
 * The lesson's single finish: what the learner actually did with each active
 * item (from saved attempts, never from screens visited) and when it comes back,
 * then any due production items from this movie, asked in a new context.
 */
export const FinishPanel: React.FC<{
  cards: PartCard[];
  targetId: string;
  record: (card: PartCard, body: PartCardReviewBody & { response?: string }) => Promise<unknown> | void;
  languageCode?: string;
}> = ({ cards, targetId, record, languageCode }) => {
  const t = useTranslations('study');
  const format = useFormatter();
  const when = (iso: string) => {
    const d = new Date(iso);
    return d.getTime() <= Date.now()
      ? t('finish.dueNow')
      : format.dateTime(d, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  };
  // Items, in lesson order, labelled by the teaching note that introduced them. A card counts
  // for its own item and for every item it targets (one answer can show two).
  const itemsOf = (c: PartCard) => [c.item_key, ...(c.meta?.targets || []).map((t) => t.item_key)].filter((k): k is string => !!k);
  // Lesson order = the order the teaching introduced them (exchange screens first, in source order).
  const orderOf = (c: PartCard) => [...itemsOf(c), ...(c.meta?.introduces || []).map((i) => i.item_key)];
  const items: Array<{ key: string; label: string; cards: PartCard[] }> = [];
  for (const c of cards) {
    for (const key of orderOf(c)) {
      if (items.some((i) => i.key === key)) continue;
      const intro = cards.find((x) => x.item_key === key && x.item_model === 'Insight');
      // An exchange screen can introduce several items, each with its own label.
      const introduced = cards.flatMap((x) => x.meta?.introduces || []).find((i) => i.item_key === key);
      const label = introduced?.label || intro?.content?.title || cards.flatMap((x) => x.meta?.targets || []).find((t) => t.item_key === key)?.label || key;
      const production = cards.filter((x) => x.evidence === 'production' && x.role !== 'review' && itemsOf(x).includes(key));
      if (production.length) items.push({ key, label, cards: production });
    }
  }

  const [due, setDue] = useState<DuePartCard[] | null>(null);
  const [answered, setAnswered] = useState<{ [id: string]: boolean }>({});
  useEffect(() => {
    api.getDuePartCards(targetId).then((r) => setDue(r.success && r.data ? r.data : [])).catch(() => setDue([]));
  }, [targetId]);

  return (
    <div className="space-y-4">
      <section className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm">
        <h2 className="mb-3 flex items-center gap-2 font-bold"><ListChecks className="h-4 w-4 text-primary" /> {t('finish.evidence')}</h2>
        <ul className="divide-y">
          {items.map((item) => {
            // Only answered attempts count: a skip saves no result (last_mode stays empty), so a
            // skipped optional turn must neither read as practice nor hide an answer on another card.
            const attempts = item.cards.map((c) => c.progress).filter((p) => p?.last_reviewed_at && p.last_mode);
            const skipped = item.cards.some((c) => c.progress?.last_attempt?.mode === 'skipped');
            const latest = attempts.sort((a, b) => +new Date(b!.last_reviewed_at!) - +new Date(a!.last_reviewed_at!))[0];
            const last = latest?.last_attempt;
            // Did that answer actually use this item? (per item when the card had several targets)
            const usedThis = last?.targets && item.key in last.targets ? last.targets[item.key] : last?.target_used;
            const status = !latest ? (skipped ? t('finish.statusSkipped') : t('finish.statusNotAttempted'))
              : latest.last_correct === false ? t('finish.statusNotYet')
              : usedThis === false ? t('finish.statusWithoutExpression')
              : latest.last_mode === 'supported' ? t('finish.statusWithHelp')
              : latest.last_correct === true ? t('finish.statusOnYourOwn') : t('finish.statusPractised');
            const next = item.cards.map((c) => c.progress?.review_after).filter(Boolean).sort()[0];
            return (
              <li key={item.key} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-2">
                <span dir="auto" className="font-semibold">{item.label}</span>
                <span className="text-sm text-muted-foreground">{status}</span>
                <span className="ms-auto text-xs text-muted-foreground">{next ? t('finish.nextReview', { when: when(next) }) : t('finish.notScheduled')}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">{t('finish.practisedNote')}</p>
      </section>

      {due && due.length > 0 && (
        <section className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm">
          <h2 className="mb-1 flex items-center gap-2 font-bold"><RotateCcw className="h-4 w-4 text-primary" /> {t('finish.reviewTitle')}</h2>
          <p className="mb-4 text-sm text-muted-foreground">{t('finish.reviewIntro')}</p>
          <div className="space-y-4">
            {due.slice(0, 3).map((d) => (
              <div key={d._id} className="rounded-xl border p-3">
                <p className="mb-2 flex items-center gap-1.5 text-xs text-muted-foreground"><CalendarClock className="h-3.5 w-3.5" /> {t.rich('finish.fromPart', { title: d.part_title ?? '', t: (c) => <bdi>“{c}”</bdi> })}</p>
                {answered[d._id] ? (
                  <p className="text-sm font-medium text-success">{t('finish.recorded')}</p>
                ) : (
                  <ProduceTask
                    card={d}
                    inline
                    languageCode={languageCode}
                    variant={reviewVariant(d.meta?.review_variants, d.progress?.review_count || 0)}
                    onDone={(r) => { void record(d, r); setAnswered((a) => ({ ...a, [d._id]: true })); }}
                  />
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
