'use client';

import React, { useMemo } from 'react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { useQuery } from '@tanstack/react-query';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Gamepad2,
  Lock,
  Pencil,
  Repeat,
  Sparkles,
  Target,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useLearnerStats } from '@/contexts/RewardsContext';
import { displayLanguageName } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/Progress';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatTile } from '@/components/ui/StatTile';
import type { AchievementProgress } from '@/types/progress';

const FAMILY_ICONS: Record<string, LucideIcon> = {
  first_steps: BookOpen,
  checkpoints: Target,
  streak: Flame,
  words: Sparkles,
  reviews: Repeat,
  time: Clock,
  xp: Trophy,
  games: Gamepad2,
};

/** The learner's progress at a glance: identity, lifetime numbers, recent activity, achievements. */
export const Profile: React.FC = () => {
  const t = useTranslations('dashboard.profile');
  const locale = useLocale();
  const format = useFormatter();
  const { user } = useAuth();
  const stats = useLearnerStats();
  const achievements = useQuery({ queryKey: ['achievements'], queryFn: async () => (await api.getAchievements()).data?.achievements ?? [] });
  const history = useQuery({ queryKey: ['activity-history', 84], queryFn: async () => (await api.getActivityHistory(84)).data ?? [] });

  const name = user?.name || t('noName');
  const target = user?.target_language;
  const source = user?.source_language;
  const s = stats.data;
  const hours = Math.floor((s?.minutes_total ?? 0) / 60);
  const minutes = (s?.minutes_total ?? 0) % 60;
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => [...w][0])
    .join('')
    .toUpperCase();

  return (
    <div className="container max-w-5xl py-8 sm:py-10">
      {/* Identity */}
      <section className="relative overflow-hidden rounded-3xl bg-cinema p-6 text-cinema-foreground shadow-lift sm:p-8">
        <div className="pointer-events-none absolute -end-20 -top-24 h-72 w-72 rounded-full bg-primary/40 blur-3xl" aria-hidden />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-primary text-2xl font-bold text-primary-foreground ring-4 ring-white/10" aria-hidden>
            {initials || '·'}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-2xl font-bold sm:text-3xl">{name}</h1>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/70">
              {target && (
                <span>
                  {t('learning', {
                    language: displayLanguageName(locale, target.abbreviation, target.name),
                    level: user?.level?.abbreviation ?? '—',
                  })}
                </span>
              )}
              {source && <span>{t('speaks', { language: displayLanguageName(locale, source.abbreviation, source.name) })}</span>}
              {user?.createdAt && <span>{t('memberSince', { date: format.dateTime(new Date(user.createdAt), { month: 'long', year: 'numeric' }) })}</span>}
            </div>
          </div>
          <Link href="/settings" className={buttonVariants({ variant: 'inverse', size: 'sm' })}>
            <Pencil className="h-4 w-4" aria-hidden />
            {t('edit')}
          </Link>
        </div>
      </section>

      {/* Numbers */}
      <section className="mt-8" aria-labelledby="stats-title">
        <h2 id="stats-title" className="mb-4 text-lg font-semibold tracking-tight">
          {t('statsTitle')}
        </h2>
        {stats.isLoading || !s ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-20 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <StatTile icon={<Flame />} tone="streak" label={t('stats.streak')} value={t('days', { count: s.streak })} />
            <StatTile icon={<Award />} tone="streak" label={t('stats.best')} value={t('days', { count: s.best_streak })} />
            <StatTile icon={<Sparkles />} tone="reward" label={t('stats.xp')} value={format.number(s.xp_total)} />
            <StatTile icon={<BookOpen />} tone="success" label={t('stats.words')} value={format.number(s.words_learned)} />
            <StatTile icon={<CheckCircle2 />} tone="primary" label={t('stats.lessons')} value={format.number(s.lessons_completed)} />
            <StatTile icon={<Clock />} tone="info" label={t('stats.time')} value={t('hours', { hours, minutes })} />
          </div>
        )}
      </section>

      {/* Activity */}
      <section className="mt-8">
        <Card className="p-5 sm:p-6">
          <h2 className="mb-4 font-semibold">{t('activityTitle')}</h2>
          {history.isLoading ? <Skeleton className="h-28" /> : <ActivityCalendar days={history.data ?? []} />}
        </Card>
      </section>

      {/* Achievements */}
      <section id="achievements" className="mt-8 scroll-mt-24">
        <Achievements items={achievements.data ?? []} loading={achievements.isLoading} />
      </section>
    </div>
  );
};

/** 12 weeks × 7 days, oldest first; the shade follows minutes studied. */
function ActivityCalendar({ days }: { days: { date: string; time_spent: number }[] }) {
  const t = useTranslations('dashboard.profile');
  const format = useFormatter();
  const ordered = useMemo(() => [...days].reverse(), [days]);
  // Pad the start so columns line up with weekdays (Monday first).
  const first = ordered[0] ? new Date(`${ordered[0].date}T12:00:00Z`) : null;
  const pad = first ? (first.getUTCDay() + 6) % 7 : 0;
  const cells: ({ date: string; minutes: number } | null)[] = [...Array(pad).fill(null), ...ordered.map((d) => ({ date: d.date, minutes: Math.floor(d.time_spent / 60) }))];
  const shade = (m: number) => (m === 0 ? 'bg-muted' : m < 5 ? 'bg-success/30' : m < 15 ? 'bg-success/55' : m < 30 ? 'bg-success/80' : 'bg-success');

  return (
    <div>
      <div className="scrollbar-none overflow-x-auto">
        <div className="grid w-max grid-flow-col grid-rows-7 gap-1" dir="ltr">
          {cells.map((c, i) =>
            c ? (
              <span
                key={c.date}
                className={cn('h-3.5 w-3.5 rounded-[4px] sm:h-4 sm:w-4', shade(c.minutes))}
                title={t('activityLegend', { count: c.minutes, date: format.dateTime(new Date(`${c.date}T12:00:00Z`), { dateStyle: 'medium', timeZone: 'UTC' }) })}
              />
            ) : (
              <span key={`pad-${i}`} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            )
          )}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-end gap-1.5 text-xs text-muted-foreground" aria-hidden>
        {t('less')}
        {[0, 3, 10, 20, 40].map((m) => (
          <span key={m} className={cn('h-3 w-3 rounded-[3px]', shade(m))} />
        ))}
        {t('more')}
      </div>
    </div>
  );
}

function Achievements({ items, loading }: { items: AchievementProgress[]; loading: boolean }) {
  const t = useTranslations('dashboard.profile');
  const ta = useTranslations('progress.achievements');
  const tp = useTranslations('progress');
  const format = useFormatter();

  const families = useMemo(() => {
    const map = new Map<string, AchievementProgress[]>();
    for (const a of items) map.set(a.family, [...(map.get(a.family) ?? []), a]);
    return [...map.entries()];
  }, [items]);
  const unlocked = items.filter((a) => a.unlocked_at).length;

  return (
    <>
      <div className="mb-4 flex items-end justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-tight">{t('achievementsTitle')}</h2>
        {!loading && <p className="text-sm text-muted-foreground">{t('achievementsCount', { unlocked, total: items.length })}</p>}
      </div>
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-44 rounded-2xl" />
          ))}
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {families.map(([family, tiers]) => {
            const Icon = FAMILY_ICONS[family] ?? Award;
            const done = tiers.filter((a) => a.unlocked_at);
            const next = tiers.find((a) => !a.unlocked_at);
            const key = family as 'first_steps';
            const title = ta.has(`${key}.title`) ? ta(`${key}.title`) : family;
            const goal = (a: AchievementProgress) => (ta.has(`${key}.goal`) ? ta(`${key}.goal`, { count: a.threshold, hours: Math.round(a.threshold / 60) }) : String(a.threshold));
            const last = done[done.length - 1];
            return (
              <li key={family}>
                <Card className={cn('flex h-full flex-col p-5', done.length > 0 && 'border-reward/40')}>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        'grid h-12 w-12 place-items-center rounded-2xl',
                        done.length > 0 ? 'bg-reward/15 text-reward-ink' : 'bg-muted text-muted-foreground'
                      )}
                      aria-hidden
                    >
                      {done.length > 0 ? <Icon className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                    </span>
                    <span className="flex gap-1" aria-label={done.length > 0 ? tp('tier', { tier: done.length }) : t('locked')}>
                      {tiers.map((a) => (
                        <span key={a.key} className={cn('h-2 w-2 rounded-full', a.unlocked_at ? 'bg-reward' : 'bg-muted')} />
                      ))}
                    </span>
                  </div>
                  <h3 className="mt-3 font-semibold">{title}</h3>
                  <p className="text-sm text-muted-foreground">{last ? goal(last) : t('locked')}</p>
                  <div className="mt-auto pt-4">
                    {next ? (
                      <>
                        <ProgressBar value={(next.value / next.threshold) * 100} label={goal(next)} tone="reward" size="sm" />
                        <p className="mt-1.5 text-xs text-muted-foreground">
                          {t('nextTier', { goal: goal(next) })} · <span className="tabular-nums">{format.number(Math.min(next.value, next.threshold))}/{format.number(next.threshold)}</span>
                        </p>
                      </>
                    ) : (
                      <p className="text-xs font-semibold text-reward-ink">{t('maxed')}</p>
                    )}
                    {last?.unlocked_at && (
                      <p className="mt-1 text-xs text-muted-foreground">{t('unlockedOn', { date: format.dateTime(new Date(last.unlocked_at), { dateStyle: 'medium' }) })}</p>
                    )}
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
