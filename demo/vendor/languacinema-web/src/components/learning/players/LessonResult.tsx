'use client';

// The end of a lesson or a checkpoint. Lesson completion and review scheduling stay separate: a completed lesson
// reports what joined the review; a checkpoint reports its server-scored result. passed_provisional lets the
// learner continue without mastery; not_yet invites another try.
import React from 'react';
import { useTranslations } from 'next-intl';
import { Award, CheckCircle2, CircleHelp, RotateCcw } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { buttonVariants } from '@/components/ui/Button';
import { SessionSummary } from '@/components/feedback/SessionSummary';
import type { SessionResult } from '@/types/progress';
import type { CompleteResult } from '@/lib/learning/types';
import { cn } from '@/lib/utils';

export const LessonResult: React.FC<{
  result: CompleteResult;
  title: string;
  reward: SessionResult | null;
  stats: { correct: number; total: number; seconds: number };
  backHref: string;
  onRetry?: () => void;
}> = ({ result, title, reward, stats, backHref, onRetry }) => {
  const t = useTranslations('learn.complete');
  const cp = result.checkpoint;
  const promotion = result.promotion;
  const state = cp?.result ?? 'completed';
  const Icon = state === 'not_yet' ? RotateCcw : state === 'passed_provisional' ? CircleHelp : state === 'mastered' ? Award : CheckCircle2;
  return (
    <div className="space-y-6 py-4 text-center" data-result={state}>
      <span className={cn('mx-auto grid h-16 w-16 place-items-center rounded-full', state === 'not_yet' ? 'bg-warning/15 text-warning-ink' : state === 'passed_provisional' ? 'bg-info/15 text-info' : 'bg-success/15 text-success')} aria-hidden>
        <Icon className="h-8 w-8" />
      </span>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">{cp ? t(`checkpoint.${cp.result}`) : t('lessonDone')}</h1>
        <p dir="auto" className="text-muted-foreground">{title}</p>
      </div>
      {cp && (
        <div className="space-y-3 rounded-2xl border border-border bg-card p-4 text-start">
          <p className="text-foreground">{t(`checkpointHint.${cp.result}`)}</p>
          {typeof cp.results?.title === 'string' && <p dir="auto" className="font-semibold text-foreground">{cp.results.title}</p>}
          {typeof cp.results?.message === 'string' && <p dir="auto" className="text-muted-foreground">{cp.results.message}</p>}
          <dl className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl bg-muted/50 p-2"><dt className="text-muted-foreground">{t('verified')}</dt><dd className="text-lg font-semibold text-foreground">{t('percent', { value: Math.round(cp.verified_percent) })}</dd></div>
            <div className="rounded-xl bg-muted/50 p-2"><dt className="text-muted-foreground">{t('mastery')}</dt><dd className="text-lg font-semibold text-foreground">{cp.mastery_state === 'mastered' ? t('masteryYes') : t('masteryNotYet')}</dd></div>
          </dl>
          {cp.unverified.length > 0 && <p className="text-sm text-muted-foreground">{t('unverifiedCount', { count: cp.unverified.length })}</p>}
          {cp.critical_missed.length > 0 && <p className="text-sm text-muted-foreground">{t('criticalMissed', { count: cp.critical_missed.length })}</p>}
        </div>
      )}
      {promotion && (promotion.created > 0 || promotion.candidates > 0) && (
        <div className="rounded-2xl bg-primary/5 p-4 text-start">
          {promotion.created > 0 && <p className="text-foreground">{t('promoted', { count: promotion.created })}</p>}
          {promotion.candidates > 0 && <p className="text-sm text-muted-foreground">{t('candidates', { count: promotion.candidates })}</p>}
        </div>
      )}
      <SessionSummary reward={reward} correct={stats.correct} total={stats.total} timeSpentSec={stats.seconds} />
      <div className="flex flex-col gap-2">
        {state === 'not_yet' && onRetry && <button type="button" onClick={onRetry} className={buttonVariants({ size: 'xl' })}>{t('tryAgain')}</button>}
        <Link href={backHref} className={buttonVariants({ size: 'xl', variant: state === 'not_yet' ? 'outline' : 'default' })}>{t('continue')}</Link>
        {promotion && promotion.created > 0 && <Link href="/learn/review" className={buttonVariants({ variant: 'ghost' })}>{t('reviewNow')}</Link>}
      </div>
    </div>
  );
};
