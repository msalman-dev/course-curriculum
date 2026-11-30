#!/usr/bin/env node
// Builds a review pack for one lesson or a whole chapter, ready to send to a reviewer (for example
// ChatGPT). For each lesson it plays the lesson in the built preview like a learner who answers
// well and saves, in review-packs/<id>/:
//   <lesson>/<lesson>-review.pdf   every screen: phone screenshot before and after answering + its full content
//   <lesson>/<lesson>.md           the readable lesson script (same as the reviewer drawer download)
//   <lesson>/<lesson>.json         the lesson file itself
//   <lesson>/screens/*.png         the screenshots on their own
//   REVIEW_REQUEST.md              the review prompt (00-project/authoring/prompts/review_lesson.md), filled in
//   SCREEN_TYPES.md, LESSON_FORMAT.md  the technical contract the prompt cites
//   CONTENT_AUTHORING_GUIDELINES_V2.md, LESSON_QA_CHECKLIST.md  the educational standard and checklist
// and zips the folder to review-packs/<id>.zip.
//
//   node demo/app/scripts/review_pack.mjs B1-C04-L01            one lesson
//   node demo/app/scripts/review_pack.mjs B1-C04                a whole chapter
//   options: --dark (dark theme), --out <dir> (default: review-packs at the curriculum root)
//
// --text-only (owner preference, 30 Nov 2026): no browser, no screenshots, no PDF: the lesson JSON and its
// readable script (Markdown) only, with the attachments. Fast; use it unless screenshots are asked for.
//
// Two modes (testing and review policy, owner 30 Nov 2026: 00-project/authoring/TESTING_POLICY.md):
//   Full pack (default): every screen. For new lessons, major redesigns and final chapter acceptance.
//   Delta pack: --delta S05,S12,S14 --baseline <baseline pack> [--attach <change list, fixtures, …>]
//     for focused corrections to a reviewed lesson. Screenshots and PDF pages only for the listed screens
//     (add "end" for the completion screen); the lesson JSON and Markdown are still complete. The pack goes
//     to review-packs/<id>-delta(.zip) and names its baseline. When a shared-renderer change affects other
//     screens' presentation, list those screens too.
//
// Build the preview first (node demo/build_preview.mjs) so the screenshots show current content.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadCurriculum, resolve } from './lib/curriculum.mjs';
import { answerScreen, continueUnlocked, cta, isInteractive, isPresentationStep, launchBrowser, newPreviewPage, shownWith, visitSteps, wait } from './lib/play.mjs';
import { renderLesson, renderScreen } from '../src/shell/lessonScript.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEMO = path.resolve(HERE, '../..');
const ROOT = path.resolve(DEMO, '..');
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => (args.indexOf(name) >= 0 ? args[args.indexOf(name) + 1] : null);
const id = args.find((a, i) => !a.startsWith('--') && !['--out', '--attach', '--delta', '--baseline'].includes(args[i - 1]));
const DELTA = option('--delta') ? new Set(option('--delta').split(',').map((x) => x.trim()).filter(Boolean)) : null;
const BASELINE = option('--baseline');
if (DELTA && !BASELINE) {
  console.log('A delta pack needs --baseline <the baseline pack it updates>.');
  process.exit(1);
}
// --attach <file or folder> (repeatable): extra review material copied into the pack, e.g. validation
// results, the implementation report, the lesson brief and QA record, wrong-answer screenshots.
const attachments = args.filter((a, i) => args[i - 1] === '--attach').map((a) => path.resolve(a));
if (!id) {
  console.log('Usage: node demo/app/scripts/review_pack.mjs <lesson or chapter id> [--dark] [--out <dir>] [--attach <file or folder>]…');
  process.exit(1);
}

const curriculum = loadCurriculum(ROOT);
const found = resolve(curriculum, id);
if (!found) {
  console.log(`No lesson or chapter "${id}" in levels/*/02-pilots/*/data.`);
  process.exit(1);
}
const OUT = path.join(path.resolve(option('--out') ?? path.join(ROOT, 'review-packs')), DELTA ? `${id}-delta` : id);
const inDelta = (s) => !DELTA || DELTA.has(s.id.split('-').pop());
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const characters = found.chapter?.characters ?? [];
const names = Object.fromEntries(characters.filter((c) => c.name).map((c) => [c.id, c.name]));
const pad = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Just enough Markdown for the PDF: paragraphs, bullets, **bold**, `code`, _italic_. */
const mdToHtml = (text) =>
  text
    .split(/\n{2,}/)
    .map((block) => {
      const inline = (s) => esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/(^|\s)_([^_]+)_(?=\s|$|[.,;:])/g, '$1<i>$2</i>').replace(/ {2}\n/g, '<br>');
      if (/^### /.test(block)) return '';
      const lines = block.split('\n');
      if (lines.every((l) => /^\s*- /.test(l) || /^\s{2,}/.test(l))) {
        return `<ul>${lines.map((l) => `<li class="${/^\s{2,}/.test(l) ? 'sub' : ''}">${inline(l.replace(/^\s*- /, ''))}</li>`).join('')}</ul>`;
      }
      return `<p>${inline(block).replace(/\n/g, '<br>')}</p>`;
    })
    .join('');

const dataUri = (file) => `data:image/png;base64,${fs.readFileSync(file).toString('base64')}`;

async function pdfFor(browser, lesson, shots, file) {
  const screens = lesson.screens
    .map((s, i) => {
      if (!inDelta(s)) return '';
      const own = shots.filter((x) => x.index === i);
      const images = own.map((x) => `<figure><img src="${dataUri(x.file)}"><figcaption>${esc(x.caption)}</figcaption></figure>`).join('');
      const first = shownWith(lesson, i);
      const none = first
        ? `<p class="missing">Shown on the same page as ${esc(first.id)} (group “${esc(s.group.title ?? s.group.id)}”); see that screen's screenshot.</p>`
        : '<p class="missing">No screenshot (the lesson could not be played this far automatically).</p>';
      return `<section class="screen"><h2>Screen ${i + 1} of ${lesson.screens.length} · ${esc(s.id)} · <code>${esc(s.type)}</code></h2>
        <div class="row"><div class="shots">${images || none}</div>
        <div class="text">${mdToHtml(renderScreen(s, i + 1, names, lesson))}</div></div></section>`;
    })
    .join('');
  const endShot = shots.find((x) => x.index === 'end');
  const head = mdToHtml(renderLesson(lesson, characters).split('## Screens')[0].replace(/^# .*\n/, ''));
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
    body{font:11px/1.45 -apple-system,'Segoe UI',Inter,Arial,sans-serif;color:#1d1b33;margin:0}
    h1{font-size:20px;margin:0 0 6px} h2{font-size:13px;margin:0 0 8px;color:#4338ca}
    .cover{padding:8px 0 4px;border-bottom:2px solid #e4e4f0;margin-bottom:10px}
    .screen{page-break-inside:avoid;break-inside:avoid;border-bottom:1px solid #e4e4f0;padding:10px 0}
    .row{display:flex;gap:14px;align-items:flex-start} .shots{display:flex;gap:8px;flex:0 0 auto}
    figure{margin:0;width:200px} img{width:200px;border:1px solid #d8d8e6;border-radius:10px} figcaption{font-size:9px;color:#666;text-align:center;margin-top:2px}
    .text{flex:1;min-width:0} .text p{margin:0 0 5px} ul{margin:0 0 5px;padding-left:16px} li.sub{margin-left:14px;list-style:circle}
    code{font-size:10px;background:#f2f2f8;padding:0 3px;border-radius:3px} .missing{color:#a15c00}
  </style></head><body>
    <div class="cover"><h1>${esc(lesson.id)} · ${esc(lesson.title)}${DELTA ? ' · delta' : ''}</h1>${DELTA ? `<p><b>Delta pack:</b> only the changed screens (${esc([...DELTA].join(', '))}). Every other screen is as in the baseline pack ${esc(BASELINE)}.</p>` : ''}${head}</div>
    ${screens}
    ${endShot ? `<section class="screen"><h2>End of lesson</h2><div class="row"><div class="shots"><figure><img src="${dataUri(endShot.file)}"><figcaption>completion screen</figcaption></figure></div></div></section>` : ''}
  </body></html>`;
  const page = await (await browser.newContext()).newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.pdf({ path: file, format: 'A4', margin: { top: '14mm', bottom: '14mm', left: '12mm', right: '12mm' }, printBackground: true });
  await page.context().close();
}

const TEXT_ONLY = flag('--text-only');
const browser = TEXT_ONLY ? null : await launchBrowser();
const report = [];
for (const [n, lesson] of found.lessons.entries()) {
  const dir = path.join(OUT, `${pad(n + 1)}-${lesson.id}`);
  const shotDir = path.join(dir, 'screens');
  fs.mkdirSync(TEXT_ONLY ? dir : shotDir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${lesson.id}.md`), renderLesson(lesson, characters));
  fs.writeFileSync(path.join(dir, `${lesson.id}.json`), JSON.stringify(lesson, null, 1) + '\n');
  if (TEXT_ONLY) {
    report.push({ lesson, shots: 0, stoppedAt: null, errors: [] });
    console.log(`${lesson.id}: text only`);
    continue;
  }

  const { page, url } = await newPreviewPage(browser, DEMO, { colorScheme: flag('--dark') ? 'dark' : 'light', scale: 2 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${url}#/${lesson.id}`);
  await wait(page, 600);
  const shots = [];
  const lastDelta = DELTA ? Math.max(...lesson.screens.map((s, i) => (inDelta(s) ? i : -1))) : lesson.screens.length;
  const snap = async (index, label, caption) => {
    if (DELTA && (typeof index === 'number' ? !inDelta(lesson.screens[index]) : !DELTA.has(index))) return;
    // Named by screen id (S07A, not position 8), so files match the ids reviewers use in their notes.
    const name = typeof index === 'number' ? lesson.screens[index].id.split('-').pop() : index;
    const file = path.join(shotDir, `${name}${label ? `-${label}` : ''}.png`);
    // Full page, with the sticky header and Continue bar put back in the flow for the capture, so
    // they don't land in the middle of a tall screen.
    await page.addStyleTag({ content: 'header,footer,[data-info-board]{position:static!important}' }).then((tag) => tag.evaluate((el) => el.setAttribute('data-capture', '')));
    await page.screenshot({ path: file, fullPage: true });
    await page.evaluate(() => document.querySelectorAll('style[data-capture]').forEach((el) => el.remove()));
    shots.push({ index, file, caption });
  };
  let stoppedAt = null;
  for (const [i, s] of lesson.screens.entries()) {
    if (DELTA && i > lastDelta && !DELTA.has('end')) break; // a delta pack stops after its last changed screen
    if (shownWith(lesson, i)) continue; // on the same page as the first screen of its set
    try {
      const interactive = isInteractive(s);
      if (isPresentationStep(s)) {
        // LX audit: one screenshot per scene / model (nothing is answered on these screens).
        await visitSteps(page, s, (step) => snap(i, step, s.type === 'scene_sequence' ? `scene “${step}”` : `model “${step}”`));
        if (!(await continueUnlocked(page))) throw new Error('Continue never unlocked');
        await cta(page).click();
        await wait(page, 350);
        continue;
      }
      await snap(i, interactive ? 'before' : '', interactive ? 'before answering' : 'screen');
      if (interactive) {
        await answerScreen(page, lesson, s);
        await snap(i, 'answered', 'after answering');
      }
      if (!(await continueUnlocked(page))) throw new Error('Continue never unlocked');
      await cta(page).click();
      await wait(page, 350);
    } catch (e) {
      stoppedAt = `${s.id} (${s.type}): ${String(e.message).split('\n')[0]}`;
      break;
    }
  }
  if (!stoppedAt && (!DELTA || DELTA.has('end'))) await snap('end', '', 'completion');
  await page.context().close();
  await pdfFor(browser, lesson, shots, path.join(dir, `${lesson.id}-review.pdf`));
  report.push({ lesson, shots: shots.length, stoppedAt, errors });
  console.log(`${lesson.id}: ${shots.length} screenshots${stoppedAt ? ` · stopped at ${stoppedAt}` : ''}${errors.length ? ` · page errors: ${errors.length}` : ''}`);
}
await browser?.close();

// The request to send with the files: the review prompt from 00-project/authoring/prompts/review_lesson.md
// (the part between the --- lines), with this pack's lessons filled in, plus the two references it cites.
const level = found.lessons[0].id.match(/[ABC][12]/)?.[0] ?? '';
const scope = found.kind === 'chapter' ? `chapter ${found.chapter?.id ?? id} “${found.chapter?.title ?? ''}” (${found.lessons.length} lessons)` : `lesson ${found.lessons[0].id} “${found.lessons[0].title}”`;
const AUTHORING = path.join(ROOT, '00-project/authoring');
const promptFile = fs.readFileSync(path.join(AUTHORING, 'prompts/review_lesson.md'), 'utf8');
const prompt = promptFile.split(/^---$/m)[1]?.trim() ?? promptFile;
fs.writeFileSync(
  path.join(OUT, 'REVIEW_REQUEST.md'),
  `# Please review ${scope}${DELTA ? ' (delta)' : ''}\n\n${DELTA ? `**Delta pack:** this updates the baseline pack ${BASELINE}. Review the changed screens ${[...DELTA].join(', ')} (screenshots and PDF pages here) against the change list and before/after comparisons in attached/. The other screens are unchanged and as in the baseline; the full lesson JSON and script are included for reference.\n\n` : ''}Level: CEFR ${level}.${found.chapter ? ` Chapter goal: ${found.chapter.can_do}` : ''}\nAttached: ${found.lessons.map((l) => (TEXT_ONLY ? `${l.id}.md and ${l.id}.json` : `${l.id}-review.pdf`)).join(', ')}, SCREEN_TYPES.md, LESSON_FORMAT.md, CONTENT_AUTHORING_GUIDELINES_V2.md, LESSON_QA_CHECKLIST.md.\n\n${prompt}\n`
);
for (const ref of ['SCREEN_TYPES.md', 'LESSON_FORMAT.md', 'standards-v2/CONTENT_AUTHORING_GUIDELINES_V2.md', 'standards-v2/LESSON_QA_CHECKLIST.md']) fs.copyFileSync(path.join(AUTHORING, ref), path.join(OUT, path.basename(ref)));
const lines = report.map((r) => `- ${r.lesson.id} · ${r.lesson.title}: ${TEXT_ONLY ? 'text only (lesson JSON and script)' : `${r.shots} screenshots`}${r.stoppedAt ? ` (stopped at ${r.stoppedAt}; later screens have text but no screenshots)` : ''}`);
fs.writeFileSync(
  path.join(OUT, 'README.md'),
  `# ${DELTA ? 'Delta review pack' : 'Review pack'}: ${id}\n\n${DELTA ? `Mode: delta. Changed screens: ${[...DELTA].join(', ')}. Baseline: ${BASELINE}.\n\n` : 'Mode: full (every screen).\n\n'}Made ${new Date().toISOString().slice(0, 10)} from the built preview (snapshot in demo/snapshot_manifest.json).\n\n${lines.join('\n')}\n\nTo send to ChatGPT: upload the PDF(s) (they include the screenshots and the content), SCREEN_TYPES.md, LESSON_FORMAT.md, CONTENT_AUTHORING_GUIDELINES_V2.md and LESSON_QA_CHECKLIST.md, then paste REVIEW_REQUEST.md. The .md, .json and screens/ files are there if you want them.\n`
);

for (const a of attachments) fs.cpSync(a, path.join(OUT, 'attached', path.basename(a)), { recursive: true });
if (attachments.length) fs.appendFileSync(path.join(OUT, 'README.md'), `\nAttached for review (in attached/): ${attachments.map((a) => path.basename(a)).join(', ')}.\n`);

// Zip it (Python's zipfile is always available here).
const zip = `${OUT}.zip`;
fs.rmSync(zip, { force: true });
execFileSync('python3', ['-c', 'import shutil,sys; shutil.make_archive(sys.argv[1], "zip", sys.argv[2])', zip.replace(/\.zip$/, ''), OUT]);
console.log(`\nReview pack: ${OUT}\nZip: ${zip}`);
if (report.some((r) => r.stoppedAt)) process.exitCode = 1;
