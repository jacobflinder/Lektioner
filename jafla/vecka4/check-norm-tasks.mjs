import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const base=new URL('./',import.meta.url),ctx=vm.createContext({TextEncoder});
for(const file of ['../vecka3/math.js','arithmetic.js','norm-tasks.js','data.js'])
 vm.runInContext(fs.readFileSync(new URL(file,base),'utf8'),ctx,{filename:file});
const engine=vm.runInContext('createWeek4Engine()',ctx),norm=ctx.J15NormTasks;
let cases=0;
for(const lesson of norm.lessons)for(let topic=0;topic<lesson.topics.length;topic++){
 const prompts=new Set();
 for(let serial=0;serial<12;serial++){
  const q=norm.task(lesson.id,topic,serial);
  assert(q?.prompt&&q.hint&&q.steps.length&&q.figure.includes('<svg'),lesson.id+'/'+topic);
  assert(q.steps.every(s=>s.title&&s.text));
  assert(!q.prompt.includes('undefined'));
  prompts.add(q.prompt);
  if(q.options)assert(q.correct>=0&&q.correct<q.options.length);
  else{
   assert.equal(engine.assess(q,q.expected).status,'correct',lesson.id+'/'+topic+': '+q.expected);
   assert.notEqual(engine.assess(q,'987654321').status,'correct');
   assert.equal(engine.assess(q,'console.log(1)').status,'unsupported');
   assert(engine.previewAnswer(q,q.expected));
  }
  cases++;
 }
}
assert.equal(norm.lessons.length,8);
assert.equal(norm.task('live-norm-newton3',0,0).expected,'12');
assert.equal(norm.task('live-norm-varme',2,0).expected,'25200');
assert.equal(norm.task('live-norm-klang',1,0).expected,'600');
assert.equal(norm.task('live-norm-emrakna',0,0).expected,'0.00012');
assert.equal(engine.assess(norm.task('live-norm-trigverk',0,0),'60').status,'correct');
assert.equal(engine.assess(norm.task('live-norm-enhetscirkel',3,0),'1/3').status,'correct');
console.log('PASS',cases,'normvarianter med figurer, matematikfält och svarskontroll');
