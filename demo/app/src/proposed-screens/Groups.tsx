// Proposed (ENG-02/03): groups of consecutive screens. A group is a presentation container, never
// an answer of its own: every child keeps its id and is still recorded on its own (viewed, or
// answered with its own first-try result).
import React from 'react';
import { useTranslations } from 'next-intl';
import type { LanguageCardScreen } from '@/types/course';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { Card, Eyebrow, RichText, ScreenTitle } from '@/components/course-player/ui';
import { Marked, type LanguageCardPlusScreen } from './TeachingPlus';
import type { PreviewScreenPayload, ScreenGroup } from './types';
import { sourceOf } from './localize';
import { Thumbnail, imageAsset } from './PreviewImage';

export const groupOf = (screen: PreviewScreenPayload | undefined): ScreenGroup | undefined =>
  (screen as { group?: ScreenGroup } | undefined)?.group;

/** [start, end] (inclusive) of the run of screens around `index` that share its group id. */
export function groupRange(screens: (PreviewScreenPayload | undefined)[], index: number): { start: number; end: number; group: ScreenGroup } | null {
  const group = groupOf(screens[index]);
  if (!group) return null;
  let start = index;
  let end = index;
  while (start > 0 && groupOf(screens[start - 1])?.id === group.id) start--;
  while (end < screens.length - 1 && groupOf(screens[end + 1])?.id === group.id) end++;
  return { start, end, group };
}

/**
 * A "set": related language cards on one page, one compact row each (word, audio with slow
 * replay, meaning, example). Notes shared by every card are shown once. A card's image is shown as
 * a small thumbnail (LX-04) only when the preview has its file; a missing picture leaves no frame.
 */
export const GroupSetView: React.FC<{ group: ScreenGroup; screens: PreviewScreenPayload[] }> = ({ group, screens }) => {
  const cards = screens.filter((s): s is LanguageCardScreen => s.type === 'language_card') as LanguageCardPlusScreen[];
  // A1-C01 Batch B: when the cards have different labels ("Say it first" / "Reply"), each card shows
  // its own; one shared label stays the page's eyebrow.
  const labelSources = cards.map((c) => sourceOf(c.label));
  const ownLabels = cards.length > 1 && labelSources.some((x) => x !== labelSources[0]);
  const label = ownLabels ? null : cards[0]?.label;
  // Compare the source text: with support text on, each note is a new localized element.
  const sources = cards.map((c) => sourceOf(c.note));
  const sharedNote = cards.length > 1 && sources[0] !== null && sources.every((x) => x === sources[0]) ? cards[0].note : null;
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        {label && <Eyebrow>{label}</Eyebrow>}
        {group.title && <ScreenTitle>{group.title}</ScreenTitle>}
      </div>
      <div className="space-y-3">
        {cards.map((card) => (
          <Card key={card.id} className="space-y-3">
            {ownLabels && card.label && (
              <p dir="auto" data-card-label="" className="text-xs font-semibold uppercase tracking-wide text-primary">
                <RichText text={card.label} />
              </p>
            )}
            <div className="flex items-center gap-4">
              <Thumbnail image={card.image} />
              <AudioButton audio={card.target.audio} size="md" showSlow label={card.target.text} />
              <div className="min-w-0 flex-1">
                <p data-content="" className={card.image && imageAsset(card.image.id) ? 'break-words text-2xl font-extrabold tracking-tight text-foreground' : 'text-3xl font-extrabold tracking-tight text-foreground'}>
                  <Marked text={card.target.text} highlight={card.target.highlight} />
                </p>
                {card.meaning && (
                  // Under the word, whatever its script: <bdi> keeps an Arabic meaning right-to-left
                  // without pushing it to the far edge of the row.
                  <p className="text-lg text-muted-foreground">
                    <bdi>
                      <RichText text={card.meaning} />
                    </bdi>
                  </p>
                )}
              </div>
            </div>
            {card.example && (
              <div data-content="" className="flex items-center gap-3 rounded-2xl bg-warning/5 px-3 py-2">
                <AudioButton audio={card.example.audio} size="sm" label={card.example.text} />
                <p className="text-warning-ink">
                  <Marked text={card.example.text} highlight={card.example.highlight} />
                </p>
              </div>
            )}
            {card.note && !sharedNote && (
              <p dir="auto" className="text-sm text-muted-foreground">
                <RichText text={card.note} />
              </p>
            )}
          </Card>
        ))}
      </div>
      {sharedNote && (
        <p dir="auto" className="text-muted-foreground">
          <RichText text={sharedNote} />
        </p>
      )}
    </div>
  );
};

/** A "sequence": the shared frame above each child answer screen, with progress inside the group. */
export const GroupFrame: React.FC<{ group: ScreenGroup; position: number; total: number; children: React.ReactNode }> = ({ group, position, total, children }) => {
  const tp = useTranslations('lessonPreview');
  return (
    <section aria-label={group.title ?? undefined} className="space-y-4">
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-muted/60 px-4 py-2.5">
        <p dir="auto" className="text-sm font-semibold text-foreground/80">{group.title}</p>
        <div className="flex items-center gap-2">
          <span className="flex gap-1" aria-hidden>
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className={`h-2 w-5 rounded-full ${i < position ? 'bg-primary' : i === position ? 'bg-primary/50' : 'bg-border'}`} />
            ))}
          </span>
          <span className="text-xs tabular-nums text-muted-foreground">{tp('groupProgress', { done: position + 1, total })}</span>
        </div>
      </div>
      {children}
    </section>
  );
};
