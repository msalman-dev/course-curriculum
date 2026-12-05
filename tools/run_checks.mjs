#!/usr/bin/env node
// Tiered, impact-based test runner (testing policy, owner 30 Nov 2026: 00-project/authoring/TESTING_POLICY.md).
//
//   node tools/run_checks.mjs --changed <file> [<file>…]   pick the level and suites from the change (tools/test_impact.json)
//   node tools/run_checks.mjs --since <git-ref>            the same, from `git diff` against a ref (plus untracked files)
//   node tools/run_checks.mjs --level 3 --chapters A1-C02  force a level for chapters (4 = every mapped chapter)
//   options: --lessons <ids,…> (extra Level 2 lessons)  --level <n> (minimum level)  --workers <n> (default 2)
//            --out <dir>  --build (rebuild the preview first)  --allow-stale  --dry-run
//            --quick (cap at Level 1 while editing; the report states the level the change set still needs)
//
// Levels: 1 quick validation (validator + contract checker + matcher and guard cases, snapshots, reference drift);
// 2 targeted (+ the affected lessons' lesson_checks and the suites of changed components);
// 3 chapter regression (+ every suite and lesson of the affected chapters, reference runtime checks);
// 4 full regression (Level 3 for every mapped chapter).
// Suites run in parallel (independent processes, own browser, own output and screenshot folders). A suite that
// fails in parallel is rerun alone; both results are recorded, and "passed only on retry" is reported as FLAKY,
// never as a pass. Every run records the exact content and preview version it tested (RESULTS.md, results.json).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The live app when present; otherwise the pinned validator copy (demo/tools/pin_app_validator.sh).
const LIVE_APP = '/home/mahmoud/Documents/In-Progress/LanguaCinema';
const APP = process.env.LANGUACINEMA_APP ?? (fs.existsSync(LIVE_APP) ? LIVE_APP : path.join(ROOT, 'demo/vendor/languacinema-validator'));
const MAP = JSON.parse(fs.readFileSync(process.env.TEST_IMPACT_MAP ?? path.join(ROOT, 'tools/test_impact.json'), 'utf8')); // env override: for testing the runner itself
const args = process.argv.slice(2);
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const list = (n) => (opt(n) ? opt(n).split(',').filter(Boolean) : []);
const flag = (n) => args.includes(n);
const after = (n) => { const i = args.indexOf(n); const out = []; if (i < 0) return out; for (const a of args.slice(i + 1)) { if (a.startsWith('--')) break; out.push(a); } return out; };
const WORKERS = Math.max(1, Number(opt('--workers') ?? 2));
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const rel = (p) => path.relative(ROOT, path.resolve(ROOT, p)).split(path.sep).join('/');
const git = (...a) => { try { return execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' }).trim(); } catch { return ''; } };

// ── What changed ──────────────────────────────────────────────────────────────────────────────
let changed = after('--changed').map(rel);
const since = opt('--since');
if (since) changed.push(...git('diff', '--name-only', since).split('\n'), ...git('ls-files', '--others', '--exclude-standard').split('\n'));
changed = [...new Set(changed.filter(Boolean))];
if (!changed.length && !opt('--level')) {
  console.log('Nothing to test: give --changed <files>, --since <ref> or --level <n> (see the header).');
  process.exit(1);
}

const chapterOfDir = (p) => Object.entries(MAP.chapters).find(([, c]) => p.startsWith(c.dir + '/'))?.[0];
const lessonsOf = (ch) => {
  const dir = path.join(ROOT, MAP.chapters[ch].dir, 'data');
  return fs.readdirSync(dir).filter((f) => f.includes('_lesson_')).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
};
const testableLessons = (ch) => lessonsOf(ch).map((l) => l.id).filter((id) => !(MAP.chapters[ch].lesson_checks_exclude ?? []).includes(id));
const typesOf = (lesson) => new Set([lesson.kind === 'checkpoint' && 'checkpoint', ...lesson.screens.flatMap((s) => [s.type, s.role && 'role', s.image && 'images', s.turns?.some((t) => t.role) && 'role', s.information_board && 'information_board'])].filter(Boolean));

let level = Number(opt('--level') ?? 0);
const reasons = []; // [file, level, why]
const chapters = new Set(list('--chapters'));
const lessons = new Set(list('--lessons'));
const components = new Set();
const suites = new Set();
for (const f of changed) {
  const rule = MAP.rules.find((r) => new RegExp(r.match).test(f));
  let l = rule ? rule.level : 4;
  let why = rule ? rule.why : 'no rule matches: impact unknown, so the broader scope';
  const ch = chapterOfDir(f);
  if (rule?.kind === 'lesson' || rule?.kind === 'answer_tests' || rule?.kind === 'chapter_meta') {
    if (!ch) { l = Math.max(l, 1); why += ' (chapter without runtime suites: validator only)'; }
    else chapters.add(ch);
  }
  if (rule?.kind === 'lesson' && ch && fs.existsSync(path.join(ROOT, f))) {
    const id = JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')).id;
    if (testableLessons(ch).includes(id)) lessons.add(id);
  }
  if (rule?.kind === 'answer_tests' && ch) {
    // The lessons whose entries changed (against the git ref, or HEAD).
    const now = JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
    let before = {};
    try { before = JSON.parse(execFileSync('git', ['show', `${since ?? 'HEAD'}:${f}`], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })); } catch {}
    const keys = Object.keys({ ...now, ...before }).filter((k) => JSON.stringify(now[k]) !== JSON.stringify(before[k]));
    for (const k of keys) { const id = k.split('-').slice(0, 3).join('-'); if (testableLessons(ch).includes(id)) lessons.add(id); }
  }
  if (rule?.kind === 'component') {
    const types = MAP.components[path.basename(f)];
    if (!types) { l = 3; why = 'shared preview helper (no single screen type): chapter regression'; }
    else types.forEach((t) => components.add(t));
  }
  if (rule?.kind === 'images') components.add('images');
  if (rule?.kind === 'guard') components.add('short_answer_guard');
  if (rule?.kind === 'suite_script') suites.add(path.basename(f, '.mjs'));
  if (rule?.kind === 'reference') suites.add('reference');
  reasons.push([f, l, why]);
  level = Math.max(level, l);
}
const needed = level;
if (flag('--quick')) level = Math.min(level, 1); // during implementation: Level 1 now, the needed level on the final candidate
if (level >= 3 && !chapters.size) Object.keys(MAP.chapters).forEach((c) => chapters.add(c));
if (level >= 4) Object.keys(MAP.chapters).forEach((c) => chapters.add(c));
// A component change: its suites, plus every mapped lesson that uses it.
for (const t of components) {
  for (const [name, s] of Object.entries(MAP.suites)) if (s.components.includes(t)) suites.add(name);
  for (const ch of Object.keys(MAP.chapters)) for (const lsn of lessonsOf(ch)) if (typesOf(lsn).has(t) && testableLessons(ch).includes(lsn.id)) { lessons.add(lsn.id); chapters.add(ch); }
}
if (!changed.length && level < 3 && !chapters.size) Object.keys(MAP.chapters).forEach((c) => chapters.add(c));

// ── The plan ──────────────────────────────────────────────────────────────────────────────────
const plan = [];
const add = (id, cmd, why, extra = {}) => plan.push({ id, cmd, why, ...extra });
const validated = level >= 4 || changed.some((f) => /^tools\/(proposed_lc_extensions|validate_with_app)\.ts$/.test(f)) ? Object.keys(MAP.chapters) : [...chapters];
if (level >= 1) {
  for (const ch of validated) {
    const c = MAP.chapters[ch];
    add(`validator_${ch}`, ['npx', 'ts-node', '--transpile-only', path.join(ROOT, 'tools/validate_with_app.ts'), path.join(ROOT, c.dir, 'data'), '--tests', path.join(ROOT, c.dir, c.tests)],
      'Level 1: app validator, proposed-contract checker, app-matcher answer cases and preview guard cases', { cwd: path.join(APP, 'server'), env: { TS_NODE_PROJECT: path.join(APP, 'server/tsconfig.json') }, browser: false });
  }
  for (const snap of fs.readdirSync(path.join(ROOT, '00-project/accepted')).filter((d) => fs.statSync(path.join(ROOT, '00-project/accepted', d)).isDirectory()))
    add(`snapshot_${snap}`, ['bash', 'tools/check_accepted_snapshot.sh', `00-project/accepted/${snap}`], 'Level 1: accepted snapshot fingerprints and live-file comparison', { browser: false });
}
const ref = level >= 3 && [...chapters].some((c) => MAP.chapters[c].reference) || suites.has('reference');
if (ref) add('reference_lessons', ['bash', 'tools/check_reference_lessons.sh'], 'frozen reference lessons: validator, drift, runtime checks (pilot_checks)', { browser: true });
const chapterSuites = level >= 3 ? [...chapters].flatMap((c) => MAP.chapters[c].suites) : [];
for (const name of new Set([...(level >= 2 ? suites : []), ...chapterSuites])) {
  if (name === 'reference' || !MAP.suites[name]) continue;
  const why = chapterSuites.includes(name) ? 'Level 3: chapter suite' : `Level 2: suite of a changed component or script (${[...components].join(', ') || 'script'})`;
  add(name, MAP.suites[name].cmd, why, { shots: MAP.suites[name].shots, browser: true });
}
const lessonSet = level >= 3 ? [...chapters].flatMap(testableLessons) : level >= 2 ? [...lessons] : [];
for (const ch of Object.keys(MAP.chapters)) {
  const ids = lessonSet.filter((id) => testableLessons(ch).includes(id));
  if (ids.length) add(`lesson_checks_${ch}`, ['node', 'demo/app/scripts/lesson_checks.mjs', ...ids, '--tests', path.join(MAP.chapters[ch].dir, MAP.chapters[ch].tests)],
    level >= 3 ? 'Level 3: every written lesson of the chapter' : 'Level 2: the affected lessons', { shots: true, browser: true });
}
const notRun = [
  ...Object.keys(MAP.suites).filter((s) => !plan.some((p) => p.id === s)).map((s) => [s, `${changed.length ? 'not affected by this change set' : `not part of Level ${level}`} (${MAP.suites[s].about})`]),
  ...Object.keys(MAP.chapters).filter((c) => !validated.includes(c)).map((c) => [`validator_${c}`, 'chapter not affected']),
  ...(!ref ? [['reference_lessons', 'reference lessons not affected below Level 3']] : []),
];

// ── Version tested ────────────────────────────────────────────────────────────────────────────
const hashDir = (dir) => {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return null;
  const files = fs.readdirSync(full).filter((f) => f.endsWith('.json')).sort();
  return sha(files.map((f) => `${f}:${sha(fs.readFileSync(path.join(full, f)))}`).join('\n')).slice(0, 16);
};
const newest = (dir) => {
  let t = 0;
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (e.name !== 'node_modules' && e.name !== 'generated') walk(p); } else t = Math.max(t, fs.statSync(p).mtimeMs); } };
  if (fs.existsSync(dir)) walk(dir);
  return t;
};
const INDEX = path.join(ROOT, 'demo/index.html');
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const OUT = path.resolve(opt('--out') ?? path.join(ROOT, '00-project/test-runs', `${stamp}-L${level}`));

console.log(`Level ${level}${needed > level ? ` (quick; this change set needs Level ${needed} on the final candidate)` : ''}; ${plan.length} suites; ${WORKERS} workers\n${plan.map((p) => `  - ${p.id}: ${p.why}`).join('\n')}`);
if (flag('--dry-run')) process.exit(0);
if (flag('--build')) execFileSync('node', ['demo/build_preview.mjs', '--as-of', new Date().toISOString().slice(0, 10)], { cwd: ROOT, stdio: 'inherit' });
const sources = Math.max(newest(path.join(ROOT, 'demo/app/src')), newest(path.join(ROOT, 'demo/assets')), ...Object.values(MAP.chapters).map((c) => newest(path.join(ROOT, c.dir, 'data'))));
const stale = plan.some((p) => p.browser) && fs.statSync(INDEX).mtimeMs < sources;
if (stale && !flag('--allow-stale')) {
  console.log('The built preview is older than the content or renderer: run with --build (or node demo/build_preview.mjs first).');
  process.exit(1);
}
fs.mkdirSync(OUT, { recursive: true });
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'demo/snapshot_manifest.json'), 'utf8'));
const version = {
  git_head: git('rev-parse', '--short', 'HEAD'),
  uncommitted_files: git('status', '--porcelain').split('\n').filter(Boolean).length,
  preview: { index_html_sha256: sha(fs.readFileSync(INDEX)).slice(0, 16), built: new Date(fs.statSync(INDEX).mtimeMs).toISOString(), snapshot_generated: manifest.generated, stale },
  content: Object.fromEntries(Object.entries(MAP.chapters).map(([ch, c]) => [ch, { data: hashDir(path.join(c.dir, 'data')), tests: hashDir(path.join(c.dir, 'tests')) }])),
};

// ── Run ───────────────────────────────────────────────────────────────────────────────────────
const runOne = (p, tag) => new Promise((done) => {
  const file = path.join(OUT, `${p.id}${tag}.txt`);
  const cmd = [...p.cmd, ...(p.shots ? ['--shots', path.join(OUT, `${p.id}${tag}-shots`)] : [])];
  const t0 = Date.now();
  const out = fs.openSync(file, 'w');
  const child = spawn(cmd[0], cmd.slice(1), { cwd: p.cwd ?? ROOT, env: { ...process.env, ...(p.env ?? {}) }, stdio: ['ignore', out, out] });
  child.on('close', (code) => {
    fs.closeSync(out);
    const text = fs.readFileSync(file, 'utf8').trim().split('\n');
    done({ exit: code, seconds: Math.round((Date.now() - t0) / 1000), summary: text.filter((l) => /passed|checks|clean|errors|OK|same|REVISED|CHANGED|FAIL|✗/.test(l)).slice(-2).join(' | ') || text.at(-1), file: path.relative(ROOT, file) });
  });
});
const results = {};
const queue = [...plan];
await Promise.all(Array.from({ length: Math.min(WORKERS, queue.length) }, async () => {
  while (queue.length) {
    const p = queue.shift();
    results[p.id] = { why: p.why, first: await runOne(p, '') };
    console.log(`${results[p.id].first.exit === 0 ? 'PASS' : 'FAIL'}  ${p.id} (${results[p.id].first.seconds}s)`);
  }
}));
for (const p of plan) {
  const r = results[p.id];
  if (r.first.exit === 0) { r.status = 'pass'; continue; }
  if (WORKERS > 1) {
    r.retry = await runOne(p, '.retry');
    r.status = r.retry.exit === 0 ? 'flaky' : 'fail';
    console.log(`${r.status.toUpperCase()}  ${p.id} on its own (${r.retry.seconds}s)`);
  } else r.status = 'fail';
}

// ── Record ────────────────────────────────────────────────────────────────────────────────────
const record = { date: new Date().toISOString(), level, level_needed: needed, workers: WORKERS, changed: reasons, chapters: [...chapters], lessons: lessonSet, components: [...components], version, results, not_run: notRun };
fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(record, null, 1) + '\n');
const row = (id, r) => `| ${id} | ${r.status === 'pass' ? 'pass' : r.status === 'flaky' ? '**FLAKY**: failed in parallel, passed alone' : '**FAIL**'} | ${r.first.summary.replace(/\|/g, '/')}${r.retry ? ` / retry: ${r.retry.summary.replace(/\|/g, '/')}` : ''} | ${r.first.seconds}s${r.retry ? ` + ${r.retry.seconds}s` : ''} | ${r.why} |`;
const md = `# Test run: Level ${level} (${record.date.slice(0, 16)})
${needed > level ? `\n**Quick run while editing.** This change set needs **Level ${needed}** on the final candidate.\n` : ''}
**Version tested:** git ${version.git_head} with ${version.uncommitted_files} uncommitted files; preview \`demo/index.html\` ${version.preview.index_html_sha256} (built ${version.preview.built}, snapshot ${version.preview.snapshot_generated})${stale ? ' **(stale: built before the latest source change)**' : ''}.
Content: ${Object.entries(version.content).map(([c, h]) => `${c} data ${h.data}, tests ${h.tests}`).join('; ')}.
Workers: ${WORKERS}.

**Why this scope:**
${reasons.length ? reasons.map(([f, l, w]) => `- \`${f}\` → Level ${l}: ${w}`).join('\n') : `- Level ${level} requested for ${[...chapters].join(', ')}.`}
${components.size ? `- Components affected: ${[...components].join(', ')}.\n` : ''}${lessonSet.length ? `- Lessons checked: ${lessonSet.join(', ')}.\n` : ''}
| Suite | Result | Summary | Time | Why it ran |
|---|---|---|---|---|
${plan.map((p) => row(p.id, results[p.id])).join('\n')}

**Not run:**
${notRun.length ? notRun.map(([s, w]) => `- ${s}: ${w}`).join('\n') : '- nothing: every mapped suite ran.'}

Raw output and screenshots are beside this file. All of this is technical evidence, not learner evidence.
`;
fs.writeFileSync(path.join(OUT, 'RESULTS.md'), md);
console.log(`\n${path.relative(ROOT, OUT)}/RESULTS.md`);
process.exitCode = Object.values(results).every((r) => r.status === 'pass') ? 0 : Object.values(results).some((r) => r.status === 'fail') ? 1 : 2;
