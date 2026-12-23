const origin=process.env.JAFLA_V4_ORIGIN||'http://127.0.0.1:8874';
import {chromium,webkit} from 'playwright';import assert from 'node:assert/strict';import fs from 'node:fs';
const b=await (process.env.ENGINE==='webkit'?webkit:chromium).launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
try{
 const lessons=Object.entries(JSON.parse(fs.readFileSync(new URL('./support-map.json',import.meta.url)))).map(([id,slides])=>({id,path:slides[0].sourcePath,slides}));let count=0;
 for(const l of lessons){
  await p.goto(origin+'/'+l.path);await p.locator('#j15-open').click();
  const panel=p.frameLocator('#j15-dialog>iframe');await panel.locator('#context').filter({hasText:'Bild 1 · '+l.slides[0].title}).waitFor();
  const face=async expected=>{const avatar=panel.locator('header img');assert.match(await avatar.getAttribute('src'),new RegExp('pose-'+expected+'\\.jpg$'),'avatar pose '+l.id+' '+expected);assert.ok(await avatar.evaluate(async img=>{if(!img.complete)await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('avatar image load timeout')),10000);img.addEventListener('load',()=>{clearTimeout(timer);resolve()}, {once:true});img.addEventListener('error',()=>{clearTimeout(timer);reject(new Error('avatar image failed to load'))}, {once:true})});if(typeof img.decode==='function')await img.decode();return img.complete&&img.naturalWidth>0}),'avatar image loaded '+l.id+' '+expected)};
  await face(0);
  if(l.id==='ac'){
   await panel.locator('[data-mode=difficult]').click();
   const attempt=panel.locator('#message textarea[aria-label="Mitt första steg i lösningen"]');
   await attempt.fill('Jag markerar de givna storheterna och väljer ett samband.');
   await face(5);
   await panel.getByRole('button',{name:'Visa första steget'}).click();
   await face(3);
  }
  assert.equal(await panel.locator('[data-mode]').count(),8);
  await panel.getByRole('button',{name:'Förklara bilden',exact:true}).click();await face(1);assert.ok((await panel.locator('#response').textContent()).length>100);
  await panel.getByRole('button',{name:'Egen uppgift',exact:true}).click();await face(2);
  const frames=await panel.locator('#practice-host .practice-view:not([hidden]) iframe').count();
  if(frames){const practice=panel.frameLocator('#practice-host .practice-view:not([hidden]) iframe');await practice.locator('#prompt').waitFor();console.log(l.id,await practice.locator('#prompt').textContent());}
  for(let i=0;i<l.slides.length;i++){
   if(i>0){if(await p.locator('#jump').count())await p.locator('#jump').selectOption({index:i});else await p.locator('#next').click();}
   await p.waitForTimeout(35);await panel.locator('#context').filter({hasText:'Bild '+(i+1)+' ·'}).waitFor();
   await face(i===0?2:0);
   if(i>0)assert.equal(await panel.locator('#practice-host .practice-view:not([hidden]) iframe').count(),0,'old exercise removed on navigation');
   const protectedSlide=l.slides[i].protected;await panel.locator('#guard').waitFor({state:protectedSlide?'visible':'hidden'});
   if(protectedSlide){assert.ok(await panel.locator('[data-mode=practice]').isDisabled());await panel.locator('[data-mode=summary]').click();await face(1);assert.equal(await panel.locator('#practice-host .practice-view:not([hidden]) iframe').count(),0)}
   else {await panel.locator('[data-mode=explain]').click();await face(1);assert.ok((await panel.locator('#response').textContent()).length>80)}
   count++;
  }
  if(l.id==='ac'){
   await panel.getByRole('button',{name:'Alla begrepp',exact:true}).click();
   assert.equal(await panel.getByRole('option').count(),18,'Växelström ska visa alla centrala begrepp');
   await panel.getByRole('option',{name:/Effektivvärde/}).click();
   assert.match(await panel.locator('.jafla-query-results').innerText(),/samma medelvärda effekt/i);
   await panel.getByRole('button',{name:'Visa i lektionen',exact:true}).click();
   await panel.locator('#context').filter({hasText:/Bild 6 ·/}).waitFor();
   const effectiveFigure=panel.locator('#source-figure img').first();
   await effectiveFigure.waitFor();
   assert.match(await effectiveFigure.getAttribute('alt'),/effektivvärde/i);
  }
  await panel.locator('#close').click();await p.locator('#j15-dialog').waitFor({state:'hidden'});
 }
 assert.deepEqual(errors,[]);console.log('PASS',count,'slide mappings, eight help modes, exercise reset and protected slides');
}finally{await b.close()}
