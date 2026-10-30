// PREVIEW FORK of NoticeView in LanguaCinema web/src/components/course-player/screens/TeachingScreens.tsx.
// Proposed optional field, marked "PREVIEW": `examples[].label`, a short tag above an example that
// says what it is for (e.g. "When?", "Beginning"). Everything else is the app's NoticeView.
import React from 'react';
import type { NoticeScreen } from '@/types/course';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { highlightSpans } from '@/components/course-player/format';
import { RichText, ScreenTitle } from '@/components/course-player/ui';
import { ChoiceBlock } from '@/components/course-player/screens/ChoiceBlock';

export type NoticePlusScreen = Omit<NoticeScreen, 'examples'> & { examples: (NoticeScreen['examples'][number] & { label?: string | null })[] };

export const NoticePlus: React.FC<{ screen: NoticePlusScreen; onResolved: (firstTryCorrect: boolean) => void }> = ({ screen, onResolved }) => (
  <div className="space-y-5">
    <ScreenTitle>{screen.title}</ScreenTitle>
    <div className="rounded-3xl border border-pink-100 bg-pink-50/60 p-5">
      <p dir="auto" className="text-lg text-slate-700">
        <RichText text={screen.explanation} />
      </p>
      <div className="mt-4 space-y-3">
        {screen.examples.map((example, i) => (
          <div key={i} dir="ltr" className="flex items-center gap-3">
            <AudioButton audio={example.audio} size="sm" label={example.text} />
            <div className="min-w-0">
              {/* PREVIEW: what this example is for. */}
              {example.label && <p dir="auto" className="text-xs font-semibold uppercase tracking-wide text-pink-700/80">{example.label}</p>}
              <p className="text-2xl font-semibold text-slate-900">
                <RichText text={highlightSpans(example.text, example.highlight)} className="[&_strong]:text-pink-600" />
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
    {screen.check && <ChoiceBlock prompt={screen.check.prompt} stimulus={screen.check.stimulus} options={screen.check.options} onResolved={onResolved} />}
  </div>
);
