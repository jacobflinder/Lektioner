'use strict';

const slide = document.getElementById('normal');
const upperLimit = slide.querySelector('#ovre-sannolik');
const probabilityLimit = slide.querySelector('#ovre-gransvarde');
const integralLimit = slide.querySelector('#ovre-integralvarde');
const result = slide.querySelector('#sannolikhet');
const pictures = slide.querySelectorAll('[data-b]');

const probabilities = {
  55: '0,3413',
  60: '0,4772',
  65: '0,4987'
};

function updateProbability() {
  const b = upperLimit.value;
  probabilityLimit.textContent = integralLimit.textContent = b;
  result.textContent = probabilities[b];
  for (const picture of pictures) picture.toggleAttribute('hidden', picture.dataset.b !== b);
}

upperLimit.addEventListener('change', updateProbability);
new MutationObserver(() => {
  if (slide.hidden) {
    upperLimit.selectedIndex = 0;
    updateProbability();
  }
}).observe(slide, { attributes: true, attributeFilter: ['hidden'] });
