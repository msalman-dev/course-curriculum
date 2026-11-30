// One targeted playthrough of A1-C02-L13 (owner request, 1 Dec 2026), 390 px, support on:
// S04/S06 a wrong option then the right one; S07 write → submit → compare → edit → resubmit; finish.
import path from 'node:path';
import { loadCurriculum, resolve } from '../../../../demo/app/scripts/lib/curriculum.mjs';
import { answerScreen, continueUnlocked, cta, launchBrowser, wait } from '../../../../demo/app/scripts/lib/play.mjs';
import { finish, makeChecks } from '../../../../demo/app/scripts/lib/checks.mjs';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../../..');
const cur = loadCurriculum(ROOT);
const lessonOf = (id) => resolve(cur, id).lessons[0];
const L = lessonOf('A1-C02-L13');
const { results, check, openPage, answers, mainText } = makeChecks({ DEMO: path.join(ROOT, 'demo'), SHOTS: null, lessonOf });
const browser = await launchBrowser();
const { page, url } = await openPage(browser, { width: 390, height: 844, support: 'ar' });
await page.goto(`${url}#/A1-C02-L13`); await wait(page, 500);
const DRAFT = "Hi, I'm Sam. I'm from rome, Italy.\nI'm a student.  My friend Ana is a teacher";
const REVISED = "Hi, I'm Sam. I'm from Rome, Italy.\nI'm a student. My friend Ana is a teacher.";
for (const s of L.screens) {
  const sh = s.id.split('-').pop();
  if (s.type === 'choice') {
    const wrong = s.options.find((o) => !o.correct);
    await page.getByRole('button', { name: wrong.text, exact: true }).click(); await wait(page, 200);
    check(`${sh}: a wrong option shows its feedback; Continue stays locked`, (await mainText(page)).includes(wrong.feedback.replace(/\*\*/g, '')) && (await cta(page).isDisabled()));
    await answerScreen(page, L, s);
    check(`${sh}: the right option unlocks Continue`, await continueUnlocked(page));
  } else if (s.type === 'open_response') {
    const box = page.locator('main textarea');
    check('S07: writing only (no microphone), five lines, "Review my writing", example hidden', (await page.getByRole('button', { name: /speak|record/i }).count()) === 0 && (await box.getAttribute('rows')) === '5' && /review my writing/i.test(await page.locator('main form button[type="submit"]').innerText()) && !(await mainText(page)).includes(s.model.text));
    check('S07: English keyword hints as chips', (await page.locator('[data-keywords] li').count()) === s.support.text.split('\n').length);
    await box.fill(DRAFT); await page.locator('main form button[type="submit"]').click(); await wait(page, 300);
    const t1 = await mainText(page);
    check('S07: the draft is shown exactly as typed', (await page.locator('[data-submitted-text]').evaluate((el) => el.textContent)) === DRAFT);
    check('S07: "Not graded", no "Saved", no grade wording; checklist and closing text (with Arabic) shown', /not graded/i.test(t1) && !/saved|correct|score/i.test(t1) && s.checklist.every((c) => t1.includes(c)) && s.localizations.ar.checklist.every((c) => t1.includes(c)) && t1.includes(s.feedback_done));
    await page.getByRole('button', { name: /compare with an example/i }).click(); await wait(page, 200);
    check('S07: comparing shows the example and keeps the draft', (await mainText(page)).includes(s.model.text) && (await page.locator('[data-submitted-text]').evaluate((el) => el.textContent)) === DRAFT);
    await page.getByRole('button', { name: /edit my answer/i }).click(); await wait(page, 200);
    check('S07: editing restores the exact draft', (await box.inputValue()) === DRAFT);
    await box.fill(REVISED); await page.locator('main form button[type="submit"]').click(); await wait(page, 300);
    const ev = JSON.parse(await page.locator('[data-writing-evidence]').getAttribute('data-writing-evidence'));
    check('S07: first and revised drafts kept exactly', ev.first === DRAFT && ev.latest === REVISED && ev.revisions === 1, JSON.stringify(ev));
    check('S07: Continue unlocked', await continueUnlocked(page));
  } else {
    await answerScreen(page, L, s);
    await continueUnlocked(page);
  }
  if (s !== L.screens.at(-1)) { await cta(page).click(); await wait(page, 300); }
}
const log = await answers(page);
const s07 = L.screens.find((x) => x.type === 'open_response').id;
check('records: S07 once as "submitted"; S04 and S06 not first try (a wrong pick came first)', log[s07] === 'submitted' && L.screens.filter((x) => x.type === 'choice').every((x) => log[x.id] === false), JSON.stringify(log));
await cta(page).click(); await wait(page, 800);
const end = await mainText(page);
check('the lesson completes with its neutral completion text and no writing grade', end.includes(L.completion.ability) && !/not graded.*correct|writing.*score/i.test(end), end.slice(0, 300));
await browser.close();
process.exitCode = finish(results, null, 'L13 playthrough');
