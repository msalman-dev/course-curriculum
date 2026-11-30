// Targeted runtime checks for Shared Audio Comprehension (the "listening" group, approved 30 Nov 2026)
// and the compact listening player, on the generic example #/fixture/listening-group and A1-C02-L12-S05:
// the whole conversation plays in order (normal and slow), replay, autoplay only on the first question,
// no transcript or quoted line in the page or accessibility tree before the dialogue screen (support on
// and off), one record per question with the first attempt kept, navigation stops audio, missing audio
// ("Audio unavailable", show the words, never a first try), 320 px. With --shots, also the representative
// screenshots of the compact perspective and listening layouts at 320 px and 390 px.
// Usage: node demo/app/scripts/listening_checks.mjs [--shots <dir>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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
const { results, check, openPage, speech, clearSpeech, answers, noHorizontalScroll, mainText } = makeChecks({ DEMO, SHOTS, lessonOf });
const FIX = JSON.parse(fs.readFileSync(path.join(DEMO, 'app/fixtures/proposed-screens.json'), 'utf8'))['listening-group'].lesson;
const source = FIX.screens[0].group.source;
const questions = FIX.screens.filter((s) => s.group?.mode === 'listening');
const flat = (x) => x.replace(/\s+/g, ' ');
const browser = await launchBrowser();
const snap = async (page, name) => SHOTS && page.screenshot({ path: path.join(SHOTS, `${name}.png`) });

/** No line of the conversation (3+ words) in the page text, any attribute or the accessibility tree. */
async function quoted(page) {
  const lines = source.map((l) => l.text);
  const dom = await page.evaluate((ls) => {
    const out = [];
    const walk = (el) => {
      if (['SCRIPT', 'STYLE'].includes(el.tagName)) return;
      for (const a of el.attributes) for (const l of ls) if (a.value.includes(l)) out.push(`${el.tagName}[${a.name}]`);
      for (const c of el.childNodes) {
        if (c.nodeType === 3) {
          for (const l of ls) if (c.textContent.includes(l)) out.push(`text: ${l}`);
        } else if (c.nodeType === 1) walk(c);
      }
    };
    walk(document.body);
    return out;
  }, lines);
  const tree = await page.locator('body').ariaSnapshot();
  return [...dom, ...lines.filter((l) => tree.includes(l)).map((l) => `aria: ${l}`)];
}

// ── 1. The listening group, support off and on, 320 px ────────────────────────────────────────────
for (const support of ['off', 'ar']) {
  const { page, url } = await openPage(browser, { width: 320, height: 640, support });
  await page.goto(`${url}#/fixture/listening-group`);
  await wait(page, 700);
  const tag = `listening group (support ${support})`;
  for (const [n, q] of questions.entries()) {
    check(`${tag} Q${n + 1}: the shared frame and the compact bar`, (await page.locator('[data-listening-player]').count()) === 1 && /first day/i.test(await mainText(page)));
    const leak = await quoted(page);
    check(`${tag} Q${n + 1}: no line of the conversation anywhere before the dialogue`, leak.length === 0, leak.join(' | '));
    if (n === 0) {
      await clearSpeech(page);
      await page.locator('[data-listening-play="normal"]').click();
      await page.locator('[data-listening-player][data-state="played"]').waitFor({ timeout: 8000 }).catch(() => {});
      const said = (await speech(page)).filter((e) => e.event === 'start').map((e) => e.text);
      check(`${tag}: "Listen" plays the whole conversation in order`, JSON.stringify(said) === JSON.stringify(source.map((l) => l.text)), said.join(' / '));
      check(`${tag}: the status says "Listen again" after playing`, /listen again|استمع مرة أخرى/i.test(await page.locator('[data-listening-player]').innerText()));
      await clearSpeech(page);
      await page.locator('[data-listening-play="slow"]').click();
      await wait(page, 600);
      const slow = (await speech(page)).filter((e) => e.event === 'start').map((e) => e.text);
      check(`${tag}: "Listen slowly" replays every line`, slow.length === source.length);
      if (support === 'off') await snap(page, 'listening-group-Q1-320');
      // A wrong pick first: its feedback; the first attempt stays "not right".
      const wrong = q.options.find((o) => !o.correct);
      await page.getByRole('button', { name: wrong.text, exact: true }).click();
      await wait(page, 200);
      check(`${tag} Q1: a wrong pick shows its feedback, Continue locked, still no transcript`, (await mainText(page)).includes(wrong.feedback) && (await cta(page).isDisabled()) && (await quoted(page)).length === 0);
      if (support === 'off') await snap(page, 'listening-group-Q1-wrong-320');
    }
    if (n === 1) {
      await wait(page, 300);
      const auto = (await speech(page)).filter((e) => e.event === 'start');
      check(`${tag} Q2: no autoplay after the first question`, auto.length === 0, auto.map((e) => e.text).join(' / '));
    }
    await page.getByRole('button', { name: q.options.find((o) => o.correct).text, exact: true }).click();
    check(`${tag} Q${n + 1}: the right answer unlocks Continue, no transcript shown`, (await continueUnlocked(page)) && (await quoted(page)).length === 0);
    check(`${tag} Q${n + 1}: no horizontal scroll`, await noHorizontalScroll(page));
    await clearSpeech(page);
    await cta(page).click();
    await wait(page, 300);
  }
  const log = await answers(page);
  check(`${tag}: one record per question; Q1 not first try, Q2 and Q3 first try`, log[questions[0].id] === false && log[questions[1].id] === true && log[questions[2].id] === true && questions.every((q) => q.id in log), JSON.stringify(log));
  const text = flat(await mainText(page));
  check(`${tag}: the dialogue after the group shows every line`, source.every((l) => text.includes(l.text)));
  if (support === 'off') await snap(page, 'listening-group-transcript-320');
  await page.context().close();
}

// ── 2. Navigation stops the audio ──────────────────────────────────────────────────────────────────
{
  const { page, url } = await openPage(browser, { width: 390, height: 844, support: 'off' });
  await page.goto(`${url}#/fixture/listening-group`);
  await wait(page, 600);
  await page.getByRole('button', { name: questions[0].options.find((o) => o.correct).text, exact: true }).click();
  await page.evaluate(() => (window.__speech.slow = true));
  await clearSpeech(page);
  await page.locator('[data-listening-play="normal"]').click();
  await wait(page, 200);
  await cta(page).click();
  await wait(page, 1800);
  const log = await speech(page);
  check('leaving the question stops the conversation (cancelled, no later line starts)', log.some((e) => e.event === 'cancel') && log.filter((e) => e.event === 'start').length === 1, log.map((e) => `${e.event}:${e.text}`).join(' / '));
  await snap(page, 'listening-group-Q2-390');
  await page.context().close();
}

// ── 3. Missing audio ───────────────────────────────────────────────────────────────────────────────
{
  const context = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const page = await context.newPage();
  await page.addInitScript(() => {
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { getVoices: () => [], cancel() {}, speak(u) { setTimeout(() => u.onerror && u.onerror(new Event('error')), 10); } } });
  });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${(await import('node:url')).pathToFileURL(path.join(DEMO, 'index.html')).href}#/fixture/listening-group`);
  await wait(page, 600);
  await page.locator('[data-listening-play="normal"]').click();
  await wait(page, 400);
  check('missing audio: "Audio unavailable" and a way to show the words', /audio unavailable/i.test(await page.locator('[data-listening-player]').innerText()) && (await page.locator('[data-show-words]').count()) === 1);
  await page.locator('[data-show-words]').click();
  await wait(page, 200);
  check('missing audio: the words are shown on request (marked as help)', (await page.locator('[data-transcript][data-assisted]').count()) === 1);
  await page.getByRole('button', { name: questions[0].options.find((o) => o.correct).text, exact: true }).click();
  await continueUnlocked(page);
  await cta(page).click();
  await wait(page, 300);
  const log = JSON.parse((await page.locator('[data-answer-log]').getAttribute('data-answer-log')) ?? '{}');
  check('missing audio: the answer is not recorded as right on the first try', log[questions[0].id] === false, JSON.stringify(log));
  check('missing audio: no page error', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ── 4. Representative screenshots (after) and the single-clip listening player ────────────────────
async function playTo(page, url, L, sh) {
  const lesson = lessonOf(L);
  await page.goto('about:blank');
  await page.goto(`${url}#/${L}`);
  await wait(page, 500);
  for (const [i, s] of lesson.screens.entries()) {
    if (shownWith(lesson, i)) continue;
    if (s.id.endsWith(`-${sh}`)) return s;
    if (isPresentationStep(s)) await visitSteps(page, s);
    else await answerScreen(page, lesson, s);
    await continueUnlocked(page);
    await cta(page).click();
    await wait(page, 200);
  }
}
for (const width of [320, 390]) {
  const { page, url } = await openPage(browser, { width, height: width === 320 ? 640 : 844, support: 'off' });
  for (const [L, sh, label] of [['A1-C02-L06', 'S21', 'perspective-2-people'], ['A1-C02-L08', 'S08', 'perspective-3-people'], ['A1-C02-L09', 'S19', 'perspective-4-people']]) {
    const s = await playTo(page, url, L, sh);
    await page.locator(`[data-model="${s.models.at(-1).id}"]`).click();
    await wait(page, 300);
    check(`${L.slice(-3)}-${sh} at ${width} px: no horizontal scroll`, await noHorizontalScroll(page));
    await snap(page, `${label}-${L.slice(-3)}-${sh}-after-${width}`);
  }
  const s5 = await playTo(page, url, 'A1-C02-L12', 'S05');
  check(`L12-S05 at ${width} px: compact listening bar, no transcript before the answer`, (await page.locator('[data-listening-player]').count()) === 1 && !(await mainText(page)).includes(s5.stimulus.audio.text));
  await snap(page, `listening-single-L12-S05-before-answer-after-redesign-${width}`);
  await page.getByRole('button', { name: s5.options.find((o) => o.correct).text, exact: true }).click();
  await wait(page, 300);
  await snap(page, `listening-single-L12-S05-answered-after-redesign-${width}`);
  await page.context().close();
}

await browser.close();
process.exitCode = finish(results, SHOTS, 'listening checks');
