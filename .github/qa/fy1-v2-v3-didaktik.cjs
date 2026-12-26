'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const read=p=>fs.readFileSync(p,'utf8');
const dirs=['karnreaktioner','aktivitet-och-halveringstid','stralning-moter-materia','straldoser'];
const folder=n=>'fy1/kapitel-9/'+n+'/';
const rawData=n=>{const el={};const c=vm.createContext({document:{getElementById:()=>el}});vm.runInContext(read(folder(n)+n+'.js'),c);if(n==='karnreaktioner')vm.runInContext(read(folder(n)+'lektionsstandard.js'),c);return el.textContent;};
const raw=dirs.map(rawData),pages=raw.map(x=>JSON.parse(x).pages);
assert.deepEqual(pages.map(p=>p.length),[14,14,10,10]);
assert.deepEqual(pages.map(p=>p.reduce((t,s)=>t+parseInt(s.time,10),0)),[70,70,70,70]);
const figureSource=read('gemensamt/lektionsfigurer-vecka2.js');
const c=vm.createContext({document:{createElement:()=>({style:{}})}});vm.runInContext(figureSource,c);
const figure=(term,stage)=>c.Week2Figures.figure('nuclear',term,stage).innerHTML;
assert.match(figure('Beta plus',2),/18 = 18 \+ 0 \+ 0/);
assert.match(figure('Beta plus',2),/9 = 8 \+ 1 \+ 0/);
assert.match(figure('Beta plus',1),/νₑ/);
assert.match(figure('Betasönderfall',2),/6 = 7 − 1 \+ 0/);
assert.match(figure('Reaktionsformel',1),/27 \+ 4 = 30 \+ A/);
assert.doesNotMatch(figure('Reaktionsformel',1),/En neutron/);
assert.match(figure('Reaktionsformel',2),/13 \+ 2 = 15 \+ Z/);
assert.match(figure('Reaktionsformel',2),/En neutron/);
assert.equal((figure('Massdefekt',2).match(/<circle /g)||[]).length,4);
for(const p of [
 folder(dirs[0])+'jafla-panel.html',
 folder(dirs[1])+'jafla-v2-veckostart-utkast.html',
 'mato1c/kapitel-4/ratvinkliga-trianglar/jafla-panel.html',
 'mato1c/kapitel-4/exakta-trigonometriska-varden/jafla-v2-veckostart-utkast.html',
 'mato1c/kapitel-4/enhetscirkeln/jafla-v2-veckostart-utkast.html'
])assert.ok(read(p).includes(figureSource),p);
let fingerprint=2166136261;for(const ch of raw[0])fingerprint=Math.imul(fingerprint^ch.charCodeAt(0),16777619)>>>0;
assert.ok(read(folder(dirs[0])+'jafla.js').includes("sourceFingerprint.toString(16)!=='"+fingerprint.toString(16)+"'"));
function blob(s){const b=Buffer.from(s);return crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')}
const activity=folder(dirs[1]),loader=read(activity+'jafla.js');
assert.ok(loader.includes(blob(read(activity+dirs[1]+'.js'))));
const strip=read(activity+'index.html').replace('<link rel="stylesheet" href="jafla.css">','').replace('<script src="jafla.js" defer></script>\n','');
assert.ok(loader.includes(blob(strip)),'index guard remains valid');
assert.match(pages[1][1].body,/klassens-tarningsresultat/);
assert.equal((pages[1][1].body.match(/aria-label="Observerat kvar i omgång /g)||[]).length,4);
assert.match(pages[1][3].body,/neutronantal/);
assert.match(pages[1][4].body,/masstal/);
assert.match(pages[1][3].body,/Efter två halveringstider/);
assert.match(pages[1][3].body,/cy="173.25"/);
assert.match(pages[2][0].body,/kalla-skarm-detektor/);
assert.match(pages[2][9].body,/0,533 av primärstrålningen/);
assert.ok(pages[3][6].body.includes('Visa motiveringen: hur hänger doserna ihop?'));
for(let i=4;i<=6;i++)assert.equal((pages[3][i].body.match(/<div class="dose-flow"[^>]*>[\s\S]*?<\/div>/)||[''])[0].split('<section').length-1,i-3);
for(const p of pages)assert.ok(p.at(-1).body.includes('data-goal-exercise'));
assert.ok(Math.abs((1.007276+1.008665)-(2.014102-.00054858)-.00238758)<1e-10);
assert.ok(Math.abs(.00238758*1.66054e-27*(2.998e8)**2/1.60218e-13-2.22)<.01);
assert.equal(2400*.5**(18/6),300);assert.equal(.025*2000,50);
assert.equal((100*Math.exp(-.063*10)).toFixed(1),'53.3');
assert.equal((100*(1-Math.exp(-.063*10))).toFixed(1),'46.7');
assert.equal((3.5e-3*78).toFixed(3),'0.273');
assert.equal((.01+.04).toFixed(2),'0.05');
console.log('PASS Fy1 9.4–9.7: 48 slides, 280 minutes, lessons, figures, exact Jafla guards and numerical checks');

// Browser coverage of the updated supports in addition to the earlier course QA.
if(process.argv.includes('--browser'))(async()=>{
 const { chromium,webkit }=require('playwright');
 const engine=process.env.BROWSER==='webkit'?webkit:chromium,width=Number(process.env.WIDTH||390);
 const browser=await engine.launch();const out='qa-artifacts/fy1-v2-v3';fs.mkdirSync(out,{recursive:true});
 try {
  for(const [i,n] of dirs.entries()){
   const page=await browser.newPage({viewport:{width,height:width<500?844:1080}});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.goto('http://127.0.0.1:8765/'+folder(n)+'index.html');
   await page.locator('.slide.active').waitFor();
   const go=async num=>{await page.locator('#jump').selectOption({index:num-1});await page.locator('#bild-'+num+'.active').waitFor()};
   const checkOverflow=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),n+' overflow');
   const shot=async label=>{await checkOverflow();if(width===390||width===1920)await page.screenshot({path:out+'/'+n+'-'+label+'.png',fullPage:true})};
   const active=()=>page.locator('.slide.active');
   assert.equal(await page.locator('.slide').count(),pages[i].length);
   for(let j=1;j<=pages[i].length;j++){await go(j);await shot('slide-'+j)}
   if(i===0){
    await go(4);let box=active().locator('.week2-explanation');await box.locator('summary').click();await box.getByRole('button',{name:'Visa nästa steg'}).click();await box.getByRole('button',{name:'Visa nästa steg'}).click();await box.getByRole('button',{name:'Jämför med beta plus'}).click();assert.match(await box.locator('svg').textContent(),/18 = 18 \+ 0 \+ 0/);await shot('beta-plus');
    await go(7);box=active().locator('.week2-explanation');await box.locator('summary').click();await box.getByRole('button',{name:'Visa nästa steg'}).click();assert.doesNotMatch(await box.locator('svg').textContent(),/En neutron/);await box.getByRole('button',{name:'Visa nästa steg'}).click();assert.match(await box.locator('svg').textContent(),/En neutron/);await shot('aluminium');
    await go(9);await page.locator('#step').click();const open=await active().locator('.step.open').count();await page.locator('#jafla-launch').click();await page.locator('#jafla-drawer iframe').waitFor();await page.locator('#jafla-launch').click();assert.equal(await active().locator('.step.open').count(),open);
   }else if(i===1){
    await go(2);let note=active().locator('#klassens-tarningsresultat');await note.locator('summary').click();await note.locator('input').first().fill('13');await page.locator('#dice-roll').click();assert.equal(await note.locator('input').first().inputValue(),'13');await page.locator('#dice-reset').click();assert.equal(await note.locator('input').first().inputValue(),'13');await shot('observation');
    await go(4);assert.match(await active().textContent(),/Efter två halveringstider/);
    await page.locator('#jafla-launch').click();await page.locator('#jafla-drawer iframe').waitFor();await page.locator('#jafla-launch').click();
   }else if(i===2){
    await go(1);await active().locator('#kalla-skarm-detektor summary').click();await shot('kalla-skarm-detektor');await go(8);const input=page.locator('#att-x');
    await input.evaluate(e=>{e.value='10';e.dispatchEvent(new Event('input',{bubbles:true}))});
    await page.locator('#att-reveal').click();assert.match(await page.locator('#att-result').textContent(),/53,3/);assert.match(await page.locator('#att-result').textContent(),/46,7/);await shot('dampning');
    await page.locator('#j15-open').click();await page.locator('#j15-dialog iframe').waitFor();await page.locator('#j15-open').click();
   }else{
    for(let j=5;j<=7;j++){await go(j);assert.equal(await active().locator('.dose-flow section').count(),j-4);await shot('dos-steg-'+j)}
    await active().locator('#harledning-dossamband summary').click();await shot('dos-motivering');
    await page.locator('#j15-open').click();await page.locator('#j15-dialog iframe').waitFor();await page.locator('#j15-open').click();
   }
   assert.deepEqual(errors,[]);await page.close();
  }
 }finally{await browser.close()}
 console.log('PASS browser Fy1 v2–v3',engine.name(),width);
})().catch(error=>{console.error(error);process.exitCode=1});
