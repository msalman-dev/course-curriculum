// Runtime checks for the proposed behaviour used by the A1 pilots (A1-C01-L01, A1-C02-L01), in the
// built preview: support text off/on, set and sequence groups, recall cues, the role card at every
// learner turn, matching (wrong pairs, undo, no duplicate pairs, completion) and the lesson end.
//
//   node demo/build_preview.mjs && node demo/app/scripts/pilot_checks.mjs
//
// Exits 1 if any check fails.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerFor, answerScreen, continueUnlocked, cta, launchBrowser, newPreviewPage, shownWith, typeAnswer, wait } from './lib/play.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const DEMO = path.join(ROOT, 'demo');
const load = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const C01 = load('levels/a1/02-pilots/ch01-meeting-someone-new/data/a1_ch1_lesson_01.json');
const C02 = load('levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_01.json');

let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? '✔' : '✖'} ${name}${detail ? ` (${detail})` : ''}`);
  if (!ok) failures++;
};

async function open(browser, lesson, support) {
  const { page, url } = await newPreviewPage(browser, DEMO);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((s) => localStorage.setItem('languacinema-preview-v1', JSON.stringify({ notes: {}, finished: {}, support: s })), support);
  await page.goto(`${url}#/${lesson.id}`);
  await wait(page, 600);
  return { page, errors };
}

/** Plays the lesson from screen index `from`; `custom[screenId]` replaces the normal answering; stops before `until`. */
async function play(page, lesson, { from = 0, until = null, before = null, custom = {} } = {}) {
  for (let i = from; i < lesson.screens.length; i++) {
    const s = lesson.screens[i];
    if (shownWith(lesson, i)) continue;
    if (s.id === until) return i;
    if (before) await before(s, i);
    await (custom[s.id] ? custom[s.id](s) : answerScreen(page, lesson, s));
    if (!(await continueUnlocked(page))) throw new Error(`${s.id}: Continue never unlocked`);
    await cta(page).click();
    await wait(page, 300);
  }
  return lesson.screens.length;
}

const mainText = (page) => page.locator('main').innerText();
const inViewport = async (page, locator) => {
  const box = await locator.boundingBox();
  const vh = page.viewportSize().height;
  return !!box && box.y >= 0 && box.y + box.height <= vh;
};

/** Support off: no optional text, every required cue and option still there; groups and frames behave. */
async function supportOff(browser, lesson) {
  const { page, errors } = await open(browser, lesson, null);
  const leaks = [];
  const missing = [];
  let pages = 0;
  let sequenceOk = true;
  let setOk = true;
  await play(page, lesson, {
    before: async (s) => {
      pages++;
      const text = await mainText(page);
      for (const v of Object.values(s.localizations?.ar ?? {})) if (text.includes(v)) leaks.push(s.id);
      if (s.cue && !(await page.locator('[data-cue]').innerText()).includes(s.cue.text)) missing.push(`${s.id} cue`);
      if (s.type === 'choice') for (const o of s.options) if (!text.includes(o.text.replace(/\*\*/g, ''))) missing.push(`${s.id} option ${o.text}`);
      if (s.type === 'language_card' && s.meaning && !text.includes(s.meaning)) missing.push(`${s.id} meaning`);
      if (s.group?.mode === 'set') {
        const members = lesson.screens.filter((x) => x.group?.id === s.group.id);
        for (const m of members) if (!text.includes(m.target.text.replace(/[.?]$/, '')) || !text.includes(m.meaning)) setOk = false;
      }
      if (s.group?.mode === 'sequence') {
        const members = lesson.screens.filter((x) => x.group?.id === s.group.id);
        const pos = members.findIndex((x) => x.id === s.id) + 1;
        const frame = text.includes(`${pos} of ${members.length}`) && text.includes(s.group.title);
        const noDuplicateTitle = !(await page.locator('main h1').allInnerTexts()).some((h) => h.includes(s.title));
        if (!frame || !noDuplicateTitle) sequenceOk = false;
      }
    },
  });
  const end = await mainText(page);
  const expectedPages = lesson.screens.filter((_, i) => !shownWith(lesson, i)).length;
  check(`${lesson.id} support off: no optional Arabic shown`, leaks.length === 0, leaks.join(', '));
  check(`${lesson.id} support off: every required cue, option and meaning shown`, missing.length === 0, missing.join(', '));
  check(`${lesson.id} groups: set pages show every word and meaning`, setOk);
  check(`${lesson.id} groups: sequence frame "n of N", no repeated title`, sequenceOk);
  check(`${lesson.id} navigation: ${pages} pages for ${lesson.screens.length} screens (sets on one page)`, pages === expectedPages);
  check(`${lesson.id} completion screen reached`, /Nice work/.test(end));
  check(`${lesson.id} no page errors (support off)`, errors.length === 0, errors.join(' | '));
  await page.context().close();
}

/** Support on: optional Arabic shows as its own block. */
async function supportOn(browser, lesson) {
  const { page } = await open(browser, lesson, 'ar');
  const first = lesson.screens[0];
  const block = page.locator('main [lang="ar"][dir="rtl"]').first();
  check(`${lesson.id} support on: Arabic subtitle in its own RTL block`, (await block.count()) > 0 && (await block.innerText()).includes(first.localizations.ar.subtitle));
  await page.context().close();
}

/** The role card is on screen at every learner turn, shows facts only, and stays after the panel collapses. */
async function roleCard(browser, lesson, screenId, fact) {
  const { page } = await open(browser, lesson, null);
  const turnsSeen = [];
  await play(page, lesson, {
    until: null,
    custom: {
      [screenId]: async (s) => {
        const card = page.locator('[data-role-card]');
        const learnerTurns = s.type === 'guided_exchange' ? s.turns.filter((t) => t.learner) : [null];
        for (const t of learnerTurns) {
          if (t) await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
          await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); // the card must stay in view
          await wait(page, 150);
          const text = (await card.count()) ? await card.innerText() : '';
          turnsSeen.push((await inViewport(page, card)) && text.includes(fact));
          await typeAnswer(page, answerFor(t ? t.learner : s));
        }
        const text = await card.innerText();
        const answers = (s.turns ?? [{ learner: s }]).flatMap((t) => t.learner?.accepted ?? []);
        check(`${screenId} role card shows facts, not the answer`, !answers.some((a) => text.toLowerCase().includes(a.replace(/[[\]()|]/g, '').toLowerCase())), text.replace(/\n/g, ' '));
      },
    },
  });
  check(`${screenId} role card visible at every learner turn (${turnsSeen.length})`, turnsSeen.length > 0 && turnsSeen.every(Boolean));
  await page.context().close();
}

/** Matching: wrong pairs come apart, right ones lock; undo; a paired item can't be paired twice; Continue only when done. */
async function matching(browser, lesson, screenId) {
  const { page, errors } = await open(browser, lesson, 'ar');
  await play(page, lesson, { until: screenId });
  const s = lesson.screens.find((x) => x.id === screenId);
  const text = (side, id) => s[side].find((x) => x.id === id).text;
  const btn = (t) => page.locator('main button').filter({ hasText: new RegExp(`^${t}\\s*\\d*$`) }).first();
  const pressed = async (t) => (await btn(t).getAttribute('aria-pressed')) === 'true';
  const [[l1, r1], [l2, r2], [l3, r3]] = s.pairs;
  const checkBtn = page.getByRole('button', { name: /^check$/i });

  check(`${screenId} Check disabled until every row is paired`, await checkBtn.isDisabled());
  // Undo.
  await btn(text('left', l1)).click();
  await btn(text('right', r1)).click();
  await btn(text('left', l1)).click();
  check(`${screenId} tapping a paired item undoes the pair`, !(await pressed(text('left', l1))) && !(await pressed(text('right', r1))));
  // No duplicate: pair l1-r1, then try l2 with r1: r1 is taken, so the tap undoes l1-r1 instead of pairing twice.
  await btn(text('left', l1)).click();
  await btn(text('right', r1)).click();
  await btn(text('left', l2)).click();
  await btn(text('right', r1)).click();
  const badges = () => page.locator('main button span.rounded-full').allInnerTexts();
  const afterDuplicateTry = !(await pressed(text('left', l1))) && !(await pressed(text('right', r1))) && !(await pressed(text('left', l2)));
  // Positive control: a real pair shows one number on each side.
  await btn(text('left', l3)).click();
  await btn(text('right', r3)).click();
  const one = await badges();
  check(`${screenId} an item can't be in two pairs (taking a paired item undoes its pair)`, afterDuplicateTry && one.length === 2 && one[0] === one[1], `badges after one pair: ${one.join(',')}`);
  await btn(text('left', l3)).click(); // undo again for the next step
  // Wrong mapping: l1-r2, l2-r1 wrong; l3-r3 right.
  await btn(text('left', l1)).click();
  await btn(text('right', r2)).click();
  await btn(text('left', l2)).click();
  await btn(text('right', r1)).click();
  await btn(text('left', l3)).click();
  await btn(text('right', r3)).click();
  await checkBtn.click();
  await wait(page, 300);
  const status = await page.locator('main [role=status]').innerText();
  check(`${screenId} wrong pairs: retry message, Continue stays locked`, status.includes(s.feedback_retry) && (await cta(page).isDisabled()));
  check(`${screenId} right pair locks, wrong pairs come apart`, (await btn(text('left', l3)).isDisabled()) && !(await pressed(text('left', l1))) && !(await pressed(text('left', l2))));
  await btn(text('left', l1)).click();
  await btn(text('right', r1)).click();
  await btn(text('left', l2)).click();
  await btn(text('right', r2)).click();
  await checkBtn.click();
  await wait(page, 300);
  check(`${screenId} all right: success message, Continue unlocks`, (await page.locator('main [role=status]').innerText()).includes(s.feedback_success.slice(0, 20)) && !(await cta(page).isDisabled()));
  check(`${screenId} first try was wrong, so the answer streak resets`, (await page.locator('header span.text-streak').count()) === 0);
  check(`${screenId} no page errors`, errors.length === 0, errors.join(' | '));
  await page.context().close();
}

const browser = await launchBrowser();
try {
  for (const lesson of [C01, C02]) {
    await supportOff(browser, lesson);
    await supportOn(browser, lesson);
  }
  await roleCard(browser, C01, 'A1-C01-L01-S10', 'Leo');
  await roleCard(browser, C02, 'A1-C02-L01-S10', 'Japan');
  await matching(browser, C02, 'A1-C02-L01-S29A');
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
