// Runs the LanguaCinema app's own content validator over every curriculum chapter in one
// process and prints a JSON report on stdout. Run from the app's server directory so `joi`
// resolves (build_preview.mjs does this):
//
//   cd <LanguaCinema>/server && npx ts-node --transpile-only <curriculum>/demo/tools/validate_all.ts <validator.ts> <data dir>...
//
// For lessons that use the curriculum's proposed screen types or fields, the app reports "unknown type/field" errors and then skips its
// semantic checks for the whole lesson. So each such lesson is validated twice: as-is (what the
// app would say today) and with the proposed parts removed (real content issues elsewhere). The
// proposed screens get the preview's own light checks.
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { checkProposed, stripProposed } from '../../tools/proposed_lc_extensions';

/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-var-requires */
const [validatorPath, ...dirs] = process.argv.slice(2);
if (!validatorPath) throw new Error('usage: validate_all.ts <lcContent.validate.ts> <data dir>...');
const validator = require(path.resolve(validatorPath));

// Proposed screen types and fields are defined once, in tools/proposed_lc_extensions.ts.
const Joi = createRequire(path.join(process.cwd(), 'package.json'))('joi');

type Issue = { level: 'error' | 'warning'; file: string; path: string; message: string };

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
    const stripped = stripProposed(data);
    const proposed = stripped.removed.map((r) => ({ id: r.split(' ')[0], type: r.split(' ')[1] }));
    const content = proposed.length ? (validator.validateLesson(stripped.lesson, file, cast) as Issue[]) : raw;
    // Chapter-level problems about this lesson (position, membership) come from loadContent only.
    const chapterLevel = raw.filter((i) => i.path === 'position' || i.path === 'chapter_id' || (i.path === 'id' && /chapter|also defined/.test(i.message)));
    (report.lessons as any)[data.id] = {
      file,
      raw,
      issues: proposed.length ? [...content, ...chapterLevel] : raw,
      proposed,
      proposed_issues: proposed.length
        ? checkProposed(data, Joi, cast ?? new Set()).map((message) => ({ level: 'error', file, path: message.split(':')[0], message }))
        : [],
    };
  }
}
process.stdout.write(JSON.stringify(report));
