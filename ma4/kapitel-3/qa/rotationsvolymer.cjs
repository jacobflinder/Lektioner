'use strict';

const assert = require('node:assert/strict');
const { verifyLesson } = require('../../kapitel-2/qa/verify-lesson.cjs');

async function inspectDisk(slide) {
  const page = slide.page();
  const control = slide.getByLabel('x₀ – skivans läge på x-axeln');
  assert.equal(await control.inputValue(), '1');
  assert.ok(await slide.locator('.modellvarde').evaluate(node =>
    Boolean(node.compareDocumentPosition(document.getElementById('skivlage')) & Node.DOCUMENT_POSITION_FOLLOWING)));
  for (const [position, radius, area] of [[0,3,9],[1,2,4],[2,1,1]]) {
    await control.selectOption(String(position));
    assert.equal(await slide.locator('#plats').textContent(), String(position));
    assert.equal(await slide.locator('#areaplats').textContent(), String(position));
    assert.equal(await slide.locator('#radie').textContent(), String(radius));
    assert.equal(await slide.locator('#skivarea').textContent(), area === 1 ? '' : String(area));
    assert.equal(await slide.locator('[data-skiva]:visible').count(), 1);
    const graph = slide.locator(`[data-skiva="${position}"] svg`);
    const disk = graph.locator('ellipse');
    assert.ok(await disk.isVisible());
    assert.equal(Number(await disk.getAttribute('cx')), 80 + 92 * position);
    assert.equal(Number(await disk.getAttribute('ry')), 26 * radius);
    assert.equal(Number(await graph.locator('.radie').getAttribute('y2')), 125 - 26 * radius);
    if (position === 2) {
      const width = page.viewportSize().width;
      await page.screenshot({path: `/tmp/ma4-rotationsvolymer-qa/${width}-skivlage-2.png`, fullPage:width<1280});
    }
  }
  await page.locator('#jump').selectOption('start');
  await page.locator('#jump').selectOption('skiva');
  assert.equal(await control.inputValue(), '1');
}

verifyLesson({
  slug:'rotationsvolymer',chapter:'kapitel-3',
  route:['start','skiva','kon','kring-x','kring-y','ring','jamfor','din-tur','bokarbete','mal'],
  choices:{
    start:['1','2',/area gånger tjocklek/,/skivornas volym/],
    kon:['1','2',/cirkelns area/,/hela radien/i],
    'kring-x':['1','2',/mittentermen/,/mittentermen blir/i],
    'kring-y':['1','2',/längs rotationsaxeln/,/y = 0 och y = 3/],
    ring:['1','2',/dra av lilla cirkelns/,/blir 8π/],
    jamfor:['2','1',/hör till samma axel/,/y-värdena/]
  },
  answers:{
    skiva:[/radiengårfrån2till1/i,/enfjärdedel/],
    kon:[/V=π∫03\(3−x\)2dx/,/=9π/],
    'kring-x':[/x2=9/,/π\[9x−2x33\+x545\]03/,/=72π5/],
    'kring-y':[/x2=9−3y/,/∫03\(9−3y\)dy/,/=27π2/],
    ring:[/A\(x\)=π\(32−12\)=8π/,/=16π/],
    'din-tur':[/V=π∫03\(x\+1\)dx/,/=15π2/,/23,56/]
  },
  book:['176–181','3231–3236','3237–3242','3243–3248','samtliga uppgifter och deluppgifter'],
  async inspect(slide,id) {
    if (id === 'skiva') await inspectDisk(slide);
    if (id === 'kring-y') {
      const size = Number(await slide.locator('ellipse').getAttribute('rx'));
      assert.ok(Math.abs(size - 44 * Math.sqrt(6)) < .02);
    }
  }
}).catch(error => { console.error(error); process.exitCode = 1; });
