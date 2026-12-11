(() => {
  const model = document.querySelector('[data-osc-model]');
  if (!model) return;

  const slider = model.querySelector('[data-osc-phase]');
  const spring = model.querySelector('[data-osc-spring]');
  const weight = model.querySelector('[data-osc-weight]');
  const dot = model.querySelector('[data-osc-dot]');
  const percentLabel = model.querySelector('[data-osc-percent]');

  function update() {
    const percent = Number(slider.value);
    const displacement = Math.sin(2 * Math.PI * percent / 100);
    const springEnd = 83 - 33 * displacement;
    const coils = Array.from({ length: 12 }, (_, index) => {
      const x = index % 2 === 0 ? 61 : 79;
      const y = 24 + (index + 1) * (springEnd - 29) / 13;
      return `L${x} ${y.toFixed(2)}`;
    });

    spring.setAttribute('d', `M70 19L70 24${coils.join('')}L70 ${(springEnd - 5).toFixed(2)}V${springEnd.toFixed(2)}`);
    weight.setAttribute('y', springEnd.toFixed(2));
    dot.setAttribute('cx', (153 + 189 * percent / 100).toFixed(2));
    dot.setAttribute('cy', (91 - 43 * displacement).toFixed(2));
    percentLabel.textContent = String(percent);
    slider.setAttribute('aria-valuetext', `${percent} procent av perioden`);
  }

  slider.addEventListener('input', update);
  update();
})();
