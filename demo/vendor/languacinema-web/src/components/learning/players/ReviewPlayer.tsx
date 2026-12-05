'use client';

// Review (GET /review/session): due tasks, then new ones, within the learner's daily limits. Every answer is
// evaluated on the server (server_only) and graded by the learner from the server's allowed grades; the
// scheduler decides the next due date. When a batch ends, the next one is fetched while tasks are ready.
import React, { useEffect, useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { useQuery } from '@tanstack/react-query';
import { CalendarCheck } from 'lucide-react';
import { buttonVariants } from '@/components/ui/Button';
import { PageSpinner } from '@/components/ui/Spinner';
import { SessionSummary } from '@/components/feedback/SessionSummary';
import { PlayerShell } from '@/components/study/player/PlayerShell';
import { useAnnounceRewards } from '@/contexts/RewardsContext';
import { roundReward } from './serverReward';
import { Link, useRouter } from '@/i18n/navigation';
import { asLearningError, learningApi } from '@/lib/learning/api';
import type { ActivityInstance, ActivityOutcome, ReviewSummary } from '@/lib/learning/types';
import type { SessionResult } from '@/types/progress';
import { ActivityView } from '../ActivityView';
import { ErrorPanel } from '../States';
import { useSessionStats } from './useSessionStats';

const ONCE = { staleTime: Infinity, gcTime: 0, retry: false, refetchOnWindowFocus: false, refetchOnReconnect: false } as const;

export const ReviewPlayer: React.FC<{ deckId?: string; lang: string | null; backHref: string }> = ({ deckId, lang, backHref }) => {
  const t = useTranslations('learn.review');
  const format = useFormatter();
  const router = useRouter();
  const announce = useAnnounceRewards();
  const stats = useSessionStats();
  const [batch, setBatch] = useState(0);
  const [reviewed, setReviewed] = useState(0);
  const [end, setEnd] = useState<{ summary: ReviewSummary | null; reward: SessionResult | null; seconds: number } | null>(null);
  const session = useQuery({ queryKey: ['learn', 'review-session', deckId ?? 'all', batch], queryFn: () => learningApi.reviewSession({ limit: 20, ...(deckId ? { deck_id: deckId } : {}) }), ...ONCE });

  useEffect(() => stats.begin(), [stats]);

  const finish = async (count: number, shown: SessionResult | null) => {
    const summary = await learningApi.reviewSummary(deckId).catch(() => null);
    const seconds = stats.seconds();
    const reward = count > 0 ? shown : null;
    if (reward) announce(reward, 'extras');
    setEnd({ summary, reward, seconds });
  };

  // The batch is done (a round: the server records its bonus): continue while tasks are ready, else end the session.
  const onBatchEnd = async (count: number) => {
    const server = await roundReward(instances?.[0]?.instance_id);
    const shown = server ? stats.settle(server) : null;
    const s = await learningApi.reviewSummary(deckId).catch(() => null);
    if (s && s.ready_now > 0) setBatch((b) => b + 1);
    else await finish(count, shown);
  };

  const instances = session.data?.instances;
  const empty = instances && instances.length === 0;
  return (
    <PlayerShell onExit={() => router.push(backHref)} progress={null} streak={stats.streak}>
      {session.error && <ErrorPanel error={asLearningError(session.error)} onRetry={() => void session.refetch()} />}
      {!session.data && !session.error && <PageSpinner />}
      {instances && !empty && !end && (
        <ReviewBatch
          key={batch}
          instances={instances}
          lang={lang}
          streak={stats.streak}
          onAttempt={stats.reward}
          onAnswered={(o) => { stats.record(o); setReviewed((r) => r + 1); }}
          onEnd={() => void onBatchEnd(reviewed + 1)}
        />
      )}
      {(empty && !end ? <EmptyEnd deckId={deckId} onReady={(s) => setEnd({ summary: s, reward: null, seconds: 0 })} /> : null)}
      {end && (
        <div className="space-y-6 py-4 text-center" data-review-done="">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success/15 text-success" aria-hidden><CalendarCheck className="h-8 w-8" /></span>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{reviewed > 0 ? t('done', { count: reviewed }) : t('nothingDue')}</h1>
          {end.summary?.next_due && <p className="text-muted-foreground">{t('nextDue', { when: format.relativeTime(new Date(end.summary.next_due)) })}</p>}
          {end.summary && end.summary.counts.due_over_limit + end.summary.counts.new_over_limit > 0 && <p className="text-sm text-muted-foreground">{t('overLimit', { count: end.summary.counts.due_over_limit + end.summary.counts.new_over_limit })}</p>}
          {reviewed > 0 && <SessionSummary reward={end.reward} correct={stats.correct} total={stats.total} timeSpentSec={end.seconds} />}
          <Link href={backHref} className={buttonVariants({ size: 'xl' })}>{t('back')}</Link>
        </div>
      )}
    </PlayerShell>
  );
};

/** One batch of review instances, one at a time. */
const ReviewBatch: React.FC<{ instances: ActivityInstance[]; lang: string | null; streak: number; onAttempt: (o: ActivityOutcome) => void; onAnswered: (o: ActivityOutcome) => void; onEnd: () => void }> = ({ instances, lang, streak, onAttempt, onAnswered, onEnd }) => {
  const [index, setIndex] = useState(0);
  const instance = instances[index];
  if (!instance) return null;
  return (
    <>
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden><div className="h-full bg-primary transition-all" style={{ width: `${(index / instances.length) * 100}%` }} /></div>
      <ActivityView key={instance.instance_id} instance={instance} lang={lang} streak={streak} onAttempt={onAttempt} onFinished={(o) => { onAnswered(o); if (index + 1 < instances.length) setIndex(index + 1); else onEnd(); }} />
    </>
  );
};

/** Nothing due now: shows when the next review is (loaded once). */
const EmptyEnd: React.FC<{ deckId?: string; onReady: (s: ReviewSummary | null) => void }> = ({ deckId, onReady }) => {
  const summary = useQuery({ queryKey: ['learn', 'review-summary', deckId ?? 'all', 'end'], queryFn: () => learningApi.reviewSummary(deckId), ...ONCE });
  useEffect(() => {
    if (summary.isFetched) onReady(summary.data ?? null);
  }, [summary.isFetched, summary.data, onReady]);
  return <PageSpinner />;
};
