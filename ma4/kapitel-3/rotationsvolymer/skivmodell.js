'use strict';

const slide = document.getElementById('skiva');
const position = slide.querySelector('#skivlage');
const radius = slide.querySelector('#radie');
const area = slide.querySelector('#skivarea');
const formulaPosition = slide.querySelector('#plats');
const areaPosition = slide.querySelector('#areaplats');
const pictures = slide.querySelectorAll('[data-skiva]');

function showDisk() {
  const x = Number(position.value);
  const r = 3 - x;
  formulaPosition.textContent = areaPosition.textContent = x;
  radius.textContent = r;
  area.textContent = r === 1 ? '' : r * r;
  for (const picture of pictures) picture.toggleAttribute('hidden', Number(picture.dataset.skiva) !== x);
}

position.addEventListener('change', showDisk);
new MutationObserver(() => {
  if (slide.hidden) {
    position.value = '1';
    showDisk();
  }
}).observe(slide, { attributes: true, attributeFilter: ['hidden'] });
