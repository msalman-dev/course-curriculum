'use client';

// Free line practice on a film, video or chapter (GET /lines/:model/:id/session): its lines as clip dictation,
// shadowing or exploration, lines not yet mastered first. Progress is kept per line on the server.
import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useQuery } from '@tanstack/react-query';
import { Clapperboard } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/Button';
import { PageSpinner } from '@/components/ui/Spinner';
import { SessionSummary } from '@/components/feedback/SessionSummary';
import { PlayerShell } from '@/components/study/player/PlayerShell';
import { useAnnounceRewards } from '@/contexts/RewardsContext';
import { roundReward } from './serverReward';
import { Link, useRouter } from '@/i18n/navigation';
import { asLearningError, learningApi } from '@/lib/learning/api';
import type { SessionResult } from '@/types/progress';
import { ActivityView } from '../ActivityView';
import { ErrorPanel } from '../States';
import { useSessionStats } from './useSessionStats';

export const LINE_ACTIVITIES = ['dictation', 'shadow', 'media_explore'] as const;
export type LineActivity = (typeof LINE_ACTIVITIES)[number];

export const LinePlayer: React.FC<{ model: string; id: string; activity: LineActivity; lang: string | null; backHref: string }> = ({ model, id, activity, lang, backHref }) => {
  const t = useTranslations('learn.lines');
  const router = useRouter();
  const announce = useAnnounceRewards();
  const stats = useSessionStats();
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [end, setEnd] = useState<{ reward: SessionResult | null; seconds: number } | null>(null);
  const q = useQuery({ queryKey: ['learn', 'lines', model, id, activity, round], queryFn: () => learningApi.lineSession(model, id, activity, 10), staleTime: Infinity, gcTime: 0, retry: false, refetchOnWindowFocus: false, refetchOnReconnect: false });
  useEffect(() => stats.begin(), [stats]);

  const next = async () => {
    if (q.data && index + 1 < q.data.instances.length) return setIndex(index + 1);
    const seconds = stats.seconds();
    const server = await roundReward(q.data?.instances[0]?.instance_id);
    const shown = server ? stats.settle(server) : null;
    if (shown) announce(shown, 'extras');
    setEnd({ reward: shown, seconds });
  };
  const instance = q.data?.instances[index];
  return (
    <PlayerShell onExit={() => router.push(backHref)} progress={q.data && !end ? Math.round((index / Math.max(1, q.data.instances.length)) * 100) : null} streak={stats.streak} wide>
      {q.error && <ErrorPanel error={asLearningError(q.error)} onRetry={() => void q.refetch()} />}
      {!q.data && !q.error && <PageSpinner />}
      {q.data && !end && <p className="mb-3 text-sm font-semibold text-muted-foreground">{t(`activity.${activity}`)}</p>}
      {instance && !end && <ActivityView key={instance.instance_id} instance={instance} lang={lang} streak={stats.streak} onAttempt={stats.reward} onFinished={(o) => { stats.record(o); void next(); }} />}
      {q.data && q.data.instances.length === 0 && !end && <p className="text-muted-foreground">{t('none')}</p>}
      {end && (
        <div className="space-y-6 py-4 text-center" data-lines-done="">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary" aria-hidden><Clapperboard className="h-8 w-8" /></span>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{t('done')}</h1>
          <SessionSummary reward={end.reward} correct={stats.correct} total={stats.total} timeSpentSec={end.seconds} />
          <div className="flex flex-col gap-2">
            <Button size="xl" onClick={() => { setEnd(null); setIndex(0); setRound((r) => r + 1); }}>{t('more')}</Button>
            <Link href={backHref} className={buttonVariants({ variant: 'ghost' })}>{t('back')}</Link>
          </div>
        </div>
      )}
    </PlayerShell>
  );
};
