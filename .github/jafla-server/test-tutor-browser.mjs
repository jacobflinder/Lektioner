import assert from "node:assert/strict";
import http from "node:http";
import {mkdtempSync,rmSync,mkdirSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {chromium,webkit} from "playwright";
import {createTeacherService} from "./teacher-service.mjs";
import {openUsage,provisionUsage} from "./usage-store.mjs";
import {figure} from "../../jafla/figurer/engine.mjs";
import {checkEqualities} from "./equality-adapter.mjs";
const revision=process.argv[2],engineName=process.env.ENGINE||"chromium",width=Number(process.env.WIDTH||390),dir=mkdtempSync(join(tmpdir(),"jafla-tutor-ui-")),db=join(dir,"usage.sqlite"),password="synthetic-tutor-browser-password";
let browser,store,service,modelCalls=0,n=0;
const check=(v,m)=>{assert.ok(v,m);n++};
const model=http.createServer((req,res)=>{modelCalls++;res.end("{}")});
await new Promise(r=>model.listen(0,"127.0.0.1",r));
try{
 provisionUsage(db);store=openUsage(db);
 service=createTeacherService({library:{expectedRevision:revision,maxRequests:100,budgetUnits:819200,reserveUnits:8192},local:{port:model.address().port,model:"synthetic-local",apiKey:"local-test-key",maxTokens:2048,omlxContextTokens:8192,omlxReasoning:"off"},store,password,structuredChat:true});
 await new Promise(r=>service.server.listen(0,"127.0.0.1",r));
 const origin="http://127.0.0.1:"+service.server.address().port;
 browser=await ({chromium,webkit})[engineName].launch();
 const context=await browser.newContext({viewport:{width,height:900},httpCredentials:{username:"jacob",password}});
 const page=await context.newPage(),errors=[],network=[];
 page.on("pageerror",e=>errors.push(String(e)));page.on("request",r=>network.push(r.url()));
 await context.route("**/*",route=>route.request().url().startsWith(origin+"/")?route.continue():route.abort());
 await page.goto(origin+"/pilot");await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Lärargodkända kurskort"));
 check(await page.getByRole("heading",{name:"Vad vill du förstå?"}).isVisible(),"real tutor page");
 check(await page.locator(".diagnostics").evaluate(e=>!e.open),"diagnostics collapsed");
 check(await page.locator("#course option").count()===5,"all courses");
 check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"initial responsive layout");
 await page.getByRole("button",{name:"Visa ett enklare exempel",exact:true}).click();
 check((await page.locator("#question").inputValue()).includes("enklare exempel"),"starter fills, no automatic send");
 if(service.status().approvedCards===0){
  await page.locator("#question").fill("Syntetisk fråga");
  await page.locator("#ask").click();await page.waitForFunction(()=>document.querySelector("#result").textContent.includes("inga lärargodkända"));
  check(modelCalls===0,"real server gate unchanged");
 }
 // Only for the following presentation test, intercept a response at the browser
 // transport boundary. This fixture is never served by the runtime.
 await page.locator("#new-dialogue").click();
 await page.locator("#course").selectOption("Ma3c");
 await page.locator(".position summary").click();await page.locator("#slide").fill("bild-1");
 const f=figure({version:1,kind:"expression-graph",domain:[-2,2],curves:[{expression:{op:"pow",base:{op:"x"},exponent:2}}]},0);
 const checked=await checkEqualities([{left:"2^2",right:"4"},{left:"(-2)^2",right:"4"}]);check(checked.status==="match","real SymPy for UI fixture");
 const sent=[];let calls=0;
 await page.route(origin+"/api/answer",async route=>{
  sent.push(route.request().postDataJSON());calls++;
  const result=calls===1?{ok:true,outcome:"answer",answer:"Vi undersöker funktionen.",steps:[{title:"Sätt in värdet",text:"Kvadrera två.",equations:[{left:"2^2",right:"4"}]},{title:"Negativt x",text:"Kvadrera minus två.",equations:[{left:"(-2)^2",right:"4"}]}],suggestions:["Varför blir grafen symmetrisk?"],visualization:{states:[{kind:f.kind,step:f.step,title:f.title,summary:f.summary,svg:f.svg,math:f.math}],scope:"Motorberäknad figur, inte oberoende verifierad."},equationChecks:{status:"match",scope:"SymPy kontrollerade just dessa likheter.",steps:[[checked.rows[0]],[checked.rows[1]]]},dialogueToken:"a".repeat(48)}:calls===2?{ok:true,outcome:"answer",answer:"En kvadrat är produkten av två lika faktorer.",steps:[],suggestions:[],visualization:null,dialogueToken:"b".repeat(48)}:{ok:true,outcome:"answer",answer:"Det är därför grafen är symmetrisk.",steps:[],suggestions:[],visualization:null,dialogueToken:"c".repeat(48)};
  await route.fulfill({status:200,contentType:"application/json",body:JSON.stringify(result)});
 });
 await page.route(origin+"/api/dialogue/reset",r=>r.fulfill({status:200,contentType:"application/json",body:'{"ok":true}'}));
 await page.locator("#question").fill("Visa grafen för x²");await page.locator("#ask").click();
 await page.locator("#chat-tools .solution-panel article").first().waitFor();
 check(await page.locator("#chat-tools .solution-panel math").count()===1&&await page.locator("#chat-tools svg").count()===1,"real MathML and SVG");
 await page.waitForFunction(()=>!document.querySelector("#ask").disabled);
 const first=await page.locator("#chat-tools .solution-panel article").first().elementHandle();
 await page.getByRole("button",{name:"Visa nästa steg",exact:true}).click();
 check(await page.locator("#chat-tools .solution-panel math").count()===2&&await first.evaluate(e=>e.isConnected),"cumulative steps");
 const layout=await page.locator(".response-work").evaluate(e=>{const a=e.querySelector(".solution-panel").getBoundingClientRect(),b=e.querySelector(".visual-panel").getBoundingClientRect();return {a:a.toJSON(),b:b.toJSON()}});
 check(width<=720?layout.b.top>=layout.a.bottom:layout.b.left>=layout.a.right,"responsive side by side or stacked");
 await page.getByRole("button",{name:"Förklara detta steg bättre",exact:true}).first().click();
 await page.locator(".step-explanation").waitFor();
 check(sent[1].stepIndex===0&&sent[1].dialogueToken==="a".repeat(48),"specific step clicked, server token");
 check(await first.evaluate(e=>e.isConnected)&&await page.locator("#chat-tools .solution-panel math").count()===2,"inline explanation keeps solution");
 await page.waitForFunction(()=>!document.querySelector("#ask").disabled);
 const output=join(process.env.RUNNER_TEMP||tmpdir(),"jafla-local-figure-qa");mkdirSync(output,{recursive:true});
 await page.screenshot({path:join(output,"tutor-"+engineName+"-"+width+"-steps.png"),fullPage:true});
 await page.getByRole("button",{name:"Varför blir grafen symmetrisk?",exact:true}).click();
 check(await page.locator("#question").inputValue()==="Varför blir grafen symmetrisk?"&&calls===2,"suggestion editable and not submitted");
 await page.locator("#ask").click();await page.waitForFunction(()=>document.querySelector(".past-tools")!==null);
 check(await first.evaluate(e=>e.isConnected)&&await page.locator(".past-tools math").count()>=2,"prior visible solution retained on new turn");
 check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"no full-page overflow");
 await page.waitForFunction(()=>!document.querySelector("#ask").disabled);
 await page.locator("#new-dialogue").click();await page.waitForFunction(()=>!document.querySelector("#welcome").hidden);
 check(await page.locator("#chat-history .turn").count()===0&&await page.locator("#chat-tools").evaluate(e=>e.childNodes.length===0),"clear temporary interface");
 check(errors.length===0&&network.every(u=>u.startsWith(origin+"/")),"no errors or external resources");
 console.log("PASS",n,"real structured tutor page and explicitly synthetic UI-response assertions",engineName,width);
 await context.close();
}finally{service?.halt();await browser?.close();service?.server.closeAllConnections();if(service)await new Promise(r=>service.server.close(r));model.closeAllConnections();await new Promise(r=>model.close(r));store?.close();rmSync(dir,{recursive:true,force:true})}
