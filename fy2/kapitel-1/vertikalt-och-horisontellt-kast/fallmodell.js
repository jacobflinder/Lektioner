(() => {
  const slider = document.querySelector('#flight-time');
  const dropped = document.querySelector('[data-drop]');
  const thrown = document.querySelector('[data-projectile]');
  const level = document.querySelector('[data-same-height]');
  const readout = document.querySelector('[data-flight-time]');

  function update() {
    // At equal times the vertical displacements are identical and quadratic.
    const fraction = Number(slider.value) / 100;
    const y = 42 + (146 - 42) * fraction ** 2;
    const x = 103 + (323 - 103) * fraction;
    dropped.setAttribute('cy', y);
    thrown.setAttribute('cy', y);
    thrown.setAttribute('cx', x);
    level.setAttribute('y1', y);
    level.setAttribute('y2', y);
    level.setAttribute('x2', x);
    slider.setAttribute('aria-valuetext', `${slider.value} procent av falltiden`);
    readout.textContent = slider.value;
  }

  slider.addEventListener('input', update);
  update();
})();
