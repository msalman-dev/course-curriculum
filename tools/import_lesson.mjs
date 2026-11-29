#!/usr/bin/env node
// Imports lesson files written outside this repo (for example by ChatGPT) into the curriculum.
//
//   node tools/import_lesson.mjs <file.json> [more files…] [--chapter-dir <folder>] [--force] [--dry-run]
//
// Each file may hold one lesson (lc-lesson/0.2), a list of lessons, or a chapter (lc-chapter/0.2);
// a ```json … ``` code block around the JSON is fine. For each lesson it:
//   1. finds its chapter folder from chapter_id (levels/*/02-pilots/*/data), or uses --chapter-dir
//      for a new chapter (then pass the chapter file too);
//   2. checks everything with the app's own validator (tools/validate_with_app.ts) in a temporary
//      copy of the chapter. Nothing is written if there are errors, unless --force;
//   3. backs up a lesson it replaces to 00-project/backups/<date>-import/, writes the file (same name
//      if the lesson exists, else <prefix>_lesson_NN.json) and adds a new lesson id to the chapter's
//      list at its position.
// Then rebuild the preview (node demo/build_preview.mjs) to play it.
//
// Passing the validator is a technical check only. Read and play the lesson before keeping it.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP = path.resolve(process.env.LANGUACINEMA_ROOT ?? '/home/mahmoud/Documents/In-Progress/LanguaCinema');
const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const chapterDirArg = args.includes('--chapter-dir') ? path.resolve(args[args.indexOf('--chapter-dir') + 1]) : null;
const files = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--chapter-dir');
if (!files.length) {
  console.log('Usage: node tools/import_lesson.mjs <file.json> [more…] [--chapter-dir <data folder>] [--force] [--dry-run]');
  process.exit(1);
}

/** JSON from a file, tolerating a Markdown code fence and text around it. */
function readJson(file) {
  let text = fs.readFileSync(file, 'utf8').trim();
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fence) text = fence[1].trim();
  try {
    return JSON.parse(text);
  } catch (e) {
    throw new Error(`${file}: not valid JSON (${e.message})`);
  }
}

// Collect lessons and chapters from the input files.
const incoming = { lessons: [], chapters: [] };
for (const f of files) {
  const data = readJson(f);
  for (const doc of Array.isArray(data) ? data : data.lessons && data.chapter ? [data.chapter, ...data.lessons] : [data]) {
    if (doc?.schema_version === 'lc-lesson/0.2') incoming.lessons.push(doc);
    else if (doc?.schema_version === 'lc-chapter/0.2') incoming.chapters.push(doc);
    else throw new Error(`${f}: expected schema_version "lc-lesson/0.2" or "lc-chapter/0.2", got ${JSON.stringify(doc?.schema_version)}`);
  }
}

// Existing chapter folders by chapter id.
const chapterDirs = new Map();
const walk = (dir, depth = 0) => {
  if (depth > 5 || !fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || ['00-canonical', '99-archive', '01-curriculum-development'].includes(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.name === 'data' && full.includes(`${path.sep}02-pilots${path.sep}`)) {
      for (const f of fs.readdirSync(full).filter((x) => x.endsWith('.json'))) {
        try {
          const d = JSON.parse(fs.readFileSync(path.join(full, f), 'utf8'));
          if (d.schema_version === 'lc-chapter/0.2') chapterDirs.set(d.id, { dir: full, file: f });
        } catch {
          /* not JSON: skip */
        }
      }
    } else walk(full, depth + 1);
  }
};
walk(path.join(ROOT, 'levels'));

// Group the work by chapter folder.
const plans = new Map(); // dir → { chapterFile, chapter, lessons: [] }
const planFor = (chapterId) => {
  const known = chapterDirs.get(chapterId);
  const dir = known?.dir ?? chapterDirArg;
  if (!dir) throw new Error(`Chapter ${chapterId} isn't in levels/*/02-pilots/*/data. For a new chapter, pass --chapter-dir <folder>/data and the chapter file.`);
  if (!plans.has(dir)) {
    const chapterFile = known?.file ?? null;
    const chapter = chapterFile ? JSON.parse(fs.readFileSync(path.join(dir, chapterFile), 'utf8')) : null;
    plans.set(dir, { dir, chapterFile, chapter, lessons: [] });
  }
  return plans.get(dir);
};
for (const ch of incoming.chapters) {
  const p = planFor(ch.id);
  p.chapter = ch;
  p.chapterFile ??= `${ch.level.toLowerCase()}_ch${Number(ch.id.match(/-C(\d+)/)[1])}_chapter.json`;
}
for (const lesson of incoming.lessons) planFor(lesson.chapter_id).lessons.push(lesson);

const today = new Date().toISOString().slice(0, 10);
let failed = false;
for (const plan of plans.values()) {
  if (!plan.chapter) throw new Error(`No chapter file for ${plan.dir}: pass the lc-chapter/0.2 file too.`);
  const existing = fs.existsSync(plan.dir) ? fs.readdirSync(plan.dir).filter((f) => f.endsWith('.json')) : [];
  const fileOf = new Map(); // lesson id → file name in the folder
  for (const f of existing) {
    try {
      const d = JSON.parse(fs.readFileSync(path.join(plan.dir, f), 'utf8'));
      if (d.schema_version === 'lc-lesson/0.2') fileOf.set(d.id, f);
    } catch {
      /* skip */
    }
  }
  const prefix = plan.chapterFile.replace(/_chapter\.json$/, '');
  const writes = [];
  for (const lesson of plan.lessons) {
    // A new file is named after the lesson id (L05 → _lesson_05), not its position: positions change
    // when lessons are reordered, and a position-based name could be another lesson's file.
    const number = lesson.id.match(/-L(\d{2})$/)?.[1] ?? String(lesson.position).padStart(2, '0');
    const name = fileOf.get(lesson.id) ?? `${prefix}_lesson_${number}${lesson.kind === 'checkpoint' ? '_checkpoint' : ''}.json`;
    const holder = [...fileOf].find(([id, f]) => f === name && id !== lesson.id);
    if (holder) throw new Error(`${name} already holds ${holder[0]}; not overwriting it with ${lesson.id}.`);
    writes.push({ lesson, name, replaces: fileOf.has(lesson.id) });
    if (!plan.chapter.lessons.includes(lesson.id)) plan.chapter.lessons.splice(Math.max(0, lesson.position - 1), 0, lesson.id);
  }

  // Validate in a temporary copy first.
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lc-import-'));
  for (const f of existing) fs.copyFileSync(path.join(plan.dir, f), path.join(tmp, f));
  fs.writeFileSync(path.join(tmp, plan.chapterFile), JSON.stringify(plan.chapter, null, 1) + '\n');
  for (const w of writes) fs.writeFileSync(path.join(tmp, w.name), JSON.stringify(w.lesson, null, 1) + '\n');
  let report = '';
  let ok = true;
  try {
    report = execFileSync('npx', ['ts-node', '--transpile-only', path.join(ROOT, 'tools/validate_with_app.ts'), tmp], {
      cwd: path.join(APP, 'server'),
      env: { ...process.env, TS_NODE_PROJECT: path.join(APP, 'server/tsconfig.json') },
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (e) {
    ok = false;
    report = `${e.stdout ?? ''}${e.stderr ?? ''}`;
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`\n${path.relative(ROOT, plan.dir)}\n${report.trim()}`);
  // Only errors in the files being imported (or the chapter file) block the import. Errors that other,
  // untouched lessons of the chapter already had are reported but don't block it. A file the report
  // doesn't mention at all (e.g. the validator crashed) counts as blocking.
  const names = [plan.chapterFile, ...writes.map((w) => w.name)];
  const ids = writes.map((w) => w.lesson.id);
  const fileLine = (name) => report.split('\n').find((l) => new RegExp(`^[✔✖] ${name.replace(/\./g, '\\.')}\\s`).test(l));
  const ownErrors = [
    ...names.filter((n) => !fileLine(n) || fileLine(n).startsWith('✖')),
    ...report.split('\n').filter((l) => /^error\s/.test(l) && ids.some((id) => l.includes(id))),
  ];
  if (!ok && ownErrors.length === 0) {
    console.log('\nOther lessons in this chapter have errors from before; they don\'t block this import.');
    ok = true;
  }
  if (!ok && !flag('--force')) {
    console.log(`\nNot imported: fix the errors above in ${ownErrors.join(', ')} (or send them back to ChatGPT), or rerun with --force.`);
    failed = true;
    continue;
  }
  if (flag('--dry-run')) {
    console.log('\nDry run: nothing written.');
    continue;
  }

  fs.mkdirSync(plan.dir, { recursive: true });
  // Keep each file's existing indentation, so a re-import doesn't reformat the whole file.
  const indentOf = (name) => {
    const f = path.join(plan.dir, name);
    const m = fs.existsSync(f) ? fs.readFileSync(f, 'utf8').match(/^\{\r?\n( +|\t)"/) : null;
    return m ? m[1] : ' ';
  };
  const backup = path.join(ROOT, '00-project/backups', `${today}-import`, path.relative(path.join(ROOT, 'levels'), plan.dir));
  for (const w of writes) {
    if (w.replaces) {
      fs.mkdirSync(backup, { recursive: true });
      // Keep the first backup of the day: a second import must not overwrite the original.
      if (!fs.existsSync(path.join(backup, w.name))) fs.copyFileSync(path.join(plan.dir, w.name), path.join(backup, w.name));
    }
    fs.writeFileSync(path.join(plan.dir, w.name), JSON.stringify(w.lesson, null, indentOf(w.name)) + '\n');
    console.log(`${w.replaces ? 'replaced' : 'added'} ${w.lesson.id} → ${path.relative(ROOT, path.join(plan.dir, w.name))}`);
  }
  // Write the chapter file only if it is new or its content changed (backing up the old one).
  const chapterPath = path.join(plan.dir, plan.chapterFile);
  const oldChapter = fs.existsSync(chapterPath) ? fs.readFileSync(chapterPath, 'utf8') : null;
  if (oldChapter === null || JSON.stringify(JSON.parse(oldChapter)) !== JSON.stringify(plan.chapter)) {
    const indent = indentOf(plan.chapterFile);
    if (oldChapter !== null) {
      fs.mkdirSync(backup, { recursive: true });
      if (!fs.existsSync(path.join(backup, plan.chapterFile))) fs.copyFileSync(chapterPath, path.join(backup, plan.chapterFile));
    }
    fs.writeFileSync(chapterPath, JSON.stringify(plan.chapter, null, indent) + '\n');
    console.log(`${oldChapter === null ? 'added' : 'updated'} chapter ${plan.chapter.id} → ${path.relative(ROOT, chapterPath)}`);
  }
  if (writes.some((w) => w.replaces)) console.log(`backups: ${path.relative(ROOT, backup)}`);
  console.log('Next: node demo/build_preview.mjs, then play it in demo/index.html (or make a review pack).');
}
process.exit(failed ? 1 : 0);
