'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Loader2, Snail, Volume2 } from 'lucide-react';
import { api } from '@/lib/api';
import { useExperience } from '@/contexts/ExperienceContext';
import { cn } from '@/lib/utils';
import type { LcAudio } from '@/types/course';
import { audioKey, LessonAudioContext, useLessonAudio } from './lessonAudioContext';

// Audio playback for one lesson screen. Lines are fetched from the screen's audio endpoint
// (fixed voice per character, cached server-side) and only one plays at a time.

const urlCache = new Map<string, string>();

export const LessonAudioProvider: React.FC<React.PropsWithChildren<{ screenDocId: string }>> = ({ screenDocId, children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const requestRef = useRef(0);
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const autoplay = useExperience().prefs.autoplayAudio;

  useEffect(() => () => audioRef.current?.pause(), []);

  const play = useCallback(
    async (audio: LcAudio, slow = false): Promise<boolean> => {
      const key = audioKey(audio, slow);
      const request = ++requestRef.current;
      audioRef.current?.pause();

      let url = urlCache.get(key);
      if (!url) {
        setLoadingKey(key);
        try {
          const r = await api.getLessonScreenAudio(screenDocId, audio, slow);
          if (!r.success || !r.data) return false;
          url = api.getFullAudioUrl(r.data.audioUrl);
          urlCache.set(key, url);
        } catch {
          return false;
        } finally {
          setLoadingKey((k) => (k === key ? null : k));
        }
      }
      if (request !== requestRef.current) return false; // another line was requested meanwhile

      const element = new Audio(url);
      audioRef.current = element;
      setPlayingKey(key);
      return new Promise<boolean>((resolve) => {
        const finish = (completed: boolean) => {
          setPlayingKey((k) => (k === key ? null : k));
          resolve(completed);
        };
        element.onended = () => finish(true);
        // Browsers fire "pause" just before "ended" at the end of a clip.
        element.onpause = () => finish(element.ended);
        element.onerror = () => finish(false);
        element.play().catch(() => finish(false));
      });
    },
    [screenDocId]
  );

  return <LessonAudioContext.Provider value={{ play, playingKey, loadingKey, autoplay }}>{children}</LessonAudioContext.Provider>;
};

export const AudioButton: React.FC<{
  audio: LcAudio;
  size?: 'sm' | 'md' | 'lg';
  showSlow?: boolean;
  label?: string;
  className?: string;
}> = ({ audio, size = 'md', showSlow = false, label, className }) => {
  const { play, playingKey, loadingKey } = useLessonAudio();
  const t = useTranslations('lesson.player');
  const dims = { sm: 'h-9 w-9', md: 'h-12 w-12', lg: 'h-16 w-16' }[size];
  const icon = { sm: 'h-4 w-4', md: 'h-5 w-5', lg: 'h-7 w-7' }[size];

  const renderButton = (slow: boolean) => {
    const key = audioKey(audio, slow);
    const loading = loadingKey === key;
    const playing = playingKey === key;
    return (
      <button
        type="button"
        onClick={() => void play(audio, slow)}
        aria-label={slow ? t('playSlowly', { text: label ?? audio.text }) : t('play', { text: label ?? audio.text })}
        className={cn(
          'relative grid shrink-0 place-items-center rounded-full transition',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2',
          slow
            ? 'h-9 w-9 border border-border bg-card text-muted-foreground hover:border-primary/35 hover:text-primary'
            : cn(dims, 'bg-primary text-white shadow-md shadow-primary/25 hover:bg-primary/90'),
          playing && !slow && 'ring-4 ring-primary/25',
          playing && slow && 'border-primary/50 text-primary'
        )}
      >
        {loading ? (
          <Loader2 className={cn(slow ? 'h-4 w-4' : icon, 'animate-spin')} aria-hidden />
        ) : slow ? (
          <Snail className="h-4 w-4" aria-hidden />
        ) : (
          <Volume2 className={icon} aria-hidden />
        )}
      </button>
    );
  };

  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      {renderButton(false)}
      {showSlow && renderButton(true)}
    </span>
  );
};
