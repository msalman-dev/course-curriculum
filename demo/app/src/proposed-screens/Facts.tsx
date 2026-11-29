// Proposed (LX-02/LX-04, LX Design Audit v1): labelled facts and the sentence parts they mark.
// A fact is required content ("Right name: Mia"), shown as text, never baked into a picture.
// A fact may name the `mark` it corresponds to in a model sentence ("Mia", "not Nora"): the mark
// gets that fact's style AND its label is printed under the sentence, so the link is never made by
// colour alone. Used by pattern_explorer, language_card.facts and scene_sequence scenes.
import React from 'react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { RichText } from '@/components/course-player/ui';
import type { LocalizedField } from './localize';

export interface Fact {
  label: LocalizedField;
  /** Required meaning of the label (e.g. "مدينة" for City), shown whatever the support setting. */
  meaning?: string | null;
  value: string;
  /** The part of the model sentence this fact explains (must occur in it). */
  mark?: string;
}

/** Mark styles by fact position: solid underline, then a wavy one (shape differs, not just colour). */
const MARK_STYLES = [
  'rounded bg-primary/10 px-0.5 text-primary underline decoration-2 decoration-solid underline-offset-4',
  'rounded bg-warning/10 px-0.5 text-warning-ink underline decoration-2 decoration-wavy underline-offset-4',
  'rounded bg-info/10 px-0.5 text-info underline decoration-2 decoration-dotted underline-offset-4',
];
export const markStyle = (i: number) => MARK_STYLES[i % MARK_STYLES.length];

/** A small sample of a mark's style, for the legend. */
const Swatch: React.FC<{ index: number }> = ({ index }) => (
  <span aria-hidden className={cn('inline-block min-w-[2.25rem] text-center text-sm font-bold', markStyle(index))}>
    abc
  </span>
);

/** A fact label's required meaning (Arabic), under the label. */
export const FactMeaning: React.FC<{ fact: Fact }> = ({ fact }) =>
  fact.meaning ? (
    <span lang="ar" dir="rtl" data-fact-meaning="" className="block text-start text-sm text-muted-foreground">
      {fact.meaning}
    </span>
  ) : null;

/** The fact tiles: label above, value large. */
export const FactTiles: React.FC<{ facts: Fact[]; className?: string }> = ({ facts, className }) => (
  <div data-facts="" className={cn('grid gap-2', facts.length > 1 ? 'grid-cols-2' : 'grid-cols-1', className)}>
    {facts.map((fact, i) => (
      <div key={i} data-fact="" className="min-w-0 rounded-2xl border border-border bg-card px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          <RichText text={fact.label} />
        </p>
        <FactMeaning fact={fact} />
        <p data-content="" className="mt-0.5 break-words text-2xl font-extrabold text-foreground">{fact.value}</p>
      </div>
    ))}
  </div>
);

/** Text with each fact's mark styled; marks are matched in order, first occurrence each. */
export const MarkedSentence: React.FC<{ text: string; facts: Fact[]; highlight?: string[] }> = ({ text, facts, highlight = [] }) => {
  const spans: { start: number; end: number; index: number }[] = [];
  const add = (part: string, index: number) => {
    const start = text.indexOf(part);
    if (start >= 0 && !spans.some((s) => start < s.end && start + part.length > s.start)) spans.push({ start, end: start + part.length, index });
  };
  facts.forEach((fact, index) => fact.mark && add(fact.mark, index));
  // Plain highlights (not tied to a fact) use the first style; they have no legend entry.
  highlight.forEach((part) => add(part, 0));
  spans.sort((a, b) => a.start - b.start);
  const out: React.ReactNode[] = [];
  let at = 0;
  for (const s of spans) {
    if (s.start > at) out.push(text.slice(at, s.start));
    out.push(
      <mark key={s.start} data-mark={s.index} className={cn('font-[inherit]', markStyle(s.index))}>
        {text.slice(s.start, s.end)}
      </mark>
    );
    at = s.end;
  }
  if (at < text.length) out.push(text.slice(at));
  return <>{out}</>;
};

/** What each mark means, in words: "<swatch> Right name: Mia". */
export const MarkLegend: React.FC<{ facts: Fact[] }> = ({ facts }) => {
  const tp = useTranslations('lessonPreview');
  const marked = facts.map((fact, index) => ({ fact, index })).filter(({ fact }) => fact.mark);
  if (!marked.length) return null;
  return (
    <ul aria-label={tp('marksMean')} className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
      {marked.map(({ fact, index }) => (
        <li key={index} data-mark-label={index} className="inline-flex items-center gap-1.5">
          <Swatch index={index} />
          <span>
            <RichText text={fact.label} />
          </span>
          <span data-content="" className="font-semibold text-foreground">{fact.mark}</span>
        </li>
      ))}
    </ul>
  );
};
