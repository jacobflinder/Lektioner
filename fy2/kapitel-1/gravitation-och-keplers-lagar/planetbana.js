(() => {
  const time = document.querySelector('#planet-time');
  const readout = document.querySelector('[data-time-value]');
  const planet = document.querySelector('[data-planet]');
  const radius = document.querySelector('[data-radius-line]');
  const centerX = 183;
  const centerY = 91;
  const semiMajor = 109;
  const eccentricity = 0.65;
  const semiMinor = semiMajor * Math.sqrt(1 - eccentricity ** 2);
  const focusX = centerX + semiMajor * eccentricity;
  const turn = 2 * Math.PI;

  function position(meanAnomaly) {
    // M = E - e sin(E). Mean anomaly increases uniformly with time.
    let anomaly = meanAnomaly;
    for (let iteration = 0; iteration < 8; iteration++) {
      anomaly -= (anomaly - eccentricity * Math.sin(anomaly) - meanAnomaly) /
        (1 - eccentricity * Math.cos(anomaly));
    }
    return [centerX + semiMajor * Math.cos(anomaly), centerY + semiMinor * Math.sin(anomaly)];
  }

  function drawArea(name, midpoint) {
    const halfInterval = turn / 24;
    const start = position(midpoint - halfInterval);
    const end = position(midpoint + halfInterval);
    document.querySelector(`[data-area="${name}"]`).setAttribute('d',
      `M${focusX} ${centerY} L${start.join(' ')} A${semiMajor} ${semiMinor} 0 0 1 ${end.join(' ')} Z`);
  }

  function updatePosition() {
    const [x, y] = position(Number(time.value) * turn / 100);
    planet.setAttribute('cx', x);
    planet.setAttribute('cy', y);
    radius.setAttribute('x2', x);
    radius.setAttribute('y2', y);
    readout.textContent = time.value;
    time.setAttribute('aria-valuetext', `${time.value} procent av omloppstiden`);
  }

  drawArea('near', 0);
  drawArea('far', Math.PI);
  time.addEventListener('input', updatePosition);
  updatePosition();
})();
