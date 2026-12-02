'use strict';

for (const model of document.querySelectorAll('[data-choice]')) {
  const options = [...model.querySelectorAll('[data-option]')];
  const feedback = [...model.querySelectorAll('[data-feedback]')];
  const clear = model.querySelector('[data-clear]');
  const details = model.closest('details');

  function selectOption(value) {
    for (const option of options) {
      option.setAttribute('aria-pressed', String(option.dataset.option === value));
    }
    for (const item of feedback) item.hidden = item.dataset.feedback !== value;
    clear.disabled = value === '';
  }

  for (const option of options) {
    option.addEventListener('click', () => selectOption(option.dataset.option));
  }
  clear.addEventListener('click', () => {
    selectOption('');
    options[0].focus();
  });
  details.addEventListener('toggle', () => {
    if (!details.open) selectOption('');
  });
  selectOption('');
}

for (const model of document.querySelectorAll('[data-horses]')) {
  const slider = model.querySelector('input');
  const currentTime = model.querySelector('[data-time]');
  const meeting = model.querySelector('[data-meeting]');
  const rows = [...model.querySelectorAll('[data-period]')];
  const buttons = [...model.querySelectorAll('[data-shift]')];
  const clear = model.querySelector('[data-clear]');
  const details = model.closest('details');

  function updateTime() {
    const time = slider.valueAsNumber;
    let atStart = 0;
    for (const row of rows) {
      const elapsed = (time % Number(row.dataset.period)) / Number(row.dataset.period);
      const position = 2 * Math.min(elapsed, 1 - elapsed);
      row.querySelector('.horse-track').style.setProperty('--position', `${100 * position}%`);
      const label = row.querySelector('output');
      if (elapsed === 0) {
        atStart += 1;
        label.value = 'Vid 2031';
      } else {
        label.value = elapsed === .5 ? 'Vänder' : elapsed < .5 ? 'På väg dit' : 'På väg tillbaka';
      }
    }
    currentTime.value = `${time} s`;
    const currentText = time === 0 ? 'Alla står vid 2031 vid starten.' :
      atStart === rows.length ? 'Alla tre är tillbaka vid 2031 samtidigt.' :
        `${atStart} av 3 är tillbaka vid 2031 just nu.`;
    if (meeting.textContent !== currentText) meeting.textContent = currentText;
  }

  slider.addEventListener('input', updateTime);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      slider.valueAsNumber += Number(button.dataset.shift);
      updateTime();
    });
  }
  function resetTime() {
    slider.value = slider.defaultValue;
    updateTime();
  }
  clear.addEventListener('click', resetTime);
  details.addEventListener('toggle', () => {
    if (!details.open) resetTime();
  });
}

for (const model of document.querySelectorAll('[data-clock]')) {
  const hours = [...model.querySelectorAll('[data-hour]')];
  const status = model.querySelector('[role="status"]');
  const details = model.closest('details');
  let elapsed = 0;

  function showHour() {
    const hour = (elapsed + 1) % 12 || 12;
    for (const marker of hours) {
      if (Number(marker.dataset.hour) === hour) marker.setAttribute('aria-current', 'true');
      else marker.removeAttribute('aria-current');
    }
    const units = elapsed === 1 ? 'timme' : 'timmar';
    status.textContent = `${elapsed} ${units} framåt · klockan ${hour}`;
  }
  model.querySelector('[data-clock-next]').addEventListener('click', () => {
    elapsed += 1;
    showHour();
  });
  function resetClock() {
    elapsed = 0;
    showHour();
  }
  model.querySelector('[data-clear]').addEventListener('click', resetClock);
  details.addEventListener('toggle', () => {
    if (!details.open) resetClock();
  });
}
