// Runtime checks for the LX Design Audit v1 capabilities (Batch A: A1-C01-L05, L03, L06), in the
// built preview (node demo/build_preview.mjs first). Checks the specified behaviour, not just that
// screens render:
//   scene_sequence  one scene at a time; footer "Next scene"/Back; segments never skip ahead; Continue
//                   only after every scene; no autoplay; audio stops on scene change; each line plays
//                   its own text with its own speaker; required cues with support text off; picture
//                   fallback; 320 px; accessible names; never recorded as an answer
//   pattern_explorer Continue after trying every model; each model's sentence, marks, legend, meaning
//                   and audio; switching stops audio; contrast rows; support off; never an answer
//   cue.image, set thumbnails, three-speaker dialogue, role-play setup role card, language_card facts,
//   notice meanings, the retargeted L05-S15 listening item
// Usage: node demo/app/scripts/lx_checks.mjs [--shots <dir>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCurriculum, resolve } from './lib/curriculum.mjs';
import { answerFor, answerScreen, continueUnlocked, cta, launchBrowser, typeAnswer, wait } from './lib/play.mjs';
import { makeChecks } from './lib/checks.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const DEMO = path.join(ROOT, 'demo');
const args = process.argv.slice(2);
const SHOTS = args.includes('--shots') ? path.resolve(args[args.indexOf('--shots') + 1]) : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const cur = loadCurriculum(ROOT);
const lessonOf = (id) => resolve(cur, id).lessons[0];
const screenOf = (lesson, short) => lessonOf(lesson).screens.find((s) => s.id.endsWith(`-${short}`));

const { results, check, openPage, goTo, speech, clearSpeech, answers, shot, noHorizontalScroll, mainText } = makeChecks({ DEMO, SHOTS, lessonOf });

const browser = await launchBrowser();

// ── scene_sequence: A1-C01-L05-S02 (three scenes) ───────────────────────────────────────────────
{
  const L = 'A1-C01-L05';
  const s = lessonOf(L).screens.find((x) => x.id.endsWith('-S02'));
  const { page, url } = await openPage(browser);
  await goTo(page, url, L, 'S02');
  await wait(page, 1000);
  check('L05-S02 stable parent id on stage', (await page.locator(`[data-scene-sequence="${s.id}"]`).count()) === 1);
  check('L05-S02 no audio plays by itself on arrival', (await speech(page)).length === 0);
  check('L05-S02 three segments, later ones disabled at first', (await page.locator('[data-scene-segment]').count()) === 3 && (await page.locator('[data-scene-segment="afternoon"]').isDisabled()) && (await page.locator('[data-scene-segment="evening"]').isDisabled()));
  check('L05-S02 segment accessible name', (await page.locator('[data-scene-segment="morning"]').getAttribute('aria-label')) === 'Scene 1 of 3: Morning');
  check('L05-S02 footer says Next scene, no Back on scene 1', (await cta(page).innerText()).trim() === 'Next scene' && (await page.getByRole('button', { name: 'Back', exact: true }).count()) === 0);
  for (const [i, sc] of s.scenes.entries()) {
    const scene = page.locator(`[data-scene="${sc.id}"]`);
    await scene.waitFor();
    const text = await scene.innerText();
    check(`L05-S02 scene ${sc.id}: label and required cue shown`, text.includes(sc.label) && text.includes(sc.cue.text));
    check(`L05-S02 scene ${sc.id}: picture is the mapped asset`, (await scene.locator(`img[data-image-id="${sc.image.id}"]`).count()) === 1);
    // Each line's button plays exactly that line (text), one at a time.
    for (const [li, line] of sc.lines.entries()) {
      await clearSpeech(page);
      await scene.locator('[data-scene-line]').nth(li).getByRole('button').click();
      await wait(page, 150);
      const log = await speech(page);
      check(`L05-S02 scene ${sc.id} line ${li + 1} plays its own text`, log.some((e) => e.event === 'start' && e.text === line.audio.text) && log.filter((e) => e.event === 'start').length === 1);
    }
    await shot(page, `L05-S02-${sc.id}-390`);
    if (i < s.scenes.length - 1) {
      check(`L05-S02 scene ${sc.id}: footer still Next scene (screen not left)`, (await cta(page).innerText()).trim() === 'Next scene' && !(await cta(page).isDisabled()));
      await cta(page).click();
      await wait(page, 250);
    }
  }
  check('L05-S02 last scene: footer is the screen CTA and enabled', (await cta(page).innerText()).trim() === s.cta && !(await cta(page).isDisabled()));
  // Back, segments, and stop-on-navigation.
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await wait(page, 200);
  check('L05-S02 Back returns to the previous scene', (await page.locator('[data-scene="afternoon"]').count()) === 1);
  await page.locator('[data-scene-segment="morning"]').click();
  await wait(page, 200);
  check('L05-S02 a visited segment jumps back', (await page.locator('[data-scene="morning"]').count()) === 1);
  await page.evaluate(() => (window.__speech.slow = true));
  await clearSpeech(page);
  await page.getByRole('button', { name: 'Play the scene' }).click();
  await wait(page, 200);
  await cta(page).click(); // Next scene while the first line is still playing
  await wait(page, 1800);
  const log = await speech(page);
  const starts = log.filter((e) => e.event === 'start').map((e) => e.text);
  check('L05-S02 changing scene stops the audio (no overlap, scene not continued)', log.some((e) => e.event === 'cancel' && e.text === 'Good morning, Leo.') && !starts.includes('Good morning, Maya.'), JSON.stringify(starts));
  await page.evaluate(() => (window.__speech.slow = false));
  // Leave the screen: it is never recorded as an answer.
  await page.locator('[data-scene-segment="evening"]').click();
  await wait(page, 200);
  await cta(page).click();
  await wait(page, 400);
  const log2 = await answers(page);
  check('L05-S02 visiting scenes records no answer', !(s.id in log2));
  check('L05-S02 Continue leads to the next screen (S03 set)', (await mainText(page)).includes('Times of day'));
  await page.context().close();
}

// ── scene_sequence at 320 px, support off, pictures off ─────────────────────────────────────────
for (const [L, short] of [['A1-C01-L05', 'S02'], ['A1-C01-L06', 'S02']]) {
  const s = lessonOf(L).screens.find((x) => x.id.endsWith(`-${short}`));
  const { page, url } = await openPage(browser, { width: 320, height: 568, support: 'off', query: '?images=off' });
  await goTo(page, url, L, short);
  const tag = `${L.slice(-3)}-${short}`;
  for (const [i, sc] of s.scenes.entries()) {
    const scene = page.locator(`[data-scene="${sc.id}"]`);
    await scene.waitFor();
    const text = await scene.innerText();
    check(`${tag} 320px/support off/pictures off, scene ${sc.id}: label${sc.cue ? ' and required cue' : ''} shown`, text.includes(sc.label) && (!sc.cue || text.includes(sc.cue.text)));
    check(`${tag} scene ${sc.id}: optional Arabic label hidden with support off`, !sc.localizations?.ar?.label || !text.includes(sc.localizations.ar.label));
    if (sc.badge) check(`${tag} scene ${sc.id}: name card shows "${sc.badge.text}" as text`, (await scene.locator('[data-name-badge]').getAttribute('aria-label'))?.endsWith(`: ${sc.badge.text}`));
    for (const f of sc.facts ?? []) check(`${tag} scene ${sc.id}: fact ${f.label}: ${f.value} shown (support off)`, text.includes(f.value) && text.toLowerCase().includes(f.label.toLowerCase()));
    // Owner decision 29 Nov 2026: a missing decorative picture collapses (no frame, no learner-facing "missing" text).
    check(`${tag} scene ${sc.id}: missing picture collapses (no frame, no fallback text)`, (await scene.locator('img, [data-image-fallback]').count()) === 0 && !/picture/i.test(text));
    check(`${tag} scene ${sc.id}: no horizontal scroll at 320 px`, await noHorizontalScroll(page));
    // The footer must not cover the last line: scroll to the end, the last line sits above the footer.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await wait(page, 100);
    const lastLine = await scene.locator('[data-scene-line]').last().boundingBox();
    const footer = await page.locator('footer').boundingBox();
    check(`${tag} scene ${sc.id}: last line reachable above the footer at 320 px`, lastLine && footer && lastLine.y + lastLine.height <= footer.y + 1);
    await shot(page, `${tag}-${sc.id}-320-off-noimages`);
    if (i < s.scenes.length - 1) {
      await cta(page).click();
      await wait(page, 250);
    }
  }
  const box = await cta(page).boundingBox();
  check(`${tag} 320px: Continue fully on screen`, box && box.x >= 0 && box.x + box.width <= 321);
  check(`${tag} last scene: Continue enabled`, !(await cta(page).isDisabled()));
  await page.context().close();
}

// ── pattern_explorer: L03-S13 and L06-S08 ────────────────────────────────────────────────────────
for (const [L, short] of [['A1-C01-L03', 'S13'], ['A1-C01-L06', 'S08']]) {
  for (const support of ['ar', 'off']) {
    const s = lessonOf(L).screens.find((x) => x.id.endsWith(`-${short}`));
    const tag = `${L.slice(-3)}-${short} (support ${support})`;
    const { page, url } = await openPage(browser, { width: support === 'off' ? 320 : 390, height: 700, support });
    await goTo(page, url, L, short);
    await wait(page, 600);
    check(`${tag}: Continue waits until every model is tried`, await cta(page).isDisabled());
    check(`${tag}: no audio by itself`, (await speech(page)).length === 0);
    check(`${tag}: cards are a radio group`, (await page.getByRole('radiogroup').count()) === 1 && (await page.getByRole('radio').count()) === s.models.length);
    for (const [mi, m] of s.models.entries()) {
      await page.locator(`[data-model="${m.id}"]`).click();
      await wait(page, 250);
      const panel = page.locator(`[data-model-panel="${m.id}"]`);
      check(`${tag} model ${m.id}: shows its authored sentence`, (await panel.locator('[data-model-text]').innerText()).trim() === m.text);
      check(`${tag} model ${m.id}: card checked`, (await page.locator(`[data-model="${m.id}"]`).getAttribute('aria-checked')) === 'true');
      const marks = await panel.locator('mark[data-mark]').allInnerTexts();
      const wanted = m.facts.filter((f) => f.mark).map((f) => f.mark);
      check(`${tag} model ${m.id}: marks are the facts' parts`, JSON.stringify(marks.sort()) === JSON.stringify([...wanted].sort()), marks.join('|'));
      const legend = await panel.locator('[data-mark-label]').allInnerTexts();
      check(`${tag} model ${m.id}: each mark is labelled in words`, m.facts.filter((f) => f.mark).every((f) => legend.some((x) => x.includes(f.label) && x.includes(f.mark))));
      if (m.meaning) check(`${tag} model ${m.id}: required meaning shown`, (await panel.locator('[data-meaning]').innerText()).trim() === m.meaning);
      await clearSpeech(page);
      await panel.getByRole('button', { name: new RegExp(`^Play: .*${m.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`) }).first().click();
      await wait(page, 150);
      const log = await speech(page);
      check(`${tag} model ${m.id}: audio plays this model`, log.some((e) => e.event === 'start' && e.text === m.audio.text));
      const hint = await page.locator('[data-explore-hint]').count();
      if (mi < s.models.length - 1) check(`${tag} after ${mi + 1} of ${s.models.length}: Continue still waits, hint shown`, (await cta(page).isDisabled()) && hint === 1);
      await shot(page, `${L.slice(-3)}-${short}-${m.id}-${support}`);
    }
    check(`${tag}: Continue unlocked after every model`, await continueUnlocked(page));
    const text = await mainText(page);
    // Contrast rows follow the selected model (owner review 29 Nov): each model's own rows, its own audio.
    for (const m of s.models) {
      await page.locator(`[data-model="${m.id}"]`).click();
      await wait(page, 250);
      const rows = page.locator(`[data-contrast-for="${m.id}"] > div`);
      const shown = (await page.locator('[data-contrast]').innerText()).replace(/\s+/g, ' ');
      const others = s.models.filter((o) => o.id !== m.id).flatMap((o) => (o.contrast ?? []).map((c) => c.text)).filter((x) => !(m.contrast ?? []).some((c) => c.text === x));
      check(`${tag} model ${m.id}: its own contrast rows only`, (await rows.count()) === (m.contrast ?? []).length && (m.contrast ?? []).every((c) => shown.includes(c.text)) && others.every((x) => !shown.includes(x)), shown);
      for (const [ci, c] of (m.contrast ?? []).entries()) {
        await clearSpeech(page);
        await rows.nth(ci).getByRole('button').click();
        await wait(page, 120);
        const said = (await speech(page)).filter((e) => e.event === 'start').map((e) => e.text);
        check(`${tag} model ${m.id} row "${c.label}": plays "${c.audio.text}" (${c.audio.speaker})`, said.length === 1 && said[0] === c.audio.text);
        for (const field of ['label', 'meaning']) {
          const ar = c.localizations?.ar?.[field];
          if (ar) check(`${tag} model ${m.id}: contrast Arabic ${field} ${support === 'off' ? 'hidden' : 'shown'}`, support === 'off' ? !shown.includes(ar) : shown.includes(ar));
        }
      }
    }
    for (const f of s.models[0].facts) {
      const ar = f.localizations?.ar?.label;
      if (ar) check(`${tag}: fact label support text ${support === 'off' ? 'hidden' : 'shown'}`, support === 'off' ? !text.includes(ar) : text.includes(ar));
    }
    // Switching models stops the audio that is playing.
    await page.evaluate(() => (window.__speech.slow = true));
    await clearSpeech(page);
    const m0 = s.models[0];
    const m1 = s.models[1];
    await page.locator(`[data-model="${m1.id}"]`).click();
    await wait(page, 200);
    await page.locator(`[data-model-panel="${m1.id}"]`).getByRole('button', { name: /^Play: /, exact: false }).first().click();
    await wait(page, 150);
    await page.locator(`[data-model="${m0.id}"]`).click();
    await wait(page, 300);
    const log = await speech(page);
    check(`${tag}: switching model stops its audio`, log.some((e) => e.event === 'cancel' && e.text === m1.audio.text));
    await page.evaluate(() => (window.__speech.slow = false));
    check(`${tag}: no horizontal scroll`, await noHorizontalScroll(page));
    await cta(page).click();
    await wait(page, 400);
    check(`${tag}: choosing models records no answer`, !(s.id in (await answers(page))));
    await page.context().close();
  }
}

// ── cue.image (L05-S07..S09), set thumbnails (L05-S03 set), S14 meanings, S15 listening ────────
{
  const L = 'A1-C01-L05';
  for (const query of ['', '?images=off']) {
    const { page, url } = await openPage(browser, { width: 320, height: 640, support: 'off', query });
    const pics = query === '';
    await goTo(page, url, L, 'S03');
    const thumbs = await page.locator('main img').count();
    check(`L05 Times of day set: ${pics ? 'three small same-scene thumbnails' : 'no thumbnails and no empty frames (pictures off)'}`, pics ? thumbs === 3 : thumbs === 0);
    if (pics) {
      const box = await page.locator('main img').first().boundingBox();
      check('L05 set thumbnail is 56–80 px', box && box.width >= 56 && box.width <= 80, `${box?.width}px`);
    }
    check('L05 set at 320 px: no horizontal scroll', await noHorizontalScroll(page));
    for (const short of ['S09']) {
      const s = await goTo(page, url, L, short);
      const text = await mainText(page);
      check(`L05-${short}${pics ? '' : ' (pictures off)'}: required Arabic cue shown with support off`, text.includes(s.cue.text));
      check(`L05-${short}: no English greeting or time word visible before the attempt`, !/\b(good|morning|afternoon|evening)\b/i.test(text.replace(/Say the greeting\.?/gi, '')), text.replace(/\s+/g, ' ').slice(0, 120));
      const img = page.locator('main img');
      check(`L05-${short}: ${pics ? 'cue picture is decorative (empty alt, hidden from screen readers)' : 'no cue picture, text cue only'}`, pics ? (await img.count()) === 1 && (await img.getAttribute('alt')) === '' && (await img.getAttribute('aria-hidden')) === 'true' : (await img.count()) === 0);
      await shot(page, `L05-S09-320-off${pics ? '' : '-noimages'}`);
    }
    await page.context().close();
  }
  // All three recall screens in order, answers unchanged (typed fallback), first try recorded as answers.
  const { page, url } = await openPage(browser, { support: 'off' });
  const lesson = lessonOf(L);
  for (const short of ['S09', 'S07', 'S08']) {
    const s = await goTo(page, url, L, short);
    check(`L05-${short}: cue picture is the ${s.cue.image.id.split('-').pop()} scene`, (await page.locator(`main img[data-image-id="${s.cue.image.id}"]`).count()) === 1);
    await answerScreen(page, lesson, s);
    check(`L05-${short}: the accepted answer still resolves the screen`, await continueUnlocked(page));
  }
  // S14 (owner review 29 Nov): a compact two-speaker model, too marked, too = أيضًا as required content.
  const s14 = await goTo(page, url, L, 'S14');
  const sc14 = s14.scenes[0];
  const t14 = (await mainText(page)).replace(/\s+/g, ' ');
  check('L05-S14: two speakers named on their lines (Mia, Leo)', JSON.stringify(await page.locator('[data-scene-line] p.text-xs').allInnerTexts()) === JSON.stringify(['Mia', 'Leo']));
  check('L05-S14: "too" is marked in Leo\'s line', (await page.locator('[data-scene-line]').nth(1).locator('strong').innerText()).trim() === 'too');
  check('L05-S14: too = أيضًا shown with support off; the explanation is one line', /too/i.test(t14) && t14.includes('أيضًا') && t14.includes(sc14.label) && !t14.includes(sc14.localizations.ar.label));
  check('L05-S14: one scene, Continue at once (no scene steps)', (await page.locator('[data-scene-segment]').count()) === 0 && !(await cta(page).isDisabled()));
  await clearSpeech(page);
  for (const i of [0, 1]) {
    await page.locator('[data-scene-line]').nth(i).getByRole('button').click();
    await wait(page, 120);
  }
  const log = (await speech(page)).filter((x) => x.event === 'start').map((x) => x.text);
  check('L05-S14: each line plays its own text', JSON.stringify(log) === JSON.stringify(sc14.lines.map((e) => e.audio.text)));
  await cta(page).click();
  await wait(page, 400);
  const s15 = lesson.screens.find((x) => x.id.endsWith('-S15'));
  const before = await mainText(page);
  check('L05-S15: fresh audio, not the S14 model line', s15.stimulus.audio.text === "I'm fine, thank you. And you?" && s15.stimulus.audio.text !== sc14.lines[0].text);
  await clearSpeech(page);
  await page.getByRole('button', { name: /^Play: the audio/i }).first().click();
  await wait(page, 120);
  check('L05-S15: the audio button plays the fresh line', (await speech(page)).some((e) => e.event === 'start' && e.text === s15.stimulus.audio.text));
  check('L05-S15: Mia’s line is not shown as text before answering', !before.includes(s15.stimulus.audio.text));
  await page.getByRole('button', { name: "What's your name?", exact: true }).click();
  await wait(page, 300);
  check('L05-S15: a wrong option explains and models the reply', (await mainText(page)).includes("Mia asked how Leo is. He can say: I'm fine, too."));
  await page.getByRole('button', { name: "I'm fine, too.", exact: true }).click();
  await wait(page, 300);
  const after = await mainText(page);
  check('L05-S15: correct option accepted; transcript shown after answering', after.includes('Yes. Leo can say he is fine too.') && after.includes(s15.stimulus.audio.text));
  await page.context().close();
}

// ── L03: three-speaker dialogue, role-play setup with role card; L06-S04 facts; L06-S10 lines ────
{
  const { page, url } = await openPage(browser, { support: 'ar' });
  await goTo(page, url, 'A1-C01-L03', 'S02');
  const lines = page.locator('[data-dialogue-column] li');
  const names = await lines.evaluateAll((els) => els.map((el) => el.querySelector('p')?.textContent));
  check('L03-S02: one column, a speaker name on every line', (await lines.count()) === 4 && JSON.stringify(names) === JSON.stringify(['Alex', 'Maya', 'Alex', 'Leo']));
  check('L03-S02: noticing instruction (not a question) with optional Arabic', (await mainText(page)).includes('Watch how Maya introduces Leo.') && (await mainText(page)).includes('لاحظ كيف تعرّف مايا أليكس على ليو.'));
  check('L03-S02: three-person picture', (await page.locator('main img[data-image-id="a1-c01-l03-s02-introduction"]').count()) === 1);
  await goTo(page, url, 'A1-C01-L03', 'S11');
  const setup = await mainText(page);
  check('L03-S11: short setup with role card Friend: Mia', setup.includes('Meet Alex. Introduce Mia.') && (await page.locator('[data-role-card]').innerText()).includes('Mia') && setup.includes('قابل أليكس وعرّفه بميا.'));
  check('L03-S11: the old prose rows are gone (You are / Your goal)', !/you are\b/i.test(setup.split('\n').filter((l) => /^you are$/i.test(l.trim())).join('')) && !setup.includes('Say you’re happy to meet Alex'));
  check('L03-S11: useful language is optional help, closed at first (no answer phrase shown)', !setup.includes('This is my friend') && (await page.locator('[data-setup-help]').getAttribute('aria-expanded')) === 'false');
  await page.locator('[data-setup-help]').click();
  await wait(page, 200);
  check('L03-S11: "What can I say?" opens the useful language', (await mainText(page)).includes('This is my friend'));
  await page.context().close();

  const off = await openPage(browser, { support: 'off', width: 320, height: 640 });
  await goTo(off.page, off.url, 'A1-C01-L03', 'S11');
  check('L03-S11 support off: English setup and role card stay, Arabic goes', (await mainText(off.page)).includes('Meet Alex. Introduce Mia.') && !(await mainText(off.page)).includes('قابل أليكس'));
  await off.page.context().close();

  const two = await openPage(browser);
  await goTo(two.page, two.url, 'A1-C01-L02', 'S03');
  check('Regression: a two-speaker dialogue keeps the app’s view', (await two.page.locator('[data-dialogue-column]').count()) === 0);
  await two.page.context().close();

  const l06 = await openPage(browser, { support: 'off', width: 320, height: 640 });
  const s04 = await goTo(l06.page, l06.url, 'A1-C01-L06', 'S04');
  const facts = await l06.page.locator('[data-fact]').allInnerTexts();
  check('L06-S04: two labelled facts (support off)', facts.length === 2 && /right name/i.test(facts[0]) && facts[0].includes('Mia') && /wrong name/i.test(facts[1]) && facts[1].includes('Nora'));
  const marks = await l06.page.locator('main mark[data-mark]').allInnerTexts();
  check('L06-S04: right name and "not Nora" marked in both sentences', JSON.stringify(marks) === JSON.stringify(['Mia', 'not Nora', 'Mia', 'not Nora']), marks.join('|'));
  check('L06-S04: marks differ in shape, not only colour', await l06.page.evaluate(() => { const m = [...document.querySelectorAll('main mark[data-mark]')].map((x) => getComputedStyle(x).textDecorationStyle); return m[0] !== m[1]; }));
  check('L06-S04: the rule note is gone', !(await mainText(l06.page)).includes('First the right name'));
  check('L06-S04: no horizontal scroll at 320 px', await noHorizontalScroll(l06.page));
  await shot(l06.page, 'L06-S04-320-off');
  const s10 = await goTo(l06.page, l06.url, 'A1-C01-L06', 'S10');
  const lines10 = (await l06.page.locator('main p.whitespace-pre-line').innerText()).split('\n').map((x) => x.trim()).filter(Boolean);
  check('L06-S10: the two facts and the task on separate lines (support off)', JSON.stringify(lines10) === JSON.stringify(s10.prompt.split('\n')), JSON.stringify(lines10));
  await l06.page.context().close();
}

// ── Batch B: speaker reveal (L02-S10/S11, L07-S13), L07-S05 scenes, L07-S04 meanings, L02 set labels ──
for (const [L, short] of [['A1-C01-L02', 'S10'], ['A1-C01-L02', 'S11'], ['A1-C01-L07', 'S13']]) {
  const s = screenOf(L, short);
  const r = s.speaker_reveal[0];
  const name = r.speaker.charAt(0).toUpperCase() + r.speaker.slice(1);
  const tag = `${L.slice(-3)}-${short}`;
  const { page, url } = await openPage(browser, { width: 320, height: 640, support: 'ar' });
  await goTo(page, url, L, short);
  await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
  const exposedText = () => page.evaluate(() => document.querySelector('main').innerText + ' ' + [...document.querySelectorAll('main [aria-label]')].map((e) => e.getAttribute('aria-label')).join(' '));
  const before = await exposedText();
  check(`${tag}: before the introduction the partner is "${r.before}" and "${name}" appears nowhere (text, accessible names, situation, goal)`, before.includes(r.before) && !new RegExp(`\\b${name}\\b`).test(before), before.replace(/\s+/g, ' ').slice(0, 160));
  const lesson = lessonOf(L);
  // A wrong first answer: the hint must not give the name either.
  await typeAnswer(page, 'Hello.');
  check(`${tag}: the hint before the introduction gives no name`, !new RegExp(`\\b${name}\\b`).test(await exposedText()));
  const learnerTurns = s.turns.filter((t) => t.learner);
  for (const t of learnerTurns) {
    await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
    await typeAnswer(page, answerFor(t.learner));
  }
  await continueUnlocked(page);
  const after = await exposedText();
  check(`${tag}: after the introduction line the name ${name} is shown`, new RegExp(`\\b${name}\\b`).test(after) && (await page.locator('[data-speaker-label]').last().innerText()).trim() === name);
  check(`${tag}: no horizontal scroll at 320 px`, await noHorizontalScroll(page));
  await shot(page, `${tag}-after-reveal`);
  await page.context().close();
}
// Final correction (owner, 29 Nov 2026): after a skipped line, L02-S10's end message stays true.
{
  const { page, url } = await openPage(browser, { width: 390, height: 844, support: 'off' });
  const s10 = await goTo(page, url, 'A1-C01-L02', 'S10');
  await page.getByText(/your turn/i).last().waitFor({ timeout: 8000 });
  await typeAnswer(page, 'Banana.');
  await typeAnswer(page, 'Banana.');
  await page.getByRole('button', { name: /skip/i }).last().click();
  await wait(page, 800);
  const end = await mainText(page);
  check('L02-S10 skipped line: neutral end message, no claim that the learner asked', end.includes(s10.feedback_success) && s10.feedback_success === 'You met the new visitor.' && !/you asked/i.test(end));
  check('L02-S10 skipped line: the name is still revealed after the introduction line', /\bLeo\b/.test(end));
  await page.context().close();
}
{
  const { page, url } = await openPage(browser, { width: 320, height: 640, support: 'off' });
  const s05 = await goTo(page, url, 'A1-C01-L07', 'S05');
  for (const [i, sc] of s05.scenes.entries()) {
    const t = (await page.locator(`[data-scene="${sc.id}"]`).innerText()).replace(/\s+/g, ' ');
    check(`L07-S05 scene ${sc.id}: label, required meaning (${sc.facts[0].value}) and both lines shown, support off`, t.includes(sc.label) && t.includes(sc.facts[0].value) && sc.lines.every((l) => t.includes(l.text)));
    if (i === 0) {
      check('L07-S05: Continue waits for the second scene', (await cta(page).innerText()).trim() === 'Next scene');
      await cta(page).click();
      await wait(page, 250);
    }
  }
  const s04 = await goTo(page, url, 'A1-C01-L07', 'S04');
  const m = await page.locator('[data-phrase-meaning]').allInnerTexts();
  check('L07-S04: two phrases; See you. with its meaning (support off)', s04.phrases.length === 2 && m.length === 1 && m[0] === s04.phrases[1].meaning);
  const s02 = await goTo(page, url, 'A1-C01-L02', 'S08');
  const labels = await page.locator('[data-card-label]').allInnerTexts();
  check('L02 Meet someone set: each card has its own label (Say it first / Reply)', JSON.stringify(labels.map((x) => x.trim().toLowerCase())) === JSON.stringify(['say it first', 'reply']), labels.join('|'));
  check('L02 Meet someone set: the You too example and its audio are kept', (await mainText(page)).includes('You too.') && (await page.getByRole('button', { name: /^Play: You too\.$/ }).count()) === 1);
  await page.context().close();
  const off = await openPage(browser, { width: 320, height: 640, support: 'off', query: '?images=off' });
  await goTo(off.page, off.url, 'A1-C01-L07', 'S02');
  check('L07-S02 pictures off: the dialogue has no picture frame', (await off.page.locator('main img, main [role="img"]').count()) === 0);
  await off.page.goto('about:blank');
  await off.page.goto(`${off.url}#/A1-C01-L02`);
  await wait(off.page, 600);
  check('L02-S01 (unmapped hero picture): no empty placeholder frame', (await off.page.locator('main [role="img"]').count()) === 0);
  await off.page.context().close();
}

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} LX checks passed`);
if (SHOTS) fs.writeFileSync(path.join(SHOTS, 'lx_checks.json'), JSON.stringify(results, null, 1) + '\n');
process.exit(failed.length ? 1 : 0);
