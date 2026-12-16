import assert from "node:assert/strict";
import {createTeacherService} from "./teacher-service.mjs";
import {openUsage,provisionUsage} from "./usage-store.mjs";
import {mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import http from "node:http";
const revision=process.argv[2],dir=mkdtempSync(join(tmpdir(),"jafla-session-http-")),db=join(dir,"usage.sqlite"),password="synthetic-local-session-test-password";
let n=0,service,store,modelCalls=0;const check=(v,m)=>{assert.ok(v,m);n++};
const model=http.createServer((req,res)=>{modelCalls++;res.end("{}")});
await new Promise(r=>model.listen(0,"127.0.0.1",r));
try{
 provisionUsage(db);store=openUsage(db);
 service=createTeacherService({library:{expectedRevision:revision,maxRequests:100,budgetUnits:819200,reserveUnits:8192},local:{port:model.address().port,model:"synthetic-local",apiKey:"test",maxTokens:512,omlxContextTokens:8192,omlxReasoning:"off"},store,password,structuredChat:true,syntheticSessionTests:true});
 await new Promise(r=>service.server.listen(0,"127.0.0.1",r));
 const origin="http://127.0.0.1:"+service.server.address().port,authorization="Basic "+Buffer.from("jacob:"+password).toString("base64");
 const page=await (await fetch(origin+"/pilot",{headers:{Authorization:authorization}})).text();
 const csrf=page.match(/name="csrf" content="([a-f0-9]{64})"/)[1];
 const post=async(path,body,cookie="",extra={})=>{
  const r=await fetch(origin+"/api/student-test/"+path,{method:"POST",headers:{Authorization:authorization,Origin:origin,"X-Jafla-CSRF":csrf,"Content-Type":"application/json",Cookie:cookie,...extra},body:JSON.stringify(body)});
  return {status:r.status,cookie:r.headers.get("set-cookie"),data:r.headers.get("content-type")?.includes("application/json")?await r.json():null};
 };
 const rotate=await post("admin",{action:"rotate"}),code=rotate.data.code;
 check(typeof code==="string"&&!(await post("enter",{code})).data.ok,"closed until operator opens");
 check((await post("admin",{action:"open"})).data.open,"authenticated operator open");
 const a=await post("enter",{code}),b=await post("enter",{code});
 check(a.data.ok&&b.data.ok&&a.cookie!==b.cookie&&!Object.hasOwn(a.data,"session")&&a.cookie.includes("HttpOnly; Secure; SameSite=Strict"),"separate HTTP-only cookie sessions");
 const ca=a.cookie.split(";")[0],cb=b.cookie.split(";")[0];
 check((await post("admin",{action:"status"},ca,{Authorization:""})).status===401,"session cannot authorize admin");
 check((await post("course",{course:"Fy1"},ca,{Origin:"https://bad.invalid"})).status===403,"origin guard preserved");
 check((await post("course",{course:"Fy1"},ca)).data.ok&&(await post("course",{course:"Ma5"},cb)).data.ok,"choose course in isolated HTTP sessions");
 check((await post("status",{},ca)).data.course==="Fy1"&&(await post("status",{},cb)).data.course==="Ma5","isolated current course");
 check((await post("status",{},ca)).data.availability==="ready","session sees only bounded availability status");
 check(!(await post("ask",{question:"syntetisk fråga",course:"Ma5"},ca)).data.ok,"no client course injection");
 if(service.status().approvedCards===0){
  check((await post("ask",{question:"syntetisk fråga"},ca)).data.reason==="no-approved-sources"&&modelCalls===0,"actual verified model chain gate remains");
 }
 check((await post("image/read",{},ca)).status===409,"image transport disabled by default");
 check((await post("admin",{action:"close"})).data.activeSessions===0&&!(await post("status",{},ca)).data.ok&&!(await post("status",{},cb)).data.ok,"close revokes both sessions");
 check((await post("logout",{},ca)).cookie.includes("Max-Age=0"),"cookie cleared");
 console.log("PASS",n,"authenticated synthetic student-session HTTP assertions");
}finally{service?.halt();service?.server.closeAllConnections();if(service)await new Promise(r=>service.server.close(r));model.closeAllConnections();await new Promise(r=>model.close(r));store?.close();rmSync(dir,{recursive:true,force:true})}
