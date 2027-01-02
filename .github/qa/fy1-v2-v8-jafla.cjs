'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const guide=require('../../jafla/pedagogik/jafla-local-guide.js');
const support=require('../../jafla/pedagogik/fy1-question-support.js');
const rows=Array.from({length:18},(_,i)=>({title:'Bild '+(i+1),protected:false,body:''}));
const cases=[
 ['nuclear','Varför minskar atomnumret vid beta plus?',4],
 ['nuclear','Varför ökar atomnumret vid beta minus?',4],['decay','Gjorde vi fel om 13 tärningar blev kvar?',2],
 ['materia','Betyder 50 Bq att vi hör 50 klick varje sekund?',6],['dos','Varför delar vi med massan?',5],
 ['fusion','Hur kan kedjan vara oförändrad?',4],['medical','Varför vet vi inte exakt var det hände vid PET?',6],
 ['live-vt27-fy1-kapitel-2-matnoggrannhet','Varför är ena punkten tom?',3],
 ['live-vt27-fy1-kapitel-2-storheter-och-enheter','Hur märker jag att jag vänt på divisionen?',5],
 ['live-vt27-fy1-kapitel-3-hastighet','Varför delar vi med 3,6 när vi går från km/h till m/s?',1],
 ['live-vt27-fy1-kapitel-3-hastighet','Varifrån kommer 3,6?',1],
 ['live-vt27-fy1-kapitel-3-s-t-graf','Står jag vid noll när linjen är vågrät?',2],
 ['live-vt27-fy1-kapitel-3-acceleration','Är hastigheten negativ när jag bromsar?',5],
 ['live-vt27-fy1-kapitel-3-v-t-och-a-t-grafer','Varför blir det meter av en area?',4],
 ['live-vt27-fy1-kapitel-3-konstant-acceleration','Var kommer halvan ifrån?',3],
 ['live-vt27-fy1-kapitel-4-newtons-forsta-lag','Hur kan klossen röra sig när summan är noll?',4],
 ['newton','Varför får jag inte använda dragkraften direkt?',3],
 ['live-norm-newton3','Varför tar krafterna inte ut varandra?',2]
];
for(const [id,q,slide] of cases){
 const hit=support.find(id,guide.fold(q),rows);assert.equal(hit?.[0],slide,id+' '+q);
 assert.equal(hit[4].length,3); assert(hit[4].every(x=>x.length>15));
 assert(!support.find(id,guide.fold(q),rows.map((r,i)=>({...r,protected:i===slide-1}))),id+' protected');
 assert(!support.find(id,'vad kostar en cykel',rows),id+' unrelated');
}
assert.equal(support.find('live-vt27-fy1-kapitel-3-hastighet',guide.fold('Varför multiplicerar vi från m/s till km/h?'),rows)[3],'Omvandla till kilometer per timme');
assert(!support.find('exact','3 6',rows));
let authored=0;
for(const [kind,cards] of Object.entries(support.cards))for(const card of cards){
 assert.equal(support.find(kind,guide.fold(card[1]),rows)?.[3],card[3],kind+' exact authored question');authored++;
}
assert.equal(authored,26);
assert.equal(support.find('nuclear',guide.fold('Vad är skillnaden mellan beta plus och beta minus?'),rows),null,'ambiguous question must not receive only one decay type');
const mf=support.math('Masskillnad och frigjord energi',2);assert(mf.includes('0,003510')&&mf.includes('3,27'));assert(Math.abs(2*2.014102-(3.016029+1.008665)-0.003510)<1e-10);
const net=support.math('Resultanten före kraftlagen',2);assert(net.includes('106')&&net.includes('130')&&net.includes('0,82'));assert.equal(Math.round((350-244)/130*100)/100,0.82);
assert(support.math('Rektangel och triangel',2).includes('<msup>'));
console.log('PASS 26 exakta frågekort, dubbelträff och oberoende numeriska exempel');

assert.equal(support.find('nuclear',guide.fold('Varför minskar atomnumret vid beta plus?'),rows)[3],'Laddningen vid beta plus');
const conversion=support.math('Omvandla hastigheten',0);assert(conversion.includes('<mfrac>')&&conversion.includes('36 000')&&conversion.includes('3 600'));
const speed=fs.readFileSync('fy1/kapitel-3/rorelse.js','utf8');
assert(speed.includes("const speed = m + content.o('/')")&&speed.includes("acceleration = m + content.o('/')"));
console.log('PASS '+cases.length+' lokala frågor, skyddade bilder, orelaterade frågor, MathML och enheter');

const vm=require('node:vm');
const engine=vm.runInNewContext(fs.readFileSync('jafla/pedagogik/jafla15-runtime.js','utf8')+'\ncreateJafla15()');
let variants=0;
for(const cards of Object.values(support.cards))for(const c of cards)for(let k=0;k<12;k++)for(let level=0;level<3;level++){
 const q=support.makePractice(c[3],k,level);assert(q,c[3]);for(let step=0;step<3;step++)assert(support.figure(c[3],step).includes('<svg'),c[3]);
 if(q.options){assert(q.correct>=0&&q.correct<q.options.length&&q.why,c[3]); assert.equal(q.hints.length,q.options.length,c[3]); assert.equal(q.hints[q.correct],'',c[3]); const wrong=q.hints.filter((_,i)=>i!==q.correct); assert(wrong.every(x=>x.length>25)&&new Set(wrong).size===wrong.length,c[3]+' individualized distractors');}else{assert.equal(engine.assess(q,q.expected).status,'correct',c[3]);for(const e of q.errors)assert.notEqual(engine.assess(q,e.value).status,'correct',c[3]);for(const step of q.steps)assert(step.math.includes('<math'),c[3]);}
 variants++;
}
for(const [title,answer] of [['Omvandla hastigheten','Dividera med 3,6'],['Omvandla till kilometer per timme','Multiplicera med 3,6'],['Bestäm den okända partikeln','X: neutron'],['Tre halveringstider','>300<'],['Area under hastighetsgrafen','30 m'],['Sträcka och förflyttning','Pilen 5 m']]){
 assert(!support.figure(title,0).includes(answer),title+' answer revealed too early');
 assert(support.figure(title,2).includes(answer),title+' missing final figure result');
}
const context=vm.createContext({});vm.runInContext(fs.readFileSync('jafla/pedagogik/jafla18-memory.js','utf8'),context);
const storage={values:{},getItem(k){return this.values[k]??null},setItem(k,v){this.values[k]=v}};let classroom=true;
const factory=vm.runInContext('createJafla18Memory',context),topicFactory=vm.runInContext('jaflaFy1CourseTopics',context);
const makeCourse=()=>factory({individual:()=>classroom,course:'fy1',courseTopics:topicFactory(),ttl:365,storage:()=>storage});
let cm=makeCourse();assert(cm.record('si7',1));assert(cm.record('fy1:karnreaktioner:3',0));assert(cm.record('fy1:aktivitet-och-halveringstid:4',1));cm=makeCourse();assert.equal(cm.read().items.length,3);assert.equal(cm.read().items.find(x=>x.code==='si7').step,1);assert(!cm.record('fy1:karnreaktioner:999',0));
const pupil=()=>factory({individual:()=>!classroom,storage:()=>storage});assert.equal(pupil().read(),null);classroom=false;assert(pupil().record('fy1:karnreaktioner:3',2));assert.equal(makeCourse().read(),null);assert.equal(pupil().read().items.length,1);classroom=true;assert.equal(makeCourse().read().items.length,3);assert.equal(pupil().read(),null);
console.log('PASS '+variants+' riktade varianter, ämnesspecifika figurer, MathML och separata kurs-/elevminnen med gemensam vitlista');

// A static week-4 launcher must be able to verify the reviewed source bytes.
// Dynamic manifests are checked separately by build-live-source-versions --check.
{
 const {createHash}=require('node:crypto'),raw=fs.readFileSync('jafla/vecka4/launcher.js','utf8');
 const pinned=JSON.parse(raw.match(/const versions=(\{[^\n]+\});/)[1]);
 assert.deepEqual(pinned,require('../../jafla/vecka4/sources.json').versions,'Static manifest and runtime version bindings must agree');
 const {tag,versionedTag}=require('./jafla-v4-compat.cjs');
 let count=0;
 for(const [id,sources] of Object.entries(pinned))for(const source of sources){
  const contents=fs.readFileSync(source.path,'utf8').replace(tag,'').replace(versionedTag,'');
  const actual=createHash('sha256').update(contents,'utf8').digest('hex');
  assert.equal(actual,source.sha256,id+' static source binding '+source.path);count++;
 }
 console.log('PASS '+count+' static week-4 source bindings');
}

// Verify generated manifests and offline copies in the source job, too.
for(const script of ['jafla/vecka4/build-live-source-versions.mjs','jafla/pedagogik/sync-jafla15.mjs'])require('node:child_process').execFileSync(process.execPath,[script,'--check'],{stdio:'inherit'});
