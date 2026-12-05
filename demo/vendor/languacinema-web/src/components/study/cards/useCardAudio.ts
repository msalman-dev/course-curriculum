'use client';

import { useEffect, useRef, useState } from 'react';
import { api } from '@/lib/api';
import { mediaUrl } from '@/lib/config';
import { speechUrl } from '@/lib/pronunciation';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { pickSourceLang, type StudyCardItem } from './types';

/**
 * The item's own audio (an exercise plays its sentence's), if it is ready: its default
 * pronunciation (`content.audio`, computed without any viewer preference). A voice that hasn't
 * been generated yet (`url: null`) isn't generated here.
 */
const recordingOf = (item: StudyCardItem | undefined): string | null => {
  const c = item?.content;
  const source = c?.sentence || c;
  return source?.audio?.url ? mediaUrl(source.audio.url) : null;
};

/**
 * Audio for one card. Lessons voice only characters' lines, so a card plays the item's own
 * recording and nothing is synthesised for words, sentences or model answers: without a
 * recording there is simply no play button (`hasAudio` is false). The one exception is a
 * listen-and-choose question, where the sound is the question itself.
 * Owns a single <audio> element and stops it when the card unmounts.
 */
export function useCardAudio(item: StudyCardItem | undefined, targetLanguageId?: string) {
  const { languages } = useLanguagePrefs();
  const [loadingAudio, setLoadingAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const recording = recordingOf(item);

  useEffect(() => () => { audioRef.current?.pause(); }, []);

  const play = async (url: string | null) => {
    if (!url) return;
    audioRef.current?.pause();
    audioRef.current = new Audio(url);
    await audioRef.current.play().catch(() => undefined);
  };

  const playAudio = async () => {
    await play(recording);
  };

  // Listen-and-choose: the anchor's recording, or (only here) the correct option synthesised.
  const playListenAudio = async () => {
    if (!item) return;
    const c = item.content;
    const own = c?.anchor?.audio?.url ? mediaUrl(c.anchor.audio.url) : null;
    if (own) return play(own);
    const text = c?.anchor ? c.anchor.target_text : c?.options?.[c?.correct_index];
    const languageId = String(c?.language_id || targetLanguageId || '');
    const code = languages.find((l) => l._id === languageId)?.abbreviation?.toLowerCase();
    if (!text || !code) return;
    setLoadingAudio(true);
    try {
      await play(await speechUrl(text, code));
    } catch {
      /* the replay button stays for another try */
    } finally {
      setLoadingAudio(false);
    }
  };

  return { loadingAudio, hasAudio: !!recording, playAudio, playListenAudio };
}

/**
 * The "back" of a card — the learner-language meaning, fetched on reveal for
 * Word and Sentence items (other models carry their own text).
 */
export function useCardBack(item: StudyCardItem | undefined, sourceLanguageId?: string) {
  const [revealed, setRevealed] = useState(false);
  const [back, setBack] = useState<string | null>(null);
  const [loadingBack, setLoadingBack] = useState(false);

  const reveal = async () => {
    if (!item) return;
    setRevealed(true);
    setLoadingBack(true);
    setBack(null);
    try {
      const c = item.content;
      if (item.item_model === 'Word' && c?._id) {
        const r = await api.getWordTranslations(c._id);
        if (r.success && r.data) setBack(pickSourceLang(r.data, sourceLanguageId));
      } else if (item.item_model === 'Sentence' && c?._id) {
        const r = await api.getSentenceTranslations(c._id);
        if (r.success && r.data) setBack(pickSourceLang(r.data as any[], sourceLanguageId));
      } else if (c?.translations?.length) {
        setBack(pickSourceLang(c.translations, sourceLanguageId));
      }
    } catch {
      /* shows "no translation" */
    } finally {
      setLoadingBack(false);
    }
  };

  return { revealed, back, loadingBack, reveal };
}
