const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const base=process.env.FY1_BASE_URL||'http://127.0.0.1:8123';
(async()=>{
 const browser=await (process.env.BROWSER==='webkit'?webkit:chromium).launch();
 try{
  for(const name of ['si-systemet','densitet']){
   const page=await browser.newPage({viewport:{width:1280,height:800}});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(base+'/fy1/kapitel-2/'+name+'/');
   const host=page.locator('#fy1-kursstart-jafla');
   const open=()=>host.getByRole('button',{name:'Öppna Jafla'}).click();
   await open();
   const all=host.getByRole('button',{name:'Alla begrepp'});
   await all.click();
   const count=await host.getByRole('option').count();
   assert(count>= (name==='si-systemet'?48:19));
   for(let i=0;i<count;i++){
    const options=host.getByRole('option');
    if(!await options.count())await all.click();
    await options.nth(i).click();
    const result=host.locator('.jafla-query-results');
    assert(await result.locator('strong').isVisible());
    await result.getByText('Förklara steg för steg').click();
    await result.getByText('Pröva en vanlig tolkning').click();
    await result.getByText('Jämför med förklaringen').click();
    assert(await result.locator('button').getByText('Visa i lektionen').count()||await result.getByRole('button',{name:'Visa i lektionen'}).count());
   }
   const input=host.locator('#jafla-free-question');
   for(const term of name==='si-systemet'?['m','M','ms','m/s','Mm/s','kelvin','värdesiffra']:['ρ','rho','rå','cm3','lutning']){
    await input.fill(term);
    await host.getByRole('button',{name:'Hitta förklaring'}).click();
    assert((await host.innerText()).length>40,term);
   }
   await page.locator('#jump').selectOption('7');
   await open();
   await host.getByRole('button',{name:'Visa mig steg för steg med en figur'}).click();
   for(let i=0;i<(name==='si-systemet'?2:3);i++){
    await host.getByRole('button',{name:'Visa varför',exact:true}).click();
    await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
   }
   await host.getByRole('button',{name:'Visa varför',exact:true}).click();
   assert.deepEqual(errors,[]);
   await page.close();
  }
 }finally{await browser.close()}
 console.log('PASS independent course-start concept explanations and guided steps');
})().catch(e=>{console.error(e);process.exit(1)});
