'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowLeft, BookOpen, FileText, Headphones, ListOrdered, Play } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useParams } from '@/lib/router';
import { api } from '@/lib/api';
import { mediaUrl } from '@/lib/config';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { useLanguageCode } from '@/components/media/mediaUtils';
import type { Level, Novel, NovelChapter, NovelReadingProgress } from '@/types';

/** A book: what it is, where to continue, and its chapters (read, or study in parts). */
export const NovelDetail: React.FC = () => {
  const { novelId } = useParams<{ novelId: string }>();
  const t = useTranslations('novels.detail');
  const { isAuthenticated } = useAuth();

  const [novel, setNovel] = useState<Novel | null>(null);
  const [chapters, setChapters] = useState<NovelChapter[]>([]);
  const [progress, setProgress] = useState<NovelReadingProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const code = useLanguageCode(novel?.target_language_id);
  const content = contentProps(code);

  useEffect(() => {
    if (!novelId) return;
    let cancelled = false;
    setLoading(true);
    setFailed(false);
    Promise.all([
      api.getNovelById(novelId),
      api.getNovelChapters(novelId, true),
      isAuthenticated ? api.getNovelReadingProgress(novelId).catch(() => null) : Promise.resolve(null),
    ])
      .then(([n, c, p]) => {
        if (cancelled) return;
        setNovel(n.success && n.data ? n.data : null);
        setChapters(c.success && c.data ? [...c.data].sort((a, b) => a.position - b.position) : []);
        setProgress(p?.success && p.data ? p.data : null);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        // A missing book is a 404; anything else is a failure worth retrying.
        if ((err as { response?: { status?: number } })?.response?.status === 404) setNovel(null);
        else setFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [novelId, isAuthenticated, attempt]);

  if (loading) {
    return (
      <div className="container py-8 sm:py-10" role="status" aria-label={t('loading')}>
        <div className="flex flex-col gap-6 sm:flex-row">
          <Skeleton className="mx-auto aspect-[2/3] w-40 rounded-2xl sm:mx-0" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-20 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (failed || !novel) {
    return (
      <div className="container py-16">
        <EmptyState
          icon={<BookOpen />}
          title={failed ? t('loadFailed') : t('notFound')}
          action={
            failed ? (
              <Button variant="outline" onClick={() => setAttempt((n) => n + 1)}>
                {t('retry')}
              </Button>
            ) : (
              <Link href="/novels" className={buttonVariants()}>
                {t('backToNovels')}
              </Link>
            )
          }
        />
      </div>
    );
  }

  const cover = typeof novel.cover_media_id === 'object' && novel.cover_media_id?.url ? mediaUrl(novel.cover_media_id.url) : null;
  const level = typeof novel.level_id === 'object' ? (novel.level_id as Level | null) : null;
  const continueId = progress ? (typeof progress.chapter_id === 'object' ? progress.chapter_id._id : (progress.chapter_id as string)) : null;
  const continueTitle = progress && typeof progress.chapter_id === 'object' ? progress.chapter_id.title : null;
  const readHref = (id: string) => `/novels/${novelId}/chapters/${id}/read`;
  const hasAudio = (c: NovelChapter) => !!(typeof c.audio_media_id === 'object' ? c.audio_media_id?.url : c.audio_media_id);

  return (
    <div className="container py-8 sm:py-10">
      <Link href="/novels" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
        {t('allNovels')}
      </Link>

      <header className="mt-4 overflow-hidden rounded-3xl bg-cinema p-6 text-cinema-foreground shadow-lift sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="mx-auto w-36 shrink-0 sm:mx-0 sm:w-40">
            <div className="aspect-[2/3] overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
              {cover ? (
                <img src={cover} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full w-full place-items-center bg-gradient-to-br from-cinema to-primary/40 text-white/50" aria-hidden>
                  <BookOpen className="h-12 w-12" />
                </div>
              )}
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="break-words text-start text-2xl font-bold tracking-tight sm:text-3xl">
              <bdi {...content}>{novel.title}</bdi>
            </h1>
            {novel.author && (
              <p className="mt-1 text-white/70">
                <bdi dir="auto">{novel.author}</bdi>
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              {level && (
                <Badge variant="dark">
                  <span dir="ltr">{level.abbreviation}</span>
                </Badge>
              )}
              {novel.category && (
                <Badge variant="dark" dir="auto">
                  {novel.category}
                </Badge>
              )}
              <Badge variant="dark">{t('chapters', { count: chapters.length })}</Badge>
            </div>
            {novel.description && (
              <p {...content} className="mt-4 max-w-2xl text-start leading-relaxed text-white/80">
                {novel.description}
              </p>
            )}
            {(continueId || chapters[0]) && (
              <Link
                href={continueId ? `${readHref(continueId)}${progress?.cue_id ? `?cue=${progress.cue_id}` : ''}` : readHref(chapters[0]!._id)}
                className={buttonVariants({ size: 'lg', className: 'mt-6 max-w-full shadow-glow' })}
              >
                <Play className="h-5 w-5 fill-current" aria-hidden />
                <span className="truncate">
                  {continueId ? t('continueReading') : t('startReading')}
                  {continueId && continueTitle ? (
                    <>
                      {' · '}
                      <bdi dir="auto">{continueTitle}</bdi>
                    </>
                  ) : null}
                </span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <h2 className="mb-3 mt-10 text-lg font-semibold tracking-tight">{t('chaptersHeading')}</h2>
      {chapters.length === 0 ? (
        <EmptyState
          compact
          icon={<ListOrdered />}
          title={t('noChapters')}
          action={
            <Link href="/novels" className={buttonVariants({ variant: 'outline' })}>
              {t('browseOthers')}
            </Link>
          }
        />
      ) : (
        <ol className="space-y-2">
          {chapters.map((c, i) => {
            const current = c._id === continueId;
            return (
              <li key={c._id}>
                <Card interactive className={cn('relative flex items-center gap-3 p-3 sm:gap-4 sm:p-4', current && 'border-primary/50 bg-primary/5')}>
                  <span
                    className={cn(
                      'grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-semibold tabular-nums',
                      current ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                    )}
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={readHref(c._id)}
                      className="font-medium after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
                    >
                      <span className="block truncate text-start">
                        <bdi {...content}>{c.title}</bdi>
                      </span>
                    </Link>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="h-3 w-3" aria-hidden />
                        {t('sentences', { count: c.cue_count ?? 0 })}
                      </span>
                      {hasAudio(c) && (
                        <span className="inline-flex items-center gap-1">
                          <Headphones className="h-3 w-3" aria-hidden />
                          {t('audio')}
                        </span>
                      )}
                      {current && <span className="font-semibold text-primary">{t('reading')}</span>}
                    </div>
                  </div>
                  {/* Reading is the passive pass; the parts are the active study pass. */}
                  <Link href={`/novels/${novelId}/chapters/${c._id}/study`} className={buttonVariants({ variant: 'outline', size: 'sm', className: 'relative z-10 shrink-0' })}>
                    <ListOrdered className="h-4 w-4" aria-hidden />
                    {t('study')}
                  </Link>
                </Card>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
};
