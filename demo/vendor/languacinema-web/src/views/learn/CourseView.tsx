'use client';

// A course (/learn/courses/:key): units in order with their lessons and checkpoints, the learner's progress on
// each (completed, in progress, checkpoint result and mastery) and the next lesson to take.
import React from 'react';
import { useTranslations } from 'next-intl';
import { CheckCircle2, CircleDot, Flag, PlayCircle } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import { buttonVariants } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProgressBar } from '@/components/ui/Progress';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorPanel } from '@/components/learning/States';
import { asLearningError } from '@/lib/learning/api';
import type { LessonCard } from '@/lib/learning/types';
import { cn } from '@/lib/utils';
import { useCourse } from './useLearnData';

export const lessonHref = (key: string, back: string) => `/learn/lessons/${encodeURIComponent(key)}?from=${encodeURIComponent(back)}`;

export const LessonRow: React.FC<{ lesson: LessonCard; back: string; next?: boolean }> = ({ lesson, back, next }) => {
  const t = useTranslations('learn.course');
  const p = lesson.progress;
  const Icon = p.completed ? CheckCircle2 : lesson.kind === 'checkpoint' ? Flag : p.started ? CircleDot : PlayCircle;
  return (
    <li>
      <Link
        href={lessonHref(lesson.key, back)}
        data-lesson={lesson.key}
        className={cn('flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors hover:bg-muted/50', next ? 'border-primary/40 bg-primary/5' : 'border-border bg-card')}
      >
        <Icon className={cn('h-5 w-5 shrink-0', p.completed ? 'text-success' : 'text-primary')} aria-hidden />
        <span className="min-w-0 flex-1">
          <span dir="auto" className="block font-semibold text-foreground">{lesson.title}</span>
          <span className="block text-sm text-muted-foreground">
            {t(`kind.${lesson.kind}`)}
            {lesson.estimated_minutes ? ` · ${t('minutes', { count: lesson.estimated_minutes })}` : ''}
            {!p.completed && p.started ? ` · ${t('stepsDone', { done: p.steps_done, total: p.steps_total })}` : ''}
          </span>
        </span>
        {p.checkpoint && <Badge variant={p.checkpoint.result === 'not_yet' ? 'warning' : p.checkpoint.result === 'passed_provisional' ? 'info' : 'success'}>{t(`checkpoint.${p.checkpoint.result}`)}</Badge>}
        {!p.checkpoint && p.completed && <Badge variant="success">{t('completed')}</Badge>}
        {next && !p.completed && <Badge>{t('next')}</Badge>}
      </Link>
    </li>
  );
};

export function CourseView({ courseKey }: { courseKey: string }) {
  const t = useTranslations('learn.course');
  const q = useCourse(courseKey);
  const back = `/learn/courses/${courseKey}`;
  if (q.isLoading) return <div className="container py-8"><Skeleton className="h-64 rounded-2xl" /></div>;
  if (q.error || !q.data) return <div className="container py-8"><ErrorPanel error={asLearningError(q.error)} onRetry={() => void q.refetch()} /></div>;
  const { course, units, next_lesson, totals } = q.data;
  return (
    <div className="container py-8 sm:py-10">
      <PageHeader
        eyebrow={course.level}
        title={course.title}
        description={t('progress', { done: totals.completed, total: totals.lessons })}
        actions={next_lesson && <Link href={lessonHref(next_lesson.key, back)} className={buttonVariants({ size: 'lg' })} data-next-lesson={next_lesson.key}>{totals.completed ? t('continue') : t('start')}</Link>}
      >
        <ProgressBar value={totals.lessons ? (totals.completed / totals.lessons) * 100 : 0} label={t('progress', { done: totals.completed, total: totals.lessons })} className="mt-4 max-w-md" />
      </PageHeader>
      <ol className="space-y-8">
        {units.map((u) => (
          <li key={u._id}>
            <h2 dir="auto" className="text-lg font-bold text-foreground">{t('unit', { n: u.position })} · {u.title}</h2>
            {u.can_do && <p dir="auto" className="mb-3 text-sm text-muted-foreground">{u.can_do}</p>}
            <ul className="space-y-2">
              {u.lessons.map((l) => <LessonRow key={l._id} lesson={l} back={back} next={next_lesson?.key === l.key} />)}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
