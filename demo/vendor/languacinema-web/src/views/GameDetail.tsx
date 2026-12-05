'use client';

import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from '@/lib/router';
import { useQuery } from '@tanstack/react-query';
import { useFormatter, useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight, Clock, Play, Trophy, Target, Timer, Hash, RotateCcw, Check, Eye, Gamepad2, Inbox, Compass, CloudOff } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatTile } from '@/components/ui/StatTile';
import { GameIcon } from '@/components/games/GameChrome';
import { cn } from '@/lib/utils';
import { api } from '@/lib/api';
import { SKILL_ORDER, formatTime, gameKind, mediaUrl, type GameDef, type GameKind, type GameResultRow, type GameSource } from '@/lib/games';
import { gameTile, getTopicAccentBg, SKILL_ICONS, WORD_MATCH_MODES, wordMatchMode } from '@/components/games/visuals';
import { gameStatsKey, useEstimatedTime, useGameText, useSourceText } from '@/components/games/session';

// ---- remembered choices (per game; storage may be unavailable) ----

const SOURCE_KEY = (slug: string) => `lc.games.source.${slug}`;
const MODE_KEY = (slug: string) => `lc.games.mode.${slug}`;

const readStored = (key: string): string | null => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};
const writeStored = (key: string, value: string) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Private mode or blocked storage: the choice just isn't remembered.
  }
};

const httpStatus = (err: unknown): number | undefined => (err as { response?: { status?: number } } | null)?.response?.status;

const OWN_KINDS = new Set(['mix', 'review', 'course', 'films']);

/** "12 words" / "5 questions" / "8 lines" for a source's size. */
const useUnit = () => {
  const t = useTranslations('games');
  return (kind: GameKind, count: number) => t(`units.${kind}`, { count });
};

const prettify = (slug: string) => slug.replace(/[-_]+/g, ' ').replace(/^\w/, (c) => c.toUpperCase());

/** Human label for a saved result's source id. */
const useSourceLabel = (kind: GameKind) => {
  const t = useTranslations('games');
  const sourceText = useSourceText();
  return (id: string | null | undefined, sources: GameSource[]): string => {
    if (!id) return t('sources.practice');
    const s = sources.find((x) => x.id === id);
    if (s) return sourceText.title(s, kind);
    if (id === 'mix' || id === 'review' || id === 'course' || id === 'films') return sourceText.title({ id, title: '' }, kind);
    const [prefix, rest = ''] = id.split(':');
    if (prefix === 'theme' || prefix === 'topic') return prettify(rest);
    if (prefix === 'movie') return t('sources.film');
    if (prefix === 'youtube') return t('sources.video');
    return prettify(id);
  };
};

/** Today / Yesterday / a short date, in the interface language. */
const useFormatDate = () => {
  const t = useTranslations('games');
  const format = useFormatter();
  return (iso: string) => {
    const d = new Date(iso);
    const today = new Date();
    const days = Math.floor((new Date(today.toDateString()).getTime() - new Date(d.toDateString()).getTime()) / 86_400_000);
    if (days === 0) return t('detail.today');
    if (days === 1) return t('detail.yesterday');
    return format.dateTime(d, { month: 'short', day: 'numeric' });
  };
};

export const GameDetail: React.FC = () => {
  const { gameSlug = '' } = useParams<{ gameSlug: string }>();
  return <GamePage key={gameSlug} slug={gameSlug} />;
};

const GamePage: React.FC<{ slug: string }> = ({ slug }) => {
  const navigate = useNavigate();
  const t = useTranslations('games');
  const tc = useTranslations('common');
  const sourceText = useSourceText();
  const gameText = useGameText();
  const estimateOf = useEstimatedTime();
  const [picked, setPicked] = useState<string | null>(() => readStored(SOURCE_KEY(slug)));
  const [mode, setMode] = useState<string>(() => wordMatchMode(readStored(MODE_KEY(slug)))?.id ?? 'word-translation');

  const gameQuery = useQuery({
    queryKey: ['games', 'detail', slug],
    queryFn: async () => {
      const res = await api.getGame(slug);
      if (!res.success || !res.data) throw new Error(res.message || 'Game not found');
      return res.data;
    },
    retry: (count, err) => httpStatus(err) !== 404 && count < 1,
  });
  const game = gameQuery.data;

  const sourcesQuery = useQuery({
    queryKey: ['games', 'sources', slug],
    queryFn: async () => {
      const res = await api.getGameSources(slug);
      if (!res.success || !res.data) throw new Error(res.message || 'Could not load word lists');
      return res.data;
    },
    staleTime: 0,
    retry: 1,
  });
  const statsQuery = useQuery({
    queryKey: gameStatsKey(game?._id ?? ''),
    queryFn: async () => (await api.getMyGameStats(game!._id)).data ?? null,
    enabled: !!game,
    staleTime: 0,
    retry: 1,
  });
  const recentQuery = useQuery({
    queryKey: ['games', 'recent', game?._id],
    queryFn: async () => (await api.getMyRecentGameResults(game!._id, 5)).data ?? [],
    enabled: !!game,
    staleTime: 0,
    retry: 1,
  });

  const kind: GameKind = sourcesQuery.data?.kind ?? (game ? gameKind(game) : 'words');
  const sources = useMemo(() => sourcesQuery.data?.sources ?? [], [sourcesQuery.data]);
  const selected: GameSource | undefined =
    sources.find((s) => s.id === picked) ?? sources.find((s) => s.id === 'mix') ?? sources[0];

  const isWordMatch = slug === 'word-match';
  const modes = WORD_MATCH_MODES.filter((m) => m.id !== 'audio-word' || sourcesQuery.data?.voiced !== false);
  const activeMode = modes.find((m) => m.id === mode)?.id ?? 'word-translation';

  const choose = (id: string) => {
    setPicked(id);
    writeStored(SOURCE_KEY(slug), id);
  };
  const chooseMode = (id: string) => {
    setMode(id);
    writeStored(MODE_KEY(slug), id);
  };

  const playUrl = (src?: GameSource) => {
    const q = new URLSearchParams();
    if (src) q.set('source', src.id);
    if (isWordMatch) q.set('mode', activeMode);
    const qs = q.toString();
    return `/games/${slug}/play${qs ? `?${qs}` : ''}`;
  };
  const canPlay = !!selected;
  const play = () => {
    if (selected) navigate(playUrl(selected));
  };

  if (gameQuery.isPending) return <DetailSkeleton />;
  if (gameQuery.isError || !game) {
    const notFound = httpStatus(gameQuery.error) === 404;
    return (
      <div className="container py-8 sm:py-10">
        <EmptyState
          icon={notFound ? <Compass /> : <CloudOff />}
          title={notFound ? t('errors.gameNotFound') : t('errors.gameLoadFailed')}
          description={notFound ? t('errors.movedPickFromList') : t('errors.checkConnection')}
          action={
            <div className="flex flex-col items-center gap-2">
              {!notFound && (
                <Button onClick={() => void gameQuery.refetch()}>
                  <RotateCcw className="h-4 w-4" aria-hidden /> {tc('retry')}
                </Button>
              )}
              <Button variant={notFound ? 'default' : 'ghost'} onClick={() => navigate('/games')}>
                {t('detail.backToGames')}
              </Button>
            </div>
          }
        />
      </div>
    );
  }

  const skill = SKILL_ORDER.find((id) => id === game.config?.skill);
  const SkillIcon = skill ? SKILL_ICONS[skill] : Gamepad2;
  const own = sources.filter((s) => OWN_KINDS.has(s.kind));
  const rest = sources.filter((s) => !OWN_KINDS.has(s.kind));
  const pickerTitle = kind === 'grammar' ? t('detail.pickerGrammar') : kind === 'scenes' ? t('detail.pickerScenes') : t('detail.pickerWords');
  const modeMeta = isWordMatch ? wordMatchMode(activeMode) : undefined;
  const estimate = estimateOf(game.estimated_time);
  const selectedTitle = selected ? sourceText.title(selected, kind) : '';
  const name = gameText.title(game);

  return (
    <div className="container pb-32 pt-6 sm:pt-8 lg:pb-10">
      <Link to="/games" className={buttonVariants({ variant: 'ghost', size: 'sm', className: '-ms-3 mb-4 text-muted-foreground' })}>
        <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden /> {t('detail.allGames')}
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="min-w-0 space-y-8 lg:col-span-2">
          {/* Hero */}
          <header className="flex flex-col gap-5 sm:flex-row">
            <span className={cn('grid h-20 w-20 shrink-0 place-items-center rounded-3xl sm:h-24 sm:w-24', gameTile(game.color))}>
              <GameIcon icon={game.icon} className="h-10 w-10 sm:h-12 sm:w-12" />
            </span>
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{name}</h1>
              <p dir="auto" className="mt-1.5 text-muted-foreground">
                {gameText.description(game)}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {skill && (
                  <Badge variant="default">
                    <SkillIcon aria-hidden /> {t(`skills.${skill}.title`)}
                  </Badge>
                )}
                {estimate && (
                  <Badge variant="muted">
                    <Clock aria-hidden /> {estimate}
                  </Badge>
                )}
              </div>
              <div className="mt-5 hidden flex-col gap-3 sm:flex sm:flex-row sm:items-center">
                <Button onClick={play} disabled={!canPlay} size="lg" className="px-8">
                  <Play className="h-5 w-5 fill-current" aria-hidden /> {t('detail.play')}
                </Button>
                {selected && (
                  <p className="min-w-0 truncate text-sm text-muted-foreground">
                    {selected.emoji && <span className="me-1" aria-hidden>{selected.emoji}</span>}
                    <span dir="auto">{selectedTitle}</span>
                    {modeMeta && <span className="text-muted-foreground/80"> · {t(`modes.${modeMeta.id}.title`)}</span>}
                  </p>
                )}
              </div>
            </div>
          </header>

          {/* Word Match modes */}
          {isWordMatch && (
            <section aria-labelledby="mode-title">
              <h2 id="mode-title" className="mb-3 text-lg font-semibold tracking-tight">
                {t('detail.matchMode')}
              </h2>
              <ModePicker modes={modes} value={activeMode} onChange={chooseMode} />
            </section>
          )}

          {/* Source picker */}
          <section aria-labelledby="picker-title">
            <h2 id="picker-title" className="mb-3 text-lg font-semibold tracking-tight">
              {pickerTitle}
            </h2>
            {sourcesQuery.isPending ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-24 rounded-2xl" />
                ))}
              </div>
            ) : sourcesQuery.isError ? (
              <EmptyState
                compact
                icon={<CloudOff />}
                title={t('detail.sourcesFailed')}
                action={
                  <Button variant="outline" onClick={() => void sourcesQuery.refetch()}>
                    <RotateCcw className="h-4 w-4" aria-hidden /> {tc('retry')}
                  </Button>
                }
              />
            ) : sources.length === 0 ? (
              <EmptySources kind={kind} />
            ) : kind === 'scenes' ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {sources.map((s) => (
                  <SceneCard key={s.id} source={s} on={selected?.id === s.id} onSelect={() => choose(s.id)} />
                ))}
              </div>
            ) : kind === 'grammar' ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {sources.map((s) => (
                  <TopicCard key={s.id} source={s} kind={kind} on={selected?.id === s.id} onSelect={() => choose(s.id)} />
                ))}
              </div>
            ) : (
              <div className="space-y-5">
                {own.length > 0 && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {own.map((s) => (
                      <OwnCard key={s.id} source={s} kind={kind} on={selected?.id === s.id} onSelect={() => choose(s.id)} />
                    ))}
                  </div>
                )}
                {rest.length > 0 && (
                  <div>
                    <h3 className="mb-2.5 text-sm font-semibold text-muted-foreground">{t('detail.starterThemes')}</h3>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {rest.map((s) => (
                        <ThemeCard key={s.id} source={s} kind={kind} on={selected?.id === s.id} onSelect={() => choose(s.id)} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        {/* Side column */}
        <aside className="min-w-0 space-y-6">
          <StatsCard stats={statsQuery.data ?? null} loading={statsQuery.isPending} />
          <RecentCard rows={recentQuery.data ?? []} loading={recentQuery.isPending} sources={sources} kind={kind} />
          <HowToPlay steps={gameText.steps(game)} />
        </aside>
      </div>

      {/* Phone: keep Play in reach while browsing the lists (above the tab bar) */}
      {selected && (
        <div className="fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom,0px))] z-30 border-t bg-background/95 px-4 py-3 backdrop-blur sm:hidden lg:hidden">
          <div className="mx-auto flex max-w-lg items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-muted-foreground">{name}</p>
              <p className="truncate text-sm font-semibold text-foreground">
                {selected.emoji && <span aria-hidden>{selected.emoji} </span>}
                <span dir="auto">{selectedTitle}</span>
              </p>
            </div>
            <Button onClick={play} size="lg">
              <Play className="h-4 w-4 fill-current" aria-hidden /> {t('detail.play')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

/** Word Match modes: a radio group of cards; arrow keys move the choice. */
const ModePicker: React.FC<{ modes: typeof WORD_MATCH_MODES; value: string; onChange: (id: string) => void }> = ({ modes, value, onChange }) => {
  const t = useTranslations('games');
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const move = (from: number, delta: number) => {
    const next = (from + delta + modes.length) % modes.length;
    onChange(modes[next]!.id);
    refs.current[next]?.focus();
  };
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4" role="radiogroup" aria-labelledby="mode-title">
      {modes.map((m, i) => {
        const on = m.id === value;
        const MIcon = m.icon;
        return (
          <button
            key={m.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(m.id)}
            onKeyDown={(e) => {
              const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
              if (e.key === 'ArrowRight' || e.key === 'ArrowDown') move(i, e.key === 'ArrowRight' && rtl ? -1 : 1);
              else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') move(i, e.key === 'ArrowLeft' && rtl ? 1 : -1);
              else return;
              e.preventDefault();
            }}
            className={cn(
              'rounded-2xl border-2 p-3.5 text-start transition-[border-color,background-color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              on ? 'border-primary bg-primary/5 ring-2 ring-primary/15' : 'border-border bg-card hover:border-primary/40'
            )}
          >
            <MIcon className={cn('mb-2 h-5 w-5', on ? 'text-primary' : 'text-muted-foreground')} aria-hidden />
            <p className={cn('text-sm font-semibold', on ? 'text-primary' : 'text-foreground')}>{t(`modes.${m.id}.title`)}</p>
          </button>
        );
      })}
    </div>
  );
};

// ---- picker cards ----

interface CardProps {
  source: GameSource;
  kind: GameKind;
  on: boolean;
  onSelect: () => void;
}

const selectedCls = (on: boolean) =>
  cn(
    'relative rounded-2xl border-2 text-start transition-[border-color,background-color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
    on ? 'border-primary bg-primary/5 ring-2 ring-primary/15' : 'border-border bg-card hover:border-primary/40 hover:shadow-soft'
  );

const Best: React.FC<{ source: GameSource }> = ({ source }) => {
  const t = useTranslations('games');
  return source.best_accuracy !== null && source.plays > 0 ? (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-success" title={t('detail.bestAccuracyTitle')}>
      <Target className="h-3 w-3" aria-hidden /> {source.best_accuracy}%
    </span>
  ) : null;
};

const SelectedMark: React.FC<{ on: boolean }> = ({ on }) =>
  on ? (
    <span className="absolute end-2.5 top-2.5 grid h-5 w-5 place-items-center rounded-full bg-primary text-primary-foreground" aria-hidden>
      <Check className="h-3 w-3" />
    </span>
  ) : null;

const OwnCard: React.FC<CardProps> = ({ source: s, kind, on, onSelect }) => {
  const unitOf = useUnit();
  const sourceText = useSourceText();
  const description = sourceText.description(s, kind);
  return (
  <button
    onClick={onSelect}
    aria-pressed={on}
    type="button"
    className={cn(selectedCls(on), 'flex gap-3 p-4', s.kind === 'mix' && 'sm:col-span-2')}
  >
    <span className={cn('grid h-11 w-11 shrink-0 place-items-center rounded-full text-2xl', s.kind === 'mix' ? 'bg-primary/10' : 'bg-muted')} aria-hidden>
      {s.emoji}
    </span>
    <span className="flex-1 min-w-0 pe-5">
      <span className="block font-semibold text-foreground">{sourceText.title(s, kind)}</span>
      {description && <span dir="auto" className="block text-sm text-muted-foreground line-clamp-2 mt-0.5">{description}</span>}
      <span className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
        <span>{unitOf(kind, s.count)}</span>
        <Best source={s} />
      </span>
    </span>
    <SelectedMark on={on} />
  </button>
  );
};

const ThemeCard: React.FC<CardProps> = ({ source: s, kind, on, onSelect }) => {
  const unitOf = useUnit();
  return (
  <button type="button" onClick={onSelect} aria-pressed={on} className={cn(selectedCls(on), 'p-3.5')}>
    <span className={cn('mb-2 grid h-10 w-10 place-items-center rounded-full text-xl', getTopicAccentBg(s.accent))} aria-hidden>{s.emoji}</span>
    <span dir="auto" className="block pe-4 text-sm font-semibold leading-tight text-foreground">{s.title}</span>
    <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
      {s.level && <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">{s.level}</span>}
      <span>{unitOf(kind, s.count)}</span>
      <Best source={s} />
    </span>
    <SelectedMark on={on} />
  </button>
  );
};

const TopicCard: React.FC<CardProps> = ({ source: s, kind, on, onSelect }) => {
  const unitOf = useUnit();
  return (
  <button type="button" onClick={onSelect} aria-pressed={on} className={cn(selectedCls(on), 'flex gap-3 p-4')}>
    <span className={cn('grid h-11 w-11 shrink-0 place-items-center rounded-full text-2xl', getTopicAccentBg(s.accent))} aria-hidden>{s.emoji}</span>
    <span className="min-w-0 flex-1 pe-5">
      <span dir="auto" className="block font-semibold text-foreground">{s.title}</span>
      {s.description && <span dir="auto" className="mt-0.5 line-clamp-2 block text-sm text-muted-foreground">{s.description}</span>}
      <span className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
        {s.level && <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">{s.level}</span>}
        <span>{unitOf(kind, s.count)}</span>
        <Best source={s} />
      </span>
    </span>
    <SelectedMark on={on} />
  </button>
  );
};

const SceneCard: React.FC<{ source: GameSource; on: boolean; onSelect: () => void }> = ({ source: s, on, onSelect }) => {
  const t = useTranslations('games');
  const unitOf = useUnit();
  const sourceText = useSourceText();
  const description = sourceText.description(s, 'scenes');
  const [broken, setBroken] = useState(false);
  // Some thumbnails are stored inline as data: URIs; `mediaUrl` would prefix them with the server.
  const thumb = broken ? null : s.thumbnail_url?.startsWith('data:') ? s.thumbnail_url : mediaUrl(s.thumbnail_url);
  return (
    <button type="button" onClick={onSelect} aria-pressed={on} className={cn(selectedCls(on), 'overflow-hidden')}>
      <span className="relative block aspect-video bg-cinema">
        {thumb ? (
          <img src={thumb} alt="" loading="lazy" onError={() => setBroken(true)} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-4xl" aria-hidden>{s.emoji}</span>
        )}
        {s.watched && (
          <Badge variant="dark" className="absolute start-2 top-2 bg-black/60">
            <Eye aria-hidden /> {t('detail.watched')}
          </Badge>
        )}
      </span>
      <span className="block p-3.5 pe-8">
        <span dir="auto" className="block font-semibold text-foreground leading-tight line-clamp-2">{sourceText.title(s, 'scenes')}</span>
        {description && <span dir="auto" className="block text-xs text-muted-foreground mt-0.5 line-clamp-1">{description}</span>}
        <span className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
          <span>{unitOf('scenes', s.count)}</span>
          <Best source={s} />
        </span>
      </span>
      <SelectedMark on={on} />
    </button>
  );
};

const EmptySources: React.FC<{ kind: GameKind }> = ({ kind }) => {
  const t = useTranslations('games');
  const key = kind === 'scenes' ? 'Scenes' : kind === 'grammar' ? 'Grammar' : 'Words';
  const action = kind === 'scenes' ? { to: '/movies', label: t('detail.browseFilms') } : kind === 'words' ? { to: '/decks', label: t('detail.openReview') } : null;
  return (
    <EmptyState
      compact
      icon={<Inbox />}
      title={t(`detail.empty${key}Title`)}
      description={t(`detail.empty${key}Body`)}
      action={
        action && (
          <Link to={action.to} className={buttonVariants({ variant: 'soft' })}>
            {action.label} <ChevronRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        )
      }
    />
  );
};

// ---- side cards ----

const StatsCard: React.FC<{ stats: { games_played: number; high_score: number; best_time: number | null; accuracy: number } | null; loading: boolean }> = ({
  stats,
  loading,
}) => {
  const t = useTranslations('games');
  const format = useFormatter();
  return (
    <section aria-labelledby="stats-title">
      <h2 id="stats-title" className="mb-3 text-lg font-semibold tracking-tight">
        {t('detail.stats')}
      </h2>
      {loading ? (
        <div className="grid grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-[4.75rem] rounded-2xl" />
          ))}
        </div>
      ) : !stats || stats.games_played === 0 ? (
        <p className="rounded-2xl border border-dashed p-4 text-sm text-muted-foreground">{t('detail.noStats')}</p>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <StatTile className="p-3" icon={<Hash />} tone="primary" label={t('detail.gamesPlayed')} value={format.number(stats.games_played)} />
          <StatTile className="p-3" icon={<Trophy />} tone="reward" label={t('detail.highScore')} value={format.number(stats.high_score)} />
          <StatTile
            className="p-3"
            icon={<Timer />}
            tone="info"
            label={t('detail.bestTime')}
            value={<span dir="ltr">{stats.best_time ? formatTime(stats.best_time) : '—'}</span>}
          />
          <StatTile className="p-3" icon={<Target />} tone="success" label={t('detail.bestAccuracy')} value={`${stats.accuracy}%`} />
        </div>
      )}
    </section>
  );
};

const RecentCard: React.FC<{ rows: GameResultRow[]; loading: boolean; sources: GameSource[]; kind: GameKind }> = ({ rows, loading, sources, kind }) => {
  const t = useTranslations('games');
  const format = useFormatter();
  const sourceLabel = useSourceLabel(kind);
  const formatDate = useFormatDate();
  if (!loading && rows.length === 0) return null;
  return (
    <Card className="p-5">
      <h2 className="mb-3 font-semibold">{t('detail.recent')}</h2>
      {loading ? (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-10 rounded-lg" />
          ))}
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {rows.map((r) => {
            const m = wordMatchMode(r.mode);
            return (
              <li key={r._id} className="flex items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">
                    <span dir="auto">{sourceLabel(r.topic_id, sources)}</span>
                    {m && <span className="font-normal text-muted-foreground"> · {t(`modes.${m.id}.short`)}</span>}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(r.createdAt)} · <span dir="ltr">{formatTime(r.time_seconds)}</span>
                  </p>
                </div>
                <div className="shrink-0 text-end">
                  <p className="text-sm font-bold tabular-nums text-foreground">{format.number(r.score)}</p>
                  <p className={cn('text-xs font-semibold', r.accuracy >= 80 ? 'text-success' : r.accuracy >= 50 ? 'text-warning-ink' : 'text-muted-foreground')}>
                    {r.accuracy}%
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
};

const HowToPlay: React.FC<{ steps: { title: string; description?: string }[] }> = ({ steps }) => {
  const t = useTranslations('games');
  if (steps.length === 0) return null;
  return (
    <Card className="p-5">
      <h2 className="mb-3 font-semibold">{t('detail.howToPlay')}</h2>
      <ol className="space-y-3">
        {steps.slice(0, 3).map((step, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary" aria-hidden>
              {i + 1}
            </span>
            <div className="min-w-0">
              <p dir="auto" className="text-sm font-semibold text-foreground">
                {step.title}
              </p>
              {step.description && (
                <p dir="auto" className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
};

const DetailSkeleton: React.FC = () => {
  const t = useTranslations('games');
  return (
    <div className="container pb-10 pt-6 sm:pt-8" aria-busy="true" aria-label={t('detail.loading')}>
      <Skeleton className="mb-5 h-4 w-24" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="flex gap-5">
            <Skeleton className="h-24 w-24 shrink-0 rounded-3xl" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-12 w-40 rounded-xl" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-28 rounded-2xl" />
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <Skeleton className="h-44 rounded-2xl" />
          <Skeleton className="h-56 rounded-2xl" />
        </div>
      </div>
    </div>
  );
};
