'use strict';

const secant = document.querySelector('[data-secant]');

if (secant) {
  const input = secant.querySelector('input');
  const output = secant.querySelector('output');
  const line = secant.querySelector('[data-line]');
  const point = secant.querySelector('[data-point]');
  const reset = secant.querySelector('button');
  const answer = secant.closest('details');
  const format = new Intl.NumberFormat('sv-SE', { maximumFractionDigits: 2 });
  const px = x => 40 + 100 * x;
  const py = y => 164 - 34 * y;

  function update() {
    const h = Number(input.value) / 10;
    const secondX = 1 + h;
    const slope = 2 + h;
    const lineY = x => 1 + slope * (x - 1);
    const left = Math.max(0, 1 - 1.5 / slope);
    const right = Math.min(2.2, 1 + 3.5 / slope);
    line.setAttribute('x1', px(left));
    line.setAttribute('y1', py(lineY(left)));
    line.setAttribute('x2', px(right));
    line.setAttribute('y2', py(lineY(right)));
    point.setAttribute('cx', px(secondX));
    point.setAttribute('cy', py(secondX ** 2));
    point.toggleAttribute('hidden', h === 0);
    input.setAttribute('aria-valuetext', `h = ${format.format(h)}`);
    output.textContent = h === 0
      ? 'h = 0. Punkterna sammanfaller. Tangentens lutning från gränsvärdet är 2.'
      : `h = ${format.format(h)}. Sekantens lutning är ${format.format(slope)}.`;
  }

  function restore() {
    input.value = input.defaultValue;
    update();
  }

  input.addEventListener('input', update);
  reset.addEventListener('click', restore);
  answer.addEventListener('toggle', () => {
    if (!answer.open) restore();
  });
  update();
}

const picker = document.querySelector('#jump');

for (const button of document.querySelectorAll('[data-jump]')) {
  button.addEventListener('click', () => {
    picker.value = button.dataset.jump;
    picker.dispatchEvent(new Event('change'));
  });
}
