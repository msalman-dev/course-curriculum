#!/usr/bin/env node
// Plays every screen of one or more real lessons in the built preview, the way a learner who
// answers well would: picks the correct option, builds the correct order, types the model answer
// of each answer screen and conversation turn, and writes the model in open responses. Fails if a
// screen's Continue never unlocks or the browser logs an error. Saves one screenshot per screen.
// It proves the lessons can be completed in the player, not that they teach well.
//
//   node demo/app/scripts/playthrough.mjs B1-C04-L01 [B1-C04-L02 …] [--out <dir>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEMO = path.resolve(HERE, '../..');
const ROOT = path.resolve(DEMO, '..');
const args = process.argv.slice(2);
const outArg = args.indexOf('--out');
const OUT = path.resolve(outArg >= 0 ? args[outArg + 1] : path.join(ROOT, '00-project/reviews/2026-10-27-claude-reset/screenshots/playthrough'));
const ids = args.filter((a, i) => !a.startsWith('--') && (outArg < 0 || i !== outArg + 1));
fs.mkdirSync(OUT, { recursive: true });
const PAGE = pathToFileURL(path.join(DEMO, 'index.html')).href;

// Lesson JSON straight from the curriculum, to know the right answers.
const lessons = new Map();
for (const dir of fs.readdirSync(path.join(ROOT, 'levels/b1/02-pilots'))) {
  const data = path.join(ROOT, 'levels/b1/02-pilots', dir, 'data');
  if (!fs.existsSync(data)) continue;
  for (const f of fs.readdirSync(data)) {
    const d = JSON.parse(fs.readFileSync(path.join(data, f), 'utf8'));
    if (d.schema_version === 'lc-lesson/0.2') lessons.set(d.id, d);
  }
}
const model = (feedback) => [...String(feedback).matchAll(/\*\*([^*]*[^*.…][.!?])\*\*/g)].map((m) => m[1])[0];
const plain = (s) => s.replace(/\*\*/g, '');

const browser = await chromium.launch().catch(() => chromium.launch({ executablePath: '/usr/bin/google-chrome' }));
const problems = [];
let shots = 0;

const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.addInitScript(() => {
  Object.defineProperty(window, 'speechSynthesis', {
    value: { getVoices: () => [], cancel() {}, speak(u) { setTimeout(() => u.onend && u.onend(new Event('end')), 20); } },
    configurable: true,
  });
});
page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
page.on('pageerror', (e) => problems.push(`page: ${e.message}`));
const cta = () => page.locator('footer button').last();
const wait = (ms = 200) => page.waitForTimeout(ms);

async function type(text) {
  const typeInstead = page.getByRole('button', { name: /type instead/i });
  if (await typeInstead.count()) await typeInstead.last().click();
  const field = page.locator('main form input, main textarea').last();
  await field.fill(text);
  const submit = page.locator('main form button[type="submit"]').last();
  if (await submit.count()) await submit.click();
  else await page.getByRole('button', { name: /^(done|check|send)$/i }).last().click();
  await wait(400);
}

async function playScreen(lesson, s, n) {
  if (s.type === 'choice' || s.check) {
    const options = s.check ? s.check.options : s.options;
    await page.getByRole('button', { name: plain(options.find((o) => o.correct).text), exact: true }).click();
  } else if (s.type === 'reply_choice') {
    await page.getByRole('button', { name: s.options.find((o) => o.correct).text, exact: true }).click();
  } else if (s.type === 'reorder') {
    // The word bank is the last left-to-right group; click the chip whose text is exactly the item.
    for (const item of s.correct_orders[0]) {
      const bank = page.locator('main div[data-content], main div[dir="ltr"]').last();
      await bank.locator('button').filter({ hasText: new RegExp(`^${item.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) }).first().click();
    }
    await page.getByRole('button', { name: 'Check' }).click();
  } else if (['text_input', 'speaking', 'pronunciation'].includes(s.type)) {
    await type(model(s.feedback_no_match));
  } else if (s.type === 'open_response') {
    await type(s.model.text);
  } else if (s.type === 'guided_exchange' || s.type === 'ai_conversation') {
    const turns = s.type === 'guided_exchange' ? s.turns : lesson.ai_scenarios.find((x) => x.id === s.scenario_id).turns;
    for (const t of turns.filter((t) => t.learner)) {
      await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
      await type(model(t.learner.feedback_no_match));
    }
  } else if (s.type === 'dialogue' && s.listen_first) {
    await page.getByRole('button', { name: /play conversation/i }).click();
    await wait(800);
  }
  await wait(300);
  await page.screenshot({ path: path.join(OUT, `${lesson.id}-${String(n).padStart(2, '0')}-${s.type}.png`) });
  shots++;
  for (let i = 0; i < 20 && (await cta().isDisabled()); i++) await wait(250);
  if (await cta().isDisabled()) throw new Error(`${s.id} (${s.type}): Continue never unlocked`);
  await cta().click();
  await wait(300);
}

for (const id of ids) {
  const lesson = lessons.get(id);
  if (!lesson) {
    problems.push(`no lesson ${id}`);
    continue;
  }
  await page.goto(`${PAGE}#/${id}`);
  await wait(500);
  try {
    for (const [i, s] of lesson.screens.entries()) await playScreen(lesson, s, i + 1);
    await page.screenshot({ path: path.join(OUT, `${id}-end.png`) });
    shots++;
    const end = await page.locator('main').innerText();
    console.log(`${id}: ${lesson.screens.length} screens played → ${end.split('\n').filter(Boolean).slice(0, 2).join(' / ')}`);
  } catch (e) {
    problems.push(`${id}: ${e.message.split('\n')[0]}`);
    await page.screenshot({ path: path.join(OUT, `${id}-failure.png`) });
  }
}
await browser.close();
console.log(`${shots} screenshots in ${OUT}`);
if (problems.length) {
  console.log(`${problems.length} problem(s):\n- ${[...new Set(problems)].join('\n- ')}`);
  process.exit(1);
}
