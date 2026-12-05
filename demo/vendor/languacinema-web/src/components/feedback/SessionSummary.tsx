'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Clock, Flame, Sparkles, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatedNumber } from './AnimatedNumber';
import type { SessionResult } from '@/types/progress';

/**
 * The numbers at the end of a lesson, review or game: XP, first-try accuracy and time, plus
 * the streak when it grew today. Shared by every learning flow so endings look the same.
 */
export function SessionSummary({
  correct,
  total,
  timeSpentSec,
  reward,
  className,
}: {
  correct: number;
  total: number;
  timeSpentSec: number;
  reward: SessionResult | null;
  className?: string;
}) {
  const t = useTranslations('progress');
  // XP arrives from the server a moment later; if it never does (offline, error), stop waiting.
  const [gaveUp, setGaveUp] = useState(false);
  useEffect(() => {
    if (reward) return;
    const id = setTimeout(() => setGaveUp(true), 8000);
    return () => clearTimeout(id);
  }, [reward]);
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : null;
  const minutes = Math.floor(timeSpentSec / 60);
  const seconds = timeSpentSec % 60;
  const tiles = [
    { key: 'xp', icon: <Sparkles />, tone: 'bg-reward/15 text-reward-ink border-reward/30', label: t('summaryXp'), value: reward ? <AnimatedNumber value={reward.xp_awarded} prefix="+" /> : gaveUp ? '—' : '…' },
    accuracy !== null && {
      key: 'accuracy',
      icon: <Target />,
      tone: 'bg-success/10 text-success border-success/30',
      label: t('accuracy'),
      value: <AnimatedNumber value={accuracy} suffix="%" />,
    },
    {
      key: 'time',
      icon: <Clock />,
      tone: 'bg-primary/10 text-primary border-primary/25',
      label: t('time'),
      value: (
        <span className="tabular-nums" dir="ltr">
          {minutes}:{String(seconds).padStart(2, '0')}
        </span>
      ),
    },
  ].filter(Boolean) as { key: string; icon: React.ReactNode; tone: string; label: string; value: React.ReactNode }[];

  return (
    <div className={cn('w-full space-y-3', className)}>
      <div className={cn('grid gap-3', tiles.length === 3 ? 'grid-cols-3' : 'grid-cols-2')}>
        {tiles.map((tile, i) => (
          <div
            key={tile.key}
            className={cn('animate-bounce-in rounded-2xl border-2 px-2 py-3 text-center', tile.tone)}
            style={{ animationDelay: `${150 + i * 120}ms` }}
          >
            <p className="flex items-center justify-center gap-1 text-[11px] font-bold uppercase tracking-wide [&_svg]:h-3.5 [&_svg]:w-3.5">
              {tile.icon}
              {tile.label}
            </p>
            <p className="mt-1 text-2xl font-extrabold text-foreground">{tile.value}</p>
          </div>
        ))}
      </div>
      {reward?.streak_extended && (
        <div className="flex animate-fade-up items-center justify-center gap-2 rounded-2xl bg-streak/10 px-4 py-3 font-semibold text-streak" style={{ animationDelay: '600ms' }}>
          <Flame className="h-5 w-5 animate-flame fill-streak/30" aria-hidden />
          {reward.streak <= 1 ? t('streakStarted') : t('streakGrew', { count: reward.streak })}
        </div>
      )}
    </div>
  );
}
