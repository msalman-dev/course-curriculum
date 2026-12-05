'use client';

import React, { useCallback, useEffect, useState, type ReactNode } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Layers, ListOrdered, Puzzle, Sparkles } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { api } from '@/lib/api';
import { contentProps } from '@/lib/languages';
import { isAdminRole } from '@/lib/languageAvailability';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProgressBar } from '@/components/ui/Progress';
import { Skeleton } from '@/components/ui/Skeleton';
import type { PartCardSummary, PartProgressAggregate, PartProgressStatus, PartSummary, PartTargetModel } from '@/types';
import { formatClock, useLanguageCode, type MediaKind } from './mediaUtils';

/** A target's study parts, the learner's progress on each, and the lines not yet in a part. */
export function useMediaParts(targetModel: PartTargetModel, targetId: string | undefined) {
  const { user } = useAuth();
  const [parts, setParts] = useState<PartSummary[]>([]);
  const [unassigned, setUnassigned] = useState(0);
  const [progress, setProgress] = useState<Record<string, PartProgressAggregate>>({});
  const [lessons, setLessons] = useState<Record<string, PartCardSummary>>({});
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    if (!targetId) return;
    try {
      const [partsRes, unassignedRes] = await Promise.all([
        api.getParts({ target_model: targetModel, target_id: targetId }),
        api.getUnassignedSegments({ target_model: targetModel, target_id: targetId }).catch(() => null),
      ]);
      const list = partsRes.success && partsRes.data ? partsRes.data : [];
      setParts(list);
      setUnassigned(unassignedRes?.success && unassignedRes.data ? unassignedRes.data.cue_count || 0 : 0);
      if (user && list.length) {
        const [sum, prog] = await Promise.all([
          api.getPartCardSummary(list.map((p) => p._id)).catch(() => null),
          api.getTargetProgress(targetId).catch(() => null),
        ]);
        if (sum?.success && sum.data) setLessons(Object.fromEntries(sum.data.map((x) => [x.part_id, x])));
        if (prog?.success && prog.data) setProgress(Object.fromEntries(prog.data.parts.map((p) => [p.part_id, p])));
      }
      setFailed(false);
    } catch {
      setFailed(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetModel, targetId, user?._id]);

  useEffect(() => {
    setLoading(true);
    void load().finally(() => setLoading(false));
  }, [load]);

  return { parts, unassigned, progress, lessons, loading, failed, reload: load };
}

export type MediaParts = ReturnType<typeof useMediaParts>;

export interface PartsHeader {
  title: string;
  eyebrow?: ReactNode;
  image?: string | null;
  placeholderIcon: ReactNode;
  /** Small facts under the title (year, genre, channel…). */
  facts?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  languageId?: string;
}

/**
 * The study parts of a film, video or book chapter: what it is, where to start or
 * continue, and every part with its progress. Shared by the three kinds of content.
 */
export function PartsPage({
  kind,
  targetModel,
  targetId,
  data,
  header,
  headerLoading,
  backHref,
  partHref,
  unassignedHref,
  renderExtra,
  below,
}: {
  kind: MediaKind;
  targetModel: PartTargetModel;
  targetId: string;
  data: MediaParts;
  header: PartsHeader | null;
  headerLoading: boolean;
  backHref: string;
  partHref: (partId: string) => string;
  unassignedHref: string;
  /** Extra controls on a part row (a chapter's "Listen"). */
  renderExtra?: (part: PartSummary) => ReactNode;
  below?: ReactNode;
}) {
  const t = useTranslations('movies.parts');
  const format = useFormatter();
  const { user } = useAuth();
  const { success, error } = useToast();
  const code = useLanguageCode(header?.languageId);
  const content = contentProps(code);
  const [generating, setGenerating] = useState(false);
  const { parts, unassigned, progress, lessons, loading, failed } = data;

  const generate = async () => {
    setGenerating(true);
    try {
      const res = await api.generateParts({ target_model: targetModel, target_id: targetId });
      if (res.success) {
        success(t('generated'));
        await data.reload();
      } else error(res.message || t('generateFailed'));
    } catch (err: unknown) {
      error((err as { response?: { data?: { message?: string } } })?.response?.data?.message || t('generateFailed'));
    } finally {
      setGenerating(false);
    }
  };

  if (headerLoading || loading) {
    return (
      <div className="container py-8 sm:py-10" role="status" aria-label={t('loading')}>
        <Skeleton className="h-4 w-32" />
        <Skeleton className="mt-4 h-40 rounded-3xl" />
        <div className="mt-8 space-y-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!header) {
    return (
      <div className="container py-16">
        <EmptyState
          icon={<Layers />}
          title={t('notFound', { kind })}
          action={
            <Link href={backHref} className={buttonVariants()}>
              {t('back', { kind })}
            </Link>
          }
        />
      </div>
    );
  }

  const totalLines = parts.reduce((n, p) => n + p.cue_count, 0);

  // Story lessons: start at the beginning; a returning learner resumes the unfinished one.
  const lessonParts = parts.filter((p) => lessons[p._id]?.staged);
  const unfinished = lessonParts.find((p) => lessons[p._id]!.required_done < lessons[p._id]!.required);
  const heroPart = user && lessonParts.length ? unfinished || lessonParts[0]! : null;
  const heroSum = heroPart ? lessons[heroPart._id]! : null;
  const heroVerb = !heroPart ? null : !unfinished ? 'review' : heroSum!.started ? 'resume' : 'start';

  const statusOf = (part: PartSummary): { status: PartProgressStatus; value: number | null; detail: string | null } | null => {
    if (!user) return null;
    const lesson = lessons[part._id];
    if (lesson?.staged) {
      const status: PartProgressStatus = lesson.required_done >= lesson.required ? 'completed' : lesson.started ? 'in_progress' : 'not_started';
      const bits = [status === 'in_progress' ? t('tasksShort', { done: lesson.required_done, total: lesson.required }) : null, lesson.due ? t('due', { count: lesson.due }) : null];
      return { status, value: lesson.required ? (lesson.required_done / lesson.required) * 100 : null, detail: bits.filter(Boolean).join(' · ') || null };
    }
    const pp = progress[part._id];
    if (!pp) return { status: 'not_started', value: null, detail: null };
    const bits = [
      pp.total_cues > 0 ? t('mastered', { mastered: pp.mastered_cues, total: pp.total_cues }) : null,
      pp.counts.skipped > 0 ? t('skipped', { count: pp.counts.skipped }) : null,
    ];
    return { status: pp.status, value: pp.total_cues > 0 ? pp.progress : null, detail: bits.filter(Boolean).join(' · ') || null };
  };

  return (
    <div className="container py-8 sm:py-10">
      <Link href={backHref} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
        {t('back', { kind })}
      </Link>

      {/* What this is */}
      <header className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className={cn('shrink-0 overflow-hidden rounded-2xl bg-cinema shadow-soft', kind === 'chapter' ? 'aspect-[2/3] w-28' : 'aspect-video w-full sm:w-56')}>
          {header.image ? (
            <img src={header.image} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-cinema to-primary/40 text-white/50 [&_svg]:h-10 [&_svg]:w-10" aria-hidden>
              {header.placeholderIcon}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          {header.eyebrow && (
            <p className="text-start text-sm font-semibold text-primary">
              <bdi {...content}>{header.eyebrow}</bdi>
            </p>
          )}
          <h1 className="break-words text-start text-2xl font-bold tracking-tight sm:text-3xl">
            <bdi {...content}>{header.title}</bdi>
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {header.facts}
            <Badge variant="muted">{t('partsCount', { count: parts.length })}</Badge>
          </div>
          {parts.length > 0 && <p className="mt-2 text-sm text-muted-foreground">{t('intro', { kind, count: totalLines })}</p>}
          {header.description}
          {header.actions && <div className="mt-3 flex flex-wrap gap-2">{header.actions}</div>}
        </div>
      </header>

      {failed ? (
        <EmptyState
          className="mt-8"
          icon={<Layers />}
          title={t('loadFailed')}
          action={
            <Button variant="outline" onClick={() => void data.reload()}>
              {t('retry')}
            </Button>
          }
        />
      ) : parts.length === 0 ? (
        <EmptyState
          className="mt-8"
          icon={<ListOrdered />}
          title={t('emptyTitle')}
          description={isAdminRole(user?.role) ? t('emptyAdmin', { kind }) : t('emptyBody', { kind })}
          action={
            isAdminRole(user?.role) ? (
              <Button onClick={generate} loading={generating}>
                {!generating && <Sparkles className="h-4 w-4" aria-hidden />}
                {t('generate')}
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          {heroPart && heroSum && heroVerb && (
            <Link
              href={partHref(heroPart._id)}
              className="group mt-8 block rounded-3xl bg-cinema p-6 text-cinema-foreground shadow-lift transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:p-7"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-reward">{t(`hero.${heroVerb}`)}</p>
              <p className="mt-1.5 text-start text-xl font-bold sm:text-2xl">
                <bdi {...content}>{heroPart.title}</bdi>
              </p>
              <p className="mt-1 text-sm text-white/70">
                {t('tasksDone', { done: heroSum.required_done, total: heroSum.required })}
                {heroSum.due ? ` · ${t('dueForReview', { count: heroSum.due })}` : ''}
              </p>
              {heroSum.required > 0 && (
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-reward transition-[width] duration-500" style={{ width: `${(heroSum.required_done / heroSum.required) * 100}%` }} />
                </div>
              )}
              <span className={buttonVariants({ size: 'lg', className: 'mt-5 shadow-glow' })}>
                {t(`heroCta.${heroVerb}`)}
                <ArrowRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
              </span>
            </Link>
          )}

          <h2 className="mb-3 mt-10 text-lg font-semibold tracking-tight">{t('heading')}</h2>
          <ol className="space-y-3">
            {parts.map((part, i) => {
              const st = statusOf(part);
              const done = st?.status === 'completed';
              return (
                <li key={part._id}>
                  <Card interactive className="relative p-4 sm:p-5">
                    <div className="flex items-start gap-4">
                      <span
                        className={cn(
                          'grid h-11 w-11 shrink-0 place-items-center rounded-xl text-base font-bold tabular-nums',
                          done ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'
                        )}
                        aria-hidden
                      >
                        {done ? <CheckCircle2 className="h-5 w-5" /> : i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold leading-snug">
                          <Link
                            href={partHref(part._id)}
                            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
                          >
                            <span className="block text-start">
                              <bdi {...content}>{part.title}</bdi>
                            </span>
                          </Link>
                        </h3>
                        {part.description && (
                          <p className="mt-0.5 line-clamp-2 text-start text-sm text-muted-foreground">
                            <bdi {...content}>{part.description}</bdi>
                          </p>
                        )}
                        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
                          {part.start_time !== null && kind !== 'chapter' && (
                            <span dir="ltr" className="me-1 tabular-nums">
                              {formatClock(part.start_time)}–{formatClock(part.end_time)}
                            </span>
                          )}
                          <Badge variant="muted">{t('lines', { kind, count: part.cue_count })}</Badge>
                          {!!part.card_count && <Badge variant="muted">{t('cards', { count: part.card_count })}</Badge>}
                          {st && (
                            <Badge variant={done ? 'success' : st.status === 'in_progress' ? 'warning' : 'outline'}>
                              {done && lessons[part._id]?.staged ? t('practised') : t(`status.${st.status}`)}
                              {st.status === 'in_progress' && st.value !== null && !lessons[part._id]?.staged
                                ? ` · ${format.number(st.value / 100, { style: 'percent' })}`
                                : ''}
                            </Badge>
                          )}
                        </div>
                        {st && st.value !== null && st.status !== 'not_started' && (
                          <div className="mt-3 flex items-center gap-3">
                            <ProgressBar value={st.value} label={t('progressLabel')} size="sm" tone={done ? 'success' : 'primary'} className="flex-1" />
                            {st.detail && <span className="shrink-0 text-xs text-muted-foreground">{st.detail}</span>}
                          </div>
                        )}
                        <div className="relative z-10 mt-3 flex flex-wrap gap-2">
                          <Link href={`/parts/${part._id}/read`} className={buttonVariants({ variant: 'soft', size: 'sm' })}>
                            <BookOpen className="h-4 w-4" aria-hidden />
                            {t('readAlong')}
                          </Link>
                          {renderExtra?.(part)}
                        </div>
                      </div>
                      <ArrowRight className="mt-3 hidden h-5 w-5 shrink-0 text-muted-foreground rtl:-scale-x-100 sm:block" aria-hidden />
                    </div>
                  </Card>
                </li>
              );
            })}
          </ol>
        </>
      )}

      {unassigned > 0 && (
        <Link href={unassignedHref} className="group mt-3 block rounded-2xl focus-visible:outline-none">
          <Card interactive className="flex items-center gap-4 border-dashed p-4 group-focus-visible:ring-2 group-focus-visible:ring-ring sm:p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground" aria-hidden>
              <Puzzle className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{t('unassignedTitle', { kind })}</span>
              <span className="block text-sm text-muted-foreground">{t('unassignedBody', { kind, count: unassigned })}</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground rtl:-scale-x-100" aria-hidden />
          </Card>
        </Link>
      )}
      {below}
    </div>
  );
}
