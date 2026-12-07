const assert = require('node:assert/strict');
const lesson = require('./mathml-audit.cjs');
const tokens=async locator=>(await locator.locator('math').allTextContents()).map(s=>s.replace(/\s/g,''));

lesson({
  chapter:'kapitel-7',slug:'laboration-specifik-varmekapacitet',date:'2026-10-07',pages:8,
  exercises:'specifik värmekapacitet',bookPages:'redovisa resultatet med enhet',bookRequirement:null,
  workTitle:'Bearbeta mätningen och skriv rapporten',courseLink:true,
  labels:[/var 30:e sekund/,/två punkter/,/diskussionsdelen/],
  async check({page,slide,go,shot}) {
    await go(3);
    assert.match(await slide.innerText(),/var 30:e sekund/);
    assert.equal(await slide.locator('tbody tr').count(),5);
    await go(4);
    assert.equal(await slide.locator('.step.open').count(),0);
    await page.locator('#step').click();
    assert(await slide.locator('.step.open math mfrac').count() >= 4);
    await go(5);
    const model=slide.locator('#lab-model'), mass=model.locator('select');
    const guide=model.locator('#slope-guide'), line=model.locator('#slope-line'), output=model.locator('output');
    const initial=await line.getAttribute('d');
    assert(await guide.isHidden());
    await model.getByRole('button',{name:'Visa lutningen'}).click();
    assert(await guide.isVisible());
    assert.deepEqual(await tokens(output),['30','90s','2,4K','2,4K60s=0,04Ks']);
    assert.equal(await output.locator('math mfrac').count(),2);
    assert.deepEqual(await model.locator('[data-graph-math$="axis"] math').allTextContents(),['ΔT(K)','t(s)']);
    assert.deepEqual(await tokens(model.locator('.thermal-selected')),['0,50kg']);
    await mass.selectOption('1');
    assert.notEqual(await line.getAttribute('d'),initial);
    assert(await guide.isHidden());
    await model.getByRole('button',{name:'Visa lutningen'}).click();
    assert.deepEqual(await tokens(output),['30','90s','1,2K','1,2K60s=0,02Ks']);
    assert.deepEqual(await tokens(model.locator('.thermal-selected')),['1,00kg']);
    if (page.viewportSize().width >= 1180) {
      await page.evaluate(() => window.scrollTo({top:0,behavior:'instant'}));
      const viewport = page.viewportSize();
      for (const selector of ['#lab-model']) {
        const box = await slide.locator(selector).boundingBox();
        assert(box && box.width > 0 && box.height > 0 && box.x >= -1 && box.x + box.width <= viewport.width + 1 && box.y >= -1 && box.y + box.height <= viewport.height + 1,
          'Modell eller lösning utanför projektorvy: ' + selector + ' ' + JSON.stringify(box));
      }
    }
    await shot('lutning-och-massa');
    await page.locator('#reset').click();
    assert.equal(await mass.inputValue(),'0.5');
    assert.equal(await line.getAttribute('d'),initial);
    assert(await guide.isHidden());
    await go(6);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(),/flackare linje.*större beräknat värde/);
  }
});
