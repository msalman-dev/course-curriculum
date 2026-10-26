#!/usr/bin/env node
// Browser smoke test for the built preview (demo/index.html), opened from file:// in headless
// Chromium. It walks a few real lessons and the proposed-screen fixture, fails on console errors,
// and saves screenshots for a human to look at. It checks rendering, not learning quality.
//
//   node demo/app/scripts/smoke.mjs [--out <dir>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEMO = path.resolve(HERE, '../..');
const outArg = process.argv.indexOf('--out');
const OUT = path.resolve(outArg > 0 ? process.argv[outArg + 1] : path.join(DEMO, '../00-project/reviews/2026-10-27-claude-reset/screenshots'));
fs.mkdirSync(OUT, { recursive: true });
const PAGE = pathToFileURL(path.join(DEMO, 'index.html')).href;

const launch = async () => {
  try {
    return await chromium.launch();
  } catch {
    // Playwright's own browser build may not match the installed version: use system Chrome.
    return chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  }
};


/** Gets a blocked answer screen past its task: taps options, or types an answer (twice if needed). */
async function answerIfNeeded(page, typed) {
  const cta = page.locator('footer button').last();
  if (!(await cta.isDisabled())) return;
  const options = page.locator('main [role="group"] button:not([disabled])');
  for (let k = 0; k < 4 && (await cta.isDisabled()) && (await options.count()); k++) {
    await options.first().click();
    await page.waitForTimeout(150);
  }
  for (let attempt = 0; attempt < 2 && (await cta.isDisabled()); attempt++) {
    const typeInstead = page.getByRole('button', { name: /type instead/i });
    if (await typeInstead.count()) await typeInstead.first().click();
    const tryAgain = page.getByRole('button', { name: /^try again$/i });
    if (await tryAgain.count()) await tryAgain.first().click();
    const input = page.locator('main form input');
    if (!(await input.count())) break;
    await input.first().fill(typed);
    await page.getByRole('button', { name: 'Check' }).click();
    await page.waitForTimeout(150);
  }
}

const browser = await launch();
const problems = [];
const shots = [];

async function session(name, viewport, steps) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  // Browser voices aren't available headless; stub speech so audio-driven flows complete.
  await page.addInitScript(() => {
    const synth = {
      speaking: false,
      getVoices: () => [],
      cancel() {},
      speak(u) {
        setTimeout(() => u.onend && u.onend(new Event('end')), 30);
      },
    };
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  });
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push(`${name}: console error: ${m.text()}`);
  });
  page.on('pageerror', (e) => problems.push(`${name}: page error: ${e.message}`));
  const shot = async (label) => {
    const file = path.join(OUT, `${name}-${label}.png`);
    await page.screenshot({ path: file, fullPage: false });
    shots.push(file);
  };
  const open = async (hash) => {
    await page.goto(`${PAGE}#${hash}`);
    await page.waitForTimeout(400);
  };
  const cont = async () => {
    const cta = page.locator('footer button').last();
    await cta.click();
    await page.waitForTimeout(350);
  };
  try {
    await steps({ page, shot, open, cont });
  } catch (e) {
    problems.push(`${name}: step failed: ${e.message.split('\n')[0]}`);
    await shot('failure').catch(() => undefined);
  }
  await context.close();
}

const flows = async ({ page, shot, open, cont }) => {
  // Course page at B1 and the rebuilt chapter.
  await open('/level/B1');
  await page.getByRole('heading', { level: 1 }).waitFor();
  await shot('01-course-b1');
  await open('/chapter/B1-C04');
  await page.waitForTimeout(300);
  await shot('02-chapter-b1-c04');

  // First four screens of B1-C04-L02.
  await open('/B1-C04-L02');
  for (let i = 1; i <= 4; i++) {
    await shot(`03-b1-c04-l02-screen${i}`);
    await answerIfNeeded(page, 'What did you make?');
    if (await page.locator('footer button').last().isDisabled()) break;
    await cont();
  }

  // Proposed screens fixture: listen-first dialogue, reply choice (wrong, then right), open response, recap.
  await open('/fixture/proposed-screens');
  await shot('04-fixture-listen-first-hidden');
  await page.getByRole('button', { name: /play conversation/i }).click();
  await page.waitForTimeout(900);
  await shot('05-fixture-listen-first-revealed');
  await cont();
  await page.getByRole('button', { name: 'What have you made last Saturday?' }).click();
  await page.waitForTimeout(250);
  await shot('06-fixture-reply-choice-wrong');
  await page.getByRole('button', { name: 'What did you make?' }).click();
  await page.waitForTimeout(250);
  await shot('07-fixture-reply-choice-right');
  if (await page.locator('footer button').last().isDisabled()) throw new Error('reply_choice did not unlock Continue');
  await cont();
  await page.locator('textarea').fill("I've cooked for my friends. I have cooked pasta last week. At first I was nervous but in the end it went well.");
  await page.getByRole('button', { name: 'Done' }).click();
  await page.waitForTimeout(250);
  await page.getByRole('button', { name: /compare with an example/i }).click();
  await shot('08-fixture-open-response-submitted');
  if (await page.locator('footer button').last().isDisabled()) throw new Error('open_response did not unlock Continue');
  await cont();
  await shot('09-fixture-recap');

  // A1-C01-L01: opening screen and the speaking screen (screen 10).
  await open('/A1-C01-L01');
  await shot('10-a1-c01-l01-screen1');
  for (let i = 1; i < 10; i++) {
    await answerIfNeeded(page, "Hi. I'm Maya.");
    await cont();
  }
  await shot('11-a1-c01-l01-speaking');

  // Arabic interface on the course page (shell switches to right-to-left).
  await open('/level/A1');
  await page.getByRole('button', { name: 'العربية' }).click();
  await page.waitForTimeout(300);
  await shot('12-course-a1-arabic');
  const dir = await page.evaluate(() => document.documentElement.dir);
  if (dir !== 'rtl') problems.push('Arabic interface did not set dir="rtl"');
  await page.getByRole('button', { name: 'English' }).click();
};

await session('mobile', { width: 390, height: 844 }, flows);
await session('desktop', { width: 1280, height: 800 }, flows);
await browser.close();

console.log(`Screenshots (${shots.length}) in ${OUT}`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n- ${[...new Set(problems)].join('\n- ')}`);
  process.exit(1);
}
console.log('No console errors; all smoke steps passed.');
