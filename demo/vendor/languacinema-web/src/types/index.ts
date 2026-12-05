// User & Auth Types
// Matches the server's UserRole enum.
export type UserRole = 'Visitor' | 'Student' | 'Admin';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  source_language_id: string;
  target_language_id: string;
  target_language?: Language;
  source_language?: Language;
  level_id: string;
  level?: Level;
  confirmed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  source_language_id: string;
  target_language_id: string;
  level_id: string;
}

// Language Types - Updated to match backend ILanguage structure
export interface Language {
  _id: string;
  abbreviation: string;
  name: string;
  learn_status?: import('../lib/languageAvailability').LearnStatus;
  speak_enabled?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Level Types - Updated to match backend ILevel structure
export interface Level {
  _id: string;
  name: string;
  abbreviation: string; // A1, A2, B1, B2, C1, C2
  position: number;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Per-language learning state for a user (level per target language)
export interface UserLanguageProfile {
  _id: string;
  user_id: string;
  target_language_id: string | Language;
  level_id: string | Level;
  daily_goal_minutes?: number;
  createdAt?: string;
  updatedAt?: string;
}

// Word Types
export interface WordType {
  _id: string;
  name: string;
  code: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * One way to hear a word or sentence (MEDIA_ARCHITECTURE.md §4.1): a published recording or a
 * curated TTS voice. `url` is null for a voice not generated yet: `POST /pronunciations/:kind/:id/play`
 * with `voice` generates it. URLs may be absolute (R2/CDN) or server-relative: pass them through `mediaUrl()`.
 */
export interface PronunciationDto {
  /** The attachment id, or `tts:<voice>` for a generated voice. */
  id: string;
  source: 'recording' | 'tts';
  kind: 'audio' | 'video';
  /** BCP-47 accent, e.g. "en-GB". */
  locale: string;
  /** The speaker's chosen name for a recording, the voice name ("Sonia") for TTS. */
  label: string;
  voice: string | null;
  url: string | null;
  mimeType: string;
  is_primary: boolean;
}

/** An image or video shown with a word or sentence, in order. */
export interface DisplayMedia {
  id: string;
  role: 'image' | 'video';
  kind: string;
  url: string;
  mimeType: string;
  width: number | null;
  height: number | null;
}

/** `GET /pronunciations/:kind/:id`: recordings and curated voices (accent order, recordings first) and the viewer's default. */
export interface PronunciationList {
  default_id: string | null;
  preferred_locale: string | null;
  rate: number;
  locales: string[];
  items: PronunciationDto[];
}

export type PronunciationKind = 'word' | 'sentence';

/** A TTS voice (`GET /tts/voices`). */
export interface TtsVoice {
  id: string;
  engine: 'edge-tts' | 'gtts';
  locale: string;
  name: string;
  gender: 'female' | 'male' | 'unknown';
  curated: boolean;
}

/** One language's playback preference (signed in: server; guests: local storage). */
export interface AudioPreference {
  language: string;
  locale: string | null;
  voice_id: string | null;
  rate: number;
}

/** A learner's recording of a word or sentence (`/contributions/pronunciations/mine`). */
export interface PronunciationContribution {
  _id: string;
  status: 'awaiting_target' | 'pending' | 'approving' | 'approved' | 'rejected' | 'withdrawing' | 'withdrawn' | 'removing' | 'removed';
  target: { model: 'Word' | 'Sentence'; id: string } | null;
  spoken_text?: string;
  locale: string;
  review?: { decision?: string | null; reason_code?: string | null; note?: string | null } | null;
  recording: { url: string; expires_at: string | null; mimeType: string } | null;
  createdAt: string;
}

/** A sentence a learner proposed (`/sentence-submissions`). */
export interface SentenceSubmission {
  _id: string;
  target_text: string;
  source_text?: string | null;
  approved_text?: string | null;
  status: 'pending' | 'approving' | 'approved' | 'rejected' | 'withdrawn';
  review?: { decision?: 'approved' | 'rejected' | null; reason_code?: string | null; note?: string | null; at?: string | null } | null;
  sentence_id?: string | null;
  resolution?: 'created' | 'reused' | null;
  recording?: {
    id: string;
    status: string;
    locale: string | null;
    review?: { decision?: string | null; reason_code?: string | null; note?: string | null } | null;
    url: string | null;
    mimeType: string | null;
  } | null;
  createdAt: string;
}

// Grammatical tense (per language) used for verb conjugations
export interface Tense {
  _id: string;
  name: string;
  position: number;
}

// Conjugated forms of a verb for one tense, keyed by grammatical person
export interface ConjugationForms {
  first_singular?: string | null;
  second_singular?: string | null;
  third_singular?: string | null;
  first_plural?: string | null;
  second_plural?: string | null;
  third_plural?: string | null;
}

export interface WordConjugation {
  tense_id: string | Tense; // Populated Tense object on word detail responses
  forms: ConjugationForms;
}

export interface Word {
  _id: string;
  target_text: string;
  target_language_id: string;
  level_id?: string;
  word_type_id: string;
  gender?: string | null;
  plural?: string | null;
  /** The viewer's default pronunciation (null: nothing can be played). */
  audio?: PronunciationDto | null;
  /** Detail only: images and videos, in order. */
  images?: DisplayMedia[];
  insights?: (string | Insight)[]; // Attached insights
  sentences?: (string | Sentence)[]; // Assigned sentences
  cues?: (string | Cue)[]; // Assigned cues
  conjugations?: WordConjugation[]; // Verb conjugations, one entry per tense
  /** The translation chosen for this learner (gloss, else an equivalent word, else the English fallback). */
  translation?: ChosenTranslation | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * The server's choice of a word's translation for a learner (translationChoice.ts). `source` and the ids
 * say what it came from, so a report names it; screens don't show where it came from.
 */
export interface ChosenTranslation {
  text: string;
  /** What to show: the gloss, or the equivalent word with its article ("der Apfel"). */
  display: string;
  target_language_id: string;
  source?: 'gloss' | 'equivalent';
  /** True when it's the English fallback, not the learner's own language. */
  fallback: boolean;
  gloss_id?: string | null;
  via_word_id?: string | null;
  link_id?: string | null;
}

/** What a learner reports (ARCHITECTURE.md §9.1): an entry (gloss, subtitle or annotation translation) or a link. */
export type FlagTarget =
  | { kind: 'word_gloss' | 'cue_translation' | 'annotation_translation'; id: string; entry_id: string }
  | { kind: 'word_link' | 'sentence_link'; id: string; entry_id?: string | null };

// Sentence Types
export interface Sentence {
  _id: string;
  target_text: string;
  language_id?: string;
  target_language_id?: string;
  level_id: string;
  translation?: string | { _id: string; text: string; target_language_id: any };
  /** Signed in, but there's no translation in the learner's native language. */
  translationMissing?: boolean;
  /** Translations in every language: always for guests on the detail page, else only when `translationMissing`. */
  translations?: { languageId: string; text: string }[];
  /** Detail page, signed in: id of the native-language translation (the sentence link), to report it. */
  translationId?: string | null;
  /** Lists, signed in: the sentence already has a card in one of the learner's decks. */
  in_review?: boolean;
  /** The viewer's default pronunciation (null: nothing can be played). */
  audio?: PronunciationDto | null;
  /** Images and videos, in order. */
  media?: DisplayMedia[];
  notes?: string;
  is_active?: boolean;
  words?: string[];
  insights?: (string | Insight)[]; // Attached insights
  // ── New localized sentence-details response (vertical layout) ──
  text?: string;
  languageId?: string;
  level?: string | null;
  deck?: { id: string; name: string } | null;
  pronunciation?: string | null;
  explanationRichText?: string | null; // localized HTML, from the Translation row
  explanationFallback?: boolean;
  availableExplanations?: { languageId: string; html: string }[]; // all explanations, per language
  vocabulary?: SentenceVocabularyItem[];
  examples?: SentenceExample[];
  progress?: SentenceProgress | null;
  createdAt: string;
  updatedAt: string;
}

// A word shown in the sentence Vocabulary section (from the existing Words model)
export interface SentenceVocabularyItem {
  id: string;
  text: string;
  translation?: string | null;
  translationFallback?: boolean;
  /** The word's default pronunciation (null: nothing can be played). */
  audio?: PronunciationDto | null;
}

// A movie / video example attached to a sentence
export interface SentenceExample {
  id: string;
  sourceType: string;
  sourceTitle: string;
  timestamp?: string | null;
  subtitleLine: string;
  thumbnailUrl?: string | null;
  videoUrl?: string | null;
  duration?: string | null;
}

// Per-sentence study progress (SRS)
export interface SentenceProgress {
  masteredPercent: number;
  mastered: number;
  inProgress: number;
  toReview: number;
  notStarted: number;
}

// Story lesson item (tree-node teaching content) returned to the learner
export interface StoryLessonItemProgress {
  review_count: number;
  is_learned: boolean;
  review_after?: string | null;
  last_reviewed_at?: string | null;
}

export interface StoryLessonItem {
  _id: string;
  tree_node_id: string;
  position: number;
  item_model: 'Word' | 'Sentence' | 'Cue' | 'Exercise' | 'Insight' | 'LessonScreen';
  card_type_slug?: string | null;
  content?: any; // resolved Word/Sentence/Cue/Exercise/Insight doc, or LessonScreenDoc (types/course.ts)
  progress?: StoryLessonItemProgress | null;
}

// Deck Types
export interface Deck {
  _id: string;
  name: string;
  description?: string;
  color?: string | null;
  target_language_id: string;
  level_id?: string;
  is_active?: boolean;
  is_public?: boolean;
  created_by?: string;
  archived?: boolean;
  default_review_deck?: boolean;
  user_id?: string | null;
  shared?: boolean;
  shared_by_name?: string;
  tags?: string[];
  card_count?: number;
  createdAt?: string;
  updatedAt?: string;
}

// Card Types
export interface Card {
  _id: string;
  deck_id: string;
  card_type_id: string;
  front_content: string;
  back_content: string;
  hint?: string;
  audio_url?: string;
  image_url?: string;
  difficulty?: number;
  position: number;
  is_active: boolean;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface DeckCardType {
  _id: string;
  name: string;
  slug: string;
  code: string;
  description?: string;
  front_template?: string;
  back_template?: string;
  is_active: boolean;
  learning_card?: boolean;
  allow_reviews?: boolean;
  createdAt: string;
  updatedAt: string;
}

// Media Types
export interface Media {
  _id: string;
  type: 'audio' | 'video' | 'image';
  url: string;
  filename: string;
  mimetype: string;
  size: number;
  duration?: number;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

// Movie/Video Types
export interface Movie {
  _id: string;
  title: string;
  year: number;
  genre: string;
  target_language_id: string;
  thumbnail_url: string;
  media_id: string;
  createdAt: string;
  updatedAt: string;
}

// YouTube Video Types
export interface YouTubeVideo {
  _id: string;
  title: string;
  youtube_url: string;
  youtube_id: string;
  thumbnail_url: string;
  duration: string; // e.g., "00:22"
  description?: string;
  channel_name?: string;
  target_language_id: string;
  level_id?: string;
  category?: string;
  tags?: string[];
  words_count?: number;
  sentences_count?: number;
  is_active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface YouTubeVideoWord {
  _id: string;
  youtube_video_id: string;
  word_id: string;
  word?: Word; // Populated
  timestamp?: number; // When word appears in video
  position: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface YouTubeVideoSentence {
  _id: string;
  youtube_video_id: string;
  sentence_id: string;
  sentence?: Sentence; // Populated
  start_time: number;
  end_time: number;
  position: number;
  createdAt?: string;
  updatedAt?: string;
}

// Insight Type
// Note: Media (images, videos, audio) is embedded as HTML in the content field
// A typed content block of an insight. `kind` drives the icon + colored panel.
export interface InsightSectionData {
  kind?: 'text' | 'structure' | 'example' | 'tip' | string;
  heading?: string;
  body?: string; // Rich text HTML
}

// Localized override of `sections` for a learner's source language.
export interface InsightTranslation {
  source_language_id?: string | { _id: string };
  sections?: InsightSectionData[];
}

export interface Insight {
  _id: string;
  title: string;
  type?: 'note' | 'grammar' | 'pattern' | 'idiom' | 'cultural' | 'tip';
  content: string; // Legacy rich text HTML with embedded media — fallback when `sections` is empty
  sections?: InsightSectionData[];
  translations?: InsightTranslation[];
  createdAt?: string;
  updatedAt?: string;
}

// CueAnnotation Type
// Language-specific annotations for cues (idioms, grammar, cultural notes, etc.)
export interface CueAnnotation {
  _id: string;
  cue_id: string;
  target_language_id: string | Language; // Language this annotation is written in (like Word/Sentence)
  title: string;
  content: string; // Rich text HTML content
  annotation_type: 'grammar' | 'idiom' | 'cultural' | 'pronunciation' | 'vocabulary' | 'general';
  tags?: string[];
  examples?: string[];
  translations?: Translation[]; // Translations of this annotation
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface WordAssociation {
  word_id: string | Word;
  start_index: number;
  end_index: number;
}

// Per-word audio timing for karaoke-style highlighting (offsets into cue.text,
// times in absolute seconds on the same timeline as cue.start/end)
export interface WordTiming {
  start_index: number;
  end_index: number;
  start: number;
  end: number;
}

export interface Cue {
  _id: string;
  target_model: 'Movie' | 'YouTubeVideo' | 'NovelChapter';
  target_id: string;
  start: number;
  end: number;
  text: string;
  paragraph?: number; // paragraph grouping for prose targets (novel chapters)
  word_timings?: WordTiming[]; // per-word audio timing for karaoke highlighting
  translations?: Translation[];
  insights?: (string | Insight)[];
  annotations?: (string | CueAnnotation)[]; // Added annotations
  word_associations?: WordAssociation[]; // Added word associations
  // Playable source for the cue's own start→end range, attached by the server's
  // content resolver. Absent for novel chapters, whose audio lives on the chapter.
  clip?: {
    type: 'youtube' | 'movie';
    youtubeId?: string;
    youtubeUrl?: string;
    videoUrl?: string | null;
    thumbnailUrl?: string | null;
    start: number;
    end: number;
  };
  createdAt: string;
  updatedAt: string;
}

// Novels
export interface Novel {
  _id: string;
  title: string;
  author?: string | null;
  description?: string | null;
  category?: string | null;
  cover_media_id?: { _id: string; url: string; mimeType: string } | string | null;
  target_language_id: string;
  level_id?: string | Level | null;
  published: boolean;
  position: number;
  chapter_count?: number;
  published_chapter_count?: number;
  createdAt: string;
  updatedAt: string;
}

export interface NovelChapter {
  _id: string;
  novel_id: string | { _id: string; title: string; target_language_id: string };
  title: string;
  position: number;
  published: boolean;
  audio_media_id?: { _id: string; url: string; mimeType: string } | string | null;
  cue_count?: number;
  createdAt: string;
  updatedAt: string;
}

export interface NovelReadingProgress {
  _id: string;
  user_id: string;
  novel_id: string;
  chapter_id: string | { _id: string; title: string; position: number };
  cue_id?: string | null;
  updatedAt?: string;
}

// Part Types (server-defined study segments)
export type PartItemModel = 'Cue' | 'Word' | 'Sentence' | 'CueAnnotation' | 'Insight' | 'Exercise';

// Anything cues can hang off can be split into parts.
export type PartTargetModel = 'Movie' | 'YouTubeVideo' | 'NovelChapter';

export interface PartSummary {
  _id: string;
  target_model: PartTargetModel;
  target_id: string;
  title: string;
  description?: string;
  position: number;
  is_active: boolean;
  item_count: number;
  cue_count: number;
  /** Authored study cards on this part. */
  card_count?: number;
  start_time: number | null;
  end_time: number | null;
}

export interface PartItem {
  _id: string;
  part_id: string;
  position: number;
  item_model: PartItemModel;
  card_type_slug: string | null;
  content: any; // resolved content doc (Cue/Word/Sentence/CueAnnotation/Insight/Exercise)
}

export interface PartStage {
  key: string;
  title: string;
  subtitle?: string;
  /** Label of the button that moves on from this step (e.g. "Continue the same story: Woody arrives"). */
  next_label?: string;
}

export interface PartDetail {
  _id: string;
  target_model: PartTargetModel;
  target_id: string;
  title: string;
  description?: string;
  /** Rich-text (HTML) explanation of the part as a whole, shown on the read-along page. */
  explanation?: string;
  position: number;
  is_active: boolean;
  /** The part's content — its cues. Study cards are fetched separately. */
  items: PartItem[];
  /** Staged lessons: the ordered steps the player shows. Absent for ordinary parts. */
  stages?: PartStage[] | null;
  lesson_meta?: Record<string, unknown> | null;
  /** How many authored study cards this part has (0 ⇒ study falls back to the cues). */
  card_count?: number;
  target_language_id?: string | null;
}

// A part's authored study cards. Same shape as a StoryLessonItem, keyed by part.
export type PartCardModel = 'Word' | 'Sentence' | 'Cue' | 'Exercise' | 'Insight' | 'CueAnnotation';

export type PartCardAttemptMode = 'independent' | 'supported' | 'viewed' | 'skipped';

export interface PartCardAttempt {
  at: string;
  mode: PartCardAttemptMode;
  correct: boolean | null;
  communicative?: boolean | null;
  target_used?: boolean | null;
  targets?: { [itemKey: string]: boolean } | null;
  response?: string | null;
  scheduled: boolean;
}

export interface PartCardProgress {
  review_count: number;
  is_learned: boolean;
  review_after?: string | null;
  last_reviewed_at?: string | null;
  correct_count?: number;
  wrong_count?: number;
  last_correct?: boolean | null;
  last_mode?: PartCardAttemptMode | null;
  last_attempt?: PartCardAttempt | null;
}

/** Body of POST /part-cards/:id/review. */
export interface PartCardReviewBody {
  difficulty: 'hard' | 'good';
  correct?: boolean | null;
  mode?: PartCardAttemptMode;
  communicative?: boolean | null;
  target_used?: boolean | null;
  targets?: { [itemKey: string]: boolean } | null;
  response?: string | null;
}

export type PartCardRole = 'required' | 'optional' | 'retry' | 'note' | 'media' | 'review';
export type PartCardEvidence = 'production' | 'recognition' | 'comprehension' | 'supporting' | 'none';

/** A source line a card points at (resolved from a segment number at import). */
export interface PartCardAnchor {
  cue_id: string;
  start: number;
  end: number;
}

/** A later-review prompt in a new context, used instead of the lesson prompt when the card is due. */
export interface PartCardReviewVariant {
  situation?: string;
  prompt: string;
  answer: string;
  accepted_answers?: string[];
}

/** Presentation data of a staged-lesson card. Every field is optional. */
export interface PartCardMeta {
  label?: string;
  prompt?: string; // media: question to hold while watching
  situation?: string;
  hint?: string;
  target_pattern?: string; // regex (case-insensitive) — reports pattern use, never grades meaning
  /** Several taught items in one answer, each with its own pattern; evidence is kept per item. */
  targets?: Array<{ item_key: string; pattern: string; label: string; optional?: boolean }>;
  /** Conversation: what the partner says after the learner's turn (and its TTS). */
  followup_line?: string;
  followup_audio?: string | null;
  /** A teaching screen covering several study items (an exchange), with their display labels. */
  introduces?: Array<{ item_key: string; label: string }>;
  /** Teacher mode: a compact cue for this activity (prompt, expected function, useful correction). */
  teacher_cue?: string;
  panel?: string;
  panel_title?: string;
  speaker?: string;
  line?: string;
  after_success_of?: string;
  focus?: boolean;
  tab?: string;
  role_switch?: string;
  optional?: boolean;
  anchor?: PartCardAnchor | null;
  /** A teaching screen over several subtitle lines: each line, playable on its own. */
  anchor_lines?: Array<PartCardAnchor & { segment: number }> | null;
  /** A teaching screen's own lines, with their current (live) timing, text and meanings. */
  lines?: Array<{ _id: string; text: string; start: number; end: number; segment?: number | null; translations?: Array<{ target_language_id: string; text: string }> }>;
  focus_line?: PartCardAnchor | null;
  line_audio?: string | null; // TTS of a character's conversation line (never film audio)
  /** Per source line (cue id): inferred sung/spoken mode and source flags such as a suspected transcription issue. */
  line_labels?: { [cueId: string]: { mode?: 'sung' | 'spoken'; note?: string } } | null;
  review_variants?: PartCardReviewVariant[];
  [k: string]: unknown;
}

export interface PartCardSummary {
  part_id: string;
  staged: boolean;
  required: number;
  required_done: number;
  started: boolean;
  due: number;
  last_activity: string | null;
}

export interface PartCard {
  _id: string;
  part_id: string;
  position: number;
  item_model: PartCardModel;
  item_id: string;
  card_type_slug?: string | null;
  content?: any; // resolved Word/Sentence/Cue/Exercise/Insight/CueAnnotation doc
  progress?: PartCardProgress | null;
  is_active?: boolean;
  clip_start?: number | null;
  clip_end?: number | null;
  // Staged lessons only (Watch → Understand → Practise → Use → Review).
  key?: string | null;
  stage?: string | null; // a key of the part's `stages`
  role?: PartCardRole | null;
  retry_for?: string | null;
  item_key?: string | null;
  evidence?: PartCardEvidence | null;
  meta?: PartCardMeta | null;
}

/** A due production card from any part of the same movie/video. */
export interface DuePartCard extends PartCard {
  part_title: string;
  part_position: number;
}

// ---------------------------------------------------------------------------
// Study progress (per-cue learning states, aggregated per part)
// ---------------------------------------------------------------------------
export type CueLearningState =
  | 'not_started'
  | 'learning'
  | 'reviewing'
  | 'mastered'
  | 'skipped';

export type PartProgressStatus = 'not_started' | 'in_progress' | 'completed';

export interface CueStateCounts {
  not_started: number;
  learning: number;
  reviewing: number;
  mastered: number;
  skipped: number;
}

export interface PartProgressAggregate {
  total_cues: number;
  counts: CueStateCounts;
  mastered_cues: number;
  completed_cues: number;
  weighted_score: number; // 0..1
  progress: number; // 0..100
  status: PartProgressStatus;
  is_completed: boolean;
}

export interface PartProgressDetail extends PartProgressAggregate {
  part_id: string;
  target_model: PartTargetModel | null;
  target_id: string | null;
  cue_states: Array<{ cue_id: string; state: CueLearningState }>;
}

export interface VideoProgress {
  video_id: string;
  overall: PartProgressAggregate;
  parts: Array<{ part_id: string; title: string; position: number } & PartProgressAggregate>;
}

export interface CueProgressRow {
  _id?: string;
  cue_id: string;
  state: CueLearningState;
  review_count: number;
  streak: number;
  best_streak?: number;
  is_learned?: boolean;
  last_reviewed_at?: string | null;
  review_after?: string | null;
}

export interface CueProgressUpdateResult {
  cue: CueProgressRow;
  parts: PartProgressDetail[];
}

// Translation Types
export interface Translation {
  _id: string;
  target_model: 'Word' | 'Sentence' | 'Cue' | 'CueAnnotation';
  target_id: string;
  target_language_id: string;
  text: string;
  created_at?: string;
  updated_at?: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  meta?: {
    total: number;
    limit: number;
    skip: number;
  };
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: {
    items: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// Learning Progress Types
export interface UserProgress {
  user_id: string;
  lessons_completed: number;
  words_learned: number;
  current_streak: number;
  total_xp: number;
  level_progress: {
    [key: string]: number;
  };
}

export interface LessonProgress {
  lesson_id: string;
  completed: boolean;
  score?: number;
  time_spent: number;
  attempts: number;
  last_attempt: string;
}

// Tree Types (Content Structure)
export interface Tree {
  _id: string;
  name: string;
  level_id: string | Level;
  language_id: string | Language;
  createdAt?: string;
  updatedAt?: string;
  // With progress data
  tree_rows?: TreeRowWithProgress[];
  total_nodes?: number;
  completed_nodes?: number;
  total_cards?: number;
  completed_cards?: number;
  new_cards?: number;
  progress_percentage?: number;
}

export interface TreeRow {
  _id: string;
  name: string;
  position: number;
  tree_id: string | Tree;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TreeRowWithProgress extends TreeRow {
  tree_nodes: TreeNodeWithProgress[];
  total_nodes: number;
  completed_nodes: number;
  total_cards: number;
  completed_cards: number;
  new_cards: number;
  progress_percentage: number;
}

export interface TreeNode {
  _id: string;
  name: string;
  position: number;
  tree_row_id: string | TreeRow;
  thumbnail_url: string;
  // Set on lessons imported from authored course content (lc-lesson files).
  external_id?: string;
  kind?: 'lesson' | 'checkpoint';
  learner_promise?: string;
  estimated_minutes?: number | null;
  lesson_content?: {
    completion?: import('./course').LessonCompletion;
    ai_scenarios?: import('./course').LcScenario[];
    scoring?: import('../lib/course/checkpointScoring').CheckpointScoringSpec;
    results?: import('./course').CheckpointResults;
    [key: string]: unknown;
  } | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface TreeNodeWithProgress extends TreeNode {
  progress: number; // 0-100, derived from completed_cards / total_cards
  is_completed: boolean;
  is_locked: boolean;
  total_cards: number;
  completed_cards: number;
  learned_cards: number;
  new_cards: number; // active cards not yet reviewed, once the lesson has been started
  time_spent: number;
  attempts: number;
  score?: number;
}

export interface TreeNodeDeck {
  _id: string;
  position: number;
  tree_node_id: string | TreeNode;
  deck_id: string | Deck;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserTreeNodeProgress {
  _id: string;
  user_id: string;
  tree_node_id: string | TreeNode;
  progress: number;
  is_completed: boolean;
  is_locked: boolean;
  completed_at?: string;
  last_accessed_at?: string;
  time_spent: number;
  attempts: number;
  score?: number;
  createdAt?: string;
  updatedAt?: string;
}

// Review/SRS Types
export interface ReviewItem {
  item_id: string;
  item_type: 'word' | 'sentence' | 'phrase';
  due_date: string;
  interval: number;
  ease_factor: number;
  repetitions: number;
  last_reviewed?: string;
}

export interface ReviewSession {
  _id: string;
  user_id: string;
  items: ReviewItem[];
  completed: boolean;
  accuracy: number;
  duration: number;
  createdAt: string;
}


// Lesson screen / card model (app-style interactive lessons)
export * from './lessonCards';
