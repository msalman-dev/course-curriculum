// Checkpoint behaviour tests in the built preview, for A1-C01-L04 (or another checkpoint id):
//   - scored items take one attempt (choice, reorder, speaking): no "Try again", the first answer stays;
//   - listening transcripts stay hidden until the learner answers;
//   - the role card (Name, Friend) is in view at every learner turn of the two-part role-play, on small
//     and normal phone screens, as the conversation history grows;
//   - support per required turn changes the can-do score (first try 3; Try again or hint 2; model 1;
//     skipped 0), a skipped required turn never counts as matched, and the pass rule (can-do ≥ 2,
//     other items ≥ 70 %, critical item right) decides the result;
//   - a targeted retry after "not yet" is practice: the first-attempt result stays;
//   - the writing task after the role-play is reachable and the results come after it;
//   - (29 Nov 2026) the result wording never says "mastered": Checkpoint passed / passed with support /
//     Not yet, the first-try line only when everything was right; speaker reveal: no name for the first
//     partner (text, accessible names, header, setup) before their introduction; the narrator line is
//     a divider; "Try a new checkpoint" starts attempt 2 with a reset state and keeps attempt 1.
//
//   node demo/build_preview.mjs && node demo/app/scripts/checkpoint_checks.mjs [A1-C01-L04] [--shots <dir>]
//
// Reads the scored evidence from the result screen's data-checkpoint-evidence (PREVIEW). Exits 1 on failure.
// Technical checks of the preview only; not learner evidence.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerFor, cta, launchBrowser, newPreviewPage, typeAnswer, wait } from './lib/play.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const DEMO = path.join(ROOT, 'demo');
const args = process.argv.slice(2);
const ID = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--shots') ?? 'A1-C01-L04';
const SHOTS = args.includes('--shots') ? path.resolve(args[args.indexOf('--shots') + 1]) : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

const dataDir = path.join(ROOT, 'levels/a1/02-pilots/ch01-meeting-someone-new/data');
const lesson = fs
  .readdirSync(dataDir)
  .map((f) => JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8')))
  .find((d) => d.id === ID);
const tests = JSON.parse(fs.readFileSync(path.join(ROOT, 'levels/a1/02-pilots/ch01-meeting-someone-new/tests/answer_tests_A1-C01.json'), 'utf8'));
const convScreen = lesson.screens.find((s) => s.type === 'ai_conversation');
const scenario = lesson.ai_scenarios.find((x) => x.id === convScreen.scenario_id);
const learnerTurns = scenario.turns.map((t, i) => ({ t, i })).filter((x) => x.t.learner);
const facts = convScreen.role?.facts ?? [];

let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? '✔' : '✖'} ${name}${detail ? ` (${detail})` : ''}`);
  if (!ok) failures++;
};
const plain = (s) => String(s ?? '').replace(/\*\*/g, '');
const mainText = (page) => page.locator('main').innerText();
const shot = async (page, name) => SHOTS && page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: false });

async function open(browser, { width = 390, height = 844 } = {}) {
  const { page, url } = await newPreviewPage(browser, DEMO, { width, height });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => localStorage.setItem('languacinema-preview-v1', JSON.stringify({ notes: {}, finished: {}, support: null })));
  await page.goto(`${url}#/${ID}`);
  await wait(page, 600);
  return { page, errors };
}

const ctaEnabled = async (page) => {
  for (let i = 0; i < 20 && (await cta(page).isDisabled()); i++) await wait(page, 200);
  return !(await cta(page).isDisabled());
};
const next = async (page) => {
  await cta(page).click();
  await wait(page, 350);
};
const clickOption = (page, text) => page.getByRole('button', { name: plain(text), exact: true }).click();

/** Does one scored or unscored item. `wrong` answers it wrongly (one try only for scored items). */
async function doItem(page, s, wrong, log) {
  if (s.type === 'choice') {
    if (s.stimulus?.audio) {
      const before = await mainText(page);
      log.hidden.push(!before.includes(s.stimulus.audio.text));
    }
    const pick = wrong ? s.options.find((o) => !o.correct) : s.options.find((o) => o.correct);
    await clickOption(page, pick.text);
    await wait(page, 300);
    if (s.stimulus?.audio && s.transcript_after) log.revealed.push((await mainText(page)).includes(s.stimulus.audio.text));
    if (s.scored) log.single.push(!(await page.getByRole('button', { name: /^try again$/i }).count()) && (await ctaEnabled(page)));
  } else if (s.type === 'reorder') {
    const order = wrong ? [...s.correct_orders[0]].reverse() : s.correct_orders[0];
    for (const item of order) await page.locator('main button').filter({ hasText: new RegExp(`^${item.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) }).first().click();
    await page.getByRole('button', { name: 'Check' }).click();
    await wait(page, 300);
    if (s.scored) log.single.push((await ctaEnabled(page)) && !(await page.getByRole('button', { name: 'Check' }).isEnabled().catch(() => false)));
  } else if (['speaking', 'text_input'].includes(s.type)) {
    const answer = wrong ? (tests[s.id]?.near?.[0] ?? 'Hello.') : answerFor(s);
    await typeAnswer(page, answer);
    if (s.scored) {
      const noRetry = !(await page.getByRole('button', { name: /^try again$/i }).count());
      log.single.push(noRetry && (await ctaEnabled(page)));
      if (wrong) await shot(page, `${s.id.slice(-3)}-scored-wrong`);
    }
  }
}

/**
 * Plays the role-play. `plan[turnIndex]` = 'first' | 'retry' | 'hint' | 'model' | 'skip' (default first).
 * Returns per-turn role-card visibility.
 */
/** Everything a learner or screen reader gets on the page: visible text plus accessible names. */
const exposed = (page) => page.evaluate(() => document.querySelector('main').innerText + ' ' + [...document.querySelectorAll('main [aria-label]')].map((e) => e.getAttribute('aria-label')).join(' '));
const reveal = scenario.speaker_reveal ?? [];
const nameOf = (id) => id.charAt(0).toUpperCase() + id.slice(1);

async function doConversation(page, plan, log, tag) {
  for (const { t, i } of learnerTurns) {
    await page.getByText(/your turn/i).last().waitFor({ timeout: 10000 });
    // PREVIEW (LX-03): hidden until the introduction line displays, named after it.
    for (const r of reveal) {
      const text = await exposed(page);
      const shown = new RegExp(`\\b${nameOf(r.speaker)}\\b`).test(text);
      if (i < r.at) log.hiddenName.push(!shown && text.includes(r.before));
      else log.namedAfter.push(shown);
    }
    if (i === learnerTurns[learnerTurns.length - 1].i) log.divider.push((await page.locator('[data-scene-divider] [data-divider-label]').count()) === 1);
    // Role card in view with every fact, however long the history.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await wait(page, 150);
    const card = page.locator('[data-role-card]');
    const box = (await card.count()) ? await card.boundingBox() : null;
    const vh = page.viewportSize().height;
    const text = box ? await card.innerText() : '';
    log.role.push(!!box && box.y >= 0 && box.y + box.height <= vh && facts.every((f) => text.includes(f.value)));
    const mode = plan[i] ?? 'first';
    const near = tests[`${scenario.id}#${i}`]?.near?.[0] ?? '…';
    const none = tests[`${scenario.id}#${i}`]?.none?.[0] ?? 'Banana.';
    const miss = async (answer) => {
      await typeAnswer(page, answer);
      const b = page.getByRole('button', { name: /^try again$/i });
      if (await b.count()) await b.last().click();
      await wait(page, 200);
    };
    if (mode === 'retry') await miss(none);
    if (mode === 'hint') {
      await miss(none); // 1st miss: "Try again" only
      await miss(near); // 2nd miss: the near-miss hint (no model in it)
      log.hintShown.push(t.learner.near_misses.some((n) => n.feedback && (n.feedback.length > 0)));
    }
    if (mode === 'model') {
      await miss(none);
      await miss(none); // 2nd miss: feedback_no_match, which shows the model
    }
    if (mode === 'skip') {
      await miss(none);
      await miss(none);
      await miss(none);
      await shot(page, `${tag}-skip-offered`);
      await page.getByRole('button', { name: /skip/i }).last().click();
      await wait(page, 400);
      continue;
    }
    await typeAnswer(page, answerFor(t.learner));
    if (i === learnerTurns[learnerTurns.length - 1].i) await shot(page, `${tag}-last-turn`);
  }
}

async function evidence(page) {
  const raw = await page.locator('[data-checkpoint-evidence]').getAttribute('data-checkpoint-evidence');
  return JSON.parse(raw);
}

/** Runs the whole checkpoint. `wrong`: set of screen ids answered wrongly; `plan`: conversation plan. */
async function run(browser, tag, { wrong = new Set(), plan = {}, viewport } = {}) {
  const { page, errors } = await open(browser, viewport);
  const log = { hidden: [], revealed: [], single: [], role: [], hintShown: [], hiddenName: [], namedAfter: [], divider: [], setupNoName: [] };
  let reachedWriting = false;
  for (const s of lesson.screens) {
    if (s.type === 'ai_setup') for (const r of reveal) log.setupNoName.push(!new RegExp(`\\b${nameOf(r.speaker)}\\b`).test(await exposed(page)) && (await mainText(page)).includes(r.before));
    if (s.type === 'ai_conversation') await doConversation(page, plan, log, tag);
    else if (s.type === 'text_input' && !s.scored) {
      reachedWriting = (await mainText(page)).includes(plain(s.prompt));
      await doItem(page, s, false, log);
    } else await doItem(page, s, wrong.has(s.id), log);
    if (!(await ctaEnabled(page))) throw new Error(`${tag}: ${s.id}: Continue never unlocked`);
    await next(page);
  }
  await page.locator('[data-checkpoint-evidence]').waitFor({ state: 'attached', timeout: 5000 });
  const ev = await evidence(page);
  await shot(page, `${tag}-result`);
  const heading = (await page.locator('[data-result-heading]').innerText()).trim();
  const allFirst = (await page.locator('[data-all-first-try]').count()) === 1;
  const noMastered = !/master/i.test(await mainText(page));
  return { page, errors, log, ev, reachedWriting, heading, allFirst, noMastered };
}

const browser = await launchBrowser();
try {
  // 1. Everything right on the first try, small phone: mastered; role card at all turns; transcripts hidden; writing reachable.
  {
    const r = await run(browser, 'all-first-try', { viewport: { width: 360, height: 640 } });
    check(`all first try: state mastered, can-do 3, other items 100 %`, r.ev.result.state === 'mastered' && r.ev.result.canDo === 3 && r.ev.result.otherItemsPercent === 100, JSON.stringify({ s: r.ev.result.state, c: r.ev.result.canDo, p: r.ev.result.otherItemsPercent, o: r.ev.result.overallScore }));
    check(`weighted score 10/20/20/50 = 100 when all right`, r.ev.result.overallScore === 100 && r.ev.result.components.map((c) => c.weight).join('/') === '10/20/20/50');
    check(`role card (${facts.map((f) => `${f.label}: ${f.value}`).join(', ')}) in view at all ${learnerTurns.length} learner turns on 360×640`, r.log.role.length === learnerTurns.length && r.log.role.every(Boolean), r.log.role.join(','));
    check(`listening transcripts hidden before answering (${r.log.hidden.length} items)`, r.log.hidden.length >= 2 && r.log.hidden.every(Boolean));
    check(`listening transcripts shown after answering`, r.log.revealed.every(Boolean));
    check(`writing task after the role-play is reachable; results come after it`, r.reachedWriting);
    check(`no page errors`, r.errors.length === 0, r.errors.join(' | '));
    check(`result wording: "Checkpoint passed" + "All assessed tasks correct on the first try."; never "mastered"`, r.heading === 'Checkpoint passed' && r.allFirst && r.noMastered, r.heading);
    check(`breakdown shows the four components and the unscored reading/writing apart`, (await r.page.locator('[data-component]').count()) === 4 && (await r.page.locator('[data-unscored] li').count()) === 2);
    check(`speaker reveal: no "${reveal.map((x) => nameOf(x.speaker)).join(', ')}" in text or accessible names before the introduction (setup and conversation)`, r.log.hiddenName.length > 0 && r.log.hiddenName.every(Boolean) && r.log.setupNoName.every(Boolean) && r.log.setupNoName.length === reveal.length, `${r.log.hiddenName}|${r.log.setupNoName}`);
    check(`speaker reveal: the name is shown once the introduction line has displayed`, r.log.namedAfter.length > 0 && r.log.namedAfter.every(Boolean));
    check(`narrator line shown as a "Later" scene divider, not a character bubble`, r.log.divider.every(Boolean) && r.log.divider.length === 1);
    await r.page.context().close();
  }
  // 2. One scored item wrong (scored recall S02): single attempt, 5/6 = 83 % ≥ 70 → passed (can-do 3).
  {
    const r = await run(browser, 'one-wrong', { wrong: new Set([`${ID}-S02`]) });
    check(`scored items take one attempt: no Try again, Continue unlocks (${r.log.single.length} items)`, r.log.single.length >= 6 && r.log.single.every(Boolean), r.log.single.join(','));
    // The app's rule: a pass with can-do 3 is "mastered", whatever the other items' percentage (≥ 70).
    check(`one scored item wrong: first wrong stays wrong (83 %); still a pass ("mastered" by the app rule, can-do 3)`, r.ev.result.otherItemsPercent === 83 && r.ev.result.state === 'mastered' && r.ev.result.components.find((c) => c.id === 'retrieval').percent === 50, JSON.stringify({ s: r.ev.result.state, p: r.ev.result.otherItemsPercent }));
    check(`one wrong: shown as "Checkpoint passed" without the all-correct line, never "mastered", and the item to practise is listed`, r.heading === 'Checkpoint passed' && !r.allFirst && r.noMastered && (await r.page.locator(`[data-practise-item="${ID}-S02"]`).count()) === 1, r.heading);
    await r.page.context().close();
  }
  // 3. Two scored items wrong: 4/6 = 67 % < 70 → not yet (threshold).
  {
    const r = await run(browser, 'two-wrong', { wrong: new Set([`${ID}-S02`, `${ID}-S05`]) });
    check(`two scored items wrong: 67 % is under the 70 % threshold → not yet`, r.ev.result.otherItemsPercent === 67 && r.ev.result.state === 'not_yet', JSON.stringify({ s: r.ev.result.state, p: r.ev.result.otherItemsPercent }));
    check(`not yet: "Not yet — practise and try a new checkpoint."`, r.heading === 'Not yet — practise and try a new checkpoint.', r.heading);
    // A fresh full attempt: new attempt number, reset state, attempt 1 kept in the history.
    const firstResult = JSON.stringify(r.ev.result);
    await r.page.locator('[data-fresh-attempt]').click();
    await wait(r.page, 600);
    const restarted = (await mainText(r.page)).includes(plain(lesson.screens[0].title));
    const log = { hidden: [], revealed: [], single: [], role: [], hintShown: [], hiddenName: [], namedAfter: [], divider: [], setupNoName: [] };
    for (const s2 of lesson.screens) {
      if (s2.type === 'ai_conversation') await doConversation(r.page, {}, log, 'fresh');
      else await doItem(r.page, s2, false, log);
      if (!(await ctaEnabled(r.page))) throw new Error(`fresh attempt: ${s2.id}: Continue never unlocked`);
      await next(r.page);
    }
    await r.page.locator('[data-checkpoint-evidence]').waitFor({ state: 'attached', timeout: 5000 });
    const ev2 = await evidence(r.page);
    check(`fresh attempt: starts at the beginning, attempt 2, support reset (all first try → can-do 3)`, restarted && ev2.attempt === 2 && ev2.result.canDo === 3 && ev2.result.state === 'mastered', JSON.stringify({ a: ev2.attempt, c: ev2.result.canDo }));
    check(`fresh attempt: attempt 1's result kept unchanged in the history and shown`, ev2.history.length === 1 && JSON.stringify(ev2.history[0].result) === firstResult && (await r.page.locator('[data-attempt-history] li').count()) === 1);
    check(`fresh attempt: speaker reveal starts again (no name before the introduction)`, log.hiddenName.length > 0 && log.hiddenName.every(Boolean));
    await shot(r.page, 'fresh-attempt-result');
    await r.page.context().close();
  }
  // 4. Support levels in the role-play.
  const t = (k) => learnerTurns[k].i;
  for (const [mode, canDo, state] of [['retry', 2, 'passed'], ['hint', 2, 'passed'], ['model', 1, 'not_yet']]) {
    const r = await run(browser, `support-${mode}`, { plan: { [t(3)]: mode } });
    const turn = r.ev.result.weakestTurn;
    check(`support "${mode}" on one turn → can-do ${canDo}, ${state}`, r.ev.result.canDo === canDo && r.ev.result.state === state, JSON.stringify({ c: r.ev.result.canDo, s: r.ev.result.state, w: turn }));
    const want = canDo === 2 ? 'Checkpoint passed with support' : 'Not yet — practise and try a new checkpoint.';
    check(`support "${mode}": shown as "${want}"`, r.heading === want && r.noMastered, r.heading);
    await r.page.context().close();
  }
  // 5. A skipped required turn: never matched → can-do 0, not yet; the practice retry keeps the first result.
  {
    const r = await run(browser, 'skip', { plan: { [t(6)]: 'skip' } });
    check(`skipped required turn → can-do 0, not yet; reported as skipped`, r.ev.result.canDo === 0 && r.ev.result.state === 'not_yet' && r.ev.result.weakestTurn?.outcome === 'skipped', JSON.stringify({ c: r.ev.result.canDo, w: r.ev.result.weakestTurn }));
    check(`skip: shown as "Not yet", the role-play row says a part was skipped`, r.heading.startsWith('Not yet') && /skipped/.test(await r.page.locator('[data-component="can_do"]').innerText()));
    const first = JSON.stringify(r.ev.result);
    // Practise that part: the conversation restarts before the skipped turn; answer everything right.
    await next(r.page);
    for (const { t: turn, i } of learnerTurns.filter((x) => x.i >= t(6))) {
      await r.page.getByText(/your turn/i).last().waitFor({ timeout: 10000 });
      await typeAnswer(r.page, answerFor(turn.learner));
    }
    await ctaEnabled(r.page);
    await next(r.page);
    await r.page.locator('[data-checkpoint-evidence]').waitFor({ state: 'attached', timeout: 5000 });
    const after = await evidence(r.page);
    check(`practice retry after a skip: first-attempt result unchanged`, JSON.stringify(after.result) === first, `practice turns: ${after.practice?.turns?.map((x) => x.outcome).join(',')}`);
    check(`practice retry: note shown and the CTA continues`, (await r.page.locator('[data-practice-note]').count()) === 1 && /continue/i.test(await cta(r.page).innerText()));
    await shot(r.page, 'skip-after-practice');
    await r.page.context().close();
  }
  // 6. Critical listening item wrong → not yet; the micro retry is practice; the first result stays.
  {
    const r = await run(browser, 'critical-wrong', { wrong: new Set([`${ID}-S04`]) });
    check(`critical item wrong → not yet (critical missed)`, r.ev.result.state === 'not_yet' && r.ev.result.criticalMissed.includes(`${ID}-S04`), JSON.stringify(r.ev.result.criticalMissed));
    check(`critical wrong: shown as "Not yet" even with the role-play right`, r.heading.startsWith('Not yet'));
    const first = JSON.stringify(r.ev.result);
    await next(r.page);
    const s04 = lesson.screens.find((s) => s.id === `${ID}-S04`);
    await clickOption(r.page, s04.options.find((o) => o.correct).text);
    await ctaEnabled(r.page);
    await next(r.page);
    const after = await evidence(r.page);
    check(`critical retry answered right: still the first-attempt result (practice recorded separately)`, JSON.stringify(after.result) === first && after.practice?.firstTryCorrect === true);
    await r.page.context().close();
  }
  // 7. Normal phone: role card visible at all turns (long history).
  {
    const r = await run(browser, 'phone-390', { viewport: { width: 390, height: 844 } });
    check(`role card in view at all ${learnerTurns.length} learner turns on 390×844`, r.log.role.every(Boolean), r.log.role.join(','));
    await r.page.context().close();
  }
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
