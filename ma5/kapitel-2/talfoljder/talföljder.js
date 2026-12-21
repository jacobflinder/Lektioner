'use strict';
for(const root of document.querySelectorAll('[data-hanoi]')){
 const n=root.querySelector('select'), pegs=[...root.querySelectorAll('[data-peg]')], status=root.querySelector('output');let stacks,selected,moves;
 function draw(msg){pegs.forEach((p,i)=>{p.replaceChildren();p.setAttribute('aria-label','Pinne '+('ABC'[i])+': '+(stacks[i].join(', ')||'tom'));p.setAttribute('aria-pressed',String(selected===i));for(const d of [...stacks[i]].reverse()){let el=document.createElement('span');el.className='seq-disk';el.style.width=(30+d*14)+'%';el.textContent=d;p.append(el)}});status.textContent=msg||('Drag: '+moves+(stacks[2].length===+n.value?' · Alla brickor på C!':''))}
 function reset(){stacks=[Array.from({length:+n.value},(_,i)=>+n.value-i),[],[]];selected=null;moves=0;draw()}
 pegs.forEach((p,i)=>p.addEventListener('click',()=>{if(selected===null){if(stacks[i].length)selected=i;draw();return}if(selected===i){selected=null;draw();return}const from=stacks[selected],to=stacks[i],d=from.at(-1);selected=null;if(to.length&&to.at(-1)<d){draw('En större bricka får inte läggas på en mindre. Drag: '+moves);return}to.push(from.pop());moves++;draw()}));n.addEventListener('change',reset);root.querySelector('[data-reset]').addEventListener('click',reset);reset()
}
for(const root of document.querySelectorAll('[data-steps]')){const steps=[...root.querySelectorAll('[data-step]')],out=root.querySelector('output');let i=0;const showAll=root.querySelector('[data-show-all]');function render(){steps.forEach((s,j)=>s.hidden=j>=i);out.textContent=i+' av '+steps.length;root.querySelector('[data-forward]').disabled=i===steps.length;if(showAll)showAll.disabled=i===steps.length}root.querySelector('[data-forward]').addEventListener('click',()=>{i=Math.min(i+1,steps.length);render()});showAll?.addEventListener('click',()=>{i=steps.length;render()});root.querySelector('[data-reset]').addEventListener('click',()=>{i=0;render()});root.closest('details')?.addEventListener('toggle',()=>{if(!root.closest('details').open){i=0;render()}});render()}
for (const root of document.querySelectorAll('[data-halves]')) {
  const maxTerms = 10;
  const format = new Intl.NumberFormat('sv-SE', { maximumFractionDigits: maxTerms - 1 });
  const output = root.querySelector('output');
  const bar = root.querySelector('.seq-bar');
  const add = root.querySelector('[data-forward]');
  const answer = root.closest('details');
  let terms = 1;

  function draw() {
    bar.replaceChildren();
    for (let i = 0; i < terms; i++) {
      const term = 2 ** -i;
      const segment = document.createElement('span');
      segment.style.width = `${50 * term}%`;
      segment.setAttribute('aria-label', format.format(term));
      bar.append(segment);
    }
    const sum = 2 - 2 ** (1 - terms);
    output.textContent = `Termer: ${terms} · Summa: ${format.format(sum)}`;
    add.disabled = terms >= maxTerms;
  }

  function reset() {
    terms = 1;
    draw();
  }

  add.addEventListener('click', () => {
    terms++;
    draw();
  });
  root.querySelector('[data-reset]').addEventListener('click', reset);
  answer?.addEventListener('toggle', () => {
    if (!answer.open) reset();
  });
  draw();
}

// Direktlänkar till begrepp och motiveringar i talföljdslektionerna.
function showTalföljdTarget(hash) {
  const target = document.getElementById(hash.slice(1));
  const slide = target?.closest('.slide');
  const picker = document.querySelector('#jump');
  if (!slide || !picker) return false;
  picker.value = slide.id;
  picker.dispatchEvent(new Event('change', { bubbles: true }));
  const answer = target.closest('details');
  if (answer) answer.open = true;
  return true;
}
window.addEventListener('hashchange', () => showTalföljdTarget(location.hash));
for (const link of document.querySelectorAll('.slide a[href^="#"]')) {
  link.addEventListener('click', event => {
    if (!showTalföljdTarget(link.hash)) return;
    event.preventDefault();
    history.replaceState(null, '', link.hash);
  });
}
if (location.hash) showTalföljdTarget(location.hash);
