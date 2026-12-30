const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');

const viewports = [{width:390,height:844},{width:768,height:1024},{width:1280,height:800},{width:1920,height:1080}];
const base = (process.env.FY1_BASE_URL || 'http://127.0.0.1:8123').replace(/\/?$/, '/');
const output = path.join(process.env.FY1_SCREENSHOTS || 'fy1-qa-screenshots','kapitel-2-visa-fysik');

async function go(page,n) {
  await page.locator('#jump').selectOption(String(n-1));
  assert.equal(await page.locator('.slide.active').getAttribute('id'),'bild-'+n);
}
async function shot(page,viewport,name) {
  const active=page.locator('.slide.active');
  const bad=await active.locator('svg:visible').evaluateAll(svgs=>svgs.filter(el=>{
    const r=el.getBoundingClientRect();
    return r.left<0||r.right>innerWidth+1||r.width<=0||r.height<=0||(innerWidth>=1280&&r.bottom>innerHeight+1);
  }).length);
  assert.equal(bad,0);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.screenshot({path:path.join(output,viewport.width+'-'+name+'.png'),fullPage:true});
}
(async()=>{
  await fs.mkdir(output,{recursive:true});
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
  try {
    for(const viewport of viewports){
      const page=await browser.newPage({viewport,hasTouch:viewport.width<800,reducedMotion:'reduce'});
      const errors=[];
      page.on('pageerror',err=>errors.push(err.message));
      page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
      const open=async slug=>assert((await page.goto(new URL('fy1/kapitel-2/'+slug+'/',base).href)).ok());
      try{
        await open('si-systemet');
        await go(page,4);
        assert(await page.locator('.light-route svg').isVisible());
        assert(!(await page.getByText(/Ljuset hinner/).isVisible()));
        await shot(page,viewport,'ljuspuls');
        await go(page,5);
        assert(await page.locator('#physics-model-ball').isVisible());
        assert.equal(await page.locator('.slide.active .step.open').count(),0);
        await shot(page,viewport,'fysikens-modeller');
        await go(page,8);
        const dimension=page.locator('#dimension-model');
        if(viewport.width===1920) assert((await dimension.locator('figure svg').boundingBox()).width>=400,'Dimensionsmodellen ska vara tydlig i projektorvyn');
        if(viewport.width===1280) assert((await dimension.locator('figure svg').boundingBox()).width>=350,'Dimensionsmodellen ska vara tydlig på dator');
        for(const [shape,label,count,answer] of [['length','1dm',9,'1dm=10cm'],['area','1dm2',18,'1dm2=10cm·10cm=100cm2'],['volume','1dm3',54,'1dm3=10cm·10cm·10cm=1000cm3']]){
          await dimension.locator('[data-shape="'+shape+'"]').click();
          assert.equal((await dimension.locator('svg foreignObject math').textContent()).replace(/\s/g,''),label);
          assert.equal(await dimension.locator('#dimension-grid line').count(),count);
          assert.equal(await dimension.locator('output').innerText(),'');
          await dimension.locator('[data-check-dimension]').click();
          assert.equal((await dimension.locator('output math').textContent()).replace(/\s/g,''),answer);
          await shot(page,viewport,'dimension-'+shape);
        }
        await page.locator('#reset').click();
        assert.equal((await dimension.locator('svg foreignObject math').textContent()).replace(/\s/g,''),'1dm');
        assert.equal(await dimension.locator('output').innerText(),'');

        await open('densitet');
        const cubes=page.locator('#density-equal-cubes');
        assert(await cubes.isVisible());
        const boxes=await cubes.locator('svg > g > g').evaluateAll(groups=>groups.map(g=>{const b=g.getBBox();return [b.width,b.height]}));
        assert.equal(boxes.length,2);
        assert.deepEqual(boxes[0],boxes[1]);
        await shot(page,viewport,'lika-klossar');
        await go(page,4);
        assert(await page.locator('#density-unit-cubes').isVisible());
        await shot(page,viewport,'massa-per-volym');
        await go(page,9);
        assert(await page.locator('#density-lab-setup').isVisible());
        await shot(page,viewport,'densitetslabb');

        await open('matnoggrannhet');
        const ruler=page.locator('#precision-ruler');
        const scale=ruler.locator('select');
        const result=ruler.locator('output');
        assert(await ruler.isVisible());
        assert.equal(await ruler.locator('#precision-ticks line').count(),11);
        const checkRulerLabels=async()=>{
          const layout=await ruler.locator('svg').evaluate(svg=>{
            const border=svg.querySelectorAll('rect')[1].getBoundingClientRect();
            const labels=[...svg.querySelectorAll('#precision-ticks foreignObject math')].map(t=>t.getBoundingClientRect());
            return {count:labels.length, below:labels.every(b=>b.top>border.bottom), separate:labels.every((b,i)=>i===0||labels[i-1].right<b.left)};
          });
          assert.equal(layout.count,11);assert(layout.below,'Skalans siffror får inte överlappa linjalens kanter');assert(layout.separate,'Skalans siffror får inte överlappa varandra');
          assert.deepEqual(await ruler.locator('#precision-ticks math').allTextContents(),Array.from({length:11},(_,i)=>String(i)));
        };
        await checkRulerLabels();
        assert.equal(await result.innerText(),'');
        const geometry=await ruler.locator('svg rect').evaluateAll(rects=>rects.map(r=>[Number(r.getAttribute('x')),Number(r.getAttribute('width'))]));
        assert(Math.abs(geometry[0][1]/geometry[1][1]*10-6.4)<1e-8);
        await ruler.locator('button').click();
        assert.equal((await result.locator('math').textContent()).replace(/\s/g,''),'6cm');
        await scale.selectOption('fine');
        assert.equal(await ruler.locator('#precision-ticks line').count(),101);
        await checkRulerLabels();
        assert.equal(await result.innerText(),'');
        await ruler.locator('button').click();
        assert.equal((await result.locator('math').textContent()).replace(/\s/g,''),'6,4cm');
        await shot(page,viewport,'fin-linjal');
        await page.locator('#reset').click();
        assert.equal(await scale.inputValue(),'coarse');
        assert.equal(await result.innerText(),'');

        await open('storheter-och-enheter');
        await go(page,2);
        const chooser=page.locator('#instrument-choice');
        const quantity=chooser.locator('#instrument-quantity');
        const tool=chooser.locator('#instrument-tool');
        const feedback=chooser.locator('output');
        for(const [q,correct,wrong] of [['length','ruler','watch'],['time','watch','scale'],['mass','scale','thermometer'],['temperature','thermometer','ruler']]){
          await quantity.selectOption(q);
          await tool.selectOption(wrong);
          assert.equal(await feedback.innerText(),'');
          await chooser.locator('button').click();
          assert.match(await feedback.innerText(),/^Pröva igen/);
          await tool.selectOption(correct);
          assert.equal(await feedback.innerText(),'');
          await chooser.locator('button').click();
          assert.match(await feedback.innerText(),/^Rätt/);
        }
        await shot(page,viewport,'instrumentval');
        await page.locator('#reset').click();
        assert.equal(await tool.inputValue(),'');
        assert.equal(await feedback.innerText(),'');
        await go(page,3);
        assert(await page.locator('#measurement-instruments').isVisible());
        await shot(page,viewport,'fyra-matningar');
        assert.deepEqual(errors,[]);
      } finally {await page.close();}
      console.log('Kapitel 2 visuella kompletteringar: '+viewport.width+' × '+viewport.height+' OK');
    }
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
