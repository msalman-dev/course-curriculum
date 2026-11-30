// Runtime checks for A1-C02 Batch C (L10, L11) and the Information Board, in the built preview,
// against the design package's QA list (IMPLEMENTATION_AND_QA.md, INFORMATION_BOARD_TESTS.csv,
// SHORT_ANSWER_GUARD_TESTS.csv): hidden-fact leakage (text, attributes, accessibility tree), required
// Arabic labels with the support text off, the current group, wrong-intent and no-match questions,
// retries, skipped turns and assisted reveals, replay, fresh practice, 320 px, keyboard and accessible
// names, the read-only two-card board, the he/she/they guard per screen and turn, the choice text
// cards, hidden listening transcripts, the reading text, and the four-person perspective (L11-S04).
// Usage: node demo/app/scripts/c02c_checks.mjs [--shots <dir>]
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
const TESTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'levels/a1/02-pilots/ch02-where-are-you-from/tests/answer_tests_A1-C02.json'), 'utf8'));
const { results, check, openPage, answers, shot: libShot, noHorizontalScroll, mainText } = makeChecks({ DEMO, SHOTS, lessonOf });
/** Full-page screenshot with the sticky board in the flow too (as in the review packs), so it isn't drawn mid-conversation. */
async function shot(page, name) {
  if (!SHOTS) return;
  const tag = await page.addStyleTag({ content: '[data-info-board]{position:static!important}' });
  await libShot(page, name);
  await tag.evaluate((el) => el.remove());
}
const LESSONS = ['A1-C02-L10', 'A1-C02-L11'];
const OPTIONAL_TOPIC_WORDS = ['Mexico', 'Spain', 'Turkey', 'Mexican', 'Spanish', 'Turkish', 'British', 'American'];
const flat = (x) => x.replace(/\s+/g, ' ');
const has = (text, w) => text.toLowerCase().includes(w.toLowerCase());
const short = (s) => s.id.split('-').pop();
const browser = await launchBrowser();

/** Plays (well) from the lesson start to the screen `sh`, in the current page (no reload). */
async function playTo(page, url, lessonId, sh, { reload = true } = {}) {
  const lesson = lessonOf(lessonId);
  if (reload) await page.goto('about:blank');
  await page.goto(`${url}#/${lessonId}`);
  await wait(page, 600);
  for (const [i, s] of lesson.screens.entries()) {
    if (shownWith(lesson, i)) continue;
    if (short(s) === sh) return s;
    if (isPresentationStep(s)) await visitSteps(page, s);
    else await answerScreen(page, lesson, s);
    if (!(await continueUnlocked(page))) throw new Error(`stuck at ${s.id}`);
    await cta(page).click();
    await wait(page, 300);
  }
  throw new Error(`${sh} not in ${lessonId}`);
}

/** Every place a hidden value could leak in the rendered page: text, any attribute, the accessibility tree.
 *  The learner's own typed words (echoed as "You wrote: …" in a <bdi>) are theirs, not a leak. */
async function leaks(page, values, typed = '') {
  if (!values.length) return [];
  const found = await page.evaluate((vals) => {
    const out = [];
    const re = vals.map((v) => [v, new RegExp(`(^|[^\\p{L}])${v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}])`, 'iu')]);
    const walk = (el) => {
      if (['SCRIPT', 'STYLE', 'TEMPLATE', 'NOSCRIPT', 'BDI'].includes(el.tagName)) return;
      for (const a of el.attributes) for (const [v, r] of re) if (r.test(a.value)) out.push(`${el.tagName.toLowerCase()}[${a.name}] has "${v}"`);
      for (const c of el.childNodes) {
        if (c.nodeType === 3) {
          for (const [v, r] of re) if (r.test(c.textContent)) out.push(`text "${c.textContent.trim().slice(0, 60)}" has "${v}"`);
        } else if (c.nodeType === 1) walk(c);
      }
    };
    walk(document.body);
    return out;
  }, values);
  let tree = await page.locator('body').ariaSnapshot();
  if (typed) tree = tree.split(typed).join(' ');
  for (const v of values) if (new RegExp(`(^|[^\\p{L}])${v}($|[^\\p{L}])`, 'iu').test(tree)) found.push(`accessibility tree has "${v}"`);
  return found;
}

const evidence = async (page) => JSON.parse((await page.locator('[data-board-evidence]').getAttribute('data-board-evidence')) ?? '{}');
/** A field's state; a field of a collapsed (inactive) card is not rendered: its state comes from the board evidence. */
const fieldState = async (page, key) => {
  const el = page.locator(`[data-board-field="${key}"]`);
  if (await el.count()) return el.getAttribute('data-state');
  return (await evidence(page)).states?.[key] ?? 'unknown';
};
/** A field's text, opening its card's toggle if the card is collapsed (and closing it again). */
async function fieldText(page, key) {
  const el = page.locator(`[data-board-field="${key}"]`);
  if (await el.count()) return flat(await el.innerText());
  const toggle = page.locator(`[data-board-toggle="${key.split('.')[0]}"]`);
  await toggle.click();
  await wait(page, 150);
  const text = flat(await el.innerText());
  await toggle.click();
  return text;
}
const bubbles = (page) => page.locator('main ol[aria-live] > li').count();
const learnerIdx = (s) => s.turns.map((t, i) => (t.learner ? i : -1)).filter((i) => i >= 0);
/** Reveals per learner turn (on the reply that follows it). */
const revealsAfter = (s, ti) => s.turns[ti + 1]?.reveal ?? [];
const allReveals = (s) => s.turns.flatMap((t) => t.reveal ?? []);
const keyOf = (r) => `${r.card}.${r.field}`;
const nearCase = (s, ti) => {
  const e = TESTS[`${s.id}#${ti}`];
  const x = e?.near?.[0];
  return x ? { text: x, feedback: e.feedback?.[x] } : null;
};

// ── 1. Board screens: leakage, current card, wrong intent, no match, reveal, replay, 320 px ─────────
for (const [L, sh] of [['A1-C02-L10', 'S08'], ['A1-C02-L10', 'S21'], ['A1-C02-L11', 'S17']]) {
  for (const support of ['off', 'ar']) {
    const s = screenOf(L, sh);
    const tag = `${L.slice(-3)}-${sh} (support ${support})`;
    const { page, url } = await openPage(browser, { width: 320, height: 640, support });
    await playTo(page, url, L, sh);
    await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
    const board = s.information_board;
    const unknown = board.cards.flatMap((c) => c.fields.filter((f) => f.value === null).map((f) => `${c.id}.${f.id}`));
    // Initial state.
    const states0 = await Promise.all(unknown.map((k) => fieldState(page, k)));
    check(`${tag} start: every unknown field is unknown ("?"), its card open or collapsed`, states0.every((x) => x === 'unknown'), states0.join(','));
    const boardText = flat(await page.locator('[data-info-board]').innerText());
    const shownFields = board.cards.filter((c) => board.cards.length === 1 || c.id === (s.turns.find((t) => t.learner)?.learner.active_card ?? board.cards[0].id)).flatMap((c) => c.fields);
    check(`${tag} start: every field label with its required Arabic meaning, whatever the support setting`, shownFields.every((f) => has(boardText, f.label) && boardText.includes(f.meaning)), boardText);
    check(`${tag} start: known facts shown`, shownFields.filter((f) => f.value).every((f) => boardText.includes(f.value)));
    check(`${tag} start: unknown fields say "Not known yet" to screen readers`, (await page.locator('[data-info-board] .sr-only').allInnerTexts()).filter((x) => /not known yet/i.test(x)).length === shownFields.filter((f) => f.value === null).length);
    check(`${tag} start: the board is labelled for assistive tech, each card is a named group`, (await page.locator('[data-info-board]').getAttribute('aria-label')) === 'Information board' && (await page.locator('[data-info-board] [role="group"]').count()) === board.cards.length);
    const pending = allReveals(s).map((r) => r.value);
    const atStart = await leaks(page, pending);
    check(`${tag} start: no hidden fact anywhere in the page (text, attributes, accessibility tree)`, atStart.length === 0, atStart.join(' | '));
    if (support === 'off' && sh !== 'S21') await shot(page, `${L.slice(-3)}-${sh}-start-320`);

    for (const [n, ti] of learnerIdx(s).entries()) {
      const t = s.turns[ti].learner;
      await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
      const want = t.active_card ?? board.cards[0].id;
      if (board.cards.length > 1) {
        check(`${tag} turn ${n + 1}: the current card is ${want}, marked "Current" in text and aria-current`,
          (await page.locator(`[data-board-card="${want}"]`).getAttribute('data-current')) === 'true' && (await page.locator(`[data-board-card="${want}"]`).getAttribute('aria-current')) === 'true' && has(await page.locator(`[data-board-card="${want}"]`).innerText(), 'current'));
      }
      const future = allReveals(s).filter((r) => learnerIdx(s).indexOf(s.turns.findIndex((x) => x.reveal?.includes(r)) - 1) >= n).map((r) => r.value);
      // A yes/no check names its hypothesis in its own instruction ("check if they are in Room B"): allowed.
      const confirm = (t.accepted ?? []).join(' ');
      const hidden = future.filter((v) => !has(confirm, v));
      const before = await leaks(page, hidden);
      check(`${tag} turn ${n + 1}: no later fact visible before its reply (${hidden.join(', ') || 'none left'})`, before.length === 0, before.join(' | '));
      const box = await page.locator('[data-info-board]').boundingBox();
      check(`${tag} turn ${n + 1}: the board is in view with the answer box (320×640)`, !!box && box.y >= 0 && box.y + box.height <= 640);
      // Wrong intent / near miss: feedback, nothing revealed, no reply.
      const nm = nearCase(s, ti);
      const b0 = await bubbles(page);
      const s0 = await evidence(page);
      if (nm) {
        await typeAnswer(page, nm.text);
        const txt = flat(await mainText(page));
        check(`${tag} turn ${n + 1}: "${nm.text}" gets its feedback "${nm.feedback}"`, txt.includes(nm.feedback));
        check(`${tag} turn ${n + 1}: after "${nm.text}" nothing is revealed and no reply plays`, (await bubbles(page)) === b0 && JSON.stringify((await evidence(page)).states) === JSON.stringify(s0.states) && (await leaks(page, hidden, nm.text)).length === 0, (await leaks(page, hidden, nm.text)).join(' | '));
        check(`${tag} turn ${n + 1}: the current card does not move on a wrong question`, (await evidence(page)).active === s0.active);
        if (support === 'off' && n === 0) await shot(page, `${L.slice(-3)}-${sh}-wrong-question-320`);
        await page.getByRole('button', { name: /^try again$/i }).last().click().catch(() => {});
      }
      // Correct question: the reply displays, then exactly its fields become known.
      await typeAnswer(page, answerFor(t));
      await wait(page, 500);
      for (const r of revealsAfter(s, ti)) {
        for (let k = 0; k < 20 && (await fieldState(page, keyOf(r))) === 'unknown'; k++) await wait(page, 250);
        const ft = await fieldText(page, keyOf(r));
        check(`${tag} turn ${n + 1}: after the reply "${s.turns[ti + 1].text}", ${keyOf(r)} = ${r.value} (matched, not "with help")`,
          (await fieldState(page, keyOf(r))) === 'revealed' && ft.includes(r.value) && !has(ft, 'with help'), ft);
        check(`${tag} turn ${n + 1}: the new fact is announced once (polite live region)`, has(await page.locator('[data-board-announcement]').innerText(), r.value));
      }
      if (support === 'off' && n === 0) await shot(page, `${L.slice(-3)}-${sh}-reveal-320`);
    }
    await wait(page, 600);
    check(`${tag} end: neutral end message`, has(await mainText(page), s.feedback_success));
    const ev = await evidence(page);
    check(`${tag} end: every turn first try, every revealed field "revealed" (none assisted)`, (ev.turns ?? []).every((o) => ['first_try', 'after_retry', 'after_hint'].includes(o)) && Object.values(ev.states).every((x) => x === 'revealed'), JSON.stringify(ev));
    // Replay the last reply: nothing new.
    const b1 = await bubbles(page);
    const ann = await page.locator('[data-board-announcement]').innerText();
    await page.locator('main ol[aria-live] > li button').last().click();
    await wait(page, 300);
    check(`${tag} end: replaying a reply adds no line, state or announcement`, (await bubbles(page)) === b1 && JSON.stringify((await evidence(page)).states) === JSON.stringify(ev.states) && (await page.locator('[data-board-announcement]').innerText()) === ann);
    check(`${tag}: no horizontal scroll at 320 px`, await noHorizontalScroll(page));
    if (support === 'off') await shot(page, `${L.slice(-3)}-${sh}-complete-320`);
    // Fresh practice in the same session: leave the lesson and start again (no reload).
    await page.evaluate(() => (location.hash = '#/'));
    await wait(page, 500);
    await playTo(page, url, L, sh, { reload: false });
    await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
    const fresh = await evidence(page);
    const again = await Promise.all(unknown.map((k) => fieldState(page, k)));
    check(`${tag} fresh practice: every original unknown field is unknown again, no stale state`, Object.keys(fresh.states).length === 0 && again.every((x) => x === 'unknown') && (await leaks(page, pending)).length === 0, JSON.stringify(fresh));
    await page.context().close();
  }
}

// ── 2. Assisted reveal: a skipped turn reveals its fact "with help", never as a match ───────────────
for (const [L, sh, skipTurn] of [['A1-C02-L10', 'S08', 0], ['A1-C02-L10', 'S21', 1], ['A1-C02-L11', 'S17', 2]]) {
  const s = screenOf(L, sh);
  const tag = `${L.slice(-3)}-${sh} skip turn ${skipTurn + 1}`;
  const { page, url } = await openPage(browser, { width: 390, height: 844, support: 'off' });
  await playTo(page, url, L, sh);
  for (const [n, ti] of learnerIdx(s).entries()) {
    await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
    if (n !== skipTurn) {
      await typeAnswer(page, answerFor(s.turns[ti].learner));
      continue;
    }
    const b0 = await bubbles(page);
    await typeAnswer(page, 'Banana.');
    check(`${tag}: a no-match answer reveals nothing and plays no reply`, (await bubbles(page)) === b0 && (await Promise.all(revealsAfter(s, ti).map((r) => fieldState(page, keyOf(r))))).every((x) => x === 'unknown'));
    await page.getByRole('button', { name: /^try again$/i }).last().click().catch(() => {});
    await typeAnswer(page, 'Banana.');
    const skip = page.getByRole('button', { name: /skip this line/i });
    check(`${tag}: "Skip this line" is offered after two misses`, (await skip.count()) === 1);
    check(`${tag}: before skipping, still nothing revealed`, (await Promise.all(revealsAfter(s, ti).map((r) => fieldState(page, keyOf(r))))).every((x) => x === 'unknown'));
    await skip.click();
    await wait(page, 600);
    for (const r of revealsAfter(s, ti)) {
      for (let k = 0; k < 20 && (await fieldState(page, keyOf(r))) === 'unknown'; k++) await wait(page, 250);
      const ft = await fieldText(page, keyOf(r));
      check(`${tag}: the authored reply displays, then ${keyOf(r)} = ${r.value} "shown with help" (assisted)`, (await fieldState(page, keyOf(r))) === 'assisted' && ft.includes(r.value) && has(ft, 'shown with help') && has(await mainText(page), s.turns[ti + 1].text), ft);
    }
    check(`${tag}: the skipped line is a dashed model bubble, not an answer`, (await page.locator('main ol[aria-live] .border-dashed').count()) === 1);
    await shot(page, `${L.slice(-3)}-${sh}-assisted-reveal`);
  }
  await wait(page, 600);
  const ev = await evidence(page);
  check(`${tag}: the turn report keeps the skip (outcome "skipped"), the others first try`, ev.turns?.[skipTurn] === 'skipped' && ev.turns.filter((o, i) => i !== skipTurn).every((o) => o === 'first_try'), JSON.stringify(ev.turns));
  check(`${tag}: later facts still revealed normally`, Object.entries(ev.states).filter(([, v]) => v === 'assisted').length === revealsAfter(s, learnerIdx(s)[skipTurn]).length);
  check(`${tag}: the end message stays neutral`, has(await mainText(page), s.feedback_success) && !/well done|correct/i.test((await mainText(page)).split(s.feedback_success)[1] ?? ''));
  await cta(page).click();
  await wait(page, 400);
  check(`${tag}: the screen is not recorded as right on the first try`, (await answers(page))[s.id] === false, JSON.stringify((await answers(page))[s.id]));
  await page.context().close();
}

// ── 3. Two cards: collapsed inactive card, keyboard, read-only board (L11-S17, S18) ─────────────────
{
  const { page, url } = await openPage(browser, { width: 320, height: 640, support: 'off' });
  const s17 = await playTo(page, url, 'A1-C02-L11', 'S17');
  await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
  const toggle = page.locator('[data-board-toggle="b"]');
  check('L11-S17: the inactive Group B is a one-line toggle, closed', (await toggle.getAttribute('aria-expanded')) === 'false' && (await page.locator('[data-board-card="b"] [data-board-field]').count()) === 0);
  await toggle.focus();
  await page.keyboard.press('Enter');
  await wait(page, 200);
  check('L11-S17: Group B opens with the keyboard (aria-expanded) and shows its known names', (await toggle.getAttribute('aria-expanded')) === 'true' && has(await page.locator('[data-board-card="b"]').innerText(), 'Hadi and Rima'));
  check('L11-S17: opening Group B exposes nothing hidden (its role and room stay "?")', (await fieldState(page, 'b.role')) === 'unknown' && (await fieldState(page, 'b.room')) === 'unknown' && (await leaks(page, ['Students', 'Room B', 'Rami', 'Salma', 'Japan'])).length === 0);
  check('L11-S17: Group A stays the current card while Group B is open', (await page.locator('[data-board-card="a"]').getAttribute('data-current')) === 'true');
  check('L11-S17: both cards open at 320 px: no horizontal scroll', await noHorizontalScroll(page));
  await shot(page, 'L11-S17-both-cards-320');
  await page.context().close();

  const ro = await openPage(browser, { width: 320, height: 640, support: 'off' });
  const s18 = await playTo(ro.page, ro.url, 'A1-C02-L11', 'S18');
  check('L11-S18: read-only board: every field known, none unknown', (await ro.page.locator('[data-info-board]').getAttribute('data-board-mode')) === 'read_only' && (await ro.page.locator('[data-board-field][data-state="unknown"]').count()) === 0);
  for (const [n, ti] of learnerIdx(s18).entries()) {
    const want = s18.turns[ti].learner.active_card;
    await ro.page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
    check(`L11-S18 turn ${n + 1}: the current group is ${want}`, (await ro.page.locator(`[data-board-card="${want}"]`).getAttribute('data-current')) === 'true');
    const cardText = flat(await ro.page.locator(`[data-board-card="${want}"]`).innerText());
    const c = s18.information_board.cards.find((x) => x.id === want);
    check(`L11-S18 turn ${n + 1}: its facts are in view with their Arabic meanings`, c.fields.every((f) => cardText.includes(f.value) && cardText.includes(f.meaning)));
    if (n === 2) await shot(ro.page, 'L11-S18-group-b-current-320');
    await typeAnswer(ro.page, answerFor(s18.turns[ti].learner));
  }
  await wait(ro.page, 600);
  const ev = await evidence(ro.page);
  check('L11-S18: nothing is ever revealed on a read-only board', Object.keys(ev.states).length === 0);
  await ro.page.context().close();
}

// ── 4. Short-answer guard per screen and turn (he / she / they) ────────────────────────────────────
{
  const { page, url } = await openPage(browser, { width: 390, height: 844, support: 'off' });
  for (const [L, sh, bad, good, full] of [['A1-C02-L10', 'S16', "Yes, he's.", 'Yes, he is.', 'Yes, he is.'], ['A1-C02-L11', 'S12', 'yes they’re', 'Yes, they are.', 'Yes, they are.']]) {
    await playTo(page, url, L, sh);
    await typeAnswer(page, bad);
    check(`${L.slice(-3)}-${sh} guard: "${bad}" rejected with "use the full form: ${full}"`, (await mainText(page)).includes(`In a short answer, use the full form: ${full}`) && (await cta(page).isDisabled()));
    await page.getByRole('button', { name: /^try again$/i }).last().click();
    await typeAnswer(page, good);
    check(`${L.slice(-3)}-${sh} guard: then "${good}" accepted`, await continueUnlocked(page));
  }
  for (const [L, sh, turnN, bad, full] of [['A1-C02-L10', 'S22', 3, "Yes, she's!", 'Yes, she is.'], ['A1-C02-L11', 'S18', 2, "Yes, they're.", 'Yes, they are.']]) {
    const s = await playTo(page, url, L, sh);
    for (const [n, ti] of learnerIdx(s).entries()) {
      await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
      if (n + 1 === turnN) {
        const b0 = await bubbles(page);
        await typeAnswer(page, bad);
        check(`${L.slice(-3)}-${sh} turn ${turnN} guard: "${bad}" rejected in the conversation (no reply plays)`, (await mainText(page)).includes(`In a short answer, use the full form: ${full}`) && (await bubbles(page)) === b0);
      }
      await typeAnswer(page, answerFor(s.turns[ti].learner));
    }
    await wait(page, 500);
    check(`${L.slice(-3)}-${sh} turn ${turnN} guard: then the full form completes the role-play`, await continueUnlocked(page));
  }
  await page.context().close();
}

// ── 5. Choice cards, listening, reading, reorder, perspective, per-turn instructions ───────────────
{
  const { page, url } = await openPage(browser, { width: 320, height: 640, support: 'off' });
  await playTo(page, url, 'A1-C02-L10', 'S05');
  const c5 = flat(await mainText(page));
  check('L10-S05: the practice card is a text card (Practice card, Name: Omar, Pronoun: he, Country: ?)', ['Practice card', 'Name: Omar', 'Pronoun: he', 'Country: ?'].every((w) => c5.includes(w)));
  for (const [L, sh, audioText] of [['A1-C02-L10', 'S19', "He isn't from Japan. He's from Australia."], ['A1-C02-L11', 'S15', "They aren't in Room B. They're in Room A."]]) {
    const s = await playTo(page, url, L, sh);
    check(`${L.slice(-3)}-${sh}: the listening transcript is hidden before the answer`, !(await mainText(page)).includes(audioText));
    await page.getByRole('button', { name: s.options.find((o) => !o.correct).text, exact: true }).click();
    check(`${L.slice(-3)}-${sh}: a wrong option shows its feedback and keeps Continue locked`, (await mainText(page)).includes(s.options.find((o) => !o.correct).feedback) && (await cta(page).isDisabled()));
  }
  const s16 = await playTo(page, url, 'A1-C02-L11', 'S16');
  check('L11-S16: the reading text stays on screen while answering', flat(await mainText(page)).includes('Group B: Karim is a teacher.'));
  await page.getByRole('button', { name: "They're teachers.", exact: true }).click();
  check('L11-S16: "They\'re teachers." → "Group B has different roles."', (await mainText(page)).includes('Group B has different roles.') && flat(await mainText(page)).includes('Group A: Dina and Layla.'));
  const s6 = await playTo(page, url, 'A1-C02-L10', 'S06');
  check('L10-S06: tiles keep the question mark on the last word (from?), the prompt gives the purpose', s6.items.includes('from?') && flat(await mainText(page)).includes('You want to know her country.'));
  const s4 = await playTo(page, url, 'A1-C02-L11', 'S04');
  await page.locator('[data-model="outside"]').click();
  await wait(page, 200);
  check('L11-S04: four-person perspective: Leo speaks to Alex about Maya and Mia (compact scene: arrow to Alex, dashed ring on Maya)', (await page.locator('[data-participant="leo"]').getAttribute('data-speaking')) === 'true' && (await page.locator('[data-participant="maya"]').getAttribute('data-about')) === 'true' && (await page.locator('[data-stage] svg').getAttribute('data-arrows')) === 'alex');
  check('L11-S04: the group box shows the shared Room B with its meaning', flat(await mainText(page)).includes('Room B') && flat(await mainText(page)).includes('الغرفة'));
  check('L11-S04: no horizontal scroll at 320 px', await noHorizontalScroll(page));
  await page.context().close();
}

// ── 6. Whole lessons at 320 px, support off ────────────────────────────────────────────────────────
for (const L of LESSONS) {
  const lesson = lessonOf(L);
  const { page, url } = await openPage(browser, { width: 320, height: 640, support: 'off' });
  await page.goto(`${url}#/${L}`);
  await wait(page, 600);
  const wide = [];
  const topicHits = [];
  let stopped = null;
  for (const [i, s] of lesson.screens.entries()) {
    if (shownWith(lesson, i)) continue;
    try {
      if (!(await noHorizontalScroll(page))) wide.push(short(s));
      const text = flat(await mainText(page));
      for (const w of OPTIONAL_TOPIC_WORDS) if (new RegExp(`\\b${w}\\b`).test(text)) topicHits.push(`${short(s)}: ${w}`);
      if (isPresentationStep(s)) await visitSteps(page, s);
      else await answerScreen(page, lesson, s);
      if (!(await continueUnlocked(page))) throw new Error('Continue never unlocked');
      await cta(page).click();
      await wait(page, 300);
    } catch (e) {
      stopped = `${s.id}: ${String(e.message).split('\n')[0]}`;
      break;
    }
  }
  check(`${L}: plays to the end at 320 px with support off`, !stopped, stopped ?? '');
  check(`${L}: no horizontal scroll on any screen`, wide.length === 0, wide.join(','));
  check(`${L} (topic policy): no optional topic word on any screen`, topicHits.length === 0, topicHits.join(','));
  await page.context().close();
}

await browser.close();
process.exitCode = finish(results, SHOTS, 'C02 Batch C checks');
