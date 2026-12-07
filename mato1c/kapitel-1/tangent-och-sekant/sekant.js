const step = document.querySelector('#h-steg');
const qPoint = document.querySelector('#punkt-q');
const qLabel = document.querySelector('#marke-q');
const tangent = document.querySelector('#tangentlinje');
const sekant = document.querySelector('#sekantlinje');
const triangle = document.querySelector('#lutningstriangel');
const qValue = document.querySelector('#q-x');
const kValue = document.querySelector('#sekant-k');
const show = step.closest('.slide').querySelector('details');

function updateSekant() {
  const h = Number(step.value);
  const x = 2 + h;
  const y = x ** 2 / 2;
  const k = (y - 2) / h;
  const px = 46 + 66 * x;
  const py = 203 - 19 * y;
  const pyStart = 203 - 19 * (2 - 2 * k);
  const pyEnd = 203 - 19 * (2 + 2.1 * k);

  qPoint.setAttribute('cx', px);
  qPoint.setAttribute('cy', py);
  qLabel.setAttribute('x', px + 7 - Number(qLabel.dataset.labelDx || 0));
  qLabel.setAttribute('y', py - 9 - Number(qLabel.dataset.labelDy || 0));
  sekant.setAttribute('d', `M46 ${pyStart}L316.6 ${pyEnd}`);
  triangle.setAttribute('d', `M178 165H${px}V${py}`);
  qValue.textContent = x.toLocaleString('sv-SE');
  kValue.textContent = k.toLocaleString('sv-SE');
}

step.addEventListener('change', updateSekant);
show.addEventListener('toggle', () => {
  tangent.style.display = show.open ? '' : 'none';
});
updateSekant();
