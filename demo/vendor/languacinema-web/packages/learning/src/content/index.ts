// Authored content and lesson orchestration (TARGET_ARCHITECTURE.md §2): the schemas of Notes, Items,
// Lessons, Courses and Units, and the two authoring file formats the importer reads. Source files use
// stable human-readable `key`s; the importer resolves them to ObjectIds (`id` fields) when it stores
// documents. One schema serves both: resolved ids are optional in files and required for publication.
import { z } from 'zod';
import { activity as activityOf } from '../registry/activities';
import { ITEM_CONTENT_SCHEMAS, assessmentSchema, localId } from '../registry/schemas';

const nonEmpty = z.string().trim().min(1);
/** A stable source key: `A1-C03-L02-S07`, `note.toy-story.howdy`, `EN-A1`. */
export const sourceKey = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,119}$/, 'keys are letters, digits, _ . : -');
export const contentStatus = z.enum(['draft', 'published', 'archived']);
export const languageCode = z.string().regex(/^[a-z]{2}$/);
const ref = z.object({ key: sourceKey, id: z.string().optional() }).strict();

// ------------------------------------------------------------------------------------------- Note
export const NOTE_KINDS = ['explanation', 'grammar', 'pattern', 'usage', 'culture', 'pronunciation', 'vocabulary', 'tip'] as const;
export const noteBlockSchema = z.object({
  id: localId,
  kind: z.enum(['text', 'structure', 'example', 'tip']),
  heading: z.string().optional(),
  /** Sanitized rich HTML. */
  body: z.string(),
}).strict();

/**
 * A localized version of a Note. Same review model as the translation layer (pending, approved,
 * rejected; verification); only approved versions are shown to learners.
 */
export const noteLocalizationSchema = z.object({
  id: localId,
  language: languageCode,
  title: z.string().optional(),
  blocks: z.array(noteBlockSchema).min(1),
  review_status: z.enum(['pending', 'approved', 'rejected']).default('pending'),
  verified_by: z.string().nullable().optional(),
  verified_at: z.string().nullable().optional(),
}).strict();

export const noteSchema = z.object({
  key: sourceKey,
  kind: z.enum(NOTE_KINDS),
  /** The language the note teaches about (German grammar → `de`). */
  subject_language: languageCode,
  /** The language the base text is written in (an Arabic explanation of German grammar → `ar`). */
  written_language: languageCode,
  title: nonEmpty,
  blocks: z.array(noteBlockSchema).min(1),
  localizations: z.array(noteLocalizationSchema).default([]),
  tags: z.array(z.string()).default([]),
  media: z.array(z.object({ media_id: z.string() }).strict()).default([]),
  status: contentStatus.default('published'),
}).strict()
  .refine((n) => new Set(n.blocks.map((b) => b.id)).size === n.blocks.length, 'block ids must be unique')
  .refine((n) => new Set(n.localizations.map((l) => l.language)).size === n.localizations.length, 'one localization per language');
export type NoteInput = z.infer<typeof noteSchema>;

// ------------------------------------------------------------------------------------------- Item
export const itemSchema = z.object({
  key: sourceKey,
  activity: z.string(),
  variant: z.string().default('default'),
  /** The target language of the activity. */
  language: languageCode,
  content: z.unknown(),
  assessment: assessmentSchema.optional(),
  status: contentStatus.default('published'),
}).strict().superRefine((item, ctx) => {
  const def = activityOf(item.activity);
  if (!def) { ctx.addIssue({ code: 'custom', path: ['activity'], message: `unknown activity ${item.activity}` }); return; }
  if (!def.contentKinds.includes('item')) { ctx.addIssue({ code: 'custom', path: ['activity'], message: `${item.activity} has no authored items` }); return; }
  if (!def.variants.some((v) => v.key === item.variant)) ctx.addIssue({ code: 'custom', path: ['variant'], message: `${item.activity} has no variant ${item.variant}` });
  const schema = ITEM_CONTENT_SCHEMAS[item.activity];
  if (!schema) { ctx.addIssue({ code: 'custom', path: ['activity'], message: `no content schema for ${item.activity}` }); return; }
  const r = schema.safeParse(item.content);
  if (!r.success) for (const i of r.error.issues) ctx.addIssue({ code: 'custom', path: ['content', ...i.path.map((p) => (typeof p === 'symbol' ? String(p) : p))], message: i.message });
  const variantInContent = (item.content as { variant?: string } | null)?.variant;
  if (variantInContent !== undefined && variantInContent !== item.variant) ctx.addIssue({ code: 'custom', path: ['variant'], message: 'the content variant differs from the item variant' });
});
export type ItemInput = z.infer<typeof itemSchema>;

/** Validates one item's content with its activity schema and returns the parsed (defaulted) content. */
export function parseItemContent(activity: string, content: unknown): unknown {
  const schema = ITEM_CONTENT_SCHEMAS[activity];
  if (!schema) throw new Error(`no content schema for ${activity}`);
  return schema.parse(content);
}

// ----------------------------------------------------------------------------------------- Lesson
export const STEP_ROLES = ['required', 'optional', 'retry', 'media', 'note', 'review'] as const;
export const EVIDENCE_KINDS = ['production', 'recognition', 'comprehension', 'supporting', 'none'] as const;

/** Subtitle lines of the lesson's source, by segment number in the source file; resolved to cue ids. */
export const linesRefSchema = z.object({ from: z.number().int().min(0), to: z.number().int().min(0), cue_ids: z.array(z.string()).optional() }).strict()
  .refine((l) => l.to >= l.from, 'to must not precede from');

export const stepSchema = z.object({
  key: sourceKey,
  stage: z.string().optional(),
  role: z.enum(STEP_ROLES).default('required'),
  /** What the step shows: an authored item, a note, or the source's lines (watch/listen/explore). */
  ref: z.discriminatedUnion('kind', [
    z.object({ kind: z.literal('item'), key: sourceKey, id: z.string().optional() }).strict(),
    z.object({ kind: z.literal('note'), key: sourceKey, id: z.string().optional() }).strict(),
    z.object({ kind: z.literal('lines'), lines: linesRefSchema, item: ref.optional() }).strict(),
  ]),
  /** Lines a note or task is attached to (a side note beside a line; a focus screen replays them). */
  anchor: z.object({ lines: linesRefSchema, focus_line: z.number().int().min(0).optional(), focus_cue_id: z.string().optional() }).strict().optional(),
  /** Notes: `focus` makes a teaching screen that replays the anchored lines; `side` shows it beside its line. */
  display: z.enum(['screen', 'focus', 'side']).optional(),
  group: z.object({ id: localId, title: z.string().optional() }).strict().optional(),
  retry_for: sourceKey.optional(),
  after_success_of: sourceKey.optional(),
  evidence: z.enum(EVIDENCE_KINDS).default('none'),
  /** The activity this step trains for review (D4); a completed promotable step may become a task. */
  promote: z.boolean().default(false),
  item_key: z.string().optional(),
  introduces: z.array(z.object({ item_key: nonEmpty, label: nonEmpty }).strict()).optional(),
  label: z.string().optional(),
  teacher_cue: z.string().optional(),
  line_labels: z.record(z.string(), z.object({ mode: z.enum(['sung', 'spoken']).optional(), note: z.string().optional() }).strict()).optional(),
  /** Scored checkpoint step (single attempt, server-only). */
  scored: z.boolean().default(false),
  critical: z.boolean().default(false),
}).strict();
export type StepInput = z.infer<typeof stepSchema>;

export const lessonAssessmentSchema = z.object({
  components: z.array(z.object({ id: nonEmpty, steps: z.array(sourceKey).min(1).optional(), conversation: sourceKey.optional(), weight: z.number().min(0).max(100) }).strict()
    .refine((c) => !!c.steps !== !!c.conversation, 'a component has steps or a conversation')).min(1),
  pass: z.object({ can_do_min: z.number().int().min(0).max(3), other_items_min_percent: z.number().min(0).max(100), critical_steps: z.array(sourceKey) }).strict(),
}).strict();

export const lessonResultsSchema = z.object({
  mastered: z.object({}).passthrough(),
  passed: z.object({}).passthrough(),
  passed_provisional: z.object({}).passthrough().optional(),
  not_yet: z.object({}).passthrough(),
}).strict();

export const mediaSourceSchema = z.object({
  model: z.enum(['Movie', 'YouTubeVideo', 'NovelChapter']),
  /** How the importer finds the source in the database. */
  match: z.object({ title: nonEmpty, year: z.number().int().optional(), youtube_id: z.string().optional() }).strict(),
  id: z.string().optional(),
}).strict();

/** The source lines a media lesson uses: segment number → text and time, matched to stored cues. */
export const sourceSegmentSchema = z.object({ segment: z.number().int().min(0), text: nonEmpty, start: z.number(), end: z.number(), mode: z.enum(['sung', 'spoken']).optional(), note: z.string().optional(), meanings: z.record(languageCode, z.string()).optional() }).strict();

export const lessonSchema = z.object({
  key: sourceKey,
  kind: z.enum(['lesson', 'checkpoint', 'media']),
  language: languageCode,
  title: nonEmpty,
  context: z.discriminatedUnion('kind', [
    z.object({ kind: z.literal('course'), unit: sourceKey, position: z.number().int().min(0) }).strict(),
    z.object({ kind: z.literal('media'), source: mediaSourceSchema, position: z.number().int().min(0), window: z.object({ start: z.number(), end: z.number() }).strict().optional(), segments: z.array(sourceSegmentSchema).default([]) }).strict(),
  ]),
  meta: z.object({
    description: z.string().optional(), learner_promise: z.string().optional(), micro_objective: z.string().optional(),
    estimated_minutes: z.number().optional(), support_range: z.array(z.string()).optional(),
    target_language: z.object({ core: z.array(z.string()), exposure: z.array(z.string()) }).strict().optional(),
    recycled_language: z.array(z.string()).optional(),
    completion: z.object({}).passthrough().optional(),
    explanation: z.string().optional(), cast: z.record(z.string(), z.string()).optional(),
  }).strict().default({}),
  stages: z.array(z.object({ key: nonEmpty, title: nonEmpty, subtitle: z.string().optional(), next_label: z.string().optional() }).strict()).default([]),
  steps: z.array(stepSchema).min(1),
  assessment: lessonAssessmentSchema.optional(),
  results: lessonResultsSchema.optional(),
  status: contentStatus.default('published'),
}).strict().superRefine((l, ctx) => {
  const keys = new Set<string>();
  for (const [i, s] of l.steps.entries()) {
    if (keys.has(s.key)) ctx.addIssue({ code: 'custom', path: ['steps', i, 'key'], message: `duplicate step key ${s.key}` });
    keys.add(s.key);
  }
  const stages = new Set(l.stages.map((s) => s.key));
  for (const [i, s] of l.steps.entries()) {
    if (s.stage && !stages.has(s.stage)) ctx.addIssue({ code: 'custom', path: ['steps', i, 'stage'], message: `unknown stage ${s.stage}` });
    if (l.stages.length && !s.stage) ctx.addIssue({ code: 'custom', path: ['steps', i, 'stage'], message: 'a staged lesson needs a stage on every step' });
    for (const dep of [s.retry_for, s.after_success_of]) if (dep && !keys.has(dep)) ctx.addIssue({ code: 'custom', path: ['steps', i], message: `unknown step ${dep}` });
  }
  if (l.kind === 'checkpoint' && !l.assessment) ctx.addIssue({ code: 'custom', path: ['assessment'], message: 'a checkpoint needs an assessment' });
  for (const c of l.assessment?.components ?? []) for (const k of c.steps ?? []) if (!keys.has(k)) ctx.addIssue({ code: 'custom', path: ['assessment'], message: `unknown step ${k}` });
  for (const k of l.assessment?.pass.critical_steps ?? []) if (!keys.has(k)) ctx.addIssue({ code: 'custom', path: ['assessment'], message: `unknown critical step ${k}` });
  if ((l.kind === 'media') !== (l.context.kind === 'media')) ctx.addIssue({ code: 'custom', path: ['context'], message: 'media lessons and only media lessons attach to a media source' });
});
export type LessonInput = z.infer<typeof lessonSchema>;

// ------------------------------------------------------------------------------ Course and Unit
export const unitSchema = z.object({
  key: sourceKey,
  position: z.number().int().min(0),
  title: nonEmpty,
  can_do: z.string().optional(),
  learner_goal: z.string().optional(),
  characters: z.array(z.object({ id: nonEmpty, name: nonEmpty, visual_brief: z.string().optional(), voice_brief: z.string().optional(), reference_image: z.string().nullable().optional() }).strict()).default([]),
  completion: z.object({}).passthrough().optional(),
  status: contentStatus.default('published'),
}).strict();

export const courseSchema = z.object({
  key: sourceKey,
  language: languageCode,
  level: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
  title: nonEmpty,
  status: contentStatus.default('published'),
}).strict();

// ---------------------------------------------------------------------------------- file formats
export const COURSE_FILE_FORMAT = 'lc-course/1';
export const LESSON_FILE_FORMAT = 'lc-lesson/1';

/** A course and its units (one file per course). */
export const courseFileSchema = z.object({
  format: z.literal(COURSE_FILE_FORMAT),
  source: z.object({ files: z.array(z.string()), converter: z.string().optional() }).strict().optional(),
  course: courseSchema,
  units: z.array(unitSchema).min(1),
}).strict().refine((f) => new Set(f.units.map((u) => u.key)).size === f.units.length, 'unit keys must be unique');

/** One lesson with the items and notes it introduces (items and notes are reusable by key from any lesson). */
export const lessonFileSchema = z.object({
  format: z.literal(LESSON_FILE_FORMAT),
  source: z.object({ files: z.array(z.string()), converter: z.string().optional() }).strict().optional(),
  lesson: lessonSchema,
  items: z.array(itemSchema).default([]),
  notes: z.array(noteSchema).default([]),
}).strict().superRefine((f, ctx) => {
  const itemKeys = new Set(f.items.map((i) => i.key));
  const noteKeys = new Set(f.notes.map((n) => n.key));
  if (itemKeys.size !== f.items.length) ctx.addIssue({ code: 'custom', path: ['items'], message: 'item keys must be unique in a file' });
  if (noteKeys.size !== f.notes.length) ctx.addIssue({ code: 'custom', path: ['notes'], message: 'note keys must be unique in a file' });
});
export type LessonFile = z.infer<typeof lessonFileSchema>;
export type CourseFile = z.infer<typeof courseFileSchema>;
