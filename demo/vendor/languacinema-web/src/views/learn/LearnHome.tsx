'use client';

// The learning-engine home (/learn): the learner's courses with progress, today's review, the films, videos and
// chapters that have lessons, and links to decks, games and learning settings.
import React from 'react';
import { useTranslations } from 'next-intl';
import { BookOpen, Clapperboard, Gamepad2, Layers, Settings2 } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { buttonVariants } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageHeader, Section } from '@/components/ui/PageHeader';
import { ProgressBar } from '@/components/ui/Progress';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorPanel } from '@/components/learning/States';
import { asLearningError } from '@/lib/learning/api';
import { cn } from '@/lib/utils';
import { useCourses, useMediaCatalog, useReviewSummary } from './useLearnData';

export function LearnHome() {
  const t = useTranslations('learn.home');
  const courses = useCourses();
  const media = useMediaCatalog();
  const summary = useReviewSummary();
  const ready = summary.data?.ready_now ?? 0;
  return (
    <div className="container py-8 sm:py-10">
      <PageHeader title={t('title')} description={t('subtitle')} />

      <Card className={cn('mb-8 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between', ready > 0 && 'border-primary/30 bg-primary/5')} data-review-ready={ready}>
        <div>
          <h2 className="text-lg font-bold text-foreground">{t('review')}</h2>
          <p className="text-muted-foreground">
            {summary.isLoading ? '…' : ready > 0 ? t('reviewReady', { count: ready }) : summary.data?.tasks ? t('reviewCaughtUp') : t('reviewEmpty')}
          </p>
        </div>
        {ready > 0 && <Link href="/learn/review" className={buttonVariants({ size: 'lg' })}>{t('startReview')}</Link>}
      </Card>

      <Section title={t('courses')}>
        {courses.isLoading && <Skeleton className="h-28 rounded-2xl" />}
        {courses.error && <ErrorPanel error={asLearningError(courses.error)} onRetry={() => void courses.refetch()} />}
        {courses.data?.length === 0 && <EmptyState icon={<BookOpen />} title={t('coursesEmpty')} />}
        <div className="grid gap-3 sm:grid-cols-2">
          {courses.data?.map((c) => (
            <Link key={c._id} href={`/learn/courses/${c.key}`} className="block" data-course={c.key}>
              <Card interactive className="space-y-3 p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-foreground">{c.title}</h3>
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">{c.level}</span>
                </div>
                <p className="text-sm text-muted-foreground">{t('lessonsDone', { done: c.lessons_completed, total: c.lessons })}</p>
                <ProgressBar value={c.lessons ? (c.lessons_completed / c.lessons) * 100 : 0} label={t('lessonsDone', { done: c.lessons_completed, total: c.lessons })} />
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      <Section title={t('media')} className="mt-8">
        {media.isLoading && <Skeleton className="h-24 rounded-2xl" />}
        {media.data?.length === 0 && <EmptyState icon={<Clapperboard />} title={t('mediaEmpty')} />}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {media.data?.map((m) => (
            <Link key={`${m.source.model}:${m.source.id}`} href={`/learn/media/${m.source.model}/${m.source.id}`} className="block">
              <Card interactive className="space-y-2 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">{t(`sourceKind.${m.source.model}`)}</p>
                <h3 dir="auto" className="font-bold text-foreground">{m.source.title}</h3>
                <p className="text-sm text-muted-foreground">{t('lessonsDone', { done: m.lessons_completed, total: m.lessons })}</p>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {([
          ['/learn/decks', Layers, t('decks')],
          ['/learn/games', Gamepad2, t('games')],
          ['/learn/settings', Settings2, t('settings')],
        ] as const).map(([href, Icon, label]) => (
          <Link key={href} href={href} className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'justify-start')}>
            <Icon className="h-5 w-5" aria-hidden />{label}
          </Link>
        ))}
      </div>
    </div>
  );
}
