'use client';

import { createContext, useContext } from 'react';
import type { LcAudio } from '@/types/course';

export interface LessonAudioValue {
  /** Resolves true when the line plays to the end, false if it failed or was interrupted. */
  play: (audio: LcAudio, slow?: boolean) => Promise<boolean>;
  playingKey: string | null;
  loadingKey: string | null;
  /** The learner's "play lines automatically" setting; screens check it before playing on open. */
  autoplay: boolean;
}

export const LessonAudioContext = createContext<LessonAudioValue | null>(null);

export const audioKey = (audio: LcAudio, slow: boolean): string => `${audio.speaker}|${slow ? 'slow' : 'normal'}|${audio.text}`;

export function useLessonAudio(): LessonAudioValue {
  const value = useContext(LessonAudioContext);
  if (!value) throw new Error('useLessonAudio must be used inside <LessonAudioProvider>');
  return value;
}
