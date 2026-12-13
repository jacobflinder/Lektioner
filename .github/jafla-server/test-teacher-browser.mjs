import assert from "node:assert/strict";
import http from "node:http";
import {execFileSync} from "node:child_process";
import {mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {chromium,webkit} from "playwright";
import {createTeacherService} from "./teacher-service.mjs";
import {openUsage,provisionUsage} from "./usage-store.mjs";
const revision=process.argv[2],engineName=process.env.ENGINE||"chromium",width=Number(process.env.WIDTH||390);
const directory=mkdtempSync(join(tmpdir(),"jafla-teacher-browser-")),db=join(directory,"usage.sqlite"),password="synthetic-browser-service-password";
let calls=[],n=0;
const check=(v,m)=>{assert.ok(v,m);n++};
const engine=http.createServer(async(req,res)=>{
 let raw="";for await(const c of req)raw+=c;
 const b=JSON.parse(raw);calls.push({path:req.url,b});
 if(req.url==="/v1/tokenize")return res.end(JSON.stringify({count:100,max_model_len:8192,tokens:Array(100).fill(1)}));
 const image=Array.isArray(b.messages[1].content),data=image?null:JSON.parse(b.messages[1].content);
 const content=image?{lines:[{text:"m=4 kg",uncertain:false},{text:"a=[?]",uncertain:true}]}:{outcome:"answer",answer:"",citations:[data.evidence[0].id],calculation:{kind:"force",values:{push:"12",friction:"4",mass:"4"},expected:"2"}};
 res.end(JSON.stringify({usage:{prompt_tokens:100,completion_tokens:30,total_tokens:130},choices:[{finish_reason:"stop",message:{role:"assistant",content:JSON.stringify(content)}}]}));
});
await new Promise(r=>engine.listen(0,"127.0.0.1",r));
let service,store,browser;
try{
 provisionUsage(db);store=openUsage(db);
 service=createTeacherService({library:{expectedRevision:revision,maxRequests:100,budgetUnits:819200,reserveUnits:8192},local:{port:engine.address().port,model:"synthetic-local",apiKey:"local-test-key",maxTokens:2048,omlxContextTokens:8192,omlxReasoning:"off"},store,password,allowSyntheticImages:true});
 await new Promise(r=>service.server.listen(0,"127.0.0.1",r));
 const origin="http://127.0.0.1:"+service.server.address().port;
 browser=await ({chromium,webkit})[engineName].launch();
 const context=await browser.newContext({viewport:{width,height:900},httpCredentials:{username:"jacob",password}});
 const page=await context.newPage(),requests=[],errors=[];
 page.on("request",r=>requests.push(r.url()));page.on("pageerror",e=>errors.push(String(e)));
 await context.route("**/*",route=>route.request().url().startsWith(origin+"/")?route.continue():route.abort());
 await page.goto(origin+"/pilot");
 await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Lärargodkända kurskort"));
 check(await page.getByRole("heading",{name:"Jafla – lokal lärarpilot"}).isVisible(),"pilot renders");
 const overflow=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,wide:[...document.querySelectorAll("body *")].filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,8).map(e=>({tag:e.tagName,id:e.id,width:e.getBoundingClientRect().width}))}));
 check(overflow.scroll<=overflow.width,"no initial overflow "+JSON.stringify(overflow));
 check((await page.locator("#lesson option").count())>0,"real lesson catalogue loaded");
 await page.locator("#course").selectOption("Ma5");
 check((await page.locator("#lesson option").count())>0&&(await page.locator("#lesson").inputValue()).startsWith("ma5/"),"course filters lessons");
 await page.locator("#course").selectOption("Fy1");
 await page.locator("#question").fill("Syntetisk fråga om en uträkning");
 if(service.status().approvedCards===0){
  await page.getByRole("button",{name:"Fråga Jafla"}).click();
  await page.waitForFunction(()=>document.querySelector("#result").textContent.includes("inga lärargodkända"));
  check(calls.length===0,"actual browser question denied before model");
 }
 await page.getByRole("button",{name:"Kör modell + oberoende kontroll"}).click();
 await page.waitForFunction(()=>document.querySelector("#result").textContent.includes("a (m/s²) = 2"));
 check((await page.locator("#result").innerText()).includes("Inte en fullständig lösning eller lärarattest"),"actual independent rows and non-attestation");
 check(calls.length===2,"browser invokes tokenization and generation, no external browser call");
 const png=execFileSync("python3",["-B","-c","from PIL import Image; import sys; Image.new('RGB',(16,16),'white').save(sys.stdout.buffer,format='PNG')"]);
 await page.locator("#file").setInputFiles({name:"synthetic.png",mimeType:"image/png",buffer:png});
 await page.getByRole("button",{name:"Läs av bild"}).click();
 await page.locator("#review").waitFor({state:"visible"});
 check((await page.locator("#lines textarea").count())===2&&(await page.locator("#lines textarea").nth(1).inputValue())==="a=[?]","actual image transcription and uncertainty rendered");
 await page.getByRole("button",{name:"Bekräfta och begär återkoppling"}).click();
 await page.waitForFunction(()=>document.querySelector("#result").textContent.includes("Bekräfta först"));
 check(calls.length===3,"no implicit correction");
 await page.locator("#confirmCheck").check();
 await page.getByRole("button",{name:"Bekräfta och begär återkoppling"}).click();
 await page.waitForFunction(()=>document.querySelector("#result").textContent.includes("behöver fortfarande"));
 check(calls.length===3,"cannot confirm unresolved symbol");
 await page.locator("#lines textarea").nth(1).fill("a=2");
 if(service.status().approvedCards===0){
  await page.getByRole("button",{name:"Bekräfta och begär återkoppling"}).click();
  await page.waitForFunction(()=>document.querySelector("#result").textContent.includes("inga lärargodkända"));
  check(calls.length===3,"image confirmation does not bypass source gate");
  await page.locator("#review").waitFor({state:"hidden"});
 }else{
  await page.getByRole("button",{name:"Kassera bildgranskning"}).click();
  await page.locator("#review").waitFor({state:"hidden"});
 }
 await page.locator("summary").click();
 check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"no overflow with technical details");
 await page.getByRole("link",{name:"Lärarpanel och paus"}).click();
 check(await page.getByRole("heading",{name:"Jafla – lärarens kontrollpanel"}).isVisible(),"live panel accessible");
 check((await page.locator("body").innerText()).includes("Fast syntetiskt kontrollproblem"),"actual pilot aggregate displayed");
 check(errors.length===0&&requests.every(u=>u.startsWith(origin+"/")),"no browser errors or external resources");
 console.log("PASS",n,"integrated teacher browser assertions",engineName,width);
 await context.close();
}finally{service?.halt();await browser?.close();service?.server.closeAllConnections();if(service)await new Promise(r=>service.server.close(r));engine.closeAllConnections();await new Promise(r=>engine.close(r));store?.close();rmSync(directory,{recursive:true,force:true})}
