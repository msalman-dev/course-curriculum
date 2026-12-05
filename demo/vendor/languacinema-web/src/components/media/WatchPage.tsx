'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  ArrowLeft,
  BookA,
  Check,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  Languages,
  ListVideo,
  Pause,
  Play,
  Plus,
  Repeat,
  RotateCcw,
  SkipBack,
  SkipForward,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { api } from '@/lib/api';
import { contentProps } from '@/lib/languages';
import { languageIdOf } from '@/lib/languageAvailability';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useExperience } from '@/contexts/ExperienceContext';
import { useToast } from '@/contexts/ToastContext';
import { Header } from '@/components/layout/Header';
import { RichText } from '@/components/common/RichText';
import { LearnerTranslation } from '@/components/common/LearnerTranslation';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Card } from '@/components/ui/Card';
import { Dialog } from '@/components/ui/Dialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import type { ClipPlayer } from '@/components/movies/videoPlayerAdapter';
import type { Cue, Deck, WordAssociation } from '@/types';
import { MediaSurface, useClipClock, type MediaSource } from './MediaSurface';
import { SpeedPicker } from './PronounceSearch';
import { SearchField } from './SearchField';
import { WordSheet } from './WordSheet';
import { formatClock, splitMatches, useLanguageCode } from './mediaUtils';

type WatchKind = 'movie' | 'video';
/** continuous: plays on, the line follows. line: plays the current line once, then stops. */
type Mode = 'continuous' | 'line';

export interface WatchItem {
  title: string;
  /** Channel name, shown under the title. */
  subtitle?: string | null;
  languageId?: string;
}

const wordIdOf = (a: WordAssociation): string | null =>
  a.word_id ? (typeof a.word_id === 'object' ? (a.word_id as { _id: string })._id : String(a.word_id)) : null;

/**
 * The watch page for a film or a video: the picture, line-by-line controls (a replay
 * plays exactly one subtitle line, then stops), the active line with tappable words, the
 * transcript, and the words and grammar of the current line.
 */
export function WatchPage({
  kind,
  loading,
  item,
  source,
  sourceError,
  cues,
  backHref,
  studyHref,
  externalHref,
}: {
  kind: WatchKind;
  loading: boolean;
  item: WatchItem | null;
  source: MediaSource | null;
  sourceError?: boolean;
  cues: Cue[];
  backHref: string;
  studyHref?: string;
  externalHref?: string;
}) {
  const t = useTranslations('movies.watch');
  const { user } = useAuth();
  const toast = useToast();
  const { reducedMotion } = useExperience();
  const code = useLanguageCode(item?.languageId);
  const content = contentProps(code);

  const player = useRef<ClipPlayer | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const [looping, setLooping] = useState(false);
  const [rate, setRate] = useState(1);
  const [muted, setMuted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [showTranslation, setShowTranslation] = useState(true);
  const [showTranscript, setShowTranscript] = useState(true);
  const [query, setQuery] = useState('');
  const [assocByCue, setAssocByCue] = useState<Record<string, WordAssociation[]>>({});
  const [openWord, setOpenWord] = useState<string | null>(null);
  const [savedByCue, setSavedByCue] = useState<Record<string, boolean>>({});
  const [saveOpen, setSaveOpen] = useState(false);

  const mode = useRef<Mode>('continuous');
  // After a seek, YouTube reports the old time for a moment; ignore ticks until it lands.
  const seekTarget = useRef<number | null>(null);
  const state = useRef({ index, looping, cues });
  state.current = { index, looping, cues };
  const transcriptRef = useRef<HTMLOListElement>(null);

  const cue = cues[index];
  const hasCues = cues.length > 0;

  // ── Playback ──
  const lineAt = (time: number) => {
    let at = 0;
    for (let i = 0; i < cues.length; i++) {
      if (time >= cues[i]!.start) at = i;
      else break;
    }
    return at;
  };

  useClipClock(player, playing, (time) => {
    const { index: i, looping: loop, cues: list } = state.current;
    const current = list[i];
    if (!current) return;
    if (seekTarget.current !== null) {
      if (Math.abs(time - seekTarget.current) > 1) return;
      seekTarget.current = null;
    }
    if (loop || mode.current === 'line') {
      if (time >= current.end) {
        if (loop) {
          seekTarget.current = current.start;
          player.current?.seekTo(current.start, true);
        } else player.current?.pauseVideo();
      }
      return;
    }
    const last = list[list.length - 1]!;
    if (time >= last.end + 1) {
      player.current?.pauseVideo();
      setEnded(true);
      return;
    }
    const at = lineAt(time);
    if (at !== i) setIndex(at);
  });

  const seekLine = (i: number) => {
    const c = cues[i];
    if (!c) return;
    setIndex(i);
    state.current.index = i;
    seekTarget.current = c.start;
    player.current?.seekTo(c.start, true);
  };
  /** Play exactly line `i`, then stop. */
  const playLine = (i: number) => {
    if (!player.current || !cues[i]) return;
    setEnded(false);
    mode.current = 'line';
    seekLine(i);
    player.current.playVideo();
  };
  const togglePlay = () => {
    const p = player.current;
    if (!p) return;
    if (playing) return p.pauseVideo();
    setEnded(false);
    mode.current = 'continuous';
    p.playVideo();
  };
  const go = (i: number) => {
    if (i >= cues.length) {
      player.current?.pauseVideo();
      setEnded(true);
      return;
    }
    if (i < 0) return;
    setEnded(false);
    if (playing && mode.current === 'continuous') seekLine(i);
    else playLine(i);
  };
  const toggleLoop = () => {
    const next = !looping;
    setLooping(next);
    state.current.looping = next;
    if (next && !playing) playLine(index);
  };
  const changeRate = (r: number) => {
    setRate(r);
    player.current?.setPlaybackRate(r);
  };
  const toggleMute = () => {
    if (!player.current) return;
    if (muted) player.current.unMute();
    else player.current.mute();
    setMuted(!muted);
  };
  const watchAgain = () => {
    setEnded(false);
    mode.current = 'continuous';
    seekLine(0);
    player.current?.playVideo();
  };

  const removeLine = async (c: Cue) => {
    try {
      const res = await api.removeCueFromReview(c._id);
      if (res.success) {
        setSavedByCue((prev) => ({ ...prev, [c._id]: false }));
        toast.success(t('lineRemoved'));
      } else toast.error(t('lineRemoveFailed'));
    } catch {
      toast.error(t('lineRemoveFailed'));
    }
  };

  // ── Per-line data: tappable words, saved state ──
  useEffect(() => {
    if (!cue || assocByCue[cue._id]) return;
    let cancelled = false;
    api
      .getCueWithWordAssociations(cue._id)
      .then((res) => {
        if (!cancelled && res.success && res.data) setAssocByCue((prev) => ({ ...prev, [cue._id]: res.data.word_associations || [] }));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [cue, assocByCue]);

  useEffect(() => {
    if (!cue || !user || cue._id in savedByCue) return;
    let cancelled = false;
    api
      .checkCueInReview(cue._id)
      .then((res) => {
        if (!cancelled && res.success) setSavedByCue((prev) => ({ ...prev, [cue._id]: !!res.data?.inReview }));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [cue, user, savedByCue]);

  // Keep the active line in the middle of the transcript panel (the panel scrolls, not the page).
  useEffect(() => {
    const list = transcriptRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-line="${index}"]`);
    if (!list || !el) return;
    const delta = el.offsetTop - list.offsetTop - (list.clientHeight - el.clientHeight) / 2;
    list.scrollTo({ top: delta, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [index, showTranscript]);

  const assocs = useMemo(() => {
    if (!cue) return [];
    return (assocByCue[cue._id] || [])
      .filter((a) => typeof a.start_index === 'number' && typeof a.end_index === 'number' && a.start_index >= 0 && a.end_index <= cue.text.length && a.start_index < a.end_index)
      .sort((a, b) => a.start_index - b.start_index);
  }, [cue, assocByCue]);

  const notes = useMemo(() => {
    if (!cue) return [];
    const rows = [...(cue.annotations || []), ...(cue.insights || [])] as unknown[];
    return rows.filter((r): r is { _id?: string; title?: string; content: string } => !!r && typeof r === 'object' && !!(r as { content?: string }).content);
  }, [cue]);

  const q = query.trim();
  const matches = useMemo(() => {
    const ql = q.toLocaleLowerCase();
    return cues
      .map((c, i) => ({ c, i }))
      .filter(({ c }) => !ql || c.text.toLocaleLowerCase().includes(ql) || c.translations?.some((tr) => tr.text?.toLocaleLowerCase().includes(ql)));
  }, [cues, q]);

  const highlight = (text: string) =>
    splitMatches(text, q).map((p, i) =>
      p.match ? (
        <mark key={i} className="rounded bg-reward/25 px-0.5 text-foreground">
          {p.text}
        </mark>
      ) : (
        <React.Fragment key={i}>{p.text}</React.Fragment>
      )
    );

  if (loading) return <WatchSkeleton />;

  if (!item) {
    return (
      <Shell>
        <div className="container py-16">
          <EmptyState
            icon={<ListVideo />}
            title={t('notFound', { kind })}
            action={
              <Link href={backHref} className={buttonVariants()}>
                {t('back', { kind })}
              </Link>
            }
          />
        </div>
      </Shell>
    );
  }

  const saved = cue ? !!savedByCue[cue._id] : false;
  const unavailable = sourceError || failed || !source;
  const iconBtn =
    'grid h-10 w-10 shrink-0 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:opacity-30';

  const renderCaption = (c: Cue) => {
    const nodes: React.ReactNode[] = [];
    let cursor = 0;
    assocs.forEach((a, i) => {
      if (a.start_index < cursor) return;
      if (a.start_index > cursor) nodes.push(c.text.slice(cursor, a.start_index));
      const id = wordIdOf(a);
      nodes.push(
        id ? (
          <button
            key={i}
            type="button"
            onClick={() => {
              player.current?.pauseVideo();
              setOpenWord(id);
            }}
            title={t('wordHint')}
            className="rounded-md px-0.5 underline decoration-primary/50 decoration-dotted underline-offset-[6px] transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {c.text.slice(a.start_index, a.end_index)}
          </button>
        ) : (
          c.text.slice(a.start_index, a.end_index)
        )
      );
      cursor = a.end_index;
    });
    if (cursor < c.text.length) nodes.push(c.text.slice(cursor));
    return nodes;
  };

  return (
    <Shell>
      <div className="container py-6 sm:py-8">
        <Link href={backHref} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
          {t('back', { kind })}
        </Link>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h1 className="break-words text-start text-2xl font-bold tracking-tight sm:text-3xl">
              <bdi {...content}>{item.title}</bdi>
            </h1>
            {item.subtitle && (
              <p className="mt-1 text-sm text-muted-foreground">
                <bdi dir="auto">{item.subtitle}</bdi>
              </p>
            )}
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {externalHref && (
              <a href={externalHref} target="_blank" rel="noreferrer" className={buttonVariants({ variant: 'outline' })}>
                <ExternalLink className="h-4 w-4" aria-hidden />
                {t('watchOnYouTube')}
              </a>
            )}
            {studyHref && hasCues && (
              <Link href={studyHref} className={buttonVariants()}>
                <GraduationCap className="h-4 w-4" aria-hidden />
                {t('studyParts')}
              </Link>
            )}
          </div>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-3">
          <div className="min-w-0 space-y-5 lg:col-span-2">
            {/* Player */}
            <section aria-label={t('playerLabel')} className="overflow-hidden rounded-3xl bg-cinema text-cinema-foreground shadow-lift">
              <div className="relative aspect-video bg-black">
                {source && !sourceError && (
                  <MediaSurface
                    source={source}
                    startAt={cues[0]?.start ?? 0}
                    label={item.title}
                    onReady={(p) => {
                      player.current = p;
                      p.setPlaybackRate(rate);
                      setReady(true);
                    }}
                    onPlayingChange={setPlaying}
                    onEnded={() => setEnded(true)}
                    onError={() => setFailed(true)}
                  />
                )}
                {unavailable ? (
                  <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-white/75">{t('videoUnavailable', { kind })}</div>
                ) : (
                  !ready && (
                    <div className="absolute inset-0 grid place-items-center text-sm text-white/70" role="status">
                      {t('loadingPlayer')}
                    </div>
                  )
                )}
                {ended && (
                  <div className="absolute inset-0 grid animate-fade-in place-items-center bg-cinema/90 p-6 text-center">
                    <div className="max-w-sm">
                      <span className="mx-auto grid h-14 w-14 animate-bounce-in place-items-center rounded-2xl bg-reward/20 text-reward" aria-hidden>
                        <Trophy className="h-7 w-7" />
                      </span>
                      <h2 className="mt-4 text-xl font-bold">{t('endTitle')}</h2>
                      <p className="mt-1 text-sm text-white/70">{studyHref ? t('endBodyStudy', { kind }) : t('endBody', { kind })}</p>
                      <div className="mt-5 flex flex-wrap justify-center gap-2">
                        {studyHref && hasCues && (
                          <Link href={studyHref} className={buttonVariants({ className: 'shadow-glow' })}>
                            <GraduationCap className="h-4 w-4" aria-hidden />
                            {t('studyParts')}
                          </Link>
                        )}
                        <Button variant="inverse" onClick={watchAgain}>
                          <RotateCcw className="h-4 w-4" aria-hidden />
                          {t('watchAgain')}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Transport controls and timelines aren't mirrored in right-to-left interfaces. */}
              <div className="space-y-3 p-3 sm:p-4" dir="ltr">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {hasCues && (
                      <button type="button" onClick={() => go(index - 1)} disabled={!ready || index === 0} className={iconBtn} aria-label={t('prevLine')} title={t('prevLine')}>
                        <SkipBack className="h-5 w-5" aria-hidden />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={togglePlay}
                      disabled={!ready || unavailable}
                      className="grid h-12 w-12 place-items-center rounded-full bg-white text-cinema shadow-soft transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:opacity-40"
                      aria-label={playing ? t('pause') : t('play')}
                    >
                      {playing ? <Pause className="h-5 w-5 fill-current" aria-hidden /> : <Play className="h-5 w-5 translate-x-px fill-current" aria-hidden />}
                    </button>
                    {hasCues && (
                      <>
                        <button type="button" onClick={() => go(index + 1)} disabled={!ready} className={iconBtn} aria-label={t('nextLine')} title={t('nextLine')}>
                          <SkipForward className="h-5 w-5" aria-hidden />
                        </button>
                        <button type="button" onClick={() => playLine(index)} disabled={!ready} className={iconBtn} aria-label={t('replayLine')} title={t('replayLine')}>
                          <RotateCcw className="h-5 w-5" aria-hidden />
                        </button>
                        <button
                          type="button"
                          onClick={toggleLoop}
                          disabled={!ready}
                          aria-pressed={looping}
                          className={cn(iconBtn, looping && 'bg-white/15 text-reward')}
                          aria-label={t('loop')}
                          title={t('loop')}
                        >
                          <Repeat className="h-5 w-5" aria-hidden />
                        </button>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <SpeedPicker value={rate} onChange={changeRate} label={t('speed')} />
                    <button type="button" onClick={toggleMute} disabled={!ready} className={iconBtn} aria-label={muted ? t('unmute') : t('mute')} title={muted ? t('unmute') : t('mute')}>
                      {muted ? <VolumeX className="h-5 w-5" aria-hidden /> : <Volume2 className="h-5 w-5" aria-hidden />}
                    </button>
                  </div>
                </div>
                {hasCues && (
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={0}
                      max={Math.max(cues.length - 1, 0)}
                      value={index}
                      onChange={(e) => {
                        setEnded(false);
                        seekLine(Number(e.target.value));
                      }}
                      disabled={!ready}
                      aria-label={t('lineSlider')}
                      aria-valuetext={t('lineOf', { n: index + 1, total: cues.length })}
                      className="h-1.5 min-w-0 flex-1 cursor-pointer accent-primary disabled:cursor-default"
                    />
                    <span dir="auto" className="shrink-0 text-xs tabular-nums text-white/70">
                      {t('lineOf', { n: index + 1, total: cues.length })}
                    </span>
                  </div>
                )}
              </div>
            </section>

            {/* The current line */}
            {cue ? (
              <Card className="p-5 text-center sm:p-6">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span dir="ltr" className="text-xs tabular-nums text-muted-foreground">
                    {formatClock(cue.start)} – {formatClock(cue.end)}
                  </span>
                  {!!cue.translations?.length && (
                    <Button variant="ghost" size="sm" onClick={() => setShowTranslation((v) => !v)} aria-pressed={showTranslation}>
                      <Languages className="h-4 w-4" aria-hidden />
                      {showTranslation ? t('hideTranslation') : t('showTranslation')}
                    </Button>
                  )}
                </div>
                <p {...content} className="text-2xl font-bold leading-snug sm:text-3xl">
                  {renderCaption(cue)}
                </p>
                {showTranslation && (
                  <LearnerTranslation translations={cue.translations} contentLanguageId={item.languageId} className="mt-3 text-lg text-muted-foreground" />
                )}
                {user && (
                  <div className="mt-5 flex justify-center">
                    {saved ? (
                      <Button variant="outline" onClick={() => void removeLine(cue)} className="border-success/40 text-success">
                        <Check className="h-4 w-4" aria-hidden />
                        {t('savedLine')}
                      </Button>
                    ) : (
                      <Button variant="outline" onClick={() => setSaveOpen(true)}>
                        <Plus className="h-4 w-4" aria-hidden />
                        {t('saveLine')}
                      </Button>
                    )}
                  </div>
                )}
              </Card>
            ) : (
              <EmptyState compact icon={<ListVideo />} title={t('noSubtitles', { kind })} />
            )}

            {/* Transcript */}
            {hasCues && (
              <Card className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowTranscript((v) => !v)}
                  aria-expanded={showTranscript}
                  aria-controls="watch-transcript"
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-start transition-colors hover:bg-accent/50"
                >
                  <span className="flex items-center gap-2 font-semibold">
                    <ListVideo className="h-5 w-5 text-primary" aria-hidden />
                    {t('transcript')}
                    <span className="text-sm font-normal text-muted-foreground">
                      · {q ? t('matchCount', { matches: matches.length, total: cues.length }) : t('lineCount', { count: cues.length })}
                    </span>
                  </span>
                  <ChevronDown className={cn('h-5 w-5 text-muted-foreground transition-transform', showTranscript && 'rotate-180')} aria-hidden />
                </button>
                {showTranscript && (
                  <div id="watch-transcript" className="border-t">
                    <div className="p-3">
                      <SearchField value={query} onChange={setQuery} label={t('searchTranscript')} inputClassName="h-10" />
                    </div>
                    {matches.length === 0 ? (
                      <p className="px-5 pb-8 pt-4 text-center text-sm text-muted-foreground">
                        {t.rich('noLinesMatch', { query: q, q: (c) => <bdi dir="auto">“{c}”</bdi> })}
                      </p>
                    ) : (
                      <ol ref={transcriptRef} className="relative max-h-[50vh] space-y-0.5 overflow-y-auto px-2 pb-2">
                        {matches.map(({ c, i }) => (
                          <li key={c._id} data-line={i}>
                            <button
                              type="button"
                              onClick={() => playLine(i)}
                              aria-current={i === index ? 'true' : undefined}
                              className={cn(
                                'flex w-full gap-3 rounded-xl px-3 py-2.5 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                i === index ? 'bg-primary/10' : 'hover:bg-muted'
                              )}
                            >
                              <span dir="ltr" className="w-12 shrink-0 pt-0.5 text-start text-xs tabular-nums text-muted-foreground">
                                {formatClock(c.start)}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span {...content} className={cn('block text-start font-medium', i === index && 'text-primary')}>
                                  {highlight(c.text)}
                                </span>
                                {showTranslation && (
                                  <LearnerTranslation
                                    translations={c.translations}
                                    contentLanguageId={item.languageId}
                                    className="mt-0.5 text-start text-sm text-muted-foreground"
                                    render={highlight}
                                  />
                                )}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                )}
              </Card>
            )}
          </div>

          {/* Words and grammar of the current line */}
          <aside className="space-y-5 lg:sticky lg:top-24">
            <Card className="p-5">
              <h2 className="flex items-center gap-2 font-semibold">
                <BookA className="h-4 w-4 text-primary" aria-hidden />
                {t('vocabTitle')}
                {assocs.length > 0 && <Badge variant="muted">{assocs.length}</Badge>}
              </h2>
              {!cue || assocs.length === 0 ? (
                <p className="mt-2 text-sm text-muted-foreground">{t('noVocab')}</p>
              ) : (
                <ul className="mt-2 divide-y">
                  {assocs.map((a, i) => {
                    const id = wordIdOf(a);
                    const phrase = cue.text.slice(a.start_index, a.end_index);
                    return (
                      <li key={i}>
                        <button
                          type="button"
                          disabled={!id}
                          onClick={() => id && setOpenWord(id)}
                          className="flex w-full items-center justify-between gap-3 py-2.5 text-start transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span {...content} className="font-semibold">
                            {phrase}
                          </span>
                          <span className="text-xs text-muted-foreground">{t('openWord')}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Card>

            {notes.length > 0 && (
              <Card className="border-primary/20 bg-primary/5 p-5">
                <h2 className="flex items-center gap-2 font-semibold">
                  <GraduationCap className="h-4 w-4 text-primary" aria-hidden />
                  {t('grammarFocus')}
                </h2>
                {notes[0]!.title && (
                  <p dir="auto" className="mt-2 text-start font-semibold">
                    {notes[0]!.title}
                  </p>
                )}
                <div className="mt-1 max-h-60 overflow-y-auto text-sm text-muted-foreground">
                  <RichText html={notes[0]!.content} />
                </div>
              </Card>
            )}
          </aside>
        </div>
      </div>

      <WordSheet wordId={openWord} onClose={() => setOpenWord(null)} languageCode={code} />
      {cue && user && (
        <SaveLineDialog
          open={saveOpen}
          onClose={() => setSaveOpen(false)}
          cue={cue}
          languageId={item.languageId}
          contentCode={code}
          onSaved={() => setSavedByCue((prev) => ({ ...prev, [cue._id]: true }))}
        />
      )}
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
    </div>
  );
}

function WatchSkeleton() {
  return (
    <Shell>
      <div className="container py-6 sm:py-8" role="status">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="mt-4 h-8 w-2/3" />
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <Skeleton className="aspect-video rounded-3xl" />
            <Skeleton className="h-36 rounded-2xl" />
          </div>
          <Skeleton className="h-48 rounded-2xl" />
        </div>
      </div>
    </Shell>
  );
}

/** Save the current line to a review deck (the default one, or one the learner picks). */
function SaveLineDialog({
  open,
  onClose,
  cue,
  languageId,
  contentCode,
  onSaved,
}: {
  open: boolean;
  onClose: () => void;
  cue: Cue;
  languageId?: string;
  contentCode?: string;
  onSaved: () => void;
}) {
  const t = useTranslations('movies.watch');
  const tc = useTranslations('common');
  const { success, error } = useToast();
  const [decks, setDecks] = useState<Deck[]>([]);
  const [deckId, setDeckId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    setDeckId(null);
    api
      .getUserDecks({ target_language_id: languageId ? languageIdOf(languageId) : undefined, archived: false })
      .then((res) => setDecks(res.success && res.data ? res.data : []))
      .catch(() => error(t('decksFailed')));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, languageId]);

  const save = async () => {
    setBusy(true);
    try {
      const res = await api.addCueToReview({ cue_id: cue._id, deck_id: deckId });
      if (res.success) {
        success(t('lineAdded'));
        onSaved();
        onClose();
      } else error(res.message || t('lineAddFailed'));
    } catch (err: unknown) {
      error((err as { response?: { data?: { message?: string } } })?.response?.data?.message || t('lineAddFailed'));
    } finally {
      setBusy(false);
    }
  };

  const options: { id: string | null; name: string; hint?: string; color?: string }[] = [
    { id: null, name: t('defaultDeck'), hint: t('defaultDeckHint') },
    ...decks.map((d) => ({ id: d._id, name: d.name, color: d.color ?? undefined })),
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('addToDeckTitle')}
      description={t('addToDeckIntro')}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            {tc('cancel')}
          </Button>
          <Button onClick={save} loading={busy}>
            <Plus className="h-4 w-4" aria-hidden />
            {t('addToDeck')}
          </Button>
        </>
      }
    >
      <div className="rounded-xl bg-muted p-4">
        <p {...contentProps(contentCode)} className="text-start font-semibold">
          {cue.text}
        </p>
        <LearnerTranslation translations={cue.translations} contentLanguageId={languageId} className="mt-1 text-start text-sm text-muted-foreground" />
      </div>
      <fieldset className="mt-4">
        <legend className="mb-2 text-sm font-medium">{t('chooseDeck')}</legend>
        <div className="max-h-64 space-y-2 overflow-y-auto">
          {options.map((o) => (
            <label
              key={o.id ?? 'default'}
              className={cn(
                'flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                deckId === o.id ? 'border-primary bg-primary/5' : 'hover:bg-accent'
              )}
            >
              <input type="radio" name="deck" checked={deckId === o.id} onChange={() => setDeckId(o.id)} className="h-4 w-4 accent-primary" />
              {o.color && <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: o.color }} aria-hidden />}
              <span className="min-w-0">
                <span dir="auto" className="block font-medium">
                  {o.name}
                </span>
                {o.hint && <span className="block text-sm text-muted-foreground">{o.hint}</span>}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </Dialog>
  );
}
