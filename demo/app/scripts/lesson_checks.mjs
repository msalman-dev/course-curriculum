// Runtime checks for any lesson in the built preview (the reference lessons have their own fixed
// checks in pilot_checks.mjs). For each lesson:
//   1. support off, correct answers: no optional Arabic shown; every required cue, option and meaning
//      shown; set pages show every word; sequence frames show "n of N" without repeated titles;
//      one page per set; the completion screen; no page errors;
//   2. support on: the first localized screen shows its Arabic as a separate RTL block;
//   3. wrong first, support off: every wrong choice option shows its own feedback and keeps Continue
//      locked; matching with two pairs swapped shows the retry message; each typed or spoken answer
//      gets a near miss and a no-match from the answer tests first (their feedback must show), then
//      the right answer; in guided exchanges each learner turn gets a near miss first; role cards
//      stay in view with their facts at every learner turn. Screenshots of the wrong states go to
//      --shots <dir>.
//
//   node demo/build_preview.mjs && node demo/app/scripts/lesson_checks.mjs A1-C01-L02 A1-C01-L05 \
//     --tests levels/a1/02-pilots/ch01-meeting-someone-new/tests/answer_tests_A1-C01.json [--shots <dir>]
//
// Exits 1 if any check fails. These are technical checks of the preview, not learner evidence.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerFor, answerScreen, continueUnlocked, cta, launchBrowser, newPreviewPage, shownWith, typeAnswer, wait } from './lib/play.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const DEMO = path.join(ROOT, 'demo');
const args = process.argv.slice(2);
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const ids = args.filter((a, i) => !a.startsWith('--') && !['--tests', '--shots'].includes(args[i - 1]));
const tests = flag('--tests') ? JSON.parse(fs.readFileSync(path.resolve(flag('--tests')), 'utf8')) : {};
const SHOTS = flag('--shots') ? path.resolve(flag('--shots')) : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
if (!ids.length) {
  console.log('Usage: node demo/app/scripts/lesson_checks.mjs <lesson id>… [--tests <answer tests>] [--shots <dir>]');
  process.exit(2);
}

/** Finds a lesson file by id under levels/<level>/02-pilots/<chapter>/data. */
function findLesson(id) {
  for (const level of fs.readdirSync(path.join(ROOT, 'levels'))) {
    const pilots = path.join(ROOT, 'levels', level, '02-pilots');
    if (!fs.existsSync(pilots)) continue;
    for (const ch of fs.readdirSync(pilots)) {
      const dir = path.join(pilots, ch, 'data');
      if (!fs.existsSync(dir)) continue;
      for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json'))) {
        const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
        if (d.schema_version === 'lc-lesson/0.2' && d.id === id) return d;
      }
    }
  }
  throw new Error(`No lesson file for ${id}`);
}

let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? '✔' : '✖'} ${name}${detail ? ` (${detail})` : ''}`);
  if (!ok) failures++;
};
const plain = (s) => String(s ?? '').replace(/\*\*/g, '').trim();
const mainText = (page) => page.locator('main').innerText();
const shot = async (page, name) => SHOTS && page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: true });
const short = (id) => id.replace(/^.*-(L\d+)-(S\d+[A-Z]?)$/, '$1-$2');

async function open(browser, lesson, support) {
  const { page, url } = await newPreviewPage(browser, DEMO);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((s) => localStorage.setItem('languacinema-preview-v1', JSON.stringify({ notes: {}, finished: {}, support: s })), support);
  await page.goto(`${url}#/${lesson.id}`);
  await wait(page, 600);
  return { page, errors };
}

async function play(page, lesson, { before = null, custom = null } = {}) {
  for (let i = 0; i < lesson.screens.length; i++) {
    const s = lesson.screens[i];
    if (shownWith(lesson, i)) continue;
    if (before) await before(s, i);
    if (custom) await custom(s);
    else await answerScreen(page, lesson, s);
    if (!(await continueUnlocked(page))) throw new Error(`${s.id}: Continue never unlocked`);
    await cta(page).click();
    await wait(page, 300);
  }
}

/** 1. Support off, correct answers. */
async function supportOff(browser, lesson) {
  const { page, errors } = await open(browser, lesson, null);
  const leaks = [];
  const missing = [];
  let pages = 0;
  let setOk = true;
  let sequenceOk = true;
  await play(page, lesson, {
    before: async (s) => {
      pages++;
      const text = await mainText(page);
      for (const v of Object.values(s.localizations?.ar ?? {})) if (text.includes(v)) leaks.push(s.id);
      if (s.cue && !(await page.locator('[data-cue]').innerText()).includes(s.cue.text)) missing.push(`${s.id} cue`);
      if (s.type === 'choice') for (const o of s.options) if (!text.includes(plain(o.text))) missing.push(`${s.id} option ${o.text}`);
      if (s.type === 'matching') for (const x of [...s.left, ...s.right]) if (!text.includes(x.text)) missing.push(`${s.id} item ${x.text}`);
      if (s.role) for (const f of s.role.facts) if (!text.includes(f.value) && !(await page.locator('[data-role-card]').count())) missing.push(`${s.id} role ${f.value}`);
      if (s.type === 'language_card' && s.meaning && !text.includes(s.meaning)) missing.push(`${s.id} meaning`);
      if (s.group?.mode === 'set') {
        const members = lesson.screens.filter((x) => x.group?.id === s.group.id);
        for (const m of members) if (!text.includes(m.target.text.replace(/[.?]$/, '')) || !text.includes(m.meaning)) setOk = false;
      }
      if (s.group?.mode === 'sequence') {
        const members = lesson.screens.filter((x) => x.group?.id === s.group.id);
        const pos = members.findIndex((x) => x.id === s.id) + 1;
        const frame = text.includes(`${pos} of ${members.length}`) && text.includes(s.group.title);
        const noDuplicateTitle = !(await page.locator('main h1').allInnerTexts()).some((h) => h.includes(s.title) && h !== s.group.title);
        if (!frame || !noDuplicateTitle) sequenceOk = false;
      }
    },
  });
  const end = await mainText(page);
  const expectedPages = lesson.screens.filter((_, i) => !shownWith(lesson, i)).length;
  check(`${lesson.id} support off: no optional Arabic shown`, leaks.length === 0, leaks.join(', '));
  check(`${lesson.id} support off: every required cue, option, item and meaning shown`, missing.length === 0, missing.join(', '));
  if (lesson.screens.some((s) => s.group?.mode === 'set')) check(`${lesson.id} groups: set pages show every word and meaning`, setOk);
  if (lesson.screens.some((s) => s.group?.mode === 'sequence')) check(`${lesson.id} groups: sequence frame "n of N", no repeated title`, sequenceOk);
  check(`${lesson.id} navigation: ${pages} pages for ${lesson.screens.length} screens (sets on one page)`, pages === expectedPages);
  check(`${lesson.id} completion screen reached`, /Nice work/.test(end));
  check(`${lesson.id} no page errors (support off)`, errors.length === 0, errors.join(' | '));
  await page.context().close();
}

/** 2. Support on. */
async function supportOn(browser, lesson) {
  const { page } = await open(browser, lesson, 'ar');
  const first = lesson.screens[0];
  const value = Object.values(first.localizations?.ar ?? {})[0];
  if (!value) return page.context().close();
  const block = page.locator('main [lang="ar"][dir="rtl"]').first();
  check(`${lesson.id} support on: Arabic guidance in its own RTL block`, (await block.count()) > 0 && (await block.innerText()).includes(value));
  await shot(page, `${short(first.id)}-support-on`);
  await page.context().close();
}

const tryAgain = async (page) => {
  const b = page.getByRole('button', { name: /^try again$/i });
  if (await b.count()) {
    await b.last().click();
    await wait(page, 200);
  }
};
const feedbackShown = (text, list) => list.some((f) => text.includes(plain(f)));

/** Checks the role card is in view and shows its facts. */
async function roleCardOk(page, s) {
  const card = page.locator('[data-role-card]');
  if (!(await card.count())) return false;
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await wait(page, 150);
  const box = await card.boundingBox();
  const vh = page.viewportSize().height;
  const text = await card.innerText();
  return !!box && box.y >= 0 && box.y + box.height <= vh && s.role.facts.every((f) => text.includes(f.value));
}

/** 3. Wrong first. */
async function wrongFirst(browser, lesson) {
  const { page, errors } = await open(browser, lesson, null);
  const problems = [];
  let counted = { options: 0, near: 0, none: 0, turns: 0, roles: 0 };
  await play(page, lesson, {
    custom: async (s) => {
      const id = short(s.id);
      if (s.type === 'choice') {
        let k = 0;
        for (const o of s.options.filter((x) => !x.correct)) {
          await page.getByRole('button', { name: plain(o.text), exact: true }).click();
          await wait(page, 250);
          const text = await mainText(page);
          if (!text.includes(plain(o.feedback))) problems.push(`${id} option "${o.text}": its feedback isn't shown`);
          if (!(await cta(page).isDisabled())) problems.push(`${id} option "${o.text}": Continue unlocked after a wrong option`);
          if (k++ === 0) await shot(page, `${id}-wrong-option`);
          counted.options++;
          await tryAgain(page);
        }
        await answerScreen(page, lesson, s);
        if (!(await mainText(page)).includes(plain(s.options.find((x) => x.correct).feedback))) problems.push(`${id}: right-answer feedback isn't shown`);
      } else if (s.type === 'matching') {
        const btn = (t) => page.locator('main button').filter({ hasText: new RegExp(`^${t}\\s*\\d*$`) }).first();
        const text = (side, x) => s[side].find((y) => y.id === x).text;
        const [[l1, r1], [l2, r2], ...rest] = s.pairs;
        for (const [l, r] of [[l1, r2], [l2, r1], ...rest]) {
          await btn(text('left', l)).click();
          await btn(text('right', r)).click();
        }
        await page.getByRole('button', { name: /^check$/i }).click();
        await wait(page, 300);
        const status = await page.locator('main [role=status]').innerText();
        if (!status.includes(s.feedback_retry) || !(await cta(page).isDisabled())) problems.push(`${id}: wrong pairs didn't show the retry message with Continue locked`);
        await shot(page, `${id}-wrong-pairs`);
        for (const [l, r] of [[l1, r1], [l2, r2]]) {
          await btn(text('left', l)).click();
          await btn(text('right', r)).click();
        }
        await page.getByRole('button', { name: /^check$/i }).click();
        await wait(page, 300);
      } else if (['speaking', 'pronunciation', 'text_input'].includes(s.type) && !(s.type === 'pronunciation' && !s.record)) {
        const t = tests[s.id] ?? {};
        if (s.role && !(await roleCardOk(page, s))) problems.push(`${id}: role card not in view with its facts`);
        else if (s.role) counted.roles++;
        if (t.near?.length) {
          await typeAnswer(page, t.near[0]);
          const text = await mainText(page);
          if (!feedbackShown(text, s.near_misses.map((n) => n.feedback))) problems.push(`${id} near miss "${t.near[0]}": no near-miss feedback shown`);
          await shot(page, `${id}-near-miss`);
          counted.near++;
          await tryAgain(page);
        }
        if (t.none?.length) {
          await typeAnswer(page, t.none[0]);
          const text = await mainText(page);
          if (!text.includes(plain(s.feedback_no_match))) problems.push(`${id} no match "${t.none[0]}": feedback_no_match isn't shown`);
          await shot(page, `${id}-no-match`);
          counted.none++;
          await tryAgain(page);
        }
        await typeAnswer(page, answerFor(s));
      } else if (s.type === 'guided_exchange') {
        let idx = 0;
        for (const [ti, turn] of s.turns.entries()) {
          if (!turn.learner) continue;
          await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
          if (s.role) {
            if (!(await roleCardOk(page, s))) problems.push(`${id} turn ${ti}: role card not in view with its facts`);
            else counted.roles++;
          }
          const near = tests[`${s.id}#${ti}`]?.near?.[0];
          if (near) {
            await typeAnswer(page, near);
            const text = await mainText(page);
            if (!feedbackShown(text, turn.learner.near_misses.map((n) => n.feedback))) problems.push(`${id} turn ${ti} near miss "${near}": no near-miss feedback shown`);
            await shot(page, `${id}-turn${++idx}-near-miss`);
            counted.near++;
            await tryAgain(page);
            await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
          }
          await typeAnswer(page, answerFor(turn.learner));
          counted.turns++;
        }
      } else if (s.type === 'ai_conversation') {
        // Scripted scenario: no role card in the contract, so the assigned facts live in the scenario
        // goal, shown above the conversation. Check it is in view at every learner turn (not pinned).
        const sc = lesson.ai_scenarios.find((x) => x.id === s.scenario_id);
        let idx = 0;
        for (const [ti, turn] of sc.turns.entries()) {
          if (!turn.learner) continue;
          await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
          const goal = page.locator('main p').filter({ hasText: sc.goal }).first();
          const box = (await goal.count()) ? await goal.boundingBox() : null;
          const vh = page.viewportSize().height;
          const inView = !!box && box.y >= 0 && box.y + box.height <= vh;
          if (!inView) problems.push(`${id} scenario turn ${ti}: the goal with the assigned facts is not in view (${box ? `y=${Math.round(box.y)}` : 'missing'})`);
          else counted.roles++;
          await shot(page, `${id}-turn${idx + 1}-view`);
          const near = tests[`${sc.id}#${ti}`]?.near?.[0];
          if (near) {
            await typeAnswer(page, near);
            if (!feedbackShown(await mainText(page), turn.learner.near_misses.map((n) => n.feedback))) problems.push(`${id} scenario turn ${ti} near miss "${near}": no near-miss feedback shown`);
            await shot(page, `${id}-turn${idx + 1}-near-miss`);
            counted.near++;
            await tryAgain(page);
            await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
          }
          idx++;
          await typeAnswer(page, answerFor(turn.learner));
          counted.turns++;
        }
      } else {
        await answerScreen(page, lesson, s);
      }
      await wait(page, 200);
    },
  });
  const end = await mainText(page);
  check(`${lesson.id} wrong first: ${counted.options} wrong options, ${counted.near} near misses, ${counted.none} no-matches, ${counted.turns} learner turns, ${counted.roles} role-card checks`, problems.length === 0, problems.join('; '));
  check(`${lesson.id} wrong first: lesson still completes`, /Nice work/.test(end));
  check(`${lesson.id} no page errors (wrong first)`, errors.length === 0, errors.join(' | '));
  await page.context().close();
}

const browser = await launchBrowser();
try {
  for (const id of ids) {
    const lesson = findLesson(id);
    await supportOff(browser, lesson);
    await supportOn(browser, lesson);
    await wrongFirst(browser, lesson);
  }
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
