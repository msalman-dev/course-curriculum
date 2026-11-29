// Plays lesson screens in the built preview the way a learner who answers well would: picks the
// correct option, builds the correct order, types a model answer, writes the model in open
// responses. Shared by playthrough.mjs and review_pack.mjs.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const plain = (s) => String(s).replace(/\*\*/g, '');
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The first bold model answer in a feedback message ("Try: **I'm Maya.**" → "I'm Maya."). */
const modelInFeedback = (feedback) => [...String(feedback ?? '').matchAll(/\*\*([^*]*[^*.…][.!?])\*\*/g)].map((m) => m[1])[0];

const SLOTS = { name: 'Maya', place: 'Cairo', language: 'English', age: '25', phone: '0100 123 4567', email: 'maya@example.com' };

/** A concrete answer from an answer pattern: first alternative, optional parts left out, slots filled. */
function fromPattern(pattern) {
  let s = String(pattern);
  for (let i = 0; i < 10 && /\[[^[\]]*\]/.test(s); i++) s = s.replace(/\[[^[\]]*\]/g, '');
  for (let i = 0; i < 10 && /\([^()]*\)/.test(s); i++) s = s.replace(/\(([^()|]*)(\|[^()]*)?\)/g, '$1');
  return s.replace(/\{(\w+)\}/g, (_, slot) => SLOTS[slot] ?? 'Maya').replace(/\s+/g, ' ').trim();
}

/** What to type for an answer spec (screen or learner turn). */
export const answerFor = (spec) => modelInFeedback(spec.feedback_no_match) ?? (spec.accepted?.[0] ? fromPattern(spec.accepted[0]) : 'Yes.');

export const launchBrowser = () => chromium.launch().catch(() => chromium.launch({ executablePath: '/usr/bin/google-chrome' }));

/**
 * Google Fonts with a short time limit: without a network (or with a slow DNS) the font request
 * could hold the page's load event for 30 s; then the page uses its fallback fonts instead.
 */
export async function guardFonts(context) {
  await context.route(/fonts\.(googleapis|gstatic)\.com/, async (route) => {
    try {
      const response = await route.fetch({ timeout: 3000 });
      await route.fulfill({ response });
    } catch {
      await route.abort();
    }
  });
}

/**
 * A fresh phone-sized page on the built preview, in its own context (so long runs don't pile up
 * memory). Speech is stubbed so audio flows finish. Close it with `page.context().close()`.
 */
export async function newPreviewPage(browser, demoDir, { width = 390, height = 844, colorScheme = 'light', scale = 1 } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, colorScheme, deviceScaleFactor: scale, acceptDownloads: true });
  await guardFonts(context);
  const page = await context.newPage();
  await page.addInitScript(() => {
    Object.defineProperty(window, 'speechSynthesis', {
      value: { getVoices: () => [], cancel() {}, speak(u) { setTimeout(() => u.onend && u.onend(new Event('end')), 20); } },
      configurable: true,
    });
  });
  return { page, url: pathToFileURL(path.join(demoDir, 'index.html')).href };
}

export const cta = (page) => page.locator('footer button').last();
export const wait = (page, ms = 200) => page.waitForTimeout(ms);

/** Types an answer (switching to typing if the screen offers speech first) and submits it. */
export async function typeAnswer(page, text) {
  const typeInstead = page.getByRole('button', { name: /type instead/i });
  if (await typeInstead.count()) await typeInstead.last().click();
  const field = page.locator('main form input, main textarea').last();
  await field.fill(text);
  const submit = page.locator('main form button[type="submit"]').last();
  if (await submit.count()) await submit.click();
  else await page.getByRole('button', { name: /^(done|check|send)$/i }).last().click();
  await wait(page, 400);
}

/** True when the screen asks the learner to do something before Continue. */
export const isInteractive = (s) =>
  ['choice', 'reply_choice', 'reorder', 'text_input', 'speaking', 'pronunciation', 'open_response', 'guided_exchange', 'ai_conversation', 'matching'].includes(s.type) ||
  !!s.check ||
  (s.type === 'dialogue' && !!s.listen_first) ||
  isPresentationStep(s);

/** LX audit: presentation screens with steps (every scene / model must be visited); never answers. */
export const isPresentationStep = (s) => (s.type === 'scene_sequence' && s.scenes.length > 1) || (s.type === 'pattern_explorer' && s.models.length > 1);

/**
 * Visits every step of a scene_sequence (footer "Next scene") or pattern_explorer (each model card).
 * `onStep(id)` runs on each step before moving on (e.g. a screenshot per scene).
 */
export async function visitSteps(page, s, onStep = async () => {}) {
  if (s.type === 'scene_sequence') {
    for (const [i, scene] of s.scenes.entries()) {
      await page.locator(`[data-scene="${scene.id}"]`).waitFor({ timeout: 5000 });
      await onStep(scene.id);
      if (i < s.scenes.length - 1) {
        await cta(page).click();
        await wait(page, 250);
      }
    }
  } else if (s.type === 'pattern_explorer') {
    for (const model of s.models) {
      await page.locator(`[data-model="${model.id}"]`).click();
      await page.locator(`[data-model-panel="${model.id}"]`).waitFor({ timeout: 5000 });
      await wait(page, 250); // let the card's border transition finish before any screenshot
      await onStep(model.id);
    }
  }
}

/** Does the screen's task as a good learner would. */
export async function answerScreen(page, lesson, s) {
  if (s.type === 'choice' || s.check) {
    const options = s.check ? s.check.options : s.options;
    await page.getByRole('button', { name: plain(options.find((o) => o.correct).text), exact: true }).click();
  } else if (s.type === 'reply_choice') {
    await page.getByRole('button', { name: s.options.find((o) => o.correct).text, exact: true }).click();
  } else if (s.type === 'reorder') {
    // The word bank is the last content group; click the chip whose text is exactly the item.
    for (const item of s.correct_orders[0]) {
      const bank = page.locator('main div[data-content], main div[dir="ltr"]').last();
      await bank.locator('button').filter({ hasText: new RegExp(`^${escapeRe(item)}$`) }).first().click();
    }
    await page.getByRole('button', { name: 'Check' }).click();
  } else if (s.type === 'matching') {
    const item = (list, id) => {
      const text = list.find((x) => x.id === id).text;
      return page.locator('main button').filter({ hasText: new RegExp(`^${escapeRe(text)}\\s*\\d*$`) }).first();
    };
    for (const [l, r] of s.pairs) {
      await item(s.left, l).click();
      await item(s.right, r).click();
    }
    await page.getByRole('button', { name: /^check$/i }).click();
  } else if (['text_input', 'speaking', 'pronunciation'].includes(s.type)) {
    if (s.type === 'pronunciation' && !s.record) return;
    await typeAnswer(page, answerFor(s));
  } else if (s.type === 'open_response') {
    await typeAnswer(page, s.model.text);
  } else if (s.type === 'guided_exchange' || s.type === 'ai_conversation') {
    const turns = s.type === 'guided_exchange' ? s.turns : lesson.ai_scenarios.find((x) => x.id === s.scenario_id).turns;
    for (const t of turns.filter((x) => x.learner)) {
      await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
      await typeAnswer(page, answerFor(t.learner));
    }
  } else if (isPresentationStep(s)) {
    await visitSteps(page, s);
  } else if (s.type === 'dialogue' && s.listen_first) {
    await page.getByRole('button', { name: /play conversation/i }).click();
    await wait(page, 800);
  }
  await wait(page, 300);
}

/** Waits for Continue to unlock (up to ~5 s); returns false if it never does. */
export async function continueUnlocked(page) {
  for (let i = 0; i < 20 && (await cta(page).isDisabled()); i++) await wait(page, 250);
  return !(await cta(page).isDisabled());
}

/**
 * Proposed groups: the first screen of a "set" group if screen `i` is a later member of one (the
 * player shows the whole set on one page, so there is nothing more to do or capture for it).
 */
export function shownWith(lesson, i) {
  const s = lesson.screens[i];
  if (s?.group?.mode !== 'set') return null;
  let start = i;
  while (start > 0 && lesson.screens[start - 1]?.group?.id === s.group.id) start--;
  return start === i ? null : lesson.screens[start];
}
