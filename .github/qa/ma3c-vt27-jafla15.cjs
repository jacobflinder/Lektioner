/* Integration of preserved own-answer/diagnosis paths plus native touch/keyboard. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {chromium,webkit}=require('playwright');
const E=vm.runInNewContext(fs.readFileSync('jafla/pedagogik/jafla15-runtime.js','utf8')+'\ncreateJafla15()');
const engine=process.env.ENGINE||'chromium',width=Number(process.env.WIDTH||390);
(async()=>{
 const browser=await ({chromium,webkit}[engine]).launch();
 try{
 const p=await browser.newPage({viewport:{width,height:844},hasTouch:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:8123/mato1c/kapitel-4/ratvinkliga-trianglar/index.html');
 await p.locator('#jump').selectOption('6');
 const range=p.locator('#trig-arc-angle');await range.focus();await range.press('ArrowRight');assert.equal(await range.inputValue(),'43');
 assert.match(await p.locator('[data-arc-readout]').textContent(),/43°/);
 await p.locator('[data-arc-reset]').tap();assert.equal(await range.inputValue(),'42');
 await p.locator('#jump').selectOption('1');await p.locator('[data-trig-angle="B"]').tap();
 assert.equal(await p.locator('[data-trig-angle="B"]').getAttribute('aria-pressed'),'true');
 await p.getByRole('button',{name:'Visa sidnamnen',exact:true}).tap();assert.match(await p.locator('[data-trig-role-layer]').textContent(),/b · motstående/);
 await p.locator('#jafla-launch').tap();const frame=p.frameLocator('#jafla-drawer iframe');
 for(const i of [3,4,5,7]){
  await p.locator('#jump').selectOption(String(i));await frame.locator('#context').filter({hasText:'Bild '+(i+1)+' av 10'}).waitFor();
  await frame.getByRole('button',{name:'Träna med eget svar',exact:true}).click();
  const q=E.make('triangle',i,0,1),input=frame.locator('#choices form input');
  assert.ok((await frame.locator('#explain').textContent()).includes(q.prompt));
  assert.equal(await frame.locator('.solution-step').count(),0);
  await input.fill('x');await input.press('Enter');await frame.locator('#feedback').waitFor();
  assert.match(await frame.locator('#feedback').textContent(),/kan inte tolka/);
  assert.equal(await frame.locator('.j15-diagnosis').isVisible(),false);
  await input.fill('12345');await input.press('Enter');await frame.locator('.j15-diagnosis').waitFor();
  await frame.getByRole('button',{name:'Pausa kontrollfrågorna',exact:true}).click();assert.equal(await input.inputValue(),'12345');
  await input.fill(q.expected+(q.unit||''));await frame.locator('.j15-preview math').waitFor();
  await input.press('Enter');assert.match(await frame.locator('#feedback').textContent(),/^Rätt!/);
  for(let n=0;n<q.steps.length;n++){
   const before=await frame.locator('.solution-step').allTextContents();await frame.getByRole('button',{name:'Visa nästa steg',exact:true}).click();
   const after=await frame.locator('.solution-step').allTextContents();assert.deepEqual(after.slice(0,-1),before);
  }
  assert.equal(await frame.getByRole('button',{name:'Hela lösningen visas',exact:true}).isDisabled(),true);
  await frame.getByRole('button',{name:'Ny uppgift',exact:true}).click();assert.equal(await input.inputValue(),'');assert.equal(await frame.locator('.solution-step').count(),0);
 }
 assert.deepEqual(errors,[]);await p.close();
 console.log('PASS',engine,width,'four own-answer paths: unsupported/wrong/diagnosis/pause/correct/cumulative/new; native keyboard and touch');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
