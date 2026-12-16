#!/usr/bin/env node
// Explicit CLI only: synthetic text workloads, no student data, no actual
// course approvals. Never run this against a cloud forwarding runtime.
import {readFileSync} from "node:fs";
import {openUsage} from "./usage-store.mjs";
import {createLocalQueue} from "./local-queue.mjs";
import {createUsagePanel,runtimeSnapshot} from "./usage-panel.mjs";
import {createLocalProvider} from "./local-provider.mjs";
import {createPilotGate} from "./pilot-gate.mjs";
import {createSimulatedPipeline} from "./simulated-pipeline.mjs";
import {createToolLoop} from "./tool-loop.mjs";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";

const specs=[
 ["Fy1","fy1","Resultantkraft","Vid konstant massa gäller F_res = m a. I den syntetiska situationen verkar två motriktade krafter, positiv riktning åt höger."],
 ["Fy2","fy2","Centripetalacceleration","Vid likformig cirkelrörelse gäller a_c = v²/r, riktad mot centrum."],
 ["Ma3c","mato1c","Primitiv funktion","En primitiv funktion F har derivatan F'(x)=f(x). För positiva heltal n gäller derivatan av x^n = n x^(n-1)."],
 ["Ma4","ma4","Komplext tal","För z=a+bi gäller absolutbeloppet |z|=sqrt(a²+b²)."],
 ["Ma5","ma5","Kombinationer","Vid val av k av n olika objekt utan repetition där ordningen saknar betydelse gäller C(n,k)=n!/(k!(n-k)!)."]
];
// Fresh fixtures authored only for this test; not imported from the course
// corpus and not teacher attestations. Never publish them as course cards.
const cards=specs.map(([course,folder,title,body],i)=>({id:"synthetic-local-"+i,kind:"knowledge",course,blob:"a".repeat(40),title,body,url:folder+"/kapitel-1/synthetic-local-test/"}));
const makeCase=i=>{
 const c=cards[i%5],n=2+Math.floor(i/5);
 const cases=[
  ["En kraft på "+(8*n)+" N åt höger och "+(2*n)+" N åt vänster verkar på en kropp med massan "+n+" kg. Jag fick a = 10 m/s². Ge en ledtråd till mitt första fel.",6],
  ["En punkt rör sig i cirkel med fart "+(2*n)+" m/s och radie "+n+" m. Hur stor är centripetalaccelerationen och vart är den riktad?",4*n],
  ["Jag föreslår F(x)=x^"+n+" som primitiv funktion till f(x)="+n+"x^"+(n-1)+". Hur kontrollerar jag förslaget?","F'(x)=f(x)"],
  ["Beräkna absolutbeloppet av "+(3*n)+"+"+(4*n)+"i och förklara sambandet.",5*n],
  ["På hur många sätt kan jag välja två olika objekt bland "+(n+5)+" om ordningen inte spelar roll? Visa vad n och k betyder.",(n+5)*(n+4)/2]
 ];
 const [question,expected]=cases[i%5];
 return {id:"local-case-"+(i+1),course:c.course,question,expected,card:c};
};
const args=process.argv.slice(2);
const structuredChat=args[0]==="--run-local-structured-synthetic";
if(!["--run-local-synthetic","--run-local-structured-synthetic"].includes(args[0])||args.length!==5){
 console.error("Usage: node .github/jafla-server/local-benchmark.mjs --run-local-synthetic|--run-local-structured-synthetic PORT MODEL QUESTIONS CONCURRENCY");
 console.error("QUESTIONS 1..30; CONCURRENCY 1..8. Verify model is fully local, offline and logging is disabled before running.");
 process.exit(2);
}
const [port,model,questions,concurrency]=[Number(args[1]),args[2],Number(args[3]),Number(args[4])];
if(!Number.isSafeInteger(questions)||questions<1||questions>30||!Number.isSafeInteger(concurrency)||concurrency<1||concurrency>8||concurrency>questions)throw Error("Invalid benchmark limits");
const omlxReasoning=process.env.JAFLA_OMLX_REASONING??"auto";
const maxTokens=Number(process.env.JAFLA_BENCHMARK_MAX_TOKENS??(structuredChat?2048:768));
const omlxContextTokens=process.env.JAFLA_OMLX_CONTEXT_TOKENS===undefined?null:Number(process.env.JAFLA_OMLX_CONTEXT_TOKENS);
const provider=createLocalProvider({port,model,omlxContextTokens,apiKey:process.env.JAFLA_LOCAL_API_KEY||"",maxTokens,omlxReasoning,timeoutMs:120000});
const pedagogy=readFileSync(new URL("../../jafla/pedagogik/kravspecifikation.md",import.meta.url),"utf8");
const python=process.env.JAFLA_PYTHON??"python3";
if(structuredChat&&(!process.env.JAFLA_LOCAL_API_KEY||omlxContextTokens!==8192))throw Error("Structured synthetic test requires authenticated oMLX and explicit 8192 context");
const root=fileURLToPath(new URL("../../",import.meta.url));
const revision=structuredChat?execFileSync("git",["rev-parse","HEAD"],{cwd:root,encoding:"utf8"}).trim():"a".repeat(40);
const tutor=structuredChat?createToolLoop(provider,{python}):provider;
const reserveUnits=structuredChat?16384:32000;
const gate=createPilotGate({revision,courseWide:structuredChat,knowledge:cards,verifiedIds:cards.map(c=>c.id),selectIds:(_q,course)=>cards.filter(c=>c.course===course).map(c=>c.id),maxRequests:questions,budgetUnits:questions*reserveUnits,reserveUnits});
const auth={teacher:true,syntheticOnly:true};
const started=performance.now(),results=new Array(questions);
const usage=process.env.JAFLA_SYNTHETIC_USAGE_DB?openUsage(process.env.JAFLA_SYNTHETIC_USAGE_DB):null;
const withPanel=process.env.JAFLA_BENCHMARK_PANEL==="1";
const startPaused=process.env.JAFLA_BENCHMARK_START_PAUSED==="1";
const panelPort=Number(process.env.JAFLA_BENCHMARK_PANEL_PORT??8788);
if((withPanel&&!usage)||(startPaused&&!withPanel)||!Number.isInteger(panelPort)||panelPort<0||panelPort>65535){usage?.close();throw Error("Invalid optional benchmark panel configuration")}
const queue=createLocalQueue({maxParallel:concurrency,maxPending:30,initialMode:startPaused?"pause":"max"});
let tickets=[],panel;
async function worker(i,{queueMs}){
 const c=makeCase(i),t=performance.now();
 const finishUsage=tickets[i];
 let metrics=null;
 const run=createSimulatedPipeline({gate,pedagogy,provider:async(input,meta)=>{const r=await tutor(input,meta);metrics=r.metrics;return r},timeoutMs:125000,structuredChat,python});
 const response=await run({course:c.course,question:c.question},auth);
 results[i]={id:c.id,course:c.course,question:c.question,expectedForTeacher:c.expected,queueMs,latencyMs:Math.round(performance.now()-t),completedAtMs:Math.round(performance.now()-started),metrics,response};
 finishUsage?.({accepted:response.ok,latencyMs:results[i].latencyMs,queueMs});
 // Unknown local compute after timeout is not assumed to be cancelled.
 return {ok:response.ok,uncertain:!response.ok&&["provider-failed-or-timeout","budget-locked","usage-unverified","locked"].includes(response.reason)};
}
try{
 if(usage)tickets=Array.from({length:questions},(_,i)=>usage.begin({course:makeCase(i).course,image:false,syntheticOnly:true}));
 if(withPanel){
  panel=createUsagePanel({store:usage,password:process.env.JAFLA_PANEL_PASSWORD,runtime:{snapshot:()=>runtimeSnapshot(queue,model),setMode:mode=>queue.setMode(mode)}});
  await new Promise((resolve,reject)=>{panel.once("error",reject);panel.listen(panelPort,"127.0.0.1",resolve)});
  console.error("JAFLA_LIVE_PANEL http://127.0.0.1:"+panel.address().port+"/");
 }
 const completedQueue=await Promise.all(Array.from({length:questions},(_,i)=>queue.submit(meta=>worker(i,meta))));
 if(completedQueue.some(x=>x.reason==="worker-failed"))throw Error("Local benchmark worker failed; inspect synthetic usage database");
}finally{
 if(panel?.listening){panel.closeAllConnections();await new Promise(r=>panel.close(r))}
 usage?.close();
}
const elapsedMs=Math.round(performance.now()-started),completed=results.filter(Boolean);
const latencies=completed.map(x=>x.latencyMs).sort((a,b)=>a-b);
const percentile=p=>latencies.length?latencies[Math.min(latencies.length-1,Math.ceil(latencies.length*p)-1)]:null;
const tokens=completed.reduce((sum,x)=>sum+(x.metrics?.completionTokens||0),0);
const answers=completed.filter(x=>x.response.ok&&x.response.outcome==="answer");
const endToEnd=completed.map(x=>x.completedAtMs).sort((a,b)=>a-b);
const e2e=p=>endToEnd.length?endToEnd[Math.min(endToEnd.length-1,Math.ceil(endToEnd.length*p)-1)]:null;
console.log(JSON.stringify({kind:"local-synthetic-benchmark",structuredChat,revision:structuredChat?revision:null,reservationPerQuestion:reserveUnits,model,omlxReasoningRequested:omlxReasoning,omlxContextTokens,maxTokens,temperature:0,questions,concurrency,completed:completed.length,acceptedByTechnicalGate:completed.filter(x=>x.response.ok).length,actualAnswers:answers.length,abstentions:completed.filter(x=>x.response.ok&&x.response.outcome!=="answer").length,toolRounds:completed.filter(x=>x.metrics?.toolRound?.calls===2).length,checkedEquations:answers.filter(x=>x.response.equationChecks?.status==="match").length,p50ArrivalToCompletionMs:e2e(.5),p95ArrivalToCompletionMs:e2e(.95),unstarted:questions-completed.length,elapsedMs,p50Ms:percentile(.5),p95Ms:percentile(.95),generatedTokens:tokens,truncated:completed.filter(x=>x.metrics?.finishReason==="length").length,reasoningTokenReports:completed.filter(x=>x.metrics?.reasoningTokens!==null&&x.metrics?.reasoningTokens!==undefined).length,aggregateTokensPerSecond:elapsedMs?Math.round(tokens*1000/elapsedMs*10)/10:null,gate:gate.status(),queue:queue.status(),warning:"Not pedagogically graded. Synthetic cards only; no approval of any real course content. Gate success is not correctness. Includes queue and model startup. No TTFT or memory telemetry measured.",results:completed},null,2));
if(completed.length!==questions||completed.some(x=>!x.response.ok)||structuredChat&&answers.length!==questions)process.exitCode=1;
