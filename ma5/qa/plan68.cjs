const assert=require('node:assert/strict')
;(async()=>{
for(const engine of ['chromium','webkit']){
 const b=await require('playwright')[engine].launch()
 try{
 for(const width of [390,768,1280,1920]){
 const page=await b.newPage({viewport:{width,height:844}})
 await page.goto((process.env.BASE||'http://127.0.0.1:8874')+'/ma5/planering/')
 for(const [w,dates] of [[6,[8,9,11,12]],[7,[15,16,18,19]],[8,[22,23,25,26]]]){
 const week=page.locator('#v2027-'+w)
 await week.evaluate(el=>el.open=true)
 const items=week.locator('article')
 assert.equal(await items.count(),4)
 for(const [i,d] of dates.entries()){
 const row=items.nth(i),date='2027-02-'+String(d).padStart(2,'0')
 assert.equal(await row.getAttribute('data-date'),date)
 assert.ok(await row.isVisible())
 assert.ok(await row.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
 if([15,25].includes(d)){
 assert.equal(await page.locator('.assessment-entry[data-date="'+date+'"] a').getAttribute('href'),'#'+await row.getAttribute('id'))
 assert.equal(await row.locator('a,details').count(),0)
 } else if(d===26)assert.equal(await row.locator('h3').innerText(),'Extra tid')
 else if([12,23].includes(d)){
 const groups=row.locator('details')
 assert.equal(await row.locator('details[open]').count(),0)
 for(const g of await groups.all()){
 await g.locator('summary').click()
 await page.waitForTimeout(100)
 assert.equal(await row.locator('details[open]').count(),1)
 }
 } else assert.equal(await row.locator('a').count(),1)
 }
 }
 console.log(engine,width,'12 pass PASS')
 await page.close()
 }
 }finally{await b.close()}
}
})().catch(e=>{console.error(e);process.exitCode=1})
