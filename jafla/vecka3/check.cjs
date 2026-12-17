const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(__dirname+'/math.js','utf8')+fs.readFileSync(__dirname+'/data.js','utf8')+';globalThis.bank=V3;globalThis.generate=task;globalThis.engine=createJafla15()',ctx);
let count=0;
for(const lesson of ctx.bank)for(let topic=0;topic<lesson.topics.length;topic++)for(let serial=0;serial<4;serial++){
 const q=ctx.generate(lesson.id,topic,serial);assert(q.prompt&&q.steps.length,lesson.id+' '+topic);
 if(q.options){assert(q.correct>=0&&q.correct<q.options.length);continue}
 if(q.pairExpected)q.pairAngles=q.pairExpected;
 const correct=q.pairAngles?q.pairAngles.join(';'):q.expected;
 assert.equal(ctx.engine.assess(q,correct).status,'correct',lesson.id+topic+' '+correct);
 assert.equal(ctx.engine.assess(q,'console.log(1)').status,'unsupported');
 assert.notEqual(ctx.engine.assess(q,q.pairAngles?'0;0':'987654').status,'correct');
 if(q.pairAngles){assert.notEqual(ctx.engine.assess(q,String(q.pairAngles[0])).status,'correct');assert.notEqual(ctx.engine.assess(q,q.pairAngles[0]+';'+q.pairAngles[0]).status,'correct')}
 if(q.checkpoint){assert.equal(ctx.engine.assess({...q,pairAngles:null,expected:q.checkpoint.expected},q.checkpoint.expected).status,'correct')}
 count++;
}
// Independent reference calculations, not expected-string round trips.
for(let serial=0;serial<4;serial++){
 const k=serial+2;
 for(const [id,t,value] of [['dos',0,.01*k],['dos',1,20*k],['dos',2,.4*k],['dos',3,3*k],['materia',1,.25],['materia',2,2**(-k)],['area',0,2*k],['area',3,2*k],['induktion',0,k*.001],['induktion',1,-k*.1],['induktion',3,k*.2],['lada',0,2],['lada',1,4],['val',0,6*k],['val',1,k+3],['val',2,k+8],['val',3,1/3]]){
 const q=ctx.generate(id,t,serial);assert(Math.abs(ctx.engine.val(ctx.engine.parse(q.expected))-value)<1e-10,id+' reference');
 }
}
console.log('PASS',count,'numeric and angle cases; independent reference values and rejected unsupported input');
