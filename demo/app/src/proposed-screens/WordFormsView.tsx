import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { highlightSpans } from '@/components/course-player/format';
import { Card, Eyebrow, RichText, ScreenTitle } from '@/components/course-player/ui';
import type { WordFormsScreen } from './types';

/**
 * Word forms (proposed). A short explanation first, then groups of related forms (for example
 * regular and irregular verbs: base → past → participle), each row with an example and audio.
 * The last column is the form being taught, so it is highlighted in the row and in the example.
 * Presentation only: it never blocks Continue.
 */
export const WordFormsView: React.FC<{ screen: WordFormsScreen }> = ({ screen }) => {
  const target = screen.columns.length - 1;
  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>
      {screen.intro && (
        <p dir="auto" className="text-lg text-muted-foreground">
          <RichText text={screen.intro} />
        </p>
      )}
      {screen.groups.map((group) => (
        <Card key={group.label} className="space-y-3">
          <Eyebrow>{group.label}</Eyebrow>
          <p data-content="" className="flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground/80">
            {screen.columns.map((column, i) => (
              <React.Fragment key={column}>
                {i > 0 && <ArrowRight className="h-3 w-3 rtl:-scale-x-100" aria-hidden />}
                <span>{column}</span>
              </React.Fragment>
            ))}
          </p>
          <ul className="space-y-3">
            {group.rows.map((row) => (
              <li key={row.forms.join('-')} data-content="" className="space-y-1.5">
                <p className="flex flex-wrap items-center gap-1.5 text-xl font-semibold text-foreground" aria-label={row.forms.join(', ')}>
                  {row.forms.map((form, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <ArrowRight className="h-4 w-4 text-muted-foreground/60" aria-hidden />}
                      <span className={i === target ? 'rounded-lg bg-primary/5 px-2 py-0.5 text-primary' : 'text-muted-foreground'}>{form}</span>
                    </React.Fragment>
                  ))}
                </p>
                <div className="flex items-center gap-3">
                  <AudioButton audio={row.example.audio} size="sm" showSlow label={row.example.text} />
                  <p className="text-lg text-foreground">
                    <RichText text={highlightSpans(row.example.text, [row.forms[target] ?? ''])} className="[&_strong]:text-primary" />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      ))}
      {screen.note && (
        <p dir="auto" className="text-muted-foreground">
          <RichText text={screen.note} />
        </p>
      )}
    </div>
  );
};
