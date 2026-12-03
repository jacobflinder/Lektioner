'use strict';

for (const model of document.querySelectorAll('[data-induction]')) {
  const cases = [...model.querySelectorAll('[data-case]')];
  const next = model.querySelector('[data-prove-next]');
  const reset = model.querySelector('[data-reset-proof]');
  const output = model.querySelector('output');
  const answer = model.closest('details');
  let proved = 0;

  function showCases(count) {
    proved = count;
    for (const [index, item] of cases.entries()) {
      const shown = index < proved;
      const label = shown ? 'visat' : 'återstår';
      item.toggleAttribute('data-proved', shown);
      item.textContent = `P(${index}) ${shown ? '✓' : '○'}`;
      item.setAttribute('aria-label', `P(${index}) ${label}`);
    }

    const messages = [
      'Börja med att visa basfallet.',
      'Basfallet P(0) är visat.',
      'P(0) är visat och induktionssteget ger P(1).',
      'P(1) är visat och induktionssteget ger P(2).',
      'P(2) är visat och induktionssteget ger P(3). Regeln gäller vidare.'
    ];
    output.textContent = messages[proved];
    next.textContent = proved === 0 ? 'Visa basfallet' : 'Använd induktionssteget';
    next.disabled = proved === cases.length;
    reset.disabled = proved === 0;
  }

  next.addEventListener('click', () => {
    showCases(proved + 1);
    if (next.disabled) reset.focus();
  });
  reset.addEventListener('click', () => {
    showCases(0);
    next.focus();
  });
  answer.addEventListener('toggle', () => {
    if (!answer.open) showCases(0);
  });
  showCases(0);
}
