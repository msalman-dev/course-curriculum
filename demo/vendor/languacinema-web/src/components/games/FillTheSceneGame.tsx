'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useNavigate } from '@/lib/router';
import { Check, Loader2, ChevronRight, RotateCcw, Snail, Film, Play, VideoOff } from 'lucide-react';
import { CueClipPlayer, loadYouTubeApi, type CueClip } from '@/components/study/CueClipPlayer';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { ContinueButton, GameScaffold, GameCompletion, RoundGate, tipTags, useGameTimer } from './GameChrome';
import { useCombo, useGameEnd, useSourceText } from './session';
import { useGameRound, accuracyOf, type GameDef, type SceneRound, type SceneClip } from '@/lib/games';

// Fill the Scene: a real line from a film or video plays with one word blanked out; pick the word.
// After answering, the whole line and its translation appear.

const POINTS = 100;
const WIN_ACCURACY = 70;
const SLOW_RATE = 0.75;

/** Subtitle text keeps the line breaks of the original cue; show it as one line. */
const clean = (s: string) => s.replace(/\s*[\r\n]+\s*/g, ' ').replace(/ {2,}/g, ' ');

export const FillTheSceneGame: React.FC<{ game: GameDef; source: string; mode?: string }> = ({ game, source, mode }) => {
  const navigate = useNavigate();
  const t = useTranslations('games');
  const { round, error, loading, reload } = useGameRound<SceneRound>(game.slug, { source, mode });

  return (
    <RoundGate
      game={game}
      loading={loading}
      error={error}
      round={round}
      count={(r) => r.scenes?.length ?? 0}
      min={1}
      reload={() => void reload()}
      emptyMessage={t('scene.empty')}
    >
      {(r) => <SceneBoard game={game} round={r} source={source} mode={mode} onPlayAgain={() => void reload()} onBack={() => navigate(`/games/${game.slug}`)} />}
    </RoundGate>
  );
};

interface BoardProps {
  game: GameDef;
  round: SceneRound;
  source: string;
  mode?: string;
  onPlayAgain: () => void;
  onBack: () => void;
}

const SceneBoard: React.FC<BoardProps> = ({ game, round, source, mode, onPlayAgain, onBack }) => {
  const t = useTranslations('games');
  const sourceText = useSourceText();
  const combo = useCombo();
  const { end, finish } = useGameEnd(game, mode);
  const content = contentProps(round.language);
  const scenes = round.scenes;
  const [index, setIndex] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<{ id: string; correct: boolean }[]>([]);
  const [finished, setFinished] = useState(false);
  const [elapsed] = useGameTimer(finished);
  // Each Replay / Slow bumps `playKey`, which restarts the clip at `rate`.
  const [playKey, setPlayKey] = useState(0);
  const [rate, setRate] = useState(1);
  const [unavailable, setUnavailable] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);
  const markUnavailable = useCallback(() => setUnavailable(true), []);

  const scene = scenes[index]!;
  const answered = pick !== null;
  const isCorrect = pick === scene.answer;
  const correctCount = results.filter((r) => r.correct).length;
  const accuracy = accuracyOf(correctCount, results.length);

  useEffect(() => {
    if (answered) nextRef.current?.focus();
  }, [answered]);

  const replay = (slow: boolean) => {
    setRate(slow ? SLOW_RATE : 1);
    setPlayKey((k) => k + 1);
  };

  const choose = (opt: string) => {
    if (answered) return;
    const ok = opt === scene.answer;
    setPick(opt);
    setResults((r) => [...r, { id: scene.id, correct: ok }]);
    if (ok) {
      setScore((s) => s + POINTS);
      combo.hit();
    } else combo.miss();
  };

  const next = () => {
    if (!answered) return;
    if (index + 1 < scenes.length) {
      setIndex(index + 1);
      setPick(null);
      setRate(1);
      setPlayKey(0);
      setUnavailable(false);
      return;
    }
    setFinished(true);
    finish({
      score,
      time_seconds: elapsed,
      accuracy,
      outcome: accuracy >= WIN_ACCURACY ? 'won' : 'lost',
      source,
      items: results,
      correct: correctCount,
      total: results.length,
    });
  };

  // Keyboard: 1–4 pick an option, R replays, S plays slowly. Enter hits the focused Next button.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (finished || e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (!answered && n >= 1 && n <= scene.options.length) {
        e.preventDefault();
        choose(scene.options[n - 1]!);
      } else if (e.key === 'r' || e.key === 'R') {
        replay(false);
      } else if (e.key === 's' || e.key === 'S') {
        replay(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const before = clean(scene.before);
  const after = clean(scene.after);

  const linkCls =
    'flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40';

  return (
    <GameScaffold
      game={game}
      topicEmoji={round.source.emoji}
      topicTitle={sourceText.title(round.source, 'scenes')}
      elapsed={elapsed}
      score={score}
      streak={combo.streak}
      onClose={onBack}
      progress={{ value: index + (answered ? 1 : 0), max: scenes.length, label: t('scene.scenes') }}
      tip={<span>{t.rich('scene.tip', tipTags)}</span>}
      footer={
        answered ? (
          <ContinueButton ref={nextRef} outcome={isCorrect} onClick={next}>
            {index + 1 < scenes.length ? t('scene.nextScene') : t('shared.finish')} <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
          </ContinueButton>
        ) : null
      }
      completion={
        finished && end ? (
          <GameCompletion
            end={end}
            title={accuracy >= WIN_ACCURACY ? t('scene.won') : t('scene.lost')}
            subtitle={t('scene.summary', { correct: correctCount, total: scenes.length })}
            onPlayAgain={onPlayAgain}
            onBack={onBack}
          />
        ) : null
      }
    >
      <div className="overflow-hidden rounded-3xl border bg-card shadow-soft">
        {/* Clip */}
        <div dir="ltr" className="relative aspect-video max-h-[38vh] w-full bg-cinema">
          {unavailable ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-cinema text-white/70">
              <VideoOff className="h-8 w-8" aria-hidden />
              <p dir="auto" className="px-4 text-center text-sm font-medium">
                {t('scene.unavailable')}
              </p>
            </div>
          ) : (
            <SceneClipView key={scene.id} clip={scene.clip} rate={rate} playKey={playKey} onUnavailable={markUnavailable} />
          )}
        </div>

        <div className="p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
              <Film className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span dir="auto" className="truncate">
                {scene.title}
              </span>
            </p>
            <div className="flex shrink-0 gap-1">
              <button type="button" onClick={() => replay(false)} disabled={unavailable} className={linkCls}>
                <RotateCcw className="h-4 w-4" aria-hidden /> {t('shared.replay')}
              </button>
              <button type="button" onClick={() => replay(true)} disabled={unavailable} aria-pressed={rate < 1} className={cn(linkCls, rate < 1 && 'bg-primary/10')}>
                <Snail className="h-4 w-4" aria-hidden /> {t('shared.slow')}
              </button>
            </div>
          </div>

          {/* The line */}
          <p {...content} className="mb-5 text-center text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">
            {before}
            {answered ? (
              <span className={cn('rounded-md px-1 font-bold', isCorrect ? 'animate-pop bg-success/15 text-success' : 'bg-success/15 text-success ring-2 ring-warning/60')}>
                {scene.answer}
              </span>
            ) : (
              <span
                className="mx-0.5 inline-block w-[5ch] select-none border-b-[3px] border-primary/50 align-baseline text-transparent"
                role="img"
                aria-label={t('scene.missingWord')}
              >
                _____
              </span>
            )}
            {after}
          </p>
          {answered && scene.translation && (
            <p className="-mt-3 mb-5 text-center text-muted-foreground" dir="auto">
              {clean(scene.translation)}
            </p>
          )}

          {/* Options */}
          <div {...content} className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {scene.options.map((opt, i) => {
              const state = answered ? (opt === scene.answer ? 'correct' : opt === pick ? 'wrong' : 'idle') : 'idle';
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => choose(opt)}
                  disabled={answered}
                  className={cn(
                    'relative flex items-center justify-center gap-2 break-words rounded-xl border-2 px-3 py-3.5 font-semibold transition-[background-color,border-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-4',
                    state === 'correct'
                      ? 'border-success/40 bg-success/10 text-success'
                      : state === 'wrong'
                        ? 'animate-nudge border-warning/60 bg-warning/10 text-warning-ink'
                        : answered
                          ? 'border-border bg-card text-muted-foreground'
                          : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent'
                  )}
                >
                  <span className="absolute start-2 top-1.5 hidden text-[10px] font-bold text-muted-foreground/70 sm:block" aria-hidden>
                    {i + 1}
                  </span>
                  {opt}
                  {state === 'correct' && <Check className="h-4 w-4 shrink-0" aria-hidden />}
                </button>
              );
            })}
          </div>

          {answered && (
            <p className={cn('mt-5 flex items-center justify-center gap-2 font-bold', isCorrect ? 'text-success' : 'text-warning-ink')} aria-live="polite">
              {isCorrect && <Check className="h-5 w-5" aria-hidden />}
              {isCorrect ? t('shared.correctPoints', { points: POINTS }) : t('shared.notQuite')}
            </p>
          )}
        </div>
      </div>
    </GameScaffold>
  );
};

// ---- Clip ----

/**
 * Film clips play through CueClipPlayer (remounted per replay so it restarts at the new rate).
 * CueClipPlayer's YouTube player has no autoplay, rate or error callback, so YouTube scenes use a
 * small player of their own that keeps one iframe and seeks on replay.
 */
const SceneClipView: React.FC<{ clip: SceneClip; rate: number; playKey: number; onUnavailable: () => void }> = ({
  clip,
  rate,
  playKey,
  onUnavailable,
}) => {
  const missing = clip.type === 'movie' ? !clip.videoUrl : !clip.youtubeId;
  useEffect(() => {
    if (missing) onUnavailable();
  }, [missing, onUnavailable]);
  if (missing) return null;

  if (clip.type === 'youtube') {
    return <YouTubeScene youtubeId={clip.youtubeId!} start={clip.start} end={clip.end} rate={rate} playKey={playKey} onUnavailable={onUnavailable} />;
  }
  // CueClipPlayer prefixes the server URL to every poster, which breaks inline data: thumbnails.
  const cueClip: CueClip = {
    type: 'movie',
    videoUrl: clip.videoUrl ?? undefined,
    start: clip.start,
    end: clip.end,
    thumbnailUrl: clip.thumbnailUrl && !clip.thumbnailUrl.startsWith('data:') ? clip.thumbnailUrl : null,
  };
  return (
    <div className="absolute inset-0">
      <CueClipPlayer key={`${playKey}-${rate}`} clip={cueClip} autoPlay rate={rate} onUnavailable={onUnavailable} />
    </div>
  );
};

/* eslint-disable @typescript-eslint/no-explicit-any -- the YouTube IFrame API is untyped */
const YouTubeScene: React.FC<{ youtubeId: string; start: number; end: number; rate: number; playKey: number; onUnavailable: () => void }> = ({
  youtubeId,
  start,
  end,
  rate,
  playKey,
  onUnavailable,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const readyRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const latest = useRef({ start, end, rate, onUnavailable });
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const t = useTranslations('games');

  useEffect(() => {
    latest.current = { start, end, rate, onUnavailable };
  });

  const stopTimer = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const playRange = useCallback(() => {
    const p = playerRef.current;
    if (!p || !readyRef.current) return;
    const { start: from, rate: speed } = latest.current;
    try {
      p.setPlaybackRate(speed);
      p.seekTo(from, true);
      p.playVideo();
    } catch {
      // Player gone.
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    void loadYouTubeApi().then(() => {
      if (cancelled || !mountRef.current) return;
      const w = window as any;
      playerRef.current = new w.YT.Player(mountRef.current, {
        videoId: youtubeId,
        playerVars: { controls: 0, modestbranding: 1, rel: 0, playsinline: 1, disablekb: 1, fs: 0, start: Math.floor(latest.current.start) },
        events: {
          onReady: () => {
            readyRef.current = true;
            setLoading(false);
            playRange();
          },
          onStateChange: (e: any) => {
            if (e.data === 1) {
              setPlaying(true);
              stopTimer();
              timerRef.current = window.setInterval(() => {
                const t = playerRef.current?.getCurrentTime?.() ?? 0;
                if (t >= latest.current.end) {
                  playerRef.current?.pauseVideo?.();
                  stopTimer();
                }
              }, 100);
            } else if (e.data === 2 || e.data === 0) {
              setPlaying(false);
              stopTimer();
            }
          },
          onError: () => latest.current.onUnavailable(),
        },
      });
    });
    return () => {
      cancelled = true;
      stopTimer();
      readyRef.current = false;
      try {
        playerRef.current?.destroy?.();
      } catch {
        // Already gone.
      }
      playerRef.current = null;
    };
  }, [youtubeId, playRange]);

  // Replay / Slow.
  useEffect(() => {
    if (playKey > 0) playRange();
  }, [playKey, rate, playRange]);

  return (
    <div className="absolute inset-0 [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:h-full [&>iframe]:w-full">
      <div ref={mountRef} className="h-full w-full" />
      {!playing && (
        <button
          type="button"
          onClick={playRange}
          aria-label={t('scene.playClip')}
          className="absolute inset-0 grid place-items-center bg-black/30 hover:bg-black/40 transition-colors"
        >
          <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 text-primary shadow-lift">
            {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Play className="h-6 w-6 translate-x-0.5 fill-current" />}
          </span>
        </button>
      )}
    </div>
  );
};
/* eslint-enable @typescript-eslint/no-explicit-any */
