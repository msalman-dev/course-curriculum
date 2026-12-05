// Response shapes of the learning engine API (server/src/modules/learning), as the web app uses them.
// Instance, outcome, task and settings shapes come from the shared contracts in packages/learning.
import type { ActivityInstance, ActivityOutcome, GradeResponse, LearningSettings, TaskView } from '@languacinema/learning/contracts';
import type { SessionResult } from '@/types/progress';

export type { ActivityInstance, ActivityOutcome, GradeResponse, LearningSettings, TaskView };

export type LessonKind = 'lesson' | 'checkpoint' | 'media';
export type CheckpointResultName = 'mastered' | 'passed' | 'passed_provisional' | 'not_yet';

export interface StepOutcome { done: boolean; correct: boolean | null; mode?: string | null }

export interface StepView {
  key: string;
  role: 'required' | 'optional' | 'retry' | 'media' | 'note' | 'review';
  display: 'screen' | 'focus' | 'side' | null;
  label: string | null;
  group: { id: string; title?: string } | null;
  teacher_cue: string | null;
  /** Checkpoints: an assessed step (the others are practice). */
  scored: boolean;
  introduces: Array<{ item_key: string; label: string }> | null;
  outcome: StepOutcome | null;
  instances: ActivityInstance[];
  unavailable: string | null;
}

export interface SessionBlock { kind: string; panel?: string; optional?: boolean; steps: StepView[] }

export interface MediaSource {
  model: 'Movie' | 'YouTubeVideo' | 'NovelChapter';
  id: string;
  title: string;
  media_url: string | null;
  youtube_id: string | null;
  thumbnail_url: string | null;
}

export interface MediaLine { id: string; start: number; end: number; text: string; translation: string | null }

export interface LessonSession {
  lesson: {
    _id: string;
    key: string;
    kind: LessonKind;
    title: string;
    language: string | null;
    stages: Array<{ key: string; title: string; subtitle?: string; next_label?: string }>;
    meta: Record<string, unknown>;
    context: { kind: 'course' | 'media'; position: number };
  };
  media: { source: MediaSource | null; window: { start: number; end: number } | null; lines: MediaLine[] } | null;
  stage: string | null;
  progress: { done: number; total: number };
  complete: boolean;
  checkpoint: { policy: { attempts: 'single' } } | null;
  blocks: SessionBlock[];
  side_notes: StepView[];
}

export interface CheckpointResult {
  result: CheckpointResultName;
  mastery_state: 'mastered' | 'not_yet';
  score: number;
  verified_percent: number;
  can_do: number;
  unverified: string[];
  critical_missed: string[];
  attempts: number;
  results: { title?: string; message?: string; [k: string]: unknown } | null;
}

export interface CompleteResult {
  lesson_id: string;
  stage: string | null;
  completed: boolean;
  checkpoint: CheckpointResult | null;
  promotion: { created: number; existing: number; candidates: number } | null;
  /** The XP the server recorded for the completion, with today's totals, streak, goal and new achievements. */
  reward: SessionResult;
}

export interface LessonProgressView {
  completed: boolean;
  started: boolean;
  steps_done: number;
  steps_total: number;
  required_steps: number;
  stages_completed: string[];
  checkpoint: { result: CheckpointResultName; mastery_state: 'mastered' | 'not_yet'; score: number } | null;
}

export interface LessonCard {
  _id: string;
  key: string;
  kind: LessonKind;
  title: string;
  position: number;
  description: string | null;
  estimated_minutes: number | null;
  stages: Array<{ key: string; title: string }>;
  progress: LessonProgressView;
}

export interface CourseSummary { _id: string; key: string; title: string; level: string; language_id: string; units: number; lessons: number; lessons_completed: number }

export interface CourseDetail {
  course: { _id: string; key: string; title: string; level: string; language_id: string };
  units: Array<{ _id: string; key: string; position: number; title: string; can_do: string | null; learner_goal: string | null; lessons: LessonCard[] }>;
  next_lesson: { key: string; title: string; kind: LessonKind } | null;
  totals: { lessons: number; completed: number };
}

export interface MediaCatalogEntry { source: MediaSource; lessons: number; lessons_completed: number }

export interface ReviewSession {
  instances: ActivityInstance[];
  unavailable: Array<{ task_id: string; reason: string }>;
  counts: { due: number; due_over_limit: number; new_waiting: number; new_over_limit: number; reviews_today: number; new_today: number };
  study_day: string;
}

export interface ReviewSummary {
  counts: ReviewSession['counts'];
  /** Tasks a session would serve now (due and new, within today's limits). */
  ready_now: number;
  study_day: string;
  next_due: string | null;
  tasks: number;
}

export interface DeckView {
  _id: string;
  name: string;
  color: string | null;
  language_id: string;
  is_default: boolean;
  archived: boolean;
  visibility: 'private' | 'public';
  item_count: number;
}

export interface DeckItemView { position: number; added_at: string; label: string | null; task: TaskView }

export interface CandidateView {
  _id: string;
  content: { kind: string; id: string };
  activity: string;
  variant: string;
  label?: string | null;
  reason: string;
  status: 'pending' | 'accepted' | 'dismissed';
}

export interface LineSession {
  source: { model: string; id: string; lines: number };
  progress: Record<string, number>;
  instances: ActivityInstance[];
  unavailable: Array<{ cue_id: string; reason: string }>;
}

export interface GameRoundSession {
  game: { _id: string; slug: string; kind: string };
  language: string;
  source: { id: string; title: string; emoji?: string } | null;
  scoring: 'game';
  instances: ActivityInstance[];
}

/** The `{ success, data, message }` envelope's error details. */
export interface ApiErrorDetails { code?: string; [k: string]: unknown }
