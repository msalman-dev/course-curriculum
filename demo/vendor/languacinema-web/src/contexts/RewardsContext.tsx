'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { Award, Flame, Sparkles, Target } from 'lucide-react';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useFeedback } from '@/contexts/ExperienceContext';
import { cn } from '@/lib/utils';
import type { LearnerStats, SessionReport, SessionResult, UnlockedAchievement } from '@/types/progress';

export const LEARNER_STATS_KEY = ['learner-stats'] as const;

/** Streak, XP, daily goal and week for the signed-in learner (shared by header, dashboard, profile). */
export function useLearnerStats() {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: LEARNER_STATS_KEY,
    queryFn: async (): Promise<LearnerStats | null> => (await api.getDashboardStats()).data ?? null,
    enabled: isAuthenticated,
    staleTime: 60_000,
  });
}

/**
 * What gets announced after a session:
 *  - "all": XP, streak, goal and achievements (screens without their own summary)
 *  - "extras": daily goal and achievements only (the screen shows XP and streak itself)
 *  - "none": nothing (the screen shows everything)
 */
export type Announce = 'all' | 'extras' | 'none';

type Reward =
  | { id: number; kind: 'xp'; amount: number }
  | { id: number; kind: 'streak'; streak: number }
  | { id: number; kind: 'goal'; minutes: number }
  | { id: number; kind: 'achievement'; achievement: UnlockedAchievement };

interface RewardsContextValue {
  report: (session: SessionReport, announce?: Announce) => Promise<SessionResult | null>;
  announce: (result: SessionResult, announce?: Announce) => void;
}

const RewardsContext = createContext<RewardsContextValue | null>(null);

export function RewardsProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const feedback = useFeedback();
  const [queue, setQueue] = useState<Reward[]>([]);
  const nextId = useRef(1);

  const announce = useCallback(
    (result: SessionResult, mode: Announce) => {
      if (mode === 'none') return;
      const items: Reward[] = [];
      const id = () => nextId.current++;
      if (mode === 'all' && result.xp_awarded > 0) items.push({ id: id(), kind: 'xp', amount: result.xp_awarded });
      if (mode === 'all' && result.streak_extended) items.push({ id: id(), kind: 'streak', streak: result.streak });
      if (result.goal_reached_now) items.push({ id: id(), kind: 'goal', minutes: result.daily_goal_progress });
      for (const a of result.achievements_unlocked) items.push({ id: id(), kind: 'achievement', achievement: a });
      if (items.length === 0) return;
      setQueue((q) => [...q, ...items]);
      // One sound for the biggest moment, so several rewards don't stack noise.
      if (result.achievements_unlocked.length > 0 || result.goal_reached_now) feedback.celebrate();
      else if (mode === 'all' && result.streak_extended) feedback.celebrate({ confetti: false, sound: 'streak' });
      else if (mode === 'all') feedback.xp();
    },
    [feedback]
  );

  const report = useCallback(
    async (session: SessionReport, mode: Announce = 'all') => {
      if (session.time_spent <= 0) return null;
      try {
        const res = await api.recordActivity({ ...session, time_spent: Math.round(session.time_spent) });
        void queryClient.invalidateQueries({ queryKey: LEARNER_STATS_KEY });
        if (res.data) announce(res.data, mode);
        return res.data ?? null;
      } catch {
        // Progress is saved best-effort; the lesson itself already finished.
        return null;
      }
    },
    [announce, queryClient]
  );

  /** Announces a result the server already recorded (the learning engine's sessions) and refreshes the totals. */
  const announceRecorded = useCallback(
    (result: SessionResult, mode: Announce = 'all') => {
      void queryClient.invalidateQueries({ queryKey: LEARNER_STATS_KEY });
      announce(result, mode);
    },
    [announce, queryClient]
  );

  const dismiss = useCallback((id: number) => setQueue((q) => q.filter((r) => r.id !== id)), []);

  return (
    <RewardsContext.Provider value={{ report, announce: announceRecorded }}>
      {children}
      <RewardStack rewards={queue} onDismiss={dismiss} />
    </RewardsContext.Provider>
  );
}

export function useReportSession() {
  const ctx = useContext(RewardsContext);
  if (!ctx) throw new Error('useReportSession must be used within RewardsProvider');
  return ctx.report;
}

/**
 * For sessions whose rewards the server records itself (the learning engine): announce the server's result
 * (daily goal, achievements) and refresh the header totals. Never reports counts.
 */
export function useAnnounceRewards() {
  const ctx = useContext(RewardsContext);
  if (!ctx) throw new Error('useAnnounceRewards must be used within RewardsProvider');
  return ctx.announce;
}

/** Reward cards, top center, one after another. */
function RewardStack({ rewards, onDismiss }: { rewards: Reward[]; onDismiss: (id: number) => void }) {
  const visible = rewards.slice(0, 3);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-[90] flex flex-col items-center gap-2 px-4" aria-live="polite">
      {visible.map((r, i) => (
        <RewardCard key={r.id} reward={r} delay={i * 350} onDone={() => onDismiss(r.id)} />
      ))}
    </div>
  );
}

function RewardCard({ reward, delay, onDone }: { reward: Reward; delay: number; onDone: () => void }) {
  const t = useTranslations('progress');
  const [shown, setShown] = useState(delay === 0);
  useEffect(() => {
    const show = setTimeout(() => setShown(true), delay);
    const hide = setTimeout(onDone, delay + (reward.kind === 'achievement' ? 4200 : 3000));
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [delay, onDone, reward.kind]);
  if (!shown) return null;

  const { icon, tone, title, body } = (() => {
    switch (reward.kind) {
      case 'xp':
        return { icon: <Sparkles />, tone: 'bg-reward text-reward-foreground', title: t('xpGained', { count: reward.amount }), body: null };
      case 'streak':
        return {
          icon: <Flame />,
          tone: 'bg-streak text-streak-foreground',
          title: reward.streak <= 1 ? t('streakStarted') : t('streakGrew', { count: reward.streak }),
          body: t('streakKeepGoing'),
        };
      case 'goal':
        return { icon: <Target />, tone: 'bg-success text-success-foreground', title: t('goalReached'), body: t('goalReachedBody', { minutes: reward.minutes }) };
      case 'achievement':
        return {
          icon: <Award />,
          tone: 'bg-primary text-primary-foreground',
          title: t('achievementUnlocked'),
          body: <AchievementName family={reward.achievement.family} threshold={reward.achievement.threshold} />,
        };
    }
  })();

  return (
    <div
      role="status"
      className="pointer-events-auto flex w-full max-w-sm animate-bounce-in items-center gap-3 rounded-2xl border bg-popover p-3 pe-4 text-popover-foreground shadow-lift"
      onClick={onDone}
    >
      <span className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-xl [&_svg]:h-5 [&_svg]:w-5', tone)} aria-hidden>
        {icon}
      </span>
      <div className="min-w-0">
        <p className="font-semibold leading-tight">{title}</p>
        {body && <p className="truncate text-sm text-muted-foreground">{body}</p>}
      </div>
    </div>
  );
}

/** "Lesson finisher · Finish 10 lessons" for an achievement family and threshold. */
export function AchievementName({ family, threshold, withGoal = true }: { family: string; threshold: number; withGoal?: boolean }) {
  const t = useTranslations('progress.achievements');
  const key = family as 'first_steps';
  if (!t.has(`${key}.title`)) return null;
  const goal = t(`${key}.goal`, { count: threshold, hours: Math.round(threshold / 60) });
  return (
    <>
      {t(`${key}.title`)}
      {withGoal && ` · ${goal}`}
    </>
  );
}
