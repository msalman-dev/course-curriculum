/*
 * Validates curriculum chapter folders with the LanguaCinema app's own content validator, and
 * checks the proposed screen types (reply_choice, open_response, dialogue.listen_first) that the
 * app does not know yet.
 *
 *   cd <LanguaCinema>/server
 *   npx ts-node --transpile-only <curriculum>/tools/validate_with_app.ts <chapter data dir> [--tests <tests.json>]
 *
 * How it works: proposed screens are checked here, then removed (and listen_first stripped) from a
 * temporary copy that goes through the real loadContent() — so every other screen gets exactly the
 * app's structure and semantic checks. `--tests` takes {"<screen id>[#turn index]": {"accept": [...],
 * "near": [...]}} and runs those answers through the app's real matcher (classifyAnswer).
 *
 * Passing this is a technical check, not evidence that the lesson teaches well.
 */
import fs from 'fs';
import os from 'os';
import path from 'path';
import { createRequire } from 'module';

const SERVER = process.cwd();
const requireFromServer = createRequire(path.join(SERVER, 'package.json'));
const Joi = requireFromServer('joi');
const { loadContent, formatReport } = requireFromServer('./src/modules/course-content/lcContent.validate.ts');
const { classifyAnswer, modelAnswers, matchPattern } = requireFromServer('./src/modules/course-content/answerPattern.ts');

const PROPOSED = new Set(['reply_choice', 'open_response']);

const text = Joi.string().trim().min(1);
const speaker = Joi.string().pattern(/^[a-z][a-z0-9_]*$/);
const audio = Joi.object({ text: text.required(), speaker: speaker.required() });
const charTurn = Joi.object({ speaker: speaker.required(), text: text.required(), audio: audio.required() });
const common = {
  id: Joi.string().required(), type: Joi.string().required(), activity_type: Joi.string().pattern(/^AT-\d{2}$/).allow(null).required(),
  support_level: Joi.string().allow(null).required(), scored: Joi.boolean().required(), critical: Joi.boolean().required(), cta: text.required(), authoring_note: text,
};
const SCHEMAS: Record<string, any> = {
  reply_choice: Joi.object({
    ...common, title: text.allow(null).required(), context: text.allow(null).required(), turn: charTurn.required(), prompt: text.required(),
    options: Joi.array().items(Joi.object({ text: text.required(), correct: Joi.boolean().required(), feedback: text.required(), reply: charTurn })).min(2).max(4).required(),
  }),
  open_response: Joi.object({
    ...common, title: text.required(), prompt: text.required(), situation: text.allow(null).required(),
    support: Joi.object({ kind: Joi.string().valid('frame', 'keywords').required(), text: text.required() }).allow(null).required(),
    allow_speech: Joi.boolean().required(),
    watch_for: Joi.array().items(Joi.object({ pattern: text.required(), feedback: text.required() })).required(),
    checklist: Joi.array().items(text).max(5).required(),
    model: Joi.object({ text: text.required(), audio: audio.required() }).required(),
    feedback_done: text.required(),
  }),
};

type Rec = Record<string, any>;
const args = process.argv.slice(2);
const dir = path.resolve(args[0] ?? '.');
const testsPath = args.includes('--tests') ? path.resolve(args[args.indexOf('--tests') + 1]) : null;
const problems: string[] = [];
const warnings: string[] = [];

const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
const docs = files.map((f) => ({ f, d: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as Rec }));
const chapter = docs.find((x) => String(x.d.schema_version).startsWith('lc-chapter'))?.d;
const cast = new Set<string>([...(chapter?.characters ?? []).map((c: Rec) => c.id), 'narrator']);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lc-validate-'));
let proposedCount = 0;

const checkTurn = (t: Rec, where: string) => {
  if (!cast.has(t.speaker)) problems.push(`${where}: unknown speaker "${t.speaker}"`);
  if (t.audio && t.audio.speaker !== t.speaker) problems.push(`${where}: audio speaker differs`);
};

for (const { f, d } of docs) {
  if (Array.isArray(d.screens)) {
    const kept: Rec[] = [];
    for (const s of d.screens as Rec[]) {
      if (s.type === 'dialogue' && 'listen_first' in s) {
        if (typeof s.listen_first !== 'boolean') problems.push(`${s.id}: listen_first must be boolean`);
        const { listen_first: _drop, ...rest } = s;
        kept.push(rest);
        proposedCount++;
        continue;
      }
      if (!PROPOSED.has(s.type)) {
        kept.push(s);
        continue;
      }
      proposedCount++;
      const { error } = SCHEMAS[s.type].validate(s, { abortEarly: false, convert: false });
      for (const e of error?.details ?? []) problems.push(`${s.id} (${s.type}): ${e.message}`);
      if (!s.id.startsWith(`${d.id}-S`)) problems.push(`${s.id}: id must start with ${d.id}-S`);
      if (s.type === 'reply_choice') {
        checkTurn(s.turn, `${s.id}.turn`);
        if (!s.options.some((o: Rec) => o.correct)) problems.push(`${s.id}: no correct option`);
        s.options.forEach((o: Rec, i: number) => o.reply && checkTurn(o.reply, `${s.id}.options[${i}].reply`));
      }
      if (s.type === 'open_response') {
        if (!cast.has(s.model.audio.speaker)) problems.push(`${s.id}.model: unknown speaker`);
        s.watch_for.forEach((w: Rec, i: number) => {
          try {
            new RegExp(w.pattern, 'i');
          } catch (e) {
            problems.push(`${s.id}.watch_for[${i}]: bad RegExp (${(e as Error).message})`);
          }
          // A tip must never fire on the model answer it recommends.
          if (new RegExp(w.pattern, 'i').test(s.model.text)) problems.push(`${s.id}.watch_for[${i}] fires on the model answer`);
        });
      }
    }
    d.screens = kept;
  }
  fs.writeFileSync(path.join(tmp, f), JSON.stringify(d));
}

const report = loadContent([tmp]);
const appText = formatReport(report, tmp);

// Answer tests through the real matcher.
let testsRun = 0;
if (testsPath) {
  const tests = JSON.parse(fs.readFileSync(testsPath, 'utf8')) as Record<string, { accept?: string[]; near?: string[] }>;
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
    }
  }
}

// reply_choice/open_response model answers in bold feedback are explanations, not typed answers,
// so they are not cross-checked. Everything else: the app validator above.
void modelAnswers;
void matchPattern;
fs.rmSync(tmp, { recursive: true, force: true });
console.log(appText.replace(new RegExp(tmp.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?', 'g'), ''));
console.log(`\nProposed-type screens checked here: ${proposedCount}; answer tests run: ${testsRun}`);
for (const w of warnings) console.log('warning', w);
for (const p of problems) console.log('error  ', p);
console.log(problems.length ? `\n${problems.length} problems in proposed screens/tests` : '\nProposed screens and answer tests: clean');
process.exit(problems.length || report.issues.some((i: Rec) => i.level === 'error') ? 1 : 0);
