const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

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
    assert.match(await output.innerText(),/2,4 K.*0,04 K\/s/);
    await mass.selectOption('1');
    assert.notEqual(await line.getAttribute('d'),initial);
    assert(await guide.isHidden());
    await model.getByRole('button',{name:'Visa lutningen'}).click();
    assert.match(await output.innerText(),/1,2 K.*0,02 K\/s/);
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
