'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, Languages, ListOrdered, Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useParams, useSearchParams } from '@/lib/router';
import { api } from '@/lib/api';
import { mediaUrl } from '@/lib/config';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { pickForLearner } from '@/lib/translationFallback';
import { useAuth } from '@/contexts/AuthContext';
import { useExperience } from '@/contexts/ExperienceContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { TranslationFallbackTag } from '@/components/common/TranslationFallbackTag';
import { KaraokeCueText } from '@/components/novels/KaraokeCueText';
import { WordSheet } from '@/components/media/WordSheet';
import { formatClock, useLanguageCode } from '@/components/media/mediaUtils';
import type { Cue, NovelChapter, WordAssociation } from '@/types';

const RATES = [0.75, 1, 1.25];
const wordIdOf = (a: WordAssociation) => (typeof a.word_id === 'string' ? a.word_id : (a.word_id as { _id: string })._id);

/**
 * Read a book chapter, with its narration when there is one: the spoken sentence is
 * highlighted (word by word when timings exist); tap a sentence to play from it, and open
 * any marked word for its meaning.
 */
export const NovelChapterRead: React.FC = () => {
  const { novelId, chapterId } = useParams<{ novelId: string; chapterId: string }>();
  const [searchParams] = useSearchParams();
  const { isAuthenticated } = useAuth();
  const { sourceLanguageId } = useLanguagePrefs();
  const t = useTranslations('novels.read');
  const { reducedMotion } = useExperience();

  const [chapter, setChapter] = useState<NovelChapter | null>(null);
  const [chapters, setChapters] = useState<NovelChapter[]>([]);
  const [cues, setCues] = useState<Cue[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [rate, setRate] = useState(1);
  const [active, setActive] = useState(-1);
  const [showTranslation, setShowTranslation] = useState(false);
  const [openWord, setOpenWord] = useState<string | null>(null);
  const segmentEnd = useRef<number | null>(null);
  const pendingSeek = useRef<number | null>(null);
  const cueEls = useRef<Record<string, HTMLElement | null>>({});
  const lastSaved = useRef<{ cueId: string | null; at: number }>({ cueId: null, at: 0 });
  // Tap a sentence = play from it; hold a marked word = open its meaning.
  const press = useRef<{ timer: number | null; fired: boolean }>({ timer: null, fired: false });

  const languageId = typeof chapter?.novel_id === 'object' ? chapter.novel_id.target_language_id : undefined;
  const code = useLanguageCode(languageId);
  const content = contentProps(code);
  const audioUrl = useMemo(() => {
    const m = chapter?.audio_media_id;
    return typeof m === 'object' && m?.url ? mediaUrl(m.url) : null;
  }, [chapter]);
  const novelTitle = typeof chapter?.novel_id === 'object' ? chapter.novel_id.title : '';

  useEffect(() => {
    if (!chapterId || !novelId) return;
    let cancelled = false;
    setLoading(true);
    setFailed(false);
    setActive(-1);
    setShowTranslation(false);
    setTime(0);
    setPlaying(false);
    Promise.all([
      api.getNovelChapterById(chapterId),
      api.getCues({ target_model: 'NovelChapter', target_id: chapterId, limit: 2000 }),
      api.getNovelChapters(novelId, true).catch(() => null),
    ])
      .then(([c, q, list]) => {
        if (cancelled) return;
        setChapter(c.success && c.data ? c.data : null);
        const sorted: Cue[] = q.success && q.data ? [...q.data].sort((a: Cue, b: Cue) => a.start - b.start) : [];
        setCues(sorted);
        const resume = searchParams.get('cue');
        const at = resume ? sorted.findIndex((x) => x._id === resume) : -1;
        if (at >= 0) {
          setActive(at);
          pendingSeek.current = sorted[at]!.start;
        }
        if (list?.success && list.data) setChapters([...list.data].sort((a, b) => a.position - b.position));
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if ((err as { response?: { status?: number } })?.response?.status === 404) setChapter(null);
        else setFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId, novelId, attempt]);

  const indexAt = useCallback(
    (s: number) => {
      let i = -1;
      for (let k = 0; k < cues.length; k++) {
        if (s >= cues[k]!.start) i = k;
        else break;
      }
      return i;
    },
    [cues]
  );

  const onTimeUpdate = () => {
    const a = audioRef.current;
    if (!a) return;
    setTime(a.currentTime);
    if (segmentEnd.current !== null && a.currentTime >= segmentEnd.current) {
      a.pause();
      segmentEnd.current = null;
      return;
    }
    const i = indexAt(a.currentTime);
    if (i !== active) {
      setActive(i);
      setShowTranslation(false);
    }
  };

  const onLoadedMetadata = () => {
    const a = audioRef.current;
    if (!a) return;
    setDuration(a.duration);
    a.playbackRate = rate;
    if (pendingSeek.current !== null) {
      a.currentTime = pendingSeek.current;
      pendingSeek.current = null;
    }
  };

  // Keep the spoken sentence in view.
  useEffect(() => {
    const c = cues[active];
    if (c) cueEls.current[c._id]?.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [active, cues]);

  // Remember where the reader is ("Continue reading").
  useEffect(() => {
    if (!isAuthenticated || !novelId || !chapterId || active < 0) return;
    const c = cues[active];
    if (!c) return;
    const now = Date.now();
    if (c._id === lastSaved.current.cueId || now - lastSaved.current.at < 5000) return;
    lastSaved.current = { cueId: c._id, at: now };
    api.updateNovelReadingProgress(novelId, { chapter_id: chapterId, cue_id: c._id }).catch(() => undefined);
  }, [active, cues, isAuthenticated, novelId, chapterId]);

  const togglePlay = () => {
    const a = audioRef.current;
    if (!a) return;
    segmentEnd.current = null;
    if (a.paused) void a.play().catch(() => undefined);
    else a.pause();
  };

  const seekToCue = (i: number, play = false) => {
    const c = cues[i];
    if (!c) return;
    setActive(i);
    setShowTranslation(false);
    const a = audioRef.current;
    if (a && audioUrl) {
      segmentEnd.current = null;
      a.currentTime = c.start;
      if (play || !a.paused) void a.play().catch(() => undefined);
    }
  };

  /** Exactly the active sentence, then stop. */
  const replaySentence = () => {
    const c = cues[active];
    const a = audioRef.current;
    if (!c || !a || !audioUrl) return;
    a.currentTime = c.start;
    segmentEnd.current = c.end;
    void a.play().catch(() => undefined);
  };

  const cycleRate = () => {
    const next = RATES[(RATES.indexOf(rate) + 1) % RATES.length]!;
    setRate(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  };

  const startPress = (a: WordAssociation) => {
    press.current.fired = false;
    if (press.current.timer) window.clearTimeout(press.current.timer);
    press.current.timer = window.setTimeout(() => {
      press.current.fired = true;
      setOpenWord(wordIdOf(a));
    }, 450);
  };
  const cancelPress = () => {
    if (press.current.timer) window.clearTimeout(press.current.timer);
    press.current.timer = null;
  };

  const paragraphs = useMemo(() => {
    const groups: { paragraph: number; cues: Cue[] }[] = [];
    for (const c of cues) {
      const p = c.paragraph ?? 0;
      const last = groups[groups.length - 1];
      if (!last || last.paragraph !== p) groups.push({ paragraph: p, cues: [c] });
      else last.cues.push(c);
    }
    return groups;
  }, [cues]);

  const renderCue = (c: Cue): React.ReactNode => {
    const assocs = [...(c.word_associations || [])].sort((a, b) => a.start_index - b.start_index);
    if (!assocs.length) return c.text;
    const parts: React.ReactNode[] = [];
    let cursor = 0;
    assocs.forEach((a, i) => {
      if (a.start_index > cursor) parts.push(c.text.slice(cursor, a.start_index));
      parts.push(
        <span
          key={i}
          onPointerDown={() => startPress(a)}
          onPointerUp={cancelPress}
          onPointerLeave={cancelPress}
          onContextMenu={(e) => e.preventDefault()}
          onClick={(e) => {
            if (press.current.fired) {
              press.current.fired = false;
              e.stopPropagation();
            }
          }}
          className="cursor-pointer select-none underline decoration-primary/60 decoration-dotted underline-offset-4 transition-colors hover:text-primary hover:decoration-solid"
        >
          {c.text.slice(a.start_index, a.end_index)}
        </span>
      );
      cursor = Math.max(cursor, a.end_index);
    });
    if (cursor < c.text.length) parts.push(c.text.slice(cursor));
    return parts;
  };

  const activeCue = cues[active] || null;
  const translation = useMemo(() => {
    const picked = pickForLearner((activeCue?.translations || []).filter((x) => x.text), (x) => x.target_language_id, sourceLanguageId, languageId);
    return picked ? { text: picked.row.text, fallback: picked.fallback } : null;
  }, [activeCue, sourceLanguageId, languageId]);
  const activeWords = useMemo(() => {
    if (!activeCue) return [];
    const seen = new Set<string>();
    return [...(activeCue.word_associations || [])]
      .sort((a, b) => a.start_index - b.start_index)
      .filter((a) => {
        const id = wordIdOf(a);
        if (!id || seen.has(id)) return false;
        seen.add(id);
        return true;
      })
      .map((a) => ({ id: wordIdOf(a), text: activeCue.text.slice(a.start_index, a.end_index) }));
  }, [activeCue]);

  const at = chapters.findIndex((c) => c._id === chapterId);
  const prevChapter = at > 0 ? chapters[at - 1] : null;
  const nextChapter = at >= 0 && at < chapters.length - 1 ? chapters[at + 1] : null;
  const readHref = (id: string) => `/novels/${novelId}/chapters/${id}/read`;

  if (loading) {
    return (
      <div className="container max-w-3xl py-10" role="status" aria-label={t('loading')}>
        <Skeleton className="h-6 w-1/2" />
        <div className="mt-8 space-y-3">
          {Array.from({ length: 8 }, (_, i) => (
            <Skeleton key={i} className="h-5 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (failed || !chapter) {
    return (
      <div className="container py-16">
        <EmptyState
          icon={<BookOpen />}
          title={failed ? t('loadFailed') : t('notFound')}
          action={
            failed ? (
              <Button variant="outline" onClick={() => setAttempt((n) => n + 1)}>
                {t('retry')}
              </Button>
            ) : (
              <Link href={`/novels/${novelId}`} className={buttonVariants()}>
                {t('backToNovel')}
              </Link>
            )
          }
        />
      </div>
    );
  }

  const ghostIcon = 'grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-40';

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
        <div className="container flex items-center gap-3 py-3">
          <Link href={`/novels/${novelId}`} className={ghostIcon} aria-label={t('backToNovel')} title={t('backToNovel')}>
            <ArrowLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
          </Link>
          <div className="min-w-0 flex-1">
            <p dir="auto" className="truncate text-start text-xs text-muted-foreground">
              {novelTitle}
            </p>
            <h1 className="truncate text-start font-semibold">
              <bdi {...content}>{chapter.title}</bdi>
            </h1>
          </div>
          <Link href={`/novels/${novelId}/chapters/${chapterId}/study`} className={buttonVariants({ variant: 'soft', size: 'sm', className: 'hidden sm:inline-flex' })}>
            <ListOrdered className="h-4 w-4" aria-hidden />
            {t('study')}
          </Link>
          <nav aria-label={t('chapterNav')} className="flex shrink-0 items-center">
            {prevChapter ? (
              <Link href={readHref(prevChapter._id)} className={ghostIcon} aria-label={t('prevChapter')} title={t('prevChapter')}>
                <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
              </Link>
            ) : (
              <span className={cn(ghostIcon, 'opacity-40')} aria-hidden>
                <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" />
              </span>
            )}
            {nextChapter ? (
              <Link href={readHref(nextChapter._id)} className={ghostIcon} aria-label={t('nextChapter')} title={t('nextChapter')}>
                <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
              </Link>
            ) : (
              <span className={cn(ghostIcon, 'opacity-40')} aria-hidden>
                <ChevronRight className="h-5 w-5 rtl:-scale-x-100" />
              </span>
            )}
          </nav>
        </div>

        {audioUrl && (
          <div className="container flex items-center gap-1.5 pb-3 sm:gap-2" dir="ltr">
            <audio
              ref={audioRef}
              src={audioUrl}
              onTimeUpdate={onTimeUpdate}
              onLoadedMetadata={onLoadedMetadata}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
            />
            <button
              type="button"
              onClick={togglePlay}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft transition-transform hover:scale-105"
              aria-label={playing ? t('pause') : t('play')}
            >
              {playing ? <Pause className="h-4 w-4 fill-current" aria-hidden /> : <Play className="h-4 w-4 translate-x-px fill-current" aria-hidden />}
            </button>
            <button type="button" className={ghostIcon} aria-label={t('prevSentence')} title={t('prevSentence')} disabled={active <= 0} onClick={() => seekToCue(Math.max(0, active - 1), true)}>
              <SkipBack className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              className={ghostIcon}
              aria-label={t('nextSentence')}
              title={t('nextSentence')}
              disabled={active >= cues.length - 1}
              onClick={() => seekToCue(Math.min(cues.length - 1, active + 1), true)}
            >
              <SkipForward className="h-4 w-4" aria-hidden />
            </button>
            <span className="w-10 shrink-0 text-end text-xs tabular-nums text-muted-foreground">{formatClock(time)}</span>
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={time}
              onChange={(e) => {
                if (audioRef.current) audioRef.current.currentTime = Number(e.target.value);
              }}
              aria-label={t('seek')}
              className="h-1.5 min-w-0 flex-1 cursor-pointer accent-primary"
            />
            <span className="w-10 shrink-0 text-xs tabular-nums text-muted-foreground">{formatClock(duration)}</span>
            <Button variant="ghost" size="sm" onClick={cycleRate} className="shrink-0 tabular-nums" aria-label={t('speed', { rate })}>
              {rate}×
            </Button>
          </div>
        )}
      </header>

      <main id="main" className="container max-w-3xl flex-1 py-8 pb-52">
        {paragraphs.length === 0 ? (
          <EmptyState
            icon={<BookOpen />}
            title={t('empty')}
            action={
              <Link href={`/novels/${novelId}`} className={buttonVariants({ variant: 'outline' })}>
                {t('backToNovel')}
              </Link>
            }
          />
        ) : (
          <div {...content} className="space-y-6 font-serif text-lg leading-loose sm:text-xl">
            {paragraphs.map((g, gi) => (
              <p key={gi}>
                {g.cues.map((c) => {
                  const isActive = activeCue?._id === c._id;
                  return (
                    <span
                      key={c._id}
                      ref={(el) => {
                        cueEls.current[c._id] = el;
                      }}
                      onClick={() => seekToCue(cues.indexOf(c))}
                      className={cn(
                        'cursor-pointer rounded px-0.5 transition-colors duration-200',
                        isActive ? 'bg-primary/15 shadow-[inset_0_-2px_0_0] shadow-primary/60' : 'hover:bg-muted'
                      )}
                    >
                      {isActive && audioUrl ? (
                        <KaraokeCueText
                          cue={c}
                          audioRef={audioRef}
                          onWordClick={(a) => setOpenWord(wordIdOf(a))}
                          onTokenSeek={(s) => {
                            const a = audioRef.current;
                            if (!a) return;
                            segmentEnd.current = null;
                            a.currentTime = s;
                            void a.play().catch(() => undefined);
                          }}
                        />
                      ) : (
                        renderCue(c)
                      )}{' '}
                    </span>
                  );
                })}
              </p>
            ))}
            {nextChapter && (
              <div className="pt-6 text-center font-sans">
                <Link href={readHref(nextChapter._id)} className={buttonVariants({ size: 'lg' })}>
                  {t('nextChapter')}
                  <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
                </Link>
              </div>
            )}
          </div>
        )}
      </main>

      {/* The active sentence: its translation, a one-sentence replay, and its marked words. */}
      {activeCue && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-background/95 backdrop-blur">
          <div className="container max-w-3xl pt-3 pb-safe-3">
            <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <p {...content} className="line-clamp-2 text-start text-sm">
                  {activeCue.text}
                </p>
                {showTranslation &&
                  (translation ? (
                    <p dir="auto" className="mt-1 text-start text-sm text-primary">
                      {translation.text}
                      <TranslationFallbackTag show={translation.fallback} />
                    </p>
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">{t('noTranslation')}</p>
                  ))}
              </div>
              {audioUrl && (
                <button type="button" onClick={replaySentence} className={ghostIcon} aria-label={t('replaySentence')} title={t('replaySentence')}>
                  <RotateCcw className="h-4 w-4" aria-hidden />
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowTranslation((v) => !v)}
                aria-pressed={showTranslation}
                className={cn(ghostIcon, showTranslation && 'bg-primary/10 text-primary')}
                aria-label={showTranslation ? t('hideTranslation') : t('showTranslation')}
                title={showTranslation ? t('hideTranslation') : t('showTranslation')}
              >
                <Languages className="h-4 w-4" aria-hidden />
              </button>
            </div>
            {activeWords.length > 0 && (
              <div className="scrollbar-none -mx-4 mt-2 flex gap-1.5 overflow-x-auto px-4" role="group" aria-label={t('wordsInSentence')}>
                {activeWords.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setOpenWord(w.id)}
                    className="h-8 shrink-0 rounded-full border bg-card px-3 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-accent"
                  >
                    <bdi {...content}>{w.text}</bdi>
                  </button>
                ))}
              </div>
            )}
            <p className="mt-1.5 text-[11px] text-muted-foreground">{t('sentenceHint', { current: active + 1, total: cues.length })}</p>
          </div>
        </div>
      )}

      <WordSheet wordId={openWord} onClose={() => setOpenWord(null)} languageCode={code} />
    </div>
  );
};
