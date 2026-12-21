import assert from 'node:assert/strict';
import fs from 'node:fs';

globalThis.J15LiveSlides={};
await import('./live-lessons-pask.js');
for(const file of ['ma4','ma5','fy2'])await import(`./live-lessons-pask-${file}.js`);

const lessons=[
 ['ma4/kapitel-1/trigonometri-och-trianglar','live-ma4-trianglar'],
 ['ma4/kapitel-1/enhetscirkeln','live-ma4-enhetscirkeln'],
 ['ma4/kapitel-1/trigonometriska-ekvationer','live-ma4-trigekvationer'],
 ['ma4/kapitel-1/enhetscirkeln-symmetrier','live-ma4-symmetrier'],
 ['ma4/kapitel-1/trigonometriska-ettan','live-ma4-ettan'],
 ['ma4/kapitel-1/additions-och-subtraktionsformler','live-ma4-additionsformler'],
 ['ma4/kapitel-1/formler-for-dubbla-vinkeln','live-ma4-dubbla-vinkeln'],
 ['ma4/kapitel-1/ekvationer-och-formler','live-ma4-formler'],
 ['ma5/kapitel-2/talfoljder/inledning','live-ma5-talfoljd-intro'],
 ['ma5/kapitel-2/talfoljder/rekursionsformler','live-ma5-rekursion'],
 ['ma5/kapitel-2/talfoljder/aritmetiska','live-ma5-aritmetisk'],
 ['ma5/kapitel-2/talfoljder/geometriska','live-ma5-geometrisk'],
 ['ma5/kapitel-2/talfoljder/tillampningar','live-ma5-tillampningar'],
 ['ma5/kapitel-2/bevis/direkta','live-ma5-direkta-bevis'],
 ['ma5/kapitel-2/bevis/indirekta','live-ma5-indirekta-bevis'],
 ['ma5/kapitel-2/bevis/induktion','live-ma5-induktion'],
 ['fy2/kapitel-4/temperaturstralning','live-fy2-temperaturstralning'],
 ['fy2/kapitel-4/fotoelektrisk-effekt','live-fy2-fotoelektrisk'],
 ['fy2/kapitel-4/compton-parbildning-annihilation','live-fy2-compton']
];
const decode=s=>s.replace(/<[^>]*>/g,' ').replace(/&nbsp;|&#160;/g,' ').replace(/&amp;/g,'&').replace(/&ndash;/g,'–').replace(/&mdash;/g,'—').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
function sourceTitles(path){
 const html=fs.readFileSync(path+'/index.html','utf8');
 return [...html.matchAll(/<section\b[^>]*class="[^"]*\bslide\b[^"]*"[\s\S]*?<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/g)].map(m=>decode(m[1]));
}
const protectedTitle=t=>t==='Socrative'||t==='Visa vad du kan'||t==='Avslutning'||/^Stäm av |^Kontrollera vad du kan/.test(t);
const workTitle=t=>t==='Arbeta i boken'||t==='Eget arbete i NOKflex'||t==='Eget arbete'||t==='Arbeta vidare'||t==='Undersök bokens frågor';
let slideTotal=0;
let questionTotal=0;
let stepTotal=0;
assert.equal(lessons.length,19);
for(const [path,id] of lessons){
 const rows=globalThis.J15LiveSlides[id],titles=sourceTitles(path);
 assert.ok(Array.isArray(rows),`Missing fixed Jafla rows for ${path}`);
 assert.deepEqual(rows.map(r=>r.title),titles,`Slide count/order/title mismatch for ${path}`);
 for(const row of rows){
  slideTotal++;
  assert.equal(row.questions.length,workTitle(row.title)?2:1,`Question-bank count mismatch at ${path} · ${row.title}`);
  questionTotal+=row.questions.length;
  stepTotal+=row.questions.reduce((n,q)=>n+q.steps.length,0);
  assert.equal(row.protected,protectedTitle(row.title),`Attempt protection mismatch at ${path} · ${row.title}`);
  assert.ok(row.questions.every(q=>q.prompt.length>10&&q.steps.length===3&&q.steps.every(s=>s.trim().length>0)),`Incomplete fixed question at ${path} · ${row.title}`);
  if(workTitle(row.title)){
   assert.ok(row.workLabel&&row.worked?.steps.length===3,`Missing independent stepwise work example at ${path} · ${row.title}`);
   assert.equal(row.worked.requiresAttempt,false,`Own-number example must be usable in ordinary work at ${path} · ${row.title}`);
  }
  if(protectedTitle(row.title))assert.ok(row.questions.every(q=>q.requiresAttempt)&&!row.workLabel,`Assessment/Socrative answer exposed at ${path} · ${row.title}`);
 }
}
assert.equal(slideTotal,187);
assert.equal(questionTotal,207);
assert.equal(stepTotal,621);
console.log(`PASS Easter Jafla data: ${lessons.length} lessons, ${slideTotal} mapped slides, ${questionTotal} fixed questions, ${stepTotal} stepwise solution stages, own-number work examples, protected Socrative and self-check slides`);
