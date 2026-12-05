'use client';

// The lessons of one film, YouTube video or novel chapter (/learn/media/:model/:id), in order, with progress.
import React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { buttonVariants } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorPanel } from '@/components/learning/States';
import { asLearningError } from '@/lib/learning/api';
import { mediaUrl } from '@/lib/config';
import { LessonRow, lessonHref } from './CourseView';
import { useMediaLessons } from './useLearnData';

export function MediaLessonsView({ model, id }: { model: string; id: string }) {
  const t = useTranslations('learn.mediaLessons');
  const tHome = useTranslations('learn.home');
  const q = useMediaLessons(model, id);
  const back = `/learn/media/${model}/${id}`;
  if (q.isLoading) return <div className="container py-8"><Skeleton className="h-64 rounded-2xl" /></div>;
  if (q.error || !q.data) return <div className="container py-8"><ErrorPanel error={asLearningError(q.error)} onRetry={() => void q.refetch()} /></div>;
  const { source, lessons } = q.data;
  const next = lessons.find((l) => !l.progress.completed);
  return (
    <div className="container py-8 sm:py-10">
      <PageHeader
        eyebrow={tHome(`sourceKind.${source.model}`)}
        title={<span dir="auto">{source.title}</span>}
        description={t('lessons', { count: lessons.length })}
        actions={next && <Link href={lessonHref(next.key, back)} className={buttonVariants({ size: 'lg' })}>{lessons.some((l) => l.progress.started) ? t('continue') : t('start')}</Link>}
      />
      {source.thumbnail_url && (
        // eslint-disable-next-line @next/next/no-img-element -- poster from the API's uploads
        <img src={mediaUrl(source.thumbnail_url)} alt="" className="mb-6 max-h-56 rounded-2xl object-cover" />
      )}
      <div className="mb-6 flex flex-wrap gap-2" aria-label={t('practiseLines')}>
        {(['dictation', 'shadow', 'media_explore'] as const).map((a) => (
          <Link key={a} href={`/learn/media/${source.model}/${source.id}/practice?activity=${a}`} className={buttonVariants({ variant: 'outline', size: 'sm' })} data-line-practice={a}>{t(`practice.${a}`)}</Link>
        ))}
      </div>
      {lessons.length === 0 ? <EmptyState title={t('empty')} /> : (
        <ul className="space-y-2">{lessons.map((l) => <LessonRow key={l._id} lesson={l} back={back} next={next?.key === l.key} />)}</ul>
      )}
    </div>
  );
}
