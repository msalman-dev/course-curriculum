'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, Clock, Layers, RotateCcw, Trophy } from 'lucide-react';
import { Link, useParams } from '@/lib/router';
import { api } from '@/lib/api';
import { lessonMinutes } from '@/lib/course/useCourse';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import type { StoryLessonItem, TreeNode, UserTreeNodeProgress } from '@/types';

interface TreeNodeWithDetails extends Omit<TreeNode, 'tree_row_id'> {
  tree_row_id: { _id: string; name: string; position: number };
}

const itemText = (it: StoryLessonItem): string => {
  const c = it.content;
  if (!c) return '';
  const screen = c.payload; // LessonScreen items
  return c.target_text || c.prompt || c.title || c.text || screen?.title || screen?.prompt || screen?.target?.text || '';
};

/**
 * A lesson's cover: what it is, what's inside, how far the learner got, and one button into
 * the lesson. Progress itself comes from playing it (cards), never from a manual toggle.
 */
export const LessonStudy: React.FC = () => {
  const t = useTranslations('lesson.overview');
  const { nodeId } = useParams<{ nodeId: string }>();
  const [node, setNode] = useState<TreeNodeWithDetails | null>(null);
  const [items, setItems] = useState<StoryLessonItem[]>([]);
  const [progress, setProgress] = useState<UserTreeNodeProgress | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!nodeId) return;
    setIsLoading(true);
    Promise.all([
      api.getTreeNode(nodeId).then((r) => setNode((r.data as unknown as TreeNodeWithDetails) ?? null)),
      api.getStoryLessonItems(nodeId).then((r) => setItems(r.data ?? [])),
      api.getTreeNodeProgress(nodeId).then((r) => setProgress(r.data ?? null)).catch(() => setProgress(null)),
    ])
      .catch(() => undefined)
      .finally(() => setIsLoading(false));
  }, [nodeId]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl space-y-6 px-5 py-8" aria-busy="true">
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-10 w-72 max-w-full" />
        <Skeleton className="h-48 rounded-2xl" />
      </div>
    );
  }

  if (!node) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16">
        <EmptyState
          title={t('notFound')}
          description={t('notFoundHint')}
          action={
            <Link to="/stories" className={buttonVariants()}>
              {t('backToCourse')}
            </Link>
          }
        />
      </div>
    );
  }

  const done = progress?.is_completed ?? false;
  const started = (progress?.progress ?? 0) > 0;
  const minutes = lessonMinutes({ estimated_minutes: node.estimated_minutes, total_cards: items.length });
  const titles = items.map(itemText).filter(Boolean);
  const checkpoint = node.kind === 'checkpoint';

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="mx-auto w-full max-w-2xl px-5 pt-5">
        <Link to="/stories" className={buttonVariants({ variant: 'ghost', size: 'sm', className: '-ms-3 text-muted-foreground' })}>
          <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
          {t('backToCourse')}
        </Link>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-5 pb-32 pt-6">
        <p className="text-sm font-semibold text-primary" dir="auto">
          {node.tree_row_id?.name}
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight" dir="auto">
          {node.name}
        </h1>
        {node.learner_promise && (
          <p className="mt-2 text-lg text-muted-foreground" dir="auto">
            {node.learner_promise}
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {checkpoint && (
            <Badge variant="reward">
              <ClipboardCheck aria-hidden />
              {t('checkpoint')}
            </Badge>
          )}
          {minutes && (
            <Badge variant="muted">
              <Clock aria-hidden />
              {t('minutes', { count: minutes })}
            </Badge>
          )}
          <Badge variant="muted">
            <Layers aria-hidden />
            {t('steps', { count: items.length })}
          </Badge>
          {done && (
            <Badge variant="success">
              <CheckCircle2 aria-hidden />
              {t('completed')}
            </Badge>
          )}
        </div>

        {(progress?.time_spent ?? 0) > 0 || progress?.score != null ? (
          <div className="mt-6 grid grid-cols-2 gap-3">
            {(progress?.time_spent ?? 0) > 0 && (
              <div className="rounded-2xl border bg-card p-4">
                <p className="text-sm text-muted-foreground">{t('timeSpent')}</p>
                <p className="text-xl font-bold tabular-nums">{t('minutes', { count: Math.max(1, Math.round((progress?.time_spent ?? 0) / 60)) })}</p>
              </div>
            )}
            {progress?.score != null && (
              <div className="rounded-2xl border bg-card p-4">
                <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Trophy className="h-4 w-4 text-reward-ink" aria-hidden />
                  {t('bestScore')}
                </p>
                <p className="text-xl font-bold tabular-nums">{progress.score}%</p>
              </div>
            )}
          </div>
        ) : null}

        <section className="mt-8">
          <h2 className="mb-3 font-semibold">{t('inside')}</h2>
          {titles.length === 0 ? (
            <p className="text-muted-foreground">{t('empty')}</p>
          ) : (
            <ol className="divide-y rounded-2xl border bg-card">
              {titles.slice(0, 8).map((title, i) => (
                <li key={i} className="flex items-center gap-3 px-4 py-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-muted text-xs font-bold text-muted-foreground">{i + 1}</span>
                  <span className="truncate" dir="auto">
                    {title}
                  </span>
                </li>
              ))}
              {titles.length > 8 && <li className="px-4 py-3 text-sm text-muted-foreground">{t('more', { count: titles.length - 8 })}</li>}
            </ol>
          )}
        </section>
      </main>

      {items.length > 0 && (
        <footer className="fixed inset-x-0 bottom-0 border-t bg-background/90 backdrop-blur pb-safe">
          <div className="mx-auto w-full max-w-2xl px-5 py-4">
            <Link to={`/lesson/${nodeId}/study`} className={buttonVariants({ size: 'xl' })}>
              {done ? (
                <>
                  <RotateCcw className="h-5 w-5" aria-hidden />
                  {t('again')}
                </>
              ) : (
                <>
                  {started ? t('continue') : t('startPractice')}
                  <ArrowRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
                </>
              )}
            </Link>
          </div>
        </footer>
      )}
    </div>
  );
};
