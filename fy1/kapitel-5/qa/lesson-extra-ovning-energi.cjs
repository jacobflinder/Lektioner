const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'extra-ovning-energi',date:'2026-06-02',pages:8,
  exercises:'501–532',bookPages:'s. 167, 174 och 179',courseLink:true,labels:[/506, 510/,/515–518/,/525–532/],
  bookRequirement:'tidigare tilldelade uppgifterna',
  async check({page,slide,go,shot}) {
    await go(5);
    await page.locator('#step').click();
    const motorLiftText = (await slide.locator('.step.open').first().textContent()).replace(/\s/g,'');
    assert.match(motorLiftText,/2,0m/);
    assert.match(motorLiftText,/98,2J/);
    await shot('motorlyft-hojd-i-meter');

    await go(2);
    const ramps = slide.locator('#review-ramps'), show = ramps.getByRole('button',{name:'Kontrollera kraft och arbete'});
    const arrow = ramps.locator('#ramp-force');
    assert(await arrow.isHidden());
    await show.click();
    assert.deepEqual(await ramps.locator('output math').allTextContents(),['30N','120J']);
    await ramps.getByRole('combobox').selectOption('short');
    assert(await arrow.isVisible());
    assert.equal(await ramps.locator('output').innerText(),'');
    await show.click();
    assert.deepEqual(await ramps.locator('output math').allTextContents(),['60N','120J']);
    await shot('kort-ramp');

    await go(3);
    const spring = slide.locator('#extra-spring');
    await spring.getByRole('button',{name:'Kontrollera arbetet'}).click();
    assert.deepEqual(await spring.locator('output math').allTextContents(),['0,5J']);
    await spring.getByRole('slider').fill('20');
    assert(await spring.locator('#extra-spring-area').isVisible());
    assert.equal(await spring.locator('output').innerText(),'');
    await spring.getByRole('button',{name:'Kontrollera arbetet'}).click();
    assert.deepEqual(await spring.locator('output math').allTextContents(),['2J']);
    await shot('dubblerad-fjaderforlangning');

    await go(4);
    const pendulum = slide.locator('#review-pendulum'), slider = pendulum.getByRole('slider');
    const reveal = pendulum.getByRole('button',{name:'Kontrollera energivärdena'});
    await reveal.click();
    assert.deepEqual(await pendulum.locator('output math').allTextContents(),['100%','0%']);
    await slider.fill('0');
    assert(await pendulum.locator('#pendulum-bars').isVisible());
    assert.equal(await pendulum.locator('#pendulum-ek').getAttribute('height'),'91');
    assert.equal(await pendulum.locator('output').innerText(),'');
    await reveal.click();
    assert.deepEqual(await pendulum.locator('output math').allTextContents(),['0%','100%']);
    assert.equal(await pendulum.locator('#pendulum-bob').getAttribute('cy'),'165');
    await shot('pendel-i-botten');
    await slider.fill('45');
    await reveal.click();
    assert.deepEqual(await pendulum.locator('output math').allTextContents(),['100%','0%']);
    await page.locator('#reset').click();
    assert.equal(await slider.inputValue(),'-45');
  }
});
