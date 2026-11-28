#!/usr/bin/env node
// Plays every screen of one or more real lessons (or whole chapters) in the built preview, the way
// a learner who answers well would (see lib/play.mjs). Fails if a screen's Continue never unlocks
// or the browser logs an error. Saves one screenshot per screen. It proves the lessons can be
// completed in the player, not that they teach well.
//
//   node demo/app/scripts/playthrough.mjs B1-C04-L01 [B1-C04 …] [--out <dir>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCurriculum, resolve } from './lib/curriculum.mjs';
import { answerScreen, continueUnlocked, cta, launchBrowser, newPreviewPage, shownWith, wait } from './lib/play.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEMO = path.resolve(HERE, '../..');
const ROOT = path.resolve(DEMO, '..');
const args = process.argv.slice(2);
const outArg = args.indexOf('--out');
const OUT = path.resolve(outArg >= 0 ? args[outArg + 1] : path.join(ROOT, '00-project/reviews/2026-10-27-claude-reset/screenshots/playthrough'));
const ids = args.filter((a, i) => !a.startsWith('--') && (outArg < 0 || i !== outArg + 1));
fs.mkdirSync(OUT, { recursive: true });

const curriculum = loadCurriculum(ROOT);
const problems = [];
let shots = 0;
const browser = await launchBrowser();

for (const id of ids) {
  const found = resolve(curriculum, id);
  if (!found) {
    problems.push(`no lesson or chapter ${id}`);
    continue;
  }
  for (const lesson of found.lessons) {
    const { page, url } = await newPreviewPage(browser, DEMO);
    page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
    page.on('pageerror', (e) => problems.push(`page: ${e.message}`));
    await page.goto(`${url}#/${lesson.id}`);
    await wait(page, 500);
    try {
      for (const [i, s] of lesson.screens.entries()) {
        if (shownWith(lesson, i)) continue; // on the same page as the first screen of its set
        await answerScreen(page, lesson, s);
        await page.screenshot({ path: path.join(OUT, `${lesson.id}-${String(i + 1).padStart(2, '0')}-${s.type}.png`) });
        shots++;
        if (!(await continueUnlocked(page))) throw new Error(`${s.id} (${s.type}): Continue never unlocked`);
        await cta(page).click();
        await wait(page, 300);
      }
      await page.screenshot({ path: path.join(OUT, `${lesson.id}-end.png`) });
      shots++;
      const end = await page.locator('main').innerText();
      console.log(`${lesson.id}: ${lesson.screens.length} screens played → ${end.split('\n').filter(Boolean).slice(0, 2).join(' / ')}`);
    } catch (e) {
      problems.push(`${lesson.id}: ${e.message.split('\n')[0]}`);
      await page.screenshot({ path: path.join(OUT, `${lesson.id}-failure.png`) });
    }
    await page.context().close();
  }
}
await browser.close();
console.log(`${shots} screenshots in ${OUT}`);
if (problems.length) {
  console.log(`${problems.length} problem(s):\n- ${[...new Set(problems)].join('\n- ')}`);
  process.exit(1);
}
