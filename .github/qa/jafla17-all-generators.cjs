const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
function context(files){
 const ctx=vm.createContext({});
 for(const f of files)vm.runInContext(read(f),ctx,{filename:f});
 return ctx;
}
function mathStructure(html){
 for(const match of String(html||'').matchAll(/<math\b[^>]*>[\s\S]*?<\/math>/g)){
  const stack=[];
  for(const token of match[0].matchAll(/<(\/?)([a-z][\w-]*)\b[^>]*>/gi)){
   const [,close,tag]=token;
   if(close){
    const node=stack.pop();assert.equal(node?.tag,tag,match[0]);
    const arity={mfrac:2,msup:2,msub:2,msubsup:3,mroot:2}[tag];
    if(arity)assert.equal(node.children,arity,match[0]);
   }else{
    if(stack.length)stack.at(-1).children++;
    if(!token[0].endsWith('/>'))stack.push({tag,children:0});
   }
  }
  assert.equal(stack.length,0,match[0]);
 }
}
let generated=0;
for(const file of ['jafla/pedagogik/jafla15-runtime.js','jafla/vecka3/math.js','jafla/pedagogik/jafla17-runtime.generated.js']){
 const ctx=context([file]);const J=vm.runInContext('createJafla15()',ctx);
 for(const [kind,map] of Object.entries(J.map))for(const slide of Object.keys(map).map(Number))
 for(let seed=0;seed<12;seed++)for(let level=0;level<3;level++){
  const q=J.make(kind,slide,seed,level),name=[file,kind,slide,seed,level].join('/');
  assert.equal(J.assess(q,q.expected).status,'correct',name);
  if(!q.pairAngles)for(const e of q.errors)assert.notEqual(J.assess(q,e.value).status,'correct',name+' '+e.value);
  for(const step of q.steps)mathStructure(step.body);
  for(const cp of J.diagnose(q,kind,slide,seed,level))if(cp.type==='number')
   assert.equal(J.checkCheckpoint(cp,cp.expected),'correct',name);
  if(q.id==='neutron'){
   const [,a,z]=q.prompt.match(/masstalet (\d+) och atomnumret (\d+)/);
   assert.equal(J.val(J.parse(q.expected)),Number(a)-Number(z),name);
  }
  if(q.id==='flux'){
   const [,d,t,n]=q.prompt.match(/med ([−\d,]+) mWb på ([\d,]+) s. Spolen har (\d+) varv/);
   const num=x=>Number(x.replace('−','-').replace(',','.'));
   assert.ok(Math.abs(J.val(J.parse(q.expected))+num(n)*num(d)*.001/num(t))<1e-8,name);
  }
  generated++;
 }
 for(const [raw,value] of [['1 000',1000],['1\u00a0000',1000],['2e-27',2e-27],['10^(-27)',1e-27]])
  assert.equal(J.val(J.parse(raw)),value,raw);
 assert.equal(J.assess({expected:'1000',unit:'',exact:true,errors:[]},'1000 cm³').status,'unsupported');
 assert.match(J.preview('2 m/s²','m/s²'),/<mfrac>/);
}
const ctx=context(['jafla/vecka3/math.js','jafla/vecka4/arithmetic.js','jafla/vecka4/norm-tasks.js']);
const E=vm.runInContext('createWeek4Engine()',ctx),N=ctx.J15NormTasks;
let norm=0;
for(const lesson of N.lessons)for(let topic=0;topic<lesson.topics.length;topic++)for(let seed=0;seed<12;seed++){
 const q=N.task(lesson.id,topic,seed),name=[lesson.id,topic,seed].join('/');
 assert.ok(q&&!/NaN|undefined|Infinity/.test(JSON.stringify(q)),name);
 if(!q.options)assert.equal(E.assess(q,q.expected).status,'correct',name);
 for(const step of q.steps)mathStructure(step.math);
 if(q.checkpoint)assert.equal(E.assess({...q,pairAngles:null,unit:q.checkpoint.unit||'',exact:true,expected:q.checkpoint.expected,errors:[]},q.checkpoint.expected).status,'correct',name);
 norm++;
}
assert.match(N.task('live-norm-klang',2,1).steps.at(-1).math,/<mfrac>/);
assert.match(N.task('live-norm-emrakna',3,0).steps.at(-1).math,/<msup>/);
// For upward current and a field into the page, I × B points left.
const upward=N.task('live-norm-emdemo',1,0),reversed=N.task('live-norm-emdemo',3,0);
assert.equal(upward.options[upward.correct],'Åt vänster');
assert.equal(reversed.options[reversed.correct],'Åt höger');
assert.match(upward.figure,/Ström uppåt ger kraft åt vänster/);
console.log('PASS '+generated+' gemensamma generatorfall och '+norm+' normfall med svar, mellanled och MathML');
