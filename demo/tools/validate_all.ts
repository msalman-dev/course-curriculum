// Runs the LanguaCinema app's own content validator over every curriculum chapter in one
// process and prints a JSON report on stdout. Run from the app's server directory so `joi`
// resolves (build_preview.mjs does this):
//
//   cd <LanguaCinema>/server && npx ts-node --transpile-only <curriculum>/demo/tools/validate_all.ts <validator.ts> <data dir>...
//
// For lessons that use the preview's proposed screen types (reply_choice, open_response, the
// dialogue listen_first flag), the app reports "unknown type/field" errors and then skips its
// semantic checks for the whole lesson. So each such lesson is validated twice: as-is (what the
// app would say today) and with the proposed parts removed (real content issues elsewhere). The
// proposed screens get the preview's own light checks.
import fs from 'fs';
import path from 'path';

/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-var-requires */
const [validatorPath, ...dirs] = process.argv.slice(2);
if (!validatorPath) throw new Error('usage: validate_all.ts <lcContent.validate.ts> <data dir>...');
const validator = require(path.resolve(validatorPath));

const PROPOSED_TYPES = new Set(['reply_choice', 'open_response']);

type Issue = { level: 'error' | 'warning'; file: string; path: string; message: string };

const strip = (lesson: any): any => ({
  ...lesson,
  screens: (lesson.screens || [])
    .filter((s: any) => !PROPOSED_TYPES.has(s?.type))
    .map((s: any) => {
      if (s?.type !== 'dialogue' || !('listen_first' in s)) return s;
      const { listen_first: _drop, ...rest } = s;
      return rest;
    }),
});

function proposedChecks(lesson: any, cast: Set<string> | null, file: string): Issue[] {
  const out: Issue[] = [];
  const speaker = (id: unknown, p: string) => {
    if (typeof id !== 'string') out.push({ level: 'error', file, path: p, message: 'Missing speaker' });
    else if (cast && id !== 'narrator' && !cast.has(id)) out.push({ level: 'error', file, path: p, message: `Unknown speaker "${id}"` });
  };
  const line = (l: any, p: string) => {
    if (!l || typeof l.text !== 'string' || !l.text.trim()) out.push({ level: 'error', file, path: p, message: 'Line needs text' });
    speaker(l?.speaker, `${p}.speaker`);
    if (!l?.audio || l.audio.text !== l.text || l.audio.speaker !== l.speaker) out.push({ level: 'warning', file, path: `${p}.audio`, message: 'Audio should repeat the line text and speaker' });
  };
  (lesson.screens || []).forEach((s: any, i: number) => {
    const p = `screens[${i}]`;
    if (s?.type === 'reply_choice') {
      line(s.turn, `${p}.turn`);
      const options = Array.isArray(s.options) ? s.options : [];
      if (options.length < 2 || options.length > 4) out.push({ level: 'error', file, path: `${p}.options`, message: 'Use 2–4 options' });
      if (!options.some((o: any) => o.correct === true)) out.push({ level: 'error', file, path: `${p}.options`, message: 'No option is marked correct' });
      options.forEach((o: any, oi: number) => {
        if (!o.feedback) out.push({ level: 'error', file, path: `${p}.options[${oi}].feedback`, message: 'Every option needs feedback' });
        if (o.reply) line(o.reply, `${p}.options[${oi}].reply`);
      });
    }
    if (s?.type === 'open_response') {
      for (const k of ['title', 'prompt', 'feedback_done']) if (!s[k]) out.push({ level: 'error', file, path: `${p}.${k}`, message: `${k} is required` });
      if (!s.model?.text || !s.model?.audio) out.push({ level: 'error', file, path: `${p}.model`, message: 'A model with audio is required' });
      else speaker(s.model.audio.speaker, `${p}.model.audio.speaker`);
      (s.watch_for || []).forEach((w: any, wi: number) => {
        try {
          new RegExp(w.pattern, 'iu');
        } catch {
          out.push({ level: 'error', file, path: `${p}.watch_for[${wi}].pattern`, message: `Invalid pattern ${JSON.stringify(w.pattern)}` });
        }
      });
      if ((s.checklist || []).length > 5) out.push({ level: 'warning', file, path: `${p}.checklist`, message: 'Keep the self-check to five points or fewer' });
    }
  });
  return out;
}

const report: Record<string, unknown> = { lessons: {}, chapters: {} };
for (const dir of dirs) {
  const result = validator.loadContent([dir]);
  const byFile = new Map<string, Issue[]>();
  for (const issue of result.issues as Issue[]) byFile.set(issue.file, [...(byFile.get(issue.file) || []), issue]);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => path.join(dir, f));
  let cast: Set<string> | null = null;
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (String(data.schema_version).startsWith('lc-chapter/')) {
      cast = new Set((data.characters || []).map((c: any) => c.id));
      (report.chapters as any)[data.id] = { file, issues: byFile.get(file) || [] };
    }
  }
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!String(data.schema_version).startsWith('lc-lesson/')) continue;
    const raw = byFile.get(file) || [];
    const proposed = (data.screens || [])
      .filter((s: any) => PROPOSED_TYPES.has(s?.type) || (s?.type === 'dialogue' && 'listen_first' in s))
      .map((s: any) => ({ id: s.id, type: s.type === 'dialogue' ? 'dialogue.listen_first' : s.type }));
    const content = proposed.length ? (validator.validateLesson(strip(data), file, cast) as Issue[]) : raw;
    // Chapter-level problems about this lesson (position, membership) come from loadContent only.
    const chapterLevel = raw.filter((i) => i.path === 'position' || i.path === 'chapter_id' || (i.path === 'id' && /chapter|also defined/.test(i.message)));
    (report.lessons as any)[data.id] = {
      file,
      raw,
      issues: proposed.length ? [...content, ...chapterLevel] : raw,
      proposed,
      proposed_issues: proposed.length ? proposedChecks(data, cast, file) : [],
    };
  }
}
process.stdout.write(JSON.stringify(report));
