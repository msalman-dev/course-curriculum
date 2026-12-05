'use client';

import React, { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Maximize2, Play } from 'lucide-react';

// Media for reveal cards: images render plainly; videos get a custom play
// overlay (no native controls) and toggle on click.
export const RevealMedia: React.FC<{ src: string; isVideo: boolean; alt: string }> = ({ src, isVideo, alt }) => {
  const t = useTranslations('lesson.card');
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };

  const expand = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = (isVideo ? videoRef.current : containerRef.current) as (HTMLElement & {
      requestFullscreen?: () => Promise<void>;
    }) | null;
    el?.requestFullscreen?.();
  };

  return (
    <div ref={containerRef} className="group relative h-full w-full">
      {isVideo ? (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? t('pauseVideo') : t('playVideo')}
          className="block h-full w-full"
        >
          <video
            ref={videoRef}
            src={src}
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          />
          {!playing && (
            <span className="absolute inset-0 grid place-items-center bg-black/25 transition-colors group-hover:bg-black/35">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 text-primary shadow-lg transition-transform group-hover:scale-105">
                <Play className="h-6 w-6 translate-x-0.5 fill-current" />
              </span>
            </span>
          )}
        </button>
      ) : (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      )}
      <button
        type="button"
        onClick={expand}
        aria-label={t('fullScreen')}
        className="absolute bottom-2 end-2 grid h-8 w-8 place-items-center rounded-lg bg-white/85 text-foreground/70 shadow-sm backdrop-blur-sm transition-colors hover:bg-card"
      >
        <Maximize2 className="h-4 w-4" />
      </button>
    </div>
  );
};
