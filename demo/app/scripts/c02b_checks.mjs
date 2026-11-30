// Runtime checks for A1-C02 Batch B (L08, L07, L04, L09) in the built preview, against the design
// package's browser acceptance list (IMPLEMENTATION_AND_QA.md): group membership, speaker /
// listeners / referent in the multi-participant perspective explorer (two, three and four people),
// current model text and audio, audio stopping on change, required Arabic with the support text
// off, 320 px, keyboard and accessible names, profile cards, "Practice card" role cards, per-turn
// instructions, the "Yes, we're." guard, hidden listening transcripts, skipped lines, pictures off.
// Usage: node demo/app/scripts/c02b_checks.mjs [--shots <dir>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCurriculum, resolve } from './lib/curriculum.mjs';
import { answerFor, answerScreen, continueUnlocked, cta, isPresentationStep, launchBrowser, shownWith, typeAnswer, visitSteps, wait } from './lib/play.mjs';
import { finish, makeChecks } from './lib/checks.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const DEMO = path.join(ROOT, 'demo');
const args = process.argv.slice(2);
const SHOTS = args.includes('--shots') ? path.resolve(args[args.indexOf('--shots') + 1]) : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const cur = loadCurriculum(ROOT);
const lessonOf = (id) => resolve(cur, id).lessons[0];
const screenOf = (lesson, short) => lessonOf(lesson).screens.find((s) => s.id.endsWith(`-${short}`));
const { results, check, openPage, goTo, speech, clearSpeech, answers, shot, noHorizontalScroll, mainText } = makeChecks({ DEMO, SHOTS, lessonOf });
const LESSONS = ['A1-C02-L08', 'A1-C02-L07', 'A1-C02-L04', 'A1-C02-L09'];
// Owner policy (29 Nov 2026): optional Topic Explorer vocabulary, never required in the course.
const OPTIONAL_TOPIC_WORDS = ['Mexico', 'Spain', 'Turkey', 'Mexican', 'Spanish', 'Turkish', 'British', 'American'];
const NAMES = { maya: 'Maya', mia: 'Mia', alex: 'Alex', leo: 'Leo', nora: 'Nora', eli: 'Eli' };
const list = (ids) => (ids.length === 1 ? NAMES[ids[0]] : `${ids.slice(0, -1).map((x) => NAMES[x]).join(', ')} and ${NAMES[ids.at(-1)]}`);
const asList = (a) => (Array.isArray(a) ? a : a ? [a] : []);
const flat = (x) => x.replace(/\s+/g, ' ');
// Labels are drawn in capitals by CSS (innerText returns them so); compare English case-insensitively.
const has = (text, w) => text.toLowerCase().includes(w.toLowerCase());
const browser = await launchBrowser();

// ── 1. Multi-participant perspective: L08-S08 (3 people, group), L08-S19 (room check), L04-S04
//      (speaker ≠ referent), L09-S19 (4 people: member → outsider → third person) ─────────────
for (const [L, short] of [['A1-C02-L08', 'S08'], ['A1-C02-L08', 'S19'], ['A1-C02-L04', 'S04'], ['A1-C02-L09', 'S19']]) {
  for (const support of ['ar', 'off']) {
    const s = screenOf(L, short);
    const tag = `${L.slice(-3)}-${short} (support ${support})`;
    const { page, url } = await openPage(browser, { width: support === 'off' ? 320 : 390, height: 760, support });
    await goTo(page, url, L, short);
    await wait(page, 500);
    check(`${tag}: Continue waits until every view is opened`, await cta(page).isDisabled());
    check(`${tag}: no audio by itself`, (await speech(page)).length === 0);
    check(`${tag}: the multi-participant stage is used`, (await page.locator('[data-stage-multi]').count()) === 1);
    for (const m of s.models) {
      await page.locator(`[data-model="${m.id}"]`).click();
      await wait(page, 250);
      const to = asList(m.addressee);
      const about = m.referent ?? [];
      const stage = flat(await page.locator('[data-stage]').innerText());
      // Every participant with name and fixed facts (and required label meanings), the same in every view.
      for (const p of s.participants) {
        // Compact scene (owner review, 30 Nov 2026): the people spoken about show every fact with its label meaning; others their values.
        const full = !about.length || about.includes(p.speaker);
        check(`${tag} view ${m.id}: ${NAMES[p.speaker]} shown with fixed facts`, stage.includes(NAMES[p.speaker]) && (p.facts ?? []).every((f) => stage.includes(f.value) && (!full || !f.meaning || stage.includes(f.meaning))));
        const el = page.locator(`[data-participant="${p.speaker}"]`);
        const got = [];
        for (const r of ['speaking', 'listening', 'about']) if ((await el.getAttribute(`data-${r}`)) === 'true') got.push(r);
        const want = [p.speaker === m.speaker && 'speaking', to.includes(p.speaker) && 'listening', about.includes(p.speaker) && 'about'].filter(Boolean);
        check(`${tag} view ${m.id}: ${NAMES[p.speaker]} marked ${want.join('+') || 'none'} (data attributes)`, got.join(' ') === want.join(' '), got.join(' '));
      }
      // No visible role badges (owner review, 30 Nov 2026): roles are shown by rings and arrows.
      check(`${tag} view ${m.id}: no visible Speaking / Listening / About badges`, !/\b(speaking|listening|about)\b/i.test(stage));
      // Group membership: outlined box with exactly its members (and genuinely shared facts).
      for (const g of s.groups ?? []) {
        const box = page.locator(`[data-group="${g.id}"]`);
        const inside = await box.locator('[data-participant]').evaluateAll((els) => els.map((e) => e.getAttribute('data-participant')));
        check(`${tag} view ${m.id}: group ${g.id} holds ${g.members.join(', ')} only`, JSON.stringify(inside) === JSON.stringify(g.members), inside.join(','));
        for (const f of g.facts ?? []) check(`${tag} view ${m.id}: shared group fact ${f.label}: ${f.value}`, (await box.locator('[data-group-facts]').innerText()).includes(f.value));
      }
      // Arrows from the speaker to each listener, and the screen-reader sentence.
      const arrows = ((await page.locator('[data-stage] svg[data-arrows]').getAttribute('data-arrows')) ?? '').split(' ').filter(Boolean);
      check(`${tag} view ${m.id}: arrows ${NAMES[m.speaker]} → ${list(to)}`, JSON.stringify([...arrows].sort()) === JSON.stringify([...to].sort()) && (await page.locator(`[data-participant="${m.speaker}"]`).getAttribute('data-speaking')) === 'true', arrows.join(','));
      const sr = (await page.locator('[data-stage-label]').innerText()).trim();
      const expected = about.length ? `${NAMES[m.speaker]} speaks to ${list(to)} about ${list(about)}` : `${NAMES[m.speaker]} speaks to ${list(to)}`;
      check(`${tag} view ${m.id}: screen readers hear "${expected}"`, sr === expected, sr);
      // Only this model's authored lines; each plays exactly its own text.
      const panel = page.locator(`[data-model-panel="${m.id}"]`);
      const shown = flat(await panel.innerText());
      const own = m.lines.map((l) => l.text);
      const others = s.models.filter((o) => o.id !== m.id).flatMap((o) => o.lines.map((l) => l.text)).filter((t) => !own.includes(t));
      check(`${tag} view ${m.id}: its own lines only`, own.every((t) => shown.includes(t)) && others.every((t) => !shown.includes(t)));
      for (const [i, l] of m.lines.entries()) {
        await clearSpeech(page);
        await panel.locator('[data-model-line]').nth(i).getByRole('button').first().click();
        await wait(page, 120);
        const log = (await speech(page)).filter((e) => e.event === 'start').map((e) => e.text);
        check(`${tag} view ${m.id} line ${i + 1}: plays "${l.audio.text}" only`, log.length === 1 && log[0] === l.audio.text, log.join(' | '));
      }
      if (support === 'off') check(`${tag} view ${m.id}: no horizontal scroll at 320 px`, await noHorizontalScroll(page));
      await shot(page, `${L.slice(-3)}-${short}-${m.id}-${support}`);
    }
    // Speaker distinct from referent (L04: Maya speaks about Leo).
    if (L === 'A1-C02-L04') {
      await page.locator(`[data-model="${s.models[0].id}"]`).click();
      check(`${tag}: speaker and referent are different people (Maya speaks, Leo is About)`, (await page.locator('[data-participant="maya"]').getAttribute('data-speaking')) === 'true' && (await page.locator('[data-participant="leo"]').getAttribute('data-about')) === 'true' && (await page.locator('[data-participant="leo"]').getAttribute('data-speaking')) === 'false');
      // Compact scene (owner review, 30 Nov 2026): the referent is marked by a dashed ring, not a badge.
      const leoText = flat(await page.locator('[data-participant="leo"]').innerText());
      check(`${tag}: Leo (spoken about) has the dashed ring and no visible badge`, (await page.locator('[data-participant="leo"] .border-dashed').count()) === 1 && !/about/i.test(leoText));
    }
    // Keyboard: Tab to a view and choose it with Space.
    const last = s.models.at(-1);
    await page.locator(`[data-model="${s.models[0].id}"]`).focus();
    await page.locator(`[data-model="${last.id}"]`).focus();
    await page.keyboard.press('Space');
    await wait(page, 200);
    check(`${tag}: a view can be chosen with the keyboard`, (await page.locator(`[data-model="${last.id}"]`).getAttribute('aria-checked')) === 'true');
    // Switching views stops the playing audio.
    await page.evaluate(() => (window.__speech.slow = true));
    await clearSpeech(page);
    await page.locator(`[data-model-panel="${last.id}"] [data-model-line]`).first().getByRole('button').first().click();
    await wait(page, 150);
    await page.locator(`[data-model="${s.models[0].id}"]`).click();
    await wait(page, 300);
    check(`${tag}: changing view stops the playing audio`, (await speech(page)).some((e) => e.event === 'cancel'));
    await page.evaluate(() => (window.__speech.slow = false));
    check(`${tag}: Continue unlocked after every view (audio not required)`, await continueUnlocked(page));
    const ar = s.localizations?.ar?.note;
    if (ar) check(`${tag}: optional Arabic note ${support === 'off' ? 'hidden' : 'shown'}`, support === 'off' ? !(await mainText(page)).includes(ar) : (await mainText(page)).includes(ar));
    await cta(page).click();
    await wait(page, 400);
    check(`${tag}: opening views records no answer`, !(s.id in (await answers(page))));
    await page.context().close();
  }
}
// Old two-person explorers keep their own stage.
{
  const { page, url } = await openPage(browser, { width: 320, height: 700, support: 'off' });
  for (const [L, short] of [['A1-C02-L06', 'S21'], ['A1-C02-L03', 'S28']]) {
    await goTo(page, url, L, short);
    check(`${L.slice(-3)}-${short} (accepted Batch A): the two-person form uses the compact scene: one arrow, no visible badges`, (await page.locator('[data-stage-multi]').count()) === 0 && (await page.locator('[data-stage] svg [data-arrow]').count()) === 1 && !/\b(speaking|listening)\b/i.test(await page.locator('[data-stage]').innerText()));
  }
  await page.context().close();
}

// ── 2. Profiles: L07-S02 (country vs nationality), L09-S21 (shared vs different) ───────────────
for (const support of ['ar', 'off']) {
  const { page, url } = await openPage(browser, { width: 320, height: 700, support });
  const s = await goTo(page, url, 'A1-C02-L07', 'S02');
  for (const m of s.models) {
    await page.locator(`[data-model="${m.id}"]`).click();
    await wait(page, 200);
    for (const f of m.facts) {
      const g = flat(await page.locator(`[data-model-panel="${m.id}"] [data-fact-group="${f.label}"]`).innerText());
      const mine = m.lines.filter((l) => l.fact === f.label).map((l) => l.text);
      check(`L07-S02 (${support}) ${m.name}: ${f.label} ${f.value} with ${f.meaning} and its sentence`, g.includes(f.value) && g.includes(f.meaning) && mine.every((t) => g.includes(t)));
    }
  }
  const s21 = await goTo(page, url, 'A1-C02-L09', 'S21');
  for (const m of s21.models) {
    await page.locator(`[data-model="${m.id}"]`).click();
    await wait(page, 200);
    const shown = flat(await page.locator(`[data-model-panel="${m.id}"]`).innerText());
    check(`L09-S21 (${support}) ${m.name}: both member rows with their own facts`, m.facts.every((f) => shown.toLowerCase().includes(f.label.toLowerCase()) && shown.includes(f.value)));
  }
  const mixed = s21.models.find((m) => m.id === 'different');
  check('L09-S21: the mixed pair has no shared-role sentence (their roles differ)', !mixed.lines.some((l) => /They're (students|teachers)/.test(l.text)));
  if (support === 'off') check('L09-S21: no horizontal scroll at 320 px', await noHorizontalScroll(page));
  await shot(page, `L09-S21-${support}`);
  await page.context().close();
}

// ── 3. Practice cards, guard, per-turn instructions, skipped lines ───────────────────────────────
for (const support of ['ar', 'off']) {
  const { page, url } = await openPage(browser, { width: 320, height: 640, support });
  for (const [L, short] of [['A1-C02-L08', 'S10'], ['A1-C02-L08', 'S23'], ['A1-C02-L04', 'S10'], ['A1-C02-L09', 'S27']]) {
    const s = await goTo(page, url, L, short);
    const card = page.locator('[data-role-card]');
    const t = flat(await card.innerText());
    check(`${L.slice(-3)}-${short} (${support}): role card headed "Practice card"${support === 'ar' ? ' with بطاقة تدريبية' : ', Arabic heading hidden'}`, /practice card/i.test(t) && (support === 'ar') === t.includes('بطاقة تدريبية') && (await card.getAttribute('aria-label')) === 'Practice card');
    check(`${L.slice(-3)}-${short} (${support}): every fact on the card`, s.role.facts.every((f) => t.toLowerCase().includes(f.label.toLowerCase()) && t.includes(f.value)));
  }
  await page.context().close();
}
{
  const { page, url } = await openPage(browser, { width: 390, height: 844, support: 'off' });
  for (const bad of ["Yes, we're.", 'Yes we’re', "Yes, we're. And you?"]) {
    await goTo(page, url, 'A1-C02-L08', 'S15');
    await typeAnswer(page, bad);
    check(`L08-S15 guard: "${bad}" rejected with the full-form feedback`, (await mainText(page)).includes('In a short answer, use the full form: Yes, we are.') && (await cta(page).isDisabled()));
    await page.getByRole('button', { name: /^try again$/i }).last().click();
    await typeAnswer(page, 'Yes, we are.');
    check(`L08-S15 guard: then "Yes, we are." accepted`, await continueUnlocked(page));
  }
  const s24 = await goTo(page, url, 'A1-C02-L08', 'S24');
  const learners = s24.turns.filter((t) => t.learner);
  for (const [i, t] of learners.entries()) {
    await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
    if (i === 1) {
      await typeAnswer(page, "Yes, we're.");
      check('L08-S24 turn 2 guard: "Yes, we\'re." rejected', (await mainText(page)).includes('In a short answer, use the full form: Yes, we are.'));
      await typeAnswer(page, "Yes, we're from Italy.");
    } else await typeAnswer(page, answerFor(t.learner));
  }
  check('L08-S24: "Yes, we\'re from Italy." (a full sentence) is accepted and the role-play completes', await continueUnlocked(page));
  // A skipped line: the end message stays neutral and the line is marked as skipped, not answered.
  const s28 = await goTo(page, url, 'A1-C02-L04', 'S28');
  await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
  await typeAnswer(page, 'Banana.');
  await typeAnswer(page, 'Banana.');
  await page.getByRole('button', { name: /skip/i }).last().click();
  for (const t of s28.turns.filter((x) => x.learner).slice(1)) {
    await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
    await typeAnswer(page, answerFor(t.learner));
  }
  await wait(page, 600);
  const end = await mainText(page);
  check('L04-S28 skipped line: neutral end message "You practised the conversation."', end.includes('You practised the conversation.') && !/well done|correct|matches the task/i.test(end.split('You practised the conversation.')[1] ?? ''));
  check('L04-S28 skipped line: the skipped line is shown as the model, marked apart (dashed bubble)', (await page.locator('main .border-dashed').count()) >= 1);
  await cta(page).click();
  await wait(page, 400);
  const log = (await answers(page))[s28.id];
  check('L04-S28 skipped line: not recorded as right on the first try', log === false, JSON.stringify(log));
  await page.context().close();
}
for (const [L, short] of [['A1-C02-L08', 'S24'], ['A1-C02-L07', 'S32'], ['A1-C02-L04', 'S28'], ['A1-C02-L09', 'S29']]) {
  for (const support of ['ar', 'off']) {
    const s = screenOf(L, short);
    const tag = `${L.slice(-3)}-${short} (support ${support})`;
    const { page, url } = await openPage(browser, { width: 320, height: 640, support });
    await goTo(page, url, L, short);
    const learners = s.turns.filter((t) => t.learner);
    const seen = [];
    const cardInView = [];
    for (const [i, t] of learners.entries()) {
      await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
      const shownList = await page.locator('[data-turn-instruction]').allInnerTexts();
      const box = await page.locator('[data-turn-instruction]').boundingBox();
      const rc = await page.locator('[data-role-card]').boundingBox();
      seen.push(shownList.length === 1 && shownList[0].includes(t.learner.instruction));
      cardInView.push(!!rc && rc.y >= 0 && rc.y + rc.height <= 640);
      const ar = t.learner.localizations?.ar?.instruction;
      if (ar) check(`${tag} turn ${i + 1}: Arabic instruction ${support === 'off' ? 'hidden' : 'shown'}`, support === 'off' ? !shownList.join(' ').includes(ar) : shownList.join(' ').includes(ar));
      check(`${tag} turn ${i + 1}: the instruction is on screen with the answer box (320×640)`, !!box && box.y >= 0 && box.y + box.height <= 640);
      check(`${tag} turn ${i + 1}: no model answer before trying`, !(await page.locator('main').innerText()).includes(answerFor(t.learner)), answerFor(t.learner));
      await typeAnswer(page, answerFor(t.learner));
    }
    check(`${tag}: each turn shows its own instruction, one at a time`, seen.length === learners.length && seen.every(Boolean), seen.join(','));
    check(`${tag}: the practice card is in view at all ${cardInView.length} learner turns`, cardInView.every(Boolean), cardInView.join(','));
    const rcText = flat(await page.locator('[data-role-card]').innerText());
    check(`${tag}: the practice card shows every fact`, s.role.facts.every((f) => rcText.toLowerCase().includes(f.label.toLowerCase()) && rcText.includes(f.value)), rcText);
    if (support === 'off') await shot(page, `${L.slice(-3)}-${short}-end-320`);
    await page.context().close();
  }
}

// ── 4. Required content with support off, notices, set labels, text card, pictures off ──────────
{
  const { page, url } = await openPage(browser, { width: 320, height: 700, support: 'off' });
  await goTo(page, url, 'A1-C02-L07', 'S05');
  const set1 = await mainText(page);
  check('L07 set 1: each nationality with its country label and required meaning (support off)', ['Country: Egypt', 'Egyptian', 'مصري / مصرية', 'Country: Brazil', 'Brazilian', 'Country: Japan', 'Japanese', 'ياباني / يابانية'].every((w) => has(set1, w)));
  await shot(page, 'L07-S05-set');
  // Topic-policy refactor: L04 and L09 introduce no nationality words; L09 opens with introductions.
  const l04 = lessonOf('A1-C02-L04');
  const l09 = lessonOf('A1-C02-L09');
  check('L04 and L09 (v1.1): no word cards or nationality matching', ![...l04.screens, ...l09.screens].some((x) => ['language_card', 'matching'].includes(x.type)));
  check('L09 (v1.1): opens with the friends scene, then this/these', l09.screens[1].id.endsWith('-S13') && l09.screens[2].id.endsWith('-S14'));
  await goTo(page, url, 'A1-C02-L08', 'S05');
  const p5 = await page.locator('[data-notice-pair]').allInnerTexts();
  // Owner review (29 Nov 2026): the Arabic labels give the student/teacher meanings; no شخصان (two people).
  check('L08-S05: pairs a student → students, a teacher → teachers, labelled طالب واحد / طلاب: اثنان أو أكثر, معلم واحد / معلمون: اثنان أو أكثر', p5.length === 2 && p5[0].includes('a student') && p5[0].includes('students') && p5[1].includes('teachers') && p5[0].includes('طالب واحد') && p5[0].includes('طلاب: اثنان أو أكثر') && p5[1].includes('معلم واحد') && p5[1].includes('معلمون: اثنان أو أكثر') && !(await mainText(page)).includes('شخصان'));
  await goTo(page, url, 'A1-C02-L08', 'S12');
  check('L08-S12: question → group answer pairs', (await page.locator('[data-notice-pair]').count()) === 2);
  check('L08-S12: the owner\'s explanation', flat(await mainText(page)).includes('Use you to ask the group. Use we to answer for the group. Use the full form in a positive short answer.'));
  await goTo(page, url, 'A1-C02-L08', 'S14');
  check('L08-S14: the English prompt puts the learner in the group', flat(await mainText(page)).includes('You are both students. Alex asks: Are you students?'));
  // L09 transfer practice (owner review): S27 practises new facts; S31 is a fresh mixed-role pair in Room A.
  await goTo(page, url, 'A1-C02-L09', 'S27');
  const c27 = flat(await page.locator('[data-role-card]').innerText());
  check('L09-S27: the practice card shows Teachers and Room B, not the S26 model facts', has(c27, 'Teachers') && has(c27, 'Room B') && !has(c27, 'Room A'));
  await typeAnswer(page, "They're students and they're in Room A.");
  check('L09-S27: copying the S26 model gets the example feedback, not success', (await mainText(page)).includes('That is the example. Use the card: teachers, Room B.') && (await cta(page).isDisabled()));
  await page.getByRole('button', { name: /^try again$/i }).last().click();
  await typeAnswer(page, "They are teachers and they're in Room B.");
  check('L09-S27: a mixed full/contracted joined sentence is accepted', await continueUnlocked(page));
  await goTo(page, url, 'A1-C02-L09', 'S31');
  const c31 = flat(await page.locator('[data-role-card]').innerText());
  check('L09-S31: a fresh mixed-role pair (Visitor A student, Visitor B teacher), both in Room A; no recurring name', has(c31, 'Visitor A') && has(c31, 'Visitor B') && has(c31, 'Student · Room A') && has(c31, 'Teacher · Room A') && !/Eli|Daniel|Nora|Emma/.test(c31));
  await goTo(page, url, 'A1-C02-L04', 'S22');
  const p22 = await page.locator('[data-notice-pair]').allInnerTexts();
  check('L04-S22: He is → He\'s, She is → She\'s', p22.length === 2 && p22[0].includes('He is Daniel.') && p22[0].includes("He's Daniel.") && p22[1].includes("She's Sofia."));
  await goTo(page, url, 'A1-C02-L07', 'S21');
  check('L07-S21: the stressed parts are marked (nese, nese, tal)', JSON.stringify(await page.locator('main strong').allInnerTexts()).includes('tal'));
  await goTo(page, url, 'A1-C02-L04', 'S24');
  check('L04-S24: the visitor note is shown as text', (await mainText(page)).includes("She's Sofia. She's Chinese. She's a student."));
  // Scene sequence: Continue waits for every scene.
  await goTo(page, url, 'A1-C02-L08', 'S02');
  check('L08-S02: the footer offers "Next scene" first (Continue only after both scenes)', /next scene/i.test(await cta(page).innerText()));
  const s2 = await mainText(page);
  // Owner acceptance (30 Nov 2026): the recurring-character encounter gives Maya and Mia no shared country.
  check('L08-S02: scene facts shown (Maya / Mia: Student), no shared country and no "We\'re from Egypt."', ['Maya', 'Mia', 'Student'].every((w) => has(s2, w)) && !has(s2, 'Group country') && !has(s2, 'Egypt'));
  await goTo(page, url, 'A1-C02-L08', 'S08');
  const s8 = flat(await mainText(page));
  check('L08-S08: role facts and student models only (no Country fact, no Egypt model)', has(s8, 'Student') && has(s8, 'Teacher') && !has(s8, 'Country') && !has(s8, 'Egypt') && lessonOf('A1-C02-L08').screens.find((x) => x.id.endsWith('-S08')).models.every((m) => m.lines.length === 2 && m.lines.every((l) => /students\.$/.test(l.text))));
  await goTo(page, url, 'A1-C02-L08', 'S11');
  const s11 = flat(await mainText(page));
  check('L08-S11: a role-play with practice visitors (Visitor 1, Visitor 2), not recurring names', has(s11, 'Role-play: you and your partner are two visitors.') && has(s11, 'Visitor 1') && has(s11, 'Visitor 2') && has(s11, 'Japan') && !/\b(Mia|Nora|Maya)\b/.test(s11));
  await page.context().close();

  const off = await openPage(browser, { width: 320, height: 700, support: 'off', query: '?images=off' });
  for (const [L, short, must] of [['A1-C02-L08', 'S02', 'We\'re students.'], ['A1-C02-L08', 'S19', 'Room B'], ['A1-C02-L09', 'S13', 'This is my friend, Mia.'], ['A1-C02-L09', 'S14', 'These are my friends, Leo and Mia.'], ['A1-C02-L08', 'S05', 'students']]) {
    await goTo(off.page, off.url, L, short);
    check(`${L.slice(-3)}-${short} pictures off: no picture frame, the text content remains`, (await off.page.locator('main img, [data-image-fallback]').count()) === 0 && !/picture/i.test(await mainText(off.page)) && has(await mainText(off.page), must));
  }
  await off.page.context().close();
}

// ── 5. Whole lessons at 320 px, support off: recall cues, hidden transcripts, layout ─────────────
for (const L of LESSONS) {
  const lesson = lessonOf(L);
  const { page, url } = await openPage(browser, { width: 320, height: 640, support: 'off' });
  await page.goto(`${url}#/${L}`);
  await wait(page, 600);
  const wide = [];
  let stopped = null;
  const topicHits = [];
  for (const [i, s] of lesson.screens.entries()) {
    if (shownWith(lesson, i)) continue;
    const short = s.id.split('-').pop();
    try {
      if (!(await noHorizontalScroll(page))) wide.push(short);
      const text = flat(await mainText(page));
      for (const w of OPTIONAL_TOPIC_WORDS) if (new RegExp(`\\b${w}\\b`).test(text)) topicHits.push(`${short}:${w}`);
      if (s.type === 'speaking' && s.cue) {
        const target = s.accepted[0].replace(/[[\]()]/g, '').split('|')[0].replace(/[.?!]$/, '').trim();
        check(`${L.slice(-3)}-${short} recall: cue "${s.cue.text}" shown with support off`, text.includes(s.cue.text));
        check(`${L.slice(-3)}-${short} recall: "${target}" not visible before the attempt`, !new RegExp(`\\b${target}\\b`, 'i').test(text.replace(/Remember (the|a) (word|nationalit(y|ies))/gi, '').replace(/Country: \w+/g, '')));
      }
      if (s.type === 'choice' && s.stimulus?.audio) {
        check(`${L.slice(-3)}-${short} listening: transcript hidden before answering`, !text.includes(s.stimulus.audio.text));
        check(`${L.slice(-3)}-${short} listening: the audio button names no speaker`, (await page.getByRole('button', { name: /^Play: the audio/i }).count()) >= 1 && !Object.values(NAMES).some((n) => text.includes(`${n}:`)));
      }
      if (s.type === 'guided_exchange') {
        for (const t of s.turns.filter((x) => x.learner)) {
          await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
          await typeAnswer(page, answerFor(t.learner));
        }
      } else if (isPresentationStep(s)) await visitSteps(page, s);
      else await answerScreen(page, lesson, s);
      if (s.type === 'choice' && s.stimulus?.audio) check(`${L.slice(-3)}-${short} listening: transcript shown after answering`, (await mainText(page)).includes(s.stimulus.audio.text));
      if (!(await continueUnlocked(page))) throw new Error('Continue never unlocked');
      await page.evaluate(() => (window.__speech.log.length = 0));
      await cta(page).click();
      await wait(page, 300);
    } catch (e) {
      stopped = `${s.id}: ${String(e.message).split('\n')[0]}`;
      break;
    }
  }
  check(`${L} played to the end at 320 px with support off`, !stopped, stopped ?? '');
  check(`${L} no horizontal scroll on any screen at 320 px`, wide.length === 0, wide.join(', '));
  check(`${L} (topic policy): no optional topic word on any screen`, topicHits.length === 0, topicHits.join(', '));
  await page.context().close();
}

await browser.close();
process.exit(finish(results, SHOTS, 'C02 Batch B checks'));
