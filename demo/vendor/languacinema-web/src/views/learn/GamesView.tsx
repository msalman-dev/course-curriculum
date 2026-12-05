'use client';

// Games on the engine (/learn/games): each game with the sources the learner can play from (their review words,
// their course unit, film words, themes, scenes, grammar topics), and a round on the shared activity system.
import React from 'react';
import { useTranslations } from 'next-intl';
import { useQuery } from '@tanstack/react-query';
import { Gamepad2 } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { buttonVariants } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorPanel } from '@/components/learning/States';
import { api } from '@/lib/api';
import { asLearningError } from '@/lib/learning/api';

export function GamesView() {
  const t = useTranslations('learn.games');
  const games = useQuery({ queryKey: ['learn', 'games'], queryFn: async () => (await api.getGames()).data ?? [] });
  return (
    <div className="container py-8 sm:py-10">
      <PageHeader icon={<Gamepad2 />} title={t('title')} description={t('subtitle')} />
      {games.isLoading && <Skeleton className="h-40 rounded-2xl" />}
      {games.error && <ErrorPanel error={asLearningError(games.error)} onRetry={() => void games.refetch()} />}
      {games.data?.length === 0 && <EmptyState icon={<Gamepad2 />} title={t('empty')} />}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {games.data?.map((g) => (
          <Link key={g._id} href={`/learn/games/${g.slug}`} className="block" data-game={g.slug}>
            <Card interactive className="space-y-2 p-4">
              <h2 dir="auto" className="font-bold text-foreground">{g.title}</h2>
              <p dir="auto" className="line-clamp-2 text-sm text-muted-foreground">{g.description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** A game's sources; each opens a round (/learn/games/:slug/play?source=). */
export function GameView({ slug }: { slug: string }) {
  const t = useTranslations('learn.games');
  const sources = useQuery({ queryKey: ['learn', 'game-sources', slug], queryFn: async () => (await api.getGameSources(slug)).data });
  return (
    <div className="container py-8 sm:py-10">
      <PageHeader title={t('chooseSource')} description={t('chooseSourceHint')} />
      {sources.isLoading && <Skeleton className="h-40 rounded-2xl" />}
      {sources.error && <ErrorPanel error={asLearningError(sources.error)} onRetry={() => void sources.refetch()} />}
      {sources.data?.sources.length === 0 && <EmptyState icon={<Gamepad2 />} title={t('noSources')} description={t('noSourcesHint')} />}
      <ul className="grid gap-3 sm:grid-cols-2">
        {sources.data?.sources.map((s) => (
          <li key={s.id}>
            <Card className="flex items-center justify-between gap-3 p-4" data-source={s.id}>
              <span className="min-w-0">
                <span dir="auto" className="block font-semibold text-foreground">{s.emoji} {s.title}</span>
                <span className="text-sm text-muted-foreground">{t('itemCount', { count: s.count })}</span>
              </span>
              <Link href={`/learn/games/${slug}/play?source=${encodeURIComponent(s.id)}`} className={buttonVariants({ size: 'sm' })}>{t('play')}</Link>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
