const origin=process.env.JAFLA_V4_ORIGIN||'http://127.0.0.1:8874';
import {chromium,webkit} from 'playwright';import assert from 'node:assert/strict';import fs from 'node:fs';
const b=await (process.env.ENGINE==='webkit'?webkit:chromium).launch();const p=await b.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));const cases={fusion:7,medical:7,ac:5,em:3,sine:3,ambiguous:6,cosine:5,permutation:3,combination:2,probability:4};
try{let count=0;for(const width of [390,768,1280,1920]){
 await p.setViewportSize({width,height:width===390?844:width===1280?800:width===1920?1080:900});
 for(const l of Object.entries(JSON.parse(fs.readFileSync(new URL('./support-map.json',import.meta.url)))).map(([id,slides])=>({id,path:slides[0].sourcePath,slides}))){
  await p.goto(origin+'/'+l.path);if(await p.locator('#jump').count())await p.locator('#jump').selectOption({index:cases[l.id]});else for(let i=0;i<cases[l.id];i++)await p.locator('#next').click();await p.locator('button[data-jafla-source-help],#j15-open').click();
  const panel=p.frameLocator('[data-jafla-source-dialog]>iframe');await panel.locator('#context').filter({hasText:'Bild '+(cases[l.id]+1)+' ·'}).waitFor();
  const face=async expected=>{const avatar=panel.locator('header img');assert.match(await avatar.getAttribute('src'),new RegExp('pose-'+expected+'\\.jpg$'),'avatar pose '+l.id+' '+expected);assert.ok(await avatar.evaluate(async img=>{if(!img.complete)await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('avatar image load timeout')),10000);img.addEventListener('load',()=>{clearTimeout(timer);resolve()}, {once:true});img.addEventListener('error',()=>{clearTimeout(timer);reject(new Error('avatar image failed to load'))}, {once:true})});if(typeof img.decode==='function')await img.decode();return img.complete&&img.naturalWidth>0}),'avatar image loaded '+l.id+' '+expected)};
  await face(0);
  for(const mode of ['difficult','summary','prior','explain','example','practice','test','challenge']){
   await panel.locator('[data-mode='+mode+']').click();
   await face(['practice','test','challenge'].includes(mode)?2:1);
   if(['example','practice','test'].includes(mode)){
    const child=panel.frameLocator('#practice-host .practice-view:not([hidden]) iframe');
    if(await panel.locator('#practice-host .practice-view:not([hidden]) iframe').count()){
     await child.locator('#prompt').waitFor();assert.ok(await child.locator('#prompt').textContent());
     assert.equal(await child.locator('#steps section').count(),0);
     if(mode==='test')assert.ok(!await child.locator('#hint').isVisible());
     const src=await panel.locator('#practice-host .practice-view:not([hidden]) iframe').getAttribute('src');assert.ok(new URL(src).searchParams.has('topic'));
     assert.ok(await child.locator('body').evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'practice width '+l.id+width);
    }else assert.ok(await panel.locator('#practice-host .practice-view:not([hidden]) textarea').count());
   }
  }
  await panel.locator('[data-mode=explain]').click();await p.waitForTimeout(100);
  assert.ok(await panel.locator('body').evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'help width '+l.id+width);
  const dialog=await p.locator('[data-jafla-source-dialog]').boundingBox();assert.ok(dialog.x>=0&&dialog.x+dialog.width<=width+1);
  if(width===390||width===1280)await p.screenshot({path:'/tmp/jafla-v4-whole-'+l.id+'-'+width+'.png'});
  if(l.id==='sine'&&width===1280){await panel.locator('[data-mode=practice]').click();const child=panel.frameLocator('#practice-host .practice-view:not([hidden]) iframe');await child.locator('#prompt').waitFor();await child.locator('#answer').fill('12');await p.locator('#jump').selectOption({index:4});await panel.locator('#context').filter({hasText:'Bild 5 ·'}).waitFor();assert.equal(await panel.locator('#practice-host .practice-view:not([hidden]) iframe').count(),0)}
  count++;
 }
}assert.deepEqual(errors,[]);console.log('PASS',count,'lesson/viewports, all eight modes, practice sizing, source figures and no stale exercises');
}finally{await b.close()}
