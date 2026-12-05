#!/usr/bin/env node
// Builds the learner-facing curriculum preview (demo/index.html) from the current course files.
//
//   node demo/build_preview.mjs [--as-of YYYY-MM-DD] [--skip-validate]
//
// 1. Collects every chapter and lesson the way the app would see them: chapter files
//    (lc-chapter/0.2) and full lessons (lc-lesson/0.2) under levels/<level>/02-pilots/*/data, with
//    the level plans filling in lessons that are still outlines.
// 2. Runs the LanguaCinema app's own content validator over every chapter (one process).
// 3. Embeds pre-generated lesson audio if demo/audio/manifest.json exists (optional).
// 4. Builds the React preview (demo/app) into one self-contained file: demo/index.html.
//
// Needs the LanguaCinema repo at build time (LANGUACINEMA_ROOT, default below). The built
// index.html is standalone and opens from file://.
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const APP = path.join(HERE, 'app');
// The live app when present; otherwise the pinned validator copy (demo/tools/pin_app_validator.sh),
// e.g. in GitHub Actions or a fresh clone.
const LIVE_APP = '/home/mahmoud/Documents/In-Progress/LanguaCinema';
const LC = path.resolve(process.env.LANGUACINEMA_ROOT ?? (fs.existsSync(LIVE_APP) ? LIVE_APP : path.join(HERE, 'vendor/languacinema-validator')));
// The web source the preview renders with: the pinned snapshot (demo/tools/pin_app_web.sh) when
// present, otherwise the live app. The validator always runs from the live app's server.
const PINNED = path.join(path.dirname(new URL(import.meta.url).pathname), 'vendor/languacinema-web');
const WEB = path.resolve(process.env.LANGUACINEMA_WEB ?? (fs.existsSync(PINNED) ? PINNED : path.join(LC, 'web')));
const args = process.argv.slice(2);
const arg = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const asOf = arg('--as-of') ?? new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Riyadh' }).format(new Date());
if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf)) throw new Error(`--as-of must be YYYY-MM-DD, got ${asOf}`);

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
// Level plans list every planned lesson, including outline-only ones (same files the legacy demo used).
const PLANS = {
  A2: 'levels/a2/01-curriculum-development/en_a2_proposed_curriculum_v3.json',
  B1: 'levels/b1/01-curriculum-development/en_b1_lesson_outlines_v0.4.json',
  B2: 'levels/b2/01-curriculum-development/en_b2_lesson_outlines_v0.1.json',
  C1: 'levels/c1/01-curriculum-development/en_c1_lesson_outlines_v0.1.json',
};
// Chapters rebuilt in the current quality reset and waiting for the owner's feedback.
const REBUILT_CHAPTERS = new Set(['B1-C04']);

const hashes = {};
const readJson = (rel) => {
  const bytes = fs.readFileSync(path.join(ROOT, rel));
  hashes[rel] = crypto.createHash('sha256').update(bytes).digest('hex');
  return JSON.parse(bytes.toString('utf8'));
};

// ── 1. Course data ───────────────────────────────────────────────────────────
const lessons = {}; // id → lesson JSON
const lessonFile = {};
const chapterFiles = {}; // id → { rel, data }
const dataDirs = [];
for (const level of LEVELS) {
  const pilots = path.join(ROOT, 'levels', level.toLowerCase(), '02-pilots');
  if (!fs.existsSync(pilots)) continue;
  for (const chapterDir of fs.readdirSync(pilots).sort()) {
    const dataDir = path.join(pilots, chapterDir, 'data');
    if (!fs.existsSync(dataDir) || !fs.statSync(dataDir).isDirectory()) continue;
    dataDirs.push(dataDir);
    for (const f of fs.readdirSync(dataDir).filter((x) => x.endsWith('.json')).sort()) {
      const rel = path.relative(ROOT, path.join(dataDir, f));
      const data = readJson(rel);
      if (data.schema_version === 'lc-lesson/0.2') {
        lessons[data.id] = data;
        lessonFile[data.id] = rel;
      } else if (data.schema_version === 'lc-chapter/0.2') {
        chapterFiles[data.id] = { rel, data };
      }
    }
  }
}

const outlineOf = (planLesson) =>
  planLesson
    ? Object.fromEntries(
        ['can_do', 'language_support', 'language_focus', 'kind'].filter((k) => planLesson[k]).map((k) => [k, planLesson[k]])
      )
    : null;

const lessonEntry = (id, planLesson) => {
  const body = lessons[id];
  return {
    id,
    title: body?.title ?? planLesson?.title ?? id,
    outcome: body?.learner_promise ?? body?.micro_objective ?? planLesson?.can_do ?? '',
    kind: body?.kind ?? (planLesson?.kind === 'checkpoint' ? 'checkpoint' : 'lesson'),
    minutes: body?.estimated_minutes ?? null,
    screens: body?.screens?.length ?? 0,
    full: !!body,
    source: lessonFile[id] ?? null,
    outline: body ? null : outlineOf(planLesson),
  };
};

const chapterEntry = (id, level, number, title, outcome, lessonIds, planById) => {
  const file = chapterFiles[id]?.data;
  return {
    id,
    level,
    number,
    title: file?.title ?? title,
    outcome: file?.learner_goal ?? file?.can_do ?? outcome,
    characters: (file?.characters ?? []).map((c) => ({ id: c.id, name: c.name })),
    completion: file?.completion ?? null,
    rebuilt: REBUILT_CHAPTERS.has(id),
    source: chapterFiles[id]?.rel ?? null,
    lessons: lessonIds.map((lid) => lessonEntry(lid, planById[lid])),
  };
};

const chapters = [];
for (const { data } of Object.values(chapterFiles).filter((c) => c.data.level === 'A1')) {
  chapters.push(chapterEntry(data.id, 'A1', data.position, data.title, data.can_do, data.lessons, {}));
}
for (const [level, rel] of Object.entries(PLANS)) {
  for (const ch of readJson(rel).chapters) {
    const planIds = ch.lessons.map((l, i) => l.id ?? `${ch.id}-L${String(i + 1).padStart(2, '0')}`);
    const planById = Object.fromEntries(ch.lessons.map((l, i) => [planIds[i], l]));
    // A chapter file, when present, is the authority on lesson order and count.
    const ids = chapterFiles[ch.id]?.data.lessons ?? planIds;
    const outcome = ch.can_do_goal ?? ch.can_do ?? ch.chapter_fields?.['Can-Do'] ?? '';
    chapters.push(chapterEntry(ch.id, level, ch.chapter_number, ch.title, outcome, ids, planById));
  }
}
chapters.sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.number - b.number);
const ids = chapters.flatMap((c) => c.lessons.map((l) => l.id));
if (new Set(ids).size !== ids.length) throw new Error('Duplicate lesson id across chapters');
if (new Set(chapters.map((c) => c.id)).size !== chapters.length) throw new Error('Duplicate chapter id');

// ── 2. The app's content validator ───────────────────────────────────────────
let validation = { checked: false, lessons: {}, chapters: {} };
if (!args.includes('--skip-validate')) {
  const server = path.join(LC, 'server');
  const validator = path.join(server, 'src/modules/course-content/lcContent.validate.ts');
  if (!fs.existsSync(validator)) throw new Error(`App validator not found at ${validator} (set LANGUACINEMA_ROOT)`);
  console.log(`Validating ${dataDirs.length} chapters with the app's content validator…`);
  const out = execFileSync(
    'npx',
    ['ts-node', '--transpile-only', '-P', 'tsconfig.json', path.join(HERE, 'tools/validate_all.ts'), validator, ...dataDirs],
    { cwd: server, maxBuffer: 512 * 1024 * 1024, encoding: 'utf8' }
  );
  const report = JSON.parse(out);
  const rel = (issue) => ({ ...issue, file: path.relative(ROOT, issue.file) });
  validation = {
    checked: true,
    lessons: Object.fromEntries(
      Object.entries(report.lessons).map(([id, v]) => [
        id,
        { issues: v.issues.map(rel), raw_count: v.raw.length, proposed: v.proposed, proposed_issues: v.proposed_issues.map(rel) },
      ])
    ),
    chapters: Object.fromEntries(Object.entries(report.chapters).map(([id, v]) => [id, { issues: v.issues.map(rel) }])),
  };
}

// ── 3. Optional pre-generated audio ──────────────────────────────────────────
// demo/audio/manifest.json: { "<speaker>|normal|<text>": "clips/<file>.mp3", … } (see README).
const clips = {};
const manifest = path.join(HERE, 'audio/manifest.json');
if (fs.existsSync(manifest)) {
  for (const [key, file] of Object.entries(JSON.parse(fs.readFileSync(manifest, 'utf8')))) {
    const abs = path.join(HERE, 'audio', file);
    if (fs.existsSync(abs)) clips[key] = `data:audio/mpeg;base64,${fs.readFileSync(abs).toString('base64')}`;
  }
}

// ── 3b. Preview images (LX-04 asset adapter) ─────────────────────────────────
// demo/assets/images/manifest.json maps an image id to a file; each file is embedded once and the
// ids point at it. Lesson JSON keeps only ids, so artwork can be replaced without touching lessons.
const imageAssets = { files: {}, ids: {} };
const imageManifest = path.join(HERE, 'assets/images/manifest.json');
if (fs.existsSync(imageManifest)) {
  const types = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };
  for (const [id, entry] of Object.entries(JSON.parse(fs.readFileSync(imageManifest, 'utf8')).assets ?? {})) {
    // A native emoji (e.g. a flag "🇲🇽", A1-C02 asset map) is drawn by the system font, not a file.
    if (entry.emoji) {
      imageAssets.ids[id] = { emoji: entry.emoji, status: entry.status ?? 'temporary' };
      continue;
    }
    const abs = path.join(HERE, 'assets/images', entry.file);
    const type = types[path.extname(abs).toLowerCase()];
    if (!type || !fs.existsSync(abs)) {
      console.warn(`Image ${id}: ${entry.file} is missing or not an image; the lesson shows its fallback.`);
      continue;
    }
    imageAssets.files[entry.file] ??= `data:${type};base64,${fs.readFileSync(abs).toString('base64')}`;
    imageAssets.ids[id] = { file: entry.file, status: entry.status ?? 'temporary' };
  }
}

// ── 4. Build ─────────────────────────────────────────────────────────────────
const fingerprint = crypto.createHash('sha256').update(JSON.stringify(hashes)).digest('hex');
const generated = path.join(APP, 'src/generated');
fs.mkdirSync(generated, { recursive: true });
const counts = {
  chapters: chapters.length,
  lesson_entries: ids.length,
  full_lessons: chapters.reduce((n, c) => n + c.lessons.filter((l) => l.full).length, 0),
  screens: Object.values(lessons).reduce((n, l) => n + (l.screens?.length ?? 0), 0),
  audio_clips: Object.keys(clips).length,
  images: Object.keys(imageAssets.ids).length,
};
const usedLessons = Object.fromEntries(ids.filter((id) => lessons[id]).map((id) => [id, lessons[id]]));
fs.writeFileSync(path.join(generated, 'course-data.json'), JSON.stringify({ generated: asOf, fingerprint, counts, chapters, lessons: usedLessons }));
fs.writeFileSync(path.join(generated, 'validation.json'), JSON.stringify(validation));
fs.writeFileSync(path.join(generated, 'audio-clips.json'), JSON.stringify(clips));
fs.writeFileSync(path.join(generated, 'image-assets.json'), JSON.stringify(imageAssets));
// The app's interface strings (web/messages/<locale>/<namespace>.json), as next-intl loads them.
const messages = {};
for (const locale of ['en', 'ar']) {
  const dir = path.join(WEB, 'messages', locale);
  messages[locale] = Object.fromEntries(
    fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => [path.basename(f, '.json'), JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))])
  );
}
fs.writeFileSync(path.join(generated, 'app-messages.json'), JSON.stringify(messages));

console.log('Building the preview…');
execFileSync('npx', ['vite', 'build'], { cwd: APP, stdio: 'inherit', env: { ...process.env, LANGUACINEMA_WEB: WEB } });
fs.copyFileSync(path.join(APP, 'dist/index.html'), path.join(HERE, 'index.html'));

const passes = Object.values(validation.lessons).filter((v) => !v.issues.some((i) => i.level === 'error')).length;
fs.writeFileSync(
  path.join(HERE, 'snapshot_manifest.json'),
  JSON.stringify(
    {
      generated: asOf,
      fingerprint,
      counts,
      validation: validation.checked
        ? { lessons_checked: Object.keys(validation.lessons).length, lessons_without_errors: passes, note: 'App content validator; proposed screen types are reported separately.' }
        : 'skipped',
      lesson_counts_per_chapter: [...new Set(chapters.map((c) => c.lessons.length))].sort((a, b) => a - b),
      input_hashes: hashes,
    },
    null,
    2
  ) + '\n'
);
const size = fs.statSync(path.join(HERE, 'index.html')).size;
console.log(`Built demo/index.html (${(size / 1e6).toFixed(1)} MB): ${JSON.stringify(counts)}; lessons without validator errors: ${passes}`);
