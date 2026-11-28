/*
 * The curriculum's proposed additions to the app's lc-lesson/0.2 format, in one place, so every
 * checker treats them the same way. The preview renders them (demo/app/src/proposed-screens/);
 * the app will get them when the owner ports them after the lessons are finished.
 *
 *   new screen types   reply_choice, open_response, word_forms, matching
 *   new optional fields dialogue.listen_first, reorder.audio, notice.examples[].label,
 *                       guided_exchange turns[].learner.phrases, open_response.look_for,
 *                       group and localizations on any screen (from the engine improvement spec v1:
 *                       ENG-02/03 groups, ENG-01 support-language text, ENG-04 matching),
 *                       role (speaking, guided_exchange), cue (speaking, text_input),
 *                       language_card target/example highlight, phrase_set lead_first
 *
 * stripProposed() returns a copy the app's validator accepts (proposed screens removed, proposed
 * fields dropped), so the rest of the lesson still gets the app's full checks.
 * checkProposed() validates the proposed parts themselves.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

export const PROPOSED_TYPES = new Set(['reply_choice', 'open_response', 'word_forms', 'matching']);

/** Guidance fields that may have support-language text (kept in step with demo/app/src/proposed-screens/localize.tsx). */
// Not `meaning`: a word's meaning is required content (an exercise may ask for it), so it stays in
// the base field and is shown even when the support text is off.
export const LOCALIZABLE_FIELDS = ['title', 'subtitle', 'context', 'situation', 'goal', 'prompt', 'secondary_text', 'note', 'explanation', 'intro'];

/** Screen types that wait for an answer (a "sequence" group holds only these). */
const ANSWER_TYPES = new Set(['choice', 'speaking', 'text_input', 'pronunciation', 'guided_exchange', 'reorder', 'reply_choice', 'open_response', 'matching']);

type Rec = Record<string, any>;

/** Removes proposed screens and fields; reports what it removed (as "<screen id> <what>"). */
export function stripProposed(lesson: Rec): { lesson: Rec; removed: string[] } {
  const removed: string[] = [];
  const screens = (lesson.screens || []).flatMap((s: Rec) => {
    if (PROPOSED_TYPES.has(s?.type)) {
      removed.push(`${s.id} ${s.type}`);
      return [];
    }
    const copy: Rec = { ...s };
    for (const field of ['group', 'localizations', 'role', 'cue', 'lead_first']) {
      if (field in copy) {
        delete copy[field];
        removed.push(`${s.id} ${field}`);
      }
    }
    if (copy.type === 'language_card') {
      for (const part of ['target', 'example'] as const) {
        if (copy[part] && 'highlight' in copy[part]) {
          const { highlight: _drop, ...rest } = copy[part];
          copy[part] = rest;
          removed.push(`${s.id} ${part}.highlight`);
        }
      }
    }
    if (copy.type === 'dialogue' && 'listen_first' in copy) {
      delete copy.listen_first;
      removed.push(`${s.id} dialogue.listen_first`);
    }
    if (copy.type === 'notice' && Array.isArray(copy.examples) && copy.examples.some((e: Rec) => 'label' in e)) {
      copy.examples = copy.examples.map(({ label: _drop, ...e }: Rec) => e);
      removed.push(`${s.id} notice.examples.label`);
    }
    if (copy.type === 'reorder' && 'audio' in copy) {
      delete copy.audio;
      removed.push(`${s.id} reorder.audio`);
    }
    if (copy.type === 'guided_exchange' && Array.isArray(copy.turns)) {
      copy.turns = copy.turns.map((t: Rec) => {
        if (!t?.learner || !('phrases' in t.learner)) return t;
        const { phrases: _drop, ...learner } = t.learner;
        removed.push(`${s.id} learner.phrases`);
        return { ...t, learner };
      });
    }
    return [copy];
  });
  return { lesson: { ...lesson, screens }, removed: [...new Set(removed)] };
}

/** Problems in the proposed parts of one lesson. `Joi` comes from the app's server dependencies. */
export function checkProposed(lesson: Rec, Joi: any, cast: Set<string>): string[] {
  const problems: string[] = [];
  const text = Joi.string().trim().min(1);
  const speaker = Joi.string().pattern(/^[a-z][a-z0-9_]*$/);
  const audio = Joi.object({ text: text.required(), speaker: speaker.required() });
  const line = Joi.object({ speaker: speaker.required(), text: text.required(), audio: audio.required() });
  const common = {
    id: Joi.string().required(), type: Joi.string().required(), activity_type: Joi.string().pattern(/^AT-\d{2}$/).allow(null).required(),
    support_level: Joi.string().allow(null).required(), scored: Joi.boolean().required(), critical: Joi.boolean().required(), cta: text.required(), authoring_note: text,
    group: Joi.any(), localizations: Joi.any(), // checked below, for every screen type
  };
  const matchItem = Joi.object({ id: Joi.string().pattern(/^[a-z0-9][a-z0-9_-]*$/).required(), text: text.required(), lang: Joi.string().pattern(/^[a-z]{2}$/), audio: audio.allow(null) });
  const rule = Joi.object({ pattern: text.required(), feedback: text.required() });
  const schemas: Record<string, any> = {
    reply_choice: Joi.object({
      ...common, title: text.allow(null).required(), context: text.allow(null).required(), turn: line.required(), prompt: text.required(),
      options: Joi.array().items(Joi.object({ text: text.required(), correct: Joi.boolean().required(), feedback: text.required(), reply: line })).min(2).max(4).required(),
    }),
    open_response: Joi.object({
      ...common, title: text.required(), prompt: text.required(), situation: text.allow(null).required(),
      support: Joi.object({ kind: Joi.string().valid('frame', 'keywords').required(), text: text.required() }).allow(null).required(),
      allow_speech: Joi.boolean().required(), watch_for: Joi.array().items(rule).required(), look_for: Joi.array().items(rule),
      checklist: Joi.array().items(text).max(5).required(), model: Joi.object({ text: text.required(), audio: audio.required() }).required(),
      feedback_done: text.required(),
    }),
    word_forms: Joi.object({
      ...common, title: text.required(), intro: text.allow(null).required(),
      columns: Joi.array().items(text).min(2).max(3).required(),
      groups: Joi.array().items(Joi.object({
        label: text.required(),
        rows: Joi.array().items(Joi.object({ forms: Joi.array().items(text).min(2).max(3).required(), example: Joi.object({ text: text.required(), audio: audio.required() }).required() })).min(1).max(4).required(),
      })).min(1).max(3).required(),
      note: text.allow(null).required(),
    }),
    matching: Joi.object({
      ...common, title: text.allow(null).required(), prompt: text.required(),
      left: Joi.array().items(matchItem).min(2).max(6).required(), right: Joi.array().items(matchItem).min(2).max(6).required(),
      pairs: Joi.array().items(Joi.array().ordered(text, text).length(2)).required(),
      feedback_success: text.required(), feedback_retry: text.required(),
    }),
  };
  const speakerOk = (sp: string, where: string) => {
    if (sp !== 'narrator' && !cast.has(sp)) problems.push(`${where}: unknown speaker "${sp}"`);
  };
  const regexOk = (p: string, where: string) => {
    try {
      new RegExp(p, 'iu');
      return true;
    } catch (e) {
      problems.push(`${where}: bad RegExp (${(e as Error).message})`);
      return false;
    }
  };
  checkGroups(lesson, Joi, problems);
  checkRequiredArabic(lesson, problems);
  for (const s of lesson.screens || []) {
    if (!s?.id?.startsWith(`${lesson.id}-S`)) continue;
    checkLocalizations(s, problems);
    checkRoleCueHighlight(s, problems);
    if (PROPOSED_TYPES.has(s.type)) {
      const { error } = schemas[s.type].validate(s, { abortEarly: false, convert: false });
      for (const e of error?.details ?? []) problems.push(`${s.id} (${s.type}): ${e.message}`);
    }
    if (s.type === 'reply_choice') {
      speakerOk(s.turn?.speaker, `${s.id}.turn`);
      if (!s.options?.some((o: Rec) => o.correct)) problems.push(`${s.id}: no correct option`);
      s.options?.forEach((o: Rec, i: number) => o.reply && speakerOk(o.reply.speaker, `${s.id}.options[${i}].reply`));
    }
    if (s.type === 'open_response') {
      speakerOk(s.model?.audio?.speaker, `${s.id}.model`);
      s.watch_for?.forEach((w: Rec, i: number) => {
        if (regexOk(w.pattern, `${s.id}.watch_for[${i}]`) && new RegExp(w.pattern, 'iu').test(s.model.text)) problems.push(`${s.id}.watch_for[${i}] fires on the model answer`);
      });
      s.look_for?.forEach((w: Rec, i: number) => {
        if (regexOk(w.pattern, `${s.id}.look_for[${i}]`) && !new RegExp(w.pattern, 'iu').test(s.model.text)) problems.push(`${s.id}.look_for[${i}] doesn't fire on the model answer`);
      });
    }
    if (s.type === 'word_forms') {
      s.groups?.forEach((g: Rec, gi: number) => g.rows?.forEach((r: Rec, ri: number) => {
        if (r.forms?.length !== s.columns?.length) problems.push(`${s.id}.groups[${gi}].rows[${ri}]: forms must match columns`);
        speakerOk(r.example?.audio?.speaker, `${s.id}.groups[${gi}].rows[${ri}].example`);
      }));
    }
    if (s.type === 'matching' && Array.isArray(s.left) && Array.isArray(s.right) && Array.isArray(s.pairs)) {
      const dup = (list: Rec[]) => list.length !== new Set(list.map((x) => x.id)).size;
      if (dup(s.left) || dup(s.right)) problems.push(`${s.id}: item ids must be unique on each side`);
      if (s.left.length !== s.right.length) problems.push(`${s.id}: left and right need the same number of items`);
      const lefts = s.pairs.map((p: string[]) => p[0]);
      const rights = s.pairs.map((p: string[]) => p[1]);
      const leftIds = new Set(s.left.map((x: Rec) => x.id));
      const rightIds = new Set(s.right.map((x: Rec) => x.id));
      // One-to-one: every item is in exactly one pair (set equality alone would miss duplicates).
      if (new Set(lefts).size !== lefts.length || new Set(rights).size !== rights.length) problems.push(`${s.id}: each item may be in only one pair`);
      const covers = (named: string[], ids: Set<string>) => named.length === ids.size && named.every((x) => ids.has(x)) && [...ids].every((x) => named.includes(x));
      if (!covers(lefts, leftIds)) problems.push(`${s.id}: pairs must name every left item exactly once`);
      if (!covers(rights, rightIds)) problems.push(`${s.id}: pairs must name every right item exactly once`);
      const textOf = (list: Rec[], id: string) => list.find((x) => x.id === id)?.text?.trim().toLowerCase();
      for (const [l, r] of s.pairs) if (textOf(s.left, l) && textOf(s.left, l) === textOf(s.right, r)) problems.push(`${s.id}: "${textOf(s.left, l)}" is matched to itself`);
      if (new Set(s.right.map((x: Rec) => x.text.trim())).size !== s.right.length) problems.push(`${s.id}: two right items have the same text`);
      for (const x of [...s.left, ...s.right]) if (x.audio) speakerOk(x.audio.speaker, `${s.id}.${x.id}.audio`);
    }
    if (s.type === 'notice') {
      s.examples?.forEach((e: Rec, ei: number) => {
        if ('label' in e && !(typeof e.label === 'string' && e.label.trim())) problems.push(`${s.id}.examples[${ei}].label must be a non-empty string`);
      });
    }
    if (s.type === 'dialogue' && 'listen_first' in s && typeof s.listen_first !== 'boolean') problems.push(`${s.id}: listen_first must be boolean`);
    if (s.type === 'reorder' && s.audio) {
      Joi.assert(s.audio, audio, `${s.id}.audio`);
      const words = (x: string) => x.replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().toLowerCase();
      if (words(s.audio.text) !== words(s.correct_orders[0].join(' '))) problems.push(`${s.id}.audio: text should read the first correct order`);
    }
    if (s.type === 'guided_exchange') {
      s.turns?.forEach((t: Rec, ti: number) => {
        if (t?.learner?.phrases !== undefined && !(Array.isArray(t.learner.phrases) && t.learner.phrases.every((p: unknown) => typeof p === 'string' && p.trim()))) {
          problems.push(`${s.id}.turns[${ti}].learner.phrases must be non-empty strings`);
        }
      });
    }
  }
  return problems;
}

/** Proposed groups: one contiguous run per id, 2–6 screens, one mode; "set" = language cards, "sequence" = answer screens. */
function checkGroups(lesson: Rec, Joi: any, problems: string[]) {
  const schema = Joi.object({ id: Joi.string().pattern(/^[a-z0-9][a-z0-9-]*$/).required(), title: Joi.string().trim().min(1).allow(null), mode: Joi.string().valid('set', 'sequence').required() });
  const screens: Rec[] = lesson.screens || [];
  const runs: { id: string; start: number; end: number }[] = [];
  screens.forEach((s, i) => {
    if (!('group' in s)) return;
    const { error } = schema.validate(s.group, { convert: false });
    if (error) return problems.push(`${s.id}.group: ${error.message}`);
    const last = runs[runs.length - 1];
    if (last && last.id === s.group.id && last.end === i - 1) last.end = i;
    else runs.push({ id: s.group.id, start: i, end: i });
  });
  const seen = new Set<string>();
  for (const run of runs) {
    const members = screens.slice(run.start, run.end + 1);
    const first = members[0];
    if (seen.has(run.id)) problems.push(`group "${run.id}": its screens must be consecutive (one run per lesson)`);
    seen.add(run.id);
    if (lesson.kind === 'checkpoint') problems.push(`group "${run.id}": groups aren't used in checkpoints (scored screens stay single)`);
    if (members.length < 2 || members.length > 6) problems.push(`group "${run.id}": needs 2–6 screens (has ${members.length})`);
    if (members.some((m) => m.group.mode !== first.group.mode || (m.group.title ?? null) !== (first.group.title ?? null))) problems.push(`group "${run.id}": every screen needs the same mode and title`);
    if (first.group.mode === 'set' && members.some((m) => m.type !== 'language_card')) problems.push(`group "${run.id}": a "set" holds language_card screens only`);
    if (first.group.mode === 'sequence' && members.some((m) => !ANSWER_TYPES.has(m.type))) problems.push(`group "${run.id}": a "sequence" holds answer screens only`);
    if (first.group.mode === 'sequence' && !first.group.title) problems.push(`group "${run.id}": a "sequence" needs a title (it heads the shared frame)`);
  }
}

/** Proposed support-language text: known guidance fields that exist on the screen, as non-empty strings. */
function checkLocalizations(s: Rec, problems: string[]) {
  if (!('localizations' in s)) return;
  const loc = s.localizations;
  if (!loc || typeof loc !== 'object' || Array.isArray(loc)) return problems.push(`${s.id}.localizations must be an object keyed by language code`);
  for (const [lang, fields] of Object.entries(loc as Rec)) {
    if (!/^[a-z]{2}$/.test(lang)) problems.push(`${s.id}.localizations: "${lang}" isn't a language code`);
    if (!fields || typeof fields !== 'object') {
      problems.push(`${s.id}.localizations.${lang} must be an object`);
      continue;
    }
    for (const [field, value] of Object.entries(fields as Rec)) {
      if (!LOCALIZABLE_FIELDS.includes(field)) problems.push(`${s.id}.localizations.${lang}.${field}: only guidance fields can be localized (${LOCALIZABLE_FIELDS.join(', ')})`);
      else if (!(field in s)) problems.push(`${s.id}.localizations.${lang}.${field}: the screen has no ${field}`);
      if (typeof value !== 'string' || !value.trim()) problems.push(`${s.id}.localizations.${lang}.${field} must be a non-empty string`);
    }
  }
  // The point is separate texts: a base field shouldn't still carry "English · Arabic".
  for (const field of LOCALIZABLE_FIELDS) {
    if (typeof s[field] === 'string' && /\s·\s*[\u0600-\u06FF]/.test(s[field])) problems.push(`${s.id}.${field}: still joins English and Arabic with "·"; move the Arabic into localizations.ar.${field}`);
  }
}

const plainWords = (x: string) =>
  ` ${x.toLowerCase().replace(/[’']/g, "'").replace(/\bi'm\b/g, 'i am').replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim()} `;
/** First reading of an answer pattern: first alternative, optional parts dropped, slots kept as words. */
const firstReading = (pattern: string) => {
  let x = String(pattern);
  for (let i = 0; i < 10 && /\[[^[\]]*\]/.test(x); i++) x = x.replace(/\[[^[\]]*\]/g, '');
  for (let i = 0; i < 10 && /\([^()]*\)/.test(x); i++) x = x.replace(/\(([^()|]*)(\|[^()]*)?\)/g, '$1');
  return x;
};

/** role facts (no expected sentence in them), recall cue, language-card highlights, phrase_set lead_first. */
function checkRoleCueHighlight(s: Rec, problems: string[]) {
  if ('role' in s) {
    const facts = s.role?.facts;
    if (!['speaking', 'guided_exchange'].includes(s.type)) problems.push(`${s.id}.role: only speaking and guided_exchange screens have a role card`);
    if (!Array.isArray(facts) || facts.length < 1 || facts.length > 4) problems.push(`${s.id}.role.facts: 1–4 facts`);
    for (const f of Array.isArray(facts) ? facts : []) {
      if (!f?.label?.trim?.() || !f?.value?.trim?.()) problems.push(`${s.id}.role.facts: each fact needs a label and a value`);
      else if (f.value.trim().split(/\s+/).length > 4) problems.push(`${s.id}.role.facts "${f.label}": keep the value to a few words (a fact, not a sentence)`);
    }
    // The card supports communication without giving the answer: no fact may contain an expected sentence.
    const answers: string[] = [...(s.accepted ?? []), ...(s.turns ?? []).flatMap((t: Rec) => t?.learner?.accepted ?? [])];
    const card = plainWords((Array.isArray(facts) ? facts : []).map((f: Rec) => `${f.label} ${f.value}`).join(' '));
    for (const a of answers) {
      const words = plainWords(firstReading(a).replace(/\{\w+\}/g, ' '));
      if (words.trim().split(' ').length >= 2 && card.includes(words)) problems.push(`${s.id}.role: the card gives away the answer "${a}"`);
    }
  }
  if ('cue' in s) {
    if (!['speaking', 'text_input'].includes(s.type)) problems.push(`${s.id}.cue: only speaking and text_input screens have a cue`);
    if (!s.cue?.text?.trim?.()) problems.push(`${s.id}.cue needs text`);
    if (s.cue?.lang !== undefined && !/^[a-z]{2}$/.test(s.cue.lang)) problems.push(`${s.id}.cue.lang must be a language code`);
    if (s.cue?.text && (s.accepted ?? []).some((a: string) => plainWords(firstReading(a)) === plainWords(s.cue.text))) problems.push(`${s.id}.cue is itself an accepted answer`);
  }
  if (s.type === 'language_card') {
    for (const part of ['target', 'example']) {
      const h = s[part]?.highlight;
      if (h === undefined) continue;
      if (!Array.isArray(h) || !h.length || h.some((x: unknown) => typeof x !== 'string' || !x)) problems.push(`${s.id}.${part}.highlight must be a list of words`);
      else for (const x of h) if (!s[part].text.includes(x)) problems.push(`${s.id}.${part}.highlight "${x}" isn't in the text`);
    }
  }
  if ('lead_first' in s && (s.type !== 'phrase_set' || typeof s.lead_first !== 'boolean')) problems.push(`${s.id}.lead_first: a boolean, on phrase_set only`);
}

/**
 * "Support text: Off" must never hide what an exercise needs. A correct Arabic option (choice,
 * matching) must appear earlier in required content (meanings, cues, options, …), not only in
 * localizations, which the learner can switch off.
 */
function checkRequiredArabic(lesson: Rec, problems: string[]) {
  // Only lessons with support text can hide anything (and earlier lessons may have taught the word).
  if (!(lesson.screens || []).some((s: Rec) => s.localizations)) return;
  const arabic = /[؀-ۿ]/;
  // Whole words only: "اسم" is not taught by "اسمي".
  const words = (x: string) => ` ${x.replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim()} `;
  const strings = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);
  let taught = ' ';
  for (const s of lesson.screens || []) {
    const { localizations: _drop, options, right, ...base } = s;
    const needed: string[] = [
      ...(s.type === 'choice' ? (options ?? []).filter((o: Rec) => o.correct).map((o: Rec) => o.text) : []),
      ...(s.type === 'matching' ? (right ?? []).map((r: Rec) => r.text) : []),
    ].filter((t) => arabic.test(t));
    const own = strings(base).map(words).join(' ');
    for (const t of needed) {
      if (!taught.includes(words(t)) && !own.includes(words(t))) problems.push(`${s.id}: "${t}" is needed to answer but isn't taught earlier in required content (only in support text, or nowhere)`);
    }
    taught += strings({ ...base, options, right }).map(words).join(' ');
  }
}
