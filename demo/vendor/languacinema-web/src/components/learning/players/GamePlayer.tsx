'use client';

// One game round (GET /games/:slug/round): the round's activities with instant local feedback confirmed by the
// server. Game answers never become review tasks. An empty source is shown as such, never as an empty board.
import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { Trophy } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/Button';
import { PageSpinner } from '@/components/ui/Spinner';
import { SessionSummary } from '@/components/feedback/SessionSummary';
import { PlayerShell } from '@/components/study/player/PlayerShell';
import { useAnnounceRewards } from '@/contexts/RewardsContext';
import { roundReward } from './serverReward';
import { Link, useRouter } from '@/i18n/navigation';
import { asLearningError, learningApi } from '@/lib/learning/api';
import type { GameRoundSession } from '@/lib/learning/types';
import type { SessionResult } from '@/types/progress';
import { ActivityView } from '../ActivityView';
import { ErrorPanel } from '../States';
import { useSessionStats } from './useSessionStats';

export const GamePlayer: React.FC<{ slug: string; source?: string; backHref: string }> = ({ slug, source, backHref }) => {
  const t = useTranslations('learn.games');
  const router = useRouter();
  const announce = useAnnounceRewards();
  const stats = useSessionStats();
  const [play, setPlay] = useState(0);
  const [index, setIndex] = useState(0);
  const [reward, setReward] = useState<SessionResult | null>(null);
  const [finished, setFinished] = useState(false);
  // Each load composes and issues a new round: fetched on purpose only.
  const q = useQuery({ queryKey: ['learn', 'game-round', slug, source ?? '', play], queryFn: () => learningApi.gameRound(slug, source), staleTime: Infinity, gcTime: 0, retry: false, refetchOnWindowFocus: false, refetchOnReconnect: false });
  const round: GameRoundSession | undefined = q.data;
  const error = q.error ? asLearningError(q.error) : null;
  const load = () => { setFinished(false); setIndex(0); setReward(null); setPlay((p) => p + 1); };

  useEffect(() => stats.begin(), [stats]);

  const next = async () => {
    if (round && index + 1 < round.instances.length) return setIndex(index + 1);
    setFinished(true);
    const server = await roundReward(round?.instances[0]?.instance_id);
    if (!server) return;
    const shown = stats.settle(server);
    setReward(shown);
    announce(shown, 'extras');
  };

  const instance = round?.instances[index];
  return (
    <PlayerShell onExit={() => router.push(backHref)} progress={round && !finished ? Math.round((index / Math.max(1, round.instances.length)) * 100) : null} streak={stats.streak}>
      {round?.source && !finished && <p dir="auto" className="mb-3 text-sm font-semibold text-muted-foreground">{round.source.emoji} {round.source.title}</p>}
      {error && (error.code === 'source_empty' ? (
        <div className="space-y-4 py-6 text-center">
          <p className="text-lg font-semibold text-foreground">{t('sourceEmpty')}</p>
          <p className="text-muted-foreground">{t('sourceEmptyHint')}</p>
          <Link href={backHref} className={buttonVariants({ size: 'xl' })}>{t('chooseAnother')}</Link>
        </div>
      ) : <ErrorPanel error={error} onRetry={load} />)}
      {!round && !error && <PageSpinner />}
      {instance && !finished && <ActivityView key={instance.instance_id} instance={instance} lang={round!.language} streak={stats.streak} onAttempt={stats.reward} onFinished={(o) => { stats.record(o); void next(); }} />}
      {finished && (
        <div className="space-y-6 py-4 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-reward/15 text-reward-ink" aria-hidden><Trophy className="h-8 w-8" /></span>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{t('roundDone')}</h1>
          <SessionSummary reward={reward} correct={stats.correct} total={stats.total} timeSpentSec={stats.seconds()} />
          <div className="flex flex-col gap-2">
            <Button size="xl" onClick={load}>{t('playAgain')}</Button>
            <Link href={backHref} className={buttonVariants({ variant: 'ghost' })}>{t('back')}</Link>
          </div>
        </div>
      )}
    </PlayerShell>
  );
};
