// Proposed additions to lc-lesson/0.2, rendered by the preview only. They are not in the app's
// types/course.ts or validator yet; see README.md in this folder for the porting notes.
import type { DialogueScreen, LcAudio, LcImage, LessonScreenPayload } from '@/types/course';
import type { Fact } from './Facts';
import type { LocalizedField } from './localize';

interface ScreenBase {
  id: string;
  activity_type: string | null;
  support_level: string | null;
  scored: boolean;
  critical: boolean;
  cta: string;
}

/** A line said by a course character. */
export interface CharacterLine {
  speaker: string;
  text: string;
  audio: LcAudio;
}

export interface ReplyOption {
  text: string;
  correct: boolean;
  feedback: string;
  /** What the character says back when the learner picks this reply. */
  reply?: CharacterLine | null;
}

/** Choose what to say next in a conversation; the character reacts to whatever you pick. */
export interface ReplyChoiceScreen extends ScreenBase {
  type: 'reply_choice';
  title: string | null;
  context: string | null;
  turn: CharacterLine;
  prompt: string;
  options: ReplyOption[];
}

/** Free personal speaking or writing. Never graded: tips, a self-check and an example instead. */
export interface OpenResponseScreen extends ScreenBase {
  type: 'open_response';
  title: string;
  prompt: string;
  situation: string | null;
  support: { kind: 'frame' | 'keywords'; text: string } | null;
  allow_speech: boolean;
  watch_for: { pattern: string; feedback: string }[];
  /** What worked: shown when the learner's text matches (rule-based noticing, never a grade). */
  look_for?: { pattern: string; feedback: string }[];
  checklist: string[];
  model: { text: string; audio: LcAudio };
  feedback_done: string;
}

/** Related word forms in groups (e.g. base → past → participle), each row with an example. */
export interface WordFormsScreen extends ScreenBase {
  type: 'word_forms';
  title: string;
  intro: string | null;
  /** Column names; the last column is the form being taught. */
  columns: string[];
  groups: { label: string; rows: { forms: string[]; example: { text: string; audio: LcAudio } }[] }[];
  note: string | null;
}

/**
 * Match two lists (proposed, ENG-04): e.g. English words to their meanings. Tap one item on each
 * side to pair them; Check grades the whole mapping at once (one recognition answer). Pairs are
 * linked by stable ids, never by display text or position.
 */
export interface MatchingItem {
  id: string;
  text: string;
  /** Language of the text when it isn't the course language (e.g. "ar" for Arabic meanings). */
  lang?: string;
  audio?: LcAudio | null;
}
export interface MatchingScreen extends ScreenBase {
  type: 'matching';
  title: string | null;
  prompt: string;
  left: MatchingItem[];
  right: MatchingItem[];
  /** [left id, right id], one per left item. */
  pairs: [string, string][];
  feedback_success: string;
  feedback_retry: string;
}

/**
 * Proposed (ENG-02/03): consecutive screens with the same group id form one container.
 * "set": presentation screens shown together on one page (each still counts as viewed).
 * "sequence": answer screens shown one at a time inside a shared frame with their own progress.
 */
export interface ScreenGroup {
  id: string;
  title?: string | null;
  /** "listening" (Shared Audio Comprehension, owner approval 30 Nov 2026): a sequence of choice
   *  questions about one shared conversation (`source`, on the group's first screen). */
  mode: 'set' | 'sequence' | 'listening';
  source?: ListeningLine[];
}
/** One authored line of a listening group's conversation, with its speaker's own audio. */
export interface ListeningLine {
  speaker: string;
  text: string;
  audio: { text: string; speaker: string };
}

/** Proposed (ENG-01): support-language text for a screen's guidance fields, by language code. */
export type Localizations = Record<string, Record<string, string>>;

export interface RecapScreen extends ScreenBase {
  type: 'recap';
  title: string;
  items: string[];
}

/** The existing dialogue screen with the proposed optional `listen_first` flag. */
export type ListenFirstDialogueScreen = DialogueScreen & { listen_first?: boolean };

/** A line in a scene: who says it, the words (with optional marked parts) and its audio. */
export interface SceneLine extends CharacterLine {
  highlight?: string[];
}

/**
 * Proposed (LX-01): one encounter of a scene_sequence. Its label and required cue are text outside
 * the picture; `badge` is a name card drawn by the player (never text inside artwork).
 */
export interface Scene {
  id: string;
  label: LocalizedField;
  cue?: { text: string; lang?: string } | null;
  image?: LcImage | null;
  badge?: { text: string } | null;
  facts?: Fact[];
  lines: SceneLine[];
}

/** Proposed (LX-01): several short encounters, one at a time; visiting every scene unlocks Continue. No score. */
export interface SceneSequenceScreen extends ScreenBase {
  type: 'scene_sequence';
  title: LocalizedField;
  scenes: Scene[];
}

/**
 * Proposed (LX-02): one fully authored model, chosen by its fact card. Either one sentence
 * (`text` + `audio`) or, for a profile (A1-C02 Batch A), several authored `lines`, each with its
 * own speaker and audio (a question and its answer). `speaker`/`addressee` show who talks to whom.
 */
export interface ExplorerModel {
  id: string;
  /** Card heading, e.g. the visitor's name (A1-C02). */
  name?: string | null;
  facts: Fact[];
  text?: string;
  audio?: LcAudio;
  /** Authored lines; `fact` names the fact (by label) a line belongs to, for the profile layout. */
  lines?: (CharacterLine & { fact?: string })[];
  /**
   * Perspective (A1-C02): who says the model, and to whom. Cast ids. Batch B (multi-participant):
   * `addressee` may be a list (one or more listeners) and `referent` names who the model is about.
   */
  speaker?: string | null;
  addressee?: string | string[] | null;
  referent?: string[];
  /** Parts to mark that are not tied to a fact (e.g. "I'm" / "You're"). */
  highlight?: string[];
  /** Required meaning (shown with support text off too). */
  meaning?: string | null;
  /** Contrast rows for this model only (A1-C01 review, 29 Nov 2026); replaces the screen's rows. */
  contrast?: ContrastRow[];
}

/** A related sentence shown beside the model, with a text label; `meaning` is optional support text. */
export interface ContrastRow {
  label: LocalizedField;
  text: string;
  audio: LcAudio;
  meaning?: LocalizedField | null;
}

/** Proposed (LX-02): choose a fact card to see its model sentence; explore every model to continue. No score. */
export interface PatternExplorerScreen extends ScreenBase {
  type: 'pattern_explorer';
  title: LocalizedField;
  intro?: LocalizedField | null;
  image?: LcImage | null;
  /**
   * Presentation (A1-C02 review, 29 Nov 2026): "cards" (default), "profile" (compact selectors, each
   * fact with its own lines), "visitor_card" (one card, a row per fact; choosing a row reveals its
   * lines) or "perspective" (both participants with fixed facts, the speaker marked, an arrow).
   */
  layout?: 'cards' | 'profile' | 'visitor_card' | 'perspective';
  /**
   * Perspective layout: the people and their fixed facts (the same for every model). Two in the
   * A1-C02 Batch A form; 2–4 with `groups`, list addressees and referents in the Batch B form.
   */
  participants?: { speaker: string; facts?: Fact[] }[];
  /** Batch B: explicit group membership (2–4 members), with facts the members genuinely share. */
  groups?: { id: string; members: string[]; facts?: Fact[] }[];
  models: ExplorerModel[];
  contrast?: ContrastRow[];
  note?: LocalizedField | null;
}

export interface PracticeFormField {
  id: string;
  label: string;
  meaning: string;
  kind: 'name' | 'age' | 'phone' | 'email' | 'address';
  answer: string;
  initial?: string;
  audio?: LcAudio;
}
export interface FormCompletionScreen extends ScreenBase {
  type: 'form_completion';
  title: LocalizedField;
  prompt: LocalizedField;
  form_title: string;
  mode: 'edit' | 'review';
  fields?: PracticeFormField[];
  reference?: { title: string; rows: { label: string; value: string }[]; collapsible?: boolean };
  sources?: string[];
  check_label?: string;
}
export type PreviewScreenPayload =
  | Exclude<LessonScreenPayload, { type: 'recap' }>
  | SceneSequenceScreen
  | PatternExplorerScreen
  | ReplyChoiceScreen
  | OpenResponseScreen
  | WordFormsScreen
  | RecapScreen
  | MatchingScreen
  | FormCompletionScreen;

/** Fields any screen may carry (proposed). */
export interface ProposedScreenFields {
  group?: ScreenGroup;
  localizations?: Localizations;
}

/**
 * Proposed (LX-03 speaker reveal, A1-C01 Batch B): before the character introduces themselves, the
 * learner sees `before` ("New visitor") instead of their name, in every label, accessible name and
 * header. `at` is the index (in the authored `turns`) of the character line that reveals the name;
 * once that line starts displaying, the real name is shown. Voices, answers and branches don't change.
 */
export interface SpeakerReveal {
  speaker: string;
  before: string;
  at: number;
}

/** Proposed (A1-C01 Batch B): a narrator line at turn `at` is shown as a scene divider with this label. */
export interface SceneDivider {
  at: number;
  label: string;
}

/**
 * Proposed (A1-C02 Batch C, owner approval 30 Nov 2026): an Information Board on a guided exchange.
 * 1–2 cards of facts; a field with `value: null` is unknown ("?") until the partner reply that carries
 * its `reveal` displays (character turn `reveal: [{card, field, value}]`); `active_card` on a learner
 * turn marks the card being asked about. `read_only`: every value known, nothing revealed.
 */
export interface BoardField {
  id: string;
  label: string;
  /** The label's required Arabic meaning, shown whatever the support setting. */
  meaning: string;
  value: string | null;
}
export interface BoardCard {
  id: string;
  title: string;
  fields: BoardField[];
}
export interface InformationBoard {
  mode: 'guided_order' | 'read_only';
  cards: BoardCard[];
}
export interface BoardReveal {
  card: string;
  field: string;
  value: string;
}
/** How a field became known: given at the start, after a matched question, or with help (after a skip). */
export type BoardFieldState = 'known' | 'unknown' | 'revealed' | 'assisted';
