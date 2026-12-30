const {chromium,webkit}=require('playwright');
const fs=require('node:fs/promises');
const base=process.env.FY1_BASE_URL||'http://127.0.0.1:8123';
(async()=>{
 const browser=await (process.env.BROWSER==='webkit'?webkit:chromium).launch();
 const dir='fy1-qa-screenshots/luna-'+(process.env.BROWSER||'chromium');await fs.mkdir(dir,{recursive:true});
 try{
 for(const name of ['si-systemet','densitet'])for(const width of [390,768,1280,1920])for(const mode of ['classmode','repeatmode']){
  const page=await browser.newPage({viewport:{width,height:width>=1280?800:844},reducedMotion:'reduce'});
  await page.goto(base+'/fy1/kapitel-2/'+name+'/');
  await page.locator('#'+mode).click();
  for(let n=0;n<11;n++){
   await page.locator('#jump').selectOption(String(n));await page.waitForTimeout(20);
   await page.locator('.slide.active').scrollIntoViewIfNeeded();
   const prefix=dir+'/'+name+'-'+width+'-'+mode+'-'+String(n+1).padStart(2,'0');
   await page.screenshot({path:prefix+'-start.jpg',type:'jpeg',quality:75,fullPage:true});
   const steps=page.locator('.slide.active .step:not(.open)');
   const count=await steps.count();
   for(let j=0;j<count;j++)await page.locator('#step').click();
   await page.screenshot({path:prefix+'-show.jpg',type:'jpeg',quality:75,fullPage:true});
  }
  await page.close();
 }
 }finally{await browser.close()}
 console.log('PASS course-start visual captures');
})().catch(e=>{console.error(e);process.exit(1)});
