// Item content per activity (TARGET_ARCHITECTURE.md §2.3): the storage and authoring shape of every
// authored activity, validated by the activity's own schema. Choice options, tiles, tokens, dialogue
// lines and conversation turns carry stable authored ids; nothing is positional.
import { z } from 'zod';
import { EVALUATION_CLASSES } from '../contracts';
import { parsePattern } from '../shared/answerPattern';

const nonEmpty = z.string().trim().min(1);
/** A stable authored id inside one item (option, tile, token, line, turn, branch, variant). */
export const localId = z.string().regex(/^[a-z0-9][a-z0-9_.-]{0,62}$/i, 'ids are letters, digits, _ . -');
/** Rich text is sanitized HTML (rendered as HTML, never as Markdown). */
export const richText = z.string();

/** A string that compiles as a JavaScript regular expression (case-insensitive use). */
export const regexString = z.string().min(1).refine((s) => {
  try {
    new RegExp(s, 'iu');
    return true;
  } catch {
    return false;
  }
}, 'not a valid regular expression');

const uniqueIds = <T extends { id: string }>(list: T[]) => new Set(list.map((x) => x.id)).size === list.length;

/** A line voiced by the course TTS: the text and the speaking character. */
export const ttsAudioSchema = z.object({ text: nonEmpty, speaker: z.string().regex(/^[a-z][a-z0-9_]*$/) }).strict();
/** Audio from a stored media file, or a course TTS line. */
export const audioSchema = z.union([ttsAudioSchema, z.object({ media_id: z.string().min(1) }).strict()]);
export const imageSchema = z.object({ id: nonEmpty, aspect: z.enum(['3:2', '1:1']), brief: nonEmpty, characters: z.array(z.string()).default([]), media_id: z.string().optional() }).strict();

/** A canonical dictionary entry a lesson teaches. `id` is set by the importer from `text` (+ `sense`). */
export const dictionaryRefSchema = z.object({
  kind: z.enum(['word', 'sentence']),
  text: nonEmpty,
  /** Disambiguates a homograph or a sentence sense; the importer never merges different senses. */
  sense: z.string().optional(),
  /** Words: the word type (by name) when the text alone matches entries of several types. */
  pos: z.string().optional(),
  /** Words: the dictionary headword when the taught text is an inflected form ("parents" → "parent"). */
  lemma: z.string().optional(),
  id: z.string().optional(),
}).strict();

/** An authored answer pattern (`answerPattern` syntax); one that doesn't parse is rejected here, not at answer time. */
export const answerPatternString = nonEmpty.superRefine((p, ctx) => {
  try {
    parsePattern(p);
  } catch (e) {
    ctx.addIssue({ code: 'custom', message: `invalid answer pattern: ${e instanceof Error ? e.message : String(e)}` });
  }
});

export const nearMissSchema = z.object({ pattern: answerPatternString, feedback: z.string() }).strict();

/** Authored answer patterns in the `answerPattern` syntax: (a|b), [optional], {slot}. */
const answerFields = {
  accepted: z.array(answerPatternString).min(1),
  near_misses: z.array(nearMissSchema).default([]),
  feedback_no_match: z.string().optional(),
  contraction_sensitive: z.boolean().optional(),
};

export const supportSchema = z.object({ kind: z.enum(['frame', 'keywords', 'options', 'hint', 'model']), text: nonEmpty }).strict();

/** A required fact for constrained writing (§8.7): a bound clause pattern, never a bare keyword. */
export const evidenceElementSchema = z.object({ id: localId, label: nonEmpty, pattern: regexString, definitive: z.boolean().optional(), allow_negation: z.boolean().optional() }).strict();
export const evidenceSetSchema = z.object({
  version: z.number().int().min(1),
  required: z.array(evidenceElementSchema).min(1),
  contradictions: z.array(evidenceElementSchema).default([]),
  /** Approved only when its adversarial suite passes and the owner signs it off (§8.7). */
  approved: z.boolean(),
}).strict();

/**
 * Assessment metadata for a scored item (§8.7). A scored constrained item needs an approved evidence set;
 * a scored open item needs `human_review` or is published unscored.
 */
export const assessmentSchema = z.object({
  scored: z.boolean(),
  critical: z.boolean().default(false),
  evaluation_class: z.enum(EVALUATION_CLASSES),
  evidence: evidenceSetSchema.optional(),
}).strict().refine((a) => !a.scored || a.evaluation_class !== 'constrained' || (a.evidence?.approved ?? false), {
  message: 'a scored constrained item needs an approved evidence set',
});

export const optionSchema = z.object({ id: localId, text: nonEmpty, correct: z.boolean().default(false), feedback: z.string().optional() }).strict();
export const tileSchema = z.object({ id: localId, text: nonEmpty }).strict();
export const dialogueLineSchema = z.object({ id: localId, speaker: nonEmpty, text: nonEmpty, audio: ttsAudioSchema.optional(), highlight: z.array(z.string()).optional() }).strict();
const stimulusSchema = z.object({ text: z.string().optional(), audio: audioSchema.optional() }).strict()
  .refine((s) => !!(s.text || s.audio), 'a stimulus needs text or audio');

// ------------------------------------------------------------------------------------ presentation
export const coverContentSchema = z.object({ eyebrow: z.string().optional(), title: nonEmpty, subtitle: z.string().optional(), body: z.string().optional(), image: imageSchema.optional(), features: z.array(nonEmpty).max(3).optional() }).strict();
export const sceneContentSchema = z.object({ eyebrow: z.string().optional(), title: nonEmpty, context: nonEmpty, image: imageSchema.optional(), lines: z.array(dialogueLineSchema).default([]) }).strict()
  .refine((s) => uniqueIds(s.lines), 'line ids must be unique');

const exampleSchema = z.object({ id: localId, text: nonEmpty, audio: ttsAudioSchema.optional(), highlight: z.array(z.string()).optional(), label: z.string().optional() }).strict();
export const teachItemContentSchema = z.discriminatedUnion('variant', [
  z.object({ variant: z.literal('single'), label: z.string().optional(), target: dictionaryRefSchema, audio: ttsAudioSchema.optional(), meaning: z.string().optional(), example: exampleSchema.optional(), note: z.string().optional(), image: imageSchema.optional() }).strict(),
  z.object({ variant: z.literal('set'), title: nonEmpty, entries: z.array(z.object({ id: localId, target: dictionaryRefSchema, audio: ttsAudioSchema.optional() }).strict()).min(1).max(8), note: z.string().optional(), image: imageSchema.optional() }).strict(),
  z.object({ variant: z.literal('pronunciation_model'), title: nonEmpty, instruction: nonEmpty, model: z.object({ text: nonEmpty, audio: ttsAudioSchema }).strict(), focus: z.object({ kind: nonEmpty, marked_text: nonEmpty }).strict(), tip: nonEmpty }).strict(),
]);

const checkSchema = z.object({ prompt: nonEmpty, stimulus: stimulusSchema.optional(), options: z.array(optionSchema).min(2).max(4) }).strict()
  .refine((c) => c.options.filter((o) => o.correct).length === 1, 'exactly one correct option')
  .refine((c) => uniqueIds(c.options), 'option ids must be unique');
export const noticeContentSchema = z.object({
  variant: z.enum(['note', 'contrast']),
  title: nonEmpty,
  explanation: richText.optional(),
  examples: z.array(exampleSchema).max(4).default([]),
  note: z.string().optional(),
  /** A reusable explanation (Note) shown instead of, or before, the inline explanation. */
  note_ref: z.object({ key: nonEmpty, id: z.string().optional() }).strict().optional(),
  check: checkSchema.optional(),
  image: imageSchema.optional(),
}).strict().refine((n) => !!(n.explanation || n.note_ref || n.examples.length), 'a notice needs an explanation, a note or examples');

export const modelDialogueContentSchema = z.object({ title: nonEmpty, instruction: z.string().optional(), image: imageSchema.optional(), lines: z.array(dialogueLineSchema).min(2) }).strict()
  .refine((d) => uniqueIds(d.lines), 'line ids must be unique');
export const conversationBriefContentSchema = z.object({ title: nonEmpty, conversation: z.object({ key: nonEmpty, id: z.string().optional() }).strict(), useful_language: z.array(nonEmpty).default([]) }).strict();
/** Watching or reading a stretch of the source with scaffolding; the lines come from the lesson step. */
export const mediaExploreContentSchema = z.object({ label: z.string().optional(), prompt: z.string().optional(), subtitles: z.enum(['shown', 'after_first_listen', 'hidden']).default('shown') }).strict();

// ---------------------------------------------------------------------------------------- practice
export const choiceQuestionContentSchema = z.object({
  situation: z.string().optional(),
  prompt: nonEmpty,
  stimulus: stimulusSchema.optional(),
  context_lines: z.array(z.string()).optional(),
  options: z.array(optionSchema).min(2).max(6),
  explanation: z.string().optional(),
  transcript_after: z.boolean().optional(),
  max_replays: z.number().int().min(0).nullable().optional(),
}).strict()
  // Usually one; a reflection question ("which did you do?") may accept several.
  .refine((c) => c.options.some((o) => o.correct), 'at least one correct option')
  .refine((c) => uniqueIds(c.options), 'option ids must be unique');

export const arrangeContentSchema = z.object({
  situation: z.string().optional(),
  prompt: nonEmpty,
  tiles: z.array(tileSchema).min(2),
  correct_orders: z.array(z.array(localId).min(2)).min(1),
  distractors: z.array(localId).default([]),
  feedback_correct: z.string().optional(),
  feedback_incorrect: z.string().optional(),
  stage_labels: z.array(z.string()).optional(),
  explanation: z.string().optional(),
}).strict()
  .refine((a) => uniqueIds(a.tiles), 'tile ids must be unique')
  .refine((a) => a.correct_orders.every((o) => o.every((id) => a.tiles.some((t) => t.id === id))), 'orders use tile ids');

export const clozeContentSchema = z.object({
  situation: z.string().optional(),
  prompt: z.string().optional(),
  /** The sentence with gaps (`___`). */
  frame: z.string().refine((f) => /_{3,}/.test(f), 'the frame needs at least one ___ gap'),
  ...answerFields,
  stimulus: stimulusSchema.optional(),
  bank: z.array(nonEmpty).optional(),
  support: supportSchema.optional(),
  explanation: z.string().optional(),
  secondary_text: z.string().optional(),
  feedback_success: z.string().optional(),
  allow_retry: z.boolean().default(true),
}).strict();

export const dictationContentSchema = z.object({
  prompt: z.string().optional(),
  stimulus: z.object({ audio: audioSchema, text: z.string().optional() }).strict(),
  ...answerFields,
  support: supportSchema.optional(),
  feedback_success: z.string().optional(),
  allow_retry: z.boolean().default(true),
}).strict();

export const transformContentSchema = z.discriminatedUnion('mode', [
  z.object({ mode: z.literal('grammar'), base: nonEmpty, instruction: nonEmpty, ...answerFields, explanation: z.string().optional() }).strict(),
  z.object({ mode: z.literal('format'), title: z.string().optional(), prompt: nonEmpty, support: supportSchema.optional(), ...answerFields, feedback_success: z.string().optional(), allow_retry: z.boolean().default(true) }).strict(),
]);

export const errorSpotContentSchema = z.object({ tokens: z.array(tileSchema).min(2), wrong_token_id: localId, correction: z.string().optional(), explanation: z.string().optional() }).strict()
  .refine((e) => e.tokens.some((t) => t.id === e.wrong_token_id), 'the wrong token must be one of the tokens');

/** One review variant of a production item (rotates inside the one review task). */
export const reviewVariantSchema = z.object({ id: localId, situation: z.string().optional(), prompt: z.string().optional(), answer: nonEmpty, accepted_answers: z.array(nonEmpty).default([]) }).strict()
  .refine((v) => !!(v.prompt || v.situation), 'a review variant needs a prompt or a situation');

export const targetEvidenceSchema = z.object({ id: localId, item_key: z.string().nullable().default(null), pattern: regexString, label: z.string().nullable().default(null), optional: z.boolean().optional() }).strict();

/**
 * Speaking or writing in response to a situation (course speaking and production screens, film-lesson
 * free responses). Authored patterns (`accepted`) and/or plain model answers (`models`).
 */
export const guidedResponseContentSchema = z.object({
  title: z.string().optional(),
  situation: z.string().optional(),
  prompt: z.string().optional(),
  narration: z.string().optional(),
  line: z.object({ speaker: nonEmpty, text: nonEmpty, audio: audioSchema.optional() }).strict().optional(),
  followup: z.object({ speaker: nonEmpty, text: nonEmpty, audio: audioSchema.optional() }).strict().optional(),
  partner_audio: ttsAudioSchema.optional(),
  support: supportSchema.optional(),
  secondary_text: z.string().optional(),
  hint: z.string().optional(),
  accepted: z.array(answerPatternString).optional(),
  near_misses: z.array(nearMissSchema).default([]),
  models: z.array(nonEmpty).optional(),
  feedback_success: z.string().optional(),
  feedback_no_match: z.string().optional(),
  contraction_sensitive: z.boolean().optional(),
  explanation: z.string().optional(),
  target_evidence: z.array(targetEvidenceSchema).default([]),
  review_variants: z.array(reviewVariantSchema).default([]),
  text_fallback: z.boolean().default(true),
  allow_retry: z.boolean().default(true),
  role_switch: z.string().optional(),
}).strict()
  .refine((g) => !!(g.prompt || g.situation || g.line || g.narration), 'needs a prompt, situation, line or narration')
  .refine((g) => !!(g.accepted?.length || g.models?.length), 'needs accepted patterns or model answers');

export const pronounceContentSchema = z.object({
  title: nonEmpty, instruction: nonEmpty, model: z.object({ text: nonEmpty, audio: audioSchema }).strict(),
  /** The dictionary entry being pronounced: review tasks are keyed to it, never to the item (no duplicates across lessons). */
  target: dictionaryRefSchema.optional(),
  focus: z.object({ kind: nonEmpty, marked_text: nonEmpty }).strict().optional(), tip: z.string().optional(),
  ...answerFields, feedback_clear: z.string().optional(),
}).strict();

const characterTurnSchema = z.object({ id: localId, speaker: nonEmpty, text: nonEmpty, audio: ttsAudioSchema.nullable().optional(), move: z.string().optional() }).strict();
const learnerTurnSchema = z.object({
  id: localId,
  learner: z.object({
    move: z.string().optional(), required: z.boolean(), ...answerFields,
    branches: z.array(z.object({ id: localId, if_matches: answerPatternString, insert_turns: z.array(characterTurnSchema).min(1) }).strict()).default([]),
  }).strict(),
}).strict();
export const conversationContentSchema = z.object({
  title: z.string().optional(),
  situation: nonEmpty,
  goal: z.string().optional(),
  learner_role: z.string().optional(),
  band: z.string().optional(),
  register: z.enum(['du', 'Sie']).optional(),
  characters: z.array(z.object({ id: nonEmpty, role: z.string() }).strict()).default([]),
  support_level: z.string().optional(),
  phrase_bank: z.array(z.string()).default([]),
  turns: z.array(z.union([learnerTurnSchema, characterTurnSchema])).min(2),
  allowed_language: z.array(z.string()).optional(),
  forbidden_topics: z.array(z.string()).optional(),
  off_script: z.array(z.object({ when: nonEmpty, response: nonEmpty }).strict()).optional(),
  success_criteria: z.array(z.string()).optional(),
  not_required: z.array(z.string()).optional(),
  can_do_rubric: z.record(z.string(), z.string()).optional(),
  feedback_success: z.string().optional(),
  feedback_examples: z.object({}).passthrough().optional(),
  retry_variation: z.object({}).passthrough().nullable().optional(),
  text_fallback: z.boolean().default(true),
  allow_retry: z.boolean().default(true),
}).strict().refine((c) => uniqueIds(c.turns), 'turn ids must be unique')
  .refine((c) => c.turns.some((t) => 'learner' in t), 'a conversation needs a learner turn');

export const customQaContentSchema = z.object({ question: nonEmpty, answer: nonEmpty, accepted_answers: z.array(nonEmpty).default([]), note: z.string().optional() });
export const formDrillContentSchema = z.object({ word_id: nonEmpty, feature: nonEmpty, expected: nonEmpty, accepted: z.array(nonEmpty).default([]) });
export const shadowContentSchema = z.object({ prompt: z.string().optional() }).strict();
export const writeExampleContentSchema = z.object({ word_id: nonEmpty });
/** Activities whose content is a dictionary entry or a line, never an authored item. */
export const lexicalContentSchema = z.never();
export const deferredContentSchema = z.never();

/** Item content schema by activity (and variant where the variant changes the shape). */
export const ITEM_CONTENT_SCHEMAS: Readonly<Record<string, z.ZodType>> = {
  cover: coverContentSchema,
  scene: sceneContentSchema,
  teach_item: teachItemContentSchema,
  notice: noticeContentSchema,
  model_dialogue: modelDialogueContentSchema,
  conversation_brief: conversationBriefContentSchema,
  media_explore: mediaExploreContentSchema,
  choice_question: choiceQuestionContentSchema,
  arrange: arrangeContentSchema,
  cloze: clozeContentSchema,
  dictation: dictationContentSchema,
  transform: transformContentSchema,
  error_spot: errorSpotContentSchema,
  guided_response: guidedResponseContentSchema,
  pronounce: pronounceContentSchema,
  conversation: conversationContentSchema,
  shadow: shadowContentSchema,
};
