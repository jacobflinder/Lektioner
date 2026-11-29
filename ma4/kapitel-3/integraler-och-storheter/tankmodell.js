'use strict';

const slide = document.getElementById('tank');
const time = slide.querySelector('#sluttid');
const timeInIntegral = slide.querySelector('#sluttal');
const amountInIntegral = slide.querySelector('#pafyllt');
const total = slide.querySelector('#tankvolym');
const pictures = slide.querySelectorAll('[data-sluttid]');
const sv = new Intl.NumberFormat('sv-SE');

function showCurrentVolume() {
  const t = Number(time.value);
  const added = 2 * t + t * t / 2;
  timeInIntegral.textContent = t;
  amountInIntegral.textContent = sv.format(added);
  total.textContent = `I tanken: 7 + ${sv.format(added)} = ${sv.format(7 + added)} liter`;
  for (const picture of pictures) picture.toggleAttribute('hidden', Number(picture.dataset.sluttid) !== t);
}

time.addEventListener('change', showCurrentVolume);
new MutationObserver(() => {
  if (slide.hidden) {
    time.selectedIndex = 0;
    showCurrentVolume();
  }
}).observe(slide, { attributes: true, attributeFilter: ['hidden'] });
