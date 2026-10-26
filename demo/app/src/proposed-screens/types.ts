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
  checklist: string[];
  model: { text: string; audio: LcAudio };
  feedback_done: string;
}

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
  | RecapScreen;
