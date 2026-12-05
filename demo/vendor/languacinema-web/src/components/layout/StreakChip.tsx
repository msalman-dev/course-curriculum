'use client';

import { useTranslations } from 'next-intl';
import { Flame } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useLearnerStats } from '@/contexts/RewardsContext';
import { cn } from '@/lib/utils';

/** The learner's streak in the header. The flame is lit once they've studied today. */
export function StreakChip({ className }: { className?: string }) {
  const t = useTranslations('progress');
  const { data } = useLearnerStats();
  if (!data) return null;
  const studiedToday = data.time_today_seconds > 0;
  return (
    <Link
      href="/profile"
      title={t('streakChip', { count: data.streak })}
      aria-label={t('streakChip', { count: data.streak })}
      className={cn(
        'inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-bold tabular-nums transition-colors hover:bg-accent',
        studiedToday ? 'text-streak' : 'text-muted-foreground',
        className
      )}
    >
      <Flame className={cn('h-5 w-5', studiedToday && 'animate-flame fill-streak/25')} aria-hidden />
      {data.streak}
    </Link>
  );
}
