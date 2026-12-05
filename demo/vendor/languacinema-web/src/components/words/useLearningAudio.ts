'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * One player for the learning audio on a page (pronunciations, sentence lines): starting a
 * clip stops the previous one, and pressing the playing clip again stops it. Keys name what
 * is playing ("sentence", `word-${id}` …) so each button can show its own state.
 *
 * `load` resolves to the audio URL (or null when there's none). Errors reach `onError`.
 */
export function useLearningAudio(onError?: (reason: 'unavailable' | 'playback') => void) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const cache = useRef(new Map<string, string>());
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  const stop = useCallback(() => {
    audio.current?.pause();
    audio.current = null;
    setPlayingKey(null);
  }, []);

  useEffect(() => stop, [stop]);

  const play = useCallback(
    async (key: string, load: () => Promise<string | null>, opts?: { rate?: number; cache?: boolean }) => {
      if (playingKey === key && audio.current) {
        stop();
        return;
      }
      stop();
      let url = opts?.cache === false ? undefined : cache.current.get(key);
      if (!url) {
        setLoadingKey(key);
        try {
          url = (await load()) ?? undefined;
        } catch {
          url = undefined;
        } finally {
          setLoadingKey(null);
        }
        if (!url) {
          onErrorRef.current?.('unavailable');
          return;
        }
        if (opts?.cache !== false) cache.current.set(key, url);
      }
      const el = new Audio(url);
      el.playbackRate = opts?.rate ?? 1;
      el.onended = () => {
        if (audio.current === el) setPlayingKey(null);
      };
      el.onerror = () => {
        if (audio.current === el) setPlayingKey(null);
        onErrorRef.current?.('playback');
      };
      audio.current = el;
      try {
        await el.play();
        setPlayingKey(key);
      } catch {
        if (audio.current === el) audio.current = null;
        setPlayingKey(null);
        onErrorRef.current?.('playback');
      }
    },
    [playingKey, stop]
  );

  return { play, stop, playingKey, loadingKey };
}

export type LearningAudio = ReturnType<typeof useLearningAudio>;
