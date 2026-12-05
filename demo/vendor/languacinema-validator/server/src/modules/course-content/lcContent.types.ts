import type { ContentLanguage } from './contentLanguage';

// Types for authored course content files (lc-lesson / lc-chapter schemas).
// The contract is documented in
// resources/course-curriculum/levels/a1/02-pilots/ch01-meeting-someone-new/reviews/a1_ch1_engineering_review_v1.md

export const LC_LESSON_SCHEMA_VERSION = 'lc-lesson/0.2';
export const LC_CHAPTER_SCHEMA_VERSION = 'lc-chapter/0.2';

export const LC_SCREEN_TYPES = [
  'lesson_opening',
  'situation',
  'language_card',
  'phrase_set',
  'comparison',
  'dialogue',
  'notice',
  'pronunciation',
  'choice',
  'reorder',
  'speaking',
  'text_input',
  'guided_exchange',
  'recap',
  'ai_setup',
  'ai_conversation',
  'checkpoint_intro',
] as const;
export type LcScreenType = (typeof LC_SCREEN_TYPES)[number];

/** Screens whose learner answer is matched against `accepted` / `near_misses` patterns. */
export const LC_ANSWER_SCREEN_TYPES = ['speaking', 'pronunciation', 'text_input'] as const;

/** What a pronunciation screen draws attention to. Descriptive only: the player renders `marked_text`. */
export const PRONUNCIATION_FOCUS_KINDS = [
  // stress and rhythm
  'stress', 'word_stress', 'sentence_stress', 'weak_forms', 'chunking',
  // intonation
  'intonation', 'rising_intonation', 'polite_request_intonation',
  // sounds, endings and joins
  'contraction', 'linking', 'connected_speech', 'plural_s', 'ed_endings',
  // contrasts and symbols
  'contrast', 'number_contrast', 'phone_number_grouping', 'email_symbols',
] as const;
export type PronunciationFocusKind = (typeof PRONUNCIATION_FOCUS_KINDS)[number];

/**
 * Focus kinds for German content (DE-prefixed ids): the kinds both languages share plus German
 * sounds. English-only kinds (weak forms, contractions, linking, plural -s, -ed endings) are not
 * German phenomena and are rejected for German content; German kinds are rejected for English.
 */
export const GERMAN_PRONUNCIATION_FOCUS_KINDS = [
  // shared with English
  'stress', 'word_stress', 'sentence_stress', 'chunking', 'intonation', 'rising_intonation',
  'polite_request_intonation', 'contrast', 'number_contrast', 'phone_number_grouping', 'email_symbols',
  // German
  'vowel_length', 'umlaut', 'ich_ach_laut', 'r_sound', 'final_devoicing', 'glottal_stop', 'z_ts', 'w_v',
  'st_sp', 'diphthong', 'separable_stress', 'letter_names',
] as const;

/** Every focus kind any language allows (the structural check); the per-language check narrows it. */
export const ALL_PRONUNCIATION_FOCUS_KINDS = [...new Set<string>([...PRONUNCIATION_FOCUS_KINDS, ...GERMAN_PRONUNCIATION_FOCUS_KINDS])];

export const PRONUNCIATION_FOCUS_KINDS_BY_LANGUAGE: Record<ContentLanguage, readonly string[]> = {
  en: PRONUNCIATION_FOCUS_KINDS,
  de: GERMAN_PRONUNCIATION_FOCUS_KINDS,
};

/** The register a German conversation is held in; every German scenario declares one. */
export const REGISTERS = ['du', 'Sie'] as const;
export type Register = (typeof REGISTERS)[number];

export const SUPPORT_LEVELS = ['S0', 'S1', 'S2', 'S3', 'S4', 'S5'] as const;
export type SupportLevel = (typeof SUPPORT_LEVELS)[number];

export const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type CefrLevel = (typeof CEFR_LEVELS)[number];

export const NARRATOR = 'narrator';

export interface LcAudio {
  text: string;
  speaker: string;
}

export interface LcImage {
  id: string;
  aspect: '3:2' | '1:1';
  brief: string;
  characters: string[];
}

export interface LcScreen {
  id: string;
  type: LcScreenType;
  activity_type: string | null;
  support_level: SupportLevel | null;
  scored: boolean;
  critical: boolean;
  cta: string;
  authoring_note?: string;
  // Type-specific fields; their shapes are enforced by lcContent.validate.ts.
  [field: string]: unknown;
}

export interface LcScenario {
  id: string;
  mode: 'practice' | 'checkpoint';
  /** du or Sie; required for German content. */
  register?: Register;
  characters: { id: string; role: string }[];
  [field: string]: unknown;
}

export interface LcLesson {
  schema_version: string;
  id: string;
  chapter_id: string;
  position: number;
  kind: 'lesson' | 'checkpoint';
  title: string;
  learner_promise: string;
  micro_objective: string;
  estimated_minutes: number;
  support_range: [SupportLevel, SupportLevel];
  target_language: { core: string[]; exposure: string[] };
  recycled_language: string[];
  completion: { title: string; ability: string; recap: string[]; next_preview: string | null; cta: string };
  screens: LcScreen[];
  ai_scenarios?: LcScenario[];
  scoring?: {
    components: { id: string; screens?: string[]; scenario_id?: string; weight: number }[];
    pass: { can_do_min: number; other_items_min_percent: number; critical_screens: string[] };
  };
  results?: Record<string, unknown>;
}

export interface LcCharacter {
  id: string;
  name: string;
  visual_brief: string;
  voice_brief: string;
  reference_image: string | null;
}

export interface LcChapter {
  schema_version: string;
  id: string;
  level: CefrLevel;
  position: number;
  title: string;
  can_do: string;
  learner_goal: string;
  lessons: string[];
  characters: LcCharacter[];
  completion: {
    title: string;
    ability: string;
    checklist: string[];
    next_preview: string | null;
    cta: string;
    secondary_cta: string | null;
  };
}
