'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { BookA, ExternalLink, Pause, Play, Repeat, RotateCcw, SkipBack, SkipForward, Volume2, X } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { api } from '@/lib/api';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useExperience } from '@/contexts/ExperienceContext';
import { resolveMovieVideoUrl, type ClipPlayer } from '@/components/movies/videoPlayerAdapter';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { MediaSurface, useClipClock, type MediaSource } from './MediaSurface';
import { WordSheet } from './WordSheet';
import { extractYouTubeId, formatClock, splitWord, type MediaKind } from './mediaUtils';

type Target = 'Movie' | 'YouTubeVideo';
const KIND: Record<Target, MediaKind> = { Movie: 'movie', YouTubeVideo: 'video' };
const SPEEDS = [0.5, 0.75, 1];

interface Occurrence {
  _id: string;
  text: string;
  start: number;
  end: number;
  target_id: { _id: string; title?: string; name?: string } | string;
}

const parentOf = (o?: Occurrence) => (o && typeof o.target_id === 'object' ? o.target_id : null);

/** The "hear a word in real scenes" box at the top of the Movies and Videos lists. */
export function PronounceForm({ target, onSubmit }: { target: Target; onSubmit: (word: string) => void }) {
  const t = useTranslations('movies.pronounce');
  const [value, setValue] = useState('');
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim()) onSubmit(value.trim());
      }}
      className="flex gap-2"
    >
      <div className="relative min-w-0 flex-1">
        <Volume2 className="pointer-events-none absolute start-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={t('placeholder', { kind: KIND[target] })}
          aria-label={t('label')}
          dir={value ? 'auto' : undefined}
          className="h-12 ps-11 text-base"
        />
      </div>
      <Button type="submit" size="lg" disabled={!value.trim()} className="shrink-0 px-4 sm:px-6">
        <span className="hidden sm:inline">{t('submit')}</span>
        <Play className="h-4 w-4 fill-current sm:hidden" aria-hidden />
        <span className="sr-only sm:hidden">{t('submit')}</span>
      </Button>
    </form>
  );
}

/**
 * Every subtitle line that contains `word`, YouGlish-style: one player that jumps from
 * line to line and plays exactly that line, the list of lines, and the word's meaning.
 */
export function PronounceResults({ target, word, onClear }: { target: Target; word: string; onClear: () => void }) {
  const t = useTranslations('movies.pronounce');
  const { targetLanguageId, currentTarget } = useLanguagePrefs();
  const code = currentTarget?.abbreviation?.toLowerCase();
  const content = contentProps(code);
  const kind = KIND[target];
  const { reducedMotion } = useExperience();

  const [results, setResults] = useState<Occurrence[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [source, setSource] = useState<MediaSource | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [looping, setLooping] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [dictionaryWordId, setDictionaryWordId] = useState<string | null>(null);
  const [openWord, setOpenWord] = useState<string | null>(null);

  const player = useRef<ClipPlayer | null>(null);
  const loadedKey = useRef<string | null>(null);
  const pending = useRef<{ start: number; autoplay: boolean } | null>(null);
  const line = useRef<{ start: number; end: number } | null>(null);
  // After a seek, YouTube reports the old time for a moment; ignore ticks until it lands.
  const settling = useRef(false);
  const sourceCache = useRef<Record<string, MediaSource | null>>({});
  const listRef = useRef<HTMLOListElement>(null);
  const speedRef = useRef(speed);
  speedRef.current = speed;
  const loopRef = useRef(looping);
  loopRef.current = looping;

  // Lines containing the word.
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setResults([]);
    setIndex(0);
    (async () => {
      try {
        const res = await api.getCues({ search: word, target_model: target, limit: 100 });
        if (!cancelled) setResults(res.success && Array.isArray(res.data) ? res.data : []);
      } catch {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [word, target]);

  // The word itself, when the dictionary has it.
  useEffect(() => {
    let cancelled = false;
    setDictionaryWordId(null);
    api
      .getWords({ search: word, target_language_id: targetLanguageId, limit: 5 })
      .then((res) => {
        if (cancelled || !res.success || !Array.isArray(res.data)) return;
        const lower = word.toLocaleLowerCase();
        setDictionaryWordId(res.data.find((w) => w.target_text?.toLocaleLowerCase() === lower)?._id ?? null);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [word, targetLanguageId]);

  const resolveSource = useCallback(
    async (parentId: string): Promise<MediaSource | null> => {
      if (parentId in sourceCache.current) return sourceCache.current[parentId] ?? null;
      let src: MediaSource | null = null;
      try {
        if (target === 'Movie') {
          const url = await resolveMovieVideoUrl(parentId);
          if (url) src = { kind: 'file', url };
        } else {
          const res = await api.getYouTubeVideoById(parentId);
          const yid = res.success && res.data ? res.data.youtube_id || extractYouTubeId(res.data.youtube_url) : null;
          if (yid) src = { kind: 'youtube', youtubeId: yid };
        }
      } catch {
        src = null;
      }
      sourceCache.current[parentId] = src;
      return src;
    },
    [target]
  );

  const apply = (p: ClipPlayer) => {
    const next = pending.current;
    if (!next) return;
    pending.current = null;
    p.setPlaybackRate(speedRef.current);
    settling.current = true;
    p.seekTo(next.start, true);
    if (next.autoplay) p.playVideo();
  };

  const load = useCallback(
    async (i: number, autoplay: boolean) => {
      const occ = results[i];
      const parent = parentOf(occ);
      if (!occ || !parent) return;
      line.current = { start: occ.start, end: occ.end };
      player.current?.pauseVideo();
      const src = await resolveSource(parent._id);
      if (!src) {
        setUnavailable(true);
        return;
      }
      setUnavailable(false);
      pending.current = { start: occ.start, autoplay };
      const key = src.kind === 'file' ? src.url : src.youtubeId;
      if (loadedKey.current === key && player.current && ready) apply(player.current);
      else {
        loadedKey.current = key;
        setReady(false);
        setSource(src);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [results, resolveSource, ready]
  );

  // Prepare the first line once results arrive (no autoplay).
  useEffect(() => {
    if (!loading && results.length) void load(0, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, results]);

  // Keep the current result in view inside the list.
  useEffect(() => {
    const el = listRef.current?.children[index] as HTMLElement | undefined;
    el?.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [index]);

  // One line, then stop (or loop).
  useClipClock(player, playing, (time) => {
    const l = line.current;
    if (!l) return;
    if (settling.current) {
      if (time < l.start - 1 || time > l.end) return;
      settling.current = false;
    }
    if (time < l.end) return;
    settling.current = true;
    player.current?.seekTo(l.start, true);
    if (!loopRef.current) player.current?.pauseVideo();
  });

  const go = (i: number) => {
    if (i < 0 || i >= results.length) return;
    setIndex(i);
    void load(i, true);
  };
  const replay = () => {
    const l = line.current;
    if (!player.current || !l) return void load(index, true);
    settling.current = true;
    player.current.seekTo(l.start, true);
    player.current.playVideo();
  };
  const togglePlay = () => (playing ? player.current?.pauseVideo() : replay());
  const setRate = (r: number) => {
    setSpeed(r);
    player.current?.setPlaybackRate(r);
  };

  const current = results[index];
  const parent = parentOf(current);
  const parentHref = parent ? (target === 'Movie' ? `/movies/${parent._id}/watch` : `/youtube/${parent._id}/watch`) : null;
  const titleOf = (o?: Occurrence) => parentOf(o)?.title || parentOf(o)?.name || t('untitled', { kind });
  const highlight = (text: string) =>
    splitWord(text, word).map((p, i) =>
      p.match ? (
        <mark key={i} className="rounded bg-primary/15 px-0.5 font-bold text-primary">
          {p.text}
        </mark>
      ) : (
        <React.Fragment key={i}>{p.text}</React.Fragment>
      )
    );
  const iconBtn = 'grid h-10 w-10 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30';

  return (
    <section aria-labelledby="pronounce-heading" className="animate-fade-in">
      <div className="mb-4 flex items-start justify-between gap-4">
        <h2 id="pronounce-heading" className="text-xl font-bold tracking-tight sm:text-2xl">
          {t.rich('heading', { word, w: (c) => <bdi {...content} className="text-primary">{c}</bdi> })}
          {!loading && results.length > 0 && (
            <span className="ms-2 text-base font-normal text-muted-foreground">{t('position', { current: index + 1, total: results.length })}</span>
          )}
        </h2>
        <Button variant="ghost" size="sm" onClick={onClear}>
          <X className="h-4 w-4" aria-hidden />
          {t('clear')}
        </Button>
      </div>

      {loading ? (
        <div className="grid gap-6 lg:grid-cols-3" role="status" aria-label={t('searching', { word })}>
          <Skeleton className="aspect-video rounded-3xl lg:col-span-2" />
          <Skeleton className="h-72 rounded-2xl" />
        </div>
      ) : results.length === 0 ? (
        <EmptyState
          icon={<Volume2 />}
          title={t.rich('noMatches', { word, w: (c) => <bdi {...content}>{c}</bdi> })}
          description={t('noMatchesHint', { kind })}
          action={
            <Button variant="outline" onClick={onClear}>
              {t('tryAnother')}
            </Button>
          }
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            <div className="overflow-hidden rounded-3xl bg-cinema text-cinema-foreground shadow-lift">
              <div className="relative aspect-video bg-black">
                {source && !unavailable && (
                  <MediaSurface
                    source={source}
                    label={titleOf(current)}
                    onReady={(p) => {
                      player.current = p;
                      setReady(true);
                      apply(p);
                    }}
                    onPlayingChange={setPlaying}
                  />
                )}
                {(unavailable || !ready) && (
                  <div className="absolute inset-0 grid place-items-center text-sm text-white/70">
                    {unavailable ? t('clipUnavailable', { kind }) : t('loadingPlayer')}
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 sm:p-4" dir="ltr">
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className={iconBtn} aria-label={t('prev')} title={t('prev')}>
                    <SkipBack className="h-5 w-5" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={togglePlay}
                    disabled={unavailable}
                    className="grid h-12 w-12 place-items-center rounded-full bg-white text-cinema shadow-soft transition-transform hover:scale-105 disabled:opacity-40"
                    aria-label={playing ? t('pause') : t('play')}
                  >
                    {playing ? <Pause className="h-5 w-5 fill-current" aria-hidden /> : <Play className="h-5 w-5 translate-x-px fill-current" aria-hidden />}
                  </button>
                  <button type="button" onClick={() => go(index + 1)} disabled={index === results.length - 1} className={iconBtn} aria-label={t('next')} title={t('next')}>
                    <SkipForward className="h-5 w-5" aria-hidden />
                  </button>
                  <button type="button" onClick={replay} className={iconBtn} aria-label={t('replayLine')} title={t('replayLine')}>
                    <RotateCcw className="h-5 w-5" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLooping((v) => !v)}
                    aria-pressed={looping}
                    className={cn(iconBtn, looping && 'bg-white/15 text-reward')}
                    aria-label={t('loop')}
                    title={t('loop')}
                  >
                    <Repeat className="h-5 w-5" aria-hidden />
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <SpeedPicker value={speed} onChange={setRate} label={t('speedLabel')} />
                  {parentHref && (
                    <Link href={parentHref} className={iconBtn} aria-label={t('open', { kind })} title={t('open', { kind })}>
                      <ExternalLink className="h-5 w-5" aria-hidden />
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {current && (
              <Card className="mt-4 p-5 text-center sm:p-6">
                <p {...content} className="text-xl font-semibold leading-snug sm:text-2xl">
                  {highlight(current.text)}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  <bdi dir="auto">{titleOf(current)}</bdi> · <span dir="ltr" className="tabular-nums">{formatClock(current.start)}</span>
                </p>
              </Card>
            )}

            {dictionaryWordId && (
              <button
                type="button"
                onClick={() => setOpenWord(dictionaryWordId)}
                className="mt-4 flex w-full items-center gap-3 rounded-2xl border bg-card p-4 text-start shadow-soft transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary" aria-hidden>
                  <BookA className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{t.rich('wordCard', { word, w: (c) => <bdi {...content}>{c}</bdi> })}</span>
                  <span className="block text-sm text-muted-foreground">{t('wordCardHint')}</span>
                </span>
              </button>
            )}
          </div>

          <Card className="flex max-h-[70vh] flex-col overflow-hidden">
            <h3 className="border-b px-5 py-3.5 font-semibold">{t('results', { count: results.length })}</h3>
            <ol ref={listRef} className="flex-1 space-y-1 overflow-y-auto p-2">
              {results.map((occ, i) => (
                <li key={occ._id}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={i === index ? 'true' : undefined}
                    className={cn(
                      'flex w-full gap-3 rounded-xl p-3 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      i === index ? 'bg-primary/10' : 'hover:bg-muted'
                    )}
                  >
                    <span
                      className={cn(
                        'grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold tabular-nums',
                        i === index ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      )}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span {...content} className="block text-start text-sm">
                        {highlight(occ.text)}
                      </span>
                      <span className="mt-1 block truncate text-xs text-muted-foreground">
                        <bdi dir="auto">{titleOf(occ)}</bdi> · <span dir="ltr" className="tabular-nums">{formatClock(occ.start)}</span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      )}

      <WordSheet wordId={openWord} onClose={() => setOpenWord(null)} languageCode={code} />
    </section>
  );
}

/** 0.5× / 0.75× / 1× on a dark player bar. */
export function SpeedPicker({ value, onChange, label, speeds = SPEEDS }: { value: number; onChange: (r: number) => void; label: string; speeds?: number[] }) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-0.5 rounded-full bg-white/10 p-1" dir="ltr">
      {speeds.map((r) => (
        <button
          key={r}
          type="button"
          onClick={() => onChange(r)}
          aria-pressed={value === r}
          className={cn(
            'h-7 rounded-full px-2.5 text-xs font-semibold tabular-nums transition-colors',
            value === r ? 'bg-white text-cinema' : 'text-white/75 hover:text-white'
          )}
        >
          {r}×
        </button>
      ))}
    </div>
  );
}
