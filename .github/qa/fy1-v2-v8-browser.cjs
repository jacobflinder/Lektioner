'use strict';
const assert=require('node:assert/strict'),{chromium,webkit}=require('playwright');
const fs=require('node:fs/promises');
const base='http://127.0.0.1:8123/';
const cases=[
 ['kapitel-9/karnreaktioner','Varför ökar atomnumret vid beta minus?','Laddningen vid beta minus'],
 ['kapitel-9/aktivitet-och-halveringstid','Gjorde vi fel om 13 tärningar blev kvar?','Slump och förväntat värde'],
 ['kapitel-9/stralning-moter-materia','Betyder 50 Bq att vi hör 50 klick varje sekund?','Källa och detektor'],
 ['kapitel-9/straldoser','Varför delar vi med massan?','Energi per kilogram'],
 ['kapitel-9/fusion-och-fission','Hur kan kedjan vara oförändrad?','Kedja i medeltal'],
 ['kapitel-9/medicinska-metoder','Varför vet vi inte exakt var det hände vid PET?','PET och möjliga platser'],
 ['kapitel-2/matnoggrannhet','Varför är ena punkten tom?','Avrundningens gränser'],
 ['kapitel-2/storheter-och-enheter','Hur märker jag att jag vänt på divisionen?','Kontrollera kvotens enhet'],
 ['kapitel-3/hastighet','Varför delar vi med 3,6 när vi går från km/h till m/s?','Omvandla hastigheten'],
 ['kapitel-3/s-t-graf','Står jag vid noll när linjen är vågrät?','Läge och lutning'],
 ['kapitel-3/acceleration','Är hastigheten negativ när jag bromsar?','Hastighetens och accelerationens tecken'],
 ['kapitel-3/v-t-och-a-t-grafer','Varför blir det meter av en area?','Area under hastighetsgrafen'],
 ['kapitel-3/konstant-acceleration','Var kommer halvan ifrån?','Rektangel och triangel'],
 ['kapitel-4/newtons-forsta-lag','Hur kan klossen röra sig när summan är noll?','Tröghetslagen'],
 ['kapitel-4/newtons-andra-lag','Varför får jag inte använda dragkraften direkt?','Resultanten före kraftlagen'],
 ['kapitel-4/newtons-tredje-lag','Varför tar krafterna inte ut varandra?','Två olika kroppar']
];
(async()=>{
 const engine=process.env.BROWSER==='webkit'?webkit:chromium,width=Number(process.env.WIDTH||1280),b=await engine.launch();
 await fs.mkdir('/tmp/fy1-v28',{recursive:true}); let failures=[];
 try{
 for(const [route,question,heading] of cases){
  const page=await b.newPage({viewport:{width,height:850},reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  try{
   await page.goto(base+'fy1/'+route+'/');
   const launcher=page.locator('#jafla-launch:visible,#j15-open:visible,#j15-open-v4:visible').first();await launcher.click({timeout:15000});
   const frame=page.frameLocator('#jafla-drawer iframe,#j15-dialog iframe,#j15-dialog-v4 iframe').first();
   const input=frame.locator('#jafla-free-question');await input.fill(question,{timeout:15000});await frame.getByRole('button',{name:'Hitta förklaring',exact:true}).click();
   const explanation=frame.locator('.jafla-specific-explanation');await explanation.getByText(heading,{exact:true}).waitFor({timeout:7000});
   await explanation.getByRole('button',{name:'Visa första steget'}).click();
   for(let i=0;i<2;i++)await explanation.getByRole('button',{name:'Visa nästa steg'}).click();
   assert(await explanation.getByRole('button',{name:'Alla steg visas'}).isDisabled());
   assert.equal(await explanation.locator('.stages > div').count(),3);
   assert((await explanation.locator('.jafla-specific-pointer').count())<=1);
   await page.screenshot({path:'/tmp/fy1-v28/'+route.split('/').pop()+'.png',fullPage:true});
   assert.deepEqual(errors,[]);console.log('PASS',width,route);
  }catch(e){failures.push(route+': '+e.message);console.log('FAIL',width,route,e.message);await page.screenshot({path:'/tmp/fy1-v28/FAIL-'+route.split('/').pop()+'.png',fullPage:true}).catch(()=>{});}
  finally{await page.close()}
 }
 }finally{await b.close()}
 assert.deepEqual(failures,[]);
})().catch(e=>{console.error(e);process.exitCode=1});
