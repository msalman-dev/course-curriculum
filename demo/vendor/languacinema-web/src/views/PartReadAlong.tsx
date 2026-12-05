'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { AlignLeft, ArrowLeft, ChevronDown, GraduationCap, Lightbulb, Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useParams, useSearchParams } from '@/lib/router';
import { api } from '@/lib/api';
import { mediaUrl } from '@/lib/config';
import { contentProps } from '@/lib/languages';
import { hasRichContent, normalizeRichHtml } from '@/lib/richText';
import { cn } from '@/lib/utils';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useExperience } from '@/contexts/ExperienceContext';
import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { Switch } from '@/components/ui/Switch';
import { LearnerTranslation } from '@/components/common/LearnerTranslation';
import { InsightBody } from '@/components/study/InsightSections';
import type { ClipPlayer } from '@/components/movies/videoPlayerAdapter';
import { MediaSurface, useClipClock, type MediaSource } from '@/components/media/MediaSurface';
import { SpeedPicker } from '@/components/media/PronounceSearch';
import { formatClock, useLanguageCode } from '@/components/media/mediaUtils';
import type { Cue, Insight, PartDetail, PartTargetModel } from '@/types';

const RATES = [0.75, 1, 1.25, 1.5];

const insightsOf = (c: Cue): Insight[] => (c.insights || []).filter((i): i is Insight => typeof i === 'object' && i !== null);

/**
 * Read along one whole part: the media plays straight through while the sentences follow,
 * each with its translation and its breakdown. For reading and listening, not grading.
 * Works for a film, a YouTube video or a book chapter's narration.
 */
export const PartReadAlong: React.FC = () => {
  const { partId } = useParams<{ partId: string }>();
  const [searchParams] = useSearchParams();
  const { sourceLanguageId } = useLanguagePrefs();
  const t = useTranslations('movies.read');
  const { reducedMotion } = useExperience();

  const [part, setPart] = useState<PartDetail | null>(null);
  const [cues, setCues] = useState<Cue[]>([]);
  const [source, setSource] = useState<MediaSource | null>(null);
  const [parentTitle, setParentTitle] = useState('');
  const [languageId, setLanguageId] = useState<string | undefined>();
  const [backHref, setBackHref] = useState('/movies');
  const [studyHref, setStudyHref] = useState('');
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const player = useRef<ClipPlayer | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [rate, setRate] = useState(1);
  const [follow, setFollow] = useState(true);
  const [showTranscript, setShowTranscript] = useState(true);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [showExplanation, setShowExplanation] = useState(true);
  const cueEls = useRef<Record<string, HTMLLIElement | null>>({});
  const lastTick = useRef(0);

  const code = useLanguageCode(languageId);
  const content = contentProps(code);

  useEffect(() => {
    if (!partId) return;
    let cancelled = false;
    setLoading(true);
    setFailed(false);
    (async () => {
      try {
        // The "unassigned" group has no id of its own: its parent comes in the query string.
        const qsModel = searchParams.get('target_model') as PartTargetModel | null;
        const qsTarget = searchParams.get('target_id');
        const res =
          partId === 'unassigned' && qsModel && qsTarget
            ? await api.getUnassignedSegments({ target_model: qsModel, target_id: qsTarget })
            : await api.getPartById(partId);
        if (cancelled) return;
        if (!res.success || !res.data) return setPart(null);
        const data = res.data as PartDetail;
        setPart(data);
        const list: Cue[] = (data.items || []).filter((i) => i.item_model === 'Cue' && i.content).map((i) => i.content);
        setCues(list);

        const model = (data.target_model || qsModel) as PartTargetModel;
        const target = String(data.target_id || qsTarget || '');
        if (model === 'NovelChapter') {
          const ch = await api.getNovelChapterById(target);
          if (cancelled || !ch.success || !ch.data) return;
          const chapter = ch.data;
          if (typeof chapter.audio_media_id === 'object' && chapter.audio_media_id?.url) {
            setSource({ kind: 'file', url: mediaUrl(chapter.audio_media_id.url), audioOnly: true });
          }
          const novel = typeof chapter.novel_id === 'object' ? chapter.novel_id : null;
          const novelId = novel ? novel._id : String(chapter.novel_id);
          setParentTitle(novel ? `${novel.title} · ${chapter.title}` : chapter.title);
          setLanguageId(novel?.target_language_id);
          setBackHref(`/novels/${novelId}/chapters/${target}/study`);
          setStudyHref(`/novels/${novelId}/chapters/${target}/study/${partId}`);
        } else {
          // Film and video cues carry their resolved clip, so the source is on the first one.
          const clip = list.find((c) => c.clip)?.clip;
          if (clip?.type === 'youtube' && clip.youtubeId) setSource({ kind: 'youtube', youtubeId: clip.youtubeId });
          else if (clip?.type === 'movie' && clip.videoUrl) setSource({ kind: 'file', url: mediaUrl(clip.videoUrl) });
          const parent = model === 'Movie' ? await api.getMovieById(target) : await api.getYouTubeVideoById(target);
          if (cancelled) return;
          if (parent.success && parent.data) {
            setParentTitle(parent.data.title);
            setLanguageId(parent.data.target_language_id);
          }
          const base = model === 'Movie' ? `/movies/${target}/study` : `/youtube/${target}/study`;
          setBackHref(base);
          setStudyHref(`${base}/${partId}`);
        }
      } catch {
        if (!cancelled) setFailed(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [partId]);

  const explanation = useMemo(() => (hasRichContent(part?.explanation || '') ? normalizeRichHtml(part!.explanation!) : ''), [part]);
  const partStart = cues.length ? cues[0]!.start : 0;
  const partEnd = cues.length ? Math.max(...cues.map((c) => c.end)) : 0;
  const span = Math.max(partEnd - partStart, 0);

  // Never play past the end of this part; refresh the clock a few times a second.
  useClipClock(player, playing, (now) => {
    if (partEnd > 0 && now >= partEnd) {
      player.current?.pauseVideo();
      player.current?.seekTo(partStart, true);
      setTime(partStart);
      return;
    }
    if (Math.abs(now - lastTick.current) > 0.2) {
      lastTick.current = now;
      setTime(now);
    }
  });

  const seek = (s: number) => {
    player.current?.seekTo(s, true);
    lastTick.current = s;
    setTime(s);
  };
  const togglePlay = () => {
    const p = player.current;
    if (!p) return;
    if (playing) return p.pauseVideo();
    if (time < partStart || time >= partEnd) seek(partStart);
    p.playVideo();
  };

  const activeIndex = useMemo(() => {
    let i = -1;
    for (let k = 0; k < cues.length; k++) if (time >= cues[k]!.start) i = k;
    return i;
  }, [cues, time]);
  const activeId = activeIndex >= 0 ? cues[activeIndex]?._id : null;

  useEffect(() => {
    if (follow && playing && activeId) cueEls.current[activeId]?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
  }, [activeId, follow, playing]);

  const jump = (delta: number) => {
    const next = Math.min(Math.max(activeIndex + delta, 0), cues.length - 1);
    if (cues[next]) seek(cues[next]!.start);
  };

  const totalInsights = cues.reduce((n, c) => n + insightsOf(c).length, 0);
  const allCollapsed = cues.length > 0 && cues.every((c) => collapsed[c._id]);

  if (loading) {
    return (
      <div className="container max-w-4xl py-8" role="status" aria-label={t('loading')}>
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="mt-4 aspect-video max-h-[38vh] w-full rounded-3xl" />
        <div className="mt-6 space-y-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-24 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (failed || !part || (cues.length === 0 && !explanation)) {
    return (
      <div className="container py-16">
        <EmptyState
          icon={<AlignLeft />}
          title={failed ? t('loadFailed') : t('nothing')}
          action={
            <Link href={backHref} className={buttonVariants()}>
              {t('backToParts')}
            </Link>
          }
        />
      </div>
    );
  }

  const elapsed = Math.min(Math.max(time - partStart, 0), span);
  const surface = (src: MediaSource) => (
    <MediaSurface
      source={src}
      startAt={partStart}
      label={part.title}
      onReady={(p) => {
        player.current = p;
        p.setPlaybackRate(rate);
        setReady(true);
      }}
      onPlayingChange={setPlaying}
    />
  );
  const ctl = 'grid h-10 w-10 shrink-0 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30';

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky player */}
      <div className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="container max-w-4xl py-3">
          <div className="flex items-center gap-3">
            <Link
              href={backHref}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              aria-label={t('backToParts')}
              title={t('backToParts')}
            >
              <ArrowLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
            </Link>
            <div className="min-w-0 flex-1">
              <p dir="auto" className="truncate text-start text-xs text-muted-foreground">
                {parentTitle}
              </p>
              <h1 className="truncate text-start text-lg font-bold">
                <bdi {...content}>{part.title}</bdi>
              </h1>
            </div>
            {studyHref && (
              <Link href={studyHref} className={buttonVariants({ variant: 'soft', size: 'sm', className: 'hidden shrink-0 sm:inline-flex' })}>
                <GraduationCap className="h-4 w-4" aria-hidden />
                {t('studyPart')}
              </Link>
            )}
          </div>

          {source ? (
            <div className="mt-3 overflow-hidden rounded-2xl bg-cinema text-cinema-foreground">
              {source.kind === 'file' && source.audioOnly ? (
                surface(source)
              ) : (
                <div className="relative mx-auto aspect-video max-h-[34vh] bg-black">{surface(source)}</div>
              )}
              <div className="flex items-center gap-1 p-2 sm:gap-2 sm:p-3" dir="ltr">
                <button type="button" onClick={() => jump(-1)} disabled={!ready} className={ctl} aria-label={t('prevSentence')} title={t('prevSentence')}>
                  <SkipBack className="h-4 w-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  disabled={!ready}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-cinema transition-transform hover:scale-105 disabled:opacity-40"
                  aria-label={playing ? t('pause') : t('playAll')}
                >
                  {playing ? <Pause className="h-5 w-5 fill-current" aria-hidden /> : <Play className="h-5 w-5 translate-x-px fill-current" aria-hidden />}
                </button>
                <button type="button" onClick={() => jump(1)} disabled={!ready} className={ctl} aria-label={t('nextSentence')} title={t('nextSentence')}>
                  <SkipForward className="h-4 w-4" aria-hidden />
                </button>
                <button type="button" onClick={() => seek(partStart)} disabled={!ready} className={ctl} aria-label={t('restart')} title={t('restart')}>
                  <RotateCcw className="h-4 w-4" aria-hidden />
                </button>
                <div className="min-w-0 flex-1 px-1">
                  <input
                    type="range"
                    min={0}
                    max={1000}
                    value={span > 0 ? Math.round((elapsed / span) * 1000) : 0}
                    onChange={(e) => seek(partStart + span * (Number(e.target.value) / 1000))}
                    disabled={!ready}
                    className="h-1.5 w-full cursor-pointer accent-primary"
                    aria-label={t('seek')}
                  />
                  <div className="flex justify-between gap-2 text-[11px] tabular-nums text-white/60">
                    <span>{formatClock(elapsed)}</span>
                    <span className="truncate">{formatClock(span)}</span>
                  </div>
                </div>
                <div className="hidden sm:block">
                  <SpeedPicker
                    value={rate}
                    onChange={(r) => {
                      setRate(r);
                      player.current?.setPlaybackRate(r);
                    }}
                    label={t('speed')}
                    speeds={RATES}
                  />
                </div>
              </div>
            </div>
          ) : (
            <p className="mt-3 rounded-xl bg-warning/10 px-3 py-2 text-sm font-medium text-warning-ink">{t('noMedia')}</p>
          )}
        </div>
      </div>

      <div className="container max-w-4xl py-6">
        {cues.length > 0 && (
          <section className="mb-8" aria-labelledby="transcript-title">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <h2 id="transcript-title" className="sr-only">
                  {t('transcript')}
                </h2>
                <Button variant="outline" size="sm" onClick={() => setShowTranscript((v) => !v)} aria-expanded={showTranscript} aria-controls="part-transcript">
                  <ChevronDown className={cn('h-4 w-4 transition-transform', !showTranscript && '-rotate-90 rtl:rotate-90')} aria-hidden />
                  {showTranscript ? t('hideTranscript') : t('showTranscript')}
                </Button>
                <p className="text-sm text-muted-foreground">
                  {t('sentenceOf', { n: Math.max(activeIndex + 1, 1), total: cues.length })}
                  {totalInsights > 0 && ` · ${t('explanations', { count: totalInsights })}`}
                </p>
              </div>
              {showTranscript && (
                <div className="flex items-center gap-4">
                  {source && (
                    <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <Switch checked={follow} onCheckedChange={setFollow} aria-label={t('follow')} />
                      {t('follow')}
                    </label>
                  )}
                  {totalInsights > 0 && (
                    <Button variant="ghost" size="sm" onClick={() => setCollapsed(allCollapsed ? {} : Object.fromEntries(cues.map((c) => [c._id, true])))}>
                      {allCollapsed ? t('expandAll') : t('collapseAll')}
                    </Button>
                  )}
                </div>
              )}
            </div>

            {showTranscript && (
              <ol id="part-transcript" className="space-y-3">
                {cues.map((c, i) => {
                  const insights = insightsOf(c);
                  const active = i === activeIndex;
                  const closed = !!collapsed[c._id];
                  return (
                    <li
                      key={c._id}
                      ref={(el) => {
                        cueEls.current[c._id] = el;
                      }}
                    >
                      <Card className={cn('p-4 transition-shadow sm:p-5', active && 'border-primary/50 shadow-lift ring-2 ring-primary/15')}>
                        <div className="flex items-start gap-3 sm:gap-4">
                          <button
                            type="button"
                            onClick={() => {
                              seek(c.start);
                              player.current?.playVideo();
                            }}
                            disabled={!ready}
                            className={cn(
                              'grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold tabular-nums transition-colors disabled:cursor-default',
                              active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground enabled:hover:bg-primary/10 enabled:hover:text-primary'
                            )}
                            aria-label={source ? t('playFrom', { n: i + 1 }) : undefined}
                          >
                            {i + 1}
                          </button>
                          <div className="min-w-0 flex-1">
                            <p {...content} className="text-start text-lg font-semibold leading-relaxed sm:text-xl">
                              {c.text}
                            </p>
                            <LearnerTranslation translations={c.translations} contentLanguageId={languageId} className="mt-1 text-start leading-relaxed text-muted-foreground" />
                            {source && (
                              <p dir="ltr" className="mt-1 text-start text-xs tabular-nums text-muted-foreground rtl:text-end">
                                {formatClock(c.start)} – {formatClock(c.end)}
                              </p>
                            )}
                          </div>
                        </div>
                        {insights.length > 0 && (
                          <div className="mt-4 border-t pt-3">
                            <button
                              type="button"
                              onClick={() => setCollapsed((prev) => ({ ...prev, [c._id]: !prev[c._id] }))}
                              aria-expanded={!closed}
                              className="flex w-full items-center gap-2 text-start text-sm font-semibold text-warning-ink"
                            >
                              <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', closed && '-rotate-90 rtl:rotate-90')} aria-hidden />
                              <Lightbulb className="h-4 w-4 shrink-0" aria-hidden />
                              <span dir="auto" className="min-w-0 flex-1 truncate">
                                {insights.length === 1 ? insights[0]!.title || t('explanation') : t('explanations', { count: insights.length })}
                              </span>
                            </button>
                            {!closed && (
                              <div className="mt-3 space-y-3">
                                {insights.map((ins) => (
                                  <div key={ins._id} className="rounded-2xl border border-warning/25 bg-warning/5 p-4">
                                    {insights.length > 1 && (
                                      <h3 dir="auto" className="mb-2 font-semibold">
                                        {ins.title}
                                      </h3>
                                    )}
                                    <InsightBody insight={ins} sourceLanguageId={sourceLanguageId} legacyClassName="rich-doc" />
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </Card>
                    </li>
                  );
                })}
              </ol>
            )}
          </section>
        )}

        {explanation && (
          <Card className="overflow-hidden">
            <button
              type="button"
              onClick={() => setShowExplanation((v) => !v)}
              aria-expanded={showExplanation}
              className="flex w-full items-center gap-3 px-5 py-4 text-start transition-colors hover:bg-accent/50"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-reward/15 text-reward-ink" aria-hidden>
                <Lightbulb className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{t('aboutPart')}</span>
                <span className="block text-sm text-muted-foreground">{t('aboutPartSub')}</span>
              </span>
              <ChevronDown className={cn('h-5 w-5 shrink-0 text-muted-foreground transition-transform', showExplanation && 'rotate-180')} aria-hidden />
            </button>
            {showExplanation && <div dir="auto" className="rich-doc border-t px-5 py-5 sm:px-6" dangerouslySetInnerHTML={{ __html: explanation }} />}
          </Card>
        )}

        {studyHref && (
          <Link href={studyHref} className={buttonVariants({ size: 'xl', className: 'mt-8' })}>
            <GraduationCap className="h-5 w-5" aria-hidden />
            {t('studyPart')}
          </Link>
        )}
      </div>
    </div>
  );
};
