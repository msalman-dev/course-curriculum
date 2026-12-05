'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { PartyPopper } from 'lucide-react';
import { SessionSummary } from '@/components/feedback/SessionSummary';
import type { SessionResult } from '@/types/progress';

export interface SessionNumbers {
  correct: number;
  total: number;
  timeSpentSec: number;
}

/**
 * The end of a part-study session, shaped like the course player's completion: a celebration,
 * the session's numbers with the reward the server gave, then whatever the session produced
 * (`children`: the learner's evidence, secondary actions). Guests see their score but no XP.
 */
export const SessionEnd: React.FC<{
  title: string;
  subtitle?: string | null;
  numbers: SessionNumbers;
  reward: SessionResult | null;
  /** Signed-in learners get XP; guests only see their score. */
  rewarded: boolean;
  children?: React.ReactNode;
}> = ({ title, subtitle, numbers, reward, rewarded, children }) => {
  const t = useTranslations('study');
  return (
    <div className="flex flex-col items-center gap-6 pt-6 text-center">
      <span className="grid h-20 w-20 animate-bounce-in place-items-center rounded-full bg-success/15 text-success" aria-hidden>
        <PartyPopper className="h-10 w-10" />
      </span>
      <div className="animate-fade-up space-y-2" role="status">
        <h1 dir="auto" className="text-[2rem] font-extrabold leading-tight tracking-tight text-foreground">{title}</h1>
        {subtitle && <p dir="auto" className="text-lg text-muted-foreground">{subtitle}</p>}
      </div>
      {rewarded ? (
        <SessionSummary correct={numbers.correct} total={numbers.total} timeSpentSec={numbers.timeSpentSec} reward={reward} />
      ) : numbers.total > 0 ? (
        <p className="rounded-2xl bg-success/10 px-4 py-3 font-semibold text-success">
          {t('end.guestScore', { correct: numbers.correct, total: numbers.total })}
        </p>
      ) : null}
      {children && <div className="w-full animate-fade-up space-y-4 text-start" style={{ animationDelay: '450ms' }}>{children}</div>}
    </div>
  );
};
