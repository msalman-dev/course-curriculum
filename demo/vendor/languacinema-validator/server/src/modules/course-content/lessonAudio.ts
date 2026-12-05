import crypto from 'crypto';
import { SLOT_NAMES } from './answerPattern';
import { ContentLanguage } from './contentLanguage';
import { GERMAN_CAST, GERMAN_NARRATOR_VOICE } from './courseCast';
import { LcAudio, NARRATOR } from './lcContent.types';

// Audio for authored lesson screens: one fixed TTS voice per course character (decision D15),
// cached as deterministic files so each line is synthesised once per voice and speed.

// Voices are per content language: a German line is always voiced by a de-DE voice.
export const COURSE_VOICES: Record<string, string> = {
  [NARRATOR]: 'en-GB-SoniaNeural',
  maya: 'en-GB-LibbyNeural',
  leo: 'en-GB-RyanNeural',
  alex: 'en-GB-ThomasNeural',
  mia: 'en-IE-EmilyNeural',
  // B1 cast
  nora: 'en-AU-NatashaNeural',
  eli: 'en-IE-ConnorNeural',
  sam: 'en-CA-LiamNeural',
  jordan: 'en-CA-ClaraNeural',
  tariq: 'en-US-AndrewNeural',
  priya: 'en-ZA-LeahNeural',
  jules: 'en-NZ-MitchellNeural',
  amina: 'en-US-AvaNeural',
};

// German voices come from the German cast registry (courseCast.ts): one de-DE voice per character
// plus the narrator. A speaker that isn't in it has no German voice, and the validator rejects it.
export const GERMAN_COURSE_VOICES: Record<string, string> = {
  [NARRATOR]: GERMAN_NARRATOR_VOICE,
  ...Object.fromEntries(GERMAN_CAST.map((c) => [c.id, c.voice])),
};

export const COURSE_VOICES_BY_LANGUAGE: Record<ContentLanguage, Record<string, string>> = {
  en: COURSE_VOICES,
  de: GERMAN_COURSE_VOICES,
};

export const SLOW_RATE = '-25%';

/** Whether a character has a voice of its own in this content language. */
export const hasVoice = (speaker: string, language: ContentLanguage): boolean => speaker in COURSE_VOICES_BY_LANGUAGE[language];

/**
 * The voice for a speaker. English characters without an assigned voice fall back to the English
 * narrator (unchanged behaviour). Other languages never fall back: an unmapped speaker is an error,
 * so a German character can't silently be voiced in English.
 */
export const voiceFor = (speaker: string, language: ContentLanguage = 'en'): string => {
  const voices = COURSE_VOICES_BY_LANGUAGE[language];
  const voice = voices[speaker] ?? (language === 'en' ? voices[NARRATOR] : undefined);
  if (!voice) throw new Error(`No ${language.toUpperCase()} voice for speaker "${speaker}"`);
  return voice;
};

export function courseAudioFilename(audio: LcAudio, slow: boolean, language: ContentLanguage = 'en'): string {
  const key = `${voiceFor(audio.speaker, language)}|${slow ? SLOW_RATE : ''}|${audio.text}`;
  return `course_${crypto.createHash('sha1').update(key).digest('hex').slice(0, 24)}.mp3`;
}

/** Every `audio` object in a screen payload, at any depth (lines, options, turns, checks). */
export function collectScreenAudio(payload: unknown): LcAudio[] {
  const found: LcAudio[] = [];
  const visit = (value: unknown): void => {
    if (Array.isArray(value)) return value.forEach(visit);
    if (typeof value !== 'object' || value === null) return;
    for (const [key, child] of Object.entries(value)) {
      if (key === 'audio' && typeof child === 'object' && child !== null) {
        const { text, speaker } = child as Record<string, unknown>;
        if (typeof text === 'string' && typeof speaker === 'string') found.push({ text, speaker });
      }
      visit(child);
    }
  };
  visit(payload);
  return found;
}

// What each {learner_…} placeholder may be filled with. Kept per slot and deliberately narrow: a
// value can never contain sentence punctuation, so this endpoint can't be used to voice free text.
const LEARNER_VALUES: Record<string, string> = {
  name: "\\p{L}[\\p{L}' -]{0,39}",
  place: "\\p{L}[\\p{L}' -]{0,39}",
  language: "\\p{L}[\\p{L}' -]{0,39}",
  age: "\\d{1,3}|\\p{L}[\\p{L} -]{0,19}",
  phone: "\\+?\\d[\\d -]{4,19}",
  email: "[\\p{L}\\d][\\p{L}\\d._%+-]{0,38}@[\\p{L}\\d][\\p{L}\\d.-]{0,38}",
};
// A placeholder with the comma/space before it, which the player drops while the value isn't known.
const LEARNER_PLACEHOLDER = new RegExp(`(,?\\s*)\\{learner_(${SLOT_NAMES.join('|')})\\}`, 'g');
const HAS_LEARNER_PLACEHOLDER = new RegExp(`\\{learner_(?:${SLOT_NAMES.join('|')})\\}`);
const escapeRegExp = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Scripted character lines that contain any {learner_…} placeholder (they have no fixed audio). */
export function collectLearnerTemplates(payload: unknown): LcAudio[] {
  const found: LcAudio[] = [];
  const visit = (value: unknown): void => {
    if (Array.isArray(value)) return value.forEach(visit);
    if (typeof value !== 'object' || value === null) return;
    const { text, speaker } = value as Record<string, unknown>;
    if (typeof text === 'string' && typeof speaker === 'string' && HAS_LEARNER_PLACEHOLDER.test(text)) found.push({ text, speaker });
    Object.values(value).forEach(visit);
  };
  visit(payload);
  return found;
}

/**
 * The authored line a client asks to hear: an exact audio line, or a line with {learner_…}
 * placeholders filled in with plausible values (or left out, as the player does before it knows
 * them). Anything else returns null, so the audio endpoint can't be used to synthesise arbitrary text.
 */
export function findAuthoredLine(payload: unknown, text: string, speaker: string, language: ContentLanguage = 'en'): LcAudio | null {
  const exact = collectScreenAudio(payload).find((a) => a.text === text && a.speaker === speaker);
  if (exact) return exact;
  for (const template of collectLearnerTemplates(payload)) {
    if (template.speaker !== speaker) continue;
    let source = '';
    let last = 0;
    for (const match of template.text.matchAll(LEARNER_PLACEHOLDER)) {
      const start = match.index ?? 0;
      const value = LEARNER_VALUES[match[2] as string] as string;
      source += `${escapeRegExp(template.text.slice(last, start))}(?:${escapeRegExp(match[1] ?? '')}(?:${value}))?`;
      last = start + match[0].length;
    }
    source += escapeRegExp(template.text.slice(last));
    if (!new RegExp(`^${source}$`, 'u').test(text)) continue;
    return { text: template.text.includes('{learner_phone}') ? spellPhoneNumbers(text, language) : text, speaker };
  }
  return null;
}

const DIGIT_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const DIGIT_WORDS_BY_LANGUAGE: Record<ContentLanguage, { digits: string[]; plus: string }> = {
  en: { digits: DIGIT_WORDS, plus: 'plus' },
  de: { digits: ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'], plus: 'plus' },
};

/**
 * A phone number said back to the learner is voiced digit by digit, as authored phone audio is
 * written: "082 316 750" → "zero eight two, three one six, seven five zero". Left as digits, a
 * voice reads groups as amounts ("three hundred and sixteen").
 */
export function spellPhoneNumbers(line: string, language: ContentLanguage = 'en'): string {
  const { digits, plus } = DIGIT_WORDS_BY_LANGUAGE[language];
  return line.replace(/\+?\d[\d -]{4,}\d/g, (phone) =>
    phone
      .split(/[ -]+/)
      .map((group) => group.replace(/^\+/, `${plus} `).replace(/\d/g, (d) => ` ${digits[Number(d)]}`).replace(/\s+/g, ' ').trim())
      .join(', '),
  );
}
