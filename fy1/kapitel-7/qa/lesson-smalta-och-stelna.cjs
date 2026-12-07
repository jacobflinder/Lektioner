const assert = require('node:assert/strict');
const lesson = require('./mathml-audit.cjs');
const tokens=async locator=>(await locator.locator('math').allTextContents()).map(s=>s.replace(/\s/g,''));

lesson({
  chapter:'kapitel-7',slug:'smalta-och-stelna',date:'2026-10-05',pages:10,exercises:'714–729',
  bookPages:'s. 245–246',bookRequirement:'Alla uppgifter',courseLink:true,
  labels:[/714–715/,/716–723/,/725 och 728/],
  async check({page,slide,go,shot}) {
    const videoId='TjFfFQfHVYA';
    await page.route('https://www.youtube-nocookie.com/embed/'+videoId+'?**',route=>
      route.fulfill({ contentType:'text/html; charset=utf-8',body:'<p>Värme och temperatur 3</p>' }));
    await go(2);
    assert.equal(await slide.locator('iframe').count(),0);
    await slide.locator('summary').click();
    await slide.locator('iframe').contentFrame().getByText('Värme och temperatur 3').waitFor();
    await go(3);
    assert.equal(await page.locator('#bild-2 iframe').count(),0);
    const model=slide.locator('#phase-model');
    const initialPath=await model.locator('#phase-active').getAttribute('d');
    await model.getByRole('button',{name:'Isen smälter'}).click();
    assert.equal(await model.locator('#phase-active').getAttribute('d'),'M83 164H152');
    assert.deepEqual(await tokens(model.locator('output')),['0°C']);
    assert.match(await model.locator('output').textContent(),/konstant/);
    assert.equal(await model.locator('svg [data-thermal-math] math').count(),4);
    assert.equal(await model.locator('#phase-particle-label').textContent(),'Is + vatten');
    const curve=model.locator('svg');
    const chart=await curve.boundingBox();
    await curve.click({position:{x:chart.width*310/390,y:chart.height*54/260}});
    assert.equal(await model.getByRole('button',{name:'Vattnet kokar'}).getAttribute('aria-pressed'),'true');
    assert.equal(await model.locator('#phase-active').getAttribute('d'),'M254 54H356');
    assert.deepEqual(await tokens(model.locator('output')),['100°C']);
    assert.match(await model.locator('output').textContent(),/vattenånga/);
    if (page.viewportSize().width >= 1180) {
      await page.evaluate(() => window.scrollTo({top:0,behavior:'instant'}));
      const viewport = page.viewportSize();
      for (const selector of ['#phase-model']) {
        const box = await slide.locator(selector).boundingBox();
        assert(box && box.width > 0 && box.height > 0 && box.x >= -1 && box.x + box.width <= viewport.width + 1 && box.y >= -1 && box.y + box.height <= viewport.height + 1,
          'Modell eller lösning utanför projektorvy: ' + selector + ' ' + JSON.stringify(box));
      }
    }
    await shot('kokplatå');
    await page.locator('#reset').click();
    assert.equal(await model.locator('#phase-active').getAttribute('d'),initialPath);
    await go(5);
    assert.equal(await slide.locator('.step.open').count(),0);
    for(let i=0;i<3;i++) await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').last().innerText(),/10,96.*11/s);
    assert(await slide.locator('.step.open math mfrac').count() >= 2);
    await go(6);
    await page.locator('#step').click();
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').last().textContent(),/2,76.*5,4.*80\s*%/s);
    await go(7);
    assert.match(await slide.innerText(),/702\. Smältvärme.*SOC-36374243/s);
    assert.equal(await slide.getByRole('link',{name:/formelsamlingen/}).getAttribute('href'),'https://exam.net/fysik');
    await go(9);
    assert.equal(await slide.locator('a[href="../laboration-specifik-varmekapacitet/"]').count(),1);
  }
});
