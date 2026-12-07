const assert = require('node:assert/strict');
const lesson = require('./mathml-audit.cjs');
const tokens=async locator=>(await locator.locator('math').allTextContents()).map(s=>s.replace(/\s/g,''));

lesson({
  chapter:'kapitel-7',slug:'varme-och-temperatur',date:'2026-09-30',pages:10,exercises:'701–713',bookPages:'s. 236',courseLink:true,
  labels:[/701–704/,/706–708 och 710/,/711–713/],
  async check({page,slide,go,shot}) {
    let loaded=0;
    await page.route('https://www.youtube-nocookie.com/embed/9N1TOEXN8BU?**',route=>{
      loaded++;
      return route.fulfill({contentType:'text/html; charset=utf-8',body:'<p>Cool demo is smälter</p>'});
    });
    await go(2);
    assert.equal(loaded,0);
    assert.equal(await slide.getByRole('link',{name:'Öppna isdemonstrationen på YouTube'}).getAttribute('href'),'https://www.youtube.com/watch?v=9N1TOEXN8BU');
    await slide.getByRole('button',{name:'Spela isdemonstrationen'}).click();
    const iframe=page.locator('#ice-player iframe');
    await iframe.contentFrame().getByText('Cool demo is smälter').waitFor();
    assert.equal(loaded,1);
    await go(5);
    assert.equal(await iframe.count(),0);
    const model=slide.locator('#heat-model'), reveal=model.getByRole('button',{name:'Kontrollera temperaturökningen'});
    const bar=model.locator('#heat-bars');
    await model.getByRole('combobox').selectOption('8.36');
    assert(await bar.isVisible());
    assert.equal(await model.locator('output').innerText(),'');
    assert.equal(await bar.locator('#heat-one').getAttribute('height'),'40');
    assert.equal(await bar.locator('#heat-two').getAttribute('height'),'20');
    await reveal.click();
    assert.deepEqual(await tokens(model.locator('output')),['1kg','+2K','2kg','+1K']);
    assert.deepEqual(await tokens(model.locator('#heat-input-value')),['8,36kJ']);
    assert.equal(await model.locator('svg [data-thermal-math] math').count(),5);
    assert.equal(await bar.locator('#heat-one').getAttribute('height'),'40');
    assert.equal(await bar.locator('#heat-two').getAttribute('height'),'20');
    await shot('samma-energi-olika-massa');
    await page.locator('#reset').click();
    assert(await bar.isHidden());
    await go(6);
    await page.locator('#step').click(); await page.locator('#step').click();
    assert((await tokens(slide.locator('.step.open').last())).some(t=>t.includes('840MJ')));
    await go(7);
    assert.match(await slide.innerText(),/701\. Värme.*SOC-36255543/s);
  }
});
