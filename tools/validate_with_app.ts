/*
 * Validates curriculum chapter folders with the LanguaCinema app's own content validator, and
 * checks the curriculum's proposed screen types and fields (tools/proposed_lc_extensions.ts) that
 * the app does not know yet.
 *
 *   cd <LanguaCinema>/server
 *   npx ts-node --transpile-only <curriculum>/tools/validate_with_app.ts <chapter data dir> [--tests <tests.json>]
 *
 * How it works: proposed screens and fields are checked here, then removed from a temporary copy
 * that goes through the real loadContent() — so every other screen gets exactly the
 * app's structure and semantic checks. `--tests` takes {"<screen id>[#turn index]": {"accept": [...],
 * "near": [...], "none": [...], "feedback"?: {"<near answer>": "<expected feedback>"}}} and runs those answers
 * through the app's real matcher (classifyAnswer). `feedback` (optional) also checks WHICH near miss
 * fired, by its feedback text.
 *
 * Passing this is a technical check, not evidence that the lesson teaches well.
 */
import fs from 'fs';
import os from 'os';
import path from 'path';
import { createRequire } from 'module';
import { formMatches } from '../demo/app/src/proposed-screens/formMatching';
import { shortAnswerGuard } from './short_answer_guard';
import { checkProposed, stripProposed } from './proposed_lc_extensions';

const SERVER = process.cwd();
const requireFromServer = createRequire(path.join(SERVER, 'package.json'));
const Joi = requireFromServer('joi');
const { loadContent, formatReport } = requireFromServer('./src/modules/course-content/lcContent.validate.ts');
const { classifyAnswer } = requireFromServer('./src/modules/course-content/answerPattern.ts');

type Rec = Record<string, any>;
const args = process.argv.slice(2);
const dir = path.resolve(args[0] ?? '.');
const testsPath = args.includes('--tests') ? path.resolve(args[args.indexOf('--tests') + 1]) : null;
const problems: string[] = [];

const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
const docs = files.map((f) => ({ f, d: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as Rec }));
const chapter = docs.find((x) => String(x.d.schema_version).startsWith('lc-chapter'))?.d;
const cast = new Set<string>([...(chapter?.characters ?? []).map((c: Rec) => c.id), 'narrator']);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lc-validate-'));
let proposedCount = 0;

for (const { f, d } of docs) {
  if (Array.isArray(d.screens)) {
    problems.push(...checkProposed(d, Joi, cast));
    const { lesson, removed } = stripProposed(d);
    proposedCount += removed.length;
    fs.writeFileSync(path.join(tmp, f), JSON.stringify(lesson));
  } else fs.writeFileSync(path.join(tmp, f), JSON.stringify(d));
}

const report = loadContent([tmp]);
const appText = formatReport(report, tmp);

// Answer tests through the real matcher.
let testsRun = 0;
let guardRun = 0;
let formRun = 0;
if (testsPath) {
  const tests = JSON.parse(fs.readFileSync(testsPath, 'utf8')) as Record<string, { accept?: string[]; near?: string[]; none?: string[]; feedback?: Record<string, string>; guard_reject?: string[]; guard_pass?: string[] }>;
  const screens = new Map<string, Rec>();
  for (const { d } of docs) for (const s of d.screens ?? []) screens.set(s.id, s);
  for (const { d } of docs) for (const sc of d.ai_scenarios ?? []) screens.set(sc.id, sc);
  for (const [key, spec] of Object.entries(tests)) {
    const [id, turnIdx] = key.split('#');
    const s = screens.get(id);
    if (!s) {
      problems.push(`tests: no screen ${id}`);
      continue;
    }
    if (s.type === 'form_completion') {
      const field=s.fields?.find((f:Rec)=>f.id===turnIdx);
      if(!field){problems.push('tests: missing form field '+key);continue;}
      for(const a of spec.accept??[]){formRun++;if(!formMatches(field.kind,a,field.answer))problems.push('form tests: '+key+' should accept '+JSON.stringify(a));}
      for(const a of spec.none??[]){formRun++;if(formMatches(field.kind,a,field.answer))problems.push('form tests: '+key+' should reject '+JSON.stringify(a));}
      if(spec.near?.length)problems.push('form tests: near not supported; use none');
      continue;
    }
    const answerSpec = turnIdx !== undefined ? s.turns[Number(turnIdx)]?.learner : s;
    if (!answerSpec?.accepted) {
      problems.push(`tests: ${key} has no answer spec`);
      continue;
    }
    for (const a of spec.accept ?? []) {
      testsRun++;
      const r = classifyAnswer(a, answerSpec, { language: 'en' });
      if (r.result !== 'accepted') problems.push(`tests: ${key} should accept "${a}" (got ${r.result})`);
    }
    for (const a of spec.near ?? []) {
      testsRun++;
      const r = classifyAnswer(a, answerSpec, { language: 'en' });
      if (r.result !== 'near_miss') problems.push(`tests: ${key} should give targeted feedback for "${a}" (got ${r.result})`);
      else if (spec.feedback?.[a] !== undefined && r.feedback !== spec.feedback[a]) problems.push(`tests: ${key} "${a}" gave "${r.feedback}", expected "${spec.feedback[a]}"`);
    }
    // Preview short-answer guard (tools/short_answer_guard.ts), separate from the app's matcher.
    for (const a of spec.guard_reject ?? []) {
      guardRun++;
      if (!shortAnswerGuard(a)) problems.push(`guard: ${key} should reject "${a}" before matching`);
    }
    for (const a of spec.guard_pass ?? []) {
      guardRun++;
      if (shortAnswerGuard(a)) problems.push(`guard: ${key} should let "${a}" through to the matcher`);
    }
    for (const a of spec.none ?? []) {
      testsRun++;
      const r = classifyAnswer(a, answerSpec, { language: 'en' });
      if (r.result !== 'no_match') problems.push(`tests: ${key} should match nothing for "${a}" (got ${r.result})`);
    }
  }
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log(appText.replace(new RegExp(tmp.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?', 'g'), ''));
console.log(`\nProposed screens/fields checked here: ${proposedCount}; answer tests run (app matcher): ${testsRun}; preview guard tests: ${guardRun}; form field tests: ${formRun}`);
for (const p of problems) console.log('error  ', p);
console.log(problems.length ? `\n${problems.length} problems in proposed screens/tests` : '\nProposed screens and answer tests: clean');
process.exit(problems.length || report.issues.some((i: Rec) => i.level === 'error') ? 1 : 0);
