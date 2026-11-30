// Targeted runtime checks for A1-C02-L12 (ChatGPT-authored, 30 Nov 2026), per its runtime handoff:
// transcript visibility (S03/S09 after answering; S04–S07 never before S08), the full dialogue on S08,
// reading stimuli on screen while answering (S10–S13), Arabic support off (support text hidden,
// required meanings shown), the reporting screens' natural variants and fact feedback (S14, S15),
// 320 px, and the whole lesson playing to the end.
// Usage: node demo/app/scripts/c02_l12_checks.mjs [--shots <dir>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCurriculum, resolve } from './lib/curriculum.mjs';
import { answerScreen, continueUnlocked, cta, launchBrowser, typeAnswer, wait } from './lib/play.mjs';
import { finish, makeChecks } from './lib/checks.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const DEMO = path.join(ROOT, 'demo');
const args = process.argv.slice(2);
const SHOTS = args.includes('--shots') ? path.resolve(args[args.indexOf('--shots') + 1]) : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const cur = loadCurriculum(ROOT);
const lessonOf = (id) => resolve(cur, id).lessons[0];
const L = 'A1-C02-L12';
const lesson = lessonOf(L);
const { results, check, openPage, shot, noHorizontalScroll, mainText } = makeChecks({ DEMO, SHOTS, lessonOf });
const flat = (x) => x.replace(/\s+/g, ' ');
const short = (s) => s.id.split('-').pop();
const browser = await launchBrowser();
const listening = lesson.screens.filter((s) => s.type === 'choice' && s.stimulus?.audio);
const reading = lesson.screens.filter((s) => s.type === 'choice' && s.stimulus?.text);
const dialogue = lesson.screens.find((s) => s.type === 'dialogue');

for (const support of ['off', 'ar']) {
  const { page, url } = await openPage(browser, { width: 320, height: 640, support });
  await page.goto(`${url}#/${L}`);
  await wait(page, 600);
  for (const s of lesson.screens) {
    const sh = `${short(s)} (support ${support})`;
    const text = flat(await mainText(page));
    check(`${sh}: no horizontal scroll at 320 px`, await noHorizontalScroll(page));
    // Arabic support text: hidden with support off, shown with support on.
    for (const [field, ar] of Object.entries(s.localizations?.ar ?? {})) {
      check(`${sh}: Arabic ${field} ${support === 'off' ? 'hidden' : 'shown'}`, support === 'off' ? !text.includes(ar) : text.includes(ar));
    }
    // Required meanings stay with support off.
    for (const f of s.facts ?? []) if (f.meaning) check(`${sh}: required meaning ${f.meaning} shown`, text.includes(f.meaning));
    for (const e of s.examples ?? []) if (e.label) check(`${sh}: example label ${e.label} shown`, text.includes(e.label));
    if (listening.includes(s)) {
      const audioText = s.stimulus.audio.text;
      check(`${sh}: the recording's words are hidden before the answer`, !text.includes(audioText));
      // A wrong option first: its feedback, the transcript still hidden.
      const wrong = s.options.find((o) => !o.correct);
      await page.getByRole('button', { name: wrong.text, exact: true }).click();
      await wait(page, 250);
      const after = flat(await mainText(page));
      check(`${sh}: a wrong option shows its feedback, Continue stays locked`, after.includes(wrong.feedback) && (await cta(page).isDisabled()));
      check(`${sh}: after a wrong option the words are still hidden`, !after.includes(audioText));
      if (support === 'off' && short(s) === 'S05') await shot(page, 'L12-S05-wrong-320');
      await answerScreen(page, lesson, s);
      const done = flat(await mainText(page));
      check(`${sh}: after the right answer the words are ${s.transcript_after ? 'shown' : 'still hidden (shown later on S08)'}`, s.transcript_after ? done.includes(audioText) : !done.includes(audioText));
    } else if (reading.includes(s)) {
      const lines = s.stimulus.text.split('\n');
      check(`${sh}: the reading text is on screen while answering`, lines.every((l) => text.includes(l)));
      const wrong = s.options.find((o) => !o.correct);
      await page.getByRole('button', { name: wrong.text, exact: true }).click();
      await wait(page, 250);
      const after = flat(await mainText(page));
      check(`${sh}: a wrong option shows its feedback; the text stays`, after.includes(wrong.feedback) && lines.every((l) => after.includes(l)));
      await answerScreen(page, lesson, s);
    } else if (s === dialogue) {
      check(`${sh}: S08 shows the whole conversation (every line) after the linked items`, s.lines.every((l) => text.includes(l.text)));
      if (support === 'off') await shot(page, 'L12-S08-dialogue-320');
      await answerScreen(page, lesson, s);
    } else if (s.type === 'speaking') {
      check(`${sh}: the note (cue) is on screen`, s.cue.text.split('\n').every((l) => text.includes(l)));
      const nm = s.near_misses[0];
      const nmText = nm.pattern.replace(/\(([^|)]*)(\|[^)]*)?\)/g, '$1').replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').trim();
      await typeAnswer(page, nmText);
      const fb = flat(await mainText(page));
      const model = nm.feedback.match(/\*\*(.+?)\*\*/)?.[1];
      check(`${sh}: "${nmText}" gets its fact feedback with the model shown`, fb.includes(nm.feedback.replace(/\*\*/g, '')) || (model && fb.includes(model)), fb.slice(0, 200));
      if (support === 'off' && short(s) === 'S14') await shot(page, 'L12-S14-near-miss-320');
      await page.getByRole('button', { name: /^try again$/i }).last().click().catch(() => {});
      if (model) {
        await typeAnswer(page, model);
        check(`${sh}: the bold model "${model}" is accepted`, await continueUnlocked(page));
      } else await answerScreen(page, lesson, s);
    } else {
      await answerScreen(page, lesson, s);
    }
    if (!(await continueUnlocked(page))) {
      check(`${sh}: Continue unlocks`, false);
      break;
    }
    await cta(page).click();
    await wait(page, 300);
  }
  check(`${L} (support ${support}): plays to the completion screen`, /nice work/i.test(await mainText(page)));
  await page.context().close();
}

// S15: natural variants accepted in the browser (the matcher cases are in the answer tests).
{
  const { page, url } = await openPage(browser, { width: 390, height: 844, support: 'off' });
  for (const answer of ['Dan and Hana are teachers and they are in Room A.', 'They are in Room A. They are teachers.', 'they’re teachers and in room a']) {
    await page.goto('about:blank');
    await page.goto(`${url}#/${L}`);
    await wait(page, 600);
    for (const s of lesson.screens) {
      if (short(s) === 'S15') break;
      await answerScreen(page, lesson, s);
      await continueUnlocked(page);
      await cta(page).click();
      await wait(page, 250);
    }
    await typeAnswer(page, answer);
    check(`S15: "${answer}" accepted`, await continueUnlocked(page));
  }
  await page.context().close();
}

await browser.close();
process.exitCode = finish(results, SHOTS, 'L12 checks');
