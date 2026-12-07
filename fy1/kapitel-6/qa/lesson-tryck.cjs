const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-6',slug:'tryck',date:'2026-09-09',pages:10,exercises:'601–610',bookPages:'s. 203 och 212–213',courseLink:true,
  labels:[/601–610/,/611–614/,/623–624/],
  async check({page,slide,go,shot}) {
    const raw=await page.locator('.slide').evaluateAll(slides=>slides.flatMap(slide=>{const result=[],w=document.createTreeWalker(slide,NodeFilter.SHOW_TEXT);while(w.nextNode()){const node=w.currentNode;if(node.parentElement.closest('math,select,script,style'))continue;if(/(?:\d\s*(?:cm²|kg\/m³|m\/s²|kPa|Pa|N)\b|[ρ]g|F₂)/.test(node.textContent))result.push(node.textContent);}return result;}));
    assert.deepEqual(raw,[],'no remaining raw pressure quantities in static student text');
    assert.equal(await page.locator('.slide math mn > *, .slide math mi > *, .slide math mo > *, .slide math mtext > *').count(),0);
    const fits=async()=>slide.locator('.pressure-math-label:visible').evaluateAll(nodes=>nodes.every(e=>{const s=e.ownerSVGElement.getBoundingClientRect(),r=e.getBoundingClientRect(),m=e.querySelector('math').getBoundingClientRect();return r.left>=s.left-1&&r.right<=s.right+1&&r.top>=s.top-1&&r.bottom<=s.bottom+1&&m.width>0&&m.right<=r.right+1&&e.firstElementChild.scrollWidth<=e.firstElementChild.clientWidth+1;}));
    for(const n of [2,3,4,5]){await go(n);assert(await fits(),'semantic SVG labels fit slide '+n);}
    await go(2);
    const area=slide.locator('#contact-model'), select=area.getByRole('combobox');
    const reveal=area.getByRole('button',{name:'Visa trycket'});
    await reveal.click();
    assert.deepEqual((await area.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['20cm2','40kPa']);
    assert.equal(await area.locator('.pressure-selected math').count(),1);
    const w=Number(await area.locator('#contact-plate').getAttribute('width'));
    await select.selectOption('40');
    assert(Number(await area.locator('#contact-plate').getAttribute('width')) > w);
    assert.equal(await area.locator('output').innerText(),'');
    await reveal.click();
    assert.deepEqual((await area.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['40cm2','20kPa']);
    await shot('samma-kraft-dubbel-area');
    await go(4);
    const water=slide.locator('#water-pressure');
    assert(await water.locator('#pressure-bars').isHidden());
    await water.getByRole('combobox').selectOption('3');
    assert(await water.locator('#pressure-bars').isVisible());
    assert.equal(await water.locator('output').innerText(),'');
    const width=async id=>Number(await water.locator('#pressure-'+id).getAttribute('width'));
    assert(Math.abs(await width('liquid-a')-300*29.46/170)<1e-8);
    assert.equal(await width('liquid-a'),await width('liquid-b'));
    assert.equal(await width('surface-a'),await width('surface-b'));
    assert(Math.abs(await width('surface-a')-300*101.3/170)<1e-8);
    for (const id of ['pressure-a','pressure-b']) assert.equal(await water.locator('#'+id).getAttribute('cy'),'112');
    await water.getByRole('button',{name:'Kontrollera tryckvärdena'}).click();
    assert.deepEqual((await water.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['29,46kPa','130,76kPa']);
    assert(await fits(),'pressure scale labels fit when revealed');
    await shot('samma-djup-samma-tryck');
    await water.getByRole('combobox').selectOption('6');
    assert.equal(await water.locator('output').innerText(),'');
    assert(Math.abs(await width('liquid-a')-300*58.92/170)<1e-8);
    assert(await water.locator('#pressure-bars').isVisible());
    await page.locator('#reset').click();
    assert.equal(await water.getByRole('combobox').inputValue(),'1');
    assert(await water.locator('#pressure-bars').isHidden());
    await go(8);
    assert.match(await slide.innerText(),/601\. Tryck, lufttryck, vätsketryck.*SOC-41558807/s);
    await go(9);
    assert.match(await slide.innerText(),/601–610 och 611–624/);
    const coursePlan=new URL('../../planering/#v2026-37',page.url()).href;
    await page.goto(coursePlan);
    assert.match(await page.locator('article[data-date="2026-09-09"]').textContent(),/611–624/);
  }
});
