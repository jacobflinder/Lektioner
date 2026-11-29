'use strict';

const section = document.getElementById('rektanglar');
const control = section.querySelector('#rektangelantal');
const layers = section.querySelectorAll('[data-rektanglar]');
const summary = section.querySelector('#rektangelsumma');
const widthLabel = section.querySelector('#delbredd');
const countLabel = section.querySelector('#namnare');
const sv = new Intl.NumberFormat('sv-SE', { maximumFractionDigits: 7 });

function showRectangles() {
  const count = Number(control.value);
  const width = 2 / count;
  let value = 0;
  for (let index = 0; index < count; index += 1) {
    const midpoint = (index + .5) * width;
    value += width * (1 + midpoint ** 2);
  }
  countLabel.textContent = count;
  widthLabel.textContent = sv.format(width);
  summary.textContent = sv.format(value);
  for (const layer of layers) layer.toggleAttribute('hidden', Number(layer.dataset.rektanglar) !== count);
}

control.addEventListener('change', showRectangles);
new MutationObserver(() => {
  if (!section.hidden) return;
  control.value = control.querySelector('[selected]').value;
  showRectangles();
}).observe(section, { attributes: true, attributeFilter: ['hidden'] });
showRectangles();
