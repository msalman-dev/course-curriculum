'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Check, PartyPopper } from 'lucide-react';
import type { LessonCompletion } from '@/types/course';
import type { SessionResult } from '@/types/progress';
import { SessionSummary } from '@/components/feedback/SessionSummary';
import type { LessonSummary } from './CoursePlayer';
import { Card } from './ui';

/** Lesson completion (C-15): success mark, ability statement, the session's numbers, recap, what's next. */
export const CompletionView: React.FC<{ completion: LessonCompletion | null; summary: LessonSummary | null; reward: SessionResult | null }> = ({
  completion,
  summary,
  reward,
}) => {
  const t = useTranslations('lesson.player');
  return (
    <div className="flex flex-col items-center gap-6 pt-8 text-center">
      <span className="grid h-20 w-20 animate-bounce-in place-items-center rounded-full bg-success/15 text-success" aria-hidden>
        <PartyPopper className="h-10 w-10" />
      </span>
      <div className="animate-fade-up space-y-2" role="status">
        <h1 dir="auto" className="text-[2rem] font-extrabold leading-tight tracking-tight text-foreground">{completion?.title ?? t('lessonComplete')}</h1>
        {completion?.ability && <p dir="auto" className="text-lg text-muted-foreground">{completion.ability}</p>}
      </div>
      {summary && <SessionSummary correct={summary.correct} total={summary.total} timeSpentSec={summary.timeSpentSec} reward={reward} />}
      {completion && completion.recap.length > 0 && (
        <Card className="w-full animate-fade-up text-start" style={{ animationDelay: '450ms' }}>
          <p className="mb-3 text-sm font-semibold text-muted-foreground">{t('youPractised')}</p>
          <ul className="space-y-2">
            {completion.recap.map((item) => (
              <li key={item} dir="auto" className="flex items-center gap-3 text-lg text-foreground">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-success text-white" aria-hidden>
                  <Check className="h-3.5 w-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Card>
      )}
      {completion?.next_preview && <p dir="auto" className="text-muted-foreground">{completion.next_preview}</p>}
    </div>
  );
};
