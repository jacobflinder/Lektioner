'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const p='fy2/planering/planering-data.json',before=JSON.parse(execFileSync('git',['show','4f1aabd0fcd79bb75eabffaf8e830554b9440623:'+p],{encoding:'utf8'})),after=JSON.parse(fs.readFileSync(p,'utf8'));
const ledger=require('../../granskning/mathml-del-22e-fy2-ledger.json');
const decode=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&amp;/g,'&');
function normalize(s){return s.replace(/<math display="inline" data-del22e-inline="" aria-label="([^"]+)">[\s\S]*?<\/math>/g,(_,label)=>decode(label)).replace(/<mi mathvariant="normal">(sin|cos|tan|arcsin|arctan)<\/mi>/g,'<mi>$1</mi>');}
for(const e of ledger){const t=after.review_groups[e.group].topics[e.i],o=before.review_groups[e.group].topics[e.i];if(e.kind==='body'){assert.equal(t.body,e.after);assert.equal(o.body,e.before);assert.equal(normalize(t.body),normalize(o.body),e.group+':'+e.i);t.body=o.body;}else{assert.equal(t.description_math,e.after);assert.equal(o.description,e.before);assert.equal(normalize(t.description_math),o.description);delete t.description_math;}}
const week35Index=before.weeks.findIndex(week=>week.year===2026&&week.week===35);
assert.ok(week35Index>=0,'Week 35 exists in the review baseline');
const originalWeek35=before.weeks[week35Index];
assert.equal(originalWeek35.items.length,2);
assert.equal(originalWeek35.items[0].title,'Räkning av läxan och cirkulär centralrörelse');
assert.equal(originalWeek35.items[1].title,'Cirkulär centralrörelse fortsätter – Nisse-blad');
assert.ok(originalWeek35.items.every(item=>!item.links),'Original week 35 only had Teams entries');
const { note: originalNote, ...secondItem }=originalWeek35.items[1];
assert.equal(originalNote,'Fortsättning med fler uppgifter.');
const releasedWeek35={
 ...originalWeek35,
 items:[
  {...originalWeek35.items[0],title:'Cirkulär centralrörelse',tasks:'101, 103, 106, 108–112 och 114',links:[['Öppna lektionen','kapitel-1/cirkular-centralrorelse/']]},
  {...secondItem,tasks:'102, 104–105, 107, 109, 113 och 115–117',links:[['Öppna lektionen','kapitel-1/fortsatt-cirkular-centralrorelse/']]},
 ],
};
assert.deepEqual(after.weeks[week35Index],releasedWeek35,'Only the approved chapter 1 title, links and book assignments change in week 35');
before.weeks[week35Index]=releasedWeek35;
const week36Index=before.weeks.findIndex(week=>week.year===2026&&week.week===36);
assert.ok(week36Index>=0,'Week 36 exists in the review baseline');
const originalWeek36=before.weeks[week36Index];
const releasedWeek36={
 ...originalWeek36,
 items:[
  {...originalWeek36.items[0],tasks:'Läxa 118–125',links:[['Öppna lektionen','kapitel-1/gravitation-och-keplers-lagar/']]},
  {...originalWeek36.items[1],tasks:'Läxa 121–125',links:[['Öppna lektionen','kapitel-1/gravitation-och-keplers-lagar-fortsatter/']]},
 ],
};
assert.deepEqual(after.weeks[week36Index],releasedWeek36,'Week 36 includes only the approved release and book assignments');
before.weeks[week36Index]=releasedWeek36;
const week37Index=before.weeks.findIndex(week=>week.year===2026&&week.week===37);
assert.ok(week37Index>=0,'Week 37 exists in the review baseline');
const originalWeek37=before.weeks[week37Index];
const releasedWeek37={
 ...originalWeek37,
 items:[
  {...originalWeek37.items[0],tasks:'Läxa 126, 128, 132, 135 och 137',links:[['Öppna lektionen','kapitel-1/vertikalt-och-horisontellt-kast/']]},
  {...originalWeek37.items[1],tasks:'Läxa 127, 129–131, 133–134 och 136',links:[['Öppna lektionen','kapitel-1/snett-kast/']]},
 ],
};
assert.deepEqual(after.weeks[week37Index],releasedWeek37,'Week 37 includes only the approved release and book assignments');
before.weeks[week37Index]=releasedWeek37;
const week38Index=before.weeks.findIndex(week=>week.year===2026&&week.week===38);
assert.ok(week38Index>=0,'Week 38 exists in the review baseline');
const originalWeek38=before.weeks[week38Index];
const releasedWeek38={
 ...originalWeek38,
 items:[
  {...originalWeek38.items[0],tasks:'Repetition 126, 127, 129 och 134 a',links:[['Öppna lektionen','kapitel-1/traffa-hinken/']]},
  {...originalWeek38.items[1],note:"Börja med hinkförsöket. Använd gruppens beräkning från föregående pass. Därefter veckokoll om kast."},
 ],
};
assert.deepEqual(after.weeks[week38Index],releasedWeek38,'Week 38 links the planning lesson and records the existing attempt before the weekly check');
before.weeks[week38Index]=releasedWeek38;
const week39Index=before.weeks.findIndex(week=>week.year===2026&&week.week===39);
assert.ok(week39Index>=0,'Week 39 exists in the review baseline');
const originalWeek39=before.weeks[week39Index];
const releasedWeek39={
 ...originalWeek39,
 items:[
  {...originalWeek39.items[0],tasks:'Läxa 138–145',links:[['Öppna lektionen','kapitel-2/hookes-lag/']]},
  {...originalWeek39.items[1],tasks:'Läxa 146–153',links:[['Öppna lektionen','kapitel-2/harmoniska-svangningar-introduktion/']]},
 ],
};
assert.deepEqual(after.weeks[week39Index],releasedWeek39,'Week 39 gets current book numbers and the two lesson links');
before.weeks[week39Index]=releasedWeek39;
const week40Index=before.weeks.findIndex(week=>week.year===2026&&week.week===40);
assert.ok(week40Index>=0,'Week 40 exists in the review baseline');
const originalWeek40=before.weeks[week40Index];
assert.equal(originalWeek40.items.length,3);
assert.equal(originalWeek40.items[0].title,'Harmoniska svängningar fortsätter');
assert.equal(originalWeek40.items[1].title,'Stationslaboration: pendlar och resonans');
assert.equal(originalWeek40.items[1].pages,'70–74');
assert.equal(originalWeek40.items[1].tasks,'Läxa 218–229');
const {pages:obsoletePages,...secondLesson}=originalWeek40.items[1];
const releasedWeek40={
 ...originalWeek40,
 items:[
  {...originalWeek40.items[0],tasks:'Läxa 154–163',links:[['Öppna lektionen','kapitel-2/harmoniska-svangningar-fortsattning/']]},
  {...secondLesson,title:'Pendlar och resonans',tasks:'Läxa 164–169',links:[['Öppna lektionen','kapitel-2/pendlar-och-resonans/']]},
  originalWeek40.items[2],
 ],
};
assert.deepEqual(after.weeks[week40Index],releasedWeek40,'Week 40 replaces old page/task references with the approved lessons and current book tasks');
before.weeks[week40Index]=releasedWeek40;
const week41Index=before.weeks.findIndex(week=>week.year===2026&&week.week===41);
assert.ok(week41Index>=0,'Week 41 exists in the review baseline');
const originalWeek41=before.weeks[week41Index];
assert.equal(originalWeek41.items.length,2);
assert.equal(originalWeek41.items[0].title,'Vågrörelser och stående våg i sträng');
assert.equal(originalWeek41.items[1].title,'Ljudvågor och stående våg i pipa');
const releasedWeek41={
 ...originalWeek41,
 items:[
  {...originalWeek41.items[0],tasks:'Läxa 207–214',links:[['Öppna lektionen','kapitel-2/vagrorelser-och-staende-vag-i-strang/']]},
  {...originalWeek41.items[1],tasks:'Läxa 215–216 och 219–223',links:[['Öppna lektionen','kapitel-2/ljudvagor-och-staende-vag-i-pipa/']]},
 ],
};
assert.deepEqual(after.weeks[week41Index],releasedWeek41,'Week 41 links the approved wave lessons and current book tasks');
before.weeks[week41Index]=releasedWeek41;
assert.deepEqual(after,before,'All other source data unchanged');
console.log('PASS',ledger.length,'source entries, all original weeks, review topics and original SVG');
