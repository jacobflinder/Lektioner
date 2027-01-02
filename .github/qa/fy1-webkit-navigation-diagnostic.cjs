'use strict';
const {webkit,chromium}=require('playwright');
const {execFileSync}=require('node:child_process');
const base='http://127.0.0.1:8123/';
const plan='fy1/planering/';
const routes=['karnreaktioner','aktivitet-och-halveringstid','stralning-moter-materia'];
const baseline=process.env.BASE_SHA;
const oldPlan=execFileSync('git',['show',baseline+':fy1/planering/index.html'],{encoding:'utf8'});
const currentPlan=require('node:fs').readFileSync('fy1/planering/index.html','utf8');
(async()=>{
for(const engine of [webkit,chromium])for(const scenario of ['current','base-plan','no-auto-scroll','no-smooth','fresh-page-per-route','direct-navigation','no-lesson-scripts']){
 const browser=await engine.launch();const observations=[];
 try{
 let page=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'reduce'});
 page.on('crash',()=>observations.push('CRASH'));
 await page.route('**/fy1/planering/**',async route=>{
  if(route.request().resourceType()!=='document')return route.continue();
  let html=scenario==='base-plan'?oldPlan:currentPlan;
  if(scenario==='no-auto-scroll')html=html.replace('target.scrollIntoView({block:\'start\'});','');
  if(scenario==='no-smooth')html=html.replace('html{scroll-behavior:smooth}','html{scroll-behavior:auto}');
  await route.fulfill({contentType:'text/html; charset=utf-8',body:html});
 });
 if(scenario==='no-lesson-scripts')await page.route('**/fy1/kapitel-9/*/',async route=>{
  if(route.request().resourceType()!=='document')return route.continue();
  const response=await route.fetch();const html=(await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  await route.fulfill({response,body:html});
 });
 for(const [i,slug] of routes.entries()){
  if(scenario==='fresh-page-per-route'&&i){await page.close();page=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'reduce'});}
  const hash=i===2?'#v2027-3':'#v2027-2';
  await page.goto(base+plan+hash,{waitUntil:'load',timeout:12000});
  await page.waitForFunction(h=>document.querySelector(h)?.open,hash,{timeout:5000});
  const link=page.locator(hash+' a[href^="../kapitel-9/'+slug+'/"]').first();
  const href=await link.getAttribute('href');
  observations.push('start '+slug);
  if(scenario==='direct-navigation')await page.goto(new URL(href,page.url()).href,{waitUntil:'load',timeout:12000});
  else await link.click({timeout:12000});
  await page.waitForURL(u=>u.pathname.endsWith('/'+slug+'/'),{waitUntil:'load',timeout:12000});
  observations.push('loaded '+slug);
  await page.goBack({waitUntil:'load',timeout:12000});
  observations.push('back '+slug);
 }
 }catch(e){observations.push(String(e).slice(0,250));}
 finally{await browser.close().catch(()=>{});}
 console.log(engine.name(),scenario,JSON.stringify(observations));
}
})().catch(e=>{console.error(e);process.exitCode=1;});
