// Authored lesson screens (lc-lesson schema) as served inside LessonScreen docs.
// Source of truth: server/src/modules/course-content/lcContent.types.ts and lcContent.validate.ts.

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

export interface LcTextWithAudio {
  text: string;
  audio: LcAudio;
}

export interface LcOption {
  text: string;
  correct: boolean;
  feedback: string;
}

export interface LcNearMiss {
  pattern: string;
  feedback: string;
}

export interface LcStimulus {
  text?: string;
  audio?: LcAudio;
}

export interface LcEmbeddedCheck {
  prompt: string;
  stimulus?: LcStimulus | null;
  options: LcOption[];
}

interface ScreenBase {
  id: string;
  activity_type: string | null;
  support_level: string | null;
  scored: boolean;
  critical: boolean;
  cta: string;
}

export interface AnswerFields {
  accepted: string[];
  near_misses: LcNearMiss[];
  feedback_no_match: string;
  contraction_sensitive?: boolean;
}

export interface LcSupport {
  kind: 'frame' | 'keywords' | 'none';
  text: string | null;
}

export interface LessonOpeningScreen extends ScreenBase {
  type: 'lesson_opening';
  eyebrow?: string | null;
  title: string;
  subtitle: string;
  image: LcImage | null;
  features?: string[];
}

export interface SituationScreen extends ScreenBase {
  type: 'situation';
  eyebrow?: string | null;
  title: string;
  context: string;
  image: LcImage | null;
  lines?: { speaker: string; text: string; audio: LcAudio }[];
}

export interface LanguageCardScreen extends ScreenBase {
  type: 'language_card';
  label?: string | null;
  target: LcTextWithAudio;
  meaning: string;
  example?: LcTextWithAudio | null;
  note?: string | null;
  image?: LcImage | null;
}

export interface PhraseSetScreen extends ScreenBase {
  type: 'phrase_set';
  title: string;
  phrases: LcTextWithAudio[];
  note?: string | null;
  image?: LcImage | null;
}

export interface ComparisonScreen extends ScreenBase {
  type: 'comparison';
  title: string;
  /** Exactly two forms side by side, each optionally labelled ("Maya" / "Leo"). */
  items: (LcTextWithAudio & { label?: string | null })[];
  note?: string | null;
  check?: LcEmbeddedCheck | null;
}

export interface NoticeScreen extends ScreenBase {
  type: 'notice';
  title: string;
  explanation: string;
  examples: (LcTextWithAudio & { highlight?: string[] })[];
  check?: LcEmbeddedCheck | null;
  image?: LcImage | null;
}

export interface ChoiceScreen extends ScreenBase {
  type: 'choice';
  prompt: string;
  stimulus?: LcStimulus | null;
  context_lines?: string[];
  options: LcOption[];
  transcript_after?: boolean;
  max_replays?: number | null;
}

export interface SpeakingScreen extends ScreenBase, AnswerFields {
  type: 'speaking';
  title: string;
  situation?: string | null;
  partner?: { audio: LcAudio } | null;
  prompt: string;
  support?: LcSupport | null;
  secondary_text?: string | null;
  feedback_success: string;
  allow_retry: boolean;
  text_fallback: boolean;
}

export interface TextInputScreen extends ScreenBase, AnswerFields {
  type: 'text_input';
  title: string;
  prompt: string;
  /** Audio to transcribe, for a dictation-style typed answer. Played once on arrival. */
  stimulus?: LcStimulus | null;
  support?: LcSupport | null;
  secondary_text?: string | null;
  feedback_success: string;
  allow_retry: boolean;
}

export interface PronunciationScreen extends ScreenBase, AnswerFields {
  type: 'pronunciation';
  title: string;
  instruction: string;
  model: LcTextWithAudio;
  /** `kind` is descriptive only; the player renders `marked_text`. Mirrors PRONUNCIATION_FOCUS_KINDS on the server. */
  focus: {
    kind:
      | 'stress' | 'word_stress' | 'sentence_stress' | 'weak_forms' | 'chunking'
      | 'intonation' | 'rising_intonation' | 'polite_request_intonation'
      | 'contraction' | 'linking' | 'connected_speech' | 'plural_s' | 'ed_endings'
      | 'contrast' | 'number_contrast' | 'phone_number_grouping' | 'email_symbols';
    marked_text: string;
  };
  tip: string;
  record: boolean;
  feedback_clear: string;
}

export interface DialogueScreen extends ScreenBase {
  type: 'dialogue';
  title: string;
  instruction?: string | null;
  image?: LcImage | null;
  lines: { speaker: string; text: string; audio: LcAudio; highlight?: string[] }[];
}

/** A scripted character line. `audio` is null only when `text` contains {learner_name}. */
export interface LcCharacterTurn {
  speaker: string;
  text: string;
  audio: LcAudio | null;
  move?: string;
}

export interface LcLearnerTurn {
  learner: AnswerFields & {
    move?: string;
    required: boolean;
    branches?: { if_matches: string; insert_turns: LcCharacterTurn[] }[];
  };
}

export type LcScriptedTurn = LcCharacterTurn | LcLearnerTurn;

export interface GuidedExchangeScreen extends ScreenBase {
  type: 'guided_exchange';
  title?: string | null;
  situation: string;
  goal: string;
  phrase_bank?: string[];
  turns: LcScriptedTurn[];
  feedback_success?: string;
  text_fallback?: boolean;
  allow_retry?: boolean;
}

export interface ReorderScreen extends ScreenBase {
  type: 'reorder';
  prompt: string;
  mode: 'words' | 'turns';
  items: string[]; // in display (shuffled) order
  correct_orders: string[][];
  feedback_correct: string;
  feedback_incorrect: string;
  stage_labels?: string[];
}

export interface AiSetupScreen extends ScreenBase {
  type: 'ai_setup';
  title: string;
  scenario_id: string;
  useful_language: string[];
}

export interface AiConversationScreen extends ScreenBase {
  type: 'ai_conversation';
  scenario_id: string;
}

/** A scripted conversation scenario from the lesson's `ai_scenarios` (served on the lesson's TreeNode). */
export interface LcScenario {
  id: string;
  mode: 'practice' | 'checkpoint';
  title: string;
  situation: string;
  learner_role: string;
  goal: string;
  characters: { id: string; role: string }[];
  turns: LcScriptedTurn[];
  allowed_language?: string[];
  /** Shown when the learner completes the conversation. */
  feedback_success?: string;
  feedback_examples?: { strength: string[]; improvement: { when: string; text: string }[] };
}

export interface CheckpointIntroScreen extends ScreenBase {
  type: 'checkpoint_intro';
  title: string;
  subtitle?: string | null;
  body?: string | null;
  image?: LcImage | null;
}

/** What the learner said about themselves in a scripted conversation, as characters say it back. */
export interface LearnerDetails {
  name?: string;
  place?: string;
  language?: string;
  age?: string;
  phone?: string;
  email?: string;
}

export interface RetryTarget {
  when: string;
  /** What the app checks to choose this target. */
  trigger?: { learner_move?: string; critical_screen?: string };
  focus_card?: string | null;
  retry: 'micro' | 'part' | 'full';
  cta: string;
}

/** Result-screen content of a checkpoint lesson. */
export interface CheckpointResults {
  mastered: { title: string; body: string };
  passed: { title: string; body?: string | null; can_do_list: string[]; cta: string; secondary_cta?: string | null };
  not_yet: { title: string; body?: string | null; retry_targets: RetryTarget[]; secondary_cta?: string | null };
}

/** The chapter's completion screen (lc-chapter `completion`), shown after its checkpoint is passed. */
export interface ChapterCompletion {
  title: string;
  ability: string;
  checklist: string[];
  next_preview: string | null;
  cta: string;
  secondary_cta: string | null;
}

/** Screen types the player doesn't render yet. */
export interface PendingScreen extends ScreenBase {
  type: 'recap';
}

export type LessonScreenPayload =
  | LessonOpeningScreen
  | SituationScreen
  | LanguageCardScreen
  | PhraseSetScreen
  | NoticeScreen
  | ComparisonScreen
  | ChoiceScreen
  | SpeakingScreen
  | TextInputScreen
  | PronunciationScreen
  | DialogueScreen
  | GuidedExchangeScreen
  | ReorderScreen
  | AiSetupScreen
  | AiConversationScreen
  | CheckpointIntroScreen
  | PendingScreen;

export type AnswerScreenPayload = SpeakingScreen | TextInputScreen | PronunciationScreen;

/** Resolved content of a StoryLessonItem whose item_model is 'LessonScreen'. */
export interface LessonScreenDoc {
  _id: string;
  external_id: string;
  type: LessonScreenPayload['type'];
  payload: LessonScreenPayload;
}

export interface LessonCompletion {
  title: string;
  ability: string;
  recap: string[];
  next_preview: string | null;
  cta: string;
}
