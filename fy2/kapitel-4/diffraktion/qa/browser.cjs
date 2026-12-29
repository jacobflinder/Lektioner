const {chromium}=require('playwright');
const path=require('path');
const fs=require('fs');

(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_EXECUTABLE||undefined});
  const output=process.env.QA_OUTPUT||'/tmp/fy2-diffraktion-qa';fs.mkdirSync(output,{recursive:true});
  const url=process.env.LESSON_URL||'file://'+path.resolve(__dirname,'../index.html');
  const sizes=[[390,844],[768,1024],[1280,800],[1920,1080]];
  for(const [w,h] of sizes){
    const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(url);
    if(/^https?:/.test(url))await page.waitForFunction(()=>{const b=document.querySelector('button[data-jafla-source-help]');return b&&!b.disabled;});
    if(/^https?:/.test(url)&&w<=600){
      const mobileJafla=page.getByRole('button',{name:'Jafla',exact:true});
      const shape=await mobileJafla.evaluate(b=>({font:getComputedStyle(b).fontSize,width:b.getBoundingClientRect().width,height:b.getBoundingClientRect().height,overflow:b.scrollWidth>b.clientWidth,avatar:b.querySelector('img').getBoundingClientRect().width}));
      if(shape.font!=='0px'||shape.width<44||shape.height<44||shape.overflow||shape.avatar!==36)throw Error('Jafla mobilknapp: '+JSON.stringify(shape));
    }
    if(await page.locator('.slide').count()!==9)throw Error('Fel antal bilder');
    for(let i=0;i<9;i++){
      if(i>0)await page.locator('#next').click();
      if(await page.locator('#count').textContent()!==`${i+1} / 9`)throw Error('Navigering fel');
      if(await page.locator('.slide.active .reveal:visible').count())throw Error('Facit visas för tidigt');
      if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error('Horisontellt spill');
      const bounds=await page.locator('.slide.active').boundingBox();
      if(!bounds||bounds.width>w+1)throw Error(`Horisontellt spill i bild ${i+1}, ${w}`);
      if(w>=1280&&bounds.height>h+3)throw Error(`Projektorbild ${i+1} kräver scroll: ${bounds.height} > ${h}`);
      await page.screenshot({path:`${output}/${w}x${h}-bild-${i+1}.png`});
      if(i===5){
        await page.locator('#todayMeasure summary').click();await page.locator('#todayNext').click();
        if(!(await page.locator('#todayResult').textContent()).includes('positiva tal'))throw Error('Tom mätning ska avvisas');
        await page.locator('#todayL').fill('123');await page.locator('#todayLambda').fill('650');
        for(const [b,expected] of [['2,6',61.5],['2,0',80.0]]){
          await page.locator('#todayWidth').fill(b);
          if(await page.locator('#todayResult').textContent())throw Error('Gammalt svar ligger kvar');
          for(let step=0;step<3;step++)await page.locator('#todayNext').click();
          const actual=Number((await page.locator('#todayResult math').last().locator('mn').last().textContent()).replace(',','.'));
          if(Math.abs(actual-expected)>.15)throw Error('Fel hårtjocklek '+actual);
          if(w===1920&&await page.evaluate(()=>document.documentElement.scrollHeight>innerHeight+3))throw Error('Mätstödet ryms inte på projektorn');
          if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error('Mätstödet har horisontellt spill');
          if(await page.locator('#todayResult math').count()!==5)throw Error('Enhetsomvandlingens led saknas');
          await page.screenshot({path:`${output}/${w}x${h}-dagens-matning-${b.replace(',','-')}.png`,fullPage:true});
        }
        await page.locator('#todayWidth').fill('-1');await page.locator('#todayNext').click();
        if(!(await page.locator('#todayResult').textContent()).includes('positiva tal'))throw Error('Negativ mätning ska avvisas');
        await page.locator('#todayReset').click();await page.locator('#todayMeasure summary').click();
      }
      if(i===7){
        const out=page.locator('#model-result');await page.locator('#mark-min').click();
        if(!(await out.locator('math').last().locator('mn').allTextContents()).includes('2,00'))throw Error('Första minima vid startvärden fel');
        await page.locator('#width').fill('40');
        const v=await out.locator('math').last().locator('mn').allTextContents();if(!v.includes('3,25'))throw Error(`Reglage uppdaterar inte fysiken: ${v}`);
        await page.screenshot({path:`${output}/${w}x${h}-modell-markerad.png`});
      }
      if(i===1||i===4||i===5){const fig=page.locator('.slide.active .measure-figure');if(await fig.count()!==1)throw Error('Mätfigur saknas');for(const d of ['L','y','2y'])if(await fig.locator(`[data-dimension="${d}"]`).count()!==1)throw Error('Mått saknas: '+d);const separated=await fig.evaluate(svg=>{const labels=[...svg.querySelectorAll('text')];const a=svg.querySelector('[data-math-label=alpha]').getBBox(),b=labels.find(t=>t.textContent==='Centralmaximum').getBBox();return a.x+a.width+8<b.x||b.x+b.width+8<a.x||a.y+a.height+8<b.y||b.y+b.height+8<a.y});if(!separated)throw Error('Vinkel och centralmaximum för nära varandra');const geometry=await fig.evaluate(svg=>{const p=svg.querySelector('[data-minimum-guide=upper]');const a=p.getPointAtLength(0),b=p.getPointAtLength(p.getTotalLength());return {dx:b.x-a.x,dy:a.y-b.y,arc:svg.querySelector('[data-angle-arc]').getAttribute('d')};});if(Math.abs(geometry.dx-244)>.01||Math.abs(geometry.dy-66)>.01||!geometry.arc.includes('A46 46'))throw Error('Mättriangel fel');}
      if(i===4&&await page.locator('.slide.active .derivation-chain:visible').count())throw Error('Härledning visas före tänketid');
      const show=page.locator('.slide.active .show');if(await show.count()){await show.first().click();if(!await page.locator('.slide.active .reveal:visible').count())throw Error(`Facit saknas i bild ${i+1}`);if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error(`Horisontellt spill efter facit i bild ${i+1}`);await page.screenshot({path:`${output}/${w}x${h}-bild-${i+1}-facit.png`,fullPage:true});if(w===1920&&await page.evaluate(()=>document.documentElement.scrollHeight)>h+1)throw Error(`Projektor kräver scroll efter facit på bild ${i+1}`)}
    }
    if(/123 cm|2,6 cm|2,0 cm|61,1|79,2|0,61°|0,47°|hårstrå [AJ]\b/i.test(await page.locator('main').textContent()))throw Error('Gamla hårstråmätningar kvar');
    if(await page.locator('input:not([type=range])').count()!==3)throw Error('Exakt tre valfria mätfält krävs');
    for(const id of ['todayL','todayWidth','todayLambda'])if(await page.locator('#'+id).inputValue()!=='')throw Error('Mätfält är inte tomt');
    if(await page.locator('.derivation-chain math[display=block]').count()!==6)throw Error('Symboliska beräkningsled saknas');
    if(/originaldemonstrationen|originalets tavellösning|mindmap|originalplaneringen/i.test(await page.locator('main').textContent()))throw Error('Interna källnotiser i elevtext');
    const raw=await page.locator('main').evaluate(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,fail=[];while(n=w.nextNode()){if(n.parentElement.closest('math,script,style'))continue;if(/λ|α|2y|\b[dkLy]\s*[=≈]|\d+\s*(?:nm|µm|cm)\b/.test(n.nodeValue))fail.push(n.nodeValue.trim())}return fail;});if(raw.length)throw Error('Matematik utanför MathML: '+JSON.stringify(raw));
    if(await page.locator('#pattern foreignObject math').count()!==3)throw Error('Modellens etiketter saknar MathML');
    if(errors.length)throw Error(errors.join('\n'));
    await page.close();console.log(`${w}x${h}: 9 bilder, facit och modell kontrollerade`);
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
