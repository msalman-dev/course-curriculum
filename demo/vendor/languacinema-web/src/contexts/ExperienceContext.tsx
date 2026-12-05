'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Confetti, type ConfettiHandle } from '@/components/feedback/Confetti';
import {
  applyPrefs,
  DEFAULT_PREFS,
  readPrefs,
  writePrefs,
  type ExperiencePrefs,
} from '@/lib/experience/preferences';
import { configureHaptics, configureSfx, haptic, playSfx, type SfxName } from '@/lib/experience/sfx';

/**
 * Semantic learning feedback. Screens say what happened ("correct", "not yet", "complete");
 * this decides how it sounds, buzzes and moves, according to the learner's preferences.
 */
export interface Feedback {
  tap: () => void;
  select: () => void;
  /** `streak` = answers right in a row in this session; from 2 up the sound climbs. */
  correct: (streak?: number) => void;
  notYet: () => void;
  flip: () => void;
  reveal: () => void;
  whoosh: () => void;
  tick: () => void;
  xp: () => void;
  unlock: () => void;
  /** End of a lesson, round or review session. */
  complete: () => void;
  /** A bigger moment: chapter done, new best, achievement, daily goal reached. */
  celebrate: (options?: { confetti?: boolean; sound?: Extract<SfxName, 'celebrate' | 'streak' | 'complete'> }) => void;
}

interface ExperienceContextValue {
  prefs: ExperiencePrefs;
  setPref: <K extends keyof ExperiencePrefs>(key: K, value: ExperiencePrefs[K]) => void;
  /** True when animations should be skipped. */
  reducedMotion: boolean;
  feedback: Feedback;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<ExperiencePrefs>(DEFAULT_PREFS);
  const [systemReduced, setSystemReduced] = useState(false);
  const confetti = useRef<ConfettiHandle>(null);

  useEffect(() => {
    setPrefs(readPrefs());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setSystemReduced(mq.matches);
    const onChange = () => setSystemReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    applyPrefs(prefs);
    configureSfx({ enabled: prefs.sound, volume: prefs.volume });
    configureHaptics(prefs.haptics);
    if (prefs.theme !== 'system') return;
    // Follow the OS theme live while on "system".
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyPrefs(prefs);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [prefs]);

  const setPref = useCallback(<K extends keyof ExperiencePrefs>(key: K, value: ExperiencePrefs[K]) => {
    setPrefs((p) => {
      const next = { ...p, [key]: value };
      writePrefs(next);
      return next;
    });
  }, []);

  const reducedMotion = prefs.motion === 'reduced' || (prefs.motion === 'system' && systemReduced);
  const reducedRef = useRef(reducedMotion);
  reducedRef.current = reducedMotion;

  const feedback = useMemo<Feedback>(
    () => ({
      tap: () => playSfx('tap'),
      select: () => {
        playSfx('select');
        haptic('light');
      },
      correct: (streak = 0) => {
        if (streak >= 2) playSfx('combo', streak - 2);
        else playSfx('correct');
        haptic('success');
      },
      notYet: () => {
        playSfx('notYet');
        haptic('notYet');
      },
      flip: () => playSfx('flip'),
      reveal: () => playSfx('reveal'),
      whoosh: () => playSfx('whoosh'),
      tick: () => playSfx('tick'),
      xp: () => playSfx('xp'),
      unlock: () => playSfx('unlock'),
      complete: () => {
        playSfx('complete');
        haptic('success');
      },
      celebrate: ({ confetti: withConfetti = true, sound = 'celebrate' } = {}) => {
        playSfx(sound);
        haptic('celebrate');
        if (withConfetti && !reducedRef.current) confetti.current?.burst();
      },
    }),
    []
  );

  const value = useMemo(() => ({ prefs, setPref, reducedMotion, feedback }), [prefs, setPref, reducedMotion, feedback]);

  return (
    <ExperienceContext.Provider value={value}>
      {children}
      <Confetti ref={confetti} />
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error('useExperience must be used within ExperienceProvider');
  return ctx;
}

/** Shorthand for screens that only need to signal outcomes. */
export const useFeedback = (): Feedback => useExperience().feedback;
