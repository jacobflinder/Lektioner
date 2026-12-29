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
    for (const message of messages) message.hidden = Number(message.dataset.message) > step;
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

for (const model of document.querySelectorAll('.subset-model')) {
  const pupils = [...model.querySelectorAll('[data-pupil]')];
  const cells = [...model.querySelectorAll('.pascal-row span')];
  const result = model.querySelector('[data-group-result]');
  const reset = model.querySelector('[data-reset-subsets]');
  function renderGroup() {
    const group = pupils.filter(item => item.getAttribute('aria-pressed') === 'true');
    const names = group.map(item => item.textContent).join(', ');
    cells.forEach((cell, index) => {
      if (index === group.length) cell.setAttribute('aria-current', 'true');
      else cell.removeAttribute('aria-current');
    });
    const count = cells[group.length].querySelector('strong').textContent;
    result.textContent = (names || 'Ingen vald') + ' · ' +
      (count === '1' ? 'En enda grupp' : 'Tre grupper') + ' av den storleken.';
    if (names) reset.disabled = false;
  }
  function clearGroup() {
    pupils.forEach(button => button.setAttribute('aria-pressed', 'false'));
    renderGroup();
  }
  for (const button of pupils) button.addEventListener('click', () => {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
    renderGroup();
  });
  reset.addEventListener('click', clearGroup);
  model.closest('details').addEventListener('toggle', event => {
    if (!event.target.open) clearGroup();
  });
  clearGroup();
}

for (const status of document.querySelectorAll('[data-area-description]')) {
  const figure = status.closest('figure');
  const buttons = [...figure.querySelectorAll('button[data-area]')];
  const diagram = figure.querySelector('.venn');
  const descriptions = {
    both: 'Bara mitten. Båda villkoren ska vara uppfyllda.',
    either: 'Båda cirklarna, inklusive mitten. Ett av villkoren räcker.',
    first: 'Bara A. Utgå från A och ta bort allt som även ligger i B.',
    outside: 'Allt i ramen utanför B. Även det som ligger utanför båda cirklarna ingår.'
  };
  function chooseArea(area) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.area === area));
    if (area) diagram.dataset.area = area;
    else delete diagram.dataset.area;
    status.textContent = descriptions[area] || '';
  }
  for (const button of buttons) button.addEventListener('click', () => {
    chooseArea(diagram.dataset.area === button.dataset.area ? '' : button.dataset.area);
  });
  lessonPicker.addEventListener('change', () => chooseArea(''));
}

for (const model of document.querySelectorAll('[data-pie]')) {
  const answer = model.closest('details');
  const buttons = [...model.querySelectorAll('[data-track]')];
  const next = model.querySelector('[data-count-next]');
  const reset = model.querySelector('[data-count-reset]');
  const output = model.querySelector('[data-count-result]');
  const labels = ['Addera listorna', 'Dra av parsnitten', 'Lägg till trippelsnittet', 'Klart'];
  const steps = {
    middle: [
      'Vänner finns hos Lisa, Vera och Pelle. Nu är titeln räknad tre gånger.',
      'Alla tre paren innehåller Vänner. Tre minus tre ger noll.',
      'Vänner ligger i mitten. Lägg tillbaka en gång. Nu räknas titeln en gång.'
    ],
    dogs: [
      'Vera och Pelle har Dogs. Nu är titeln räknad två gånger.',
      'Bara Vera och Pelle delar Dogs. Två minus ett ger ett.',
      'Dogs ligger utanför mitten. Lägg inte till något. Titeln räknas redan en gång.'
    ]
  };
  const counts = { middle: [3, 0, 1], dogs: [2, 1, 1] };
  const totals = [12, 6, 7];
  const terms = [...answer.querySelectorAll('.math-steps > math')];
  let title = '';
  function selectTitle(key) {
    title = key;
    for (const button of buttons) {
      const active = button.dataset.track === key;
      button.setAttribute('aria-pressed', String(active));
      answer.querySelector('[data-' + button.dataset.track + ']').classList.toggle('current-title', active);
    }
    output.replaceChildren();
    terms.forEach(term => term.classList.remove('current-term'));
    next.textContent = labels[0];
    next.disabled = reset.disabled = !key;
  }
  for (const button of buttons) button.addEventListener('click', () => selectTitle(button.dataset.track));
  next.addEventListener('click', () => {
    const row = document.createElement('p');
    const index = output.childElementCount;
    terms.forEach((term, i) => term.classList.toggle('current-term', i === index));
    const label = document.createElement('strong');
    const name = buttons.find(button => button.dataset.track === title).textContent;
    label.textContent = name + ' · ' + counts[title][index] + ' av totalt ' + totals[index];
    row.append(label, document.createElement('br'), steps[title][index]);
    output.append(row);
    next.textContent = labels[output.childElementCount];
    next.disabled = output.childElementCount === 3;
    if (next.disabled) reset.focus({ preventScroll: true });
  });
  reset.addEventListener('click', () => {
    selectTitle('');
    buttons[0].focus();
  });
  answer.addEventListener('toggle', () => {
    if (!answer.open) selectTitle('');
  });
}
