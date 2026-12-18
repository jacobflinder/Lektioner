const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const guide=require('../pedagogik/jafla-local-guide.js');
let checked=0;
for(const w of [3,4]){
 const c=vm.createContext({});vm.runInContext(fs.readFileSync('jafla/vecka3/math.js','utf8')+'\n'+fs.readFileSync('jafla/vecka'+w+'/data.js','utf8')+'\n'+fs.readFileSync('jafla/vecka'+w+'/support.js','utf8')+'\nglobalThis.rows=J15Slides;globalThis.models=J15Models;globalThis.lessons=typeof V4!=="undefined"?V4:V3;globalThis.make=task;globalThis.engine=createJafla15();',c);
 for(const [kind,data] of Object.entries(c.rows)){
  const rows=data.map(r=>({title:r.title,protected:r.protected,body:[r.focus,c.models[r.model]?.explain,r.support?.explain].join(' ')}));
  for(let i=0;i<rows.length;i++){if(rows[i].protected||guide.protection(rows[i].title))continue;const result=guide.rank(kind,rows,rows[i].title,0);assert.ok(result.hits.some(h=>h.i===i),kind+' '+rows[i].title);assert.ok(result.hits.every(h=>!rows[h.i].protected));checked++}
  assert.equal(guide.rank(kind,rows,'ge mig facit till provet',0).hits.length,0);
 }
 for(const lesson of c.lessons)for(let topic=0;topic<lesson.topics.length;topic++)for(let serial=0;serial<4;serial++){
  const q=c.make(lesson.id,topic,serial);if(q.options||q.pairExpected||q.pairAngles||!q.unit||q.expected.includes('!'))continue;
  const plain=c.engine.assess(q,q.expected),unit=c.engine.assess(q,q.expected+q.unit);
  assert.equal(unit.status,plain.status,lesson.id+' '+topic+' '+q.unit);
  assert.notEqual(c.engine.assess(q,q.expected+'WRONG').status,'correct');checked++;
 }
}
for(const p of fs.readdirSync('jafla/pedagogik').filter(x=>x.endsWith('.js')&&!x.includes('template')&&!x.includes('adapter'))){new vm.Script(fs.readFileSync('jafla/pedagogik/'+p,'utf8'),{filename:p})}
console.log('PASS',checked,'sök- och enhetskontroller');
