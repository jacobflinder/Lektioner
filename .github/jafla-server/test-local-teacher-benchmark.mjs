import assert from "node:assert/strict";
import {mkdtempSync,readFileSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {createVerifiedLocalPilot} from "./verified-library.mjs";
import {loadTeacherBank,runTeacherBenchmark} from "./local-teacher-benchmark.mjs";
const [bankPath,fixtureDirectory,expectedRevision]=process.argv.slice(2);
const bank=loadTeacherBank(bankPath);
let n=0,calls=[],mode="ok";
const test=(v,m)=>{assert.ok(v,m);n++};
const contexts=Object.fromEntries(bank.cases.filter(c=>c.type==="text"&&c.reference===null).map(c=>[c.id,{lesson:bank.cases.find(x=>x.course===c.course&&x.reference!==null).request.lesson}]));
const pilot={
 status:()=>({revision:"synthetic-mock",approvedCards:1}),
 answer:async(body,auth)=>{
  calls.push({body,auth});
  return mode==="timeout"?{ok:false,reason:"provider-failed-or-timeout",technical:{providerInvoked:true,sourceIds:[],metrics:null}}:{ok:true,outcome:"answer",answer:"Syntetisk mock, ej bedömd.",citations:[],technical:{providerInvoked:true,sourceIds:["synthetic"],metrics:{totalTokens:12}}};
 }
};
const args={bankPath,pilot,modelLabel:"mock",maxTokens:400,reasoning:"auto"};
const tmp=mkdtempSync(join(tmpdir(),"jafla-teacher-bank-"));
try{
 test(bank.cases.length===100&&Object.values(bank.counts).every(n=>n===20),"100 unique cases, 20 per course");
 test(bank.cases.filter(c=>c.request).length===70&&bank.cases.filter(c=>c.type==="synthetic-image-spec").length===15,"70 referenced text, 15 non-reference text, 15 images");
 assert.throws(()=>loadTeacherBank(bankPath,{[Object.keys(contexts)[0]]:{lesson:"unknown/"}}));n++;
 assert.throws(()=>loadTeacherBank(bankPath,{[bank.cases[0].id]:{lesson:bank.cases[0].request.lesson}}));n++;
 const altered=JSON.parse(readFileSync(bankPath,"utf8"));altered.cases[0].reference="unknown/index.html";
 const bad=join(tmp,"bad-bank.json");writeFileSync(bad,JSON.stringify(altered));
 await assert.rejects(runTeacherBenchmark({...args,bankPath:bad}));n++;
 test(calls.length===0,"entire bank preflight before model calls");
 let report=await runTeacherBenchmark(args);
 test(report.results.length===100&&report.awaitingTeacherReview===70&&report.blocked===30&&calls.length===70,"every case accounted for, missing context not guessed");
 test(report.teacherApproved===0&&report.teacherRejected===0&&report.results.every(r=>r.teacherVerdict===null),"no automated grading");
 test(calls.every(({body,auth})=>Object.keys(body).sort().join(",")==="course,lesson,question"&&auth.teacher&&auth.syntheticOnly),"only actual prompt and verified context, no expected/failIf/ID");
 calls=[];report=await runTeacherBenchmark({...args,contextById:contexts,fixtureDirectory,imageProvider:{readSyntheticImage:async()=>({lines:[{text:"Syntetisk mock",uncertain:false}],usageUnits:10,metrics:{totalTokens:10}})}});
 test(calls.length===85&&report.textProviderInvoked===85&&report.awaitingTeacherReview===85&&report.awaitingTranscriptionReview===15&&report.imageReadAttempts===15,"all 100 routed via mock, image stage separate");
 test(report.results.filter(r=>r.imageStage).every(r=>r.correctionStage.startsWith("not-run")&&r.teacherVerdict===null),"no automatic image confirmation or correction");
 mode="timeout";calls=[];
 report=await runTeacherBenchmark({...args,contextById:contexts,fixtureDirectory,imageProvider:{readSyntheticImage:async()=>{throw Error("must not start")}}});
 test(calls.length===1&&report.halted&&report.blocked===100&&report.imageReadAttempts===0,"unknown model workload halts all remaining tests");
 const reserveUnits=32000;
 const verified=createVerifiedLocalPilot({library:{expectedRevision,maxRequests:85,budgetUnits:85*reserveUnits,reserveUnits},local:{port:1,model:"synthetic-no-call",timeoutMs:100},reportTechnicalMetadata:true});
 if(verified.status().approvedCards===0){
  report=await runTeacherBenchmark({...args,pilot:verified});
  test(report.blocked===100&&report.textProviderInvoked===0&&report.approvedCardCount===0&&report.teacherApproved===0,"real current source gate blocks all with zero approvals, no provider invocation");
  test(report.results.filter(r=>r.reference!==null).every(r=>r.reason==="no-approved-sources"&&r.technical.providerInvoked===false),"70 actual referenced requests fail closed");
  test(verified.status().remaining===85*reserveUnits,"no reservation consumed by missing approval");
 }else console.log("Verified source gate has approvals: skip the zero-approval-only regression without any model calls");
 console.log("PASS",n,"synthetic teacher benchmark assertions; actual bank preflight, mock and no model calls");
}finally{rmSync(tmp,{recursive:true,force:true})}
