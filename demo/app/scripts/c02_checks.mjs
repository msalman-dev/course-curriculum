// Runtime checks for A1-C02 Batch A (L02, L06, L03) in the built preview, against the design
// package's behavioural gates (IMPLEMENTATION_AND_QA.md): profile and perspective explorers,
// recall cues without the answer, hidden listening transcripts, role cards on small screens,
// short-answer recognition, picture fallbacks, 320 px layout and nothing recorded for viewing.
// Usage: node demo/app/scripts/c02_checks.mjs [--shots <dir>]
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
const LESSONS = ['A1-C02-L02', 'A1-C02-L06', 'A1-C02-L03'];
// Owner policy (29 Nov 2026): optional Topic Explorer vocabulary, never required in the course.
const OPTIONAL_TOPIC_WORDS = ['Mexico', 'Spain', 'Turkey', 'Mexican', 'Spanish', 'Turkish', 'British', 'American'];
const browser = await launchBrowser();

// ── 1. Profile and perspective explorers ────────────────────────────────────────────────────────
const EXPLORERS = [['A1-C02-L02', 'S12'], ['A1-C02-L03', 'S13'], ['A1-C02-L03', 'S22'], ['A1-C02-L06', 'S21'], ['A1-C02-L03', 'S28']];
for (const [L, short] of EXPLORERS) {
  for (const support of ['ar', 'off']) {
    const s = screenOf(L, short);
    const tag = `${L.slice(-3)}-${short} (support ${support})`;
    const { page, url } = await openPage(browser, { width: support === 'off' ? 320 : 390, height: 700, support });
    await goTo(page, url, L, short);
    await wait(page, 500);
    check(`${tag}: Continue waits until every view is opened`, await cta(page).isDisabled());
    check(`${tag}: no audio by itself`, (await speech(page)).length === 0);
    for (const m of s.models) {
      await page.locator(`[data-model="${m.id}"]`).click();
      await wait(page, 250);
      const panel = page.locator(`[data-model-panel="${m.id}"]`);
      const shown = (await panel.innerText()).replace(/\s+/g, ' ');
      const card = (await page.locator(`[data-model="${m.id}"]`).innerText()).replace(/\s+/g, ' ');
      // Only this model's authored text, never another model's.
      const own = m.lines ? m.lines.map((l) => l.text) : [m.text];
      const others = s.models.filter((o) => o.id !== m.id).flatMap((o) => (o.lines ? o.lines.map((l) => l.text) : [o.text])).filter((t) => !own.includes(t));
      check(`${tag} view ${m.id}: shows its own authored text`, own.every((t) => shown.includes(t)), own.join(' | '));
      check(`${tag} view ${m.id}: no text from another view`, others.every((t) => !shown.includes(t)), others.filter((t) => shown.includes(t)).join(' | '));
      const layout = s.layout ?? 'cards';
      // Facts: on the card (cards, visitor card) or in the selected profile (profile layout).
      const factHome = layout === 'profile' ? shown : card;
      for (const f of m.facts) {
        check(`${tag} view ${m.id}: fact ${f.label}: ${f.value} shown (${layout})`, factHome.toLowerCase().includes(f.label.toLowerCase()) && factHome.includes(f.value));
        if (f.meaning) check(`${tag} view ${m.id}: required meaning ${f.meaning} shown (any support setting)`, factHome.includes(f.meaning));
        if (layout === 'profile') {
          // Each fact is shown with the authored lines that express it.
          const group = (await page.locator(`[data-model-panel="${m.id}"] [data-fact-group="${f.label}"]`).innerText()).replace(/\s+/g, ' ');
          const mine = (m.lines ?? []).filter((l) => l.fact === f.label).map((l) => l.text);
          check(`${tag} view ${m.id}: ${f.label} grouped with its sentence${mine.length > 1 ? 's' : ''}`, mine.length > 0 && mine.every((t) => group.includes(t)), mine.join(' | '));
        }
      }
      if (layout === 'profile') check(`${tag}: no large picture in the profile view`, (await page.locator('main img').count()) === 0);
      if (layout === 'visitor_card') check(`${tag} view ${m.id}: the question and answer are revealed under its own row`, (await page.locator(`[data-revealed-for="${m.id}"]`).count()) === 1 && (await page.locator('[data-revealed-for]').count()) === 1);
      if (m.name) check(`${tag} view ${m.id}: card names the visitor (${m.name})`, (await page.locator(`[data-model="${m.id}"] [data-model-name]`).innerText()).trim() === m.name);
      if (m.speaker && layout === 'perspective') {
        // Both participants, fixed facts, the active speaker marked and the arrow pointing at the addressee.
        const name = (id) => id.charAt(0).toUpperCase() + id.slice(1);
        const speaking = await page.locator('[data-participant][data-speaking="true"]').getAttribute('data-participant');
        const arrow = await page.locator('[data-stage] [data-arrow]').getAttribute('data-arrow');
        const first = s.participants[0].speaker;
        check(`${tag} view ${m.id}: ${name(m.speaker)} marked as speaking, arrow towards ${name(m.addressee)}`, speaking === m.speaker && arrow === (m.speaker === first ? 'right' : 'left'), `${speaking} ${arrow}`);
        const stage = (await page.locator('[data-stage]').innerText()).replace(/\s+/g, ' ');
        check(`${tag} view ${m.id}: both participants and their fixed facts shown`, s.participants.every((p) => stage.includes(name(p.speaker)) && p.facts.every((f) => stage.includes(f.value))));
        check(`${tag} view ${m.id}: screen readers hear "${name(m.speaker)} speaks to ${name(m.addressee)}"`, (await page.locator('[data-stage] > .sr-only').innerText()).trim() === `${name(m.speaker)} speaks to ${name(m.addressee)}`);
        const rows = (m.contrast ?? []).map((c) => c.text);
        const otherRows = s.models.filter((o) => o.id !== m.id).flatMap((o) => (o.contrast ?? []).map((c) => c.text));
        const contrastText = (await page.locator('[data-contrast]').count()) ? await page.locator('[data-contrast]').innerText() : '';
        check(`${tag} view ${m.id}: its own full/contracted forms only`, rows.every((x) => contrastText.includes(x)) && otherRows.every((x) => !contrastText.includes(x)));
      } else if (m.speaker) {
        const who = page.locator(`[data-model-panel="${m.id}"] [data-perspective]`);
        const name = (id) => id.charAt(0).toUpperCase() + id.slice(1);
        check(`${tag} view ${m.id}: speaker and addressee named, with an arrow`, (await who.locator('[data-perspective-speaker]').innerText()).trim() === name(m.speaker) && (await who.locator('[data-perspective-addressee]').innerText()).trim() === name(m.addressee) && (await who.locator('svg').count()) === 1);
        check(`${tag} view ${m.id}: screen readers hear "${name(m.speaker)} speaks to ${name(m.addressee)}"`, (await who.locator('.sr-only').innerText()).trim() === `${name(m.speaker)} speaks to ${name(m.addressee)}`);
      }
      if (m.meaning) check(`${tag} view ${m.id}: required meaning shown`, shown.includes(m.meaning));
      // Every line (or the model) plays exactly its own text with its own speaker.
      const items = m.lines ?? [{ text: m.text, audio: m.audio, speaker: m.audio.speaker }];
      for (const [i, l] of items.entries()) {
        await clearSpeech(page);
        const button = m.lines ? panel.locator('[data-model-line]').nth(i).getByRole('button') : panel.getByRole('button', { name: new RegExp(`^Play: .*${l.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) });
        await button.first().click();
        await wait(page, 120);
        const log = (await speech(page)).filter((e) => e.event === 'start').map((e) => e.text);
        check(`${tag} view ${m.id} line ${i + 1}: plays "${l.audio.text}" only`, log.length === 1 && log[0] === l.audio.text, log.join(' | '));
      }
      if (support === 'off') check(`${tag} view ${m.id}: no horizontal scroll at 320 px`, await noHorizontalScroll(page));
      await shot(page, `${L.slice(-3)}-${short}-${m.id}-${support}`);
    }
    // Switching views stops the audio that is playing (no overlap).
    await page.evaluate(() => (window.__speech.slow = true));
    const [m0, m1] = s.models;
    await page.locator(`[data-model="${m1.id}"]`).click();
    await wait(page, 200);
    await clearSpeech(page);
    await page.locator(`[data-model-panel="${m1.id}"]`).getByRole('button', { name: /^Play/ }).first().click();
    await wait(page, 150);
    await page.locator(`[data-model="${m0.id}"]`).click();
    await wait(page, 300);
    const log = await speech(page);
    check(`${tag}: changing view stops the playing audio`, log.some((e) => e.event === 'cancel'), JSON.stringify(log.map((e) => e.event)));
    await page.evaluate(() => (window.__speech.slow = false));
    check(`${tag}: Continue unlocked after every view`, await continueUnlocked(page));
    const text = await mainText(page);
    const ar = s.localizations?.ar?.intro;
    if (ar) check(`${tag}: optional Arabic guidance ${support === 'off' ? 'hidden' : 'shown'}`, support === 'off' ? !text.includes(ar) : text.includes(ar));
    await cta(page).click();
    await wait(page, 400);
    check(`${tag}: opening views records no answer`, !(s.id in (await answers(page))));
    await page.context().close();
  }
}

// ── 2. Whole lessons at 320 px, support off: cues without answers, hidden transcripts, layout ───
for (const L of LESSONS) {
  const lesson = lessonOf(L);
  const { page, url } = await openPage(browser, { width: 320, height: 640, support: 'off' });
  await page.goto(`${url}#/${L}`);
  await wait(page, 600);
  let wide = [];
  let stopped = null;
  const topicHits = [];
  for (const [i, s] of lesson.screens.entries()) {
    if (shownWith(lesson, i)) continue;
    const short = s.id.split('-').pop();
    try {
      if (!(await noHorizontalScroll(page))) wide.push(short);
      const text = (await mainText(page)).replace(/\s+/g, ' ');
      for (const w of OPTIONAL_TOPIC_WORDS) if (new RegExp(`\\b${w}\\b`).test(text)) topicHits.push(`${short}:${w}`);
      if (s.type === 'speaking' && s.cue) {
        // Recall: the cue (required Arabic) is shown; the English answer is not.
        const target = s.accepted[0].replace(/[[\]()]/g, '').split('|')[0].replace(/[.?!]$/, '').trim();
        check(`${L.slice(-3)}-${short} recall: cue "${s.cue.text}" shown with support off`, text.includes(s.cue.text));
        check(`${L.slice(-3)}-${short} recall: "${target}" not visible before the attempt`, !new RegExp(`\\b${target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(text.replace(/Remember the (word|countries|roles|words|long or short name)|Remember earlier (countries|words)/gi, '')));
      }
      if (s.type === 'choice' && s.stimulus?.audio) {
        check(`${L.slice(-3)}-${short} listening: transcript hidden before answering`, !text.includes(s.stimulus.audio.text));
        check(`${L.slice(-3)}-${short} listening: the audio button names no speaker`, (await page.getByRole('button', { name: /^Play: the audio/i }).count()) >= 1);
      }
      if (s.type === 'guided_exchange') {
        // Role card in view at every learner turn on a small screen.
        let inView = [];
        for (const t of s.turns.filter((x) => x.learner)) {
          await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
          const box = await page.locator('[data-role-card]').boundingBox();
          inView.push(!!box && box.y >= 0 && box.y + box.height <= 640);
          await typeAnswer(page, answerFor(t.learner));
        }
        check(`${L.slice(-3)}-${short} role card in view at all ${inView.length} learner turns at 320×640`, inView.every(Boolean), inView.join(','));
        const role = (await page.locator('[data-role-card]').innerText()).replace(/\s+/g, ' ');
        check(`${L.slice(-3)}-${short} role card shows ${s.role.facts.map((f) => `${f.label}: ${f.value}`).join(', ')}`, s.role.facts.every((f) => role.includes(f.value)));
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

// ── 3. Specific gates ────────────────────────────────────────────────────────────────────────────
{
  const { page, url } = await openPage(browser, { support: 'off' });
  // Short answers: the full form is the right one; "Yes, I'm." is explained as wrong.
  await goTo(page, url, 'A1-C02-L03', 'S39');
  await page.getByRole('button', { name: "Yes, I'm.", exact: true }).click();
  await wait(page, 300);
  check('L03-S39: "Yes, I\'m." is marked and explained', (await mainText(page)).includes('Use I am at the end of the short reply.'));
  await page.getByRole('button', { name: 'Yes, I am.', exact: true }).click();
  await wait(page, 300);
  check('L03-S39: "Yes, I am." accepted', (await mainText(page)).includes('Yes. Use the full form.'));
  // Short-answer guard (preview): bare "Yes, I'm." / "Yes, you're." rejected; full forms and sentences accepted.
  const lesson03 = lessonOf('A1-C02-L03');
  for (const [short, bad, good] of [['S21', "Yes, I’m.", 'Yes, I am.'], ['S21', "yes i'm", 'Yes, I am.']]) {
    await goTo(page, url, 'A1-C02-L03', short);
    await typeAnswer(page, bad);
    const t1 = await mainText(page);
    check(`L03-${short} guard: "${bad}" rejected with the full-form feedback`, t1.includes('In a short answer, use the full form: Yes, I am.') && (await cta(page).isDisabled()));
    await page.getByRole('button', { name: /^try again$/i }).last().click();
    await typeAnswer(page, good);
    check(`L03-${short} guard: "${good}" accepted`, await continueUnlocked(page));
  }
  for (const [short, turn, bad, full] of [['S44', 0, "Yes, I'm. And you?", 'Yes, I am.'], ['S37', 1, "Yes, you're.", 'Yes, you are.']]) {
    const s = await goTo(page, url, 'A1-C02-L03', short);
    const learners = s.turns.filter((t) => t.learner);
    for (const [i, t] of learners.entries()) {
      await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
      if (i === turn) {
        await typeAnswer(page, bad);
        check(`L03-${short} turn ${i + 1} guard: "${bad}" rejected (${full})`, (await mainText(page)).includes(`In a short answer, use the full form: ${full}`));
      }
      await typeAnswer(page, answerFor(t.learner));
    }
    check(`L03-${short}: the full forms complete the conversation`, await continueUnlocked(page));
  }
  // A full sentence with a contraction is still fine ("No, I'm not. I'm from China.").
  await goTo(page, url, 'A1-C02-L03', 'S25');
  await typeAnswer(page, "No, I'm not. I'm from China.");
  check('L03-S25: a full answer with contractions is accepted (no guard)', await continueUnlocked(page));
  // A text card stimulus keeps its lines.
  await goTo(page, url, 'A1-C02-L02', 'S36');
  const card = await page.locator('main p[data-content].text-2xl').first().innerText();
  check('L02-S36: the visitor card shows its three lines', card.split('\n').map((x) => x.trim()).filter(Boolean).length === 3, JSON.stringify(card));
  // Fact card cue on two lines.
  await goTo(page, url, 'A1-C02-L06', 'S26');
  check('L06-S26: the fact card cue keeps its two lines', (await page.locator('[data-cue]').innerText()).split('\n').filter(Boolean).length === 2);
  // Flags are mapped placeholders with a text label, not the only carrier of the country.
  // Topic-policy refactor (owner, 29 Nov 2026): the Bank B country cycle (S15–S21, S32–S34) is retired; Mexico,
  // Spain and Turkey are optional topic words now. The UK / the US contrast stays.
  const l02 = lessonOf('A1-C02-L02');
  const gone = ['S15', 'S16', 'S17', 'S18', 'S19', 'S20', 'S21', 'S32', 'S33', 'S34'].filter((x) => l02.screens.some((y) => y.id.endsWith(`-${x}`)));
  check('L02 (topic refactor): the retired country screens are gone; the UK/US screens stay', gone.length === 0 && ['S24', 'S26', 'S27', 'S28', 'S42'].every((x) => l02.screens.some((y) => y.id.endsWith(`-${x}`))), gone.join(','));
  // Pairs: each long name with its short form (L02-S24), statement → question (L03-S14).
  await goTo(page, url, 'A1-C02-L02', 'S24');
  const pairs = await page.locator('[data-notice-pair]').allInnerTexts();
  check('L02-S24: two pairs, long name → short name', pairs.length === 2 && pairs[0].includes('the United Kingdom') && pairs[0].includes('the UK') && pairs[1].includes('the United States') && pairs[1].includes('the US'));
  await goTo(page, url, 'A1-C02-L03', 'S14');
  const p14 = await page.locator('[data-notice-pair]').allInnerTexts();
  check('L03-S14: "You\'re a student." paired with "Are you a student?", You\'re / Are you marked', p14[0]?.includes("You're a student.") && p14[0]?.includes('Are you a student?') && (await page.locator('[data-notice-pair="0"] strong').allInnerTexts()).join('|') === "You're|Are you");
  // Doors as UI text, no combined example, no picture.
  await goTo(page, url, 'A1-C02-L03', 'S27');
  const doors = await page.locator('[data-door]').evaluateAll((els) => els.map((e) => e.getAttribute('aria-label')));
  check('L03-S27: two labelled doors (Room A, Room B) with accessible names; no combined example, no picture', JSON.stringify(doors) === JSON.stringify(['Room A', 'Room B']) && !(await mainText(page)).includes('Room A. Room B.') && (await page.locator('main img').count()) === 0);
  check('L03-S27: the room meanings are shown with support off', (await mainText(page)).includes('الغرفة A') && (await mainText(page)).includes('الغرفة B'));
  // S25 (L06): two parallel options.
  const s25 = await goTo(page, url, 'A1-C02-L06', 'S25');
  check('L06-S25: two parallel options, Student and Teacher', (await page.getByRole('group').getByRole('button').allInnerTexts()).map((x) => x.trim()).sort().join('|') === 'Student|Teacher');
  check('L03-S42: no example repeating the target', !lessonOf('A1-C02-L03').screens.find((x) => x.id.endsWith('-S42')).example);
  await page.context().close();

  const off = await openPage(browser, { width: 320, height: 640, support: 'off', query: '?images=off' });
  await goTo(off.page, off.url, 'A1-C02-L02', 'S12');
  // Owner decision 29 Nov 2026: a missing decorative picture collapses; facts and meanings carry the content.
  check('L02-S12 pictures off: picture collapses (no frame, no "missing" text), facts and meanings remain', (await off.page.locator('[data-image-fallback], img, [data-image-emoji]').count()) === 0 && !/picture/i.test(await mainText(off.page)) && (await mainText(off.page)).includes('مدينة'));
  await goTo(off.page, off.url, 'A1-C02-L02', 'S13');
  check('L02-S13 pictures off: no picture frame; the city word and meaning remain', (await off.page.locator('main img, main [data-image-emoji], [data-image-fallback]').count()) === 0 && (await mainText(off.page)).includes('city'));
  await goTo(off.page, off.url, 'A1-C02-L03', 'S27');
  check('L03-S27 pictures off: no picture frame; doors Room A / Room B and their meanings as text', (await off.page.locator('main img').count()) === 0 && (await off.page.locator('[data-door]').count()) === 2 && (await mainText(off.page)).includes('الغرفة A') && (await mainText(off.page)).includes('الغرفة B'));
  await off.page.context().close();
}

// ── 4. Per-turn instructions: only the current turn's, support on/off, long histories at 320 px ──
for (const [L, short] of [['A1-C02-L03', 'S36'], ['A1-C02-L03', 'S37'], ['A1-C02-L02', 'S39'], ['A1-C02-L06', 'S27']]) {
  for (const support of ['ar', 'off']) {
    const s = screenOf(L, short);
    const tag = `${L.slice(-3)}-${short} (support ${support})`;
    const { page, url } = await openPage(browser, { width: 320, height: 640, support });
    await goTo(page, url, L, short);
    const learners = s.turns.filter((t) => t.learner);
    const seen = [];
    for (const [i, t] of learners.entries()) {
      await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
      const shownList = await page.locator('[data-turn-instruction]').allInnerTexts();
      const box = await page.locator('[data-turn-instruction]').boundingBox();
      seen.push(shownList.length === 1 && shownList[0].includes(t.learner.instruction));
      const ar = t.learner.localizations?.ar?.instruction;
      if (ar) check(`${tag} turn ${i + 1}: Arabic instruction ${support === 'off' ? 'hidden' : 'shown'}`, support === 'off' ? !shownList.join(' ').includes(ar) : shownList.join(' ').includes(ar));
      check(`${tag} turn ${i + 1}: the instruction is on screen with the answer box (320×640)`, !!box && box.y >= 0 && box.y + box.height <= 640);
      // No hint or model before the learner tries.
      check(`${tag} turn ${i + 1}: no hint or model answer before trying`, !(await page.locator('main').innerText()).includes(String(t.learner.feedback_no_match).replace(/\*\*/g, '')));
      await typeAnswer(page, answerFor(t.learner));
    }
    check(`${tag}: each turn shows its own instruction, one at a time`, seen.length === learners.length && seen.every(Boolean), seen.join(','));
    check(`${tag}: no instruction left after the last turn`, (await page.locator('[data-turn-instruction]').count()) === 0);
    if (support === 'off') await shot(page, `${L.slice(-3)}-${short}-end-320`);
    await page.context().close();
  }
}
// L06-S27: either order, revised feedback.
{
  const { page, url } = await openPage(browser, { width: 320, height: 640, support: 'off' });
  await goTo(page, url, 'A1-C02-L06', 'S27');
  await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
  await typeAnswer(page, "I'm Mia.");
  check('L06-S27 turn 1: name only → "Good. Now give your role."', (await mainText(page)).includes('Good. Now give your role.'));
  await typeAnswer(page, "I'm a student. My name is Mia.");
  await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
  check('L06-S27: role first, then name, is accepted; Alex replies "Nice to meet you, Mia."', (await mainText(page)).includes('Nice to meet you, Mia.'));
  await typeAnswer(page, "Nice to meet you, too. I'm new here.");
  check('L06-S27 turn 2: polite reply first, then new here, completes the role-play', await continueUnlocked(page));
  await page.context().close();
}

await browser.close();
process.exit(finish(results, SHOTS, 'C02 checks'));
