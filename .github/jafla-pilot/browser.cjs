const {chromium,webkit}=require("playwright");const assert=require("node:assert/strict");const {spawn}=require("node:child_process");
(async()=>{
 const port=8787,url="http://127.0.0.1:"+port;const child=spawn(process.execPath,[".github/jafla-pilot/server.mjs"],{env:{...process.env,JAFLA_MODE:"mock",JAFLA_PORT:String(port),JAFLA_PILOT_TOKEN:""},stdio:"ignore"});
 let browser;
 try{
  for(let i=0;i<60;i++){try{if((await fetch(url+"/api/status")).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
  browser=await (process.env.ENGINE==="webkit"?webkit:chromium).launch({headless:true});
  const width=Number(process.env.WIDTH||390),page=await browser.newPage({viewport:{width,height:900}}),errors=[];
  page.on("pageerror",e=>errors.push(String(e)));await page.goto(url);
  await page.getByText("Simuleringsläge · inga betalda AI-anrop").waitFor();
  await page.locator("#course").selectOption("Ma5");await page.locator("#question").fill("kombinationer utan repetition");await page.locator("#synthetic").check();await page.locator("#submit").click();await page.waitForFunction(()=>document.querySelector("#answer").textContent.startsWith("SIMULERING"));
  assert.ok(await page.locator("#sources li").count()>0);assert.match(await page.locator("#sources").innerText(),/inte godkänd/);
  await page.locator("#question").fill("Ge mig facit till nästa Veckokoll");await page.locator("#submit").click();await page.getByText("lämnar inte ut provfrågor",{exact:false}).waitFor();assert.equal(await page.locator("#sources li").count(),0);
  await page.locator("#operation").selectOption("force");await page.locator("#math-synthetic").check();await page.locator("#math-submit").click();await page.getByText("Oberoende symbolisk/numerisk kontroll",{exact:false}).waitFor();
  assert.ok(await page.locator("#math-results math").count()>=2);assert.match(await page.locator("#math-results").textContent(),/3/);
  await page.locator("#math-mass").fill("0");await page.locator("#math-submit").click();await page.getByText("massan positiv",{exact:false}).waitFor();assert.equal(await page.locator("#math-results math").count(),0);

  // Synthetic canvas-generated PNG. Reading and preparation must be entirely local.
  const network=[];page.on("request",r=>network.push(r.url()));
  const png=await page.evaluate(()=>{const c=document.createElement("canvas");c.width=600;c.height=400;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,600,400);x.fillStyle="#000";x.font="36px sans-serif";x.fillText("2x + 3 = 7",40,70);x.fillText("2x = 4",40,130);return c.toDataURL("image/png").split(",")[1];});
  await page.locator("#photo-synthetic").check();await page.locator("#photo-file").setInputFiles({name:"synthetic.png",mimeType:"image/png",buffer:Buffer.from(png,"base64")});
  await page.getByText("Lokal förhandsvisning, 600 × 400 px.",{exact:false}).waitFor();assert.equal(await page.locator("#photo-canvas").isVisible(),true);
  await page.locator("#photo-transcript").fill("2x ? 3 = 7");await page.locator("#photo-confirm").check();assert.equal(await page.locator("#photo-use").isEnabled(),false);
  await page.locator("#photo-transcript").fill("2x + 3 = 7\n2x = 4");assert.equal(await page.locator("#photo-confirm").isChecked(),false);await page.locator("#photo-confirm").check();await page.locator("#photo-use").click();assert.match(await page.locator("#question").inputValue(),/Manuellt avläst/);assert.match(await page.locator("#question").inputValue(),/2x = 4/);
  assert.deepEqual(network,[],"Preparing photo or copying text must not make any network request");
  await page.locator("#photo-clear").click();assert.equal(await page.locator("#photo-canvas").isVisible(),false);assert.equal(await page.locator("#photo-transcript").inputValue(),"");

  const safeMath=await page.evaluate(()=>{
   const good=document.createElement("div"),bad=document.createElement("div");
   renderMath({mathml:"<mfrac><mn>1</mn><mn>2</mn></mfrac>",text:"1/2"},good);
   renderMath({mathml:'<mtext><script>alert(1)</script></mtext>',text:"Säker textfallback"},bad);
   return {fraction:!!good.querySelector("math mfrac"),badScript:!!bad.querySelector("script"),fallback:bad.textContent};
  });
  assert.deepEqual(safeMath,{fraction:true,badScript:false,fallback:"Säker textfallback"});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  assert.deepEqual(errors,[]);console.log("PASS private mock UI, sources, protected question, genuine local SymPy MathML, invalid mass, local photo preparation without network, no horizontal overflow",process.env.ENGINE,width);
 }finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exit(1)});
