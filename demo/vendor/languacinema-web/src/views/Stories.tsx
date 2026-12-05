'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Check, ChevronDown, ClipboardCheck, Lock, Map as MapIcon, Play, RotateCcw, Search, Trophy } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { lessonMinutes, useCourseLevels, useCourseTree, type CourseLesson, type CourseLevel } from '@/lib/course/useCourse';
import { displayLanguageName } from '@/lib/languages';
import { isCefr } from '@/lib/learnerLabels';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Badge } from '@/components/ui/Badge';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProgressBar, ProgressRing } from '@/components/ui/Progress';
import { Skeleton } from '@/components/ui/Skeleton';
import type { TreeRowWithProgress } from '@/types';

type LessonState = 'done' | 'current' | 'locked' | 'open';

/** The course map: the levels of the current language, and one level's chapters as a path. */
export const Stories: React.FC = () => {
  const t = useTranslations('course');
  const locale = useLocale();
  const { currentTarget } = useLanguagePrefs();
  const { levels, userLevel, isLoading: levelsLoading, isError } = useCourseLevels();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected: CourseLevel | null = levels.find((l) => l.tree._id === selectedId) ?? userLevel;
  const tree = useCourseTree(selected?.tree._id);
  const [query, setQuery] = useState('');

  // A different language means a different set of levels: start again from the learner's own.
  useEffect(() => setSelectedId(null), [currentTarget?._id]);

  const languageName = currentTarget ? displayLanguageName(locale, currentTarget.abbreviation, currentTarget.name) : '';
  const levelName = (code: string) => (isCefr(code) && code !== 'C2' ? t(`levels.${code}.name`) : code);

  const data = tree.data;
  const next = data?.next ?? null;
  const q = query.trim().toLowerCase();
  const rows = useMemo(() => {
    if (!data) return [];
    return data.rows
      .map((row) => ({ row, lessons: data.lessons.filter((l) => l.row._id === row._id && (!q || l.name.toLowerCase().includes(q) || row.name.toLowerCase().includes(q))) }))
      .filter((r) => r.lessons.length > 0);
  }, [data, q]);

  const stateOf = (lesson: CourseLesson): LessonState =>
    lesson.is_completed ? 'done' : lesson.is_locked ? 'locked' : lesson._id === next?._id ? 'current' : 'open';

  if (levelsLoading) return <MapSkeleton />;

  return (
    <div className="container py-8 sm:py-10">
      <PageHeader
        icon={<MapIcon />}
        title={languageName ? t('title', { language: languageName }) : t('titleNoLanguage')}
        description={t('subtitle')}
      >
        {levels.length > 1 && (
          <div role="group" aria-label={t('map.levelsLabel')} className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4">
            {levels.map((l) => (
              <Chip key={l.tree._id} selected={selected?.tree._id === l.tree._id} onClick={() => setSelectedId(l.tree._id)}>
                <span dir="ltr" className="font-bold">
                  {l.level.abbreviation}
                </span>
                <span className="hidden sm:inline">{levelName(l.level.abbreviation)}</span>
                {userLevel?.tree._id === l.tree._id && (
                  <span className="text-[10px] font-bold uppercase opacity-80">· {t('map.yourLevel')}</span>
                )}
              </Chip>
            ))}
          </div>
        )}
      </PageHeader>

      {isError || tree.isError ? (
        <EmptyState icon={<MapIcon />} title={t('map.error')} />
      ) : !selected ? (
        <EmptyState icon={<MapIcon />} title={t('map.noCourseTitle', { language: languageName })} description={t('map.noCourseBody')} />
      ) : tree.isLoading || !data ? (
        <div className="space-y-4">
          <Skeleton className="h-36 rounded-3xl" />
          <Skeleton className="h-64 rounded-2xl" />
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
          <div className="min-w-0 space-y-5">
            <div className="relative">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('map.search')}
                aria-label={t('map.search')}
                className="h-11 ps-9"
              />
            </div>
            {rows.length === 0 ? (
              <EmptyState
                compact
                icon={<Search />}
                title={t('map.searchEmpty', { query })}
                action={
                  <button type="button" onClick={() => setQuery('')} className={buttonVariants({ variant: 'outline' })}>
                    {t('map.clearSearch')}
                  </button>
                }
              />
            ) : (
              rows.map(({ row, lessons }, i) => (
                <ChapterCard
                  key={row._id}
                  row={row}
                  number={data.rows.indexOf(row) + 1}
                  lessons={lessons}
                  stateOf={stateOf}
                  // Open: the chapter with the next lesson, every chapter while searching, else the first.
                  defaultOpen={!!q || lessons.some((l) => l._id === next?._id) || (!next && i === 0)}
                />
              ))
            )}
          </div>

          <aside className="order-first lg:order-none">
            <div className="lg:sticky lg:top-24">
              <LevelSummary level={selected} completed={data.completed} total={data.total} next={next} levels={levels} onPickLevel={setSelectedId} levelName={levelName} />
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

function LevelSummary({
  level,
  completed,
  total,
  next,
  levels,
  onPickLevel,
  levelName,
}: {
  level: CourseLevel;
  completed: number;
  total: number;
  next: CourseLesson | null;
  levels: CourseLevel[];
  onPickLevel: (treeId: string) => void;
  levelName: (code: string) => string;
}) {
  const t = useTranslations('course.map');
  const percent = total > 0 ? (completed / total) * 100 : 0;
  const code = level.level.abbreviation;
  const after = levels[levels.findIndex((l) => l.tree._id === level.tree._id) + 1];

  return (
    <section className="rounded-3xl bg-cinema p-6 text-cinema-foreground shadow-lift" aria-label={t('progressLabel')}>
      <div className="flex items-center gap-4">
        <ProgressRing value={percent} label={t('progressLabel')} size={84} stroke={8} tone={next ? 'reward' : 'success'} className="[&_circle:first-child]:stroke-white/10">
          <span className="text-lg font-extrabold" dir="ltr">
            {code}
          </span>
        </ProgressRing>
        <div className="min-w-0">
          <p className="font-semibold">{levelName(code)}</p>
          <p className="text-sm text-white/70">{t('lessonsDone', { done: completed, total })}</p>
        </div>
      </div>
      {next ? (
        <>
          <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-reward">{t('status.current')}</p>
          <p className="mt-1 font-semibold" dir="auto">
            {next.name}
          </p>
          <Link href={`/lesson/${next._id}/study`} className={buttonVariants({ size: 'lg', className: 'mt-4 w-full shadow-glow' })}>
            {completed === 0 ? t('startLevel', { level: code }) : t('continue')}
            <ArrowRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
          </Link>
        </>
      ) : (
        <>
          <p className="mt-5 flex items-center gap-2 font-semibold text-reward">
            <Trophy className="h-5 w-5" aria-hidden />
            {t('levelDone')}
          </p>
          <p className="mt-1 text-sm text-white/70">{t('levelDoneBody', { level: code })}</p>
          {after && (
            <button type="button" onClick={() => onPickLevel(after.tree._id)} className={buttonVariants({ size: 'lg', className: 'mt-4 w-full' })}>
              {t('nextLevel', { level: after.level.abbreviation })}
            </button>
          )}
        </>
      )}
      {total > 0 && <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-reward transition-[width] duration-700" style={{ width: `${percent}%` }} />
      </div>}
    </section>
  );
}

function ChapterCard({
  row,
  number,
  lessons,
  stateOf,
  defaultOpen,
}: {
  row: TreeRowWithProgress;
  number: number;
  lessons: CourseLesson[];
  stateOf: (l: CourseLesson) => LessonState;
  defaultOpen: boolean;
}) {
  const t = useTranslations('course.map');
  const [open, setOpen] = useState(defaultOpen);
  useEffect(() => setOpen(defaultOpen), [defaultOpen]);
  const done = row.tree_nodes.filter((n) => n.is_completed).length;
  const total = row.tree_nodes.length;
  const complete = total > 0 && done === total;
  const panelId = `chapter-${row._id}`;

  return (
    <section className={cn('overflow-hidden rounded-2xl border bg-card shadow-soft', complete && 'border-success/30')}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center gap-4 p-5 text-start transition-colors hover:bg-muted/40"
      >
        <span
          className={cn(
            'grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-lg font-extrabold',
            complete ? 'bg-success text-success-foreground' : 'bg-primary/10 text-primary'
          )}
          aria-hidden
        >
          {complete ? <Check className="h-6 w-6" strokeWidth={3} /> : number}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold text-muted-foreground">{t('chapter', { number })}</span>
          <span className="block truncate text-lg font-semibold" dir="auto">
            {row.name}
          </span>
          {row.description && (
            <span className="mt-0.5 line-clamp-1 block text-sm text-muted-foreground" dir="auto">
              {row.description}
            </span>
          )}
          <span className="mt-2 flex items-center gap-3">
            <ProgressBar value={total ? (done / total) * 100 : 0} label={t('chapterProgress', { done, total })} tone={complete ? 'success' : 'primary'} size="sm" className="max-w-[12rem] flex-1" />
            <span className="text-xs font-medium tabular-nums text-muted-foreground">{t('chapterProgress', { done, total })}</span>
          </span>
        </span>
        <ChevronDown className={cn('h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200', open && 'rotate-180')} aria-hidden />
        <span className="sr-only">{open ? t('collapse') : t('expand')}</span>
      </button>

      {open && (
        <ol id={panelId} className="animate-fade-in border-t px-3 py-3 sm:px-4">
          {lessons.map((lesson, i) => (
            <LessonRow key={lesson._id} lesson={lesson} state={stateOf(lesson)} last={i === lessons.length - 1} />
          ))}
        </ol>
      )}
    </section>
  );
}

function LessonRow({ lesson, state, last }: { lesson: CourseLesson; state: LessonState; last: boolean }) {
  const t = useTranslations('course.map');
  const minutes = lessonMinutes(lesson);
  const checkpoint = lesson.kind === 'checkpoint';
  const started = lesson.completed_cards > 0;

  const marker = (
    <span className="relative flex w-10 shrink-0 justify-center self-stretch" aria-hidden>
      {!last && <span className={cn('absolute top-11 bottom-[-0.75rem] w-0.5', state === 'done' ? 'bg-success/40' : 'bg-border')} />}
      <span
        className={cn(
          'relative z-10 mt-1 grid h-10 w-10 place-items-center rounded-full border-2 transition-all',
          state === 'done' && 'border-success bg-success text-success-foreground',
          state === 'current' && 'border-primary bg-primary text-primary-foreground shadow-glow ring-4 ring-primary/15',
          state === 'open' && 'border-border bg-card text-muted-foreground',
          state === 'locked' && 'border-dashed border-border bg-muted text-muted-foreground'
        )}
      >
        {state === 'done' ? (
          <Check className="h-5 w-5" strokeWidth={3} />
        ) : state === 'locked' ? (
          <Lock className="h-4 w-4" />
        ) : checkpoint ? (
          <ClipboardCheck className="h-5 w-5" />
        ) : state === 'current' ? (
          <Play className="h-4 w-4 translate-x-px fill-current rtl:-scale-x-100" />
        ) : (
          <span className="text-sm font-bold">{lesson.number}</span>
        )}
      </span>
    </span>
  );

  const body = (
    <>
      {marker}
      <span className="min-w-0 flex-1 py-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className={cn('font-semibold', state === 'locked' && 'text-muted-foreground')} dir="auto">
            {lesson.name}
          </span>
          {checkpoint && <Badge variant="reward">{t('checkpoint')}</Badge>}
          {state === 'current' && <Badge>{t('status.current')}</Badge>}
        </span>
        {lesson.learner_promise && (
          <span className="mt-0.5 line-clamp-2 block text-sm text-muted-foreground" dir="auto">
            {lesson.learner_promise}
          </span>
        )}
        <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span>{t('lessonNumber', { number: lesson.number })}</span>
          {minutes && <span>{t('minutes', { count: minutes })}</span>}
          {lesson.total_cards > 0 && <span className="tabular-nums">{t('cards', { done: lesson.completed_cards, total: lesson.total_cards })}</span>}
          <span className="sr-only">{t(`status.${state}`)}</span>
        </span>
      </span>
      <span
        className={cn(
          'hidden shrink-0 items-center gap-1.5 self-center rounded-lg px-3 py-1.5 text-sm font-semibold sm:inline-flex',
          state === 'current' && 'bg-primary text-primary-foreground',
          state === 'open' && 'text-primary',
          state === 'done' && 'text-muted-foreground'
        )}
        aria-hidden
      >
        {state === 'done' ? (
          <>
            <RotateCcw className="h-4 w-4" />
            {t('action.review')}
          </>
        ) : state === 'locked' ? null : started ? (
          t('action.continue')
        ) : (
          t('action.start')
        )}
      </span>
    </>
  );

  return (
    <li>
      {state === 'locked' ? (
        <div className="flex gap-3 rounded-xl p-2 opacity-70" title={t('lockedHint')}>
          {body}
        </div>
      ) : (
        <Link
          href={`/lesson/${lesson._id}/study`}
          className={cn('flex gap-3 rounded-xl p-2 transition-colors hover:bg-muted/60', state === 'current' && 'bg-primary/5 hover:bg-primary/10')}
        >
          {body}
        </Link>
      )}
    </li>
  );
}

function MapSkeleton() {
  return (
    <div className="container py-10" aria-busy="true">
      <Skeleton className="h-9 w-72 max-w-full" />
      <Skeleton className="mt-3 h-5 w-96 max-w-full" />
      <div className="mt-6 flex gap-2">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-9 w-20 rounded-full" />
        ))}
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-3xl" />
      </div>
    </div>
  );
}

