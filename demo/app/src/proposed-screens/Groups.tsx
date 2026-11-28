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
 * replay, meaning, example). Notes shared by every card are shown once. Images are left out: in a
 * compact set they would be decoration, and a missing picture must not leave an empty frame.
 */
export const GroupSetView: React.FC<{ group: ScreenGroup; screens: PreviewScreenPayload[] }> = ({ group, screens }) => {
  const cards = screens.filter((s): s is LanguageCardScreen => s.type === 'language_card') as LanguageCardPlusScreen[];
  const label = cards[0]?.label;
  const notes = [...new Set(cards.map((c) => c.note).filter(Boolean))];
  const sharedNote = notes.length === 1 && cards.every((c) => c.note) ? notes[0] : null;
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        {label && <Eyebrow>{label}</Eyebrow>}
        {group.title && <ScreenTitle>{group.title}</ScreenTitle>}
      </div>
      <div className="space-y-3">
        {cards.map((card) => (
          <Card key={card.id} className="space-y-3">
            <div className="flex items-center gap-4">
              <AudioButton audio={card.target.audio} size="md" showSlow label={card.target.text} />
              <div className="min-w-0 flex-1">
                <p data-content="" className="text-3xl font-extrabold tracking-tight text-foreground">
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
