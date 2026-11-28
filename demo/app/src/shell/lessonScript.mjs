// Renders a lesson (lc-lesson/0.2 plus the curriculum's proposed screen types) as a readable
// Markdown script: every screen in order, with what the learner sees, the right and wrong options,
// the feedback, accepted answers and conversation turns. Used by the reviewer drawer's
// "Download lesson content" button and by scripts/review_pack.mjs, so both say the same thing.
// Plain JavaScript with no imports, so Node can run it without a build step.

const nameOf = (names, id) => names[id] ?? (id ? id.charAt(0).toUpperCase() + id.slice(1) : '');
const md = (s) => String(s ?? '').replace(/\n/g, '  \n');

function options(list, names) {
  const out = [];
  for (const o of list ?? []) {
    out.push(`- ${o.correct ? '✓' : '✗'} ${md(o.text)}  \n  _Feedback:_ ${md(o.feedback)}`);
    if (o.reply) out.push(`  → ${nameOf(names, o.reply.speaker)} replies: “${md(o.reply.text)}”`);
  }
  return out;
}

function answers(spec, indent = '') {
  if (!spec?.accepted) return [];
  const out = [`${indent}- Accepted answers: ${spec.accepted.map((a) => `\`${a}\``).join(' · ')}`];
  for (const n of spec.near_misses ?? []) out.push(`${indent}- If they write \`${n.pattern}\` → ${md(n.feedback)}`);
  if (spec.feedback_no_match) out.push(`${indent}- Anything else → ${md(spec.feedback_no_match)}`);
  return out;
}

function turns(list, names) {
  const out = [];
  for (const t of list ?? []) {
    if (t.learner) {
      out.push(`- **Learner** (${t.learner.move ?? 'reply'}${t.learner.required === false ? ', optional' : ''})`);
      if (t.learner.phrases?.length) out.push(`  - Phrase help: ${t.learner.phrases.join(' · ')}`);
      out.push(...answers(t.learner, '  '));
      for (const b of t.learner.branches ?? []) out.push(`  - If \`${b.if_matches}\` → ${b.insert_turns.map((x) => `${nameOf(names, x.speaker)}: “${x.text}”`).join(' / ')}`);
    } else {
      out.push(`- ${nameOf(names, t.speaker)}: ${md(t.text)}`);
    }
  }
  return out;
}

/** The Markdown block for one screen. `n` is its 1-based position. */
export function renderScreen(s, n, names = {}, lesson = null) {
  const out = [`### Screen ${n} · ${s.id} · \`${s.type}\`${s.scored ? ' · scored' : ''}${s.critical ? ' · critical' : ''}`];
  // Proposed groups: shown together ("set") or one by one in a shared frame ("sequence").
  if (s.group) out.push(`**Group:** ${md(s.group.title ?? s.group.id)} · ${s.group.mode === 'set' ? 'shown together on one page' : 'one at a time in a shared frame'} (\`${s.group.id}\`)`);
  // Proposed support-language text (localizations.ar.<field>) follows its English field.
  const support = s.localizations ?? {};
  const field = (label, value, key) => {
    if (!value) return;
    out.push(`**${label}:** ${md(value)}`);
    for (const [lang, texts] of Object.entries(support)) if (key && texts?.[key]) out.push(`**${label} (${lang}):** ${md(texts[key])}`);
  };
  field('Eyebrow', s.eyebrow);
  field('Label', s.label);
  field('Title', s.title, 'title');
  field('Subtitle', s.subtitle, 'subtitle');
  field('Context', s.context, 'context');
  field('Situation', s.situation, 'situation');
  field('Goal', s.goal, 'goal');
  field('Instruction', s.instruction);
  field('Intro', s.intro, 'intro');
  field('Explanation', s.explanation, 'explanation');
  field('Body', s.body);
  if (s.listen_first) out.push('**Listen first:** the words stay hidden until the learner has heard the conversation.');
  if (s.features?.length) out.push(...s.features.map((f) => `- ${md(f)}`));
  if (s.lines?.length) out.push(...s.lines.map((l) => `- ${nameOf(names, l.speaker)}: ${md(l.text)}`));
  if (s.turn) out.push(`${nameOf(names, s.turn.speaker)} says: “${md(s.turn.text)}”`);
  if (s.target) out.push(`**Target:** ${md(s.target.text)}${s.target.highlight ? ` (marked: ${s.target.highlight.join(', ')})` : ''}`);
  field('Meaning', s.meaning, 'meaning');
  if (s.translation?.ar) out.push(`**Arabic (tap to reveal):** ${s.translation.ar}`);
  if (s.example) out.push(`**Example:** ${md(s.example.text)}${s.example.highlight ? ` (marked: ${s.example.highlight.join(', ')})` : ''}`);
  if (s.phrases?.length) out.push(...s.phrases.map((p, i) => `- ${md(p.text)}${s.lead_first ? (i === 0 ? ' (main phrase, shown large)' : ' (also correct)') : ''}`));
  if (s.items?.length && s.type !== 'reorder') {
    out.push(...s.items.map((i) => (typeof i === 'string' ? `- ${md(i)}` : `- ${i.label ? `${i.label}: ` : ''}${md(i.text)}`)));
  }
  if (s.examples?.length) out.push(...s.examples.map((e) => `- ${e.label ? `(${e.label}) ` : ''}${md(e.text)}`));
  if (s.groups?.length) {
    if (s.columns) out.push(`Columns: ${s.columns.join(' → ')}`);
    for (const g of s.groups) {
      out.push(`- **${g.label}**`);
      for (const r of g.rows) out.push(`  - ${r.forms.join(' → ')} — ${md(r.example.text)}`);
    }
  }
  if (s.type === 'matching') {
    const text = (list, id) => list.find((x) => x.id === id)?.text ?? id;
    out.push('**Pairs (shown shuffled):**', ...s.pairs.map(([l, r]) => `- ${md(text(s.left, l))} ↔ ${md(text(s.right, r))}`));
  }
  if (s.model) out.push(`**Model:** ${md(s.model.text)}`);
  if (s.focus) out.push(`**Focus (${s.focus.kind}):** ${md(s.focus.marked_text)}`);
  field('Tip', s.tip);
  if (s.partner?.audio) out.push(`${nameOf(names, s.partner.audio.speaker)} says: “${md(s.partner.audio.text)}”`);
  if (s.stimulus?.audio) out.push(`**Audio (${nameOf(names, s.stimulus.audio.speaker)}):** ${md(s.stimulus.audio.text)}`);
  if (s.stimulus?.text) out.push(`**Text:** ${md(s.stimulus.text)}`);
  if (s.context_lines?.length) out.push(...s.context_lines.map((l) => `> ${md(l)}`));
  if (s.role?.facts?.length) out.push(`**Role card (always visible):** ${s.role.facts.map((f) => `${f.label}: ${f.value}`).join(' · ')}`);
  field('Prompt', s.prompt, 'prompt');
  if (s.cue) out.push(`**Cue (shown large${s.cue.lang ? `, ${s.cue.lang}` : ''}):** ${md(s.cue.text)}`);
  if (s.support?.text) out.push(`**Support (${s.support.kind}):** ${md(s.support.text)}`);
  field('Secondary text', s.secondary_text, 'secondary_text');
  if (s.phrase_bank?.length) out.push(`**Phrase bank:** ${s.phrase_bank.join(' · ')}`);
  if (s.options) out.push(...options(s.options, names));
  if (s.check) out.push(`**Quick check:** ${md(s.check.prompt)}`, ...(s.check.stimulus?.audio ? [`Audio (${nameOf(names, s.check.stimulus.audio.speaker)}): ${md(s.check.stimulus.audio.text)}`] : []), ...options(s.check.options, names));
  if (s.type === 'reorder') {
    out.push(`Tiles: ${s.items.map((i) => `[${i}]`).join(' ')}`, `Correct order: ${s.correct_orders.map((o) => o.join(' ')).join(' | ')}`);
    field('If right', s.feedback_correct);
    field('If wrong', s.feedback_incorrect);
  }
  if (['text_input', 'speaking', 'pronunciation'].includes(s.type)) {
    out.push(...answers(s));
    field('If right', s.feedback_success ?? s.feedback_clear);
  }
  if (s.turns) out.push(...turns(s.turns, names));
  if (s.type === 'ai_conversation' || s.type === 'ai_setup') {
    const sc = lesson?.ai_scenarios?.find((x) => x.id === s.scenario_id);
    if (sc && s.type === 'ai_conversation') {
      out.push(`**Scenario ${sc.id} · ${sc.title}** (${sc.mode})`, `Situation: ${md(sc.situation)}`, `Learner role: ${md(sc.learner_role)}`, ...turns(sc.turns, names));
    }
    if (s.useful_language?.length) out.push(`**Useful language:** ${s.useful_language.join(' · ')}`);
  }
  if (s.look_for?.length) out.push(...s.look_for.map((w) => `- Spotted if present: ${md(w.feedback)}`));
  if (s.watch_for?.length) out.push(...s.watch_for.map((w) => `- Tip if this slip appears: ${md(w.feedback)}`));
  if (s.checklist?.length) out.push(...s.checklist.map((c) => `- [ ] ${md(c)}`));
  field('After submitting', s.feedback_done);
  if (s.type === 'matching') {
    field('If all right', s.feedback_success);
    field('If some are wrong', s.feedback_retry);
  }
  if (s.type === 'guided_exchange') field('When finished', s.feedback_success);
  field('Note', s.note, 'note');
  out.push(`_Button: ${s.cta}_`);
  return out.join('\n\n');
}

/** The whole lesson as Markdown. `characters` is the chapter cast ({ id, name }), for speaker names. */
export function renderLesson(lesson, characters = []) {
  const names = Object.fromEntries(characters.filter((c) => c.name).map((c) => [c.id, c.name]));
  const tl = lesson.target_language ?? {};
  const head = [
    `# ${lesson.id} · ${lesson.title}`,
    `_${lesson.kind ?? 'lesson'} · about ${lesson.estimated_minutes ?? '?'} min · ${lesson.screens.length} screens_`,
    `**Promise to the learner:** ${md(lesson.learner_promise)}`,
    `**Objective:** ${md(lesson.micro_objective)}`,
    `**New language:** ${(tl.core ?? []).join('; ') || '—'}`,
    `**Heard but not taught:** ${(tl.exposure ?? []).join('; ') || '—'}`,
    `**Recycled from earlier:** ${(lesson.recycled_language ?? []).join('; ') || '—'}`,
  ];
  const c = lesson.completion;
  const tail = c
    ? [`## End of lesson`, `**${md(c.title)}** ${md(c.ability)}`, ...(c.recap ?? []).map((r) => `- ${md(r)}`), c.next_preview ? `_${md(c.next_preview)}_` : '']
    : [];
  return [...head, '## Screens', ...lesson.screens.map((s, i) => renderScreen(s, i + 1, names, lesson)), ...tail].join('\n\n') + '\n';
}
