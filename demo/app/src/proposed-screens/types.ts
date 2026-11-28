// Proposed additions to lc-lesson/0.2, rendered by the preview only. They are not in the app's
// types/course.ts or validator yet; see README.md in this folder for the porting notes.
import type { DialogueScreen, LcAudio, LessonScreenPayload } from '@/types/course';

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
  mode: 'set' | 'sequence';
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

export type PreviewScreenPayload =
  | Exclude<LessonScreenPayload, { type: 'recap' }>
  | ReplyChoiceScreen
  | OpenResponseScreen
  | WordFormsScreen
  | RecapScreen
  | MatchingScreen;

/** Fields any screen may carry (proposed). */
export interface ProposedScreenFields {
  group?: ScreenGroup;
  localizations?: Localizations;
}
