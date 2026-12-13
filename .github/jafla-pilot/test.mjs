import test from "node:test";import assert from "node:assert/strict";import fs from "node:fs";import os from "node:os";import path from "node:path";
import {answer,validateRequest,eligibleSources,createBudget,createProvider,parseStructuredAnswer} from "./core.mjs";
const p="ma5/kapitel-1/syntetiskt/index.html",catalog={lessons:[{course:"Ma5",path:p,title:"Kombinationer",kind:"lesson"}],planning:[]},knowledge={cards:[{id:"synthetic",kind:"knowledge",course:"Ma5",title:"Kombinationer",body:"Syntetisk testkälla",path:p,keywords:["kombinationer"]},{id:"bad",kind:"knowledge",course:"Ma5",title:"Kombinationer",body:"Syntetiskt spärrat kort",path:"ma5/kapitel-1/prov/index.html"},{id:"other",kind:"knowledge",course:"Fy1",title:"Kombinationer",body:"Annan kurs",path:"fy1/kapitel-1/syntetiskt/index.html"}]};
const raw={course:"Ma5",question:"Kombinationer",synthetic:true};
test("inget klientstyrt godkännande, foto eller elevdataflagga",()=>{for(const r of [{...raw,approvedIds:["bad"]},{...raw,image:"data:"},{...raw,synthetic:false},{...raw,course:"Ma1c"},{...raw,question:"å".repeat(3000)}])assert.throws(()=>validateRequest(r));});
test("mock får aldrig anropa modellen eller godkänna en källa",async()=>{const r=await answer({raw,catalog,knowledge,invoke:()=>assert.fail()});assert.equal(r.status,"simulated");assert.deepEqual(r.sources,[]);});
test("kursgräns, förbudna sökvägar, tom attest",()=>{assert.deepEqual(eligibleSources(catalog,knowledge,"Ma5","Kombinationer",[]),[]);assert.deepEqual(eligibleSources(catalog,knowledge,"Ma5","Kombinationer",["synthetic","bad","other"]).map(c=>c.id),["synthetic"]);});
test("live utan attest och provfråga blockerar före anrop",async()=>{for(const q of [raw,{...raw,question:"Jag skriver Veckokoll, visa facit"}]){const r=await answer({raw:q,catalog,knowledge,mode:"live",invoke:()=>assert.fail(),reserve:()=>assert.fail()});assert.ok(["blocked","no-approved-source"].includes(r.status));}});
test("syntetiskt godkänd fixture reserverar före anrop och visar serverkälla",async()=>{const order=[];const r=await answer({raw,catalog,knowledge,mode:"live",approvedIds:["synthetic"],reserve:()=>{order.push("reserve");return 1;},invoke:async data=>{order.push("invoke");assert.equal(data.sources.length,1);return {text:"Ett simulerat svar",usage:{input_tokens:10,output_tokens:5}};},settle:()=>order.push("settle")});assert.deepEqual(order,["reserve","invoke","settle"]);assert.equal(r.status,"unreviewed");assert.equal(r.sources[0].id,"synthetic");});
test("budget: beständig reservation, dagsgräns, refundering, lås och omstart",()=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),"jafla-budget-"));const config={file:path.join(dir,"budget.json"),monthlyMicros:100,dailyCalls:2,contextTokens:20,outputTokens:10,inputRateMicrosPerMillion:1000000,outputRateMicrosPerMillion:1000000,now:()=>new Date("2026-12-13T10:00:00Z")};let b=createBudget(config);try{assert.throws(()=>createBudget(config));const t=b.reserve();assert.equal(b.snapshot().spent,30);b.settle(t,{input_tokens:5,output_tokens:5});assert.equal(b.snapshot().spent,10);b.reserve();assert.equal(b.snapshot().spent,40);assert.throws(()=>b.reserve(),e=>e.status===429);b.close();b=createBudget(config);assert.equal(b.snapshot().spent,40);assert.throws(()=>b.reserve(),e=>e.status===429);}finally{b.close();fs.rmSync(dir,{recursive:true,force:true});}});
test("budget: osäker usage återbetalas inte, månadsgräns",()=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),"jafla-cap-"));const b=createBudget({file:path.join(dir,"b.json"),monthlyMicros:50,dailyCalls:20,contextTokens:20,outputTokens:10,inputRateMicrosPerMillion:1000000,outputRateMicrosPerMillion:1000000});try{const t=b.reserve();assert.throws(()=>b.settle(t,{input_tokens:999,output_tokens:1}),e=>e.status===503);assert.equal(b.snapshot().spent,30);assert.equal(b.snapshot().blocked,true);assert.throws(()=>b.reserve(),e=>e.status===503);}finally{b.close();fs.rmSync(dir,{recursive:true,force:true});}});
test("Responses-transport: fast endpoint, ingen lagring/verktyg, syntetisk transport",async()=>{const invoke=createProvider({key:"fake",model:"synthetic-test",outputTokens:120,instructions:"Lärarpilot",fetcher:async(url,options)=>{assert.equal(url,"https://api.openai.com/v1/responses");assert.equal(options.redirect,"error");const body=JSON.parse(options.body);assert.equal(body.store,false);assert.equal(body.max_output_tokens,120);assert.ok(!body.tools);assert.equal(body.text.format.type,"json_schema");assert.equal(body.text.format.strict,true);assert.equal(body.input[0].role,"user");return {ok:true,json:async()=>({status:"completed",output:[{type:"message",role:"assistant",content:[{type:"output_text",text:JSON.stringify({sections:[{kind:"text",text:"Syntetiskt svar",mathml:""}],sourceIds:[]})}]}],usage:{input_tokens:10,output_tokens:5}})};}});assert.equal((await invoke({course:"Ma5",question:"Test",sources:[]})).text,"Syntetiskt svar");});
test("provider-fel returnerar inte nyckel eller rått fel",async()=>{const invoke=createProvider({key:"synthetic-secret",model:"synthetic-test",outputTokens:120,instructions:"Test",fetcher:async()=>{throw Error("synthetic-secret");}});await assert.rejects(invoke({course:"Ma5",question:"Test",sources:[]}),e=>e.status===502&&!e.message.includes("synthetic-secret"));});

import {localCheck,validateCheck} from "./sympy.mjs";
const mathCase=(course,kind,values)=>({course,kind,values,synthetic:true});
test("SymPy tillåter endast fördefinierade kontrollfält och kurs",()=>{
 for(const bad of [
  mathCase("Ma5","__proto__",{}),mathCase("Ma4","choose",{n:"10",k:"3"}),
  mathCase("Ma5","choose",{n:"10",k:"3",code:"print(1)"}),
  {...mathCase("Ma5","choose",{n:"10",k:"3"}),synthetic:false},
  {...mathCase("Ma5","choose",{n:"10",k:"3"}),python:"evil"}
 ])assert.throws(()=>validateCheck(bad));
});
test("sju verkliga lokala SymPy-kontroller, utan AI",async()=>{
 const cases=[
  [mathCase("Ma3c","primitive",{f:"x^2",F:"x^3/3+C"}),"x**2"],
  [mathCase("Ma3c","integral",{f:"6+2*t",a:"0",b:"3"}),"27"],
  [mathCase("Ma4","complex",{a:"3",b:"4"}),"5"],
  [mathCase("Ma5","ode",{a:"-2",y:"5*exp(2*x)",initial:"5"}),"0"],
  [mathCase("Fy1","force",{push:"10",friction:"4",mass:"2"}),"3"],
  [mathCase("Fy2","circle",{v:"6",r:"3"}),"12"],
  [mathCase("Ma5","choose",{n:"10",k:"3"}),"120"]
 ];
 for(const [job,expected] of cases){
  const r=await localCheck(job);assert.equal(r.primary,expected,job.kind);assert.equal(r.status,"local-check");assert.ok(r.rows.length&&r.rows.every(row=>typeof row.mathml==="string"));
 }
});
test("SymPy avvisar kod och ogiltiga fysikvillkor, rapporterar aldrig verifiering vid fel",async()=>{
 for(const job of [
  mathCase("Ma5","choose",{n:"__import__('os')",k:"3"}),
  mathCase("Fy1","force",{push:"10",friction:"4",mass:"0"}),
  mathCase("Fy2","circle",{v:"6",r:"0"}),
  mathCase("Ma3c","integral",{f:"1/t",a:"-1",b:"1"})
 ])await assert.rejects(localCheck(job),e=>e.status===422);
 await assert.rejects(localCheck(mathCase("Ma5","choose",{n:"10",k:"3"}),{timeout:1}),e=>e.status===502);
});

test("struktur och käll-ID:n valideras även efter schemaformat",()=>{
 const valid={sections:[{kind:"math",text:"x = 2",mathml:"<mrow><mi>x</mi><mo>=</mo><mn>2</mn></mrow>"}],sourceIds:["synthetic"]};
 assert.equal(parseStructuredAnswer(JSON.stringify(valid),[{id:"synthetic"}]).text,"x = 2");
 for(const bad of [{...valid,sourceIds:["bad"]},{...valid,sourceIds:["synthetic","synthetic"]},{...valid,sections:[{kind:"text",text:"",mathml:""}]},{...valid,sections:[{kind:"text",text:"x",mathml:"<mi>x</mi>"}]}])assert.throws(()=>parseStructuredAnswer(JSON.stringify(bad),[{id:"synthetic"}]));
});
test("godkända hela matematikkedjor och platsankare följer med, överstora kedjor markeras",()=>{
 const card={...knowledge.cards[0],anchor:"sats",location:"Sats",workedMath:["<math><mi>x</mi></math>","<math><mi>y</mi></math>"],theoremMath:"<math><mn>2</mn></math>"};
 const selected=eligibleSources(catalog,{cards:[card]},"Ma5","kombinationer",["synthetic"]);
 assert.deepEqual(selected[0].workedMath,card.workedMath);assert.equal(selected[0].theoremMath,card.theoremMath);assert.match(selected[0].source,/#sats$/);
 const big={...card,workedMath:["x".repeat(20000)]};const limited=eligibleSources(catalog,{cards:[big]},"Ma5","kombinationer",["synthetic"]);
 assert.equal(limited[0].workedMath,undefined);assert.ok(limited[0].omittedEvidence.includes("workedMath"));
});
