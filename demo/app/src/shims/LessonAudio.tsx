/* eslint-disable react-refresh/only-export-components */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Loader2, Snail, Volume2 } from 'lucide-react';
import { useExperience } from '@/contexts/ExperienceContext';
import { cn } from '@/lib/utils';
import type { LcAudio } from '@/types/course';
import { audioKey, LessonAudioContext, useLessonAudio } from '@/components/course-player/lessonAudioContext';

// Preview replacement for the app's LessonAudio.tsx (same exports, same button markup).
// The app fetches each line from the server's TTS endpoint (edge-tts, fixed voice per character).
// The preview has no server, so a line plays from:
//   1. a pre-generated clip, when the build embedded one (demo/audio/manifest.json), or
//   2. the browser's own speech synthesis, with a stable voice and pitch per character.

let clips: Record<string, string> = {};

/** Registers pre-generated clips: key `${speaker}|normal|${text}` or `${speaker}|slow|${text}` → URL. */
export const setAudioClips = (map: Record<string, string>): void => {
  clips = map;
};

// Rough voice families for the course cast, so browser voices keep characters apart.
const FEMALE = new Set(['maya', 'mia', 'nora', 'jordan', 'priya', 'amina', 'narrator', 'nina', 'lena', 'sara', 'clara', 'dalia', 'dina']);
const FEMALE_VOICE = /female|libby|sonia|hazel|susan|zira|samantha|karen|moira|tessa|fiona|serena|victoria|kate|emily|natasha|ava|clara/i;
const MALE_VOICE = /\bmale|ryan|george|daniel|david|mark|fred|oliver|thomas|arthur|rishi|aaron|connor|liam|andrew|mitchell/i;

const hash = (s: string): number => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

function voiceFor(speaker: string): { voice: SpeechSynthesisVoice | null; pitch: number } {
  const voices = window.speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang));
  const female = FEMALE.has(speaker);
  const preferred = voices.filter((v) => (female ? FEMALE_VOICE : MALE_VOICE).test(v.name));
  const british = (list: SpeechSynthesisVoice[]) => list.filter((v) => /GB/i.test(v.lang));
  const pool = british(preferred).length ? british(preferred) : preferred.length ? preferred : british(voices).length ? british(voices) : voices;
  const h = hash(speaker);
  const voice = pool.length ? (pool[h % pool.length] as SpeechSynthesisVoice) : null;
  // Same voice, different characters: nudge the pitch so two speakers never sound identical.
  const pitch = (female ? 1.08 : 0.9) + ((h % 5) - 2) * 0.04;
  return { voice, pitch };
}

const speak = (audio: LcAudio, slow: boolean): Promise<boolean> =>
  new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return resolve(false);
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(audio.text);
    const { voice, pitch } = voiceFor(audio.speaker);
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang ?? 'en-GB';
    utterance.pitch = pitch;
    utterance.rate = slow ? 0.7 : 0.95;
    utterance.onend = () => resolve(true);
    utterance.onerror = () => resolve(false);
    window.speechSynthesis.speak(utterance);
  });

export const LessonAudioProvider: React.FC<React.PropsWithChildren<{ screenDocId: string }>> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const requestRef = useRef(0);
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [loadingKey] = useState<string | null>(null);
  // The learner's "play lines automatically" setting, as in the app.
  const autoplay = useExperience().prefs.autoplayAudio;

  useEffect(
    () => () => {
      audioRef.current?.pause();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    },
    []
  );

  const play = useCallback(async (audio: LcAudio, slow = false): Promise<boolean> => {
    const key = audioKey(audio, slow);
    const request = ++requestRef.current;
    audioRef.current?.pause();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setPlayingKey(key);
    const url = clips[key] ?? (slow ? undefined : clips[audioKey(audio, false)]);
    let completed: boolean;
    if (url) {
      const element = new Audio(url);
      if (slow && !clips[key]) element.playbackRate = 0.75;
      audioRef.current = element;
      completed = await new Promise<boolean>((resolve) => {
        element.onended = () => resolve(true);
        element.onpause = () => resolve(element.ended);
        element.onerror = () => resolve(false);
        element.play().catch(() => resolve(false));
      });
    } else {
      completed = await speak(audio, slow);
    }
    if (request === requestRef.current) setPlayingKey((k) => (k === key ? null : k));
    // Another line was requested meanwhile: report an interruption, like the app does.
    return completed && request === requestRef.current;
  }, []);

  return <LessonAudioContext.Provider value={{ play, playingKey, loadingKey, autoplay }}>{children}</LessonAudioContext.Provider>;
};

// Markup and classes copied from the app's AudioButton, so the buttons look and behave the same.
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

  // "Play slowly: {text}" without the text → "Play slowly".
  const buttonName = (key: 'play' | 'playSlowly') => t(key, { text: '' }).replace(/[:\s]+$/, '');

  const renderButton = (slow: boolean) => {
    const key = audioKey(audio, slow);
    const loading = loadingKey === key;
    const playing = playingKey === key;
    return (
      <button
        type="button"
        onClick={() => void play(audio, slow)}
        aria-label={slow ? t('playSlowly', { text: label ?? audio.text }) : t('play', { text: label ?? audio.text })}
        // PREVIEW: a hover/long-press label so the normal and slow (snail) buttons are told apart.
        title={buttonName(slow ? 'playSlowly' : 'play')}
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
