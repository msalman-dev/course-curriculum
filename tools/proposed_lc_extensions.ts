/*
 * The curriculum's proposed additions to the app's lc-lesson/0.2 format, in one place, so every
 * checker treats them the same way. The preview renders them (demo/app/src/proposed-screens/);
 * the app will get them when the owner ports them after the lessons are finished.
 *
 *   new screen types   reply_choice, open_response, word_forms, matching,
 *                       scene_sequence, pattern_explorer (LX Design Audit v1, LX-01/LX-02)
 *   new optional fields dialogue.listen_first, reorder.audio, notice.examples[].label,
 *                       guided_exchange turns[].learner.phrases, open_response.look_for,
 *                       group and localizations on any screen (from the engine improvement spec v1:
 *                       ENG-02/03 groups, ENG-01 support-language text, ENG-04 matching),
 *                       role (speaking, guided_exchange, ai_conversation), cue (speaking, text_input),
 *                       language_card target/example highlight, phrase_set lead_first,
 *                       lesson target_language.supporting (explicitly presented alternatives to recognise),
 *                       LX Design Audit v1: cue.image (LX-04), language_card.facts, role on ai_setup,
 *                       ai_scenarios[].localizations (goal, situation), `instruction` localizable;
 *                       A1-C01 review + Batch B (29 Nov): guided_exchange.speaker_reveal,
 *                       ai_scenarios[].speaker_reveal / dividers, pattern_explorer models[].contrast,
 *                       phrase_set phrases[].meaning, `label` localizable;
 *                       A1-C02 review (29 Nov): pattern_explorer layout / participants / lines[].fact,
 *                       notice layout ("pairs") / facts / fact_style, learner-turn `instruction` with
 *                       localizations (guided exchanges and scenarios);
 *                       A1-C02 Batch B (29 Nov, approved by the owner): multi-participant perspective in
 *                       pattern_explorer (2–4 participants, groups, list addressees, referent); role on
 *                       text_input; role.title (+ localizations.ar.title)
 *                       A1-C02 Batch C (30 Nov, approved by the owner): guided_exchange.information_board
 *                       (1–2 fact cards with unknown fields), character-turn `reveal`, learner-turn
 *                       `active_card`;
 *                       Shared Audio Comprehension (30 Nov, approved): group mode `listening` + `group.source`
 *                       L12 review (30 Nov, approved): notice layout "conversation", guided_exchange.compact
 *                       L13 (30 Nov, approved): open_response localizations.<lang>.checklist / feedback_done
 *
 * stripProposed() returns a copy the app's validator accepts (proposed screens removed, proposed
 * fields dropped), so the rest of the lesson still gets the app's full checks.
 * checkProposed() validates the proposed parts themselves.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

export const PROPOSED_TYPES = new Set(['reply_choice', 'open_response', 'word_forms', 'matching', 'scene_sequence', 'pattern_explorer', 'form_completion']);

/** Guidance fields that may have support-language text (kept in step with demo/app/src/proposed-screens/localize.tsx). */
// Not `meaning`: a word's meaning is required content (an exercise may ask for it), so it stays in
// the base field and is shown even when the support text is off.
export const LOCALIZABLE_FIELDS = ['title', 'subtitle', 'context', 'situation', 'goal', 'prompt', 'secondary_text', 'note', 'explanation', 'intro', 'instruction', 'label'];
/** Inside scenes, models, contrast rows and facts (LX audit), `label` may have support text too. */
const NESTED_LOCALIZABLE = [...LOCALIZABLE_FIELDS, 'label'];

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
      if ('name_example' in copy) { delete copy.name_example; removed.push(`${s.id} language_card.name_example`); }
      if ('facts' in copy) {
        delete copy.facts;
        removed.push(`${s.id} language_card.facts`);
      }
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
    for (const field of copy.type === 'notice' ? ['layout', 'facts', 'fact_style'] : []) {
      if (field in copy) {
        delete copy[field];
        removed.push(`${s.id} notice.${field}`);
      }
    }
    if (copy.type === 'notice' && Array.isArray(copy.examples) && copy.examples.some((e: Rec) => 'label' in e)) {
      copy.examples = copy.examples.map(({ label: _drop, ...e }: Rec) => e);
      removed.push(`${s.id} notice.examples.label`);
    }
    if (copy.type === 'reorder' && 'audio' in copy) {
      delete copy.audio;
      removed.push(`${s.id} reorder.audio`);
    }
    if (copy.type === 'guided_exchange' && 'speaker_reveal' in copy) {
      delete copy.speaker_reveal;
      removed.push(`${s.id} speaker_reveal`);
    }
    if (copy.type === 'guided_exchange' && 'compact' in copy) {
      delete copy.compact;
      removed.push(`${s.id} guided_exchange.compact`);
    }
    if (copy.type === 'guided_exchange' && 'information_board' in copy) {
      delete copy.information_board;
      removed.push(`${s.id} information_board`);
    }
    if (copy.type === 'phrase_set' && Array.isArray(copy.phrases) && copy.phrases.some((p: Rec) => 'meaning' in p)) {
      copy.phrases = copy.phrases.map(({ meaning: _drop, ...p }: Rec) => p);
      removed.push(`${s.id} phrases.meaning`);
    }
    if (copy.type === 'guided_exchange' && Array.isArray(copy.turns)) {
      copy.turns = stripTurnExtras(copy.turns, s.id, removed);
    }
    return [copy];
  });
  const scenarios = Array.isArray(lesson.ai_scenarios)
    ? lesson.ai_scenarios.map((sc: Rec) => {
        if (!sc) return sc;
        const rest: Rec = { ...sc };
        for (const field of ['localizations', 'speaker_reveal', 'dividers']) {
          if (field in rest) {
            delete rest[field];
            removed.push(`${sc.id} ${field}`);
          }
        }
        if (Array.isArray(rest.turns)) rest.turns = stripTurnExtras(rest.turns, sc.id, removed);
        return rest;
      })
    : lesson.ai_scenarios;
  let targetLanguage = lesson.target_language;
  if (targetLanguage && 'supporting' in targetLanguage) {
    const { supporting: _drop, ...rest } = targetLanguage;
    targetLanguage = rest;
    removed.push(`${lesson.id} target_language.supporting`);
  }
  return {
    lesson: { ...lesson, ...(targetLanguage ? { target_language: targetLanguage } : {}), ...(scenarios ? { ai_scenarios: scenarios } : {}), screens },
    removed: [...new Set(removed)],
  };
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
  const image = Joi.object({ id: Joi.string().pattern(/^[a-z]{0,2}-?[abc]\d-c\d{2}-l\d{2}-s\d{2}-[a-z0-9-]+$/).required(), aspect: Joi.string().valid('3:2', '1:1').required(), brief: text.required(), characters: Joi.array().items(speaker).required() });
  const sceneLine = line.keys({ highlight: Joi.array().items(text) });
  const fact = Joi.object({ label: text.required(), meaning: text.allow(null), value: text.required(), mark: text, localizations: Joi.any() });
  const matchItem = Joi.object({ id: Joi.string().pattern(/^[a-z0-9][a-z0-9_-]*$/).required(), text: text.required(), lang: Joi.string().pattern(/^[a-z]{2}$/), audio: audio.allow(null) });
  const rule = Joi.object({ pattern: text.required(), feedback: text.required() });
  const schemas: Record<string, any> = {
    form_completion: Joi.object({
      ...common, title: text.required(), prompt: text.required(), form_title: text.required(),
      mode: Joi.string().valid('edit','review').required(),
      fields: Joi.array().items(Joi.object({ id: Joi.string().pattern(/^[a-z][a-z0-9_-]*$/).required(), label:text.required(), meaning:text.required(), kind:Joi.string().valid('name','age','phone','email','address').required(), answer:text.required(), initial:text, audio })).min(1).max(6),
      reference: Joi.object({title:text.required(),rows:Joi.array().items(Joi.object({label:text.required(),value:text.required()})).min(1).max(6).required(),collapsible:Joi.boolean()}),
      sources: Joi.array().items(text).min(1).max(6).unique(), check_label:text,
    }),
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
    // LX-01: contextual presentation; 1–6 scenes, each 1–6 lines; no score, no answer.
    scene_sequence: Joi.object({
      ...common, title: text.required(),
      scenes: Joi.array().items(Joi.object({
        id: Joi.string().pattern(/^[a-z0-9][a-z0-9-]*$/).required(), label: text.required(),
        cue: Joi.object({ text: text.required(), lang: Joi.string().pattern(/^[a-z]{2}$/) }).allow(null),
        image: image.allow(null), badge: Joi.object({ text: text.required() }).allow(null),
        facts: Joi.array().items(fact).max(3), lines: Joi.array().items(sceneLine).min(1).max(6).required(), localizations: Joi.any(),
      })).min(1).max(6).required(),
    }),
    // LX-02: fully authored models chosen by fact cards, optional contrast rows; no score, no answer.
    // A1-C02 Batch A: a model is one sentence (text + audio) or 1–4 authored lines (profile); optional
    // card name, speaker/addressee (perspective) and plain highlights; facts may carry a required meaning.
    pattern_explorer: Joi.object({
      ...common, title: text.required(), intro: text.allow(null), note: text.allow(null), image: image.allow(null),
      layout: Joi.string().valid('cards', 'profile', 'visitor_card', 'perspective'),
      // A1-C02 Batch B: 2–4 participants (facts optional, up to 4), explicit groups with shared facts.
      participants: Joi.array().items(Joi.object({ speaker: speaker.required(), facts: Joi.array().items(fact).max(4) })).min(2).max(4),
      groups: Joi.array().items(Joi.object({
        id: Joi.string().pattern(/^[a-z0-9][a-z0-9-]*$/).required(), members: Joi.array().items(speaker).min(2).max(4).required(), facts: Joi.array().items(fact).max(3),
      })).min(1).max(2),
      models: Joi.array().items(Joi.object({
        id: Joi.string().pattern(/^[a-z0-9][a-z0-9-]*$/).required(), name: text.allow(null), facts: Joi.array().items(fact).max(3).required(),
        text, audio, lines: Joi.array().items(line.keys({ fact: text })).min(1).max(4),
        speaker: speaker.allow(null), addressee: Joi.alternatives(speaker, Joi.array().items(speaker).min(1).max(3)).allow(null),
        referent: Joi.array().items(speaker).min(1).max(4), highlight: Joi.array().items(text),
        meaning: text.allow(null),
        contrast: Joi.array().items(Joi.object({ label: text.required(), text: text.required(), audio: audio.required(), localizations: Joi.any() })).max(3),
      }).xor('text', 'lines').and('text', 'audio').and('speaker', 'addressee')).min(2).max(4).required(),
      contrast: Joi.array().items(Joi.object({ label: text.required(), text: text.required(), audio: audio.required(), localizations: Joi.any() })).max(3),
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
  checkGroups(lesson, Joi, problems, speakerOk);
  const tl = lesson.target_language ?? {};
  if ('supporting' in tl) {
    if (!Array.isArray(tl.supporting) || tl.supporting.some((x: unknown) => typeof x !== 'string' || !x.trim())) problems.push(`${lesson.id}.target_language.supporting must be a list of phrases`);
    else for (const x of tl.supporting) if ((tl.core ?? []).includes(x) || (tl.exposure ?? []).includes(x)) problems.push(`${lesson.id}.target_language.supporting: "${x}" is also in core or exposure`);
  }
  checkRequiredArabic(lesson, problems);
  for (const sc of lesson.ai_scenarios ?? []) {
    if (!sc) continue;
    if ('localizations' in sc) checkNestedLocalizations(sc, ['situation', 'goal'], `${sc.id}`, problems);
    if ('speaker_reveal' in sc) {
      const setup = (lesson.screens ?? []).filter((x: Rec) => x.scenario_id === sc.id).flatMap((x: Rec) => [x.title, ...Object.values(x.localizations?.ar ?? {})]);
      const castOk = (sp: string, where: string) => {
        if (!(sc.characters ?? []).some((c: Rec) => c.id === sp)) problems.push(`${where}: "${sp}" isn't one of the scenario's characters`);
      };
      checkSpeakerReveal(sc.speaker_reveal, sc.turns ?? [], [sc.title, sc.situation, sc.goal, sc.learner_role, ...Object.values(sc.localizations?.ar ?? {}), ...setup], sc.id, problems, castOk);
    }
    checkTurnInstructions(sc.turns ?? [], sc.id, problems);
    if ('dividers' in sc) {
      if (!Array.isArray(sc.dividers)) problems.push(`${sc.id}.dividers must be a list`);
      else
        sc.dividers.forEach((d: Rec, i: number) => {
          if (sc.turns?.[d.at]?.speaker !== 'narrator') problems.push(`${sc.id}.dividers[${i}].at must point at a narrator line`);
          if (!(typeof d.label === 'string' && d.label.trim())) problems.push(`${sc.id}.dividers[${i}].label must be a non-empty string`);
          checkNestedLocalizations(d, ['label'], `${sc.id}.dividers[${i}]`, problems);
        });
    }
  }
  for (const s of lesson.screens || []) {
    if (!s?.id?.startsWith(`${lesson.id}-S`)) continue;
    checkLocalizations(s, problems);
    checkRoleCueHighlight(s, problems, lesson);
    if (PROPOSED_TYPES.has(s.type)) {
      const { error } = schemas[s.type].validate(s, { abortEarly: false, convert: false });
      for (const e of error?.details ?? []) problems.push(`${s.id} (${s.type}): ${e.message}`);
    }
    if (s.type === 'form_completion') {
      if (lesson.kind === 'checkpoint' || s.scored || s.critical || s.group) problems.push(s.id+': practice forms cannot be scored, grouped or used in checkpoints');
      if (s.mode === 'edit') {
        if (!Array.isArray(s.fields) || s.sources) problems.push(s.id+': edit requires fields and no sources');
        const ids=(s.fields??[]).map((f:Rec)=>f.id);
        if (new Set(ids).size!==ids.length) problems.push(s.id+': duplicate field IDs');
        for(const f of s.fields??[]) {
          if(f.audio) {
            speakerOk(f.audio.speaker,s.id+'.'+f.id);
            if(f.initial!==undefined || s.reference?.rows?.some((r:Rec)=>r.value.toLowerCase()===f.answer.toLowerCase())) problems.push(s.id+': listening answer visible in initial/reference');
          }
          if(!/[\u0600-\u06FF]/.test(f.meaning)) problems.push(s.id+': required Arabic field meaning');
        }
      } else if(s.mode==='review') {
        if(s.fields || s.reference || !s.sources?.length) problems.push(s.id+': review requires only earlier form source IDs');
        const previous=(lesson.screens??[]).slice(0,(lesson.screens??[]).indexOf(s));
        const ids:string[]=[];
        for(const id of s.sources??[]) {
          const src=previous.find((x:Rec)=>x.id===id&&x.type==='form_completion'&&x.mode==='edit');
          if(!src || !src.fields?.every((f:Rec)=>f.audio)) problems.push(s.id+': invalid earlier listening source '+id);
          else ids.push(...src.fields.map((f:Rec)=>f.id));
        }
        if(new Set(ids).size!==ids.length) problems.push(s.id+': repeated recorded field');
      }
    }
    if ('name_example' in s) {
      const n=s.name_example;
      if(s.type!=='language_card'||s.example||!Array.isArray(n?.parts)||n.parts.length<2||n.parts.length>4||n.parts.some((p:unknown)=>typeof p!=='string'||!p.trim())||!Array.isArray(n.marked)||!n.marked.length||n.marked.some((i:unknown)=>typeof i!=='number'||!Number.isInteger(i)||i<0||i>=n.parts.length)||new Set(n.marked).size!==n.marked.length) problems.push(s.id+': name_example requires 2–4 parts, marked indices and no second audio example');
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
    if (s.type === 'scene_sequence') checkSceneSequence(s, problems, speakerOk);
    if (s.type === 'guided_exchange') {
      checkTurnInstructions(s.turns ?? [], s.id, problems);
      checkAudioOnly(s, lesson, problems);
    }
    if ('compact' in s && (s.type !== 'guided_exchange' || typeof s.compact !== 'boolean')) problems.push(`${s.id}.compact: true/false, on guided_exchange only`);
    if ('information_board' in s || s.turns?.some?.((t: Rec) => t && ('reveal' in t || 'active_card' in (t.learner ?? {})))) checkInformationBoard(s, lesson, problems);
    if (s.type === 'guided_exchange' && 'speaker_reveal' in s) checkSpeakerReveal(s.speaker_reveal, s.turns ?? [], [s.title, s.situation, s.goal, ...Object.values(s.localizations?.ar ?? {})], s.id, problems, speakerOk);
    if (s.type === 'phrase_set' && Array.isArray(s.phrases)) {
      s.phrases.forEach((p: Rec, i: number) => {
        if ('meaning' in p && !(typeof p.meaning === 'string' && /[\u0600-\u06FF]/.test(p.meaning))) problems.push(`${s.id}.phrases[${i}].meaning: a required meaning (Arabic)`);
      });
    }
    if (s.type === 'pattern_explorer') checkPatternExplorer(s, problems, speakerOk);
    if (s.type === 'language_card' && 'facts' in s) checkFacts(s.facts, [s.target?.text, s.example?.text].filter(Boolean), `${s.id}.facts`, problems);
    if (s.type === 'notice') {
      if ('layout' in s && !['list', 'pairs', 'conversation'].includes(s.layout)) problems.push(`${s.id}.layout: "list", "pairs" or "conversation"`);
      // L12 review (owner approval 30 Nov 2026): a conversation needs at least two lines by characters.
      if (s.layout === 'conversation' && (s.examples ?? []).filter((e: Rec) => e.audio?.speaker && e.audio.speaker !== 'narrator').length < 2) problems.push(`${s.id}.layout "conversation": at least two examples spoken by characters (not the narrator)`);
      if ('fact_style' in s && !['tile', 'door'].includes(s.fact_style)) problems.push(`${s.id}.fact_style: "tile" or "door"`);
      if ('facts' in s) checkFacts(s.facts, [], `${s.id}.facts`, problems);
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
function checkGroups(lesson: Rec, Joi: any, problems: string[], speakerOk: (sp: string, where: string) => void = () => {}) {
  const line = Joi.object({ speaker: Joi.string().required(), text: Joi.string().trim().min(1).required(), audio: Joi.object({ text: Joi.string().required(), speaker: Joi.string().required() }).required() });
  const schema = Joi.object({
    id: Joi.string().pattern(/^[a-z0-9][a-z0-9-]*$/).required(),
    title: Joi.string().trim().min(1).allow(null),
    mode: Joi.string().valid('set', 'sequence', 'listening').required(),
    source: Joi.array().items(line).min(2).max(12),
  });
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
    if (first.group.mode !== 'listening' && members.some((m) => 'source' in m.group)) problems.push(`group "${run.id}": only a "listening" group has a source`);
    if (first.group.mode === 'listening') checkListeningGroup(run.id, members, screens.slice(0, run.start), screens.slice(run.end + 1), problems, speakerOk);
  }
}

/**
 * Shared Audio Comprehension (owner approval 30 Nov 2026): a "listening" group is 2–5 choice questions
 * about one authored conversation, `group.source` (2–12 lines with their own audio), given once on the
 * group's first screen. The questions have no stimulus of their own and never show a transcript; the
 * words come in an ordinary dialogue screen after the group. Nothing in the group may quote a line.
 */
function checkListeningGroup(id: string, members: Rec[], before: Rec[], after: Rec[], problems: string[], speakerOk: (sp: string, where: string) => void) {
  const where = `group "${id}"`;
  if (members.length > 5) problems.push(`${where}: a "listening" group has 2–5 questions`);
  if (!members[0].group.title) problems.push(`${where}: a "listening" group needs a title (it heads the shared frame)`);
  if (members.some((m) => m.type !== 'choice')) problems.push(`${where}: a "listening" group holds choice questions only`);
  if (members.some((m) => m.stimulus)) problems.push(`${where}: its questions have no stimulus of their own (the group's source is the recording)`);
  if (members.some((m) => m.transcript_after === true)) problems.push(`${where}: transcript_after must not be true (the words come after the group)`);
  if (members.slice(1).some((m) => 'source' in m.group)) problems.push(`${where}: give the source once, on the group's first screen`);
  const source: Rec[] = members[0].group.source ?? [];
  if (!source.length) return void problems.push(`${where}: a "listening" group needs a source (2–12 authored lines) on its first screen`);
  source.forEach((l, i) => {
    speakerOk(l.speaker, `${where}.source[${i}]`);
    if (l.audio?.text !== l.text || l.audio?.speaker !== l.speaker) problems.push(`${where}.source[${i}]: the audio must read its own line in its speaker's voice`);
  });
  // No leak: nothing the learner sees in the group quotes a line of the conversation.
  const norm = (x: unknown) => String(x ?? '').toLowerCase().replace(/[’']/g, "'").replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim();
  const quoted = source.map((l) => norm(l.text)).filter((t) => t.split(' ').length >= 3);
  for (const m of members) {
    const shown = [m.prompt, ...(m.context_lines ?? []), ...m.options.flatMap((o: Rec) => [o.text, o.feedback]), ...Object.values(m.localizations?.ar ?? {})];
    for (const text of shown) for (const q of quoted) if (norm(text).includes(q)) problems.push(`${m.id}: "${q}" from the conversation is shown in the question (the words come after the group)`);
  }
  // The transcript: a dialogue with the conversation's lines may come only after the group.
  const isTranscript = (s: Rec) => s.type === 'dialogue' && source.every((l) => (s.lines ?? []).some((d: Rec) => norm(d.text) === norm(l.text)));
  for (const s of before) if (isTranscript(s)) problems.push(`${s.id}: this dialogue shows the conversation before its listening group "${id}"`);
  if (!after.some(isTranscript)) problems.push(`${where}: add a dialogue with the conversation's lines after the group, so the learner can read it once the questions are done`);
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
      // open_response (owner approval 30 Nov 2026): Arabic for each checklist item and the closing text.
      if (s.type === 'open_response' && field === 'checklist') {
        if (!Array.isArray(value) || value.length !== (s.checklist ?? []).length || value.some((v: unknown) => typeof v !== 'string' || !v.trim())) problems.push(`${s.id}.localizations.${lang}.checklist: one non-empty string per checklist item (${(s.checklist ?? []).length})`);
        continue;
      }
      if (s.type === 'open_response' && field === 'feedback_done') {
        if (typeof value !== 'string' || !value.trim()) problems.push(`${s.id}.localizations.${lang}.feedback_done must be a non-empty string`);
        continue;
      }
      if (!LOCALIZABLE_FIELDS.includes(field)) problems.push(`${s.id}.localizations.${lang}.${field}: only guidance fields can be localized (${LOCALIZABLE_FIELDS.join(', ')}; on open_response also checklist and feedback_done)`);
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
function checkRoleCueHighlight(s: Rec, problems: string[], lesson: Rec = {}) {
  if ('role' in s) {
    const facts = s.role?.facts;
    // ai_conversation: owner approval 28 Nov 2026 (scripted role-play; the card stays visible at every learner turn).
    // ai_setup: LX Design Audit v1 (L03-S11), the same card on the role-play's setup screen.
    // text_input: A1-C02 Batch B (fact-based controlled writing shows the same card).
    if (!['speaking', 'text_input', 'guided_exchange', 'ai_conversation', 'ai_setup'].includes(s.type)) problems.push(`${s.id}.role: only speaking, text_input, guided_exchange, ai_setup and ai_conversation screens have a role card`);
    // A1-C02 Batch B: optional heading ("Practice card") instead of "Your role", with optional support text.
    for (const key of Object.keys(s.role ?? {})) if (!['facts', 'title', 'localizations'].includes(key)) problems.push(`${s.id}.role.${key}: unknown field`);
    if ('title' in (s.role ?? {}) && !(typeof s.role.title === 'string' && s.role.title.trim())) problems.push(`${s.id}.role.title must be a short heading`);
    if (s.role?.localizations !== undefined) {
      for (const [lang, texts] of Object.entries((s.role.localizations ?? {}) as Rec)) {
        for (const [field, value] of Object.entries((texts ?? {}) as Rec)) {
          if (field !== 'title') problems.push(`${s.id}.role.localizations.${lang}.${field}: only title`);
          else if (!s.role.title) problems.push(`${s.id}.role.localizations.${lang}.title without a base title`);
          if (typeof value !== 'string' || !value.trim()) problems.push(`${s.id}.role.localizations.${lang}.${field} must be a non-empty string`);
        }
      }
    }
    if (!Array.isArray(facts) || facts.length < 1 || facts.length > 4) problems.push(`${s.id}.role.facts: 1–4 facts`);
    for (const f of Array.isArray(facts) ? facts : []) {
      if (!f?.label?.trim?.() || !f?.value?.trim?.()) problems.push(`${s.id}.role.facts: each fact needs a label and a value`);
      else if (f.value.trim().split(/\s+/).length > 4) problems.push(`${s.id}.role.facts "${f.label}": keep the value to a few words (a fact, not a sentence)`);
    }
    // The card supports communication without giving the answer: no fact may contain an expected sentence.
    // A scripted role-play's answers are in its scenario's learner turns.
    const scenario = ['ai_conversation', 'ai_setup'].includes(s.type) ? (lesson.ai_scenarios ?? []).find((x: Rec) => x.id === s.scenario_id) : null;
    const turns = [...(s.turns ?? []), ...(scenario?.turns ?? [])];
    const answers: string[] = [...(s.accepted ?? []), ...turns.flatMap((t: Rec) => t?.learner?.accepted ?? [])];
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
    // LX-04: an optional decorative picture beside the required text cue.
    if (s.cue?.image !== undefined && s.cue.image !== null) checkImage(s.cue.image, s.id, `${s.id}.cue.image`, problems);
    for (const key of Object.keys(s.cue ?? {})) if (!['text', 'lang', 'image'].includes(key)) problems.push(`${s.id}.cue.${key}: unknown field`);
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
  // Support text anywhere (also nested in scenes, models, facts) can be switched off: never counts.
  const strings = (v: unknown): string[] =>
    typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => (k === 'localizations' ? [] : strings(x))) : [];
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

/** Nested support text (scenes, models, contrast rows, facts, scenarios): known fields that exist, non-empty. */
function checkNestedLocalizations(obj: Rec, fields: string[], where: string, problems: string[]) {
  if (!('localizations' in obj)) return;
  const loc = obj.localizations;
  if (!loc || typeof loc !== 'object' || Array.isArray(loc)) return problems.push(`${where}.localizations must be an object keyed by language code`);
  for (const [lang, texts] of Object.entries(loc as Rec)) {
    if (!/^[a-z]{2}$/.test(lang)) problems.push(`${where}.localizations: "${lang}" isn't a language code`);
    for (const [field, value] of Object.entries((texts ?? {}) as Rec)) {
      if (!fields.includes(field)) problems.push(`${where}.localizations.${lang}.${field}: only ${fields.join(', ')} can be localized here`);
      else if (!(field in obj)) problems.push(`${where}.localizations.${lang}.${field}: there is no ${field} to localize`);
      if (typeof value !== 'string' || !value.trim()) problems.push(`${where}.localizations.${lang}.${field} must be a non-empty string`);
    }
  }
}

/** The app's image rules, for images the app's validator can't see (inside proposed parts). */
function checkImage(img: Rec, screenId: string, where: string, problems: string[]) {
  if (!img || typeof img !== 'object') return problems.push(`${where} must be an image object`);
  if (typeof img.id !== 'string' || !img.id.startsWith(`${screenId.toLowerCase()}-`)) problems.push(`${where}.id must start with "${screenId.toLowerCase()}-"`);
  if (!['3:2', '1:1'].includes(img.aspect)) problems.push(`${where}.aspect must be 3:2 or 1:1`);
  if (typeof img.brief !== 'string' || !/no text/i.test(img.brief)) problems.push(`${where}.brief should say "No text in the image."`);
  if (!Array.isArray(img.characters)) problems.push(`${where}.characters must be a list`);
}

const sameWords = (a: string, b: string) => plainWords(a) === plainWords(b);

/** Facts: label + value; a mark must occur in every sentence it explains. Labels may have support text. */
function checkFacts(facts: unknown, texts: string[], where: string, problems: string[], max = 3) {
  if (!Array.isArray(facts) || !facts.length || facts.length > max) return problems.push(`${where}: 1–${max} facts`);
  facts.forEach((f: Rec, i: number) => {
    if (!f?.label?.trim?.() || !f?.value?.trim?.()) problems.push(`${where}[${i}]: each fact needs a label and a value`);
    if (f?.meaning !== undefined && f.meaning !== null && !/[\u0600-\u06FF]/.test(f.meaning)) problems.push(`${where}[${i}].meaning: the label's required meaning (Arabic)`);
    if (f?.mark !== undefined) for (const t of texts) if (!t.includes(f.mark)) problems.push(`${where}[${i}].mark "${f.mark}" isn't in "${t}"`);
    if (f) checkNestedLocalizations(f, ['label'], `${where}[${i}]`, problems);
  });
}

/** LX-01 scene_sequence: scene ids unique, images by the app's rules, speakers in the cast, audio reads the line. */
function checkSceneSequence(s: Rec, problems: string[], speakerOk: (sp: string, where: string) => void) {
  const scenes: Rec[] = Array.isArray(s.scenes) ? s.scenes : [];
  if (new Set(scenes.map((x) => x.id)).size !== scenes.length) problems.push(`${s.id}: scene ids must be unique`);
  if (s.scored || s.critical) problems.push(`${s.id}: a scene_sequence is never scored or critical`);
  if (s.activity_type !== null && s.activity_type !== undefined) problems.push(`${s.id}: a scene_sequence has no activity type (it is presentation)`);
  scenes.forEach((sc, i) => {
    const where = `${s.id}.scenes[${i}] (${sc.id})`;
    if (sc.image) checkImage(sc.image, s.id, `${where}.image`, problems);
    if (sc.facts !== undefined) checkFacts(sc.facts, [], `${where}.facts`, problems);
    checkNestedLocalizations(sc, NESTED_LOCALIZABLE, where, problems);
    (sc.lines ?? []).forEach((l: Rec, li: number) => {
      speakerOk(l.speaker, `${where}.lines[${li}]`);
      if (l.audio?.speaker !== l.speaker) problems.push(`${where}.lines[${li}]: audio speaker "${l.audio?.speaker}" isn't the line's speaker "${l.speaker}"`);
      if (l.audio?.text && l.text && !sameWords(l.audio.text, l.text)) problems.push(`${where}.lines[${li}]: audio "${l.audio.text}" doesn't read the line "${l.text}"`);
      for (const h of l.highlight ?? []) if (!String(l.text).includes(h)) problems.push(`${where}.lines[${li}].highlight "${h}" isn't in the line`);
    });
  });
}

/**
 * LX-02 pattern_explorer: authored models (audio reads the model; each profile line's audio reads
 * the line, with the line's speaker), marks and highlights in the text, speakers in the cast. For
 * substitution models (one sentence, no speaker/addressee) every card has the same fact labels.
 */
function checkPatternExplorer(s: Rec, problems: string[], speakerOk: (sp: string, where: string) => void) {
  const models: Rec[] = Array.isArray(s.models) ? s.models : [];
  const sentence = (m: Rec) => plainWords(m.text ?? (m.lines ?? []).map((l: Rec) => l.text).join(' '));
  if (new Set(models.map((m) => m.id)).size !== models.length) problems.push(`${s.id}: model ids must be unique`);
  if (new Set(models.map(sentence)).size !== models.length) problems.push(`${s.id}: two models have the same sentence`);
  if (s.scored || s.critical) problems.push(`${s.id}: a pattern_explorer is never scored or critical`);
  if (s.image) checkImage(s.image, s.id, `${s.id}.image`, problems);
  // A1-C02 review: layouts. Perspective: two participants with fixed facts; each model's speaker and
  // addressee are those two. Other layouts: every model has at least one fact.
  const layout = s.layout ?? 'cards';
  const multi = layout === 'perspective' && ((s.participants ?? []).length !== 2 || 'groups' in s || models.some((m) => Array.isArray(m.addressee) || 'referent' in m));
  if (multi) {
    checkMultiPerspective(s, models, problems, speakerOk);
  } else if (layout === 'perspective') {
    const people = (s.participants ?? []).map((p: Rec) => p.speaker);
    if (people.length !== 2) problems.push(`${s.id}: a perspective layout needs two participants`);
    (s.participants ?? []).forEach((p: Rec, i: number) => {
      speakerOk(p.speaker, `${s.id}.participants[${i}]`);
      if (!Array.isArray(p.facts)) problems.push(`${s.id}.participants[${i}].facts: required in the two-person form`);
      else checkFacts(p.facts.length ? p.facts : [{ label: 'x', value: 'x' }], [], `${s.id}.participants[${i}].facts`, problems);
    });
    models.forEach((m, i) => {
      if (!m.speaker || !people.includes(m.speaker) || !people.includes(m.addressee)) problems.push(`${s.id}.models[${i}]: speaker and addressee must be the two participants`);
    });
  } else {
    if ('participants' in s) problems.push(`${s.id}.participants: only for the perspective layout`);
    if ('groups' in s) problems.push(`${s.id}.groups: only for the perspective layout`);
    models.forEach((m, i) => {
      if ('referent' in m || Array.isArray(m.addressee)) problems.push(`${s.id}.models[${i}]: referent and addressee lists only for the perspective layout`);
    });
    models.forEach((m, i) => {
      if (!(m.facts ?? []).length) problems.push(`${s.id}.models[${i}]: at least one fact`);
    });
  }
  models.forEach((m, i) => {
    for (const [li, l] of (m.lines ?? []).entries()) {
      if (l.fact !== undefined && !(m.facts ?? []).some((f: Rec) => f.label === l.fact)) problems.push(`${s.id}.models[${i}].lines[${li}].fact "${l.fact}" isn't one of the model's fact labels`);
    }
  });
  const labels = (m: Rec) => (m.facts ?? []).map((f: Rec) => f.label).join('|');
  const substitution = models.every((m) => !m.lines && !m.speaker);
  if (substitution && models.some((m) => labels(m) !== labels(models[0] ?? {}))) problems.push(`${s.id}: every model needs the same fact labels, in the same order`);
  models.forEach((m, i) => {
    const where = `${s.id}.models[${i}] (${m.id})`;
    if (m.audio) speakerOk(m.audio.speaker, `${where}.audio`);
    if (m.audio?.text && m.text && !sameWords(m.audio.text, m.text)) problems.push(`${where}: audio "${m.audio.text}" doesn't read the model "${m.text}"`);
    if (m.speaker) {
      speakerOk(m.speaker, `${where}.speaker`);
      for (const a of Array.isArray(m.addressee) ? m.addressee : [m.addressee]) speakerOk(a, `${where}.addressee`);
      if (m.speaker === m.addressee) problems.push(`${where}: speaker and addressee must differ`);
      if (m.audio && m.audio.speaker !== m.speaker) problems.push(`${where}: audio speaker "${m.audio.speaker}" isn't the model's speaker "${m.speaker}"`);
    }
    (m.lines ?? []).forEach((l: Rec, li: number) => {
      speakerOk(l.speaker, `${where}.lines[${li}]`);
      if (l.audio?.speaker !== l.speaker) problems.push(`${where}.lines[${li}]: audio speaker "${l.audio?.speaker}" isn't the line's speaker "${l.speaker}"`);
      if (l.audio?.text && l.text && !sameWords(l.audio.text, l.text)) problems.push(`${where}.lines[${li}]: audio "${l.audio.text}" doesn't read "${l.text}"`);
    });
    for (const h of m.highlight ?? []) if (!String(m.text ?? '').includes(h)) problems.push(`${where}.highlight "${h}" isn't in the model's text`);
    (m.contrast ?? []).forEach((c: Rec, ci: number) => checkContrastRow(c, `${where}.contrast[${ci}]`, problems, speakerOk));
    if ((m.facts ?? []).length) checkFacts(m.facts, m.text ? [m.text] : [], `${where}.facts`, problems);
  });
  (s.contrast ?? []).forEach((c: Rec, i: number) => checkContrastRow(c, `${s.id}.contrast[${i}]`, problems, speakerOk));
}

/**
 * A1-C02 Batch B: multi-participant perspective (backward compatible; the two-person form is
 * unchanged). Participants 2–4, unique, in the cast, facts optional (up to 4). Groups: unique ids,
 * 2–4 unique members who are participants, a person in at most one group, and group facts only if
 * they are shared (no member has the same label with another value). Each model: one speaker who
 * is a participant; one or more addressees, unique participants, never the speaker; an optional
 * referent (who the model is about), unique participants; every line by a participant. When a
 * referent is given, the model speaker's own lines must agree with it: we/are we → the referent
 * includes the speaker and someone else; you (to the group) → the referent is the addressees;
 * they → two or more people other than speaker and addressees; he/she → one such person; I → the
 * speaker alone. Text is matched on the sentence start, so names and facts stay authored.
 */
function checkMultiPerspective(s: Rec, models: Rec[], problems: string[], speakerOk: (sp: string, where: string) => void) {
  const people: string[] = (s.participants ?? []).map((p: Rec) => p.speaker);
  if (people.length < 2 || people.length > 4) problems.push(`${s.id}: a group perspective needs 2–4 participants`);
  if (new Set(people).size !== people.length) problems.push(`${s.id}: each participant once`);
  (s.participants ?? []).forEach((p: Rec, i: number) => {
    speakerOk(p.speaker, `${s.id}.participants[${i}]`);
    if (Array.isArray(p.facts) && p.facts.length) checkFacts(p.facts, [], `${s.id}.participants[${i}].facts`, problems, 4);
  });
  const factsOf = (sp: string): Rec[] => (s.participants ?? []).find((p: Rec) => p.speaker === sp)?.facts ?? [];
  const inGroup = new Map<string, string>();
  for (const [gi, g] of (s.groups ?? []).entries()) {
    const where = `${s.id}.groups[${gi}] (${g.id})`;
    const members: string[] = g.members ?? [];
    if (new Set(members).size !== members.length) problems.push(`${where}: duplicate members`);
    for (const m of members) {
      if (!people.includes(m)) problems.push(`${where}: "${m}" isn't a participant`);
      if (inGroup.has(m) && inGroup.get(m) !== g.id) problems.push(`${where}: "${m}" is already in group ${inGroup.get(m)}`);
      inGroup.set(m, g.id);
    }
    if (Array.isArray(g.facts) && g.facts.length) {
      checkFacts(g.facts, [], `${where}.facts`, problems);
      for (const f of g.facts) {
        for (const m of members) {
          const own = factsOf(m).find((x: Rec) => x.label === f.label);
          if (own && own.value !== f.value) problems.push(`${where}.facts "${f.label}": ${m} has "${own.value}", so it isn't a shared fact`);
        }
      }
    }
  }
  if (new Set((s.groups ?? []).map((g: Rec) => g.id)).size !== (s.groups ?? []).length) problems.push(`${s.id}: group ids must be unique`);
  const start = (t: string) => plainWords(t).trim().split(' ').slice(0, 2).join(' ');
  models.forEach((m, i) => {
    const where = `${s.id}.models[${i}] (${m.id})`;
    const to: string[] = Array.isArray(m.addressee) ? m.addressee : m.addressee ? [m.addressee] : [];
    if (!m.speaker || !people.includes(m.speaker)) problems.push(`${where}: the speaker must be a participant`);
    if (!to.length) problems.push(`${where}: at least one addressee`);
    if (new Set(to).size !== to.length) problems.push(`${where}: duplicate addressees`);
    for (const a of to) if (!people.includes(a)) problems.push(`${where}: addressee "${a}" isn't a participant`);
    if (to.includes(m.speaker)) problems.push(`${where}: the speaker can't be an addressee`);
    const about: string[] | undefined = m.referent;
    if (about !== undefined) {
      if (!Array.isArray(about) || !about.length) problems.push(`${where}.referent: one or more participants`);
      else {
        if (new Set(about).size !== about.length) problems.push(`${where}.referent: duplicate people`);
        for (const r of about) if (!people.includes(r)) problems.push(`${where}.referent: "${r}" isn't a participant`);
      }
    }
    for (const [li, l] of (m.lines ?? []).entries()) if (!people.includes(l.speaker)) problems.push(`${where}.lines[${li}]: "${l.speaker}" isn't a participant`);
    if (!Array.isArray(about) || !about.length) return;
    const others = about.filter((r) => r !== m.speaker && !to.includes(r));
    const same = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));
    const own = [...(m.text ? [{ text: m.text, speaker: m.speaker }] : []), ...(m.lines ?? [])].filter((l: Rec) => l.speaker === m.speaker);
    for (const l of own) {
      const w = start(l.text);
      const bad = (why: string) => problems.push(`${where}: "${l.text}" ${why}`);
      if (/^(we|are we)\b/.test(w)) {
        if (!about.includes(m.speaker) || about.length < 2) bad('uses we: the referent must include the speaker and someone else');
      } else if (/^(you|are you)\b/.test(w)) {
        if (!same(about, to)) bad('speaks about the listeners: the referent must be the addressees');
      } else if (/^(they|are they)\b/.test(w)) {
        if (others.length !== about.length || about.length < 2) bad('uses they: the referent must be two or more people other than the speaker and listeners');
      } else if (/^(he|she|is he|is she)\b/.test(w)) {
        if (others.length !== about.length || about.length !== 1) bad('uses he/she: the referent must be one other person');
      } else if (/^(i|am i)\b/.test(w)) {
        if (!same(about, [m.speaker])) bad('uses I: the referent must be the speaker');
      }
    }
  });
}

/** A contrast row: authored sentence with its own audio; optional support text for the label and (no base field) the meaning. */
function checkContrastRow(c: Rec, where: string, problems: string[], speakerOk: (sp: string, where: string) => void) {
  speakerOk(c.audio?.speaker, `${where}.audio`);
  if (c.audio?.text && c.text && !sameWords(c.audio.text, c.text)) problems.push(`${where}: audio "${c.audio.text}" doesn't read "${c.text}"`);
  const loc = c.localizations;
  if (loc === undefined) return;
  for (const [lang, texts] of Object.entries((loc ?? {}) as Rec)) {
    for (const [field, value] of Object.entries((texts ?? {}) as Rec)) {
      if (!['label', 'meaning'].includes(field)) problems.push(`${where}.localizations.${lang}.${field}: only label and meaning`);
      if (typeof value !== 'string' || !value.trim()) problems.push(`${where}.localizations.${lang}.${field} must be a non-empty string`);
    }
  }
}

/**
 * LX-03 speaker reveal: `[{speaker, before, at}]`. `at` must be a line of that speaker; nothing the
 * learner sees before it (setup and goal texts, earlier lines, feedback of earlier learner turns)
 * may contain the hidden name.
 */
function checkSpeakerReveal(list: unknown, turns: Rec[], seenBefore: unknown[], where: string, problems: string[], speakerOk: (sp: string, where: string) => void) {
  if (!Array.isArray(list) || !list.length) return problems.push(`${where}.speaker_reveal must be a non-empty list`);
  list.forEach((r: Rec, i: number) => {
    const w = `${where}.speaker_reveal[${i}]`;
    speakerOk(r.speaker, w);
    if (!(typeof r.before === 'string' && r.before.trim())) problems.push(`${w}.before must be a label such as "New visitor"`);
    const turn = turns[r.at];
    if (!Number.isInteger(r.at) || !turn || turn.speaker !== r.speaker) problems.push(`${w}.at must be the index of a line by ${r.speaker}`);
    if (!r.speaker) return;
    const name = String(r.speaker).charAt(0).toUpperCase() + String(r.speaker).slice(1);
    const re = new RegExp(`\\b${name}\\b`);
    const early: string[] = seenBefore.filter((x): x is string => typeof x === 'string');
    turns.slice(0, Number.isInteger(r.at) ? r.at : 0).forEach((t: Rec) => {
      if (t.text) early.push(t.text);
      if (t.learner) early.push(t.learner.feedback_no_match ?? '', ...(t.learner.near_misses ?? []).map((n: Rec) => n.feedback));
    });
    const leak = early.find((x) => re.test(x));
    if (leak) problems.push(`${w}: "${name}" appears before the introduction: "${leak}"`);
  });
}

/** Drops the proposed learner-turn fields (phrases, instruction, localizations) for the app's validator. */
function stripTurnExtras(turns: Rec[], id: string, removed: string[]): Rec[] {
  return turns.map((t: Rec) => {
    if (t && !t.learner && ('reveal' in t || 'audio_only' in t)) {
      const { reveal: _drop, audio_only: _audioOnly, ...rest } = t;
      removed.push(`${id} turn extras`);
      return rest;
    }
    if (!t?.learner) return t;
    const learner: Rec = { ...t.learner };
    for (const field of ['phrases', 'instruction', 'localizations', 'active_card', 'transcribe']) {
      if (field in learner) {
        delete learner[field];
        removed.push(`${id} learner.${field}`);
      }
    }
    return { ...t, learner };
  });
}

/**
 * A learner turn's optional `instruction` (A1-C02 review, 29 Nov 2026): the task for that turn, shown
 * only for that turn. A non-empty string; support text only in localizations.<lang>.instruction; it
 * must not contain an accepted answer (it says what to do, never what to say).
 */
function checkTurnInstructions(turns: Rec[], where: string, problems: string[]) {
  turns.forEach((t: Rec, i: number) => {
    const l = t?.learner;
    if (!l) return;
    if ('instruction' in l) {
      if (!(typeof l.instruction === 'string' && l.instruction.trim())) problems.push(`${where}.turns[${i}].learner.instruction must be a non-empty string`);
      else {
        const said = plainWords(l.instruction);
        for (const a of l.accepted ?? []) {
          const words = plainWords(firstReading(a).replace(/\{\w+\}/g, ' '));
          if (words.trim().split(' ').length >= 2 && said.includes(words)) problems.push(`${where}.turns[${i}].learner.instruction gives away the answer "${a}"`);
        }
      }
    }
    if ('localizations' in l) checkNestedLocalizations(l, ['instruction'], `${where}.turns[${i}].learner`, problems);
  });
}

/**
 * Information Board (A1-C02 Batch C, owner approval 30 Nov 2026; source COMPONENT_CONTRACTS.json):
 * 1–2 fact cards beside a guided exchange. A field with `value: null` is unknown ("?") until the
 * authored partner reply that carries its `reveal` displays; a wrong or wrong-intent answer reveals
 * nothing; a skipped turn's reply reveals it as assisted. `active_card` on a learner turn marks the
 * group being asked about. `mode: "read_only"` (no reveals, every value known) is a multi-card fact board.
 */
function checkInformationBoard(s: Rec, lesson: Rec, problems: string[]) {
  const where = `${s.id}.information_board`;
  const b = s.information_board;
  if (s.type !== 'guided_exchange') return void problems.push(`${s.id}: information_board, reveal and active_card belong to guided_exchange`);
  if (!b || typeof b !== 'object') return void problems.push(`${s.id}: reveal / active_card need an information_board`);
  if (lesson.kind === 'checkpoint' || s.scored) problems.push(`${s.id}: an information board is formative practice: not scored, not in a checkpoint`);
  if ('role' in s) problems.push(`${s.id}: use the board's cards instead of a role card`);
  for (const key of Object.keys(b)) if (!['mode', 'cards'].includes(key)) problems.push(`${where}.${key}: unknown field`);
  if (!['guided_order', 'read_only'].includes(b.mode)) problems.push(`${where}.mode: "guided_order" or "read_only"`);
  const cards: Rec[] = Array.isArray(b.cards) ? b.cards : [];
  if (cards.length < 1 || cards.length > 2) problems.push(`${where}.cards: 1–2 cards`);
  const fields = new Map<string, Rec>(); // "card.field" → field
  const cardIds = new Set<string>();
  cards.forEach((c: Rec, ci: number) => {
    const cw = `${where}.cards[${ci}]`;
    for (const key of Object.keys(c ?? {})) if (!['id', 'title', 'fields'].includes(key)) problems.push(`${cw}.${key}: unknown field`);
    if (!(typeof c?.id === 'string' && /^[a-z0-9_-]+$/.test(c.id))) problems.push(`${cw}.id: a short local id`);
    else if (cardIds.has(c.id)) problems.push(`${cw}.id "${c.id}" is used twice`);
    else cardIds.add(c.id);
    if (!(typeof c?.title === 'string' && c.title.trim())) problems.push(`${cw}.title is required`);
    const fs: Rec[] = Array.isArray(c?.fields) ? c.fields : [];
    if (fs.length < 1 || fs.length > 4) problems.push(`${cw}.fields: 1–4 fields`);
    const ids = new Set<string>();
    fs.forEach((f: Rec, fi: number) => {
      const fw = `${cw}.fields[${fi}]`;
      for (const key of Object.keys(f ?? {})) if (!['id', 'label', 'meaning', 'value'].includes(key)) problems.push(`${fw}.${key}: unknown field`);
      if (!(typeof f?.id === 'string' && /^[a-z0-9_-]+$/.test(f.id))) problems.push(`${fw}.id: a short local id`);
      else if (ids.has(f.id)) problems.push(`${fw}.id "${f.id}" is used twice in the card`);
      else ids.add(f.id);
      if (!(typeof f?.label === 'string' && f.label.trim())) problems.push(`${fw}.label is required`);
      // The label's meaning is required content (shown with the support text off), like fact meanings.
      if (!(typeof f?.meaning === 'string' && /[؀-ۿ]/.test(f.meaning))) problems.push(`${fw}.meaning: the label's required Arabic meaning`);
      if (!(f?.value === null || (typeof f?.value === 'string' && f.value.trim()))) problems.push(`${fw}.value: a known value or null (unknown)`);
      else if (typeof f.value === 'string' && f.value.trim().split(/\s+/).length > 4) problems.push(`${fw}.value: a fact, not a sentence`);
      if (c?.id && f?.id) fields.set(`${c.id}.${f.id}`, f);
    });
  });
  const turns: Rec[] = Array.isArray(s.turns) ? s.turns : [];
  const revealedAt = new Map<string, number>();
  const lower = (x: unknown) => String(x ?? '').toLowerCase();
  const has = (text: unknown, value: string) => new RegExp(`(^|[^\\p{L}])${value.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}])`, 'u').test(lower(text));
  turns.forEach((t: Rec, ti: number) => {
    const tw = `${s.id}.turns[${ti}]`;
    if (t?.learner && 'active_card' in t.learner && !cardIds.has(t.learner.active_card)) problems.push(`${tw}.learner.active_card: one of the board's card ids`);
    if (!t || !('reveal' in t)) return;
    if (t.learner) return void problems.push(`${tw}.reveal: only on the partner's reply (a character turn)`);
    if (b.mode === 'read_only') problems.push(`${tw}.reveal: a read-only board reveals nothing`);
    if (!turns[ti - 1]?.learner) problems.push(`${tw}.reveal: the reply must directly follow the learner turn that asks for it`);
    const list: Rec[] = Array.isArray(t.reveal) ? t.reveal : [];
    if (!list.length) problems.push(`${tw}.reveal: a non-empty list`);
    for (const r of list) {
      for (const key of Object.keys(r ?? {})) if (!['card', 'field', 'value'].includes(key)) problems.push(`${tw}.reveal.${key}: unknown field`);
      const key = `${r?.card}.${r?.field}`;
      const f = fields.get(key);
      if (!f) { problems.push(`${tw}.reveal: no field ${key} on the board`); continue; }
      if (f.value !== null) problems.push(`${tw}.reveal: ${key} is already known (only unknown fields are revealed)`);
      if (revealedAt.has(key)) problems.push(`${tw}.reveal: ${key} is revealed twice`);
      revealedAt.set(key, ti);
      if (!(typeof r.value === 'string' && r.value.trim())) problems.push(`${tw}.reveal: ${key} needs its value`);
      else if (!has(t.text, r.value)) problems.push(`${tw}.reveal: the reply "${t.text}" doesn't state "${r.value}" (a fact is revealed only by what the partner says)`);
    }
  });
  for (const [key, f] of fields) if (f.value === null && !revealedAt.has(key)) problems.push(`${where}: ${key} is unknown and never revealed`);
  if (b.mode === 'read_only' && [...fields.values()].some((f) => f.value === null)) problems.push(`${where}: a read-only board has no unknown fields`);
  // No hidden fact before its reply: not in the title, situation, goal, card titles or known values, nor in
  // any line, instruction or feedback shown before the reply. Exception: the turn that checks a
  // hypothesis ("Are they in Room B?") names it in its own instruction; that confirms, it doesn't leak.
  for (const [key, at] of revealedAt) {
    const value = turns[at].reveal.find((r: Rec) => `${r.card}.${r.field}` === key)?.value;
    if (typeof value !== 'string') continue;
    const asker = turns[at - 1]?.learner ?? {};
    const confirms = (asker.accepted ?? []).some((a: string) => has(a.replace(/[()[\]|]/g, ' '), value));
    const shown: [string, unknown][] = [
      ['title', s.title], ['situation', s.situation], ['goal', s.goal], ...Object.entries(s.localizations?.ar ?? {}).map(([k, v]) => [`localizations.ar.${k}`, v] as [string, unknown]),
      ...cards.map((c: Rec) => [`card ${c.id} title`, c.title] as [string, unknown]),
      ...[...fields.entries()].filter(([, f]) => f.value !== null).map(([k, f]) => [`known value ${k}`, f.value] as [string, unknown]),
    ];
    turns.slice(0, at).forEach((t: Rec, ti: number) => {
      if (!t?.learner) return void shown.push([`turns[${ti}].text`, t?.text]);
      if (confirms && ti === at - 1) return;
      shown.push([`turns[${ti}].learner.instruction`, t.learner.instruction], [`turns[${ti}].learner.feedback_no_match`, t.learner.feedback_no_match],
        ...(t.learner.near_misses ?? []).map((n: Rec, ni: number) => [`turns[${ti}].learner.near_misses[${ni}].feedback`, n.feedback] as [string, unknown]),
        ...Object.values(t.learner.localizations?.ar ?? {}).map((v) => [`turns[${ti}].learner.localizations`, v] as [string, unknown]));
    });
    for (const [label, text] of shown) if (has(text, value)) problems.push(`${s.id}: the hidden fact "${value}" (${key}) is shown before its reply, in ${label}`);
  }
}

/** Audio-only replies are opt-in, formative and immediately followed by a required response.
 * A transcription is typed, exact, and cannot reveal an answer via a phrase hint or branch.
 */
function checkAudioOnly(s: Rec, lesson: Rec, problems: string[]) {
  const turns: Rec[] = s.turns ?? [];
  turns.forEach((t, i) => {
    const w = `${s.id}.turns[${i}]`;
    if ('audio_only' in t) {
      if (t.audio_only !== true || t.learner || !t.audio?.text || t.speaker === 'narrator' || !turns[i + 1]?.learner?.required || lesson.kind === 'checkpoint' || s.scored || s.text_fallback === false)
        problems.push(`${w}: audio_only requires an audio character reply followed by a required learner turn in ungraded typed-capable practice`);
      if (turns[i + 1]?.learner?.phrases?.length || turns[i + 1]?.learner?.branches?.length || s.phrase_bank?.length)
        problems.push(`${w}: audio-only response must not expose answer phrases or branches`);
    }
    if (t.learner && 'transcribe' in t.learner) {
      if (t.learner.transcribe !== true || turns[i - 1]?.audio_only !== true) problems.push(`${w}: transcribe requires a preceding audio_only reply`);
    }
  });
}
