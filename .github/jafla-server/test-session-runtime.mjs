import assert from "node:assert/strict";
import {createSessionRuntime,readSessionCookie,sessionCookie} from "./session-runtime.mjs";
import {createLocalQueue} from "./local-queue.mjs";
import {figure} from "../../jafla/figurer/engine.mjs";
let n=0,now=0;const check=(v,m)=>{assert.ok(v,m);n++};
const tick=()=>new Promise(r=>setImmediate(r));
const q=createLocalQueue({maxParallel:1});
let calls=[],release;
const spec={version:1,kind:"right-triangle",legs:[3,4]};
const states=[0,1,2].map(i=>figure(spec,i));
const runtime=createSessionRuntime({accessOptions:{clock:()=>now,idleMs:1000,absoluteMs:5000},lessonAllowed:(c,l)=>l===c+"/test",answer:async(body,history,step,resource,options)=>{
 const r=await q.submit(async()=>{
  calls.push({body,history,step,resource});
  if(body.question==="SLOW")await new Promise(r=>release=r);
  return {ok:true,outcome:"answer",answer:"Syntetisk "+body.question,citations:[{id:"synthetic"}],steps:[{title:"Steg",text:body.question}],suggestions:[],visualization:{kind:spec.kind,interpretation:spec,states},mathCheck:{status:"not-requested"},technical:{secret:"NEVER_EXPOSE"},dialogueToken:"PRIVATE_INTERNAL"};
 },options);
 return r.value??{ok:false,reason:r.reason};
}});
try{
 const code=runtime.operator.rotateCode();check(!runtime.enter({code}).ok,"closed by default");runtime.operator.open();
 const a=runtime.enter({code}).session,b=runtime.enter({code}).session;
 check(a!==b&&runtime.choose(a,{course:"Fy1"}).ok&&runtime.choose(b,{course:"Fy1"}).ok,"separate sessions");
 check(readSessionCookie(sessionCookie(a).split(";")[0])===a&&readSessionCookie(sessionCookie(a).split(";")[0]+"; "+sessionCookie(b).split(";")[0])===null,"cookie parsing and duplicates");
 check(/HttpOnly; Secure; SameSite=Strict/.test(sessionCookie(a)),"cookie security flags");
 const x=await runtime.ask(a,{question:"PRIVATE_A"});
 const y=await runtime.ask(b,{question:"PRIVATE_B"});
 check(x.ok&&y.ok&&x.stepRefs[0]!==y.stepRefs[0]&&!JSON.stringify(x).includes("NEVER_EXPOSE")&&!JSON.stringify(x).includes("PRIVATE_INTERNAL"),"private server tokens and telemetry never returned");
 const before=calls.length;
 check(!(await runtime.ask(b,{question:"försök",resource:{ref:x.stepRefs[0]}})).ok&&calls.length===before,"cross-session reference denied before model");
 check((await runtime.ask(a,{question:"Varför?",resource:{ref:x.stepRefs[0]}})).ok&&calls.at(-1).history[0].question==="PRIVATE_A"&&!JSON.stringify(calls.at(-1)).includes("PRIVATE_B"),"same-session history only");
 check(!(await runtime.ask(a,{question:"forged",course:"Ma5"})).ok,"client cannot override active course");
 check(runtime.choose(a,{course:"Ma5"}).ok&&!(await runtime.ask(a,{question:"försök",resource:{ref:x.stepRefs[0]}})).ok,"course change clears old references");
 check((await runtime.ask(a,{question:"Ny kurs"})).ok&&calls.at(-1).history===null&&calls.at(-1).body.course==="Ma5","new course gets no old dialogue");
 const active=runtime.ask(a,{question:"SLOW"});await tick();
 check((await runtime.ask(a,{question:"parallel"})).reason==="session-busy","one live job per session");
 const waiting=runtime.ask(b,{question:"QUEUED"});await tick();check(q.status().queued===1,"second session uses same queue");
 runtime.logout(b);check(!(await waiting).ok&&q.status().queued===0,"logout removes queued work");
 runtime.operator.revokeAll();release();check(!(await active).ok&&!calls.some(c=>c.body.question==="QUEUED"),"active late result withheld");
 const c=runtime.enter({code}).session;runtime.choose(c,{course:"Ma4"});const expiry=runtime.ask(c,{question:"SLOW"});await tick();now=1001;runtime.operator.status();release();check(!(await expiry).ok,"expiry revokes in-flight result");
 const newCode=runtime.operator.rotateCode();check(!runtime.enter({code}).ok&&runtime.enter({code:newCode}).ok,"code rotation");
 console.log("PASS",n,"session runtime assertions; actual queue and renderer, synthetic provider");
}finally{runtime.operator.dispose();q.halt()}
