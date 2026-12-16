import assert from "node:assert/strict";
import http from "node:http";
import https from "node:https";
import {execFileSync} from "node:child_process";
import {mkdtempSync,readFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {chromium,webkit} from "playwright";
import {createTeacherService} from "./teacher-service.mjs";
import {openUsage,provisionUsage} from "./usage-store.mjs";
const dir=mkdtempSync(join(tmpdir(),"jafla-session-browser-")),password="synthetic-browser-session-password";
let browser,service,store,proxy,calls=0,n=0;
const check=(v,m)=>{assert.ok(v,m);n++};
const model=http.createServer(async(req,res)=>{
 // The pause control renders the real drift panel, which probes GET /api/status.
 // Telemetry is not inference, and its empty request body is not JSON.
 if(req.method==="GET"&&req.url==="/api/status"){
  res.setHeader("Content-Type","application/json");
  res.end(JSON.stringify({status:"ok",version:"0.8.5",loaded_models:["synthetic-local"],model_memory_used:0}));return;
 }
 if(req.method!=="POST"||req.url!=="/v1/chat/completions"){res.writeHead(404);res.end("{}");return;}
 calls++;let raw="";for await(const chunk of req)raw+=chunk;
 let b;try{b=JSON.parse(raw)}catch{res.writeHead(400);res.end("{}");return;}
 if(!Array.isArray(b.messages?.[1]?.content)){res.end("{}");return;}
 res.end(JSON.stringify({choices:[{finish_reason:"stop",message:{role:"assistant",content:JSON.stringify({lines:[{text:"x=[?]",uncertain:true}]})}}],usage:{prompt_tokens:100,completion_tokens:20,total_tokens:120}}));
});
await new Promise(r=>model.listen(0,"127.0.0.1",r));
try{
 const db=join(dir,"usage.sqlite");provisionUsage(db);store=openUsage(db);
 service=createTeacherService({library:{expectedRevision:process.argv[2],maxRequests:100,budgetUnits:819200,reserveUnits:8192},local:{port:model.address().port,model:"synthetic-local",apiKey:"test",maxTokens:512,omlxContextTokens:8192,omlxReasoning:"off"},store,password,structuredChat:true,syntheticSessionTests:true,allowSyntheticImages:true});
 await new Promise(r=>service.server.listen(0,"127.0.0.1",r));
 // Test-only loopback TLS adapter: enables a real Secure cookie in every browser.
 // Never included in runtime, no certificate-trust changes on user devices.
 const key=join(dir,"key"),cert=join(dir,"cert");
 execFileSync("openssl",["req","-x509","-newkey","rsa:2048","-nodes","-days","1","-subj","/CN=127.0.0.1","-addext","subjectAltName=IP:127.0.0.1","-keyout",key,"-out",cert],{stdio:"ignore"});
 const backend="127.0.0.1:"+service.server.address().port;
 proxy=https.createServer({key:readFileSync(key),cert:readFileSync(cert)},(req,res)=>{
  const headers={...req.headers,host:backend};if(headers.origin)headers.origin="http://"+backend;
  const upstream=http.request({hostname:"127.0.0.1",port:service.server.address().port,path:req.url,method:req.method,headers},r=>{res.writeHead(r.statusCode,r.headers);r.pipe(res);});
  upstream.on("error",()=>res.destroy());req.pipe(upstream);
 });
 await new Promise(r=>proxy.listen(0,"127.0.0.1",r));
 const origin="https://127.0.0.1:"+proxy.address().port;
 const engine=process.env.ENGINE||"chromium",width=Number(process.env.WIDTH||390);
 browser=await ({chromium,webkit})[engine].launch();
 const context=()=>browser.newContext({ignoreHTTPSErrors:true,viewport:{width,height:900},httpCredentials:{username:"jacob",password}});
 const admin=await context(),a=await context(),b=await context(),errors=[];
 const ap=await admin.newPage(),pa=await a.newPage(),pb=await b.newPage();
 for(const p of [ap,pa,pb])p.on("pageerror",e=>errors.push(String(e)));
 await ap.goto(origin+"/session-admin");
 await ap.waitForFunction(()=>document.querySelector("#access-status").textContent.includes("Stängt"));
 await ap.getByRole("button",{name:"Skapa ny kod"}).click();
 await ap.waitForFunction(()=>document.querySelector("#new-code").textContent.length===43);
 const code=await ap.locator("#new-code").textContent();
 await ap.getByRole("button",{name:"Öppna",exact:true}).click();await ap.waitForFunction(()=>document.querySelector("#access-status").textContent.includes("Öppet"));
 for(const p of [pa,pb]){
  await p.goto(origin+"/student-test");await p.locator("#session-code").fill(code);
  await p.getByRole("button",{name:"Öppna Jafla"}).click();await p.locator("#session-work").waitFor();
  check(await p.locator(".diagnostics").count()===0&&await p.locator("#fixture").count()===0,"no operator diagnostics in session view");
  check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"responsive session view");
 }
 await pa.locator("#course").selectOption("Fy1");await pb.locator("#course").selectOption("Ma5");
 for(const p of [pa,pb])await p.waitForFunction(()=>!document.querySelector("#ask").disabled&&document.body.dataset.avatarState==="ready");
 const setMode=mode=>pa.evaluate(async mode=>{
  const csrf=document.querySelector('meta[name="csrf"]').content;
  return (await fetch("/mode",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({csrf,mode,period:"today"})})).status;
 },mode);
 check(await setMode("pause")===200,"actual local test teacher pauses");
 for(const p of [pa,pb]){await p.waitForFunction(()=>document.body.dataset.avatarState==="paused");check(await p.locator("#ask").isDisabled()&&await p.locator(".mark .avatar-pause").isVisible(),"session pause state");}
 check(await setMode("normal")===200,"actual local test teacher resumes");
 for(const p of [pa,pb])await p.waitForFunction(()=>document.body.dataset.avatarState==="ready"&&!document.querySelector("#ask").disabled);
 const [ca,cb]=await Promise.all([a.cookies(),b.cookies()]);
 const ac=ca.find(c=>c.name==="jafla_test_session"),bc=cb.find(c=>c.name==="jafla_test_session");
 check(ac&&bc&&ac.value!==bc.value&&ac.secure&&ac.httpOnly&&ac.sameSite==="Strict","real isolated secure cookies");
 check(!(await pa.evaluate(()=>document.cookie)).includes("jafla_test_session"),"session cookie inaccessible to page JS");
 await pa.locator("#question").fill("En syntetisk fråga");await pa.locator("#ask").click();
 if(service.status().approvedCards===0){
  await pa.waitForFunction(()=>document.querySelector(".assistant-message p")?.textContent.includes("inga lärargodkända"));
  check(calls===0,"real source gate still prevents model call");
 }
 await pa.waitForFunction(()=>!document.querySelector("#ask").disabled);
 // Actual server route and sanitizer. Mock only local vision inference.
 const png=execFileSync("python3",["-B","-c","from PIL import Image; import sys; Image.new('RGB',(16,16),'white').save(sys.stdout.buffer,format='PNG')"]);
 const lesson=await pa.locator("#lesson option").nth(1).getAttribute("value");await pa.locator("#lesson").selectOption(lesson);
 await pa.waitForFunction(()=>!document.querySelector("#read").disabled);
 await pa.locator("#question").fill("Har jag räknat rätt?");
 await pa.locator("#file").setInputFiles({name:"synthetic.png",mimeType:"image/png",buffer:png});
 await pa.getByRole("button",{name:"Läs av bild",exact:true}).click();
 await pa.locator("#review").waitFor();
 await pa.waitForFunction(()=>!document.querySelector("#confirm").disabled);
 check(await pa.locator("#lines textarea").inputValue()==="x=[?]"&&await pa.locator("#ask").isDisabled(),"uncertain image visible, text ask held");
 check(await pb.locator("#review").isHidden(),"other browser sees no review");
 await pa.locator("#confirmCheck").check();await pa.locator("#confirm").click();
 await pa.waitForFunction(()=>document.querySelector("#result").textContent.includes("förtydligas"));
 check(calls===1,"uncertain image not corrected");
 await pa.locator("#lines textarea").fill("x=2");await pa.locator("#confirm").click();
 if(service.status().approvedCards===0){
  await pa.waitForFunction(()=>document.querySelector("#review").hidden&&document.querySelector("#result").textContent.includes("inga lärargodkända"));
  check(calls===1,"confirmed image still subject to genuine course gate");
 }
 await ap.getByRole("button",{name:"Stäng och avsluta alla"}).click();await ap.waitForFunction(()=>document.querySelector("#access-status").textContent.includes("Stängt"));
 await pb.locator("#question").fill("En annan syntetisk fråga");await pb.locator("#ask").click();await pb.locator("#session-entry").waitFor();
 check(await pb.locator("#session-work").isHidden(),"revoked session returns to entry");
 check(errors.length===0,"no browser errors");
 console.log("PASS",n,"actual local session UI + operator browser test",engine,width);
 await Promise.all([a.close(),b.close(),admin.close()]);
}finally{service?.halt();await browser?.close();proxy?.closeAllConnections();if(proxy)await new Promise(r=>proxy.close(r));service?.server.closeAllConnections();if(service)await new Promise(r=>service.server.close(r));model.closeAllConnections();await new Promise(r=>model.close(r));store?.close();rmSync(dir,{recursive:true,force:true})}
