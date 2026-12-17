import assert from "node:assert/strict";
import {chromium,webkit} from "playwright";
const base=process.env.JAFLA_LAB_ORIGIN??"http://127.0.0.1:8795",engine=process.env.ENGINE==="webkit"?webkit:chromium;
const browser=await engine.launch({headless:true});
try{
 for(const [lesson,count,cards,examples] of [["fy1",14,9,156],["ma3c",10,5,108]])for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on("pageerror",e=>errors.push(String(e.message)));
  await page.addInitScript(()=>{
   if(window!==window.top)return;
   if(!navigator.gpu)Object.defineProperty(navigator,"gpu",{configurable:true,value:{}});
   window.__calls=[];window.__outputs=[];
   window.Worker=class{postMessage(d){window.__calls.push({type:d.type,messages:d.messages,model:d.model,thinking:d.thinking});const answer=(d.type==="load"?null:window.__outputs.shift())??'{"outcome":"answer","answer":"Test av $x=5$.","citations":["L2"],"steps":[{"title":"Första steget","text":"Beräkna $x=5$."}],"suggestions":["Varför?"],"figure":{"version":1,"kind":"right-triangle","legs":[6,8]}}';queueMicrotask(()=>this.onmessage?.({data:d.type==="load"?{type:"ready"}:{type:"answer",request:d.request,answer,tokens:50,inputTokens:1000,ms:1}}));}terminate(){}};
  });
  await page.goto(base+"/jafla/ai-labb-hela/?lesson="+lesson+"&model=qwen");
  await page.waitForFunction(()=>document.querySelector("#coverage")?.textContent?.includes("kunskapskort från 2.0"),{},{timeout:25000});
  const coverage=await page.locator("#coverage").textContent();assert.match(coverage,new RegExp(count+" / "+count+" lektionsbilder"));assert.match(coverage,new RegExp(cards+" kunskapskort"));assert.match(coverage,new RegExp(examples+" förberedda övningar"));
  const text=await page.locator("#underlag").textContent();for(let i=1;i<=count;i++){assert.ok(text.includes("[L"+i+"]"));assert.ok(text.includes("[P"+i+"]"));}
  for(let i=1;i<=cards;i++)assert.ok(text.includes("[K"+i+"]"));
  await page.locator("#question").fill("Kan du ge en fullständig lösning och visa en figur?");
  await page.locator("#ask").click();
  await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Testsvaret är klart"));
  assert.equal(await page.locator(".tutor details.step").count(),1);
  assert.ok(await page.locator(".tutor math").count()>0);
  assert.equal(await page.locator(".figure img").count(),1);
  await page.getByRole("button",{name:"Visa nästa figursteg",exact:true}).click();await page.getByRole("button",{name:"Visa nästa figursteg",exact:true}).click();
  assert.ok(await page.locator(".figure math").count()>0);
  const calls=await page.evaluate(()=>window.__calls);assert.equal(calls.filter(c=>c.type==="ask").length,1);const input=calls.find(c=>c.type==="ask").messages.at(-1).content;for(let i=1;i<=count;i++)assert.ok(input.includes("[L"+i+"]"));
  assert.ok(input.includes("[P"+count+"]")&&input.includes("[K"+cards+"]"));
  assert.ok(input.includes("fullständig lösning"));
  const system=calls.find(c=>c.type==="ask").messages[0].content;assert.ok(system.includes("Förmedla hela den valda webblektionens innehåll så att eleven lär sig"));assert.ok(system.includes("din förstahandsmetod; byt inte metod på eget initiativ"));assert.ok(system.includes("Vid konflikt: följ webblektionens metod"));
  await page.evaluate(()=>window.__outputs.push('{"requests":[{"kind":"evaluate","expression":{"op":"number","value":"5"}}]}','{"answer":"Jag fick fem.","steps":[],"suggestions":[],"figure":null}'));
  // next call uses loaded model and numeric tool round
  await page.locator("#question").fill("Beräkna fem");await page.locator("#ask").click();await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Testsvaret är klart")&&document.querySelector("#history").textContent.includes("Jag fick fem."));
  const next=await page.evaluate(()=>window.__calls.at(-1));assert.ok(next.messages.at(-1).content.includes('"value":5'));
  await page.evaluate(()=>window.__outputs.push("Ett rått, ostrukturerat testsvar."));await page.locator("#question").fill("Förklara");await page.locator("#ask").click();await page.waitForFunction(()=>document.querySelector("#history").textContent.includes("Ett rått, ostrukturerat testsvar."));
  assert.ok(await page.locator("#history").textContent().then(x=>x.includes("råa svar visas ändå")));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),"Horisontell overflow");
  assert.ok(!errors.some(x=>/SyntaxError|ReferenceError|TypeError/.test(x)),errors.join("\n"));
  await page.close();
 }
 console.log("PASS: båda hellektioner, två bredder, mockad modell, alla källbilder, kort, figurer, MathML och verktygsrunda.");
}finally{await browser.close();}
