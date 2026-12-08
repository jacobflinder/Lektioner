'use strict';
const fs=require('node:fs/promises');
const {chromium}=require('playwright');
const slugs=['vaxande-och-avtagande','extrempunkter-och-terrasspunkter','andraderivatan','andraderivatans-roll-for-grafen','funktionens-graf-och-derivatornas-grafer','storsta-och-minsta-varde','extremvardesproblem-polynomfunktioner','modellering-och-fler-extremvardesproblem','blandade-problem','deriverbarhet','primitiva-funktioner','primitiva-funktioner-med-villkor','integraler-och-area','integralberakning-med-primitiv-funktion','mer-om-integraler','tillampningar-av-integraler'];
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8123/';
(async()=>{
 const browser=await chromium.launch(),out={};
 try{for(const slug of slugs){
  const page=await browser.newPage({viewport:{width:1280,height:800}}),raw=new Map(),math=new Map(),svg=new Map(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'mato1c/kapitel-3/'+slug+'/');
  const capture=async()=>{const r=await page.evaluate(()=>{
    const s=document.querySelector('.slide.active'),raw=[],math=[],svg=[];
    const loc=e=>e.id?'#'+e.id:(e.closest('[id]')?.id||'')+' '+e.localName+' '+(e.getAttribute('class')||'');
    const walker=document.createTreeWalker(s,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){const n=walker.currentNode,e=n.parentElement,t=n.nodeValue.trim();if(t&&!e.closest('math,svg,style,script,option'))raw.push({t,loc:loc(e),tag:e.localName});}
    for(const e of s.querySelectorAll('math'))math.push({t:e.outerHTML,loc:loc(e.parentElement)});
    for(const e of s.querySelectorAll('svg text'))svg.push({t:e.textContent,loc:loc(e),attrs:e.outerHTML});
    return {slide:s.id||s.dataset.title,raw,math,svg};
  });for(const [kind,map] of [['raw',raw],['math',math],['svg',svg]])for(const v of r[kind])map.set(JSON.stringify(v),{...v,slide:r.slide});};
  let n=await page.locator('#jump option').count();
  for(let i=0;i<n;i++){
   await page.locator('#jump').selectOption({index:i});await page.waitForTimeout(30);await capture();
   const s=page.locator('.slide.active');
   for(let pass=0;pass<4;pass++){const b=s.locator('[data-reveal]:visible,details:not([open]) > summary:visible');for(const el of await b.all()){try{if((await el.getAttribute('aria-expanded'))==='true')continue;await el.click({timeout:500});await capture();}catch(e){}}}
   for(const box of await s.locator('[data-sequence]:visible').all()){const b=box.locator('[data-seq-next]');for(let j=0;j<20&&await b.count()&&await b.isEnabled();j++){await b.click({timeout:1000});await capture();}}
   for(const b of await s.locator('button[data-correct]:visible').all()){try{await b.click({timeout:500});await capture();}catch(e){}}
   for(const input of await s.locator('input[type=range]:visible').all()){for(const k of ['min','max']){await input.evaluate((e,k)=>{e.value=e[k];e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},k);await capture();}}
   for(const el of await s.locator('select:visible').all()){for(let k=0;k<Math.min(8,await el.locator('option').count());k++){await el.selectOption({index:k});await capture();}}
  }
  out[slug]={slides:n,raw:[...raw.values()],math:[...math.values()],svg:[...svg.values()],errors};console.log(slug,n,raw.size,math.size,svg.size,errors);await page.close();
 }}finally{await browser.close();await fs.mkdir('del13-inventory',{recursive:true});await fs.writeFile('del13-inventory/inventory.json',JSON.stringify(out,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1});
