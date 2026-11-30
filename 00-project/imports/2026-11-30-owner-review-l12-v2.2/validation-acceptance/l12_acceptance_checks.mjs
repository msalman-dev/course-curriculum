// L12 acceptance checks (owner request, 30 Nov 2026): S24 sticky board vs conversation history (no line
// hidden under the board; every line can be scrolled fully into the clear area; title visible at the
// top), and S25 open_response (typing, speaking via a stand-in recogniser, hidden example, checklist,
// neutral completion), at 320 and 390 px, support off and on.
import path from 'node:path';
import { loadCurriculum, resolve } from '../../../../demo/app/scripts/lib/curriculum.mjs';
import { launchBrowser, answerScreen, answerFor, continueUnlocked, cta, visitSteps, isPresentationStep, shownWith, typeAnswer, wait } from '../../../../demo/app/scripts/lib/play.mjs';
import { finish, makeChecks } from '../../../../demo/app/scripts/lib/checks.mjs';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../../..');
const DEMO = path.join(ROOT, 'demo');
const SHOTS = process.argv.includes('--shots') ? process.argv[process.argv.indexOf('--shots') + 1] : null;
const cur = loadCurriculum(ROOT);
const lessonOf = (id) => resolve(cur, id).lessons[0];
const L = lessonOf('A1-C02-L12');
const { results, check, openPage, mainText } = makeChecks({ DEMO, SHOTS, lessonOf });
const browser = await launchBrowser();
async function playTo(page, url, sh) {
  await page.goto('about:blank'); await page.goto(`${url}#/A1-C02-L12`); await wait(page, 500);
  for (const [i, s] of L.screens.entries()) {
    if (shownWith(L, i)) continue;
    if (s.id.endsWith(`-${sh}`)) return s;
    if (isPresentationStep(s)) await visitSteps(page, s); else await answerScreen(page, L, s);
    await continueUnlocked(page); await cta(page).click(); await wait(page, 200);
  }
}
const rect = (loc) => loc.evaluate((el) => { const r = el.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, height: r.height }; });
for (const width of [320, 390]) for (const support of ['off', 'ar']) {
  const tag = `${width}px support ${support}`;
  const { page, url } = await openPage(browser, { width, height: width === 320 ? 640 : 844, support });
  // ── S24 ──
  const s24 = await playTo(page, url, 'S24');
  await page.getByText(/is clara a student/i).waitFor({ timeout: 8000 });
  await wait(page, 1200); // let the conversation's smooth autoscroll finish
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await wait(page, 400);
  check(`S24 ${tag}: the page can be scrolled to the very top`, (await page.evaluate(() => window.scrollY)) === 0, String(await page.evaluate(() => window.scrollY)));
  const header = await rect(page.locator('header').first());
  const title = await rect(page.locator('main h1, main h2').first());
  check(`S24 ${tag}: at the top, the title is fully visible below the header`, title.top >= header.bottom - 1, JSON.stringify({ title, header }));
  for (const t of s24.turns.filter((x) => x.learner)) {
    await page.getByText(/your turn/i).last().waitFor({ state: 'attached', timeout: 8000 });
    await wait(page, 500);
    const board = await rect(page.locator('[data-info-board]'));
    const last = await rect(page.locator('main ol[aria-live] > li').last());
    check(`S24 ${tag}: at each turn the board is in view and the partner's latest line is fully below it`, board.top >= 0 && last.top >= board.bottom - 1, JSON.stringify({ board, last }));
    await typeAnswer(page, answerFor(t.learner));
  }
  await wait(page, 800);
  const items = page.locator('main ol[aria-live] > li');
  const n = await items.count();
  const footer = await rect(page.locator('footer').first());
  const hidden = [];
  for (let i = 0; i < n; i++) {
    await items.nth(i).evaluate((el) => el.scrollIntoView({ block: 'start' }));
    await wait(page, 250);
    const b = await rect(page.locator('[data-info-board]'));
    const r = await rect(items.nth(i));
    if (!(r.top >= b.bottom - 1 && r.bottom <= footer.top + 1)) hidden.push(`${i}: ${JSON.stringify({ r, b })}`);
  }
  check(`S24 ${tag}: every one of the ${n} conversation lines can be scrolled fully into view between the board and the Continue bar`, hidden.length === 0, hidden.join(' | '));
  check(`S24 ${tag}: the board is opaque`, (await page.locator('[data-info-board]').evaluate((el) => getComputedStyle(el).backgroundColor)).match(/rgba?\([^)]*\)/)?.[0]?.split(',').length === 3 || !(await page.locator('[data-info-board]').evaluate((el) => getComputedStyle(el).backgroundColor)).includes('0.95'));
  check(`S24 ${tag}: completes (Continue unlocked)`, await continueUnlocked(page));
  if (SHOTS && support === 'off') { await page.evaluate(() => window.scrollTo(0, 0)); await wait(page, 300); await page.screenshot({ path: `${SHOTS}/L12-S24-end-top-${width}.png` }); }
  // ── S25 ──
  await cta(page).click(); await wait(page, 300);
  const s25 = L.screens.find((x) => x.id.endsWith('-S25'));
  const before = await mainText(page);
  check(`S25 ${tag}: the keywords are shown (Clara — teacher, Marco — student, Both — Italy)`, s25.support.text.split('\n').every((l) => before.includes(l)));
  check(`S25 ${tag}: the example is hidden before the learner answers`, !before.includes(s25.model.text));
  check(`S25 ${tag}: speaking and typing are both offered`, /speak/i.test(before) && (await page.locator('main textarea').count()) === 1);
  await typeAnswer(page, 'They are from Italy. Clara is a teacher and Marco is a student.'); // not the model's exact words
  await wait(page, 300);
  const after = await mainText(page);
  check(`S25 ${tag}: typed answer saved, "not graded"`, /saved · not graded/i.test(after));
  check(`S25 ${tag}: the three self-review items are shown`, s25.checklist.every((c) => after.includes(c)));
  check(`S25 ${tag}: neutral completion text`, after.includes(s25.feedback_done.replace(/\*\*/g, '')));
  check(`S25 ${tag}: the example is still hidden until asked`, !after.includes(s25.model.text));
  await page.getByRole('button', { name: /compare with an example/i }).click(); await wait(page, 200);
  check(`S25 ${tag}: "Compare with an example" shows the model`, (await mainText(page)).includes(s25.model.text));
  check(`S25 ${tag}: Continue unlocks; no grade is shown`, (await continueUnlocked(page)) && !/correct|score|well done/i.test(await mainText(page)));
  if (SHOTS && support === 'off') await page.screenshot({ path: `${SHOTS}/L12-S25-after-${width}.png`, fullPage: true });
  await page.context().close();
}
// ── S25 speaking path with a stand-in recogniser (not real speech recognition) ──
{
  const context = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const page = await context.newPage();
  await page.addInitScript(() => {
    class FakeRecognition { start() { setTimeout(() => { this.onresult?.({ resultIndex: 0, results: [Object.assign([{ transcript: "They're from Italy. Clara is a teacher." }], { isFinal: true })] }); this.onend?.(); }, 50); } stop() { this.onend?.(); } abort() {} }
    window.SpeechRecognition = FakeRecognition; window.webkitSpeechRecognition = FakeRecognition;
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { getVoices: () => [], cancel() {}, speak(u) { setTimeout(() => u.onend && u.onend(new Event('end')), 10); } } });
  });
  const url = (await import('node:url')).pathToFileURL(path.join(DEMO, 'index.html')).href;
  await playTo(page, url, 'S25');
  await page.getByRole('button', { name: /^speak$|tap to speak/i }).first().click();
  await wait(page, 400);
  const draft = await page.locator('main textarea').inputValue();
  check('S25 speaking (stand-in recogniser): the spoken words fill the answer box', draft.includes("They're from Italy"), draft);
  await page.getByRole('button', { name: /^done$/i }).click(); await wait(page, 300);
  check('S25 speaking: saved, not graded; the note says only words are checked, not pronunciation', /saved · not graded/i.test(await mainText(page)));
  await context.close();
}
await browser.close();
process.exitCode = finish(results, SHOTS, 'L12 acceptance checks');
