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
// Repeated parent confirmations must not erase the selected source.
{
 class El{
 constructor(tag){this.tagName=tag;this.children=[];this.value='';this.listeners={};this.ownerDocument=doc;this.classList={add(){}}}
 append(...nodes){this.children.push(...nodes)}
 insertBefore(node){this.children.unshift(node)}
 replaceChildren(...nodes){this.children=nodes}
 setAttribute(){}
 querySelector(){return null}
 addEventListener(type,fn){this.listeners[type]=fn}
 }
 const doc={createElement:tag=>new El(tag)},host=new El('main');
 let index=0,displayed=0;
 const instance=guide.mount({host,kind:'test',rows:[{title:'Första bilden',body:''},{title:'Massdefekt',body:''}],getIndex:()=>index,request:i=>{index=i},display:()=>displayed++,openLesson:()=>{}});
 const group=host.children[0],controls=group.children[1],feedback=group.children[2];
 controls.children[0].value='Massdefekt';controls.children[1].onclick();
 instance.context(1);const before=feedback.children[0].textContent;
 instance.context(1);assert.equal(feedback.children[0].textContent,before);assert.equal(displayed,1);
 instance.context(0);assert.equal(feedback.children.length,0);
 console.log('PASS dubbel bildbekräftelse behåller sökresultat');
}
for(const file of ['jafla/vecka3/math.js']){
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(file,'utf8')+';globalThis.e=createJafla15()',c);
 const q={pairAngles:[30,150],unit:'grader',exact:true,pairLow:0,pairHigh:180};
 for(const value of ['30;150','30°;150°','30 grader;150 grader'])assert.equal(c.e.assess(q,value).status,'correct',file+' '+value);
 assert.notEqual(c.e.assess(q,'30 rad;150 rad').status,'correct');
}
console.log('PASS gradtecken och grader, utan automatisk enhetsomvandling');
for(const variant of ['active','hidden']){
 const slides=Array.from({length:3},(_,i)=>({hidden:variant==='hidden'&&i!==0,classList:{contains:()=>variant==='active'&&i===selected},getAttribute:()=>null}));
 let selected=0;
 const jump={tagName:'SELECT',options:[0,1,2],selectedIndex:0,dispatchEvent(){selected=this.selectedIndex;for(let i=0;i<slides.length;i++)slides[i].hidden=variant==='hidden'&&i!==selected}};
 const c=vm.createContext({document:{querySelectorAll:()=>slides,getElementById:id=>id==='jump'?jump:null},getComputedStyle:s=>({display:s.hidden?'none':'block'}),Event:class{}});
 vm.runInContext(fs.readFileSync('jafla/pedagogik/jafla-lesson-bridge.js','utf8'),c);
 assert.equal(c.JaflaLessonBridge.navigate(2),true);assert.equal(selected,2);
 assert.equal(c.JaflaLessonBridge.navigate(-1),false);
}
console.log('PASS bildbyte för både active-klasser och hidden-bilder');
{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync('jafla/pedagogik/jafla-lesson-bridge.js','utf8'),c);
 for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++){
  const svg=c.JaflaLessonBridge.boxFigure(a,b);
  assert.equal((svg.match(/<circle /g)||[]).length,3);
  assert.ok(svg.includes((3-a-b)+' föremål kvar att placera'));
 }
 assert.equal(c.JaflaLessonBridge.boxFigure(2,2),null);
 console.log('PASS lådmodellens samtliga tio fördelningar, tre föremål bevaras');
}
for(const w of [3,4]){
 const source=fs.readFileSync('jafla/vecka'+w+'/launcher.js','utf8');
 const line=source.split('\n').find(x=>x.startsWith("document.addEventListener('lesson:reset'")).replace(/;sync\(\);$/,';');
 const slide={},sent=[];let handler,actual=2;
 const c=vm.createContext({document:{addEventListener:(type,fn)=>handler=fn},current:()=>slide,send:reset=>sent.push({index:c.index,reset}),sync:()=>{if(c.index!==actual){c.index=actual;sent.push({index:c.index,reset:false})}},index:0});
 vm.runInContext(line,c);handler({target:slide});
 assert.deepEqual(sent,[{index:2,reset:false}],'Vid bildbyte får ingen gammal index/ny titel skickas');
 sent.length=0;handler({target:slide});assert.deepEqual(sent,[{index:2,reset:true}],'Manuell återställning på samma bild bevaras');
}
console.log('PASS lektionsreset skickar rätt bildindex utan att radera nytt svar');
