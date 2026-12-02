const {chromium}=require('playwright');
const fs=require('fs');const path=require('path');const root=path.resolve(__dirname,'../../..');
(async()=>{const browser=await chromium.launch({headless:true});
for(const [w,h] of [[390,844],[768,1024],[1280,800],[1920,1080]]){
 const p=await browser.newPage({viewport:{width:w,height:h}});
 for(const file of ['fy2/index.html','fy2/kapitel-4/index.html']){
  const target=path.join(root,file);await p.goto('file://'+target);
  const links=await p.locator('a[href]').evaluateAll(els=>els.map(e=>({href:e.getAttribute('href'),text:e.textContent.trim()})));
  for(const a of links){if(a.href.startsWith('http')||a.href.startsWith('#'))continue;
   const dest=path.resolve(path.dirname(target),a.href);
   if(!fs.existsSync(dest)&&!fs.existsSync(path.join(dest,'index.html')))throw Error(file+': broken '+a.href);
  }
  if(file.endsWith('kapitel-4/index.html')&&await p.locator('article.lesson').count()!==16)throw Error('Missing lesson cards');
  if(await p.evaluate(()=>document.documentElement.scrollWidth)>w+1)throw Error(file+': horizontal overflow '+w);
 }
 await p.goto('file://'+path.join(root,'fy2/kapitel-4/index.html'));
 await p.locator('a[href="kvanttal-pauliprincipen/"]').click();
 if(!p.url().includes('/kvanttal-pauliprincipen/'))throw Error('last lesson navigation failed');
 await p.close();
}
await browser.close();console.log('Fy2 navigation: four viewport sizes and all routes passed');
})().catch(e=>{console.error(e);process.exit(1)});
