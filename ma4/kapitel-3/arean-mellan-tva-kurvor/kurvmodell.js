'use strict';

const slide = document.getElementById('forskjutning');
const control = document.getElementById('skift');
const upper = document.getElementById('ovre-c');
const lower = document.getElementById('undre-c');
const states = slide.querySelectorAll('[data-skift]');

function showShift() {
  const c = control.value;
  upper.textContent = lower.textContent = c.replace('-', '−');
  for (const state of states) state.toggleAttribute('hidden', state.dataset.skift !== c);
}

control.addEventListener('change', showShift);
new MutationObserver(() => {
  if (slide.hidden) {
    control.selectedIndex = 0;
    showShift();
  }
}).observe(slide, { attributes: true, attributeFilter: ['hidden'] });

const demo = document.getElementById('desmos-demo');
const frame = document.getElementById('desmos-ram');
demo.addEventListener('toggle', () => {
  if (demo.open && !frame.hasAttribute('src')) frame.src = frame.dataset.src;
});
