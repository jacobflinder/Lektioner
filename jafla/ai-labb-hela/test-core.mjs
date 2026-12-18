import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {figure} from "./engine.mjs";
import {evaluateAST,nuclearBalance,parseOutput,rankExamples,localCompute} from "./core.mjs";
import {selectSources,selectDialogueSources,dialogueMandate,lessonAnchors,catchupRequest,briefReply,dialogueTurns,buildDialogueMessages,dialogueDisplay,budgets,memoryError,historyContext} from "./context-budget.mjs";
const n=value=>({op:"number",value:String(value)});
assert.ok(Math.abs(evaluateAST({op:"sinDeg",arg:n(30)})-.5)<1e-12);
assert.ok(Math.abs(evaluateAST({op:"arccosDeg",arg:n(.5)})-60)<1e-12);
assert.ok(Math.abs(evaluateAST({op:"div",left:n(8),right:{op:"sinDeg",arg:n(35)}})-13.947574364968785)<1e-10);
const mass=evaluateAST({op:"mul",left:{op:"sub",left:n("2.015941"),right:n("2.013553")},right:n("1.66054e-27")});
assert.ok(Math.abs(mass-3.96536952e-30)<1e-39);
assert.equal(nuclearBalance([{A:238,Z:92,count:1}],[{A:234,Z:90,count:1},{A:4,Z:2,count:1}]).balanced,true);
assert.equal(nuclearBalance([{A:14,Z:6,count:1}],[{A:14,Z:7,count:1},{A:0,Z:-1,count:1}]).balanced,true);
assert.equal(nuclearBalance([{A:14,Z:6,count:1}],[{A:14,Z:7,count:1},{A:0,Z:1,count:1}]).balanced,false);
assert.throws(()=>evaluateAST({op:"eval",value:"alert(1)"}));
assert.throws(()=>evaluateAST({op:"div",left:n(1),right:n(0)}));
assert.equal(figure({version:1,kind:"right-triangle",legs:[6,8]},2).result.hypotenuse,10);
assert.throws(()=>figure({version:1,kind:"right-triangle",legs:[6,-8]},2));
assert.equal(figure({version:1,kind:"diagram",layout:"flow",nodes:["Moderkärna","Dotterkärna"],links:[{from:0,to:1,label:"alfa"}]},0).kind,"diagram");
assert.equal(parseOutput("Modellen följde inte formatet.").answer,"Modellen följde inte formatet.");
assert.equal(parseOutput('{"answer":"Svar","steps":[{"title":"Test","text":"Steg"}],"suggestions":[],"figure":null}').steps.length,1);
assert.equal(parseOutput('{"requests":[{"kind":"evaluate","expression":{"op":"number","value":"5"}}]}').requests.length,1);
assert.equal(localCompute({kind:"evaluate",expression:n(5)}).value,5);
assert.equal(rankExamples([{slide:0,text:"massa"},{slide:1,text:"trigonometri"}],"trigonometri",1,1)[0].slide,1);
for(const [id,count,cards,examples] of [["fy1",14,9,156],["ma3c",10,5,108]]){
 const pack=JSON.parse(readFileSync(new URL(id+".json",import.meta.url),"utf8"));
 assert.equal(pack.support.length,count);assert.equal(pack.cards.length,cards);
 assert.equal(pack.support.reduce((s,p)=>s+(p.problems??[]).flat().length,0),examples);
 assert.ok(pack.cards.every(c=>c.path.startsWith(pack.lesson.path)));
 assert.ok(pack.support.slice(0,-1).every(p=>p.title&&p.basic&&p.alt&&p.why&&p.prereq&&p.summary));
 assert.ok(pack.support.at(-1).title&&pack.support.at(-1).prereq&&pack.support.at(-1).summary);
 for(const field of ["basic","alt","why"])assert.equal(pack.support.at(-1)[field],"");
}
console.log("PASS: numerical calculations, A/Z checks, figure engine, raw answers, data scope, 24 slides and 264 source examples.");


const pages=[{id:"L1",slide:0,title:"Start",text:"Introduktion"},{id:"L2",slide:1,title:"Alfasönderfall",text:"Moderkärnan blir dotterkärna och alfapartikel."},{id:"L3",slide:2,title:"Massdefekt",text:"Massdefekten är skillnaden mellan nukleonernas massa och kärnans massa."}];
const support=pages.map((p,i)=>({...p,id:"P"+(i+1),text:"Pedagogik: "+p.text})),cards=[{id:"K1",title:"Alfasönderfall",text:"A minskar med 4."},{id:"K2",title:"Massdefekt",text:"Sambandet E=mc²."}];
const result=selectSources({pages,cards,support,examples:[],active:0,question:"Vad menas med massdefekten?"});
assert.equal(result.primary,"L3");assert.ok(result.ids.includes("L3")&&result.ids.includes("P3")&&result.ids.includes("K2"));
const compact=selectSources({pages,cards,support,examples:[],active:1,question:"Kan dotterkärnan vara tyngre?",small:true});
assert.equal(compact.primary,"L2");assert.ok(compact.ids.includes("L2")&&compact.ids.includes("P2"));assert.ok(compact.text.length<=budgets.small.sourceChars);
assert.ok(memoryError("failed to call OrtRun(). ERROR_CODE: 6, ERROR_MESSAGE: std::bad_alloc"));assert.ok(memoryError("JAFLA_INPUT_LIMIT: 5661"));
assert.ok(!memoryError("syntax error"));assert.equal(historyContext([{q:"fråga",a:"a".repeat(900)}],400),"");
assert.ok(budgets.small.inputTokens<budgets.normal.inputTokens);assert.ok(budgets.small.outputDirect<budgets.normal.outputDirect);
console.log("PASS: whole-lesson retrieval, Swedish inflection, prompt caps and allocation-error recognition.");

const brief=selectDialogueSources({pages,cards,support,examples:[],active:0,question:"Vad menas med massdefekten?"});
assert.equal(brief.primary,"L3");assert.ok(brief.ids.includes("L3")&&brief.ids.includes("P3")&&brief.ids.includes("K2"));
assert.ok(brief.text.length<=1900);
const shorter=selectDialogueSources({pages,cards,support,examples:[],active:1,question:"Kan dotterkärnan vara tyngre?",small:true});
assert.ok(shorter.text.length<=950);assert.equal(shorter.primary,"L2");
assert.match(dialogueMandate,/egna ämneskunskaper/);assert.match(dialogueMandate,/Ingen JSON/);
assert.equal(budgets.dialog.outputDirect,176);assert.equal(budgets.dialog.outputThink,384);
assert.ok(memoryError("failed to call OrtRun(). ERROR_CODE: 1, ERROR_MESSAGE: BufferManager::Download Failed to execute 'mapAsync' on 'GPUBuffer': [Invalid Buffer (unlabeled)]"));
console.log("PASS: minimal dialogue, native subject knowledge mandate, invalid GPU buffer recognition.");

const missed="Jag var sjuk under lektionen och behöver få en tydlig förklaring. Jag tycker det är så svårt";
assert.ok(catchupRequest(missed));
const initial=selectDialogueSources({pages,cards,support,examples:[],active:2,question:missed,lessonId:"fy1"});
assert.equal(initial.primary,"L1");assert.ok(initial.catchup);assert.ok(initial.ids.includes("A1")&&initial.ids.includes("P1"));
assert.match(initial.text,/Beta−: A oförändrat, Z\+1/);assert.match(initial.text,/Gamma: A och Z oförändrade/);
assert.match(lessonAnchors.ma3c.text,/sin v=a\/c, cos v=b\/c, tan v=a\/b/);
assert.ok(selectDialogueSources({pages,cards,support,examples:[],active:2,question:missed,lessonId:"fy1",small:true}).text.length<=950);
const old=[{q:"Jag missade lektionen, hjälp",a:"Förklarande mening. ".repeat(100)+"Hur många neutroner finns i kärnan?"}];
const trimmed=dialogueTurns(old,300);assert.match(trimmed.at(-1).content,/Hur många neutroner finns i kärnan\?$/);assert.ok(trimmed.reduce((n,m)=>n+m.content.length,0)<=300);
const visible=dialogueDisplay("En korrekt mening som tar lite plats. Det viktiga att tän",true);assert.equal(visible.answer,"En korrekt mening som tar lite plats.");assert.ok(visible.cutTail);
assert.equal(dialogueDisplay("Både A och Z måste alltid ändras. Det viktiga att tän",true).answer,"Både A och Z måste alltid ändras."); // never conceal a complete factual error
assert.equal(dialogueDisplay("En hel mening. En oavslutad",false).cutTail,false);
console.log("PASS: catch-up teaching route, source-checked fact anchors, last check question, incomplete-tail presentation.");

const turnHistory=[{q:"Jag var sjuk under lektionen",a:"Hur många neutroner har en uran-238-kärna om atomnumret är 92?"},{q:"238",a:"238 är masstalet. Beräkna 238 minus 92 för att få antalet neutroner."}];
assert.ok(briefReply("146",turnHistory));assert.ok(briefReply("146 neutroner",turnHistory));assert.ok(!briefReply("146",[]));assert.ok(!briefReply("Hur många?",turnHistory));
const turns=buildDialogueMessages({lesson:"Kärnreaktioner",title:"Start",active:0,context:lessonAnchors.fy1.text,question:"146",history:turnHistory,mode:"dialog-followup"});
assert.deepEqual(turns.map(t=>t.role),["system","user","assistant","user","assistant","user"]);
assert.equal(turns.at(-1).content,"146");assert.equal(turns.at(-3).content,"238");assert.match(turns.at(-2).content,/238 minus 92/);assert.match(turns[0].content,/SENASTE meddelande/);
assert.ok(!turns.at(-1).content.includes("238"));assert.ok(budgets["dialog-followup"].outputDirect<budgets.dialog.outputDirect);
console.log("PASS: role-separated history, latest reply as final user turn, compact follow-up.");

// Guide contract: genuine model proposals, no arbitrary commands or fabricated values.
const {guideMessages,parseGuide,trianglePlan,relatedGuideSlides}=await import("./guide.mjs");
const guideQ="En stege 5 m lutar 65° mot marken. Hur högt når den?";
const guideData={s:[3],a:"tri",v:65,l:5,u:"m",k:"c",x:"a"};
const route=parseGuide(JSON.stringify(guideData),{lesson:"ma3c",question:guideQ});
assert.deepEqual(route,guideData);assert.ok(Math.abs(trianglePlan(route).value-4.531538935)<1e-8);
assert.throws(()=>parseGuide(JSON.stringify({...guideData,v:66}),{lesson:"ma3c",question:guideQ}));
assert.throws(()=>parseGuide(JSON.stringify({...guideData,u:"cm"}),{lesson:"ma3c",question:guideQ}));
assert.throws(()=>parseGuide(JSON.stringify({...guideData,s:[4]}),{lesson:"ma3c",question:guideQ}));
assert.throws(()=>parseGuide('{"s":[12],"a":"beta+"}',{lesson:"fy1",question:"beta plus"}));
assert.throws(()=>parseGuide('{"s":[99],"a":"open"}',{lesson:"fy1",question:"?"}));
assert.throws(()=>parseGuide('{"s":[3],"a":"javascript"}',{lesson:"ma3c",question:"?"}));
assert.deepEqual(parseGuide('{"s":[],"a":"none"}',{lesson:"fy1",question:"Derivata?"}),{s:[],a:"none"});
assert.deepEqual(parseGuide('{"s":[1],"a":"scale","k":2.5}',{lesson:"ma3c",question:"Skalfaktor 2,5"}),{s:[1],a:"scale",k:2.5});
assert.ok(guideMessages({lesson:"fy1",active:0,question:"Hur ser kedjan ut?"})[0].content.includes("12: Uran-238 till bly-206"));
console.log("PASS: guide routing, allowlist, source values, triangle method and unsupported action rejection.");

assert.deepEqual(parseGuide('{"s":[]}',{lesson:"fy1",question:"Hur kan bly bli uran"}),{s:[],a:"none"});
const reversed=parseGuide('{"s":[],"a":"open"}',{lesson:"fy1",question:"Hur kan bly bli uran"});
assert.deepEqual(reversed.s,[]);assert.equal(reversed.a,"none");assert.ok(reversed.warning);
assert.ok(relatedGuideSlides("fy1","Hur kan bly bli uran").includes(12));
assert.deepEqual(relatedGuideSlides("fy1","Derivata?"),[]);
console.log("PASS: empty model route is a safe abstention; transparent separate word search.");

const {guideExcerpts}=await import("./guide-answer.mjs");
for(const lesson of ["fy1","ma3c"]){
 const pack=JSON.parse((await import("node:fs")).readFileSync(new URL("./"+lesson+".json",import.meta.url)));
 for(let n=1;n<=pack.support.length;n++){
  const rows=guideExcerpts({pack,proposal:{s:[n]},question:"Förklara detta",doc:null});
  assert.ok(rows.length,lesson+" bild "+n+" saknar källförklaring");
  for(const row of rows){assert.ok(["basic","why","alt","summary"].includes(row.field));assert.equal(row.html,pack.support[n-1][row.field]);assert.equal(row.slide,n);}
 }
 assert.deepEqual(guideExcerpts({pack,proposal:{s:[]},question:"?",doc:null}),[]);
}
console.log("PASS: existing source explanations on every slide, no copied exercise solutions, no answer on abstention.");

const {directGuideLookup,rankedGuideSources}=await import("./guide-search.mjs");
const {guideMaps}=await import("./guide.mjs");
for(const [lesson,q,expected] of [
 ["fy1","Hur kan uran bli bly",[12]],["fy1","Hur kan uran-238 sönderfalla till bly-206?",[12]],
 ["fy1","Hur blir uran till bly?",[12]],["fy1","Hur kan bly bli uran",[]],
 ["fy1","Hur fungerar massdefekt",[8]],["fy1","Vad menas med massdefekten?",[8]],
 ["fy1","Vad är halveringstid?",[2]],["fy1","Vad är alfasönderfall?",[3]],
 ["fy1","Vad betyder betasönderfall?",[4]],["fy1","Vad är elektroninfångning?",[5]],
 ["fy1","Vad är bindningsenergi per nukleon?",[11]],["fy1","Vad är masstal?",[1]],
 ["ma3c","Vad är tangens?",[3]],["ma3c","Vad är hypotenusan?",[2]],["ma3c","Vad betyder likformighet?",[1]],["ma3c","Vad är arccos?",[7]]
])assert.deepEqual(directGuideLookup(lesson,q)?.s,expected,lesson+": "+q);
for(const [lesson,q] of [["fy1","Hur fungerar massdefekt vid beta plus?"],["fy1","Är det alltid massdefekt?"],["fy1","Vad är derivatans definition?"],["fy1","Kan dotterkärnan vara tyngre?"],["ma3c",guideQ],["ma3c","Visa skalfaktor 2,5"],["fy1","Vad blir mitt betyg om jag kan massdefekt?"]])assert.equal(directGuideLookup(lesson,q),null,q);
const fyPack=JSON.parse(readFileSync(new URL("fy1.json",import.meta.url),"utf8"));
for(const [q,n] of [["Hur kan uran bli bly",12],["Hur fungerar massdefekt",8]])assert.equal(rankedGuideSources({lesson:"fy1",question:q,pack:fyPack,map:guideMaps.fy1})[0].n,n);
assert.deepEqual(rankedGuideSources({lesson:"fy1",question:"Derivata?",pack:fyPack,map:guideMaps.fy1}),[]);
console.log("PASS: direct source lookup across both lessons; reversed direction, compound and out-of-scope questions; ranked titles outrank mere mentions.");

const {trainingPlan,shuffledIndices}=await import("./practice.mjs");
const {massFromMeV,energySteps}=await import("./local-energy.mjs");
const {templateMessages}=await import("./chat-template.mjs");
for(const q of ["Kan du förklara skillnaden mellan B+ och B- sönderfall","Vad är β− sönderfall?","Vad är beta plus?","b + b- vad är skillnaden","b\n+\nb\n- vad är skillnaden","Vad är skillnaden på β+ och β−?","beta plus och minus","B+ vs B−"])assert.deepEqual(directGuideLookup("fy1",q)?.s,[4],q);
for(const q of ["Hur mycket massa försvinner om 1.34 Mev frigörs?","Hur mycket massa försvinner om 1,34 MeV frigörs?"]){
 const r=directGuideLookup("fy1",q);assert.deepEqual(r.s,[8]);assert.equal(r.calculation.energy,1.34);
 const v=massFromMeV(r.calculation.energy);assert.ok(Math.abs(v.kg-2.3888e-30)<1e-34);assert.ok(Math.abs(v.u-.0014386)<1e-7);assert.equal(energySteps(v).length,5);
}
assert.equal(directGuideLookup("fy1","Hur mycket massa försvinner om -1.34 MeV frigörs?"),null);
assert.equal(directGuideLookup("fy1","Hur mycket massa försvinner om 1.34 MeV frigörs i en beta plus reaktion?"),null);
assert.throws(()=>massFromMeV(-1));
const msgs=[{role:"system",content:"Regler"},{role:"user",content:"Fråga"}];
assert.equal(templateMessages(msgs,{isQwen:false})[0].content,"Regler");
assert.equal(templateMessages(msgs,{isQwen:false,hasImage:true})[1].content[0].type,"image");
assert.equal(templateMessages(msgs,{isQwen:true})[0].content[0].text,"Regler");
for(const lesson of ["fy1","ma3c"]){
 const pack=JSON.parse(readFileSync(new URL(lesson+".json",import.meta.url),"utf8"));
 for(let n=1;n<=pack.support.length;n++){
  const plan=trainingPlan(pack,n),repeat=trainingPlan(pack,n,"repeat");
  if(n===pack.support.length){assert.equal(plan.length,0);continue;}
  assert.deepEqual(plan.map(p=>p.stage),["before","guided","faded","after"]);
  assert.equal(new Set([...plan,...repeat].map(p=>p.id)).size,5);
  for(const entry of [...plan,...repeat])assert.equal(entry.problem.options.filter(o=>o.correct).length,1);
 }
}
assert.deepEqual(shuffledIndices(3,()=>0),[1,2,0]);
console.log("PASS: reported beta and inverse energy questions, SI calculation, message format, source-based independent training.");

assert.equal(directGuideLookup("fy1","B+ B- vad är skillnaden i elektronmassornas korrigering?"),null);
