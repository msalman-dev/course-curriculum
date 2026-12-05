// -----------------------------------------------------------------------------
// Lesson screen / card model
// -----------------------------------------------------------------------------
// This model powers the app-style interactive lesson screens. It is intentionally
// separate from the flashcard `Card` type in ./index.ts — that one is a
// spaced-repetition deck card, this one is a lesson "screen".
//
// Every field beyond `id` and `type` is optional. A single card only uses the
// handful of fields relevant to its type. Keep it flat and easy to extend:
// add a new field here (optional) and a new `LessonCardType` entry, wire it in
// the renderer, and you're done.
// -----------------------------------------------------------------------------

/** CEFR levels used for the demo level selector and optional card tagging. */
export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

/** Canonical snake_case lesson screen types. */
export type LessonCardType =
  | 'lesson_intro'
  | 'vocabulary_reveal'
  | 'phrase_reveal'
  | 'flashcard'
  | 'image_choice'
  | 'video_example'
  | 'pronunciation_listen'
  | 'audio_listen'
  | 'listen_and_choose'
  | 'listen_and_repeat'
  | 'type_what_you_hear'
  | 'multiple_choice'
  | 'true_false'
  | 'sentence_completion'
  | 'fill_in_the_blank'
  | 'word_order'
  | 'sentence_builder'
  | 'translation_typing'
  | 'short_answer'
  | 'dialogue_turn'
  | 'choose_reply'
  | 'grammar_notice'
  | 'grammar_correction'
  | 'mini_scenario'
  | 'speaking_prompt'
  | 'ai_roleplay'
  | 'review_card'
  | 'checkpoint_quiz'
  | 'checkpoint_speaking'
  | 'checkpoint_writing'
  | 'correct_feedback'
  | 'incorrect_feedback'
  | 'lesson_complete';

/** A selectable answer option. Data may also provide options as plain strings. */
export interface LessonCardOption {
  id?: string;
  text: string;
  /** Marks the correct option(s). `correctAnswer` on the card also works. */
  isCorrect?: boolean;
  /** Optional secondary line (e.g. a translation shown under the option). */
  subtext?: string;
  /** Optional image for image-based choice cards. */
  imageUrl?: string;
  /** Emoji shown when no `imageUrl` is provided (image-choice placeholder). */
  emoji?: string;
}

/** Per-card feedback copy. */
export interface LessonCardFeedback {
  correct?: string;
  wrong?: string;
}

export type DialogueSpeaker = 'ai' | 'learner' | 'system';

/** A single line in a dialogue / roleplay conversation. */
export interface DialogueMessage {
  speaker: DialogueSpeaker;
  /** Display name for the speaker, e.g. "Sara". */
  name?: string;
  text: string;
  translation?: string;
}

/**
 * A lesson screen. Only `id` and `type` are required; the rest are optional and
 * used selectively per card type. `type` accepts either a canonical
 * `LessonCardType` or a human-readable alias (resolved via `resolveCardType`).
 */
export interface LessonCard {
  id: string;
  type: LessonCardType | string;

  // --- Presentation ---------------------------------------------------------
  title?: string;
  instruction?: string;
  prompt?: string;
  /** The main text the learner reads / studies (word, phrase, sentence). */
  displayText?: string;
  /** Text that would be spoken aloud (drives the fake audio button label). */
  audioText?: string;
  imageUrl?: string;
  videoUrl?: string;
  /** A textual description of an image, shown when no `imageUrl` is provided. */
  imageIdea?: string;
  level?: CEFRLevel;

  // --- Answering ------------------------------------------------------------
  options?: Array<string | LessonCardOption>;
  /** The correct answer as text, or an index into `options`. */
  correctAnswer?: string | number | boolean;
  /** Alternative accepted answers for typing cards (case/space-insensitive). */
  acceptedAnswers?: string[];
  /** Shuffled tiles for word-order / sentence-completion cards. */
  wordBank?: string[];

  // --- Feedback & help ------------------------------------------------------
  feedbackCorrect?: string;
  feedbackWrong?: string;
  explanation?: string;
  hint?: string;
  pronunciationTip?: string;
  example?: string;
  translation?: string;
  arabicTranslation?: string;

  // --- Roleplay / scenario --------------------------------------------------
  aiRole?: string;
  learnerRole?: string;
  situation?: string;
  messages?: DialogueMessage[];

  // --- Checkpoints / completion ---------------------------------------------
  checklist?: string[];
  passCriteria?: string;
}

/** A named sample card used by the demo/testing page. */
export interface LessonCardDemoData {
  level: CEFRLevel;
  card: LessonCard;
}

/** Feedback state used by interactive cards and the demo preview. */
export type FeedbackState = 'correct' | 'incorrect' | null;

/**
 * Behavior props shared by all card components. When a card is rendered inside
 * the Lesson Player, `embedded` hides the card's own navigation CTA (the player
 * owns Next/Back), and interactive cards call `onAnswered` after the learner
 * checks their answer so the player can enable "Continue".
 */
export interface CardBehaviorProps {
  embedded?: boolean;
  onAnswered?: (correct: boolean) => void;
}
