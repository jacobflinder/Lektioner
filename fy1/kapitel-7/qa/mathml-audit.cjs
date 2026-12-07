const assert=require('node:assert/strict');
const base=require('../../kapitel-2/qa/chapter-check.cjs');
// All original navigation, reveal, model and assignment assertions are still run.
// Also inspect actual native math nodes, including SVG foreignObjects, on every picture.
module.exports=config=>base({...config,async check(ctx){
  await config.check(ctx);
  const {page,slide,go}=ctx;
  for(let i=1;i<=config.pages;i++){
    await go(i);
    const check=async()=>{
      const issues=await slide.evaluate(active=>{
        const out=[];
        for(const m of active.querySelectorAll('math')){
          if(m.namespaceURI!=='http://www.w3.org/1998/Math/MathML')out.push('Wrong math namespace: '+m.textContent);
          for(const node of m.querySelectorAll('mi,mn,mo,mtext'))if(node.children.length)out.push('Nested token: '+node.textContent);
        }
        for(const e of active.querySelectorAll('svg foreignObject[data-thermal-math],svg foreignObject[data-graph-math]')){
          if(!e.getBoundingClientRect().width)continue;
          const svg=e.ownerSVGElement.getBoundingClientRect(),box=e.getBoundingClientRect(),m=e.querySelector('math'),d=e.firstElementChild;
          if(!m||m.getBoundingClientRect().width<=0||box.left<svg.left-1||box.right>svg.right+1||box.top<svg.top-1||box.bottom>svg.bottom+1||d.scrollWidth>d.clientWidth+1)
             out.push('SVG math label: '+e.textContent);
        }
        const walk=document.createTreeWalker(active,NodeFilter.SHOW_TEXT);
        let node;
        while(node=walk.nextNode()){
          if(node.parentElement.closest('math,svg,option,script,style'))continue;
          // Only reviewed quantity patterns; exclude book/slide numbers and native option controls.
          if(/(?:\d(?:[,\d]*)\s*(?:°C|kJ\/\(kg·K\)|J\/\(kg·K\)|kg\/m³|m\/s²|K\/s|m²|m³|kPa|kJ|MJ|GJ|kg|kcal|W|K|J)(?![\p{L}\d]))|ΔT|cmΔT|P·t/u.test(node.textContent))
             out.push('Raw notation: '+node.textContent.trim());
        }
        return out;
      });
      assert.deepEqual(issues,[],config.slug+' picture '+i+' '+JSON.stringify(issues));
    };
    await check();
    const steps=await slide.locator('.step').count();
    for(let n=0;n<steps;n++)await page.locator('#step').click();
    await check();
    await page.locator('#reset').click();
  }
}});