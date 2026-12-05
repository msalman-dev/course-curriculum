import fs from 'fs';
import path from 'path';
import Joi from 'joi';
import { expandPattern, matchPattern, MatchOptions, modelAnswers, normalizeAnswer, parsePattern, PatternSyntaxError, SLOT_NAMES, slotSamples } from './answerPattern';
import { ContentLanguage, contentLanguageOf, LANGUAGE_PROFILES, runtimeLanguageOf } from './contentLanguage';
import { hasVoice } from './lessonAudio';
import { germanCastMember } from './courseCast';

// A scripted line saying back what an earlier learner turn captured: {learner_name}, {learner_place}, {learner_language}.
const LEARNER_PLACEHOLDER = new RegExp(`\\{learner_(${SLOT_NAMES.join('|')})\\}`, 'g');
const LEARNER_PLACEHOLDER_LIST = SLOT_NAMES.map((s) => `{learner_${s}}`).join(', ');
// Any slot placeholder, removed before the Markdown check so "{learner_email}" isn't read as italics.
const SLOT_PLACEHOLDER = new RegExp(`\\{(?:learner_)?(?:${SLOT_NAMES.join('|')})\\}`, 'g');
import {
  CEFR_LEVELS,
  LC_ANSWER_SCREEN_TYPES,
  LC_CHAPTER_SCHEMA_VERSION,
  LC_LESSON_SCHEMA_VERSION,
  LC_SCREEN_TYPES,
  LcChapter,
  LcLesson,
  LcScreenType,
  NARRATOR,
  ALL_PRONUNCIATION_FOCUS_KINDS,
  PRONUNCIATION_FOCUS_KINDS_BY_LANGUAGE,
  REGISTERS,
  SUPPORT_LEVELS,
} from './lcContent.types';

// Validates authored course content (lc-chapter / lc-lesson JSON) in two passes:
//   1. structure — Joi schemas per file and per screen type (unknown fields are errors,
//      so schema drift in generated content is caught immediately);
//   2. semantics — cross-references, cast, answer patterns, checkpoint scoring, hygiene.
// Semantic checks only run on a file once its structure is valid.

export type IssueLevel = 'error' | 'warning';

export interface ContentIssue {
  level: IssueLevel;
  file: string;
  path: string;
  message: string;
}

export interface LoadedFile<T> {
  file: string;
  data: T;
}

export interface ContentReport {
  issues: ContentIssue[];
  chapter: LoadedFile<LcChapter> | null;
  lessons: LoadedFile<LcLesson>[];
}

export const hasErrors = (issues: ContentIssue[]): boolean => issues.some((i) => i.level === 'error');

// ─── Structure ───────────────────────────────────────────────────────────────

const text = Joi.string().trim().min(1);
const nullableText = text.allow(null);
const speakerId = Joi.string().pattern(/^[a-z][a-z0-9_]*$/, 'lowercase character id');
const supportLevel = Joi.string().valid(...SUPPORT_LEVELS);
// English ids are unprefixed (A1-C01); other content languages prefix them (DE-A1-C01). The
// prefix is the content language, see contentLanguage.ts.
const ID_PREFIX = `(?:${Object.values(LANGUAGE_PROFILES).map((l) => l.idPrefix).filter(Boolean).join('|')})?`;
const IMAGE_PREFIX = `(?:${Object.values(LANGUAGE_PROFILES).map((l) => l.idPrefix.toLowerCase()).filter(Boolean).join('|')})?`;
const idPattern = (body: string): RegExp => new RegExp(`^${ID_PREFIX}${body}$`);
// The CEFR band (A1…C2) opens every id: "A1-C01", "B1-C01-L01".
const chapterId = Joi.string().pattern(idPattern('[ABC]\\d-C\\d{2}'), 'chapter id like A1-C01, B1-C01 or DE-A1-C01');
const lessonId = Joi.string().pattern(idPattern('[ABC]\\d-C\\d{2}-L\\d{2}'), 'lesson id like A1-C01-L01 or DE-A1-C01-L01');
// A trailing letter marks a screen inserted later (A1-C03-L03-S02A) without renumbering the rest.
const screenId = Joi.string().pattern(idPattern('[ABC]\\d-C\\d{2}-L\\d{2}-S\\d{2}[A-Z]?'), 'screen id like A1-C01-L01-S01 or DE-A1-C01-L01-S01 (or S01A for an inserted screen)');
const scenarioId = Joi.string().pattern(idPattern('[ABC]\\d-C\\d{2}-AI-\\d{2}'), 'scenario id like A1-C01-AI-01 or DE-A1-C01-AI-01');

const audio = Joi.object({ text: text.required(), speaker: speakerId.required() });
const textWithAudio = Joi.object({ text: text.required(), audio: audio.required() });
const image = Joi.object({
  id: Joi.string().pattern(new RegExp(`^${IMAGE_PREFIX}[abc]\\d-c\\d{2}-l\\d{2}-s\\d{2}-[a-z0-9-]+$`), 'image id like a1-c01-l01-s01-hero or de-a1-c01-l01-s01-hero').required(),
  aspect: Joi.string().valid('3:2', '1:1').required(),
  brief: text.required(),
  characters: Joi.array().items(speakerId).required(),
});
const option = Joi.object({ text: text.required(), correct: Joi.boolean().required(), feedback: text.required() });
const stimulus = Joi.object({ text, audio }).xor('text', 'audio');
const embeddedCheck = Joi.object({
  prompt: text.required(),
  stimulus: stimulus.allow(null),
  options: Joi.array().items(option).min(2).max(4).required(),
});
const support = Joi.object({ kind: Joi.string().valid('frame', 'keywords', 'none').required(), text: nullableText.required() });
const answerFields = {
  accepted: Joi.array().items(text).min(1).required(),
  near_misses: Joi.array().items(Joi.object({ pattern: text.required(), feedback: text.required() })).min(1).required(),
  feedback_no_match: text.required(),
  contraction_sensitive: Joi.boolean(),
};
const dialogueLine = Joi.object({ speaker: speakerId.required(), text: text.required(), audio: audio.required(), highlight: Joi.array().items(text) });

const characterTurn = Joi.object({ speaker: speakerId.required(), text: text.required(), audio: audio.allow(null).required(), move: text });
const learnerTurn = Joi.object({
  learner: Joi.object({
    move: text,
    required: Joi.boolean().required(),
    ...answerFields,
    branches: Joi.array().items(Joi.object({ if_matches: text.required(), insert_turns: Joi.array().items(characterTurn).min(1).required() })),
  }).required(),
});
const scriptedTurn = Joi.alternatives().conditional(Joi.object({ learner: Joi.exist() }).unknown(), {
  then: learnerTurn,
  otherwise: characterTurn,
});

const COMMON_SCREEN_FIELDS = {
  id: screenId.required(),
  type: Joi.string().valid(...LC_SCREEN_TYPES).required(),
  activity_type: Joi.string().pattern(/^AT-\d{2}$/, 'activity type like AT-13').allow(null).required(),
  support_level: supportLevel.allow(null).required(),
  scored: Joi.boolean().required(),
  critical: Joi.boolean().required(),
  cta: text.required(),
  authoring_note: text,
};

const SCREEN_FIELDS: Record<LcScreenType, Joi.PartialSchemaMap> = {
  lesson_opening: { eyebrow: nullableText, title: text.required(), subtitle: text.required(), image: image.allow(null).required(), features: Joi.array().items(text).max(3) },
  situation: { eyebrow: nullableText, title: text.required(), context: text.required(), image: image.allow(null).required(), lines: Joi.array().items(dialogueLine) },
  language_card: { label: nullableText, target: textWithAudio.required(), meaning: text.required(), example: textWithAudio.allow(null), note: nullableText, image: image.allow(null) },
  // Usually a pair ("Hello" / "Hi"), but a set such as the numbers 0-5 is a legitimate use.
  phrase_set: { title: text.required(), phrases: Joi.array().items(textWithAudio).min(1).max(8).required(), note: nullableText, image: image.allow(null) },
  // Two forms side by side; `label` names a side ("Maya" / "Leo").
  comparison: { title: text.required(), items: Joi.array().items(textWithAudio.keys({ label: nullableText })).length(2).required(), note: nullableText, check: embeddedCheck.allow(null) },
  dialogue: { title: text.required(), instruction: nullableText, image: image.allow(null), lines: Joi.array().items(dialogueLine).min(2).required() },
  notice: {
    title: text.required(),
    explanation: text.required(),
    examples: Joi.array().items(textWithAudio.keys({ highlight: Joi.array().items(text) })).min(1).max(4).required(),
    check: embeddedCheck.allow(null),
    image: image.allow(null),
  },
  pronunciation: {
    title: text.required(),
    instruction: text.required(),
    model: textWithAudio.required(),
    focus: Joi.object({ kind: Joi.string().valid(...ALL_PRONUNCIATION_FOCUS_KINDS).required(), marked_text: text.required() }).required(),
    tip: text.required(),
    record: Joi.boolean().required(),
    feedback_clear: text.required(),
    ...answerFields,
  },
  choice: {
    prompt: text.required(),
    stimulus: stimulus.allow(null),
    context_lines: Joi.array().items(text),
    options: Joi.array().items(option).min(2).max(4).required(),
    transcript_after: Joi.boolean(),
    max_replays: Joi.number().integer().min(0).allow(null),
  },
  reorder: {
    prompt: text.required(),
    mode: Joi.string().valid('words', 'turns').required(),
    items: Joi.array().items(text).min(2).required(),
    correct_orders: Joi.array().items(Joi.array().items(text).min(2)).min(1).required(),
    feedback_correct: text.required(),
    feedback_incorrect: text.required(),
    stage_labels: Joi.array().items(text),
  },
  speaking: {
    title: text.required(),
    situation: nullableText,
    partner: Joi.object({ audio: audio.required() }).allow(null),
    prompt: text.required(),
    support: support.allow(null),
    secondary_text: nullableText,
    feedback_success: text.required(),
    allow_retry: Joi.boolean().required(),
    text_fallback: Joi.boolean().required(),
    ...answerFields,
  },
  text_input: {
    title: text.required(),
    prompt: text.required(),
    // A dictation-style typed answer ("type the number you hear") needs something to listen to.
    stimulus: stimulus.allow(null),
    support: support.allow(null),
    secondary_text: nullableText,
    feedback_success: text.required(),
    allow_retry: Joi.boolean().required(),
    ...answerFields,
  },
  guided_exchange: {
    title: nullableText,
    situation: text.required(),
    goal: text.required(),
    phrase_bank: Joi.array().items(text),
    turns: Joi.array().items(scriptedTurn).min(2).required(),
    feedback_success: text,
    text_fallback: Joi.boolean(),
    allow_retry: Joi.boolean(),
    register: Joi.string().valid(...REGISTERS),
  },
  recap: { title: text.required(), items: Joi.array().items(text).min(1).max(6).required() },
  ai_setup: { title: text.required(), scenario_id: scenarioId.required(), useful_language: Joi.array().items(text).required() },
  ai_conversation: { scenario_id: scenarioId.required() },
  checkpoint_intro: { title: text.required(), subtitle: nullableText, body: nullableText, image: image.allow(null) },
};

const SCREEN_SCHEMAS = Object.fromEntries(
  LC_SCREEN_TYPES.map((type) => [type, Joi.object({ ...COMMON_SCREEN_FIELDS, ...SCREEN_FIELDS[type] })])
) as Record<LcScreenType, Joi.ObjectSchema>;

const scenarioSchema = Joi.object({
  id: scenarioId.required(),
  mode: Joi.string().valid('practice', 'checkpoint').required(),
  register: Joi.string().valid(...REGISTERS),
  band: text.required(),
  title: text.required(),
  situation: text.required(),
  learner_role: text.required(),
  goal: text.required(),
  // Usually one or two partners; the Chapter 28 mission runs through four encounters in a row.
  characters: Joi.array().items(Joi.object({ id: speakerId.required(), role: text.required() })).min(1).max(4).required(),
  support_level: supportLevel.required(),
  allowed_language: Joi.array().items(text).min(1).required(),
  forbidden_topics: Joi.array().items(text).required(),
  turns: Joi.array().items(scriptedTurn).min(2).required(),
  off_script: Joi.array().items(Joi.object({ when: text.required(), response: text.required() })).required(),
  success_criteria: Joi.array().items(text).min(1).required(),
  not_required: Joi.array().items(text),
  can_do_rubric: Joi.object({ 0: text.required(), 1: text.required(), 2: text.required(), 3: text.required() }).when('mode', {
    is: 'checkpoint',
    then: Joi.required(),
  }),
  feedback_success: text,
  feedback_examples: Joi.object({
    strength: Joi.array().items(text).min(1).required(),
    improvement: Joi.array().items(Joi.object({ when: text.required(), text: text.required() })).min(1).required(),
  }).required(),
  retry_variation: Joi.object().unknown(true).allow(null),
});

const scoringSchema = Joi.object({
  components: Joi.array()
    .items(
      Joi.object({ id: text.required(), screens: Joi.array().items(screenId).min(1), scenario_id: scenarioId, weight: Joi.number().min(0).max(100).required() }).xor(
        'screens',
        'scenario_id'
      )
    )
    .min(1)
    .required(),
  pass: Joi.object({
    can_do_min: Joi.number().integer().min(0).max(3).required(),
    other_items_min_percent: Joi.number().min(0).max(100).required(),
    critical_screens: Joi.array().items(screenId).required(),
  }).required(),
});

const resultsSchema = Joi.object({
  mastered: Joi.object({ title: text.required(), body: text.required() }).required(),
  passed: Joi.object({ title: text.required(), body: nullableText, can_do_list: Joi.array().items(text).min(1).required(), cta: text.required(), secondary_cta: nullableText }).required(),
  not_yet: Joi.object({
    title: text.required(),
    body: nullableText,
    retry_targets: Joi.array()
      .items(
        Joi.object({
          when: text.required(),
          // What the app checks to pick this target: a required conversation turn that needed support, or a missed critical screen.
          trigger: Joi.object({ learner_move: text, critical_screen: screenId }).xor('learner_move', 'critical_screen'),
          focus_card: nullableText,
          retry: Joi.string().valid('micro', 'part', 'full').required(),
          cta: text.required(),
        })
      )
      .min(1)
      .required(),
    secondary_cta: nullableText,
  }).required(),
});

const checkpointOnly = { is: 'checkpoint', then: Joi.required(), otherwise: Joi.forbidden() };

const lessonSchema = Joi.object({
  schema_version: Joi.string().valid(LC_LESSON_SCHEMA_VERSION).required(),
  id: lessonId.required(),
  chapter_id: chapterId.required(),
  position: Joi.number().integer().min(1).required(),
  kind: Joi.string().valid('lesson', 'checkpoint').required(),
  title: text.required(),
  learner_promise: text.required(),
  micro_objective: text.required(),
  estimated_minutes: Joi.number().integer().min(1).max(60).required(),
  support_range: Joi.array().ordered(supportLevel.required(), supportLevel.required()).length(2).required(),
  // core may be empty for a checkpoint or a lesson that only practises earlier language (see checkLessonSemantics).
  target_language: Joi.object({ core: Joi.array().items(text).required(), exposure: Joi.array().items(text).required() }).required(),
  recycled_language: Joi.array().items(text).required(),
  completion: Joi.object({
    title: text.required(),
    ability: text.required(),
    recap: Joi.array().items(text).min(1).max(5).required(),
    next_preview: nullableText.required(),
    cta: text.required(),
  }).required(),
  screens: Joi.array().items(Joi.object().unknown(true)).min(1).required(),
  ai_scenarios: Joi.array().items(scenarioSchema),
  scoring: scoringSchema.when('kind', checkpointOnly),
  results: resultsSchema.when('kind', checkpointOnly),
});

const chapterSchema = Joi.object({
  schema_version: Joi.string().valid(LC_CHAPTER_SCHEMA_VERSION).required(),
  id: chapterId.required(),
  level: Joi.string().valid(...CEFR_LEVELS).required(),
  position: Joi.number().integer().min(1).required(),
  title: text.required(),
  can_do: text.required(),
  learner_goal: text.required(),
  lessons: Joi.array().items(lessonId).min(1).unique().required(),
  characters: Joi.array()
    .items(
      Joi.object({
        id: speakerId.invalid(NARRATOR).required(),
        name: text.required(),
        visual_brief: text.required(),
        voice_brief: text.required(),
        reference_image: nullableText.required(),
      })
    )
    .unique('id')
    .required(),
  completion: Joi.object({
    title: text.required(),
    ability: text.required(),
    checklist: Joi.array().items(text).min(1).required(),
    next_preview: nullableText.required(),
    cta: text.required(),
    secondary_cta: nullableText.required(),
  }).required(),
});

const JOI_OPTIONS: Joi.ValidationOptions = { abortEarly: false, convert: false, errors: { wrap: { label: '' } } };

const formatPath = (prefix: string, segments: (string | number)[]): string =>
  segments.reduce<string>((acc, seg) => (typeof seg === 'number' ? `${acc}[${seg}]` : acc ? `${acc}.${seg}` : seg), prefix);

function structureIssues(schema: Joi.Schema, value: unknown, file: string, prefix = ''): ContentIssue[] {
  const { error } = schema.validate(value, JOI_OPTIONS);
  return (error?.details || []).map((d): ContentIssue => ({ level: 'error', file, path: formatPath(prefix, d.path), message: d.message }));
}

// ─── Semantics ───────────────────────────────────────────────────────────────

type Rec = Record<string, unknown>;
const isRecord = (v: unknown): v is Rec => typeof v === 'object' && v !== null && !Array.isArray(v);

// Keys whose string values are internal (never shown to the learner).
const INTERNAL_KEYS = new Set([
  'id', 'type', 'activity_type', 'support_level', 'speaker', 'brief', 'pattern', 'accepted', 'if_matches',
  'move', 'role', 'when', 'response', 'authoring_note', 'aspect', 'characters', 'scenario_id', 'screens',
  'critical_screens', 'band', 'mode', 'kind', 'micro_objective', 'schema_version', 'chapter_id', 'retry',
  'success_criteria', 'not_required', 'forbidden_topics', 'off_script', 'can_do_rubric',
  'visual_brief', 'voice_brief', 'reference_image', 'lessons', 'level', 'support_range', 'learner_role',
  'core', 'recycled_language', 'exposure', // target_language: authoring metadata, never served
]);

const AMERICAN_SPELLINGS: Record<string, string> = {
  color: 'colour', colors: 'colours', center: 'centre', favorite: 'favourite', organize: 'organise',
  realize: 'realise', practicing: 'practising', practiced: 'practised', theater: 'theatre', neighbor: 'neighbour',
};

const loose = (s: string): string => s.toLowerCase().replace(/[^\p{L}\p{N}' ]/gu, '').replace(/\s+/g, ' ').trim();

/**
 * The words of a line, without digits or list separators, so a number card that shows
 * "0 zero · 1 one" may be spoken as "zero, one".
 */
const spokenWords = (s: string): string => loose(s.replace(/\d+/g, ' ').replace(/[·•—–-]/g, ' '));

// Numbers and addresses are written with digits and symbols but read out in words.
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/** 26 → "twenty six", 100 → "one hundred". */
function numberWords(n: number): string {
  if (n < 20) return ONES[n] as string;
  if (n === 100) return 'one hundred';
  if (n > 100) return String(n);
  const unit = n % 10;
  return unit ? `${TENS[Math.floor(n / 10)]} ${ONES[unit]}` : (TENS[Math.floor(n / 10)] as string);
}

/** Compares spoken and written text: hyphens count as spaces, so "twenty-six" is "twenty six". */
const speech = (s: string): string => loose(s.replace(/-/g, ' '));

// German: digits are read "null eins zwei…", numbers 0–100 as one word ("fünfundzwanzig").
const GERMAN_ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const GERMAN_TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];

/** 25 → "fünfundzwanzig", 21 → "einundzwanzig", 100 → "hundert". */
function germanNumberWords(n: number): string {
  if (n < 20) return GERMAN_ONES[n] as string;
  if (n === 100) return 'hundert';
  if (n > 100) return String(n);
  const unit = n % 10;
  const tens = GERMAN_TENS[Math.floor(n / 10)] as string;
  return unit ? `${unit === 1 ? 'ein' : GERMAN_ONES[unit]}und${tens}` : tens;
}

/** Ways a German line may be read aloud: "@" as at/ät, an inner "." as Punkt, digits either way. */
function readAloudGerman(shown: string): string[] {
  const variants = [shown.replace(/@/g, ' at '), shown.replace(/@/g, ' ät ')].map((s) => s.replace(/(?<=\S)\.(?=\S)/g, ' punkt '));
  return variants.flatMap((symbols) => [
    symbols.replace(/\d/g, (d) => ` ${GERMAN_ONES[Number(d)]} `),
    symbols.replace(/\d/g, (d) => ` ${d === '2' ? 'zwo' : GERMAN_ONES[Number(d)]} `),
    symbols.replace(/\d+/g, (n) => ` ${germanNumberWords(Number(n))} `),
  ]);
}

/** Ways a written line may be read aloud: "@"/"." as at/dot, and digits either way. */
function readAloud(shown: string): string[] {
  // Only a dot inside an address is read as "dot"; a full stop ending the line is silent.
  const symbols = shown.replace(/@/g, ' at ').replace(/(?<=\S)\.(?=\S)/g, ' dot ');
  return [
    symbols.replace(/\d/g, (d) => ` ${ONES[Number(d)]} `), // digit by digit: "071" → "zero seven one"
    symbols.replace(/\d/g, (d) => ` ${d === '0' ? 'oh' : ONES[Number(d)]} `), // British phone style: "071" → "oh seven one"
    symbols.replace(/\d+/g, (n) => ` ${numberWords(Number(n))} `), // as a number: "26" → "twenty six"
  ];
}

/** Visits every value with its path and the key it sits under (array items inherit the array's key). */
function walk(value: unknown, pathSoFar: string, key: string, visit: (value: unknown, path: string, key: string, parent: Rec | null) => void, parent: Rec | null = null): void {
  visit(value, pathSoFar, key, parent);
  if (Array.isArray(value)) value.forEach((item, i) => walk(item, `${pathSoFar}[${i}]`, key, visit, parent));
  else if (isRecord(value)) for (const [k, v] of Object.entries(value)) walk(v, pathSoFar ? `${pathSoFar}.${k}` : k, k, visit, value);
}

interface Ctx {
  file: string;
  issues: ContentIssue[];
  cast: Set<string> | null; // chapter character ids; null when no chapter file was loaded
  /** Content language, from the id prefix; picks the validation profile (VALIDATION_PROFILES). */
  language: ContentLanguage;
}

/**
 * Rules that differ per content language. English keeps exactly the checks it always had; the
 * stricter rules adopted for German (canonical syllabus §4, §11–13) apply to German content only.
 */
interface ValidationProfile {
  /** Warn on American spellings (English decision D14). */
  britishSpelling: boolean;
  /** Scenarios and guided exchanges must declare register du/Sie, and model answers must fit it. */
  requireRegister: boolean;
  /** Checkpoint lessons must list recycled_language (with source-chapter tags). */
  requireRecycledLanguage: boolean;
  /** Warn when a checkpoint learner turn's model answer repeats a practice model answer. */
  checkpointReplay: boolean;
  /** Screen types that may not be authored (no renderer yet). */
  bannedScreenTypes: string[];
  /** Every cast member needs a voice of this language (no silent fallback). */
  requireVoices: boolean;
}

const VALIDATION_PROFILES: Record<ContentLanguage, ValidationProfile> = {
  en: { britishSpelling: true, requireRegister: false, requireRecycledLanguage: false, checkpointReplay: false, bannedScreenTypes: [], requireVoices: false },
  de: { britishSpelling: false, requireRegister: true, requireRecycledLanguage: true, checkpointReplay: true, bannedScreenTypes: ['recap'], requireVoices: true },
};

const profileOf = (ctx: Ctx): ValidationProfile => VALIDATION_PROFILES[ctx.language];

const report = (ctx: Ctx, level: IssueLevel, p: string, message: string): void => {
  ctx.issues.push({ level, file: ctx.file, path: p, message });
};

function checkSpeaker(ctx: Ctx, speaker: string, p: string, allowed: Set<string> | null = ctx.cast): void {
  if (speaker === NARRATOR || !allowed) return;
  if (!allowed.has(speaker)) report(ctx, 'error', p, `Unknown speaker "${speaker}" (known: ${[...allowed, NARRATOR].join(', ')})`);
}

function checkAnswerSpec(ctx: Ctx, spec: Rec, p: string): void {
  const options: MatchOptions = { contractionSensitive: spec.contraction_sensitive === true, language: ctx.language };
  const accepted = (spec.accepted as string[]).filter((pattern, i) => parses(ctx, pattern, `${p}.accepted[${i}]`, options));
  (spec.near_misses as { pattern: string }[]).forEach((nm, i) => {
    const nmPath = `${p}.near_misses[${i}]`;
    if (!parses(ctx, nm.pattern, `${nmPath}.pattern`, options)) return;
    // Two sets of slot values, so "She is from {place}." isn't reported just because the sample
    // place happens to be the accepted answer ("She is from Egypt.").
    const samples = [...expandPattern(nm.pattern, options), ...expandPattern(nm.pattern, options, 64, slotSamples(ctx.language).alt)];
    const shadowedBy = accepted.find((a) => samples.every((s) => matchPattern(a, s, options)));
    if (shadowedBy) report(ctx, 'warning', nmPath, `Never shown: every answer "${nm.pattern}" matches is already accepted by "${shadowedBy}"`);
  });
  const branches = (spec.branches as { if_matches: string }[] | undefined) || [];
  const branchPatterns = branches.filter((b, i) => parses(ctx, b.if_matches, `${p}.branches[${i}].if_matches`, options)).map((b) => b.if_matches);

  // A model answer shown in feedback (bold, ending in . ! or ?; not a "..." frame) must be an answer this screen
  // accepts; otherwise the learner is told to say something that gets marked wrong.
  const acceptedOrBranch = [...accepted, ...branchPatterns];
  const feedbacks: [string, string][] = [
    ...(spec.near_misses as { feedback: string }[]).map((nm, i): [string, string] => [`${p}.near_misses[${i}].feedback`, nm.feedback]),
    [`${p}.feedback_no_match`, spec.feedback_no_match as string],
  ];
  for (const [feedbackPath, feedback] of feedbacks) {
    for (const model of modelAnswers(feedback)) {
      if (!acceptedOrBranch.some((a) => matchPattern(a, model, options))) {
        report(ctx, 'error', feedbackPath, `Model answer "${model}" is not accepted by this screen`);
      }
    }
  }
}

function parses(ctx: Ctx, pattern: string, p: string, options: MatchOptions): boolean {
  try {
    parsePattern(pattern, options);
    return true;
  } catch (err) {
    if (!(err instanceof PatternSyntaxError)) throw err;
    report(ctx, 'error', p, err.message);
    return false;
  }
}

/** A line's audio: the right speaker, and words the written line could plausibly be read as. */
function checkLineAudio(ctx: Ctx, value: Rec, vp: string, parent: Rec | null): void {
  checkSpeaker(ctx, value.speaker as string, `${vp}.speaker`);
  if (parent && typeof parent.speaker === 'string' && parent.speaker !== value.speaker) {
    report(ctx, 'error', `${vp}.speaker`, `Line speaker "${parent.speaker}" differs from audio speaker "${value.speaker}"`);
  }
  const shown = parent && typeof parent.text === 'string' ? parent.text : null;
  const spoken = value.text as string;
  if (!shown || shown.includes('___')) return;
  // Fast speech is written as one run-together word ("Pleasewriteyournamehere.") but spoken normally.
  const runTogether = speech(shown).replace(/\s+/g, '') === speech(spoken).replace(/\s+/g, '');
  const readings = ctx.language === 'de' ? readAloudGerman(shown) : readAloud(shown);
  const reads = [shown, ...readings].some((f) => speech(f) === speech(spoken));
  if (reads || runTogether || spokenWords(shown) === spokenWords(spoken)) return;
  report(ctx, 'warning', `${vp}.text`, `Audio "${spoken}" doesn't match displayed text "${shown}"`);
}

function checkOptions(ctx: Ctx, options: { text: string; correct: boolean }[], p: string): void {
  const matchOptions: MatchOptions = { language: ctx.language };
  if (!options.some((o) => o.correct)) report(ctx, 'error', p, 'No option is marked correct');
  // Options are tapped, not typed, so two are only truly indistinguishable when they read
  // identically. Options that differ just in case or punctuation are usually a slip, but some
  // screens teach exactly that difference ("Hi Maya. I'm at work." vs "hi maya im at work"),
  // so those are a warning. normalizeAnswer keeps "@" and dots inside a word, so
  // "maya@study.com" and "maya.study@com" stay distinct either way.
  const seenExact = new Map<string, number>();
  const seenLoose = new Map<string, number>();
  options.forEach((o, i) => {
    const exact = o.text.trim();
    const loose = normalizeAnswer(o.text, matchOptions);
    if (seenExact.has(exact)) {
      report(ctx, 'error', `${p}[${i}]`, `Duplicate option "${o.text}"`);
    } else if (seenLoose.has(loose)) {
      report(ctx, 'warning', `${p}[${i}]`, `Option "${o.text}" differs from option ${seenLoose.get(loose)} only in case or punctuation`);
    }
    seenExact.set(exact, i);
    if (!seenLoose.has(loose)) seenLoose.set(loose, i);
  });
}

function checkReorder(ctx: Ctx, screen: Rec, p: string): void {
  const items = screen.items as string[];
  const sorted = [...items].sort().join('\u0000');
  (screen.correct_orders as string[][]).forEach((order, i) => {
    if ([...order].sort().join('\u0000') !== sorted) report(ctx, 'error', `${p}.correct_orders[${i}]`, 'Must use exactly the same items as "items"');
    else if (order.join('\u0000') === items.join('\u0000')) report(ctx, 'error', `${p}.items`, 'Items are displayed in a correct order; shuffle them');
  });
}

/** Scripted turns (guided exchange or scenario): speakers, audio, answer patterns, {learner_…} placeholders. */
function checkTurns(ctx: Ctx, turns: Rec[], p: string, speakers: Set<string> | null): void {
  const captured = new Set<string>(); // answer slots ({name}, {place}, {language}) captured by an earlier learner turn
  const checkCharacterTurn = (turn: Rec, tp: string): void => {
    checkSpeaker(ctx, turn.speaker as string, `${tp}.speaker`, speakers);
    const lineText = turn.text as string;
    const used = new Set([...lineText.matchAll(LEARNER_PLACEHOLDER)].map((m) => m[1] as string));
    for (const slot of used) {
      if (!captured.has(slot)) report(ctx, 'error', `${tp}.text`, `{learner_${slot}} is used before any learner turn captures {${slot}}`);
    }
    if (turn.audio === null && !used.size) {
      report(ctx, 'error', `${tp}.audio`, `audio may only be null when the line contains a learner placeholder (${LEARNER_PLACEHOLDER_LIST})`);
    }
  };
  let learnerTurns = 0;
  turns.forEach((turn, i) => {
    const tp = `${p}[${i}]`;
    if (!isRecord(turn.learner)) return checkCharacterTurn(turn, tp);
    learnerTurns++;
    checkAnswerSpec(ctx, turn.learner, `${tp}.learner`);
    const branches = (turn.learner.branches as { insert_turns: Rec[] }[] | undefined) || [];
    const patterns = [...(turn.learner.accepted as string[]), ...branches.map((b: Rec) => b.if_matches as string)];
    for (const slot of SLOT_NAMES) if (patterns.some((a) => a.includes(`{${slot}}`))) captured.add(slot);
    branches.forEach((b, bi) => b.insert_turns.forEach((t, ti) => checkCharacterTurn(t, `${tp}.learner.branches[${bi}].insert_turns[${ti}]`)));
  });
  if (!learnerTurns) report(ctx, 'error', p, 'No learner turn');
}

// Formal address written mid-sentence ("Wie heißen Sie?", "Und Ihnen?"); "Sie" opening a
// sentence can also mean "she", so it is not counted.
const FORMAL_ADDRESS = /(?<![.!?]\s*|^\s*)\b(Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer)\b/u;
const INFORMAL_ADDRESS = /\b(du|dich|dir|dein|deine|deinen|deinem|deiner)\b/iu;

/** A scripted conversation's register: declared when required, and every accepted answer fits it. */
function checkRegister(ctx: Ctx, register: unknown, turns: Rec[], p: string): void {
  if (register === undefined) {
    if (profileOf(ctx).requireRegister) report(ctx, 'error', `${p}.register`, 'Declare the register this conversation is held in: "du" or "Sie"');
    return;
  }
  turns.forEach((turn, i) => {
    if (!isRecord(turn.learner)) return;
    (turn.learner.accepted as string[]).forEach((pattern, ai) => {
      const wrong = register === 'Sie' ? INFORMAL_ADDRESS.exec(pattern) : FORMAL_ADDRESS.exec(pattern);
      if (wrong) {
        report(ctx, 'error', `${p}.turns[${i}].learner.accepted[${ai}]`, `"${wrong[1]}" doesn't fit register "${register}"; answers in the other register belong in near_misses`);
      }
    });
  });
}

function checkLessonSemantics(ctx: Ctx, lesson: LcLesson): void {
  if (!lesson.id.startsWith(`${lesson.chapter_id}-`)) report(ctx, 'error', 'id', `Lesson id must start with chapter_id "${lesson.chapter_id}"`);

  // Every lesson teaches new language, practises earlier language, or is a checkpoint.
  if (!lesson.target_language.core.length && lesson.kind !== 'checkpoint' && !lesson.recycled_language.length) {
    report(ctx, 'error', 'target_language.core', 'Empty core language is only allowed when the lesson lists recycled_language it practises');
  }

  const rank = (lvl: string | null): number => SUPPORT_LEVELS.indexOf(lvl as (typeof SUPPORT_LEVELS)[number]);
  const [low, high] = lesson.support_range;
  if (rank(low) > rank(high)) report(ctx, 'error', 'support_range', 'Range must go from lower to higher support level');

  const profile = profileOf(ctx);
  if (profile.requireRecycledLanguage) {
    if (lesson.kind === 'checkpoint' && !lesson.recycled_language.length) {
      report(ctx, 'error', 'recycled_language', 'Checkpoint lessons must list the language they recycle, with the source chapter, e.g. "Wie heißt du? (C01)"');
    }
    lesson.recycled_language.forEach((item, i) => {
      if (!/\(C\d{2}\)/.test(item)) report(ctx, 'warning', `recycled_language[${i}]`, `Tag the source chapter, e.g. "${item} (C01)"`);
    });
  }

  const screensById = new Map<string, Rec>();
  const scenarioIds = new Set((lesson.ai_scenarios || []).map((s) => s.id));
  const referencedScenarios = new Set<string>();

  lesson.screens.forEach((screen, i) => {
    const p = `screens[${i}]`;
    if (!screen.id.startsWith(`${lesson.id}-S`)) report(ctx, 'error', `${p}.id`, `Screen id must start with "${lesson.id}-S"`);
    if (screensById.has(screen.id)) report(ctx, 'error', `${p}.id`, `Duplicate screen id "${screen.id}"`);
    screensById.set(screen.id, screen);

    if (screen.support_level && (rank(screen.support_level) < rank(low) || rank(screen.support_level) > rank(high))) {
      report(ctx, 'warning', `${p}.support_level`, `${screen.support_level} is outside the lesson support_range ${low}–${high}`);
    }
    if (lesson.kind === 'lesson' && (screen.scored || screen.critical)) {
      report(ctx, 'warning', p, 'scored/critical only take effect in checkpoint lessons');
    }

    if (screen.type === 'choice') checkOptions(ctx, screen.options as { text: string; correct: boolean }[], `${p}.options`);
    if (isRecord(screen.check)) checkOptions(ctx, screen.check.options as { text: string; correct: boolean }[], `${p}.check.options`);
    if (screen.type === 'reorder') checkReorder(ctx, screen, p);
    if ((LC_ANSWER_SCREEN_TYPES as readonly string[]).includes(screen.type)) checkAnswerSpec(ctx, screen, p);
    if (screen.type === 'guided_exchange') {
      checkTurns(ctx, screen.turns as Rec[], `${p}.turns`, ctx.cast);
      checkRegister(ctx, screen.register, screen.turns as Rec[], p);
    }
    if (profile.bannedScreenTypes.includes(screen.type)) {
      report(ctx, 'error', `${p}.type`, `"${screen.type}" screens can't be used for ${ctx.language.toUpperCase()} content yet`);
    }
    if (screen.type === 'pronunciation' && isRecord(screen.focus)) {
      const kind = screen.focus.kind as string;
      const allowed = PRONUNCIATION_FOCUS_KINDS_BY_LANGUAGE[ctx.language];
      if (!allowed.includes(kind)) report(ctx, 'error', `${p}.focus.kind`, `"${kind}" is not a pronunciation focus for ${ctx.language.toUpperCase()} content (allowed: ${allowed.join(', ')})`);
      if (ctx.language === 'de' && /(?<=\w)_(?=\w)/.test(screen.focus.marked_text as string)) {
        report(ctx, 'warning', `${p}.focus.marked_text`, 'German does not use the "_" link mark; mark a glottal stop with "ǀ" on glottal_stop screens');
      }
    }
    if (typeof screen.scenario_id === 'string') {
      referencedScenarios.add(screen.scenario_id);
      if (!scenarioIds.has(screen.scenario_id)) report(ctx, 'error', `${p}.scenario_id`, `No ai_scenarios entry with id "${screen.scenario_id}"`);
    }

    walk(screen, p, '', (value, vp, key, parent) => {
      if (key === 'image' && isRecord(value)) {
        const expectedPrefix = `${screen.id.toLowerCase()}-`;
        if (!(value.id as string).startsWith(expectedPrefix)) report(ctx, 'error', `${vp}.id`, `Image id must start with "${expectedPrefix}"`);
        (value.characters as string[]).forEach((c, ci) => checkSpeaker(ctx, c, `${vp}.characters[${ci}]`));
        if (!/no text/i.test(value.brief as string)) report(ctx, 'warning', `${vp}.brief`, 'Brief should say "No text in the image."');
      }
      if (key === 'audio' && isRecord(value)) checkLineAudio(ctx, value, vp, parent);
    });
  });

  (lesson.ai_scenarios || []).forEach((scenario, i) => {
    const p = `ai_scenarios[${i}]`;
    scenario.characters.forEach((c, ci) => checkSpeaker(ctx, c.id, `${p}.characters[${ci}].id`));
    if (contentLanguageOf(scenario.id) !== ctx.language) report(ctx, 'error', `${p}.id`, `Scenario id "${scenario.id}" must use the lesson's language prefix ("${lesson.id.slice(0, lesson.id.search(/[ABC]\d-C/))}")`);
    checkRegister(ctx, scenario.register, scenario.turns as Rec[], p);
    checkTurns(ctx, scenario.turns as Rec[], `${p}.turns`, new Set(scenario.characters.map((c) => c.id)));
    walk(scenario, p, '', (value, vp, key, parent) => {
      if (key === 'audio' && isRecord(value)) checkLineAudio(ctx, value, vp, parent);
    });
    if (!referencedScenarios.has(scenario.id)) report(ctx, 'warning', p, `Scenario "${scenario.id}" is not used by any screen`);
    if (lesson.kind === 'checkpoint' && scenario.mode !== 'checkpoint') report(ctx, 'warning', `${p}.mode`, 'Checkpoint lessons normally use mode "checkpoint"');
  });

  if (lesson.kind === 'checkpoint' && lesson.scoring) checkScoring(ctx, lesson, screensById, scenarioIds);

  // Learner-visible text hygiene.
  walk(lesson, '', '', (value, vp, key) => {
    if (typeof value !== 'string' || INTERNAL_KEYS.has(key)) return;
    if (/\b(TBD|TODO|lorem ipsum)\b/i.test(value)) report(ctx, 'error', vp, `Placeholder text: "${value}"`);
    for (const [placeholder, slot] of value.matchAll(/\{learner_(\w+)\}/g)) {
      if (!(SLOT_NAMES as readonly string[]).includes(slot as string)) {
        report(ctx, 'error', vp, `Unknown placeholder "${placeholder}" (allowed: ${LEARNER_PLACEHOLDER_LIST})`);
      } else if (key !== 'text') {
        report(ctx, 'error', vp, `${placeholder} is only allowed in scripted turn text`);
      }
    }
    // A bare {name}/{place}/… is a free-answer slot: it means something in `accepted` and
    // `pattern` (both internal), but anywhere else the learner reads it literally.
    for (const [placeholder, slot] of value.matchAll(/\{(\w+)\}/g)) {
      if ((SLOT_NAMES as readonly string[]).includes(slot as string)) {
        report(ctx, 'error', vp, `${placeholder} is an answer slot and is shown to the learner as written — use an example value ("Sami") or a frame ("It's under...")`);
      }
    }
    // On a pronunciation screen, "There_is" is a link mark showing two words run together.
    const linkMarks = key === 'marked_text' ? value.replace(/(?<=\w)_(?=\w)/g, '') : value;
    const stripped = linkMarks.replace(/\*\*[^*]+\*\*/g, '').replace(SLOT_PLACEHOLDER, '');
    if (/[*`#_]{1,2}\S/.test(stripped.replace(/_{3,}/g, ''))) report(ctx, 'warning', vp, 'Only **bold** Markdown is supported');
    if (!profileOf(ctx).britishSpelling) return;
    for (const word of value.toLowerCase().match(/\p{L}+/gu) || []) {
      const british = AMERICAN_SPELLINGS[word];
      if (british) report(ctx, 'warning', vp, `American spelling "${word}" — use "${british}" (D14)`);
    }
  });
}

function checkScoring(ctx: Ctx, lesson: LcLesson, screensById: Map<string, Rec>, scenarioIds: Set<string>): void {
  const scoring = lesson.scoring!;
  const total = scoring.components.reduce((sum, c) => sum + c.weight, 0);
  if (total !== 100) report(ctx, 'error', 'scoring.components', `Weights add up to ${total}, not 100`);

  const covered = new Set<string>();
  scoring.components.forEach((c, i) => {
    const p = `scoring.components[${i}]`;
    (c.screens || []).forEach((id, si) => {
      const screen = screensById.get(id);
      if (!screen) report(ctx, 'error', `${p}.screens[${si}]`, `No screen "${id}"`);
      else if (!screen.scored) report(ctx, 'error', `${p}.screens[${si}]`, `Screen "${id}" is not scored`);
      if (covered.has(id)) report(ctx, 'error', `${p}.screens[${si}]`, `Screen "${id}" is in more than one component`);
      covered.add(id);
    });
    if (c.scenario_id && !scenarioIds.has(c.scenario_id)) report(ctx, 'error', `${p}.scenario_id`, `No ai_scenarios entry with id "${c.scenario_id}"`);
  });

  const scoredScenarios = new Set(scoring.components.map((c) => c.scenario_id).filter(Boolean));
  for (const [id, screen] of screensById) {
    // A scored conversation screen is covered by the component that scores its scenario.
    const coveredByScenario = typeof screen.scenario_id === 'string' && scoredScenarios.has(screen.scenario_id);
    if (screen.scored && !covered.has(id) && !coveredByScenario) report(ctx, 'error', 'scoring.components', `Scored screen "${id}" is not in any component`);
    if (screen.critical && !scoring.pass.critical_screens.includes(id)) report(ctx, 'error', 'scoring.pass.critical_screens', `Critical screen "${id}" is missing`);
  }
  scoring.pass.critical_screens.forEach((id, i) => {
    const screen = screensById.get(id);
    if (!screen?.critical) report(ctx, 'error', `scoring.pass.critical_screens[${i}]`, `"${id}" must be an existing screen with critical: true`);
  });

  // Retry targets need a trigger the app can check after a "not yet" result.
  const requiredMoves = new Set(
    (lesson.ai_scenarios || []).flatMap((s) =>
      (s.turns as Rec[]).filter((t) => isRecord(t.learner) && t.learner.required === true).map((t) => String((t.learner as Rec).move ?? ''))
    )
  );
  const retryTargets = ((lesson.results as { not_yet?: { retry_targets?: Rec[] } } | undefined)?.not_yet?.retry_targets) || [];
  retryTargets.forEach((target, i) => {
    const p = `results.not_yet.retry_targets[${i}]`;
    const trigger = isRecord(target.trigger) ? target.trigger : null;
    if (!trigger) {
      report(ctx, 'warning', p, 'No trigger: the app only offers retry targets with a learner_move or critical_screen trigger');
      return;
    }
    if (typeof trigger.learner_move === 'string' && !requiredMoves.has(trigger.learner_move)) {
      report(ctx, 'error', `${p}.trigger.learner_move`, `No required learner turn with move "${trigger.learner_move}"`);
    }
    if (typeof trigger.critical_screen === 'string' && !scoring.pass.critical_screens.includes(trigger.critical_screen)) {
      report(ctx, 'error', `${p}.trigger.critical_screen`, `"${trigger.critical_screen}" is not in scoring.pass.critical_screens`);
    }
  });

  // Scored items allow a single attempt (D6), so wrong-answer feedback must not invite a retry.
  for (const [id, screen] of screensById) {
    if (!screen.scored) continue;
    const wrongFeedback = [
      ...((screen.options as { correct: boolean; feedback: string }[] | undefined) || []).filter((o) => !o.correct).map((o) => o.feedback),
      ...(typeof screen.feedback_incorrect === 'string' ? [screen.feedback_incorrect] : []),
    ];
    if (wrongFeedback.some((f) => /\b(try again|listen again)\b/i.test(f))) {
      report(ctx, 'warning', `screens (${id})`, 'Scored checkpoint items allow one attempt; wrong-answer feedback should not say "try again" or "listen again"');
    }
  }
}

export function validateLesson(data: unknown, file: string, cast: Set<string> | null): ContentIssue[] {
  const language = runtimeLanguageOf(isRecord(data) && typeof data.id === 'string' ? data.id : undefined);
  const ctx: Ctx = { file, issues: structureIssues(lessonSchema, data, file), cast, language };
  if (isRecord(data) && Array.isArray(data.screens)) {
    data.screens.forEach((screen, i) => {
      const type = isRecord(screen) ? screen.type : undefined;
      if (typeof type === 'string' && (LC_SCREEN_TYPES as readonly string[]).includes(type)) {
        ctx.issues.push(...structureIssues(SCREEN_SCHEMAS[type as LcScreenType], screen, file, `screens[${i}]`));
      } else {
        report(ctx, 'error', `screens[${i}].type`, `Unknown screen type ${JSON.stringify(type)} (allowed: ${LC_SCREEN_TYPES.join(', ')})`);
      }
    });
  }
  if (!hasErrors(ctx.issues)) checkLessonSemantics(ctx, data as LcLesson);
  return ctx.issues;
}

export function validateChapter(data: unknown, file: string): ContentIssue[] {
  const issues = structureIssues(chapterSchema, data, file);
  if (hasErrors(issues)) return issues;
  const chapter = data as LcChapter;
  const ctx: Ctx = { file, issues, cast: null, language: runtimeLanguageOf(chapter.id) };
  if (ctx.language === 'de') {
    // German chapters use the canonical German cast only (courseCast.ts / de_a1_cast_sheet_v1.md).
    chapter.characters.forEach((c, i) => {
      const member = germanCastMember(c.id);
      if (!member) report(ctx, 'error', `characters[${i}].id`, `"${c.id}" is not in the German cast (courseCast.ts); add the character to the cast sheet and GERMAN_CAST first`);
      else if (c.name !== member.display_name) report(ctx, 'error', `characters[${i}].name`, `Name must be the cast display name "${member.display_name}"`);
    });
  }
  if (profileOf(ctx).requireVoices) {
    chapter.characters.forEach((c, i) => {
      if (!hasVoice(c.id, ctx.language)) {
        report(ctx, 'error', `characters[${i}].id`, `"${c.id}" has no ${ctx.language.toUpperCase()} voice; add it to COURSE_VOICES_BY_LANGUAGE.${ctx.language} in lessonAudio.ts`);
      }
    });
  }
  chapter.characters.forEach((c, i) => {
    if (c.reference_image && !fs.existsSync(path.resolve(path.dirname(file), c.reference_image))) {
      report(ctx, 'warning', `characters[${i}].reference_image`, `File not found: ${c.reference_image}`);
    }
  });
  return ctx.issues;
}

// ─── Loading ─────────────────────────────────────────────────────────────────

function collectJsonFiles(inputs: string[]): string[] {
  return inputs.flatMap((input) =>
    fs.statSync(input).isDirectory()
      ? fs.readdirSync(input).filter((f) => f.endsWith('.json')).sort().map((f) => path.join(input, f))
      : [input]
  );
}

/** Loads and validates chapter + lesson files from directories and/or individual files. */
export function loadContent(inputs: string[]): ContentReport {
  const result: ContentReport = { issues: [], chapter: null, lessons: [] };
  const chapters: LoadedFile<unknown>[] = [];
  const lessons: LoadedFile<unknown>[] = [];

  for (const file of collectJsonFiles(inputs)) {
    let data: unknown;
    try {
      data = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (err) {
      result.issues.push({ level: 'error', file, path: '', message: `Invalid JSON: ${(err as Error).message}` });
      continue;
    }
    const version = isRecord(data) && typeof data.schema_version === 'string' ? data.schema_version : '';
    if (version.startsWith('lc-chapter/')) chapters.push({ file, data });
    else if (version.startsWith('lc-lesson/')) lessons.push({ file, data });
    else result.issues.push({ level: 'error', file, path: 'schema_version', message: `Expected "${LC_CHAPTER_SCHEMA_VERSION}" or "${LC_LESSON_SCHEMA_VERSION}", got ${JSON.stringify(version || undefined)}` });
  }

  if (chapters.length > 1) {
    result.issues.push({ level: 'error', file: chapters[1]!.file, path: '', message: 'Only one chapter file can be validated or imported at a time' });
  }
  const chapterFile = chapters[0];
  let cast: Set<string> | null = null;
  if (chapterFile) {
    const issues = validateChapter(chapterFile.data, chapterFile.file);
    result.issues.push(...issues);
    if (!hasErrors(issues)) {
      result.chapter = chapterFile as LoadedFile<LcChapter>;
      cast = new Set(result.chapter.data.characters.map((c) => c.id));
    }
  } else if (lessons.length) {
    result.issues.push({ level: 'warning', file: lessons[0]!.file, path: '', message: 'No chapter file loaded: speakers and image characters are not checked against the cast' });
  }

  for (const lessonFile of lessons) {
    const issues = validateLesson(lessonFile.data, lessonFile.file, cast);
    result.issues.push(...issues);
    if (!hasErrors(issues)) result.lessons.push(lessonFile as LoadedFile<LcLesson>);
  }

  checkChapterLessons(result);
  return result;
}

function checkChapterLessons(result: ContentReport): void {
  const chapter = result.chapter;
  const seen = new Map<string, string>();
  for (const { file, data } of result.lessons) {
    const dup = seen.get(data.id);
    if (dup) result.issues.push({ level: 'error', file, path: 'id', message: `Lesson "${data.id}" is also defined in ${path.basename(dup)}` });
    seen.set(data.id, file);
    if (!chapter) continue;
    const expected = chapter.data.lessons.indexOf(data.id);
    if (data.chapter_id !== chapter.data.id) {
      result.issues.push({ level: 'error', file, path: 'chapter_id', message: `Lesson belongs to "${data.chapter_id}", chapter file is "${chapter.data.id}"` });
    } else if (expected < 0) {
      result.issues.push({ level: 'error', file, path: 'id', message: `Lesson "${data.id}" is not listed in the chapter's lessons` });
    } else if (data.position !== expected + 1) {
      result.issues.push({ level: 'error', file, path: 'position', message: `Position ${data.position} doesn't match its place in the chapter's lessons (${expected + 1})` });
    }
  }
  checkCheckpointReplay(result);
  if (chapter) {
    for (const id of chapter.data.lessons) {
      if (!seen.has(id)) result.issues.push({ level: 'warning', file: chapter.file, path: 'lessons', message: `No valid lesson file for "${id}" yet` });
    }
  }
}

/**
 * A checkpoint must test transfer, not recall: a checkpoint learner turn whose model answer (first
 * accepted pattern) is also a practice model answer in the same chapter replays the practice script.
 */
function checkCheckpointReplay(result: ContentReport): void {
  const first = result.lessons[0];
  if (!first) return;
  const language = runtimeLanguageOf(first.data.id);
  if (!VALIDATION_PROFILES[language].checkpointReplay) return;
  const options: MatchOptions = { language };
  const modelAnswersOf = (turns: Rec[]): { turn: number; answers: string[] }[] =>
    turns.flatMap((t, i) => {
      if (!isRecord(t.learner)) return [];
      const model = (t.learner.accepted as string[])[0];
      try {
        return model ? [{ turn: i, answers: expandPattern(model, options) }] : [];
      } catch {
        return []; // pattern errors are reported elsewhere
      }
    });

  const practice = new Set<string>();
  for (const { data } of result.lessons) {
    if (data.kind === 'checkpoint') continue;
    for (const s of data.ai_scenarios || []) for (const m of modelAnswersOf(s.turns as Rec[])) m.answers.forEach((a) => practice.add(a));
    for (const screen of data.screens) {
      if (screen.type === 'guided_exchange') for (const m of modelAnswersOf(screen.turns as Rec[])) m.answers.forEach((a) => practice.add(a));
    }
  }
  for (const { file, data } of result.lessons) {
    if (data.kind !== 'checkpoint') continue;
    (data.ai_scenarios || []).forEach((s, si) => {
      for (const m of modelAnswersOf(s.turns as Rec[])) {
        const replayed = m.answers.find((a) => practice.has(a));
        if (replayed) {
          result.issues.push({
            level: 'warning', file, path: `ai_scenarios[${si}].turns[${m.turn}].learner.accepted[0]`,
            message: `Checkpoint model answer "${replayed}" repeats a practice model answer; keep the move but change the content (day, place, item, person…)`,
          });
        }
      }
    });
  }
}

export function formatReport(report: ContentReport, cwd = process.cwd()): string {
  const lines: string[] = [];
  const byFile = new Map<string, ContentIssue[]>();
  for (const issue of report.issues) byFile.set(issue.file, [...(byFile.get(issue.file) || []), issue]);
  const validFiles = [report.chapter, ...report.lessons].filter(Boolean).map((f) => f!.file);
  for (const file of new Set([...validFiles, ...byFile.keys()])) {
    const issues = (byFile.get(file) || []).sort((a, b) => (a.level === b.level ? 0 : a.level === 'error' ? -1 : 1));
    const errors = issues.filter((i) => i.level === 'error').length;
    lines.push(`${errors ? '✖' : '✔'} ${path.relative(cwd, file)}  (${errors} errors, ${issues.length - errors} warnings)`);
    for (const i of issues) lines.push(`    ${i.level === 'error' ? 'error  ' : 'warning'} ${i.path || '(file)'}: ${i.message}`);
  }
  const errors = report.issues.filter((i) => i.level === 'error').length;
  lines.push('', `${errors} errors, ${report.issues.length - errors} warnings`);
  return lines.join('\n');
}
