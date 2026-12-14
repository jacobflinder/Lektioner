import assert from "node:assert/strict";
import http from "node:http";
import {createLocalProvider} from "./local-provider.mjs";
import {createPilotGate} from "./pilot-gate.mjs";
import {createSimulatedPipeline} from "./simulated-pipeline.mjs";
let mode="fit",requests=[];
const server=http.createServer(async(req,res)=>{
 let raw="";for await(const c of req)raw+=c;
 const body=JSON.parse(raw);requests.push({path:req.url,body,auth:req.headers.authorization});
 if(req.url==="/v1/tokenize"){
  if(mode==="redirect"){res.writeHead(302,{Location:"https://example.invalid"});res.end();return}
  const count=mode==="too-big"?7000:mode==="engine-limit"?3000:100;
  const max_model_len=mode==="engine-limit"?4096:8192;
  res.end(JSON.stringify({count,max_model_len,tokens:Array(mode==="invalid"?1:count).fill(1)}));return;
 }
 const usage=mode==="mismatch"?{prompt_tokens:101,completion_tokens:10,total_tokens:111}:{prompt_tokens:100,completion_tokens:10,total_tokens:110};
 res.end(JSON.stringify({usage,choices:[{finish_reason:"stop",message:{role:"assistant",content:JSON.stringify({outcome:"answer",answer:"Syntetiskt svar.",citations:["card"]})}}]}));
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
let n=0;const test=(v,m)=>{assert.ok(v,m);n++};
const config={port:server.address().port,model:"synthetic",apiKey:"synthetic-secret",omlxContextTokens:8192,maxTokens:2048,timeoutMs:1000};
const input={simulation:true,tools:[],instructions:"Syntetisk metod.",data:{question:"Test",evidence:[]},outputContract:"jafla-response-v1"},meta={reservationUnits:8192};
try{
 const off=createLocalProvider({...config,omlxReasoning:"off"});
 let r=await off(input,meta);
 test(r.output?.answer==="Syntetiskt svar."&&r.metrics.contextPreflight.promptTokens===100,"actual text preflight and output");
 test(requests.length===2&&requests[0].path==="/v1/tokenize"&&requests[1].path==="/v1/chat/completions","tokenize before generation");
 test(JSON.stringify(requests[0].body.messages)===JSON.stringify(requests[1].body.messages)&&requests.every(r=>r.body.chat_template_kwargs.enable_thinking===false&&r.auth==="Bearer synthetic-secret"),"same full messages, template mode and local auth");
 test(!Object.hasOwn(r.metrics,"tokens")&&!JSON.stringify(r.metrics).includes("synthetic-secret"),"no token ID or secret retention");
 for(const bad of ["too-big","engine-limit"]){
  mode=bad;requests=[];r=await off(input,meta);
  test(r.blockedReason==="local-context-insufficient"&&r.usageUnits===0&&requests.length===1&&requests[0].path==="/v1/tokenize","full output reservation blocked "+bad);
 }
 mode="fit";requests=[];r=await off(input,{reservationUnits:2000});
 test(r.blockedReason==="local-context-insufficient"&&requests.length===1,"resource reservation also enforced");
 for(const bad of ["invalid","redirect"]){
  mode=bad;requests=[];await assert.rejects(off(input,meta));n++;
  test(requests.length===1&&requests[0].path==="/v1/tokenize","no generation or redirect after failed token count "+bad);
 }
 mode="mismatch";requests=[];r=await off(input,meta);
 test(r.output===null&&r.usageUnits>meta.reservationUnits,"count disagreement fails closed and locks gate");
 mode="fit";requests=[];r=await createLocalProvider({...config,omlxReasoning:"on"})(input,meta);
 test(r.output&&requests.every(r=>r.body.chat_template_kwargs.enable_thinking===true),"explicit On, same preflight as generation");
 mode="too-big";requests=[];
 const c={id:"card",course:"Fy1",kind:"knowledge",blob:"a".repeat(40),url:"fy1/kapitel-1/synthetic/",title:"Test",body:"Test"};
 const gate=createPilotGate({revision:"a".repeat(40),knowledge:[c],verifiedIds:[c.id],selectIds:()=>[c.id],maxRequests:2,budgetUnits:16384,reserveUnits:8192});
 const run=createSimulatedPipeline({gate,pedagogy:"Test",provider:off});
 r=await run({course:"Fy1",question:"Test"},{teacher:true,syntheticOnly:true});
 test(r.reason==="local-context-insufficient"&&gate.status().remaining===16384&&requests.length===1,"safe blocked outcome, no generation tokens charged");
 assert.throws(()=>createLocalProvider({...config,omlxContextTokens:2048}));n++;
 console.log("PASS",n,"local context reservation assertions; mock HTTP only");
}finally{server.closeAllConnections();await new Promise(r=>server.close(r))}
