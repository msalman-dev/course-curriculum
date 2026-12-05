'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Headphones, Loader2, Pause, Play } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SERVER_URL } from '@/lib/config';

// Normalized clip shape attached to a resolved Cue by the server contentResolver.
// `audio` clips (a novel chapter's narration) are added on the client.
export interface CueClip {
  type: 'youtube' | 'movie' | 'audio';
  youtubeId?: string;
  videoUrl?: string;
  audioUrl?: string;
  thumbnailUrl?: string | null;
  start: number; // seconds
  end: number; // seconds
}

const fullUrl = (u?: string | null): string => {
  if (!u) return '';
  // Absolute and inline (data:) URLs are used as-is; server paths get the server origin.
  return /^(https?:|data:|blob:)/.test(u) ? u : `${SERVER_URL}${u}`;
};

// ── YouTube IFrame API loader (singleton across the app) ──
let ytApiPromise: Promise<void> | null = null;
export function loadYouTubeApi(): Promise<void> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any;
  if (w.YT?.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise<void>((resolve) => {
    const prev = w.onYouTubeIframeAPIReady;
    w.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    if (!document.getElementById('youtube-iframe-api')) {
      const tag = document.createElement('script');
      tag.id = 'youtube-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }
  });
  return ytApiPromise;
}

interface ClipProps {
  start: number;
  end: number;
  autoPlay?: boolean;
  rate?: number;
  /** A new value plays start→end again (only when `autoPlay` is set). */
  playToken?: number | string;
  onUnavailable?: () => void;
  onTime?: (seconds: number) => void;
}

/** Keeps the latest props readable from long-lived callbacks (player events, animation frames). */
function useLatest<T>(value: T) {
  const ref = useRef(value);
  ref.current = value;
  return ref;
}

const PlayOverlay: React.FC<{ onClick: () => void; loading?: boolean; poster?: string }> = ({ onClick, loading, poster }) => {
  const t = useTranslations('study');
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t('clip.play')}
      className="absolute inset-0 grid place-items-center bg-black/30 bg-cover bg-center transition-colors hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/70"
      style={poster ? { backgroundImage: `url("${poster}")` } : undefined}
    >
      <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 text-primary shadow-lg transition-transform hover:scale-105">
        {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Play className="h-6 w-6 translate-x-0.5 fill-current rtl:-translate-x-0.5" />}
      </span>
    </button>
  );
};

/**
 * Plays an HTML media element (film video or narration audio) between two times. The stop is
 * checked every animation frame, so a clip never runs into the next subtitle line.
 */
function useRangePlayback(mediaRef: React.RefObject<HTMLMediaElement | null>, props: ClipProps) {
  const { start, end, autoPlay, rate = 1, playToken } = props;
  const [playing, setPlaying] = useState(false);
  const latest = useLatest(props);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const m = mediaRef.current;
      if (!m) return;
      latest.current.onTime?.(m.currentTime);
      if (m.currentTime >= latest.current.end) m.pause();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, mediaRef, latest]);

  const play = () => {
    const m = mediaRef.current;
    if (!m) return;
    const { start: s, end: e } = latest.current;
    if (m.currentTime < s || m.currentTime >= e - 0.05) m.currentTime = s;
    m.playbackRate = latest.current.rate ?? 1;
    // A rejected play() (no media, blocked autoplay) leaves the play button for a manual retry.
    void m.play().catch(() => undefined);
  };
  const playFromStart = () => {
    const m = mediaRef.current;
    if (m) m.currentTime = latest.current.start;
    play();
  };

  useEffect(() => {
    if (mediaRef.current) mediaRef.current.playbackRate = rate;
  }, [rate, mediaRef]);

  useEffect(() => {
    if (autoPlay) playFromStart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playToken, start, end]);

  const events = {
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onEnded: () => setPlaying(false),
    onError: () => latest.current.onUnavailable?.(),
  };
  return { playing, play, events };
}

const MovieClip: React.FC<ClipProps & { src: string; poster?: string }> = ({ src, poster, ...props }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { playing, play, events } = useRangePlayback(videoRef, props);
  return (
    <div className="group relative h-full w-full bg-black">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        className="h-full w-full object-contain"
        {...events}
        onClick={() => (playing ? videoRef.current?.pause() : play())}
      />
      {!playing && <PlayOverlay onClick={play} poster={poster} />}
    </div>
  );
};

/** A narration line: no picture, so a compact play bar. */
const AudioClip: React.FC<ClipProps & { src: string }> = ({ src, ...props }) => {
  const t = useTranslations('study');
  const audioRef = useRef<HTMLAudioElement>(null);
  const { playing, play, events } = useRangePlayback(audioRef, props);
  return (
    <div className="flex h-full w-full items-center gap-3 rounded-2xl bg-muted/60 px-4 py-3">
      <audio ref={audioRef} src={src} preload="metadata" {...events} />
      <button
        type="button"
        onClick={() => (playing ? audioRef.current?.pause() : play())}
        aria-label={playing ? t('clip.pause') : t('clip.play')}
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm shadow-primary/25 transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 translate-x-0.5 fill-current rtl:-translate-x-0.5" />}
      </button>
      <span className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
        <Headphones className="h-4 w-4" aria-hidden /> {t('clip.narration')}
      </span>
    </div>
  );
};

/* eslint-disable @typescript-eslint/no-explicit-any */
/** How long a play request may take to start before we assume the browser blocked autoplay. */
const START_TIMEOUT_MS = 2500;

const YouTubeClip: React.FC<ClipProps & { youtubeId: string; poster?: string }> = ({ youtubeId, poster, ...props }) => {
  const { autoPlay, rate = 1, playToken, start, end } = props;
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const readyRef = useRef(false);
  const startTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useLatest(props);
  const [phase, setPhase] = useState<'idle' | 'loading' | 'playing'>('idle');
  // While not playing, the clip is covered: YouTube's own paused screen (title, share,
  // "More videos") never shows through.
  const cover = poster ?? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

  // While playing, follow the position every frame: report it, and stop exactly at the end.
  // (YouTube also stops at endSeconds on its own; this keeps the stop frame-accurate.)
  useEffect(() => {
    if (phase !== 'playing') return;
    let frame = 0;
    const tick = () => {
      const p = playerRef.current;
      const at = p?.getCurrentTime?.() ?? 0;
      latest.current.onTime?.(at);
      if (at >= latest.current.end) {
        p?.pauseVideo?.();
        setPhase('idle');
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase, latest]);

  const clearStartTimer = () => {
    if (startTimer.current) clearTimeout(startTimer.current);
    startTimer.current = null;
  };

  useEffect(
    () => () => {
      clearStartTimer();
      try {
        playerRef.current?.destroy?.();
      } catch {
        /* already gone */
      }
      playerRef.current = null;
      readyRef.current = false;
    },
    []
  );

  /**
   * Plays exactly this line: YouTube is given the line's start and end, so even if our frame
   * check stalls the video can't run into the next lines. If nothing starts (the browser
   * blocked autoplay), the play button comes back so one tap starts it.
   */
  const playLine = (p: any) => {
    const { start: s, end: e } = latest.current;
    setPhase('loading');
    p.loadVideoById({ videoId: youtubeId, startSeconds: s, endSeconds: e });
    clearStartTimer();
    startTimer.current = setTimeout(() => setPhase((ph) => (ph === 'loading' ? 'idle' : ph)), START_TIMEOUT_MS);
  };

  const startClip = async () => {
    if (playerRef.current && readyRef.current) {
      playLine(playerRef.current);
      return;
    }
    if (playerRef.current) return; // still loading; onReady starts it
    setPhase('loading');
    await loadYouTubeApi();
    const w = window as any;
    if (!mountRef.current || playerRef.current) return;
    playerRef.current = new w.YT.Player(mountRef.current, {
      playerVars: { controls: 0, modestbranding: 1, rel: 0, playsinline: 1, disablekb: 1, fs: 0, iv_load_policy: 3, cc_load_policy: 0 },
      events: {
        onReady: (e: any) => {
          readyRef.current = true;
          playLine(e.target);
        },
        onStateChange: (e: any) => {
          if (e.data === 1) {
            clearStartTimer();
            // loadVideoById resets the speed, so apply it each time a line starts.
            e.target.setPlaybackRate?.(latest.current.rate ?? 1);
            setPhase('playing');
          } else if (e.data === 2 || e.data === 0) setPhase('idle');
        },
        // Removed, private or embedding-disabled videos, and invalid ids.
        onError: () => {
          clearStartTimer();
          setPhase('idle');
          latest.current.onUnavailable?.();
        },
      },
    });
  };

  useEffect(() => {
    if (readyRef.current) playerRef.current?.setPlaybackRate?.(rate);
  }, [rate]);

  useEffect(() => {
    if (autoPlay) void startClip();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playToken, start, end]);

  // The YT IFrame API replaces the mount node with an <iframe>, so the fill
  // styles must live on the surviving parent, not the replaced node.
  return (
    <div className="group relative h-full w-full bg-black [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:h-full [&>iframe]:w-full">
      <div ref={mountRef} className="h-full w-full" />
      {phase !== 'playing' && <PlayOverlay onClick={() => void startClip()} loading={phase === 'loading'} poster={cover} />}
    </div>
  );
};
/* eslint-enable @typescript-eslint/no-explicit-any */

/**
 * Plays a cue's movie / YouTube / narration clip, limited to its start→end range.
 * `autoPlay` starts at once, and again whenever `playToken` (or the range) changes;
 * `rate` slows playback; `onUnavailable` reports media that cannot load;
 * `onTime` reports the playback position, e.g. to follow along with subtitles.
 */
export const CueClipPlayer: React.FC<{
  clip: CueClip;
  autoPlay?: boolean;
  rate?: number;
  playToken?: number | string;
  onUnavailable?: () => void;
  onTime?: (seconds: number) => void;
}> = ({ clip, ...rest }) => {
  const t = useTranslations('study');
  const poster = clip.thumbnailUrl ? fullUrl(clip.thumbnailUrl) : undefined;
  const props: ClipProps = { start: clip.start, end: clip.end, ...rest };

  if (clip.type === 'youtube' && clip.youtubeId) return <YouTubeClip youtubeId={clip.youtubeId} poster={poster} {...props} />;
  if (clip.type === 'movie' && clip.videoUrl) return <MovieClip src={fullUrl(clip.videoUrl)} poster={poster} {...props} />;
  if (clip.type === 'audio' && clip.audioUrl) return <AudioClip src={fullUrl(clip.audioUrl)} {...props} />;
  return (
    <div className="grid h-full w-full place-items-center bg-muted text-sm text-muted-foreground">
      {t('clip.unavailable')}
    </div>
  );
};

/** Whether a clip shows a picture (video box) or only plays sound (compact bar). */
export const isVisualClip = (clip: CueClip | null | undefined) => !!clip && clip.type !== 'audio';
