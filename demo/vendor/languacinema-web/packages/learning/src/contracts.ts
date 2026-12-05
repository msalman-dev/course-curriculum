// The one set of contracts shared by server, web, mobile and admin (ARCHITECTURE.md §5).
// Types for every shape, plus Zod schemas for what crosses the network, so the server can
// validate requests and the clients can validate responses with the same definitions.
import { z } from 'zod';

/** What a task, an attempt or a completion can be about (TARGET_ARCHITECTURE.md §2.5). */
export const CONTENT_KINDS = ['word', 'sentence', 'cue', 'note', 'item', 'custom_item'] as const;
export type ContentKind = (typeof CONTENT_KINDS)[number];

export const CONTEXTS = ['review', 'lesson', 'staged', 'free_media', 'game'] as const;
export type Context = (typeof CONTEXTS)[number];

export const ANSWER_METHODS = ['typed', 'spoken', 'tiles', 'letters', 'choice', 'binary', 'pairs', 'token', 'self'] as const;
export type AnswerMethod = (typeof ANSWER_METHODS)[number];

export const EVIDENCE = ['none', 'recognition', 'comprehension', 'production'] as const;
export type Evidence = (typeof EVIDENCE)[number];

export const RESULTS = ['correct', 'near_miss', 'incorrect', 'unverified', 'self_rated', 'viewed', 'skipped'] as const;
/** `unverified`: no authored pattern matched a written answer; never treated as incorrect (§8.7). */
export type Result = (typeof RESULTS)[number];

export const CORRECTNESS_SOURCES = ['deterministic', 'self', 'speech_recognition', 'human', 'none'] as const;
export type CorrectnessSource = (typeof CORRECTNESS_SOURCES)[number];

/** Again | Hard | Good | Easy — the ts-fsrs Rating values, Manual (0) excluded. */
export type Grade = 1 | 2 | 3 | 4;
export const GRADES: readonly Grade[] = [1, 2, 3, 4];

export type FeedbackMode = 'local_then_confirm' | 'server_only';
export type FsrsStateName = 'new' | 'learning' | 'review' | 'relearning';

/** Checkpoint evaluation class of a scored item (§8.7). */
export const EVALUATION_CLASSES = ['closed', 'constrained', 'open'] as const;
export type EvaluationClass = (typeof EVALUATION_CLASSES)[number];

export type StimulusBlock =
  | { kind: 'text'; text: string; lang?: string }
  /** Sanitized rich HTML (authored explanations). */
  | { kind: 'rich'; html: string }
  | { kind: 'highlight'; text: string; spans: Array<[number, number]> }
  | { kind: 'image'; url: string; alt: string }
  | { kind: 'audio'; url: string; slow_url?: string; transcript?: string }
  | { kind: 'clip'; media_url: string; window: [number, number]; lines: Array<{ id: string; start: number; end: number; text: string }> }
  | { kind: 'dialogue'; turns: Array<{ speaker: string; text: string; audio_url?: string }> };

export type SupportUsed = 'hint' | 'frame' | 'keywords' | 'model' | 'slow_audio' | 'replay';

export interface ActivityPolicy {
  attempts: 'single' | 'until_correct' | { max: number };
  reveal_after?: number;
  timer_s?: number;
}

/** Server → client. Stored server-side as an issued instance; the client never sees the key in server_only mode. */
export interface ActivityInstance {
  instance_id: string;
  /** `game`: a game round's item (games compose from their own content and never become tasks, A4). */
  context: { kind: Context; orchestrator_ref: string; item_ref: { kind: ContentKind | 'game'; id: string }; task_id?: string };
  activity: string;
  variant: string;
  definition_version: number;
  stimulus: StimulusBlock[];
  /** Options, tiles, tokens and pairs always carry stable string ids (§8.3). */
  interaction: { primitive: string; config: unknown };
  answer: { methods: AnswerMethod[]; preferred: AnswerMethod; max_chars: number };
  support: unknown;
  policy: ActivityPolicy;
  feedback_mode: FeedbackMode;
  local_key?: unknown;
  issued_at: string;
  expires_at: string;
  scheduling?: { state: FsrsStateName; due: string };
}

export const MAX_RESPONSE_CHARS = 2000;

const text = z.string().max(MAX_RESPONSE_CHARS);
const id = z.string().min(1).max(200);

export const responseValueSchema = z.union([
  z.object({ text }).strict(),
  z.object({ transcript: text, alternatives: z.array(text).max(10).optional(), locale: z.string().max(35), engine: z.string().max(100), confidence: z.number().min(0).max(1).optional() }).strict(),
  z.object({ option_id: id }).strict(),
  z.object({ order: z.array(id).max(200) }).strict(),
  z.object({ token_id: id, correction: text.optional() }).strict(),
  z.object({ pairs: z.array(z.tuple([id, id])).max(100) }).strict(),
  /** ClozeLine typed gaps; the server composes them into the frozen frame (§8.5a). */
  z.object({ gaps: z.array(text).min(1).max(20) }).strict(),
  z.object({ self_rating: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]) }).strict(),
  z.object({ none: z.literal(true) }).strict(),
]);
export type ResponseValue = z.infer<typeof responseValueSchema>;

/** Client → server. The attempt number is assigned by the server; client_verdict is diagnostics only. */
export const activityResponseSchema = z.object({
  instance_id: id,
  client_attempt_id: z.string().uuid(),
  method: z.enum(ANSWER_METHODS),
  value: responseValueSchema,
  support_used: z.array(z.enum(['hint', 'frame', 'keywords', 'model', 'slow_audio', 'replay'])).max(20),
  timing: z.object({ shown_at: z.string().datetime(), answered_at: z.string().datetime(), active_ms: z.number().int().min(0) }).strict(),
  client_verdict: z.enum(['correct', 'near_miss', 'incorrect']).optional(),
}).strict();
export type ActivityResponse = z.infer<typeof activityResponseSchema>;

export const activityOutcomeSchema = z.object({
  attempt_id: z.string(),
  result: z.enum(RESULTS),
  correctness_source: z.enum(CORRECTNESS_SOURCES),
  feedback: z.object({
    message_keys: z.array(z.string()),
    authored: z.string().optional(),
    expected: z.string().optional(),
    heard: z.string().optional(),
    explanation: z.string().optional(),
    spelling: z.array(z.object({ typed: z.string(), correct: z.string() })).optional(),
  }),
  /** Whether the target form was used (target_evidence, §8.5): recorded, never decides the result. */
  target_evidence: z.object({ used: z.boolean(), targets: z.array(z.object({ item_key: z.string().nullable(), label: z.string().nullable(), used: z.boolean() })) }).optional(),
  evidence: z.enum(EVIDENCE),
  evaluator: z.object({ strategy: z.string(), version: z.string(), profile: z.string().optional() }),
  attempt_no: z.number().int().min(1),
  attempts_left: z.number().int().min(0).nullable(),
  first_try: z.boolean(),
  can_retry: z.boolean(),
  content_changed_since_issue: z.boolean(),
  review: z.object({
    allowed_grades: z.array(z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])),
    suggested_grade: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).nullable(),
    intervals: z.record(z.string(), z.string()),
  }).optional(),
  /** XP the server recorded for this attempt (study time, a first-try answer, minutes completed), the same on a replay. */
  reward: z.object({ xp: z.number().int().min(0), streak_extended: z.boolean(), goal_reached_now: z.boolean() }).optional(),
});
export type ActivityOutcome = z.infer<typeof activityOutcomeSchema>;

/** The pinned scheduler's own card (ts-fsrs 5.4.2 `Card`), stored field for field (§9.1). */
export interface FsrsCard {
  due: Date;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: 0 | 1 | 2 | 3;
  last_review: Date | null;
}

export interface SrsState {
  scheduler: string;
  card: FsrsCard;
  migrated_from?: { source: string; legacy_id: string; review_count: number; review_after: Date | null; last_reviewed_at: Date | null; is_learned: boolean; legacy_refs?: Record<string, string> };
}

export type TaskStatus = 'active' | 'suspended' | 'retired' | 'known';
export type TaskOrigin = 'manual' | 'promotion' | 'clone' | 'import' | 'migration';

/** Persisted by the server (E2). Ids are strings here; the server stores ObjectIds. */
export interface LearningTask {
  _id: string;
  user_id: string;
  content: { kind: ContentKind; id: string };
  activity: string;
  variant: string;
  language_id: string;
  answer_preference: AnswerMethod | null;
  status: TaskStatus;
  origin: TaskOrigin;
  origin_ref: { kind: string; id: string } | null;
  provenance?: { rule: string; rule_version: number; orchestrator_ref: string; completion_id?: string; via: 'auto' | 'candidate' | 'backfill' };
  srs: SrsState;
  rev: number;
  pending: unknown | null;
  created_at: Date;
  updated_at: Date;
}

// ------------------------------------------------------------------ API views (ARCHITECTURE.md §11)
const isoDate = z.string().datetime();
const grade = z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]);

export const fsrsCardViewSchema = z.object({
  due: isoDate, stability: z.number(), difficulty: z.number(), elapsed_days: z.number(), scheduled_days: z.number(),
  learning_steps: z.number(), reps: z.number(), lapses: z.number(), state: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
  last_review: isoDate.nullable(),
});

/** One task as every task endpoint returns it (GET /review/tasks/:id, the task list, a grade result). */
export const taskViewSchema = z.object({
  _id: z.string(),
  content: z.object({ kind: z.enum(CONTENT_KINDS), id: z.string() }),
  activity: z.string(),
  variant: z.string(),
  language_id: z.string(),
  status: z.enum(['active', 'suspended', 'retired', 'known']),
  origin: z.enum(['manual', 'promotion', 'clone', 'import', 'migration']),
  answer_preference: z.enum(ANSWER_METHODS).nullable(),
  rev: z.number().int().min(0),
  scheduler: z.string(),
  srs: fsrsCardViewSchema,
  state: z.enum(['new', 'learning', 'review', 'relearning']),
  due: z.object({ utc: isoDate, local: z.string(), study_day: z.string(), timezone: z.string() }),
  due_now: z.boolean(),
});
export type TaskView = z.infer<typeof taskViewSchema>;

/** POST /learning/attempts/:id/grade → the task as the grade left it, and its next due time. */
export const gradeResponseSchema = z.object({ task: taskViewSchema, next_due: isoDate, event_id: z.string(), grade });
export type GradeResponse = z.infer<typeof gradeResponseSchema>;

/** GET/PATCH /me/learning-settings (§9.2). `timezone` is an IANA zone name. */
export const learningSettingsSchema = z.object({
  new_per_day: z.number().int().min(0).max(1000),
  reviews_per_day: z.number().int().min(0).max(10000),
  auto_promotion: z.boolean(),
  promotion_per_lesson: z.number().int().min(0).max(100),
  timezone: z.string().min(1).max(64),
});
export type LearningSettings = z.infer<typeof learningSettingsSchema>;

const stimulusBlockSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('text'), text: z.string(), lang: z.string().optional() }),
  z.object({ kind: z.literal('rich'), html: z.string() }),
  z.object({ kind: z.literal('highlight'), text: z.string(), spans: z.array(z.tuple([z.number(), z.number()])) }),
  z.object({ kind: z.literal('image'), url: z.string(), alt: z.string() }),
  z.object({ kind: z.literal('audio'), url: z.string(), slow_url: z.string().optional(), transcript: z.string().optional() }),
  z.object({ kind: z.literal('clip'), media_url: z.string(), window: z.tuple([z.number(), z.number()]), lines: z.array(z.object({ id: z.string(), start: z.number(), end: z.number(), text: z.string() })) }),
  z.object({ kind: z.literal('dialogue'), turns: z.array(z.object({ speaker: z.string(), text: z.string(), audio_url: z.string().optional() })) }),
]);

/** Server → client (§5). Clients validate what they receive; the server's output is tested against it. */
export const activityInstanceSchema = z.object({
  instance_id: z.string().min(1),
  context: z.object({
    kind: z.enum(CONTEXTS), orchestrator_ref: z.string(),
    item_ref: z.object({ kind: z.union([z.enum(CONTENT_KINDS), z.literal('game')]), id: z.string() }),
    task_id: z.string().optional(),
  }),
  activity: z.string(), variant: z.string(), definition_version: z.number().int(),
  stimulus: z.array(stimulusBlockSchema),
  interaction: z.object({ primitive: z.string(), config: z.unknown() }),
  answer: z.object({ methods: z.array(z.enum(ANSWER_METHODS)), preferred: z.enum(ANSWER_METHODS), max_chars: z.number().int().min(0).max(MAX_RESPONSE_CHARS) }),
  support: z.unknown(),
  policy: z.object({ attempts: z.union([z.literal('single'), z.literal('until_correct'), z.object({ max: z.number().int().min(1) })]), reveal_after: z.number().optional(), timer_s: z.number().optional() }),
  feedback_mode: z.enum(['local_then_confirm', 'server_only']),
  local_key: z.unknown().optional(),
  issued_at: isoDate, expires_at: isoDate,
  scheduling: z.object({ state: z.enum(['new', 'learning', 'review', 'relearning']), due: isoDate }).optional(),
}).refine((i) => i.feedback_mode === 'local_then_confirm' || i.local_key === undefined, 'server_only instances carry no key');
