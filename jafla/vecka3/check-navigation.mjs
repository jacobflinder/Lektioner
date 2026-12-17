import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
const origin=process.env.JAFLA_V3_ORIGIN||'http://127.0.0.1:8790';
const browser=await (process.env.ENGINE==='webkit'?webkit:chromium).launch();
try{
 const page=await browser.newPage({viewport:{width:768,height:900}});
 await page.goto(origin+'/jafla/vecka3/#induktion');
 assert.equal(await page.locator('#lesson').inputValue(),'induktion');
 assert.ok(await page.locator('#visual svg path').evaluateAll(xs=>xs.every(x=>x.getAttribute('fill')==='none')));
 await page.evaluate(()=>location.hash='val');
 await page.waitForFunction(()=>document.querySelector('#lesson').value==='val');
 await page.locator('#lesson').selectOption('intro');
 await page.locator('#symbols').getByRole('button',{name:'a/b',exact:true}).click();
 assert.equal(await page.locator('#answer').inputValue(),'()/()');
 await page.locator('#answer').fill('1/2');
 assert.equal(await page.locator('#preview mfrac').count(),1);
 await page.locator('#transfer').click();
 assert.match(await page.locator('#mode').textContent(),/redan visats/);
 await page.locator('#answer').fill('1/2');await page.locator('#check').click();
 assert.match(await page.locator('#feedback').textContent(),/tidigare visad/);
 await page.locator('#lesson').selectOption('dos');
 const prior=await page.locator('#prompt').textContent();
 await page.locator('#transfer').click();
 assert.notEqual(await page.locator('#prompt').textContent(),prior);
 assert.doesNotMatch(await page.locator('#mode').textContent(),/redan visats/);
 assert.ok(!await page.locator('#hint').isVisible());
 console.log('PASS deep links, SVG fill, symbol input and distinction between new and repeated exercises');
}finally{await browser.close()}
