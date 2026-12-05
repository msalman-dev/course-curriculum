'use client';

import React, { useMemo } from 'react';
import { Link } from '@/lib/router';
import { useQuery } from '@tanstack/react-query';
import { useFormatter, useTranslations } from 'next-intl';
import { Gamepad2, Play, ChevronRight, Clock, Trophy, RotateCcw, Sparkles, CloudOff } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageHeader, Section } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/lib/utils';
import { api } from '@/lib/api';
import { SKILL_ORDER, gameKind, type GameDef, type GameSkill, type GameSummary } from '@/lib/games';
import { gameTile, SKILL_ICONS } from '@/components/games/visuals';
import { GameIcon } from '@/components/games/GameChrome';
import { useEstimatedTime, useGameText } from '@/components/games/session';

/** A featured word game, the one played least recently (never-played first). */
const recommendedGame = (games: GameDef[], summary: Record<string, GameSummary>): GameDef | undefined => {
  const words = games.filter((g) => gameKind(g) === 'words');
  const pool = words.filter((g) => g.is_featured).length ? words.filter((g) => g.is_featured) : words;
  const lastPlayed = (g: GameDef) => {
    const s = summary[g._id];
    return s?.last_played ? new Date(s.last_played).getTime() : 0;
  };
  return [...pool].sort((a, b) => lastPlayed(a) - lastPlayed(b) || a.sort_order - b.sort_order)[0];
};

export const Games: React.FC = () => {
  const t = useTranslations('games');
  const tc = useTranslations('common');
  const gamesQuery = useQuery({
    queryKey: ['games', 'list'],
    queryFn: async () => {
      const res = await api.getGames();
      if (!res.success) throw new Error(res.message || 'Could not load games');
      return [...(res.data ?? [])].sort((a, b) => a.sort_order - b.sort_order);
    },
    retry: 1,
  });
  // Best scores are a nice-to-have: a failure here never blocks the page.
  const summaryQuery = useQuery({
    queryKey: ['games', 'summary'],
    queryFn: async () => (await api.getMyGamesSummary()).data ?? {},
    staleTime: 0,
    retry: 1,
  });

  const games = useMemo(() => gamesQuery.data ?? [], [gamesQuery.data]);
  const summary = useMemo(() => summaryQuery.data ?? {}, [summaryQuery.data]);
  const featured = useMemo(() => recommendedGame(games, summary), [games, summary]);

  const sections = useMemo(() => {
    const known = new Set<string>(SKILL_ORDER);
    const list: { id: GameSkill | 'more'; games: GameDef[] }[] = SKILL_ORDER.map((id) => ({
      id,
      games: games.filter((g) => g.config?.skill === id),
    }));
    const other = games.filter((g) => !g.config?.skill || !known.has(g.config.skill));
    if (other.length) list.push({ id: 'more', games: other });
    return list.filter((s) => s.games.length);
  }, [games]);

  return (
    <div className="container py-8 sm:py-10">
      <PageHeader icon={<Gamepad2 />} title={t('list.title')} description={t('list.subtitle')} />

      {gamesQuery.isPending ? (
        <GamesSkeleton />
      ) : gamesQuery.isError ? (
        <EmptyState
          icon={<CloudOff />}
          title={t('list.loadFailed')}
          description={t('errors.checkConnection')}
          action={
            <Button onClick={() => void gamesQuery.refetch()}>
              <RotateCcw className="h-4 w-4" aria-hidden /> {tc('retry')}
            </Button>
          }
        />
      ) : (
        <>
          {featured && <MixHero game={featured} />}

          {sections.map((s) => {
            const SkillIcon = s.id === 'more' ? Gamepad2 : SKILL_ICONS[s.id];
            return (
              <Section
                key={s.id}
                title={
                  <span className="flex items-center gap-2">
                    <SkillIcon className="h-5 w-5 text-primary" aria-hidden />
                    {t(`skills.${s.id}.title`)}
                  </span>
                }
                description={t(`skills.${s.id}.description`)}
              >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {s.games.map((g) => (
                    <GameCard key={g._id} game={g} summary={summary[g._id]} />
                  ))}
                </div>
              </Section>
            );
          })}
        </>
      )}
    </div>
  );
};

const MixHero: React.FC<{ game: GameDef }> = ({ game }) => {
  const t = useTranslations('games');
  const estimate = useEstimatedTime()(game.estimated_time);
  const name = useGameText().title(game);
  return (
    <section className="relative mb-10 animate-fade-up overflow-hidden rounded-3xl bg-cinema p-6 text-cinema-foreground shadow-lift sm:p-8" aria-labelledby="mix-title">
      <div className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-primary/40 blur-3xl" aria-hidden />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-reward">
            <Sparkles className="h-4 w-4" aria-hidden /> {t('list.heroBadge')}
          </p>
          <h2 id="mix-title" className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
            {t('list.heroTitle')}
          </h2>
          <p className="mt-2 max-w-xl text-white/70">{t('list.heroBody')}</p>
        </div>
        <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-start md:items-end">
          <Link to={`/games/${game.slug}/play?source=mix`} className={buttonVariants({ size: 'lg', className: 'shadow-glow' })}>
            <Play className="h-5 w-5 fill-current" aria-hidden /> {t('list.heroPlay')}
          </Link>
          <p className="flex items-center justify-center gap-1.5 text-sm text-white/70">
            <GameIcon icon={game.icon} className="h-4 w-4" /> {t('list.heroIn', { game: name })}
            {estimate && <span>· {estimate}</span>}
          </p>
        </div>
      </div>
    </section>
  );
};

const GameCard: React.FC<{ game: GameDef; summary?: GameSummary }> = ({ game, summary }) => {
  const t = useTranslations('games');
  const format = useFormatter();
  const text = useGameText();
  const estimate = useEstimatedTime()(game.estimated_time);
  const played = !!summary && summary.games_played > 0;
  return (
    <Link to={`/games/${game.slug}`} className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <Card interactive className="flex h-full gap-4 p-4 sm:p-5">
        <span className={cn('grid h-14 w-14 shrink-0 place-items-center rounded-2xl', gameTile(game.color))}>
          <GameIcon icon={game.icon} className="h-7 w-7" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-foreground transition-colors group-hover:text-primary">{text.title(game)}</h3>
            {estimate && (
              <Badge variant="muted" className="shrink-0">
                <Clock aria-hidden /> {estimate}
              </Badge>
            )}
          </div>
          <p dir="auto" className="mb-3 mt-1 line-clamp-2 text-sm text-muted-foreground">
            {text.description(game)}
          </p>
          <div className="mt-auto flex items-center justify-between gap-2">
            {played ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/80">
                <Trophy className="h-3.5 w-3.5 text-reward-ink" aria-hidden /> {t('list.best', { score: format.number(summary.high_score) })}
                <span className="text-muted-foreground/60" aria-hidden>
                  ·
                </span>
                {t('list.accuracy', { value: summary.best_accuracy })}
              </span>
            ) : (
              <span className="text-xs text-muted-foreground">{t('list.notPlayed')}</span>
            )}
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-primary rtl:-scale-x-100" aria-hidden />
          </div>
        </div>
      </Card>
    </Link>
  );
};

const GamesSkeleton: React.FC = () => {
  const t = useTranslations('games');
  return (
    <div aria-busy="true" aria-label={t('list.loading')}>
      <Skeleton className="mb-10 h-48 rounded-3xl" />
      {[0, 1].map((s) => (
        <div key={s} className="mb-10">
          <Skeleton className="mb-4 h-6 w-40" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-32 rounded-2xl" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
