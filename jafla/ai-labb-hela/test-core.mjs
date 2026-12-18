import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {figure} from "./engine.mjs";
import {evaluateAST,nuclearBalance,parseOutput,rankExamples,localCompute} from "./core.mjs";
import {selectSources,selectDialogueSources,dialogueMandate,budgets,memoryError,historyContext} from "./context-budget.mjs";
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
assert.match(dialogueMandate,/egna ämneskunskaper/);assert.match(dialogueMandate,/inte JSON/);
assert.equal(budgets.dialog.outputDirect,128);assert.equal(budgets.dialog.outputThink,384);
assert.ok(memoryError("failed to call OrtRun(). ERROR_CODE: 1, ERROR_MESSAGE: BufferManager::Download Failed to execute 'mapAsync' on 'GPUBuffer': [Invalid Buffer (unlabeled)]"));
console.log("PASS: minimal dialogue, native subject knowledge mandate, invalid GPU buffer recognition.");
