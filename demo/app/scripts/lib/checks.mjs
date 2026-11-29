// Shared helpers for the preview's runtime checks (lx_checks.mjs, c02_checks.mjs): a page with a
// recording speech stub, "play well up to screen X", and small DOM probes.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { answerScreen, continueUnlocked, cta, guardFonts, isPresentationStep, shownWith, visitSteps, wait } from './play.mjs';

export function makeChecks({ DEMO, SHOTS, lessonOf }) {
  const results = [];
  const check = (name, ok, detail = '') => {
    results.push({ name, ok: !!ok, detail });
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
  };
  /**
   * A page with a recording speech stub: every utterance (speaker voice key + text) is logged with
   * start, end and cancel events. `slow` makes each utterance last 1.5 s so stop-on-navigation shows.
   */
  async function openPage(browser, { width = 390, height = 844, support = 'ar', query = '' } = {}) {
    const context = await browser.newContext({ viewport: { width, height } });
    await guardFonts(context);
    const page = await context.newPage();
    await page.addInitScript((supportSetting) => {
      try {
        localStorage.setItem('languacinema-preview-v1', JSON.stringify({ notes: {}, finished: {}, support: supportSetting }));
      } catch {}
      window.__speech = { log: [], slow: false, current: null };
      const S = window.__speech;
      Object.defineProperty(window, 'speechSynthesis', {
        configurable: true,
        value: {
          getVoices: () => [],
          cancel() {
            if (S.current) {
              const u = S.current;
              S.current = null;
              clearTimeout(u.__timer);
              S.log.push({ event: 'cancel', text: u.text });
              u.onerror && u.onerror(new Event('error'));
            }
          },
          speak(u) {
            S.current = u;
            S.log.push({ event: 'start', text: u.text, pitch: u.pitch });
            u.__timer = setTimeout(() => {
              if (S.current === u) S.current = null;
              S.log.push({ event: 'end', text: u.text });
              u.onend && u.onend(new Event('end'));
            }, S.slow ? 1500 : 20);
          },
        },
      });
    }, support === 'off' ? null : support);
    page.on('pageerror', (e) => check('no page error', false, e.message));
    return { page, url: pathToFileURL(path.join(DEMO, 'index.html')).href + query };
  }

  /** Opens a lesson and plays (well) up to the screen whose id ends with `short`. */
  async function goTo(page, url, lessonId, short) {
    const lesson = lessonOf(lessonId);
    await page.goto('about:blank'); // a fresh lesson run every time
    await page.goto(`${url}#/${lessonId}`);
    await wait(page, 600);
    for (const [i, s] of lesson.screens.entries()) {
      if (shownWith(lesson, i)) continue;
      if (s.id.endsWith(`-${short}`)) return s;
      if (isPresentationStep(s)) await visitSteps(page, s);
      else await answerScreen(page, lesson, s);
      if (!(await continueUnlocked(page))) throw new Error(`stuck at ${s.id}`);
      await page.evaluate(() => (window.__speech.log.length = 0)); // only what the next screen does is logged
      await cta(page).click();
      await wait(page, 300);
    }
    throw new Error(`${short} not found in ${lessonId}`);
  }

  const speech = (page) => page.evaluate(() => window.__speech.log.slice());
  const clearSpeech = (page) => page.evaluate(() => (window.__speech.log.length = 0));
  const answers = async (page) => JSON.parse((await page.locator('[data-answer-log]').getAttribute('data-answer-log')) ?? '{}');
  /** Full-page screenshot with the sticky header and footer put back in the flow (as in the review packs). */
  async function shot(page, name) {
    if (!SHOTS) return;
    const tag = await page.addStyleTag({ content: 'header,footer{position:static!important}' });
    await page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: true });
    await tag.evaluate((el) => el.remove());
  }
  const noHorizontalScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  const mainText = (page) => page.locator('main').innerText();

  return { results, check, openPage, goTo, speech, clearSpeech, answers, shot, noHorizontalScroll, mainText };
}

export function finish(results, SHOTS, label) {
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} ${label} passed`);
  if (SHOTS) fs.writeFileSync(path.join(SHOTS, `${label.replace(/\W+/g, '_')}.json`), JSON.stringify(results, null, 1) + '\n');
  return failed.length ? 1 : 0;
}
