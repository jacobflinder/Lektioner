'use strict';
// Diagnostic only. No request interception: routing changes browser cache/history.
const {webkit,chromium}=require('playwright');
const http=require('node:http'), fs=require('node:fs'), path=require('node:path');
const root=process.cwd(), baseline=process.env.BASELINE_DIR;
let scenario='current';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.gif':'image/gif','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  const dir=scenario==='base-plan'?baseline:root;
  let file=path.resolve(dir,'.'+pathname);
  if(!file.startsWith(dir+path.sep)&&file!==dir)throw Error('path');
  if(fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  let data=fs.readFileSync(file);
  if(pathname==='/fy1/planering/'||pathname==='/fy1/planering/index.html'){
   let html=data.toString();
   if(scenario==='no-auto-scroll')html=html.replace("target.scrollIntoView({block:'start'});",'');
   if(scenario==='no-smooth')html=html.replace('html{scroll-behavior:smooth}','html{scroll-behavior:auto}');
   data=Buffer.from(html);
  }
  if(scenario==='no-lesson-scripts'&&/^\/fy1\/kapitel-9\/[^/]+\/$/.test(pathname)){
   data=Buffer.from(data.toString().replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,''));
  }
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(data);
 }catch(e){res.writeHead(404);res.end();}
});
const base='http://127.0.0.1:8124/';
const routes=['karnreaktioner','aktivitet-och-halveringstid','stralning-moter-materia'];
async function rendered(page){await page.waitForLoadState('load',{timeout:12000});await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));}
(async()=>{
 if(!baseline)throw Error('BASELINE_DIR required');
 await new Promise(r=>server.listen(8124,'127.0.0.1',r));
 try{
 for(const engine of [webkit,chromium])for(const s of ['current','base-plan','no-auto-scroll','no-smooth','no-lesson-scripts','fresh-page-per-route']){
  scenario=s;const browser=await engine.launch(), seen=[];
  try{
   let page=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'reduce'});
   page.on('crash',()=>seen.push('CRASH '+page.url()));
   for(const [i,slug] of routes.entries()){
    if(s==='fresh-page-per-route'&&i){await page.close();page=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'reduce'});}
    const hash=i===2?'#v2027-3':'#v2027-2';
    await page.goto(base+'fy1/planering/'+hash,{waitUntil:'load',timeout:12000});
    await page.waitForFunction(h=>document.querySelector(h)?.open===true,hash,{timeout:5000});
    await rendered(page);
    const link=page.locator(hash+' a[href^="../kapitel-9/'+slug+'/"]').first();
    seen.push('click '+slug);await link.click({timeout:12000});
    await page.waitForURL(u=>u.pathname.endsWith('/'+slug+'/'),{waitUntil:'load',timeout:12000});
    await rendered(page);seen.push('loaded '+slug);
    if(s!=='no-lesson-scripts')await page.locator('.slide.active').waitFor({timeout:5000});
    await page.goBack({waitUntil:'load',timeout:12000});
    await page.waitForURL(u=>u.hash===hash&&u.pathname.endsWith('/planering/'),{timeout:12000});
    await rendered(page);seen.push('back '+slug);
   }
  }catch(e){seen.push(String(e).slice(0,350));}
  finally{await browser.close().catch(()=>{});}
  console.log(engine.name(),s,JSON.stringify(seen));
 }
 }finally{server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
