const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'lutande-plan', date:'2026-04-28', pages:8,
  exercises:'466–475', bookPages:'s. 135', courseLink:true, labels:[/468–469/, /474–475/, /470–473/],
  async check({page, slide, go, shot}) {
    await go(2);
    const model = slide.locator('#incline-model'), range = model.getByRole('slider');
    const along = model.locator('#slope-diagram-along'), across = model.locator('#slope-diagram-across');
    const weight=model.locator('#slope-diagram-weight'), normal=model.locator('#slope-diagram-normal');
    const show = model.locator('button');
    assert(await along.isHidden());
    await range.fill('30');assert(await along.isHidden());
    await show.click();
    assert(await along.isVisible());
    assert.deepEqual(await model.locator('output math').allTextContents(),['10N','5N','8,66N','Fn=8,66N']);
    const firstRamp = await model.locator('#incline-edge').getAttribute('d');
    const vector = async arrow => arrow.locator('line').evaluate(el=>['x','y'].map(axis=>Number(el.getAttribute(axis+'2'))-Number(el.getAttribute(axis+'1'))));
    const near=(a,b)=>assert(Math.abs(a-b)<1e-8, a+' != '+b);
    for(let d=0;d<=45;d++){
      await range.fill(String(d));
      const angle=d*Math.PI/180, sin=Math.sin(angle), cos=Math.cos(angle);
      const [wx,wy]=await vector(weight),[nx,ny]=await vector(normal),[dx,dy]=await vector(along),[cx,cy]=await vector(across);
      near(wx,0);near(wy,82);near(dx+cx,wx);near(dy+cy,wy);
      near(nx,-cx);near(ny,-cy);near(dx*cx+dy*cy,0);
      near(Math.hypot(dx,dy),82*sin);near(Math.hypot(cx,cy),82*cos);
      const edge=await model.locator('#incline-edge').getAttribute('d');
      const [run,rise]=edge.match(/l([\\d.e+-]+) ([-\\d.e+]+)/).slice(1).map(Number);
      near(run,250*cos);near(rise,-250*sin);
      assert.equal(await along.isHidden(),d===0);
      assert.equal(await across.isHidden(),d===0);
    }
    assert.notEqual(await model.locator('#incline-edge').getAttribute('d'),firstRamp);
    assert.deepEqual(await model.locator('output math').allTextContents(),['10N','7,07N','7,07N','Fn=7,07N']);
    await shot('tyngdens-komposanter');
    await range.fill('0');assert.match(await model.locator('output').innerText(),/sammanfaller/);
    await shot('horisontellt-granslage');
    await page.locator('#reset').click();
    assert.equal(await range.inputValue(),'15');
    assert(await across.isHidden());
    await go(4);
    await page.locator('#step').click();
    assert(await slide.locator('.step.open math').evaluateAll(nodes=>nodes.some(m=>m.textContent.includes('0,25')&&m.querySelector('mfrac'))&&nodes.some(m=>m.textContent.includes('0,49N'))));
    await go(5);
    await page.locator('#step').click();
    assert(await slide.locator('.step.open math').evaluateAll(nodes=>nodes.some(m=>m.textContent.includes('20,5°'))&&nodes.some(m=>m.textContent.includes('tanα≈0,37'))));
    await go(6);
    await page.locator('#step').click();
    assert(await slide.locator('.step.open math').evaluateAll(nodes=>nodes.some(m=>m.textContent.includes('590N'))));
  }
});
