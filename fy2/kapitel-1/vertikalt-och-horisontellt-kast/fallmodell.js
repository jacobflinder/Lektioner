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

(() => {
  const model = document.querySelector('[data-monkey-simulation]');
  if (!model) return;

  const speedControl = model.querySelector('[data-speed]');
  const timeControl = model.querySelector('[data-time]');
  const speedReadout = model.querySelector('[data-speed-value]');
  const timeReadout = model.querySelector('[data-time-value]');
  const xReadout = model.querySelector('[data-x-value]');
  const fallReadout = model.querySelector('[data-fall-value]');
  const status = model.querySelector('[data-sim-status]');
  const playButton = model.querySelector('[data-play]');
  const stepButton = model.querySelector('[data-step]');
  const resetButton = model.querySelector('[data-reset]');
  const projectile = model.querySelector('[data-projectile]');
  const monkey = model.querySelector('[data-monkey]');
  const monkeyArms = [...model.querySelectorAll('[data-monkey-arm]')];
  const monkeyLabel = model.querySelector('[data-monkey-label]');
  const ballTrajectory = model.querySelector('[data-ball-trajectory]');
  const monkeyTrajectory = model.querySelector('[data-monkey-trajectory]');
  const impact = model.querySelector('[data-impact]');
  const missGap = model.querySelector('[data-miss-gap]');

  const g = 9.82;
  const distance = 40;
  const startHeight = 30;
  const fallTime = Math.sqrt((2 * startHeight) / g);
  const scale = 6;
  const originX = 66;
  const targetX = originX + distance * scale;
  const groundY = 286;
  const startY = groundY - startHeight * scale;
  const stepSize = 0.1;
  const playRate = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.35 : 0.7;

  let time = 0;
  let playing = false;
  let started = false;
  let lastFrame = 0;
  let frameRequest = 0;
  let motionEnd = 0;
  let hit = false;

  const decimal = (value, places = 2) => Number(value).toFixed(places).replace('.', ',');

  function setStatus(message) {
    status.textContent = message;
  }

  function configureSpeed() {
    const speed = Number(speedControl.value);
    const hitTime = distance / speed;
    hit = hitTime < fallTime;
    motionEnd = Math.min(hitTime, fallTime);
    timeControl.max = motionEnd.toFixed(2);
    timeControl.setAttribute('aria-valuetext', `0,00 sekunder av ${decimal(motionEnd)} sekunder`);
    speedReadout.textContent = decimal(speed, 1);
    speedControl.setAttribute('aria-valuetext', `${decimal(speed, 1)} meter per sekund`);
  }

  function resultMessage() {
    if (hit) {
      const heightAtHit = Math.max(0, startHeight - 0.5 * g * time * time);
      return `Träff! Kulan når apan efter ${decimal(time)} s, cirka ${decimal(heightAtHit, 1)} m över marken.`;
    }
    const horizontalAtGround = Number(speedControl.value) * fallTime;
    const remaining = Math.max(0, distance - horizontalAtGround);
    return `Ingen träff. När apan och kulan når marken samtidigt återstår ${decimal(remaining, 1)} m i sidled.`;
  }

  function render() {
    const speed = Number(speedControl.value);
    const rawTime = Math.max(0, Math.min(time, motionEnd));
    const boundedTime = rawTime >= motionEnd - 0.005 ? motionEnd : rawTime;
    const fallDistance = Math.min(startHeight, 0.5 * g * boundedTime * boundedTime);
    const height = Math.max(0, startHeight - fallDistance);
    const ballX = Math.min(targetX, originX + speed * boundedTime * scale);
    const y = groundY - height * scale;
    const curveControlX = (originX + ballX) / 2;

    projectile.setAttribute('cx', String(ballX));
    projectile.setAttribute('cy', String(y));
    monkey.setAttribute('transform', `translate(${targetX} ${y})`);
    const released = boundedTime > 0.001;
    monkey.dataset.monkeyState = released ? 'falling' : 'holding';
    monkeyArms.forEach((arm) => {
      const side = arm.dataset.monkeyArm === 'left' ? -1 : 1;
      arm.setAttribute('d', released
        ? `M${side * 5} -7 Q${side * 16} -10 ${side * 19} 3`
        : `M${side * 5} -7 Q${side * 15} -14 ${side * 10} -25`);
    });
    monkeyLabel.setAttribute('y', String(y - 4));
    monkeyLabel.setAttribute('x', String(y > groundY - 48 ? targetX - 60 : targetX + 30));
    ballTrajectory.setAttribute('d', `M${originX} ${startY} Q${curveControlX} ${startY} ${ballX} ${y}`);
    monkeyTrajectory.setAttribute('d', `M${targetX} ${startY}V${y}`);
    impact.setAttribute('cx', String(targetX));
    impact.setAttribute('cy', String(y));
    timeReadout.textContent = decimal(boundedTime);
    xReadout.textContent = decimal(Math.min(distance, speed * boundedTime));
    fallReadout.textContent = decimal(fallDistance);
    timeControl.value = String(boundedTime);
    timeControl.setAttribute('aria-valuetext', `${decimal(boundedTime)} sekunder av ${decimal(motionEnd)} sekunder`);

    const finished = boundedTime >= motionEnd - 0.005;
    impact.toggleAttribute('hidden', !(finished && hit));
    missGap.toggleAttribute('hidden', !(finished && !hit));
    if (finished && !hit) {
      missGap.setAttribute('x1', String(ballX));
      missGap.setAttribute('x2', String(targetX));
    }
  }

  function updatePlayButton(label, pressed = false) {
    playButton.textContent = label;
    playButton.setAttribute('aria-pressed', String(pressed));
  }

  function pause() {
    playing = false;
    lastFrame = 0;
    if (frameRequest) cancelAnimationFrame(frameRequest);
    frameRequest = 0;
    if (time >= motionEnd - 0.005) updatePlayButton('Spela igen');
    else updatePlayButton(started ? 'Fortsätt' : 'Starta');
  }

  function announcePosition() {
    if (time >= motionEnd - 0.005) setStatus(resultMessage());
    else setStatus(`Vid samma tid har kulan och apan fallit lika långt: ${decimal(0.5 * g * time * time, 1)} m.`);
  }

  function tick(timestamp) {
    if (!playing) return;
    if (!lastFrame) lastFrame = timestamp;
    time = Math.min(motionEnd, time + ((timestamp - lastFrame) / 1000) * playRate);
    lastFrame = timestamp;
    render();
    if (time >= motionEnd - 0.005) {
      pause();
      updatePlayButton('Spela igen');
      announcePosition();
      return;
    }
    frameRequest = requestAnimationFrame(tick);
  }

  speedControl.addEventListener('input', () => {
    pause();
    time = 0;
    started = false;
    configureSpeed();
    render();
    updatePlayButton('Starta');
    setStatus('Farten är ändrad. Förutsäg om kulan hinner fram innan marken.');
  });

  timeControl.addEventListener('input', () => {
    pause();
    time = Math.min(Number(timeControl.value), motionEnd);
    started = true;
    render();
    announcePosition();
    updatePlayButton(time >= motionEnd - 0.005 ? 'Spela igen' : 'Fortsätt');
  });

  playButton.addEventListener('click', () => {
    if (playing) {
      pause();
      setStatus(`Pausad vid ${decimal(time)} s. Dra i tidsreglaget eller fortsätt.`);
      return;
    }
    if (time >= motionEnd - 0.005) time = 0;
    started = true;
    render();
    playing = true;
    lastFrame = 0;
    updatePlayButton('Pausa', true);
    setStatus('Kulan rör sig vågrätt samtidigt som apan faller.');
    frameRequest = requestAnimationFrame(tick);
  });

  stepButton.addEventListener('click', () => {
    pause();
    if (time >= motionEnd - 0.005) time = 0;
    started = true;
    time = Math.min(motionEnd, time + stepSize);
    render();
    announcePosition();
    updatePlayButton(time >= motionEnd - 0.005 ? 'Spela igen' : 'Fortsätt');
  });

  resetButton.addEventListener('click', () => {
    pause();
    time = 0;
    started = false;
    render();
    updatePlayButton('Starta');
    setStatus('Gör din förutsägelse. Starta sedan rörelsen eller stega fram.');
  });

  const slide = model.closest('.slide');
  const answer = model.closest('.answer');
  const observer = new MutationObserver(() => {
    if (slide.hidden || answer.hidden) pause();
  });
  observer.observe(slide, { attributes: true, attributeFilter: ['hidden'] });
  observer.observe(answer, { attributes: true, attributeFilter: ['hidden'] });

  configureSpeed();
  render();
})();
