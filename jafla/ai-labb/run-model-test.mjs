// Kör med riktig installerad Chrome, ingen mock och ingen fjärrinferens.
// node jafla/ai-labb/run-model-test.mjs qwen|gemma|qwen08 [trig|induktion|lada] (JAFLA_THINKING=0 för direktläge, JAFLA_REVIEW=1 för extra AI-granskning)
// Server: python3 -m http.server 8795 --bind 127.0.0.1
import {chromium} from 'playwright';
import fs from 'node:fs/promises';
import {lessons,models} from './context.mjs';
const cases=JSON.parse(await fs.readFile(new URL('./benchmark-cases.json',import.meta.url),'utf8'));
const model=process.argv[2],only=process.argv[3],review=process.env.JAFLA_REVIEW==='1',thinking=!review&&process.env.JAFLA_THINKING!=='0',mode=review?'review':thinking?'think':'fast';
if(!Object.hasOwn(models,model)||only&&!Object.hasOwn(lessons,only))throw Error('Ange qwen, gemma eller qwen08; valfri lektion trig, induktion, lada.');
const origin=process.env.JAFLA_LAB_ORIGIN||'http://127.0.0.1:8795';
const file='jafla-benchmark-'+model+'-'+mode+'-'+new Date().toISOString().replaceAll(':','-')+'.json';
const out={format:'Jafla-lärarbenchmark-2',model:models[model],testMode:mode,started:new Date().toISOString(),results:[]};
const save=()=>fs.writeFile(file,JSON.stringify(out,null,2));
const browser=await chromium.launch({channel:'chrome',headless:false});
try{
 for(const [lid,l] of Object.entries(lessons)){
  if(only&&only!==lid)continue;
  const page=await browser.newPage({viewport:{width:1440,height:950}});
  page.setDefaultTimeout(30000);
  await page.goto(origin+'/jafla/ai-labb/?lesson='+lid+'&model='+model+(review?'&review=1':thinking?'':'&thinking=0'));
  await page.waitForFunction(()=>document.querySelector('#slide')?.textContent?.startsWith('Bild 1 ·'));
  const f=page.frameLocator('#lesson');let prev=null;
  for(const test of cases.filter(x=>x.lesson===lid)){
   const record={...test,model,answer:null,mode:null,metrics:null,context:null,error:null,review:'Ej bedömt'};
   try{
    if(prev!==test.slide){
      await f.locator('#jump').selectOption({index:test.slide});
      await page.waitForFunction(i=>document.querySelector('#slide')?.textContent?.startsWith('Bild '+(i+1)+' ·')&&!document.querySelector('#question').disabled,test.slide);
      prev=test.slide;
    }
    if(!test.followup)await page.locator('#clear').click();
    if(!(await page.evaluate(()=>Boolean(navigator.gpu))))throw Error('WebGPU saknas');
    await page.locator('#question').fill(test.question);
    record.context=await page.locator('#context').textContent();
    await page.locator('#ask').click();
    await page.waitForFunction(()=>{const a=document.querySelector('#answer').textContent,s=document.querySelector('#status').textContent;return (!document.querySelector('#ask').disabled&&a!=='Modellen arbetar …'&&a!=='Inget svar ännu.'&&!a.startsWith('Startar Jafla'))||s.startsWith('Modellfel:')},null,{timeout:1200000});
    const status=await page.locator('#status').textContent();
    if(status.startsWith('Modellfel:'))throw Error(status);
    record.answer=await page.locator('#answer').textContent();
    record.metrics=await page.locator('#metrics').textContent();
    record.mode=record.metrics?mode:'no-inference-or-error';
    record.status=status;
    if(await page.locator('#export').isEnabled()){
     const dl=page.waitForEvent('download');await page.locator('#export').click();const download=await dl;
     const data=JSON.parse(await fs.readFile(await download.path(),'utf8'));record.rawResult=data.results.at(-1);await download.delete();
    }
    console.log(test.id,record.mode,record.metrics);
   }catch(e){record.error=String(e);console.error(test.id,record.error)}
   out.results.push(record);await save();
   if(record.error)break;
  }
  await page.close();
 }
}finally{await browser.close();await save()}
console.log('Resultat:',file,'; inga automatiska kvalitetsbetyg. Kontrollera varje svar mot criteria.');
