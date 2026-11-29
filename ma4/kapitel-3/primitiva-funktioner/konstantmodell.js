'use strict';

const model = document.getElementById('konstanten');
const choice = model.querySelector('#familj-c');
const charts = model.querySelectorAll('[data-konstant]');
const constant = model.querySelector('#konstant-insatt');
const height = model.querySelector('#punkt-varde');
const status = model.querySelector('#familj-status');
const sv = new Intl.NumberFormat('sv-SE');

function showFamily() {
  const shift = Number(choice.value);
  const value = sv.format(2 + shift);
  constant.textContent = sv.format(shift);
  height.textContent = value;
  status.textContent = `P = (1; ${value}). Tangentens lutning är 4.`;
  for (const chart of charts) chart.hidden = Number(chart.dataset.konstant) !== shift;
}

choice.addEventListener('change', showFamily);
new MutationObserver(() => {
  if (!model.hidden) return;
  choice.value = choice.querySelector('[selected]').value;
  showFamily();
}).observe(model, { attributes: true, attributeFilter: ['hidden'] });
showFamily();
