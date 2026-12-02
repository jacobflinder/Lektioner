'use strict';

const lessonPicker = document.querySelector('#jump');

for (const button of document.querySelectorAll('[data-slide]')) {
  button.addEventListener('click', () => {
    lessonPicker.value = button.dataset.slide;
    lessonPicker.dispatchEvent(new Event('change'));
  });
}

for (const model of document.querySelectorAll('[data-stepper]')) {
  const advance = model.querySelector('[data-advance]');
  const reset = model.querySelector('[data-reset]');
  const progress = model.querySelector('[data-progress]');
  const details = model.querySelector('details');
  const labels = [...model.querySelectorAll('[data-reveal]')];
  const messages = [...model.querySelectorAll('[data-message]')];
  let step = 0;

  function setStep(value) {
    step = value;
    for (const label of labels) label.hidden = Number(label.dataset.reveal) > step;
    for (const message of messages) message.hidden = Number(message.dataset.message) !== step;
    progress.textContent = messages.length > 1 ? `${step} av ${messages.length} områden` : '';
    advance.disabled = step === messages.length;
    reset.disabled = step === 0;
  }

  advance.addEventListener('click', () => {
    setStep(step + 1);
    if (advance.disabled) reset.focus();
  });
  reset.addEventListener('click', () => {
    setStep(0);
    advance.focus();
  });
  details.addEventListener('toggle', () => {
    if (!details.open) setStep(0);
  });
  setStep(0);
}

for (const model of document.querySelectorAll('.subset-model')) {
  const choices = [...model.querySelectorAll('[data-subset]')];
  const results = [...model.querySelectorAll('[data-subset-result]')];
  const reset = model.querySelector('[data-reset-subsets]');
  const details = model.closest('details');

  function selectSize(size) {
    for (const button of choices) button.setAttribute('aria-pressed', String(button.dataset.subset === size));
    for (const result of results) result.hidden = result.dataset.subsetResult !== size;
    reset.disabled = size === '';
  }

  for (const button of choices) {
    button.addEventListener('click', () => selectSize(button.dataset.subset));
  }
  reset.addEventListener('click', () => {
    selectSize('');
    choices[0].focus();
  });
  details.addEventListener('toggle', () => {
    if (!details.open) selectSize('');
  });
  selectSize('');
}
