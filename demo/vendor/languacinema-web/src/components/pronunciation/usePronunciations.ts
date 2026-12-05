'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { defaultForPreference, readGuestPreference, writeGuestPreference, type LocalAudioPreference } from '@/lib/pronunciation';
import { useAuth } from '@/contexts/AuthContext';
import type { PronunciationDto, PronunciationKind, PronunciationList } from '@/types';

export interface SavePreference {
  locale: string;
  /** A voice chosen in the panel; null when a recording (or just the accent) was chosen. */
  voice: string | null;
  voiceLabel?: string | null;
  rate: number;
}

/**
 * Every pronunciation of a word or sentence and which one plays by default for this viewer:
 * signed in, the server's default (it knows the saved preference); a guest, the preference kept
 * on this device, applied with the server's rules. A row chosen in the panel is the default for
 * the rest of the visit.
 */
export function usePronunciations(kind: PronunciationKind, id: string | undefined, language: string | undefined, initial: PronunciationDto | null | undefined) {
  const { isAuthenticated } = useAuth();
  const [list, setList] = useState<PronunciationList | null>(null);
  const [failed, setFailed] = useState(false);
  const [guestPref, setGuestPref] = useState<LocalAudioPreference | null>(null);
  const [chosen, setChosen] = useState<PronunciationDto | null>(null);
  const [chosenRate, setChosenRate] = useState<number | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    try {
      const r = await api.getPronunciations(kind, id);
      setList(r.success && r.data ? r.data : null);
      setFailed(!r.success);
    } catch {
      setList(null);
      setFailed(true);
    }
  }, [kind, id]);

  useEffect(() => {
    setList(null);
    setFailed(false);
    setChosen(null);
    setChosenRate(null);
    void load();
  }, [load, isAuthenticated]);

  useEffect(() => {
    setGuestPref(isAuthenticated ? null : readGuestPreference(language));
  }, [isAuthenticated, language]);

  const serverDefault = list ? (list.items.find((i) => i.id === list.default_id) ?? null) : null;
  const current = chosen ?? (list && !isAuthenticated ? defaultForPreference(list, guestPref) : null) ?? serverDefault ?? initial ?? null;
  const savedRate = isAuthenticated ? (list?.rate ?? 1) : (guestPref?.rate ?? 1);
  const rate = chosenRate ?? savedRate;
  const savedLocale = isAuthenticated ? (list?.preferred_locale ?? null) : (guestPref?.locale ?? null);

  /** Saves the accent (and voice, when one was chosen) and speed: on the account, or on this device for guests. */
  const save = useCallback(
    async (pref: SavePreference): Promise<boolean> => {
      if (!language) return false;
      if (!isAuthenticated) {
        const entry: LocalAudioPreference = { language, locale: pref.locale, voice_id: pref.voice, voice_label: pref.voiceLabel ?? null, rate: pref.rate };
        if (!writeGuestPreference(entry)) return false;
        setGuestPref(entry);
        setChosen(null);
        setChosenRate(null);
        return true;
      }
      try {
        const r = await api.setAudioPreference({ language, locale: pref.locale, voice_id: pref.voice, rate: pref.rate });
        if (!r.success) return false;
        setChosen(null);
        setChosenRate(null);
        await load();
        return true;
      } catch {
        return false;
      }
    },
    [isAuthenticated, language, load]
  );

  return {
    list,
    failed,
    current,
    rate,
    savedLocale,
    /** Use this row (and speed) for the rest of the visit. */
    choose: setChosen,
    chooseRate: setChosenRate,
    save,
  };
}

export type Pronunciations = ReturnType<typeof usePronunciations>;
