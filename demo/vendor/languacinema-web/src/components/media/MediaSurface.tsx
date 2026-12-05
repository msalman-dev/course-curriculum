'use client';

import React, { useEffect, useRef } from 'react';
import { createVideoClipPlayer, type ClipPlayer } from '@/components/movies/videoPlayerAdapter';
import { cn } from '@/lib/utils';

/** Where a film, video or chapter plays from. */
export type MediaSource = { kind: 'file'; url: string; audioOnly?: boolean } | { kind: 'youtube'; youtubeId: string };

let ytApi: Promise<void> | null = null;

/** Loads the YouTube IFrame API once. Chains any earlier ready callback and also polls, so it never races another loader. */
export function loadYouTubeApi(): Promise<void> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any;
  if (w.YT?.Player) return Promise.resolve();
  if (ytApi) return ytApi;
  ytApi = new Promise<void>((resolve) => {
    const prev = w.onYouTubeIframeAPIReady;
    w.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    const poll = window.setInterval(() => {
      if (w.YT?.Player) {
        window.clearInterval(poll);
        resolve();
      }
    }, 150);
    if (!document.getElementById('youtube-iframe-api')) {
      const tag = document.createElement('script');
      tag.id = 'youtube-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }
  });
  return ytApi;
}

/**
 * The picture (or hidden audio) behind every media screen. It exposes a `ClipPlayer`
 * through `onReady` each time a source is ready, whether it is a file or YouTube, so the
 * screens drive both the same way. No native controls: the screen's own buttons are the
 * only way to play, so a replay can stop exactly at the end of its line.
 */
export function MediaSurface({
  source,
  startAt = 0,
  onReady,
  onPlayingChange,
  onEnded,
  onError,
  className,
  label,
}: {
  source: MediaSource;
  startAt?: number;
  onReady: (player: ClipPlayer) => void;
  onPlayingChange?: (playing: boolean) => void;
  onEnded?: () => void;
  onError?: () => void;
  className?: string;
  label?: string;
}) {
  const cb = useRef({ onReady, onPlayingChange, onEnded, onError, startAt });
  cb.current = { onReady, onPlayingChange, onEnded, onError, startAt };

  const mediaRef = useRef<HTMLVideoElement & HTMLAudioElement>(null);
  const ytHost = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ytPlayer = useRef<any>(null);
  const ytReady = useRef(false);
  const youtubeId = source.kind === 'youtube' ? source.youtubeId : null;

  // YouTube: one player per mount; a new id is cued into the same player.
  useEffect(() => {
    if (!youtubeId) return;
    if (ytPlayer.current && ytReady.current) {
      ytPlayer.current.cueVideoById({ videoId: youtubeId, startSeconds: cb.current.startAt });
      cb.current.onReady(ytPlayer.current as ClipPlayer);
      return;
    }
    let cancelled = false;
    void loadYouTubeApi().then(() => {
      if (cancelled || !ytHost.current || ytPlayer.current) return;
      // YouTube replaces the element it is given, so give it a child React doesn't own.
      const mount = document.createElement('div');
      mount.className = 'h-full w-full';
      ytHost.current.appendChild(mount);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ytPlayer.current = new (window as any).YT.Player(mount, {
        videoId: youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          enablejsapi: 1,
          origin: window.location.origin,
          start: Math.floor(cb.current.startAt),
        },
        events: {
          onReady: () => {
            ytReady.current = true;
            cb.current.onReady(ytPlayer.current as ClipPlayer);
          },
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onStateChange: (e: any) => {
            cb.current.onPlayingChange?.(e.data === 1);
            if (e.data === 0) cb.current.onEnded?.();
          },
          onError: () => cb.current.onError?.(),
        },
      });
    });
    return () => {
      cancelled = true;
    };
  }, [youtubeId]);

  useEffect(
    () => () => {
      try {
        ytPlayer.current?.destroy();
      } catch {
        /* already gone */
      }
      ytPlayer.current = null;
      ytReady.current = false;
    },
    []
  );

  if (source.kind === 'youtube') {
    return (
      <div className={cn('relative h-full w-full bg-black [&_iframe]:h-full [&_iframe]:w-full', className)}>
        <div ref={ytHost} className="h-full w-full" />
        {/* Clicks on the picture would reach YouTube's own UI; the screen's controls drive playback. */}
        <div className="absolute inset-0" aria-hidden />
      </div>
    );
  }

  const handleReady = () => {
    const el = mediaRef.current;
    if (!el) return;
    const player = createVideoClipPlayer(el);
    if (cb.current.startAt) player.seekTo(cb.current.startAt, true);
    cb.current.onReady(player);
  };
  const common = {
    ref: mediaRef,
    src: source.url,
    preload: 'metadata' as const,
    onLoadedMetadata: handleReady,
    onPlay: () => cb.current.onPlayingChange?.(true),
    onPause: () => cb.current.onPlayingChange?.(false),
    onEnded: () => {
      cb.current.onPlayingChange?.(false);
      cb.current.onEnded?.();
    },
    onError: () => cb.current.onError?.(),
  };
  if (source.audioOnly) return <audio {...common} className="hidden" aria-label={label} />;
  return <video {...common} playsInline aria-label={label} className={cn('h-full w-full bg-black object-contain', className)} />;
}

/**
 * Calls `onTick(currentTime)` every frame while `playing`, so a screen can stop at the
 * exact end of a line (a polling interval lets the next line bleed in).
 */
export function useClipClock(player: React.MutableRefObject<ClipPlayer | null>, playing: boolean, onTick: (time: number) => void) {
  const tick = useRef(onTick);
  tick.current = onTick;
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const loop = () => {
      const p = player.current;
      if (p) {
        try {
          tick.current(p.getCurrentTime());
        } catch {
          /* not ready */
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, player]);
}
