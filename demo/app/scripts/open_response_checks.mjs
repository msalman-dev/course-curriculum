// Targeted checks for the writing-only open_response (owner decisions 30 Nov 2026), on the example
// #/fixture/writing-response and, as regressions, the speaking open_response B1-C04-L01-S13:
// no mic and a five-line box; "Review my writing"; nothing submitted while empty or only spaces;
// keyword chips; the text kept exactly as typed (case, punctuation, spaces, line breaks); "Not graded"
// (no "Saved"); the example hidden until asked and the draft kept when it is shown; edit and resubmit
// keep the first and the latest draft; one "submitted" record, never "correct"; Arabic checklist and
// closing text with support on, hidden with support off; a keyboard-sized viewport keeps the box and
// its button clear of the Continue bar. Usage: node demo/app/scripts/open_response_checks.mjs [--shots <dir>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadCurriculum, resolve } from './lib/curriculum.mjs';
import { answerScreen, continueUnlocked, cta, isPresentationStep, launchBrowser, shownWith, visitSteps, wait } from './lib/play.mjs';
import { finish, makeChecks } from './lib/checks.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const DEMO = path.join(ROOT, 'demo');
const args = process.argv.slice(2);
const SHOTS = args.includes('--shots') ? path.resolve(args[args.indexOf('--shots') + 1]) : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const cur = loadCurriculum(ROOT);
const lessonOf = (id) => resolve(cur, id).lessons[0];
const { results, check, openPage, answers, mainText } = makeChecks({ DEMO, SHOTS, lessonOf });
const S = JSON.parse(fs.readFileSync(path.join(DEMO, 'app/fixtures/proposed-screens.json'), 'utf8'))['writing-response'].lesson.screens[0];
const browser = await launchBrowser();
const snap = async (page, name) => SHOTS && page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: true });
const evidence = async (page) => JSON.parse((await page.locator('[data-writing-evidence]').getAttribute('data-writing-evidence')) ?? 'null');
const TYPED = "hi, i went to  the beach\n\nI was with my sister .\nI   liked it";
const REVISED = "Hi, I went to the beach.\nI was with my sister. I liked it.";

for (const support of ['off', 'ar']) {
  const tag = `writing (support ${support})`;
  const { page, url } = await openPage(browser, { width: 390, height: 844, support });
  await page.goto(`${url}#/fixture/writing-response`);
  await wait(page, 500);
  const box = page.locator('main textarea');
  const submit = page.locator('main form button[type="submit"]');
  check(`${tag}: writing only: no microphone button`, (await page.getByRole('button', { name: /speak|record/i }).count()) === 0);
  check(`${tag}: a five-line box`, (await box.getAttribute('rows')) === '5');
  check(`${tag}: the button says "Review my writing"`, /review my writing/i.test(await submit.innerText()));
  check(`${tag}: keyword chips, one per support line`, (await page.locator('[data-keywords] li').count()) === S.support.text.split('\n').length);
  check(`${tag}: nothing to submit while empty`, await submit.isDisabled());
  await box.fill('   \n  ');
  check(`${tag}: nothing to submit with only spaces and line breaks`, await submit.isDisabled());
  check(`${tag}: the example is hidden before writing`, !(await mainText(page)).includes(S.model.text));
  await box.fill(TYPED);
  if (support === 'off') await snap(page, 'writing-draft-390');
  await submit.click();
  await wait(page, 300);
  const shown = await page.locator('[data-submitted-text]').evaluate((el) => el.textContent);
  check(`${tag}: the submitted text is kept exactly as typed (case, punctuation, spaces, line breaks)`, shown === TYPED, JSON.stringify(shown));
  const ev1 = await evidence(page);
  check(`${tag}: the first draft is recorded exactly`, ev1?.first === TYPED && ev1?.latest === TYPED && ev1?.revisions === 0, JSON.stringify(ev1));
  const text = await mainText(page);
  check(`${tag}: neutral "Not graded" note, no "Saved", no correct/score wording`, /not graded/i.test(text) && !/saved/i.test(text) && !/correct|score|well done/i.test(text));
  check(`${tag}: the self-review checklist is shown`, S.checklist.every((c) => text.includes(c)));
  check(`${tag}: the closing text is shown`, text.includes(S.feedback_done));
  const arItems = S.localizations.ar.checklist;
  check(`${tag}: Arabic checklist and closing text ${support === 'ar' ? 'shown' : 'hidden'}`, support === 'ar' ? arItems.every((c) => text.includes(c)) && text.includes(S.localizations.ar.feedback_done) : arItems.every((c) => !text.includes(c)) && !text.includes(S.localizations.ar.feedback_done));
  check(`${tag}: the example is still hidden after submitting`, !text.includes(S.model.text));
  check(`${tag}: Continue unlocks after the first submission`, await continueUnlocked(page));
  await page.getByRole('button', { name: /compare with an example/i }).click();
  await wait(page, 200);
  const cmp = await mainText(page);
  check(`${tag}: comparing shows the example and keeps the learner's text`, cmp.includes(S.model.text) && (await page.locator('[data-submitted-text]').evaluate((el) => el.textContent)) === TYPED);
  if (support === 'off') await snap(page, 'writing-review-compare-390');
  await page.getByRole('button', { name: /edit my answer/i }).click();
  await wait(page, 200);
  check(`${tag}: editing restores the exact text in the box`, (await box.inputValue()) === TYPED);
  await box.fill(REVISED);
  await submit.click();
  await wait(page, 300);
  const ev2 = await evidence(page);
  check(`${tag}: after a revision both drafts are kept (first and latest)`, ev2?.first === TYPED && ev2?.latest === REVISED && ev2?.revisions === 1, JSON.stringify(ev2));
  await cta(page).click();
  await wait(page, 300);
  const log = await answers(page);
  check(`${tag}: one record, "submitted" (not correct), after a revision too`, log[S.id] === 'submitted' && Object.keys(log).filter((k) => k === S.id).length === 1, JSON.stringify(log));
  await page.context().close();
}

// ── Keyboard-sized viewport (a phone with the keyboard open: ~320×360) ─────────────────────────────
{
  const { page, url } = await openPage(browser, { width: 320, height: 360, support: 'off' });
  await page.goto(`${url}#/fixture/writing-response`);
  await wait(page, 500);
  await page.locator('main textarea').focus();
  await page.locator('main textarea').fill('Hi.\nI went to the park.\nI was with my friend.\nI liked it.');
  await wait(page, 600);
  const footer = await page.locator('footer').first().boundingBox();
  const ta = await page.locator('main textarea').boundingBox();
  const btn = await page.locator('main form button[type="submit"]').boundingBox();
  check('keyboard-sized viewport (320×360): the focused box is visible above the Continue bar', !!ta && ta.y < footer.y && ta.y + Math.min(ta.height, 40) <= footer.y, JSON.stringify({ ta, footer }));
  check('keyboard-sized viewport: "Review my writing" is reachable above the Continue bar', !!btn && btn.y + btn.height <= footer.y + 1, JSON.stringify({ btn, footer }));
  await snap(page, 'writing-keyboard-320x360');
  await page.context().close();
}

// ── Regression: a speaking open_response keeps its behaviour (B1-C04-L01-S13) ────────────────────
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.addInitScript(() => {
    class FakeRecognition { start() { setTimeout(() => { this.onresult?.({ resultIndex: 0, results: [Object.assign([{ transcript: 'test' }], { isFinal: true })] }); this.onend?.(); }, 50); } stop() { this.onend?.(); } abort() {} }
    window.SpeechRecognition = FakeRecognition; window.webkitSpeechRecognition = FakeRecognition;
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { getVoices: () => [], cancel() {}, speak(u) { setTimeout(() => u.onend && u.onend(new Event('end')), 10); } } });
  });
  const lesson = lessonOf('B1-C04-L01');
  await page.goto(`${pathToFileURL(path.join(DEMO, 'index.html')).href}#/B1-C04-L01`);
  await wait(page, 500);
  for (const [i, s] of lesson.screens.entries()) {
    if (shownWith(lesson, i)) continue;
    if (s.id.endsWith('-S13')) break;
    if (isPresentationStep(s)) await visitSteps(page, s); else await answerScreen(page, lesson, s);
    await continueUnlocked(page); await cta(page).click(); await wait(page, 200);
  }
  check('speaking open_response (B1-C04-L01-S13): the microphone is still offered', (await page.getByRole('button', { name: /speak|record/i }).count()) >= 1);
  check('speaking open_response: its button still says "Done" and the box has 4 lines', /^done$/i.test((await page.locator('main form button[type="submit"]').innerText()).trim()) && (await page.locator('main textarea').getAttribute('rows')) === '4');
  await context.close();
}

await browser.close();
process.exitCode = finish(results, SHOTS, 'open_response checks');
