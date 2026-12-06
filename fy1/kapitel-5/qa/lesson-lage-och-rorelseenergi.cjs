const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'lage-och-rorelseenergi',date:'2026-05-26',pages:11,
  exercises:'515–524',bookPages:'s. 174',courseLink:true,labels:[/515 a och 523/,/517, 519 och 521/,/518, 520, 522 och 524/],
  async check({page,slide,go,shot}) {
    await go(5);
    const cars = slide.locator('#speed-energy'), values = cars.locator('#comparison-bars');
    assert(await values.isHidden());
    await cars.getByRole('slider').fill('180');
    assert(await values.isVisible());
    assert.equal(await values.locator('#comparison-energy-bar').getAttribute('width'),'256');
    assert.equal(await cars.locator('output').innerText(),'');
    assert(await values.locator('#comparison-energy-label').isHidden());
    await cars.getByRole('button',{name:'Visa beräkningen'}).click();
    assert(await values.isVisible());
    assert.equal(await values.locator('#comparison-energy-bar').getAttribute('width'),'256');
    assert.match(await cars.locator('output').innerText(),/4 gånger/);
    await shot('dubbel-fart');
    await page.locator('#reset').click();
    assert(await values.isHidden());
    assert.equal(await cars.getByRole('slider').inputValue(),'90');

    let requests = 0;
    await page.route('https://www.youtube-nocookie.com/embed/3KwyftaLT-k?**', route => {
      requests += 1;
      return route.fulfill({contentType:'text/html',body:'<p>Highest air bag dive</p>'});
    });
    await go(6);
    const play = slide.getByRole('button',{name:'Spela Highest air bag dive'});
    const player = slide.locator('#airbag-player iframe');
    assert.equal(await player.count(),0);
    assert.equal(requests,0);
    assert.equal(await slide.getByRole('link',{name:'Öppna Highest air bag dive på YouTube'}).getAttribute('href'),
      'https://www.youtube.com/watch?v=3KwyftaLT-k');
    await play.click();
    await player.waitFor();
    await player.contentFrame().getByText('Highest air bag dive').waitFor();
    assert.equal(requests,1);
    assert((await player.boundingBox()).width >= 200);
    await shot('inbaddat-filmklipp');
    await go(7);
    await player.waitFor({state:'detached'});
    const fall = slide.locator('#fall-energy'), bars = fall.locator('#fall-bars');
    assert(await bars.isHidden());
    await fall.locator('#fall-track').click();
    assert.equal(await fall.getByRole('slider').inputValue(),'50');
    assert.equal(await fall.locator('#fall-position').getAttribute('cy'),'109.5');
    assert(await bars.isVisible());
    assert.equal(await bars.locator('#fall-potential').getAttribute('height'),'45');
    assert.equal(await fall.locator('output').innerText(),'');
    await fall.getByRole('button',{name:'Visa energivärdena'}).click();
    assert.equal(await bars.locator('#fall-potential').getAttribute('height'),'45');
    assert.equal(await bars.locator('#fall-kinetic').getAttribute('height'),'45');
    await shot('energi-halvvags');
    await fall.getByRole('slider').fill('100');
    assert(await bars.isVisible());
    assert.equal(await bars.locator('#fall-kinetic').getAttribute('height'),'90');
    assert.equal(await fall.locator('output').innerText(),'');
    await fall.getByRole('button',{name:'Visa energivärdena'}).click();
    assert.match(await fall.locator('output').innerText(),/Lägesenergi 0 %. Rörelseenergi 100 %/);

    await go(8);
    for (let i=0;i<3;i++) await page.locator('#step').click();
    const solution = slide.locator('.step.open');
    assert.match(await solution.nth(0).locator('math').last().textContent(),/h=104,2416m/);
    assert.equal(await solution.nth(1).locator('.fall-states math mfrac').count(),1);
    assert.equal(await solution.nth(2).locator('math msqrt').count(),2);
    assert.match(await solution.nth(2).locator('.fall-answer math').textContent(),/v2≈45ms/);
    await shot('farten-mathml');
    await go(9);
    assert.match(await slide.innerText(),/502\. Energiprincipen.*SOC-34458172/s);
  }
});
