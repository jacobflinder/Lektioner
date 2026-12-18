import assert from "node:assert/strict";
import {chromium,webkit} from "playwright";
const base=process.env.JAFLA_LAB_ORIGIN??"http://127.0.0.1:8795",engine=process.env.ENGINE==="webkit"?webkit:chromium;
const browser=await engine.launch({headless:true,...(process.env.JAFLA_BROWSER_EXECUTABLE?{executablePath:process.env.JAFLA_BROWSER_EXECUTABLE}:{})});
try{
 for(const [lesson,count,cards,examples] of [["fy1",14,9,156],["ma3c",10,5,108]])for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on("pageerror",e=>errors.push(String(e.message)));
  await page.addInitScript(()=>{
   if(window!==window.top)return;
   if(!navigator.gpu)Object.defineProperty(navigator,"gpu",{configurable:true,value:{}});
   window.__calls=[];window.__outputs=[];
   window.Worker=class{postMessage(d){window.__calls.push({type:d.type,messages:d.messages,model:d.model,thinking:d.thinking,maxInputTokens:d.maxInputTokens,maxNewTokens:d.maxNewTokens});const answer=(d.type==="load"?null:window.__outputs.shift())??'{"outcome":"answer","answer":"Test av $x=5$.","citations":["L2"],"steps":[{"title":"Första steget","text":"Beräkna $x=5$."}],"suggestions":["Varför?"],"figure":{"version":1,"kind":"right-triangle","legs":[6,8]}}';queueMicrotask(()=>this.onmessage?.({data:d.type==="load"?{type:"ready"}:answer?.error?{type:"error",request:d.request,error:answer.error}:{type:"answer",request:d.request,answer:typeof answer==="object"?answer.answer:answer,hitLimit:!!answer?.hitLimit,tokens:50,inputTokens:1000,ms:1}}));}terminate(){}};
  });
  await page.goto(base+"/jafla/ai-labb-hela/?lesson="+lesson+"&model=qwen");
  await page.waitForFunction(()=>document.querySelector("#coverage")?.textContent?.includes("kunskapskort från 2.0"),{},{timeout:25000});
  const coverage=await page.locator("#coverage").textContent();assert.match(coverage,new RegExp(count+" / "+count+" lektionsbilder"));assert.match(coverage,new RegExp(cards+" kunskapskort"));assert.match(coverage,new RegExp(examples+" förberedda övningar"));
  const text=await page.locator("#underlag").textContent();for(let i=1;i<=count;i++){assert.ok(text.includes("[L"+i+"]"));assert.ok(text.includes("[P"+i+"]"));}
  for(let i=1;i<=cards;i++)assert.ok(text.includes("[K"+i+"]"));
  assert.equal(await page.locator("#answer-style").inputValue(),"guide");
  const frame=page.frameLocator("#lesson");
  async function guide(q,output,ok=true){
   await page.evaluate(o=>window.__outputs.push(o),JSON.stringify(output));
   await page.locator("#question").fill(q);await page.locator("#ask").click();
   await page.waitForFunction(ok=>document.querySelector("#status").textContent.includes(ok?"Guideval klart":"Guidefel"),ok);
  }
  async function lookup(q,n,expected){
   const calls=await page.evaluate(()=>window.__calls.length);
   await page.locator("#question").fill(q);await page.locator("#ask").click();
   await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Guideval klart"));
   assert.equal(await page.evaluate(()=>window.__calls.length),calls,"Direkt källträff får inte använda AI");
   const msg=page.locator(".tutor").last();assert.match(await msg.textContent(),/ingen AI-inferens/);
   assert.match(await msg.textContent(),expected);
   if(n){assert.match(await page.locator("#slide").textContent(),new RegExp("Aktuell bild "+n+" av"));assert.ok(await msg.locator(".guide-answer").count());}
   const r=JSON.parse(await page.locator("#diagnostics").textContent());assert.equal(r.routeMethod,"local-search");assert.equal(r.raw.length,0);
   return msg;
  }
  // No model calls for independent retrieval, figures or feedback.
  const callsBeforePractice=await page.evaluate(()=>window.__calls.length);
  await page.locator("#train").click();
  const dlg=page.locator("#training");
  assert.ok(await dlg.isVisible());
  assert.equal(await dlg.locator(".training-option").count(),0);
  assert.equal(await dlg.getByRole("button",{name:"Visa en ledtråd"}).count(),0);
  assert.ok(await dlg.locator(lesson==="fy1"?"math":"svg").count()>0);
  await dlg.getByRole("button",{name:"Jag har gjort ett eget försök"}).click();
  await dlg.locator(".training-option").first().click();
  await dlg.getByRole("button",{name:"Nästa övning",exact:true}).click();
  await dlg.getByRole("button",{name:"Jag har gjort ett eget försök"}).click();
  await dlg.getByRole("button",{name:"Visa en ledtråd"}).click();
  await dlg.getByRole("button",{name:"Visa nästa lösningssteg"}).click();
  await dlg.locator(".training-option").first().click();
  await dlg.getByRole("button",{name:"Nästa övning",exact:true}).click();
  await dlg.getByRole("button",{name:"Jag har gjort ett eget försök"}).click();
  assert.equal(await dlg.getByRole("button",{name:"Visa nästa lösningssteg"}).count(),0);
  await dlg.locator(".training-option").first().click();
  await dlg.getByRole("button",{name:"Nästa övning",exact:true}).click();
  assert.equal(await dlg.getByRole("button",{name:"Visa en ledtråd"}).count(),0);
  await dlg.getByRole("button",{name:"Jag har gjort ett eget försök"}).click();
  await dlg.locator(".training-option").first().click();
  await dlg.getByRole("button",{name:"Visa sammanställning"}).click();
  assert.match(await dlg.textContent(),/1 ledtråd, 1 visade steg/);
  assert.match(await dlg.textContent(),/Inget betyg/);
  await dlg.getByRole("button",{name:"Tillbaka till lektionen"}).click();
  await page.locator("#repeat").click();
  assert.match(await dlg.textContent(),/Repetera utan stöd/);
  await dlg.getByRole("button",{name:"Jag kan inte ännu"}).click();
  await dlg.getByRole("button",{name:"Visa sammanställning"}).click();
  await dlg.getByRole("button",{name:"Tillbaka till lektionen"}).click();
  assert.equal(await page.evaluate(()=>window.__calls.length),callsBeforePractice);
  if(lesson==="fy1"){
   await lookup("Kan du förklara skillnaden mellan B+ och B- sönderfall",4,/neutron blir proton/);
   await lookup("b + b- vad är skillnaden",4,/neutron blir proton/);
   await lookup("b\n+\nb\n- vad är skillnaden",4,/neutron blir proton/);
   const answer=await lookup("Hur mycket massa försvinner om 1.34 Mev frigörs?",8,/Dina värden · lokal beräkning/);
   assert.match(await answer.textContent(),/2,389 · 10⁻³⁰ kg/);
   await page.locator("#clear").click();
  }
  if(lesson==="fy1"){
   // Real reported questions, actual lesson DOM and help bank; no fabricated model output.
   const uranium=await lookup("Hur kan uran bli bly",12,/En sönderfallskedja börjar med uran-238 och slutar med stabilt bly-206/);
   assert.match(await uranium.textContent(),/Alfa minskar masstalet med fyra och atomnumret med två/);
   assert.doesNotMatch(await uranium.textContent(),/8 alfasönderfall och 6 betaminussönderfall/);
   await page.locator("#model").selectOption("qwen08");
   const mass=await lookup("Hur fungerar massdefekt",8,/mindre massa än de fria partiklarna tillsammans/);
   assert.match(await mass.textContent(),/Massa och energi hänger ihop/);
   assert.doesNotMatch(await mass.textContent(),/Masstalet räknar protoner/);
   assert.equal(await mass.locator(".guide-answer math").count(),2);
   const shapes=await mass.locator(".guide-math-scroll math").evaluateAll(ms=>ms.map(m=>({height:m.getBoundingClientRect().height,scrollHeight:m.parentElement.clientHeight})));
   assert.ok(shapes.length===2&&shapes.every(s=>s.height>=14&&s.scrollHeight>=s.height),"MathML ska få full höjd");
   await page.locator("#model").selectOption("qwen");
   await lookup("Vad är massdefekten?",8,/Skillnaden kallas massdefekt/);
   await lookup("Hur kan bly bli uran",null,/Ingen direkt källförklaring/);
   await page.locator("#clear").click();
  }else{
   await lookup("Vad är tangens?",3,/Likformighet gör kvoterna oberoende/);
   await page.locator("#clear").click();
  }
  // Existing teacher comparison: raw model routing is not silently overridden.
  await page.locator("#answer-style").selectOption("guide-ai");
  if(lesson==="fy1"){
   await frame.locator("#jump").selectOption("0");
   await guide("Hur kan bly bli uran",{s:[],a:"open"});
   assert.match(await page.locator("#status").textContent(),/Ingen bild vald/);
   assert.equal(await page.locator(".guide-answer").count(),0);
   assert.match(await page.locator("#history").textContent(),/Närliggande material \(ordsökning, inte svar på frågan\)/);
   assert.match(await page.locator("#history").textContent(),/åtgärd utan bild/);
   assert.match(await page.locator("#slide").textContent(),/Aktuell bild 1 av/);
   await page.locator("#clear").click();
   await guide("Hur kan uran bli bly?",{s:[12,3,4],a:"step"});
   assert.match(await page.locator("#slide").textContent(),/Aktuell bild 12/);
   const answer=page.locator(".guide-answer").last();
   assert.match(await answer.textContent(),/En sönderfallskedja börjar med uran-238 och slutar med stabilt bly-206/);
   assert.match(await answer.textContent(),/Alfa minskar masstalet med fyra och atomnumret med två/);
   assert.ok(await answer.locator("math").count()>0);
   assert.doesNotMatch(await answer.textContent(),/8 alfasönderfall och 6 betaminussönderfall/);
   assert.match(await page.locator("#history").textContent(),/Fortsätt i lektionen/);
   assert.equal(await frame.locator("#bild-12 .step.open").count(),0);
   await page.getByRole("button",{name:"Visa nästa lektionssteg",exact:true}).click();
   assert.equal(await frame.locator("#bild-12 .step.open").count(),1);
   await page.getByRole("button",{name:"Markera synlig formel",exact:true}).click();
   assert.ok(await frame.locator("#bild-12 [data-guide-mark]").count()>0);
   await guide("Visa beta plus",{s:[4],a:"beta+"});
   await page.getByRole("button",{name:"Använd: Visa beta-plus",exact:true}).click();
   assert.equal(await frame.locator('[data-beta="plus"]').getAttribute("aria-pressed"),"true");
   await guide("Hur korrigeras elektronmassorna vid beta plus?",{s:[10],a:"el+"});
   await page.getByRole("button",{name:"Använd: Elektronmassor: beta-plus",exact:true}).click();
   assert.equal(await frame.locator("[data-nuclear-electrons]").getAttribute("data-nuclear-selected"),"plus");
  }else{
   await guide("En stege 5 m lutar 65° mot marken. Hur högt når den?",{s:[3],a:"tri",v:65,l:5,u:"m",k:"c",x:"a"});
   assert.match(await page.locator("#slide").textContent(),/Aktuell bild 3/);
   assert.ok(await page.locator(".guide-answer math mfrac").count()>=3);
   assert.match(await page.locator(".guide-answer").textContent(),/Likformighet gör kvoterna oberoende/);
   assert.doesNotMatch(await page.locator(".guide-answer").textContent(),/4,53/);
   assert.equal(await frame.locator("[data-guide-adapted]").count(),0);
   await page.getByRole("button",{name:"Använd: Pröva egna triangelvärden",exact:true}).click();
   const panel=frame.locator("[data-guide-adapted]");
   assert.match(await panel.textContent(),/65°, hypotenusa: 5\s*m/);
   assert.equal(await panel.locator("[data-guide-calculation] math").count(),0);
   assert.equal(await frame.locator(".slide.active [data-right-triangle]").count(),1);
   for(let i=0;i<4;i++)await panel.getByRole("button",{name:"Visa nästa steg",exact:true}).click();
   assert.match(await panel.textContent(),/4,53/);
   assert.equal(await panel.locator("[data-guide-calculation] math").count(),4);
   await guide("Visa skalfaktor 2,5",{s:[1],a:"scale",k:2.5});
   await page.getByRole("button",{name:"Använd: Ändra skalfaktor",exact:true}).click();
   assert.equal(await frame.locator("#trig-scale-k").inputValue(),"2.5");
   assert.equal(await frame.locator("[data-trig-triangle=scaled]").getAttribute("data-k"),"2.5");
   await guide("En stege 5 m lutar 65°",{s:[3],a:"tri",v:66,l:5,u:"m",k:"c",x:"a"},false);
   assert.equal(await frame.locator("[data-guide-adapted]").count(),0);
  }
  await page.locator("#answer-style").selectOption("guide");
  await guide(lesson==="fy1"?"Hur hänger massdefekt och energi ihop?":"Hur räknar jag vinkeln när två sidor är kända?",{s:[lesson==="fy1"?8:7],a:"open"});
  const rankedCall=await page.evaluate(()=>window.__calls.at(-1));assert.match(rankedCall.messages.at(-1).content,/Lokal ordsökning/);
  await guide("Var finns exempeluppgifter?",{s:[2],a:"practice"});
  assert.match(await page.locator("#history").textContent(),/Öppna Jafla-övningar · bild 2/);
  await page.getByRole("button",{name:"Öppna Jafla-övningar · bild 2",exact:true}).click();
  assert.equal(await frame.locator("#jafla-launch").getAttribute("aria-expanded"),"true");
  const guideCalls=await page.evaluate(()=>window.__calls.filter(c=>c.type==="ask"));
  assert.ok(guideCalls.every(c=>c.maxNewTokens===96&&c.thinking===false));
  assert.match(guideCalls[0].messages[0].content,/Lektionskarta/);
  await page.locator("#clear").click();await page.evaluate(()=>window.__calls=[]);
  await page.locator("#answer-style").selectOption("dialog");
  assert.equal(await page.locator("#answer-style").inputValue(),"dialog");
  await page.evaluate(()=>window.__outputs.push("Detta är ett vanligt lärarsvar."));
  await page.locator("#question").fill("Vad är derivatans definition?");await page.locator("#ask").click();
  await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Testsvaret är klart"));
  assert.match(await page.locator("#history").textContent(),/vanligt lärarsvar/);
  assert.ok(!(await page.locator("#history").textContent()).includes("råa svar visas ändå"));
  const plain=await page.evaluate(()=>window.__calls.find(c=>c.type==="ask"));
  assert.equal(plain.maxNewTokens,176);assert.equal(plain.maxInputTokens,1536);
  assert.ok(plain.messages[0].content.includes("egna ämneskunskaper"));
  assert.ok(!plain.messages[0].content.includes("Returnera i första hand JSON"));
  const bufferErr="failed to call OrtRun(). ERROR_CODE: 1, ERROR_MESSAGE: Failed to download data from buffer. Failed to execute 'mapAsync' on 'GPUBuffer': [Invalid Buffer (unlabeled)] is invalid due to a previous error.";
  await page.evaluate(err=>window.__outputs.push({error:err},"Lärarsvaret efter nytt GPU-försök."),bufferErr);
  await page.locator("#question").fill(lesson==="fy1"?"Kan dotterkärnan vara tyngre?":"Vad är tangens?");await page.locator("#ask").click();
  await page.waitForFunction(()=>document.querySelector("#history").textContent.includes("Lärarsvaret efter nytt GPU-försök."));
  const bufferRetry=await page.evaluate(()=>window.__calls.slice(-3));
  assert.deepEqual(bufferRetry.map(c=>c.type),["ask","load","ask"]);assert.equal(bufferRetry[0].maxInputTokens,1536);assert.equal(bufferRetry[2].maxInputTokens,1024);assert.equal(bufferRetry[2].maxNewTokens,128);
  assert.equal(bufferRetry[1].model,"huggingworld/Qwen3.5-4B-ONNX");
  const missed="Jag var sjuk under lektionen och behöver få en tydlig förklaring. Jag tycker det är så svårt";
  await page.evaluate(()=>window.__outputs.push({answer:"Här är en komplett förklarande mening. Det viktiga att tän",hitLimit:true}));
  await page.locator("#question").fill(missed);await page.locator("#ask").click();
  await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Testsvaret är klart")&&document.querySelector("#history").textContent.includes("Här är en komplett"));
  assert.match(await page.locator("#history").textContent(),/Den ofullständiga slutmeningen finns i råsvaret/);
  assert.ok(!(await page.locator("#history").textContent()).includes("Det viktiga att tän"));
  assert.match(await page.locator("#diagnostics").textContent(),/Det viktiga att tän/);
  const catchup=await page.evaluate(()=>window.__calls.at(-1));
  assert.match(catchup.messages[0].content,/Börja i lektionsbild 1/);
  assert.match(catchup.messages[0].content,/\[A1\]/);assert.match(catchup.messages[0].content,/\[P1\]/);assert.equal(catchup.messages.at(-1).content,missed);
  if(lesson==="fy1")assert.match(catchup.messages[0].content,/Gamma: A och Z oförändrade/);
  await page.locator("#clear").click();
  await page.evaluate(()=>window.__outputs.push("Hur många neutroner har uran-238, atomnummer 92?"));
  await page.locator("#question").fill(missed);await page.locator("#ask").click();
  await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Testsvaret är klart"));
  await page.evaluate(()=>window.__outputs.push("238 är masstalet. Beräkna 238 minus 92."));
  await page.locator("#question").fill("238");await page.locator("#ask").click();
  await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Testsvaret är klart")&&document.querySelector("#history").textContent.includes("238 är masstalet"));
  await page.evaluate(()=>window.__outputs.push("Precis, 146! Vad bestämmer grundämnet?"));
  await page.locator("#question").fill("146");await page.locator("#ask").click();
  await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Testsvaret är klart")&&document.querySelector("#history").textContent.includes("Precis, 146!"));
  const followup=await page.evaluate(()=>window.__calls.at(-1));
  assert.equal(followup.maxInputTokens,1200);assert.equal(followup.maxNewTokens,112);
  assert.deepEqual(followup.messages.map(t=>t.role),["system","user","assistant","user","assistant","user"]);
  assert.equal(followup.messages.at(-1).content,"146");assert.equal(followup.messages.at(-3).content,"238");assert.match(followup.messages.at(-2).content,/Beräkna 238 minus 92/);
  await page.locator("#clear").click();await page.evaluate(()=>window.__calls=[]);
  await page.locator("#answer-style").selectOption("structured");
  await page.locator("#question").fill("Kan du ge en fullständig lösning och visa en figur?");
  await page.locator("#ask").click();
  await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Testsvaret är klart"));
  assert.equal(await page.locator(".tutor details.step").count(),1);
  assert.ok(await page.locator(".tutor math").count()>0);
  assert.equal(await page.locator(".figure img").count(),1);
  await page.getByRole("button",{name:"Visa nästa figursteg",exact:true}).click();await page.getByRole("button",{name:"Visa nästa figursteg",exact:true}).click();
  assert.ok(await page.locator(".figure math").count()>0);
  const calls=await page.evaluate(()=>window.__calls);assert.equal(calls.filter(c=>c.type==="ask").length,1);const input=calls.find(c=>c.type==="ask").messages.at(-1).content;for(let i=1;i<=count;i++)assert.ok(input.includes("[L"+i+"]"));
  assert.match(input,/\[P\d+\]/);assert.match(input,/\[K\d+\]/);assert.ok(calls.find(c=>c.type==="ask").maxInputTokens===4096);
  assert.ok(input.includes("fullständig lösning"));
  const system=calls.find(c=>c.type==="ask").messages[0].content;assert.ok(system.includes("Förmedla hela den valda webblektionens innehåll så att eleven lär sig"));assert.ok(system.includes("din förstahandsmetod; byt inte metod på eget initiativ"));assert.ok(system.includes("Vid konflikt: följ webblektionens metod"));
  await page.evaluate(()=>window.__outputs.push('{"requests":[{"kind":"evaluate","expression":{"op":"number","value":"5"}}]}','{"answer":"Jag fick fem.","steps":[],"suggestions":[],"figure":null}'));
  // next call uses loaded model and numeric tool round
  await page.locator("#question").fill("Beräkna fem");await page.locator("#ask").click();await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Testsvaret är klart")&&document.querySelector("#history").textContent.includes("Jag fick fem."));
  const next=await page.evaluate(()=>window.__calls.at(-1));assert.ok(next.messages.at(-1).content.includes('"value":5'));
  await page.evaluate(()=>window.__outputs.push("Ett rått, ostrukturerat testsvar."));await page.locator("#question").fill("Förklara");await page.locator("#ask").click();await page.waitForFunction(()=>document.querySelector("#history").textContent.includes("Ett rått, ostrukturerat testsvar."));
  assert.ok(await page.locator("#history").textContent().then(x=>x.includes("råa svar visas ändå")));
  const err="failed to call OrtRun(). ERROR_CODE: 6, ERROR_MESSAGE: std::bad_alloc";
  await page.evaluate(err=>window.__outputs.push({error:err},'{"answer":"Svar efter mindre underlag.","steps":[],"suggestions":[],"figure":null}'),err);
  await page.locator("#question").fill(lesson==="fy1"?"Kan dotterkärnan vara tyngre?":"Hur använder jag arcus?");
  await page.locator("#ask").click();
  await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Testsvaret är klart")&&document.querySelector("#history").textContent.includes("Svar efter mindre underlag."));
  const retry=await page.evaluate(()=>window.__calls.slice(-3));
  assert.deepEqual(retry.map(x=>x.type),["ask","load","ask"]);assert.equal(retry[0].maxInputTokens,4096);assert.equal(retry[2].maxInputTokens,3072);
  assert.ok(retry[2].messages.at(-1).content.length<retry[0].messages.at(-1).content.length);
  assert.equal(retry[1].model,"huggingworld/Qwen3.5-4B-ONNX");
  await page.evaluate(err=>window.__outputs.push({error:err},{error:err}),err);
  await page.locator("#question").fill("Förklara detta");await page.locator("#ask").click();
  await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("GPU-/minnesfel"));
  assert.match(await page.locator("#history").textContent(),/Inget AI-svar har skapats/);
  assert.ok(await page.locator("#stop").isDisabled());
  assert.equal(await page.locator("#question").inputValue(),"Förklara detta");assert.ok(await page.locator("#ask").isEnabled());
  await page.locator("#question").fill("Ny fråga");assert.ok(await page.locator("#ask").isEnabled());
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),"Horisontell overflow");
  assert.ok(!errors.some(x=>/SyntaxError|ReferenceError|TypeError/.test(x)),errors.join("\n"));
  await page.close();
 }
 console.log("PASS: båda hellektioner, två bredder, mockad modell, alla källbilder, kort, figurer, MathML och verktygsrunda.");
}finally{await browser.close();}

