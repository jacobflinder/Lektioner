const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const base=process.env.QA_BASE||'http://127.0.0.1:8123/';
const lessons=[
  ['fy1/kapitel-9/karnreaktioner','nuclear','Alfasönderfall',3],
  ['fy1/kapitel-9/aktivitet-och-halveringstid','decay','Halveringstid',4],
  ['mato1c/kapitel-4/ratvinkliga-trianglar','triangle','Sinus',3],
  ['mato1c/kapitel-4/exakta-trigonometriska-varden','exact','Pythagoras sats',2],
  ['mato1c/kapitel-4/enhetscirkeln','circle','Spegling i y-axeln',7]
];
(async()=>{
  const browser=await (process.env.ENGINE==='webkit'?webkit:chromium).launch({channel:process.env.QA_CHANNEL});
  try {
    for(const width of (process.env.WIDTH?[Number(process.env.WIDTH)]:[390,768,1280,1440])){
      for(const [lesson,kind,term,number] of lessons){
        const page=await browser.newPage({viewport:{width,height:900}});
        const errors=[];page.on('pageerror',e=>errors.push(String(e)));
        await page.goto(base+lesson+'/');
        let concepts;
        if(kind==='triangle'){
          // VT27 integrates the existing explanations into the primary figures.
          assert.equal(await page.locator('.week2-explanation').count(),0,'no duplicate triangle models');
          await page.selectOption('#jump','1');
          await page.locator('[data-trig-angle="B"]').click();
          await page.getByRole('button',{name:'Visa sidnamnen',exact:true}).click();
          assert.match(await page.locator('[data-trig-role-layer]').textContent(),/b · motstående/);
          await page.locator('[data-trig-angle="A"]').click();
          assert.doesNotMatch(await page.locator('[data-trig-role-layer]').textContent(),/motstående|närliggande/);
          await page.selectOption('#jump','2');await page.locator('[data-reveal="rat-definitions"]').click();
          await page.locator('#rat-definitions [data-trig-next]').click();await page.locator('#rat-definitions [data-trig-next]').click();
          for(const [f,sides] of [['sin',['a','c']],['cos',['b','c']],['tan',['a','b']]]){
            await page.locator('[data-trig-function="'+f+'"]').click();
            assert.deepEqual(await page.locator('.slide.active [data-ratio-side]').evaluateAll(es=>es.map(e=>e.dataset.ratioSide)),sides);
          }
          await page.locator('[data-reveal="rat-definitions"]').click();
          await page.selectOption('#jump','6');
          const initial=await page.locator('.slide.active svg > path').first().getAttribute('d');
          await page.locator('#trig-arc-angle').evaluate(e=>{e.value=80;e.dispatchEvent(new Event('input',{bubbles:true}))});
          assert.notEqual(await page.locator('.slide.active svg > path').first().getAttribute('d'),initial);
          await page.locator('[data-arc-direction]').click();assert.match(await page.locator('[data-arc-readout]').textContent(),/arcsin.*80°/);
          await page.locator('[data-arc-reset]').click();assert.equal(await page.locator('#trig-arc-angle').inputValue(),'42');
        }else if(kind==='exact'){
          assert.equal(await page.locator('.week2-explanation').count(),0,'models integrated in primary figures');
          await page.selectOption('#jump','4');
          await page.getByRole('button',{name:'Vinkel 60°',exact:true}).click();
          await page.getByRole('button',{name:'Markera sidor för sin',exact:true}).click();
          assert.equal(await page.locator('.slide.active [data-exact-mark]').first().getAttribute('data-exact-mark'),'b');
          await page.selectOption('#jump','8');
          assert(await page.locator('[data-reveal=triangle-exact]').isDisabled());
          await page.locator('[data-exact-attempt=correct]').click();
          assert(await page.locator('[data-reveal=triangle-exact]').isEnabled());
        }else if(kind==='circle'){
          assert.equal(await page.locator('.week2-explanation').count(),0,'models integrated in primary circle');
          await page.selectOption('#jump','3');
          for(let n=0;n<11;n++)await page.getByRole('button',{name:'Nästa konstruktionssteg',exact:true}).click();
          assert.equal(await page.locator('.slide.active svg').first().getAttribute('data-radius'),'1');
          await page.getByRole('button',{name:'Återställ konstruktionen',exact:true}).click();
          assert.equal(await page.locator('.slide.active svg').first().getAttribute('data-radius'),'1.35');
        }else{
          await page.locator('.week2-explanation').first().waitFor({state:'attached'});
          concepts=await page.evaluate(k=>Week2Figures.concepts(k),kind);
        }
        const slides=page.locator('main .slide');
        for(const n of [...new Set((concepts||[]).map(c=>c.slide))]){
          await page.selectOption('#jump',{index:n-1});
          const box=slides.nth(n-1).locator('.week2-explanation');
          await box.locator('summary').click();
          const holder=box.locator('.week2-figure');
          const snapshot=()=>holder.locator('svg').evaluate(svg=>[...svg.querySelectorAll('line,path,text,circle')].map(e=>[e.tagName,e.getAttribute('stroke'),e.getAttribute('fill'),e.textContent].join('|')).join('\n'));
          const initial=await snapshot();
          const count=kind==='decay'?3:2;
          for(let step=0;step<count;step++){
            await box.locator('button').first().click();
            assert.ok(await holder.locator('svg').isVisible());
          }
          const last=await snapshot();
          assert.notEqual(last,initial);
          if((kind==='nuclear'&&n===4)||(kind==='triangle'&&n===2)){
            const swap=box.locator('button').nth(1);
            await swap.click();
            assert.notEqual(await snapshot(),last);
            assert.match(await box.locator('p').last().innerText(),kind==='nuclear'?/positron/:/Här är det b/);
            await swap.click();
            assert.equal(await snapshot(),last);
          }
          assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'overflow '+lesson+' '+width);
          await box.locator('button').first().click();
          assert.equal(await snapshot(),initial);
          await box.locator('summary').click();
        }
        await page.selectOption('#jump',{index:number-1});
        await page.locator('#jafla-launch').click();
        const panel=page.frameLocator('#jafla-drawer iframe');
        const input=panel.locator('#jafla-free-question');
        await input.waitFor();if(kind==='triangle')concepts=await panel.locator('body').evaluate(()=>data.flatMap(t=>t.concepts||[]));if(kind==='circle'||kind==='exact')concepts=await panel.locator('body').evaluate((el,k)=>[...Week2Figures.concepts(k),...data.flatMap(t=>t.concepts||[])].filter((c,i,a)=>a.findIndex(x=>x.term===c.term)===i),kind);
        if(kind==='exact'||kind==='circle')assert.equal(concepts.length,kind==='exact'?15:20,'unika gemensamma och lokala begrepp');
        await input.fill(term.slice(0,1));
        await panel.locator('[role=option]').first().waitFor();
        await input.fill(term);await input.press('ArrowDown');await input.press('Enter');
        await panel.locator('.jafla-query-results figure').waitFor();
        for(const c of concepts){
          await input.fill(c.term);await input.press('Enter');
          await panel.locator('.jafla-query-results figure').waitFor();
          assert.equal(await panel.locator('.jafla-query-results strong').innerText(),c.term);
          assert.equal(await page.locator('main .slide.active h1').innerText(),await slides.nth(number-1).locator('h1').innerText());
        }
        await input.fill('Vad betyder '+term+'?');await input.press('Enter');
        await panel.locator('.jafla-query-results figure').waitFor();
        if(process.env.SHOTS)await panel.locator('.jafla-query-results').screenshot({path:path.join(process.env.SHOTS,lesson.split('/').pop()+'-'+width+'.png')});
        await input.fill('xyz');assert.equal(await panel.locator('.jafla-query-results figure').count(),0);
        const destination=concepts.find(c=>c.slide!==number);
        await input.fill(destination.term);await input.press('Enter');
        const link=panel.getByRole('button',{name:'Visa i lektionen',exact:true});
        await link.waitFor();
        // Panelen rapporterar sin nya höjd asynkront till lektionsramen.
        await link.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await link.click();
        await slides.nth(destination.slide-1).waitFor({state:'visible'});
        assert.ok(await slides.nth(destination.slide-1).evaluate(s=>s.classList.contains('active')));
        if(kind==='triangle')assert.equal(await page.locator('#rat-definitions').evaluate(e=>e.classList.contains('on')),false);
        else if(kind!=='circle'&&kind!=='exact')assert.equal(await slides.nth(number-1).locator('.week2-explanation').evaluate(s=>s.open),false);
        assert.deepEqual(errors,[]);
        await page.close();
        console.log('PASS',width,lesson,concepts.length+' begrepp');
      }
    }
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
