(() => {
 'use strict';
 const slides = Array.from(document.querySelectorAll('section.slide'));
 const jump = document.getElementById('jump');
 const dots = document.getElementById('dots');
 const prev = document.getElementById('prev');
 const next = document.getElementById('next');
 const counter = document.getElementById('counter');
 const bar = document.getElementById('bar');
 let current = 0;
 let wavelength = 650;

 const fmt = (n, decimals = 1) => n.toFixed(decimals).replace('.', ',');
 const svgNS = 'http://www.w3.org/2000/svg';

 function go(index) {
  current = Math.max(0, Math.min(slides.length - 1, index));
  slides.forEach((s, i) => { s.hidden = i !== current; });
  jump.value = String(current);
  dots.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-current', i === current ? 'true' : 'false'));
  counter.textContent = String(current + 1) + ' / ' + String(slides.length);
  bar.style.width = (100 * (current + 1) / slides.length) + '%';
  prev.disabled = current === 0;
  next.disabled = current === slides.length - 1;
  window.scrollTo({top: 0, behavior: 'instant'});
 }

 function initNavigation() {
  slides.forEach((slide, i) => {
   const title = slide.dataset.title || 'Bild ' + (i + 1);
   const option = document.createElement('option');
   option.value = String(i);
   option.textContent = String(i + 1) + '. ' + title;
   jump.appendChild(option);
   const b = document.createElement('button');
   b.type = 'button';
   b.textContent = String(i + 1);
   b.setAttribute('aria-label', 'Bild ' + (i + 1));
   b.addEventListener('click', () => go(i));
   dots.appendChild(b);
  });
  jump.addEventListener('change', () => go(Number(jump.value)));
  prev.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  document.addEventListener('keydown', (event) => {
   const element = document.activeElement;
   if (element && /^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(element.tagName)) return;
   if (event.key === 'ArrowRight' || event.key === 'PageDown') { event.preventDefault(); go(current + 1); }
   if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); go(current - 1); }
  });
 }

 function initReveals() {
  const hint=document.getElementById('halfAnswer');
  const updateHalf=()=>{const show=hint.open||!hint.closest('section').querySelector('.answer').hidden;for(const id of ['halfMark','halfValue'])document.getElementById(id).setAttribute('visibility',show?'visible':'hidden')};
  hint.addEventListener('toggle',updateHalf);

  document.querySelectorAll('button.reveal').forEach(button => {
   const answer = button.nextElementSibling;
   if (!answer || !answer.classList.contains('answer')) throw new Error('Facit saknar rätt placering');
   button.addEventListener('click', () => {
    answer.hidden = !answer.hidden;
    button.setAttribute('aria-expanded', String(!answer.hidden));
    button.textContent = answer.hidden ? button.dataset.closedText : 'Dölj återkoppling';updateHalf();
   });
   button.dataset.closedText = button.textContent;
  });
 }

 function svgNode(tag, attrs, body) {
  const node = document.createElementNS(svgNS, tag);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
  if (body !== undefined) node.textContent = body;
  return node;
 }

 function drawPattern() {
  const N = Number(document.getElementById('density').value);
  const dNm = 1e6 / N;
  document.getElementById('densityOut').textContent = String(N);
  document.getElementById('lambdaOut').textContent = String(wavelength);
  document.getElementById('dOut').textContent = fmt(dNm / 1000, 2);
  const g = document.getElementById('simDots');
  const rays = document.getElementById('simRays');
  const color = wavelength === 650 ? '#bd3838' : '#168c68';
  rays.setAttribute('stroke', color);
  g.replaceChildren();
  let rayPath = '';
  const shown = [];
  const impossible = [], parallel = [], outside = [];
  for (let k = 0; k <= 2; k++) {
   const ratio = k * wavelength / dNm;
   if (ratio > 1+1e-12) { impossible.push(k); continue; }
   if (Math.abs(ratio-1)<=1e-12) { parallel.push(k); continue; }
   const angle = Math.asin(ratio);
   const xCm = 200 * Math.tan(angle);
   if (xCm > 300) { outside.push(k); continue; }
   shown.push(k);
   for (const sign of k === 0 ? [1] : [-1, 1]) {
    const y = 167 - sign * xCm * .45;
    rayPath += 'M 62 167 L 515 ' + y.toFixed(2) + ' ';
    g.appendChild(svgNode('circle', {cx:515,cy:y.toFixed(2),r:k===0?8:7,fill:k===0?'#e1ba45':color}));
    const label=svgNode('foreignObject',{x:449,y:y-24,width:65,height:26});label.innerHTML=`<div xmlns="http://www.w3.org/1999/xhtml" style="color:${color};font:16px system-ui"><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>k</mi><mo>=</mo>${k===0?'':sign<0?'<mo>−</mo>':'<mo>+</mo>'}<mn>${k}</mn></mrow></math></div>`;g.appendChild(label);
   }
  }
  rays.setAttribute('d', rayPath);
  const max1 = Math.asin(wavelength / dNm);
  const x1 = 200 * Math.tan(max1);
  document.getElementById('simStatus').innerHTML =
   `Första ordningen: <math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>α</mi><mn>1</mn></msub><mo>=</mo><mn>${fmt(max1 * 180/Math.PI)}</mn><mo>°</mo></mrow></math>, <math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>x</mi><mn>1</mn></msub><mo>=</mo><mn>${fmt(x1)}</mn><mspace width="0.22em"/><mi mathvariant="normal">cm</mi></mrow></math>. ` + ([impossible.length?'Ingen real vinkel för ordning '+impossible.join(', ')+'.':'',parallel.length?'Riktningen är parallell med skärmen för ordning '+parallel.join(', ')+'.':'',outside.length?'Utanför ritad skärmyta: ordning '+outside.join(', ')+'.':''].filter(Boolean).join(' ') || 'Maxima av ordning 0–2 ligger inom skissen.');
 }

 function setColor(n) {
  wavelength = n;
  document.querySelectorAll('.colorbtn').forEach(b=>b.setAttribute('data-selected', String(Number(b.dataset.wavelength)===n)));
  drawPattern();
 }

 function initSimulation() {
  document.querySelectorAll('.colorbtn').forEach(b=>b.addEventListener('click', () => setColor(Number(b.dataset.wavelength))));
  document.getElementById('density').addEventListener('input', drawPattern);
  const button = document.getElementById('showSim');
  const figure = document.getElementById('simFigure');
  button.addEventListener('click', () => {
   figure.hidden = !figure.hidden;
   button.textContent = figure.hidden ? 'Visa mönstret efter förutsägelsen' : 'Dölj mönstret och pröva igen';
  });
  drawPattern();
 }

 function reset() {
  slides.forEach(slide=>slide.querySelectorAll('.answer').forEach(answer=>answer.hidden=true));
  document.querySelectorAll('button.reveal').forEach(b=>{
   b.setAttribute('aria-expanded','false');
   b.textContent=b.dataset.closedText;
  });
  document.getElementById('halfHint').open=false;document.getElementById('halfAnswer').open=false;for(const id of ['halfMark','halfValue'])document.getElementById(id).setAttribute('visibility','hidden');
  document.getElementById('density').value='600';
  setColor(650);
  document.getElementById('simFigure').hidden = true;
  document.getElementById('showSim').textContent = 'Visa mönstret efter förutsägelsen';
  go(0);
 }

 initNavigation();
 initReveals();
 initSimulation();
 document.getElementById('resetAll').addEventListener('click', reset);
 go(0);
})();
