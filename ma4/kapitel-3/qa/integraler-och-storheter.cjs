'use strict';

const assert = require('node:assert/strict');
const { verifyLesson, semanticText } = require('../../kapitel-2/qa/verify-lesson.cjs');

async function inspectTank(slide) {
  const page = slide.page();
  const select = slide.locator('#sluttid');
  assert.match(await slide.locator('label[for=sluttid]').textContent(), /T – tid sedan påfyllningen startade/);
  assert.ok(await slide.locator('.modellvarde').evaluate(node => Boolean(
    node.compareDocumentPosition(document.getElementById('sluttid')) & Node.DOCUMENT_POSITION_FOLLOWING
  )));
  for (const [stop, added, total] of [[1,'2,5','9,5'], [2,'6','13'], [3,'10,5','17,5'], [4,'16','23']]) {
    await select.selectOption(String(stop));
    assert.equal(await slide.locator('#sluttal').textContent(), String(stop));
    assert.equal(await slide.locator('#pafyllt').textContent(), added);
    assert.equal(await semanticText(slide.locator('#tankvolym')), `I tanken: 7 + ${added} = ${total} liter`);
    assert.equal(await slide.locator('[data-sluttid]:visible').count(), 1);
    const graph = slide.locator(`[data-sluttid="${stop}"] svg`);
    assert.ok(await graph.isVisible());
    const marker = graph.locator('circle');
    const px = Number(await marker.getAttribute('cx'));
    const py = Number(await marker.getAttribute('cy'));
    assert.ok(Math.abs(px - (44 + (stop+.35)*352/4.85)) < .015);
    assert.ok(Math.abs(py - (210 - (stop+2+.6)*196/7.75)) < .015);
    if (stop === 4) {
      const width = page.viewportSize().width;
      await page.screenshot({path: `/tmp/ma4-integraler-och-storheter-qa/${width}-fyra-sekunder.png`, fullPage: width < 1280});
    }
  }
  await page.locator('#jump').selectOption('start');
  await page.locator('#jump').selectOption('tank');
  assert.equal(await select.inputValue(), '1');
}

verifyLesson({
  slug:'integraler-och-storheter', chapter:'kapitel-3',
  route:['start','tank','hastighet','riktning','effekt','arbete','bestam-tid','din-tur','bokarbete','mal'],
  choices:{
    start:['1','2',/multiplicera liter/i,/enheten blir liter/],
    hastighet:['1','2',/start- och sluttiden/i,/från t = 1 till t = 4/],
    riktning:['1','2',/lika stor area/,/uppväger förflyttningen bakåt/],
    effekt:['2','1',/båda axlarna/,/en wattsekund/i],
    arbete:['1','2',/vågräta axeln/,/vi skriver ds/],
    'bestam-tid':['2','1',/redan 10 liter/,/ger ökningen 20 liter/]
  },
  answers:{
    tank:[/\[2t\+t22\]04/,/V\(4\)=7\+16=23/],
    hastighet:[/\[t\+t22\]14/,/=10,5/,/10,5m/],
    riktning:[/s\(4\)−s\(0\)=2\+\(−2\)=0/,/L=2\+2=4/],
    effekt:[/∫03\(20\+10t\)dt/,/=105/,/105J/],
    arbete:[/∫03\(4\+s2\)ds/,/=21/,/21J/],
    'bestam-tid':[/V\(t\)=10/,/=6/,/t=2ln\(6\)≈3,58/],
    'din-tur':[/∫04\(3−t\)dt/,/N\(4\)=60\+4=64/]
  },
  book:['162–166','3203–3208','3209–3213','3214–3217','samtliga uppgifter och deluppgifter'],
  async inspect(slide,id) {
    if (id === 'tank') await inspectTank(slide);
    if (['hastighet','effekt','arbete'].includes(id)) {
      const units = {hastighet:['t (s)','v (m/s)'],effekt:['t (s)','P (W)'],arbete:['s (m)','F (N)']};
      const rendered = await slide.locator('svg text').allTextContents();
      for (const unit of units[id]) assert.ok(rendered.includes(unit), unit);
    }
  }
}).catch(error => { console.error(error); process.exitCode=1; });
