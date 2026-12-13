import assert from "node:assert/strict";
import {mkdtempSync,rmSync,chmodSync,readFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {spawn} from "node:child_process";
import {provisionBudget,openBudget} from "./durable-budget.mjs";
import {createPilotGate} from "./pilot-gate.mjs";
import {createSimulatedPipeline} from "./simulated-pipeline.mjs";

const dir=mkdtempSync(join(tmpdir(),"jafla-budget-"));
const config={dailyUnits:100,monthlyUnits:250,dailyRequests:4,monthlyRequests:8,reserveUnits:40};
let time=Date.parse("2026-12-13T10:00:00Z");
const clock=()=>time;
let count=0;
function test(condition,name){assert.ok(condition,name);count++}
function throws(fn,name){assert.throws(fn);count++}
const path=name=>join(dir,name+".sqlite");
function fresh(name,options=config){const p=path(name);provisionBudget(p,options);return p}
const card={id:"synthetic",kind:"knowledge",course:"Fy1",blob:"a".repeat(40),title:"Test",body:"Synthetic",url:"fy1/kapitel-4/test/"};
const req={course:"Fy1",question:"Syntetisk fråga som inte ska lagras"},auth={teacher:true,syntheticOnly:true};
const gateFor=ledger=>createPilotGate({revision:"a".repeat(40),knowledge:[card],verifiedIds:[card.id],selectIds:()=>[card.id],maxRequests:100,budgetUnits:1000,reserveUnits:40,budgetLedger:ledger});
function child(p){
 return new Promise((resolve,reject)=>{
  const moduleUrl=new URL("./durable-budget.mjs",import.meta.url).href;
  const code=`import {openBudget} from ${JSON.stringify(moduleUrl)};const b=openBudget(process.argv[1],{clock:()=>Number(process.argv[2])});try{console.log(JSON.stringify(b.reserve(40)))}finally{b.close()}`;
  const c=spawn(process.execPath,["--input-type=module","-e",code,p,String(time)],{stdio:["ignore","pipe","pipe"]});
  let out="",err="";c.stdout.on("data",x=>out+=x);c.stderr.on("data",x=>err+=x);
  c.on("error",reject);c.on("close",status=>{try{if(status!==0)throw Error(err);resolve(JSON.parse(out))}catch(e){reject(e)}});
 });
}
try{
 throws(()=>openBudget(path("missing")),"missing database fails closed");
 throws(()=>provisionBudget(path("invalid"),{...config,reserveUnits:101}),"invalid configuration");
 const p=fresh("main");
 throws(()=>provisionBudget(p,config),"cannot reinitialize existing database");
 let b=openBudget(p,{clock});
 test(!b.status().enabled&&b.status().available===0,"default disabled");
 test(b.reserve(40).reason==="disabled","disabled reservation");
 b.setEnabled(true);
 test(b.reserve(39).reason==="invalid-reservation","no under-reservation");
 const a=b.reserve(40),c=b.reserve(40);
 test(a.ok&&c.ok&&b.status().remaining===20,"two pending reservations");
 test(b.reserve(40).reason==="budget-exhausted","third blocked");
 test(b.finish(a.id,10).charged===10&&b.status().remaining===50,"settle known usage");
 throws(()=>b.finish(a.id,0),"double settlement denied");
 b.close();
 b=openBudget(p,{clock});
 test(b.status().remaining===50&&b.status().pending===1,"restart preserves pending");
 test(b.finish(c.id,undefined).charged===40&&b.status().unknown===1,"unknown conservatively charged");
 let d=b.reserve(40);test(d.ok,"remaining enough for next request");
 b.finish(d.id,0);
 test(b.status().dailyCharged===50,"settlement does not reset other commitments");
 b.setEnabled(false);test(b.reserve(40).reason==="disabled","operator kill switch");
 b.close();b=openBudget(p,{clock});
 test(!b.status().enabled,"disabled state persists");
 b.setLimits({...config,dailyUnits:80});
 test(b.status().dailyUnits===80&&b.status().dailyCharged===50,"limits change preserves charges");
 b.setEnabled(true);
 throws(()=>b.setLimits(config),"cannot change limits while enabled");
 test(b.reserve(40).reason==="budget-exhausted","reduced cap takes effect");
 time=Date.parse("2026-12-14T10:00:00Z");
 test(b.status().dailyCharged===40&&b.status().monthlyCharged===50,"unknown carries forward at midnight");
 const e=b.reserve(40);test(e.ok,"next day budget limited by unresolved charge");
 test(b.finish(e.id,41).locked,"overrun locks globally");
 test(b.reserve(40).reason==="locked"&&b.status().available===0,"locked no availability");
 b.close();b=openBudget(p,{clock});
 test(b.status().locked,"lock survives restart");
 throws(()=>b.setEnabled(true),"operator cannot silently clear overrun");
 b.close();
 const month=fresh("month",{...config,dailyUnits:80,monthlyUnits:100});
 b=openBudget(month,{clock});b.setEnabled(true);
 for(let i=0;i<2;i++){const x=b.reserve(40);assert.ok(x.ok);b.finish(x.id,40)}
 time=Date.parse("2026-12-15T10:00:00Z");
 test(b.reserve(40).reason==="budget-exhausted","monthly limit despite day reset");
 time=Date.parse("2027-01-01T10:00:00Z");
 test(b.status().monthlyCharged===0&&b.reserve(40).ok,"next month settled charges reset");
 time=Date.parse("2026-12-31T10:00:00Z");
 test(b.reserve(40).reason==="locked","server clock rollback locks");
 b.close();
 const race=fresh("race",{...config,dailyUnits:80,monthlyUnits:80});
 b=openBudget(race,{clock});b.setEnabled(true);b.close();
 const results=await Promise.all(Array.from({length:8},()=>child(race)));
 test(results.filter(x=>x.ok).length===2&&results.filter(x=>x.reason==="budget-exhausted").length===6,"8 independent processes cannot over-reserve");
 b=openBudget(race,{clock});test(b.status().pending===2&&b.status().dailyCharged===80,"child process exit does not refund reservations");b.close();
 const cap=fresh("requests",{...config,dailyRequests:1});
 b=openBudget(cap,{clock});b.setEnabled(true);let x=b.reserve(40);b.finish(x.id,0);
 test(b.reserve(40).reason==="budget-exhausted","request count cap even zero usage");b.close();
 const integration=fresh("integration");
 b=openBudget(integration,{clock});const gate=gateFor(b);
 test(gate.begin(req,auth).reason==="disabled","request gate obeys durable disable");
 b.setEnabled(true);
 let calls=0;
 const run=createSimulatedPipeline({gate,pedagogy:"Syntetisk pedagogik",provider:async()=>{calls++;return {output:{outcome:"answer",answer:"Test",citations:[card.id]},usageUnits:9}}});
 let response=await run(req,auth);
 test(response.ok&&calls===1&&b.status().dailyCharged===9,"simulated pipeline uses persistent accounting");
 b.setEnabled(false);
 response=await run(req,auth);
 test(!response.ok&&response.reason==="disabled"&&calls===1,"disabled blocks provider");
 b.close();
 b=openBudget(integration,{clock});
 test(b.status().dailyCharged===9,"pipeline accounting survives restart");b.close();
 test(!readFileSync(integration).includes(Buffer.from(req.question)),"no question stored in budget database");
 chmodSync(integration,0o644);throws(()=>openBudget(integration,{clock}),"insecure file permissions rejected");
 console.log("PASS",count,"durable budget assertions; no API calls");
}finally{rmSync(dir,{recursive:true,force:true})}
