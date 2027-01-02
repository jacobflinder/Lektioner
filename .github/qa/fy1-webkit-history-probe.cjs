'use strict';
const {webkit,chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
let variant='';
const server=http.createServer((req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  let file=path.resolve('.', '.'+pathname);
  if(!file.startsWith(process.cwd()+path.sep))throw Error('path');
  if(fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  let data=fs.readFileSync(file);
  if(pathname.startsWith('/fy1/planering/')&&file.endsWith('.html')){
   let html=data.toString();
   if(variant==='no-plan-script')html=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
   data=Buffer.from(html);
  }
  const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.gif':'image/gif','.woff2':'font/woff2'};
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(data);
 }catch{res.writeHead(404);res.end();}
});
const base='http://127.0.0.1:8124/fy1/planering/';
const routes=['karnreaktioner','aktivitet-och-halveringstid','stralning-moter-materia'];
const bounded=(p,ms=2500)=>Promise.race([p,new Promise(r=>setTimeout(()=>r('TIMEOUT'),ms))]);
(async()=>{
 await new Promise(r=>server.listen(8124,'127.0.0.1',r));
 try{
 for(const engine of [webkit,chromium])for(const v of ['current','dom-click','keyboard','full-document','no-plan-script','same-document-link']){
  variant=v;const browser=await engine.launch();const page=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'reduce'});let events=[];
  page.on('crash',()=>events.push('crash'));
  try{
   for(let i=0;i<routes.length;i++){
    const hash=i===2?'#v2027-3':'#v2027-2';
    if(v==='same-document-link'&&i){await page.evaluate(h=>{location.hash=h},hash);}
    else await page.goto(base+(v==='full-document'?'?visit='+i:'')+hash,{waitUntil:'load',timeout:12000});
    if(v==='no-plan-script')await page.evaluate(h=>document.querySelector(h).open=true,hash);
    await page.waitForFunction(h=>document.querySelector(h)?.open,hash,{timeout:5000});
    const link=page.locator(hash+' a[href^="../kapitel-9/'+routes[i]+'/"]').first();
    if(i===2){
     events.push('state '+JSON.stringify(await bounded(link.evaluate(el=>({open:el.closest('details').open,rect:el.getBoundingClientRect().toJSON(),visibility:document.visibilityState,scroll:scrollY,history:history.length})))));
     events.push('raf '+JSON.stringify(await bounded(page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r('ok')))))));
    }
    if(v==='dom-click')await link.evaluate(el=>el.click());
    else if(v==='keyboard')await link.press('Enter',{timeout:6000});
    
    else await link.click({timeout:6000});
    await page.waitForURL(u=>u.pathname.endsWith('/'+routes[i]+'/'),{waitUntil:'load',timeout:12000});
    await page.locator('.slide.active').waitFor({timeout:5000});
    await page.goBack({waitUntil:'load',timeout:12000});
    events.push('roundtrip '+routes[i]);
   }
  }catch(e){events.push(String(e).slice(0,450));}
  await browser.close().catch(()=>{});console.log(engine.name(),v,JSON.stringify(events));
 }
 }finally{server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
