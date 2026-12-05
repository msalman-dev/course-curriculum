'use client';

import React, { useEffect, useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { Crown, Flame, Medal, Sparkles, Target, TrendingUp, Trophy } from 'lucide-react';
import { api } from '@/lib/api';
import { CEFR_LEVELS, isCefr } from '@/lib/learnerLabels';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/Card';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Skeleton } from '@/components/ui/Skeleton';
import type { Level } from '@/types';

export interface ActivityDay {
  date: string; // YYYY-MM-DD (UTC day)
  time_spent: number;
  has_activity: boolean;
}

/** History to fetch: enough for four past weeks plus the current one (at most 35 days). */
export const ACTIVITY_DAYS = 35;

const utcDay = (key: string) => new Date(`${key}T00:00:00Z`);

/**
 * The calendar's cells, oldest first: four past weeks plus the current one, aligned so each
 * day sits under its weekday (Sunday first); days after today are empty.
 */
export function calendarCells(history: ActivityDay[]): (ActivityDay | null)[] {
  const days = [...history].sort((a, b) => a.date.localeCompare(b.date));
  const today = days[days.length - 1];
  if (!today) return [];
  const weekday = utcDay(today.date).getUTCDay();
  const shown = days.slice(-(28 + weekday + 1));
  return [...shown, ...Array.from({ length: 6 - weekday }, () => null)];
}

function SidebarCard({ icon, title, children, action }: { icon: React.ReactNode; title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-semibold [&_svg]:h-5 [&_svg]:w-5">
          {icon}
          {title}
        </h2>
        {action}
      </div>
      {children}
    </Card>
  );
}

export function ActivityCard({ history, streak, goal, done }: { history: ActivityDay[] | null; streak: number; goal: number; done: number }) {
  const t = useTranslations('decks.sidebar');
  const format = useFormatter();
  const cells = history ? calendarCells(history) : [];
  return (
    <SidebarCard icon={<Flame className="text-streak" />} title={t('activity')}>
      {!history ? (
        <Skeleton className="h-40 rounded-xl" />
      ) : (
        <>
          <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
            {Array.from({ length: 7 }, (_, i) => (
              // 7 January 2024 was a Sunday.
              <span key={i} className="py-1 font-medium text-muted-foreground" aria-hidden>
                {format.dateTime(new Date(Date.UTC(2024, 0, 7 + i)), { weekday: 'narrow', timeZone: 'UTC' })}
              </span>
            ))}
            {cells.map((day, i) => {
              if (!day) return <span key={`empty-${i}`} className="aspect-square" aria-hidden />;
              const minutes = Math.round(day.time_spent / 60);
              const level = !day.has_activity ? 0 : day.time_spent >= 1800 ? 3 : day.time_spent >= 600 ? 2 : 1;
              const label = t('activityDay', { date: format.dateTime(utcDay(day.date), { dateStyle: 'medium', timeZone: 'UTC' }), minutes });
              return (
                <span
                  key={day.date}
                  title={label}
                  aria-label={label}
                  role="img"
                  className={cn(
                    'grid aspect-square place-items-center rounded-md tabular-nums',
                    level === 0 && 'bg-muted text-muted-foreground',
                    level === 1 && 'bg-success/25 text-success',
                    level === 2 && 'bg-success/60 text-success-foreground',
                    level === 3 && 'bg-success text-success-foreground',
                    i === cells.length - 1 - cells.filter((c) => c === null).length && 'ring-2 ring-primary ring-offset-1 ring-offset-card'
                  )}
                >
                  {format.dateTime(utcDay(day.date), { day: 'numeric', timeZone: 'UTC' })}
                </span>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-sm">
            <span className="flex items-center gap-1.5 font-medium">
              <Flame className="h-4 w-4 text-streak" aria-hidden />
              {t('streak', { count: streak })}
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Target className="h-4 w-4 text-primary" aria-hidden />
              {t('dailyGoal', { done, goal })}
            </span>
          </div>
        </>
      )}
    </SidebarCard>
  );
}

/** The learner's level; the CEFR ladder only for CEFR levels. */
export function LevelCard({ level }: { level: Level | null }) {
  const t = useTranslations('decks.sidebar');
  if (!level) return null;
  const code = level.abbreviation?.toUpperCase();
  const cefr = isCefr(code);
  const index = cefr ? CEFR_LEVELS.indexOf(code) : -1;
  return (
    <SidebarCard icon={<TrendingUp className="text-success" />} title={t('level')}>
      <div className="flex items-baseline gap-3">
        <span dir="ltr" className="text-3xl font-bold text-primary">
          {level.abbreviation}
        </span>
        <span className="text-sm text-muted-foreground">
          <bdi>{level.name}</bdi>
        </span>
      </div>
      {cefr && (
        <div className="mt-4">
          <div dir="ltr" className="flex gap-1" role="img" aria-label={t('levelOf', { level: code, total: CEFR_LEVELS.length, position: index + 1 })}>
            {CEFR_LEVELS.map((l, i) => (
              <span key={l} className={cn('h-2 flex-1 rounded-full', i <= index ? 'bg-primary' : 'bg-muted')} />
            ))}
          </div>
          <div dir="ltr" className="mt-1.5 flex justify-between text-[11px] font-medium text-muted-foreground" aria-hidden>
            {CEFR_LEVELS.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </div>
      )}
    </SidebarCard>
  );
}

interface LeaderboardEntry {
  rank: number;
  _id: string;
  name: string;
  total_xp: number;
  active_days: number;
  is_current_user: boolean;
}

type Period = 'week' | 'month' | 'all';

/** XP ranking from the server's activity log (XP is awarded by the server). */
export function LeaderboardCard() {
  const t = useTranslations('decks.sidebar');
  const format = useFormatter();
  const [period, setPeriod] = useState<Period>('week');
  const [data, setData] = useState<{ top: LeaderboardEntry[]; me: LeaderboardEntry | null } | null>(null);

  useEffect(() => {
    let live = true;
    setData(null);
    api
      .getLeaderboard({ limit: 5, period })
      .then((res) => live && setData({ top: res.data?.leaderboard ?? [], me: res.data?.current_user ?? null }))
      .catch(() => live && setData({ top: [], me: null }));
    return () => {
      live = false;
    };
  }, [period]);

  const row = (entry: LeaderboardEntry) => (
    <li
      key={entry._id}
      className={cn('flex items-center gap-3 rounded-xl px-2.5 py-2', entry.is_current_user ? 'bg-primary/10 ring-1 ring-inset ring-primary/25' : '')}
    >
      <span className="grid h-7 w-7 shrink-0 place-items-center" aria-label={t('rank', { rank: entry.rank })}>
        {entry.rank === 1 ? (
          <Crown className="h-5 w-5 text-reward-ink" aria-hidden />
        ) : entry.rank <= 3 ? (
          <Medal className={cn('h-5 w-5', entry.rank === 2 ? 'text-muted-foreground' : 'text-warning-ink')} aria-hidden />
        ) : (
          <span className="text-sm font-bold tabular-nums text-muted-foreground" aria-hidden>
            {format.number(entry.rank)}
          </span>
        )}
      </span>
      <div className="min-w-0 flex-1">
        <p className={cn('truncate text-sm font-medium', entry.is_current_user && 'text-primary')}>
          {entry.is_current_user ? t('you') : <bdi>{entry.name}</bdi>}
        </p>
        <p className="text-xs text-muted-foreground">{t('activeDays', { count: entry.active_days })}</p>
      </div>
      <span className="flex shrink-0 items-center gap-1 text-sm font-semibold tabular-nums">
        <Sparkles className="h-3.5 w-3.5 text-reward-ink" aria-hidden />
        {t('xp', { count: entry.total_xp })}
      </span>
    </li>
  );

  const meShown = data?.top.some((e) => e.is_current_user);
  return (
    <SidebarCard icon={<Trophy className="text-reward-ink" />} title={t('leaderboard')}>
      <SegmentedControl
        size="sm"
        label={t('period.label')}
        value={period}
        onChange={setPeriod}
        options={[
          { value: 'week', label: t('period.week') },
          { value: 'month', label: t('period.month') },
          { value: 'all', label: t('period.all') },
        ]}
        className="mb-3 w-full"
      />
      {!data ? (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-11 rounded-xl" />
          ))}
        </div>
      ) : data.top.length === 0 ? (
        <p className="py-4 text-center text-sm text-muted-foreground">{t('noActivity')}</p>
      ) : (
        <ol className="space-y-1">
          {data.top.map(row)}
          {!meShown && data.me && data.me.total_xp > 0 && (
            <>
              <li aria-hidden className="py-0.5 text-center text-xs text-muted-foreground">
                ···
              </li>
              {row(data.me)}
            </>
          )}
        </ol>
      )}
      {data && !meShown && (!data.me || data.me.total_xp === 0) && data.top.length > 0 && (
        <p className="mt-3 text-center text-xs text-muted-foreground">{t('joinBoard')}</p>
      )}
    </SidebarCard>
  );
}
