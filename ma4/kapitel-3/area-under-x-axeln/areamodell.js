'use strict';

const limit = document.getElementById('ovre-grans');
const state = document.getElementById('aktuellt-b');
const signed = document.getElementById('integralvarde');
const areas = document.getElementById('delareor');
const positivePart = document.getElementById('positiv-del');
const negativePart = document.getElementById('negativ-del');
const boundary = document.getElementById('ovre-linje');
const marker = document.getElementById('granspunkt');
const slide = document.getElementById('flytta-gransen');
const sv = new Intl.NumberFormat('sv-SE');

const plotX = x => 44 + 352 * (x + .45) / 5.87;
const plotY = y => 210 - 196 * (y + 3.5) / 6.2;
const pointList = points => points.map(([x, y]) => `${plotX(x)},${plotY(y)}`).join(' ');

function updateAreaModel() {
  const b = Number(limit.value);
  const splitAt = Math.min(b, 2);
  const above = splitAt * (2 + 2 - splitAt) / 2;
  const below = Math.max(0, b - 2) ** 2 / 2;

  state.textContent = sv.format(b);
  signed.textContent = sv.format(above - below).replace('-', '−');
  areas.textContent = `Över: ${sv.format(above)} · Under: ${sv.format(below)} · Total area: ${sv.format(above + below)}`;

  positivePart.setAttribute('points', pointList([[0, 0], [0, 2], [splitAt, 2 - splitAt], [splitAt, 0]]));
  negativePart.toggleAttribute('hidden', b <= 2);
  negativePart.setAttribute('points', b > 2 ? pointList([[2, 0], [b, 2 - b], [b, 0]]) : '');
  boundary.setAttribute('x1', plotX(b));
  boundary.setAttribute('x2', plotX(b));
  boundary.setAttribute('y2', plotY(2 - b));
  marker.setAttribute('cx', plotX(b));
  marker.setAttribute('cy', plotY(2 - b));
}

limit.addEventListener('change', updateAreaModel);
new MutationObserver(() => {
  if (slide.hidden) {
    limit.selectedIndex = 0;
    updateAreaModel();
  }
}).observe(slide, { attributes: true, attributeFilter: ['hidden'] });
