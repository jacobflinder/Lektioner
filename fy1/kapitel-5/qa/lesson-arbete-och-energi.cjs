const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5', slug:'arbete-och-energi', date:'2026-05-19', pages:10,
  exercises:'501–514', bookPages:'s. 167', courseLink:true, labels:[/502–504/, /507–512/, /513–514/],
  async check({page, slide, go, shot}) {
    await go(3);

    const pullModel=slide.locator('#work-drag'), slider=pullModel.getByRole('slider'), reveal=pullModel.getByRole('button',{name:'Visa beräkningen'});
    const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
    const value=async(key,attr)=>Number(await pullModel.locator('#work-drag-'+key).getAttribute(attr));
    assert.equal(await slider.inputValue(),'30');
    for(const angle of [0,30,45,60,90]){
      await slider.fill(String(angle));
      const cos=angle===90?0:Math.cos(angle*Math.PI/180),sin=angle===0?0:Math.sin(angle*Math.PI/180);
      near(await value('force','x2'),120+112*cos);
      near(await value('force','y2'),145-112*sin);
      near(Math.hypot((await value('force','x2'))-120,(await value('force','y2'))-145),112);
      near(await value('horizontal','x2'),120+112*cos);
      near(await value('vertical','y2'),145-112*sin);
      near(await value('bar-x','width'),205*cos);
      near(await value('bar-y','width'),205*sin);
      near(await value('bar-work','width'),205*cos);
      // SVG lines have a zero-height or zero-width bounding box even with visible stroke.
      for(const [key,zero] of [['horizontal',angle===90],['vertical',angle===0]]){
        const state=await pullModel.locator('#work-drag-'+key).evaluate(el=>({hidden:el.hasAttribute('hidden'),display:getComputedStyle(el).display,stroke:getComputedStyle(el).stroke,strokeWidth:parseFloat(getComputedStyle(el).strokeWidth),marker:el.getAttribute('marker-end')}));
        assert.equal(state.hidden,zero);assert.equal(state.display==='none',zero);
        if(!zero){assert.notEqual(state.stroke,'none');assert.ok(state.strokeWidth>0);assert.ok(state.marker);}
      }
      assert.equal(await pullModel.locator('output').innerText(),'');
      await reveal.click();
      const result=await pullModel.locator('output').innerText();
      const expected=Number((150*cos).toFixed(2)).toLocaleString('sv-SE',{maximumFractionDigits:2});
      assert.equal(await pullModel.locator('output math').count(),3);
      assert.ok((await pullModel.locator('output math').last().textContent()).replace(/\s/g,'').endsWith('≈'+expected.replace(/\s/g,'')+'J'),result);
      await shot('dragvinkel-'+angle);
    }
    await page.locator('#reset').click();
    assert.equal(await slider.inputValue(),'30');
    assert.equal(await pullModel.locator('output').innerText(),'');
    assert.equal(await reveal.getAttribute('aria-expanded'),'false');

    await go(4);
    const model=slide.locator('#work-model'), area=model.locator('#work-area');
    const show=model.getByRole('button',{name:'Visa arean och arbetet'});
    assert.equal((await model.locator('[data-graph-math=x-axis] math').textContent()).replace(/\s/g,''),'s(m)');
    assert.equal((await model.locator('[data-graph-math=y-axis] math').textContent()).replace(/\s/g,''),'Fs(N)');
    assert(await area.isHidden());
    await show.click();
    const triangle=await area.getAttribute('points');
    assert.match(await model.locator('output').innerText(),/Triangel/); assert((await model.locator('output math').last().textContent()).endsWith('=1,125J'));
    await shot('fjadermedkraft-och-area');
    await model.getByRole('combobox').selectOption('constant');
    assert(await area.isHidden());
    await show.click();
    assert.notEqual(await area.getAttribute('points'),triangle);
    assert.match(await model.locator('output').innerText(),/Rektangel/); assert((await model.locator('output math').last().textContent()).endsWith('=2,25J'));
    await page.locator('#reset').click();
    assert(await area.isHidden());
    await go(8);
    await slide.getByRole('button',{name:'Båda kräver samma arbete'}).click();
    await slide.getByRole('button',{name:'Visa återkoppling'}).click();
    assert.match(await slide.locator('.feedback').innerText(),/Rätt.*Höjdskillnaden är densamma/);
  }
});
