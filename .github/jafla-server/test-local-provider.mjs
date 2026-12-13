import assert from "node:assert/strict";
import http from "node:http";
import {mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {openUsage,provisionUsage} from "./usage-store.mjs";
import {spawn} from "node:child_process";
import {fileURLToPath} from "node:url";
import {createLocalProvider} from "./local-provider.mjs";
import {createPilotGate} from "./pilot-gate.mjs";
import {createSimulatedPipeline} from "./simulated-pipeline.mjs";
let mode="ok",calls=0,last;
const good={outcome:"answer",answer:"Använd F = ma.",citations:["synthetic"]};
const envelope=()=>({choices:[{finish_reason:"stop",message:{role:"assistant",content:JSON.stringify(good)}}],usage:{prompt_tokens:90,completion_tokens:30,total_tokens:120}});
const server=http.createServer(async(req,res)=>{
 calls++;
 let raw="";for await(const c of req)raw+=c;
 last={path:req.url,headers:req.headers,body:JSON.parse(raw)};
 if(mode==="hang")return;
 if(mode==="redirect"){res.writeHead(302,{Location:"https://example.invalid"});res.end();return}
 if(mode==="huge"){res.end("x".repeat(260000));return}
 if(mode==="bad-json"){res.end("{");return}
 const r=envelope();
 if(mode==="benchmark"){const data=JSON.parse(last.body.messages[1].content);r.choices[0].message.content=JSON.stringify({...good,citations:[data.evidence[0].id]});}
 if(mode==="no-usage")delete r.usage;
 if(mode==="bad-usage")r.usage.total_tokens=1;
 if(mode==="truncated")r.choices[0].finish_reason="length";
 if(mode==="tool")r.choices[0].message.tool_calls=[{id:"x"}];
 if(mode==="bad-content")r.choices[0].message.content="not json";
 if(mode==="extra")r.choices[0].message.content=JSON.stringify({...good,secret:"x"});
 if(mode==="overrun")r.usage={prompt_tokens:100,completion_tokens:900,total_tokens:1000};
 if(mode==="calculation")r.choices[0].message.content=JSON.stringify({...good,calculation:{kind:"force",values:{push:"8",friction:"0",mass:"2"},expected:"4"}});
 res.writeHead(200,{"Content-Type":"application/json"});res.end(JSON.stringify(r));
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const port=server.address().port,config={port,model:"synthetic-local",maxTokens:200,timeoutMs:1000};
const input={simulation:true,tools:[],instructions:"Syntetisk pedagogik",data:{course:"Fy1",question:"Kraft?",evidence:[]},outputContract:"jafla-response-v1"};
const meta={reservationUnits:2000};
const usageDir=mkdtempSync(join(tmpdir(),"jafla-bench-usage-")),usagePath=join(usageDir,"usage.sqlite");
provisionUsage(usagePath);
let n=0;const test=(v,m)=>{assert.ok(v,m);n++};
async function rejects(fn){await assert.rejects(fn);n++}
try{
 assert.throws(()=>createLocalProvider({...config,model:"model:cloud"}));n++;
 assert.throws(()=>createLocalProvider({...config,port:"https://example.org"}));n++;
 assert.throws(()=>createLocalProvider({...config,maxTokens:5000}));n++;
 const run=createLocalProvider(config);
 let r=await run(input,meta);
 test(r.output.answer===good.answer&&r.usageUnits===120&&r.metrics.completionTokens===30,"normal local answer");
 test(last.path==="/v1/chat/completions"&&last.body.model===config.model&&last.body.stream===false&&last.body.max_tokens===200,"fixed route and token cap");
 test(last.body.messages[0].role==="system"&&last.body.messages[1].role==="user"&&JSON.parse(last.body.messages[1].content).question==="Kraft?","separate data");
 test(!Object.hasOwn(last.body,"tools")&&!last.headers.authorization,"no tools or default credentials");
 const before=calls;await rejects(()=>run({...input,simulation:false},meta));await rejects(()=>run({...input,tools:["web"]},meta));await rejects(()=>run({...input,instructions:"x".repeat(41000)},meta));
 test(calls===before,"invalid local requests never dispatched");
 for(const m of ["no-usage","bad-usage","redirect","huge","bad-json"]){mode=m;await rejects(()=>run(input,meta))}
 for(const m of ["truncated","tool","bad-content","extra"]){mode=m;r=await run(input,meta);test(r.output===null&&r.usageUnits===120,"invalid output billed "+m)}
 mode="overrun";r=await run(input,meta);test(r.output===null&&r.usageUnits>meta.reservationUnits,"token overrun locks caller budget");
 mode="calculation";r=await run({...input,outputContract:"jafla-response-with-optional-calculation-v2"},meta);
 test(r.calculation.kind==="force"&&r.output.answer===good.answer,"optional structured calculation");
 r=await run(input,meta);test(r.output===null,"calculation prohibited without verifier contract");
 mode="hang";await rejects(()=>createLocalProvider({...config,timeoutMs:20})(input,meta));
 const abort=new AbortController();abort.abort();await rejects(()=>run(input,{...meta,signal:abort.signal}));
 mode="ok";
 const card={id:"synthetic",kind:"knowledge",course:"Fy1",blob:"a".repeat(40),title:"Test",body:"Test",url:"fy1/kapitel-4/test/"};
 const gate=createPilotGate({revision:"a".repeat(40),knowledge:[card],verifiedIds:[card.id],selectIds:()=>[card.id],maxRequests:2,budgetUnits:4000,reserveUnits:2000});
 const pipeline=createSimulatedPipeline({gate,pedagogy:"Syntetiskt test",provider:run});
 const req={course:"Fy1",question:"Syntetisk fråga"},auth={teacher:true,syntheticOnly:true};
 const start=calls;test(!(await pipeline(req,{teacher:false})).ok&&calls===start,"teacher gate before local model");
 r=await pipeline(req,auth);
 test(r.ok&&r.chargedUnits===120&&gate.status().remaining===3880,"pipeline integrates local workload accounting");
 mode="overrun";r=await pipeline(req,auth);test(!r.ok&&r.reason==="budget-locked","overrun blocked by gate");

 mode="benchmark";
 const script=fileURLToPath(new URL("./local-benchmark.mjs",import.meta.url));
 const exec=args=>new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,[script,...args],{stdio:["ignore","pipe","pipe"],env:{...process.env,JAFLA_LOCAL_API_KEY:"",JAFLA_SYNTHETIC_USAGE_DB:usagePath}});
  let stdout="",stderr="";
  child.stdout.on("data",b=>stdout+=b);child.stderr.on("data",b=>stderr+=b);
  child.on("error",reject);child.on("close",code=>resolve({code,stdout,stderr}));
 });
 const noRun=await exec([]);
 test(noRun.code===2,"benchmark requires explicit opt-in");
 const batch=await exec(["--run-local-synthetic",String(port),config.model,"30","4"]);
 const report=JSON.parse(batch.stdout);
 test(batch.code===0&&report.completed===30&&report.acceptedByTechnicalGate===30&&report.unstarted===0,"30-question synthetic benchmark through mock loopback");
 test(new Set(report.results.map(x=>x.course)).size===5&&report.results.every(x=>x.metrics.totalTokens===120),"all courses and per-request token measurements");
 test(report.generatedTokens===900&&Number.isFinite(report.p95Ms)&&report.concurrency===4,"aggregate and latency measurement");
 test(report.warning.includes("Not pedagogically graded"),"no false grading claim");
 const store=openUsage(usagePath);
 try{
  const usage=store.report();
  test(usage.total.received===30&&usage.total.finished===30&&usage.total.accepted===30&&usage.total.images===0,"benchmark records actual 30 arrivals and results");
  test(usage.courses.every(c=>c.received===6)&&usage.total.meanLatencyMs!==null,"all five course counters and measured latency");
 }finally{store.close()}
 console.log("PASS",n,"local adapter assertions; mock HTTP only, no real model");
}finally{server.closeAllConnections();await new Promise(r=>server.close(r));rmSync(usageDir,{recursive:true,force:true})}
