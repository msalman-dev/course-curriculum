import { api } from '@/lib/api';
import { mediaUrl } from '@/lib/config';
import type { AudioPreference, PronunciationDto, PronunciationKind, PronunciationList } from '@/types';

/**
 * Dictionary pronunciations (MEDIA_ARCHITECTURE.md §3, §4.1). Words and sentences carry their
 * default `audio`; a TTS voice that hasn't been generated yet has `url: null`, and playing it asks
 * the server (`/play`), which generates and caches it. Nothing is generated before a learner plays.
 *
 * Lesson and character audio never goes through here: preferences are for the dictionary only.
 */

/** The speeds a learner can choose. */
export const PLAYBACK_RATES = [0.75, 1] as const;
export const SLOW_RATE = 0.75;

/** A playable URL for one pronunciation of a word or sentence (the viewer's default when `item` is null). */
export async function pronunciationUrl(kind: PronunciationKind, id: string, item?: PronunciationDto | null): Promise<string | null> {
  if (item?.url) return mediaUrl(item.url);
  const r = await api.playPronunciation(kind, id, item?.source === 'tts' ? item.voice : null);
  return r.success && r.data?.url ? mediaUrl(r.data.url) : null;
}

/** A `load` function for `useLearningAudio().play` / `PlayerButton`. */
export const pronunciationLoader = (kind: PronunciationKind, id: string, item?: PronunciationDto | null) => () => pronunciationUrl(kind, id, item);

/** Speech for free text (a translation, a conjugated form) in a language given by its code. */
export async function speechUrl(text: string, languageCode: string | null | undefined): Promise<string | null> {
  if (!text.trim() || !languageCode) return null;
  const r = await api.speak(text, languageCode);
  const url = r.success ? r.data?.url || r.data?.audioUrl : null;
  return url ? mediaUrl(url) : null;
}

// ---- Guest preferences (local storage) -------------------------------------------------------------

/** A guest's preference also remembers the voice's name, for a voice outside the curated list. */
export type LocalAudioPreference = AudioPreference & { voice_label?: string | null };

const STORAGE_KEY = 'lc.audioPreferences';

function readAll(): LocalAudioPreference[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((p) => p && typeof p.language === 'string') : [];
  } catch {
    return [];
  }
}

export function readGuestPreference(language: string | null | undefined): LocalAudioPreference | null {
  if (!language || typeof window === 'undefined') return null;
  return readAll().find((p) => p.language === language.toLowerCase()) ?? null;
}

export function writeGuestPreference(pref: LocalAudioPreference): boolean {
  try {
    const rest = readAll().filter((p) => p.language !== pref.language);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...rest, pref]));
    return true;
  } catch {
    return false;
  }
}

// ---- Choosing the default ---------------------------------------------------------------------------

/**
 * The default for an accent preference, by the server's rules (§3): the accent's primary recording,
 * else its first recording, else the preferred voice if it speaks that accent, else the accent's
 * first curated voice. Null when the preference doesn't apply to this list.
 */
export function defaultForPreference(list: PronunciationList, pref: LocalAudioPreference | null): PronunciationDto | null {
  if (!pref?.locale) return null;
  const inAccent = list.items.filter((i) => i.locale === pref.locale);
  const recordings = inAccent.filter((i) => i.source === 'recording');
  const recording = recordings.find((i) => i.is_primary) ?? recordings[0];
  if (recording) return recording;
  if (pref.voice_id && pref.voice_id.startsWith(`${pref.locale}-`)) {
    return (
      inAccent.find((i) => i.voice === pref.voice_id) ?? {
        id: `tts:${pref.voice_id}`,
        source: 'tts',
        kind: 'audio',
        locale: pref.locale,
        label: pref.voice_label || pref.voice_id,
        voice: pref.voice_id,
        url: null,
        mimeType: 'audio/mpeg',
        is_primary: false,
      }
    );
  }
  return inAccent.find((i) => i.source === 'tts') ?? null;
}

// ---- Names ------------------------------------------------------------------------------------------

/** An accent's name in the interface language ("en-GB" in English → "British English"). */
export function accentName(interfaceLocale: string, locale: string | null | undefined): string {
  if (!locale) return '';
  try {
    return new Intl.DisplayNames([interfaceLocale], { type: 'language' }).of(locale) || locale;
  } catch {
    return locale;
  }
}

/** Accents in the order the server lists them (`locales`), then any others. */
export function groupByLocale<T extends { locale: string }>(items: T[], order: string[] = []): Array<{ locale: string; items: T[] }> {
  const groups = new Map<string, T[]>();
  for (const item of items) groups.set(item.locale, [...(groups.get(item.locale) ?? []), item]);
  const rank = (l: string) => {
    const i = order.indexOf(l);
    return i < 0 ? order.length : i;
  };
  return [...groups.entries()]
    .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
    .map(([locale, list]) => ({ locale, items: list }));
}
