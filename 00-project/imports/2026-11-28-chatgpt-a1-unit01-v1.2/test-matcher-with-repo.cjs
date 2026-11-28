// Run from the repository server directory with ts-node/register/transpile-only.
// Uses the actual shared matcher re-export, not a copied approximation.
const fs=require('node:fs'),path=require('node:path');
const root=process.argv[2];
if(!root) throw Error('Pass the pilot package root');
const {classifyAnswer}=require(path.resolve(process.cwd(),'src/modules/course-content/answerPattern.ts'));
const byId=new Map();
for (const n of [1,2]) {
 const f=path.join(root,'pilots','ch0'+n,`a1_ch${n}_lesson_01.json`);
 for (const s of JSON.parse(fs.readFileSync(f,'utf8')).screens) {
  if(s.accepted) byId.set(s.id,s);
  for(const [i,t] of (s.turns||[]).entries()) if(t.learner) byId.set(`${s.id}:turn${i}`,t.learner);
 }
}
const tests=JSON.parse(fs.readFileSync(path.join(root,'ANSWER_REGRESSION_CASES.json'),'utf8'));
let failed=0;
for (const c of tests) {
 const spec=byId.get(c.screen_or_turn); if(!spec) throw Error('Unknown test ID '+c.screen_or_turn);
 const actual=classifyAnswer(c.input,spec,{language:'en',contractionSensitive:spec.contraction_sensitive===true}).result;
 const pass=actual===c.expected;
 if(!pass)failed++;
 console.log(`${pass?'PASS':'FAIL'} ${c.screen_or_turn}: ${JSON.stringify(c.input)} => ${actual} (expected ${c.expected})${c.note?' | '+c.note:''}`);
}
console.log(`${tests.length-failed}/${tests.length} cases matched expectations; 2 cases document known slot false accepts.`);
if(failed)process.exitCode=1;
