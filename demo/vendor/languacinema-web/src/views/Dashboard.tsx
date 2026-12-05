'use client';

import React, { useMemo } from 'react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Award, Clapperboard, Flame, Gamepad2, Layers, Map as MapIcon, Sparkles, Target, Trophy } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { AchievementName, useLearnerStats } from '@/contexts/RewardsContext';
import { api } from '@/lib/api';
import { isFeatureEnabled } from '@/lib/features';
import { lessonMinutes, useNextLesson } from '@/lib/course/useCourse';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProgressBar, ProgressRing } from '@/components/ui/Progress';
import { Skeleton } from '@/components/ui/Skeleton';
import { Badge } from '@/components/ui/Badge';
import type { AchievementProgress, LearnerStats } from '@/types/progress';

const greetingKey = (hour: number) => (hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening');

/** The learner's home: what to do next, today's progress, practice, and what's close to unlocking. */
export const Dashboard: React.FC = () => {
  const t = useTranslations('dashboard');
  const { user } = useAuth();
  const stats = useLearnerStats();

  const name = user?.name?.split(' ')[0];
  const s = stats.data;
  const studiedToday = (s?.time_today_seconds ?? 0) > 0;
  const subtitle = !s
    ? t('subtitle.continue')
    : s.daily_goal_percentage >= 100
      ? t('subtitle.goalDone')
      : s.streak > 0 && !studiedToday
        ? t('subtitle.keepStreak', { count: s.streak })
        : s.xp_total === 0
          ? t('subtitle.start')
          : t('subtitle.continue');

  return (
    <div className="container py-8 sm:py-10">
      <header className="mb-8 animate-fade-up">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {name ? t(`greeting.${greetingKey(new Date().getHours())}`, { name }) : t('greeting.noName')}
        </h1>
        <p className="mt-1.5 text-muted-foreground">{subtitle}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <ContinueCard />
          {stats.isLoading ? (
            <div className="grid gap-4 sm:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-36 rounded-2xl" />
              ))}
            </div>
          ) : s ? (
            <TodayRow stats={s} />
          ) : (
            <p className="rounded-2xl border border-dashed p-4 text-sm text-muted-foreground">{t('error')}</p>
          )}
          <PracticeRow />
        </div>
        <aside className="space-y-6">
          <NextAchievements />
        </aside>
      </div>
    </div>
  );
};

function ContinueCard() {
  const t = useTranslations('dashboard.continue');
  const { level, next, completed, total, isLoading } = useNextLesson();

  if (isLoading) return <Skeleton className="h-56 rounded-3xl" />;

  const levelName = level ? level.level.abbreviation : '';
  const shell = 'relative overflow-hidden rounded-3xl bg-cinema p-6 text-cinema-foreground shadow-lift sm:p-8';
  const glow = (
    <div
      className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-primary/40 blur-3xl"
      aria-hidden
    />
  );

  if (!level) {
    return (
      <section className={shell}>
        {glow}
        <div className="relative">
          <MapIcon className="h-8 w-8 text-reward" aria-hidden />
          <h2 className="mt-4 text-2xl font-bold">{t('noCourseTitle')}</h2>
          <p className="mt-1 text-white/70">{t('noCourseBody')}</p>
          <Link href="/stories" className={buttonVariants({ size: 'lg', className: 'mt-6' })}>
            {t('noCourseButton')}
            <ArrowRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
      </section>
    );
  }

  if (!next) {
    return (
      <section className={shell}>
        {glow}
        <div className="relative">
          <Trophy className="h-9 w-9 text-reward" aria-hidden />
          <h2 className="mt-4 text-2xl font-bold">{t('doneTitle', { level: levelName })}</h2>
          <p className="mt-1 text-white/70">{t('doneBody')}</p>
          <Link href="/stories" className={buttonVariants({ size: 'lg', className: 'mt-6' })}>
            {t('doneButton')}
          </Link>
        </div>
      </section>
    );
  }

  const started = next.attempts > 0 || next.completed_cards > 0;
  const minutes = lessonMinutes(next);
  const percent = total > 0 ? (completed / total) * 100 : 0;
  return (
    <section className={shell} aria-labelledby="continue-title">
      {glow}
      <div className="relative">
        <p className="text-sm font-semibold text-reward">
          {completed === 0 ? t('eyebrowStart', { level: levelName }) : t('eyebrow', { level: levelName })}
          <span className="text-white/60"> · {next.row.name}</span>
        </p>
        <h2 id="continue-title" className="mt-3 text-2xl font-bold leading-tight sm:text-3xl" dir="auto">
          {next.name}
        </h2>
        {next.learner_promise && (
          <p className="mt-2 max-w-xl text-white/75" dir="auto">
            {next.learner_promise}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-white/70">
          <Badge variant="dark">{t('lessonOf', { number: next.number, total })}</Badge>
          {next.kind === 'checkpoint' && <Badge variant="dark">{t('checkpoint')}</Badge>}
          {minutes && <Badge variant="dark">{t('minutes', { count: minutes })}</Badge>}
        </div>
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
          <Link href={`/lesson/${next._id}/study`} className={buttonVariants({ size: 'lg', className: 'shadow-glow sm:min-w-48' })}>
            {started ? t('resume') : t('start')}
            <ArrowRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
          </Link>
          <div className="flex-1 sm:max-w-xs">
            <p className="mb-1.5 text-xs text-white/60">{t('levelProgress', { done: completed, total })}</p>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-reward transition-[width] duration-700" style={{ width: `${percent}%` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TodayRow({ stats }: { stats: LearnerStats }) {
  const t = useTranslations('dashboard.today');
  const locale = useLocale();
  const format = useFormatter();
  const goalDone = stats.daily_goal_percentage >= 100;
  const weekday = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: 'narrow', timeZone: 'UTC' }), [locale]);

  return (
    <section aria-label={t('title')} className="grid gap-4 sm:grid-cols-3">
      <Card className="flex items-center gap-4 p-5">
        <ProgressRing value={stats.daily_goal_percentage} label={t('goal')} tone={goalDone ? 'success' : 'primary'} size={76} stroke={8}>
          {goalDone ? <Target className="h-6 w-6 text-success" aria-hidden /> : <span className="text-sm font-bold tabular-nums">{stats.daily_goal_percentage}%</span>}
        </ProgressRing>
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{t('goal')}</p>
          <p className="text-lg font-bold tabular-nums">{t('goalValue', { done: stats.daily_goal_progress, goal: stats.daily_goal })}</p>
          <p className={cn('text-xs', goalDone ? 'font-medium text-success' : 'text-muted-foreground')}>
            {goalDone ? t('goalDone') : t('goalLeft', { count: Math.max(0, stats.daily_goal - stats.daily_goal_progress) })}
          </p>
        </div>
      </Card>

      <Card className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">{t('streak')}</p>
            <p className="text-lg font-bold">{t('streakValue', { count: stats.streak })}</p>
          </div>
          <span
            className={cn(
              'grid h-10 w-10 place-items-center rounded-xl',
              stats.time_today_seconds > 0 ? 'bg-streak/10 text-streak' : 'bg-muted text-muted-foreground'
            )}
            aria-hidden
          >
            <Flame className={cn('h-5 w-5', stats.time_today_seconds > 0 && 'animate-flame')} />
          </span>
        </div>
        <ol className="mt-4 flex justify-between gap-1" aria-label={t('streak')}>
          {stats.week.map((d) => {
            const date = new Date(`${d.date}T12:00:00Z`);
            return (
              <li key={d.date} className="flex flex-col items-center gap-1">
                <span
                  className={cn('h-2.5 w-2.5 rounded-full', d.active ? 'bg-streak' : 'bg-muted')}
                  title={format.dateTime(date, { weekday: 'long', timeZone: 'UTC' })}
                />
                <span className="text-[10px] font-medium text-muted-foreground" aria-hidden>
                  {weekday.format(date)}
                </span>
                <span className="sr-only">
                  {format.dateTime(date, { weekday: 'long', timeZone: 'UTC' })}: {d.active ? '✓' : '—'}
                </span>
              </li>
            );
          })}
        </ol>
        {stats.best_streak > stats.streak && <p className="mt-2 text-xs text-muted-foreground">{t('best', { count: stats.best_streak })}</p>}
      </Card>

      <Card className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">{t('xp')}</p>
            <p className="text-lg font-bold tabular-nums">{format.number(stats.xp_total)}</p>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-reward/15 text-reward-ink" aria-hidden>
            <Sparkles className="h-5 w-5" />
          </span>
        </div>
        <div className="mt-4 space-y-1 text-sm">
          <p className="font-medium text-reward-ink">{t('xpToday', { count: format.number(stats.xp_today) })}</p>
          <p className="text-muted-foreground">{t('xpWeek', { count: format.number(stats.xp_week) })}</p>
        </div>
      </Card>
    </section>
  );
}

function PracticeRow() {
  const t = useTranslations('dashboard.practice');
  const due = useQuery({ queryKey: ['reviews-due'], queryFn: async () => (await api.getReviewsDue()).data ?? null, enabled: isFeatureEnabled('decks') });
  const dueCount = due.data?.reviews_due ?? 0;
  const hasCards = (due.data?.total_cards ?? 0) > 0;
  const watchHref = isFeatureEnabled('movies') ? '/movies' : isFeatureEnabled('youtube') ? '/youtube' : isFeatureEnabled('novels') ? '/novels' : null;

  const tiles: { key: string; icon: React.ReactNode; tone: string; title: string; body: string; href: string; cta: string; highlight?: boolean }[] = [];
  if (isFeatureEnabled('decks'))
    tiles.push({
      key: 'review',
      icon: <Layers />,
      tone: 'bg-primary/10 text-primary',
      title: t('reviewTitle'),
      body: hasCards ? t('reviewDue', { count: dueCount }) : t('reviewEmpty'),
      href: '/decks',
      cta: dueCount > 0 ? t('reviewButton') : t('reviewOpen'),
      highlight: dueCount > 0,
    });
  if (isFeatureEnabled('games'))
    tiles.push({ key: 'games', icon: <Gamepad2 />, tone: 'bg-success/10 text-success', title: t('gamesTitle'), body: t('gamesBody'), href: '/games', cta: t('gamesButton') });
  if (watchHref)
    tiles.push({ key: 'watch', icon: <Clapperboard />, tone: 'bg-streak/10 text-streak', title: t('watchTitle'), body: t('watchBody'), href: watchHref, cta: t('watchButton') });
  if (tiles.length === 0) return null;

  return (
    <section aria-labelledby="practice-title">
      <h2 id="practice-title" className="mb-3 text-lg font-semibold tracking-tight">
        {t('title')}
      </h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {tiles.map((tile) => (
          <Link key={tile.key} href={tile.href} className="group rounded-2xl focus-visible:outline-none">
            <Card interactive className={cn('flex h-full flex-col p-5 group-focus-visible:ring-2 group-focus-visible:ring-ring', tile.highlight && 'border-primary/40')}>
              <span className={cn('grid h-10 w-10 place-items-center rounded-xl [&_svg]:h-5 [&_svg]:w-5', tile.tone)} aria-hidden>
                {tile.icon}
              </span>
              <h3 className="mt-3 font-semibold">{tile.title}</h3>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{tile.body}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                {tile.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden />
              </span>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}

function NextAchievements() {
  const t = useTranslations('dashboard.achievements');
  const q = useQuery({ queryKey: ['achievements'], queryFn: async () => (await api.getAchievements()).data?.achievements ?? [] });

  // The closest locked tier of each family, nearest first.
  const next = useMemo(() => {
    const byFamily = new Map<string, AchievementProgress>();
    for (const a of q.data ?? []) if (!a.unlocked_at && !byFamily.has(a.family)) byFamily.set(a.family, a);
    return [...byFamily.values()].sort((a, b) => b.value / b.threshold - a.value / a.threshold).slice(0, 4);
  }, [q.data]);

  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-semibold">
          <Award className="h-5 w-5 text-reward-ink" aria-hidden />
          {t('title')}
        </h2>
        <Link href="/profile" className="text-sm font-medium text-primary hover:underline">
          {t('seeAll')}
        </Link>
      </div>
      {q.isLoading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-10" />
          ))}
        </div>
      ) : next.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t('allDone')}</p>
      ) : (
        <ul className="space-y-4">
          {next.map((a) => (
            <li key={a.key}>
              <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                <span className="font-medium">
                  <AchievementName family={a.family} threshold={a.threshold} withGoal={false} />
                </span>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{t('progress', { value: Math.min(a.value, a.threshold), threshold: a.threshold })}</span>
              </div>
              <ProgressBar value={(a.value / a.threshold) * 100} label={a.key} tone="reward" size="sm" />
              <p className="mt-1 text-xs text-muted-foreground">
                <GoalText family={a.family} threshold={a.threshold} />
              </p>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

function GoalText({ family, threshold }: { family: string; threshold: number }) {
  const t = useTranslations('progress.achievements');
  const key = family as 'first_steps';
  return t.has(`${key}.goal`) ? <>{t(`${key}.goal`, { count: threshold, hours: Math.round(threshold / 60) })}</> : null;
}
