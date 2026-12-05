'use client';

// A film or video clip with its subtitle lines (StimulusBlock `clip`). "Play" plays the step's window; each
// line plays exactly that line (CLAUDE.md lesson rule). The line being heard is highlighted. YouTube clips use
// the privacy-enhanced embed with start and end.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { mediaUrl } from '@/lib/config';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';

export interface ClipLine { id: string; start: number; end: number; text: string; translation?: string | null; meaning?: string | null }
export interface Clip { media_url: string; window: [number, number]; lines: ClipLine[] }

const youtubeId = (url: string) => (url.startsWith('youtube:') ? url.slice('youtube:'.length) : null);

export const ClipView: React.FC<{
  clip: Clip;
  lang: string | null;
  /** Hide line text until the learner has played the clip once. */
  hideText?: boolean;
  /** Translations or meanings per line id (shown on request). */
  meanings?: Record<string, string | null | undefined>;
  /** Line ids to mark (a note's anchored lines). */
  focus?: string[];
  onPlayed?: () => void;
  className?: string;
}> = ({ clip, lang, hideText, meanings, focus, onPlayed, className }) => {
  const t = useTranslations('learn.media');
  const video = useRef<HTMLVideoElement | null>(null);
  const stopAt = useRef<number | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [played, setPlayed] = useState(false);
  const [showMeanings, setShowMeanings] = useState(false);
  const [ytSrc, setYtSrc] = useState<string | null>(null);
  const yt = youtubeId(clip.media_url);

  const markPlayed = useCallback(() => {
    if (!played) {
      setPlayed(true);
      onPlayed?.();
    }
  }, [played, onPlayed]);

  const playRange = useCallback((start: number, end: number, lineId: string | null) => {
    markPlayed();
    setActive(lineId);
    if (yt) {
      setYtSrc(`https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt)}?start=${Math.floor(start)}&end=${Math.ceil(end)}&autoplay=1&rel=0&modestbranding=1`);
      return;
    }
    const v = video.current;
    if (!v) return;
    stopAt.current = end;
    v.currentTime = Math.max(0, start);
    void v.play().catch(() => undefined);
  }, [yt, markPlayed]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const onTime = () => {
      const now = v.currentTime;
      if (stopAt.current !== null && now >= stopAt.current) {
        v.pause();
        stopAt.current = null;
      }
      const line = clip.lines.find((l) => now >= l.start && now < l.end);
      if (line) setActive(line.id);
    };
    v.addEventListener('timeupdate', onTime);
    return () => v.removeEventListener('timeupdate', onTime);
  }, [clip.lines]);

  const textVisible = !hideText || played;
  const hasMeanings = clip.lines.some((l) => meanings?.[l.id] || l.translation || l.meaning);

  return (
    <div className={cn('space-y-3', className)}>
      <div className="overflow-hidden rounded-2xl bg-cinema">
        {yt ? (
          ytSrc ? (
            <iframe src={ytSrc} title={t('clip')} className="aspect-video w-full" allow="autoplay; encrypted-media" />
          ) : (
            <div className="grid aspect-video place-items-center text-white/70">{t('pressPlay')}</div>
          )
        ) : (
          <video ref={video} src={mediaUrl(clip.media_url)} preload="metadata" playsInline className="aspect-video w-full bg-cinema" aria-label={t('clip')} />
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary" onClick={() => playRange(clip.window[0], clip.window[1], null)}>
          {played ? <RotateCcw className="me-1.5 h-4 w-4" aria-hidden /> : <Play className="me-1.5 h-4 w-4" aria-hidden />}
          {played ? t('replayScene') : t('playScene')}
        </Button>
        {hasMeanings && textVisible && (
          <Button variant="ghost" onClick={() => setShowMeanings((s) => !s)} aria-pressed={showMeanings}>
            {showMeanings ? t('hideTranslations') : t('showTranslations')}
          </Button>
        )}
      </div>
      {clip.lines.length > 0 && (
        <ol className="space-y-1.5" aria-label={t('lines')}>
          {clip.lines.map((l) => {
            const meaning = meanings?.[l.id] ?? l.translation ?? l.meaning ?? null;
            return (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => playRange(l.start, l.end, l.id)}
                  aria-label={t('playLine')}
                  className={cn(
                    'flex w-full items-start gap-2 rounded-xl border px-3 py-2 text-start transition-colors',
                    active === l.id ? 'border-primary bg-primary/10' : 'border-border hover:bg-muted/60',
                    focus?.includes(l.id) && 'ring-2 ring-reward/50'
                  )}
                >
                  <Play className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground rtl:-scale-x-100" aria-hidden />
                  <span className="min-w-0">
                    <span {...contentProps(lang)} className={cn('block whitespace-pre-line text-foreground', !textVisible && 'select-none blur-sm')}>
                      {textVisible ? l.text : '••• ••• •••'}
                    </span>
                    {showMeanings && meaning && <span dir="auto" className="mt-0.5 block text-sm text-muted-foreground">{meaning}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
};
