/*
 * The curriculum's proposed additions to the app's lc-lesson/0.2 format, in one place, so every
 * checker treats them the same way. The preview renders them (demo/app/src/proposed-screens/);
 * the app will get them when the owner ports them after the lessons are finished.
 *
 *   new screen types   reply_choice, open_response, word_forms
 *   new optional fields dialogue.listen_first, reorder.audio, notice.examples[].label,
 *                       guided_exchange turns[].learner.phrases, open_response.look_for
 *
 * stripProposed() returns a copy the app's validator accepts (proposed screens removed, proposed
 * fields dropped), so the rest of the lesson still gets the app's full checks.
 * checkProposed() validates the proposed parts themselves.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

export const PROPOSED_TYPES = new Set(['reply_choice', 'open_response', 'word_forms']);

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
  };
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
  for (const s of lesson.screens || []) {
    if (!s?.id?.startsWith(`${lesson.id}-S`)) continue;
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
