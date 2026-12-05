'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { speechLocale } from '@/lib/languages';
import { pronunciationUrl, speechUrl } from '@/lib/pronunciation';
import type { StudyCard } from './types';

export type PronunciationState = 'idle' | 'loading' | 'playing';

/**
 * Plays a card's pronunciation: the word's or sentence's default pronunciation (the server
 * generates and caches a voice on first use), a custom card's text spoken by the server, else
 * the browser's voice for the deck language.
 */
export function usePronunciation(language: string | null | undefined) {
  const [state, setState] = useState<PronunciationState>('idle');
  const audio = useRef<HTMLAudioElement | null>(null);
  const urls = useRef(new Map<string, string | null>());
  const token = useRef(0);

  const stop = useCallback(() => {
    token.current++;
    audio.current?.pause();
    audio.current = null;
    if (typeof window !== 'undefined') window.speechSynthesis?.cancel();
    setState('idle');
  }, []);

  useEffect(() => stop, [stop]);

  const speakWithBrowser = useCallback(
    (text: string, mine: number) => {
      const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
      if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return setState('idle');
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = speechLocale(language);
      utterance.rate = 0.9;
      utterance.onend = utterance.onerror = () => mine === token.current && setState('idle');
      synth.cancel();
      synth.speak(utterance);
      setState('playing');
    },
    [language]
  );

  const urlFor = useCallback(async (card: StudyCard): Promise<string | null> => {
    const key = card.sentence_id ? `s:${card.sentence_id}` : card.word_id ? `w:${card.word_id}` : card.target ? `t:${card.target}` : '';
    if (!key) return null;
    if (urls.current.has(key)) return urls.current.get(key) ?? null;
    try {
      const url = card.sentence_id
        ? await pronunciationUrl('sentence', card.sentence_id)
        : card.word_id
          ? await pronunciationUrl('word', card.word_id)
          : await speechUrl(card.target, language);
      urls.current.set(key, url);
      return url;
    } catch {
      urls.current.set(key, null);
      return null;
    }
  }, [language]);

  const play = useCallback(
    async (card: StudyCard) => {
      stop();
      const mine = ++token.current;
      setState('loading');
      const url = await urlFor(card);
      if (mine !== token.current) return;
      if (!url) return speakWithBrowser(card.target, mine);
      const el = new Audio(url);
      audio.current = el;
      el.onended = () => mine === token.current && setState('idle');
      el.onerror = () => mine === token.current && speakWithBrowser(card.target, mine);
      try {
        await el.play();
        if (mine === token.current) setState('playing');
      } catch {
        if (mine === token.current) speakWithBrowser(card.target, mine);
      }
    },
    [speakWithBrowser, stop, urlFor]
  );

  return { state, play, stop };
}
