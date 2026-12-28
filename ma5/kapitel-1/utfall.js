// Samma kontroller används på flera bilder. Varje försök har eget tillstånd.
function forsok(root) {
  const typ = root.dataset.val;
  const output = root.querySelector('output');
  const buttons = [...root.querySelectorAll('button[data-valj]')];
  const chosen = [];
  const labels = () => chosen.map(i => buttons[i].textContent);
  const visa = text => { output.textContent = text; };
  const max = {platser:4, bokstav:2, parentes:2, vag:4, fest:4, metod:2}[typ] || 1;

  function render() {
    buttons.forEach((b,i) => b.setAttribute('aria-pressed',String(chosen.includes(i))));
    root.querySelectorAll('details').forEach(d => d.open = false);
    const antal = chosen.length;
    const ord = labels().join(' · ');
    visa('');
    if (typ === 'platser' && antal) {
      visa(labels().map((namn,i) => 'Plats '+(i+1)+': '+namn+' ('+(4-i)+' val)').join(' → ') +
        (antal === 4 ? '. Förklara produkten på papper.' : '. Hur många kan du välja nu?'));
    }
    if (typ === 'bokstav') {
      root.querySelector('details').hidden=antal!==2;
      visa(Array.from({length:5},(_,i) => chosen.includes(i) ? 'A' : antal===2 ? 'B' : '–').join(' '));
    }
    if (typ === 'parentes') {
      root.querySelector('details').hidden=antal!==2;
      const faktorer = buttons.map((_,i) => chosen.includes(i) ? 'y' : '(2x)');
      visa(faktorer.join(' · ')+'  →  k = '+antal+'. '+(antal===2 ? 'Hur många sådana val finns?' : 'Välj två y för tredje termen.'));
    }
    if (typ === 'par' && antal) {
      visa(chosen[0]===0 ? 'Ordförande först, sekreterare sedan. AB och BA ger olika roller. AB, BA, AC, CA, BC, CB.' :
        'Samma deltagare efter byte. AB ↔ BA, AC ↔ CA, BC ↔ CB. Varje par räknas en gång.');
    }
    if (typ === 'fest') {
      const tillatet = antal===3 && !chosen.includes(3);
      root.querySelector('details').hidden=!tillatet;
    }
    if (typ === 'fest' && antal) {
      if (chosen.includes(3)) visa('Läs villkoret igen. Får båda komma samtidigt?');
      else if (!chosen.includes(0)) visa('Kan festen hållas utan båda två?');
      else if (antal<3) visa('Pröva också att byta namn på den enda som kommer av de två.');
      else visa('Ingen av dem: sju platser av tio, C(10,7) = 120. Bara Nils respektive bara Sally: sex platser var, C(10,6) = 210 per fall. 120 + 210 + 210 = 540.');
    }
    if (typ === 'metod') {
      const rows = root.closest('.slide').querySelectorAll('tbody tr');
      rows.forEach(row=>[...row.cells].forEach(cell=>cell.classList.remove('valt')));
      if (antal===2) {
        const a = chosen.find(i=>i<2), b = chosen.find(i=>i>=2);
        if (a===undefined || b===undefined) return visa('Välj ett svar per fråga. Avmarkera för att byta.');
        rows[b-2].cells[a+1].classList.add('valt');
        visa(['AB och BA är olika koder. AA går också bra.','AB och BA ger samma glass. AA går bra.',
          'AB och BA ger olika uppdrag. AA går inte.','AB och BA är samma grupp. AA går inte.'][(b-2)*2+a]);
      }
    }
    if (typ === 'vag') {
      const facit = root.querySelector('details');
      facit.hidden = !antal;
      const svg = document.querySelector('#trad svg');
      svg.querySelectorAll('.vag').forEach(path=>path.remove());
      for (const i of chosen) {
        const path = document.createElementNS(svg.namespaceURI,'path');
        path.setAttribute('class','vag');
        path.setAttribute('d','M45 105L170 '+(i<2?52:158)+' M183 '+(i<2?52:158)+'L355 '+[25,78,132,185][i]);
        svg.append(path);
      }
      if (antal) visa(ord+'. '+(chosen.includes(0) ? 'KK har två kronor. Jämför exakt en med minst en.' :
        chosen.includes(3) ? 'Hur många kronor har VV?' :
        antal===1 ? (chosen[0]===1?'Kan kronan komma sist?':'Kan kronan komma först?') :
        'Två olika följder, samma händelse. KV: ½ · ½ = ¼. VK: ½ · ½ = ¼. Summan är ½.'));
    }

  }

  buttons.forEach((button,i) => button.addEventListener('click',()=>{
    if (chosen.includes(i)) chosen.splice(chosen.indexOf(i),1);
    else {
      if (typ==='metod') {
        const same = chosen.findIndex(j=>Math.floor(i/2)===Math.floor(j/2));
        if (same>=0) chosen.splice(same,1);
      }
      if (max===1) chosen.length=0;
      if (chosen.length===max) return visa('Avmarkera ett val innan du byter.');
      chosen.push(i);
    }
    render();
  }));
  root.querySelector('[data-om]').onclick = () => { chosen.length=0; render(); };
  render();
}
document.querySelectorAll('[data-val]').forEach(forsok);

function kopplaUrval(selector, statusId, antal, beskriv) {
  const items = [...document.querySelectorAll(selector)];
  if (!items.length) return;
  const status = document.getElementById(statusId);
  const visa = () => {
    const valda = items.filter(b=>b.getAttribute('aria-pressed')==='true');
    const jamfor = document.querySelector('#taco-status + details');
    if (jamfor) jamfor.hidden = valda.length!==antal;
    if (jamfor) jamfor.open = false;
    if (valda.length===antal) status.textContent = beskriv(valda,items);
    const faktorer = document.getElementById('sock-faktorer');
    if (faktorer) {
      const antalS = valda.filter(b=>b.dataset.sock==='S').length;
      faktorer.replaceChildren();
      if (valda.length===4 && antalS===2) {
        const steg = document.createElement('details');
        steg.className='answer';
        steg.innerHTML='<summary>Varför gånger i täljaren?</summary><div class="answer-body"><p>Behåll ditt sköna par. Hur många obekväma par kan du lägga bredvid det?</p><details class="answer"><summary>Prova ett mindre exempel</summary><div class="answer-body"><p>Med två val av det första paret och tre av det andra kan varje första par följas av alla tre. Rita två rader med tre i varje.</p><details class="answer"><summary>Visa hela motiveringen</summary><div class="answer-body"><p>För två av sex sköna finns 15 par. Varje par får 28 fortsättningar med två av åtta obekväma. Därför blir det 15 · 28 = 420 gynnsamma urval. Fyra av fjorton ger 1001 möjliga urval. Kvoten är 420/1001 ≈ 42 %.</p></div></details></div></details></div>';
        faktorer.append(steg);
      }
    }
  };
  items.forEach(item=>item.addEventListener('click',visa));
  document.getElementById('sock-reset')?.addEventListener('click',visa);
  visa();
}
kopplaUrval('[data-taco]','taco-status',3, valda=>'Tre valda: '+valda.map(b=>b.textContent).join(', ')+'. Ändras antalet sätt om du pekar ut resten?');
kopplaUrval('[data-sock]','sock-status',4, valda=>{
  const s = valda.filter(b=>b.dataset.sock==='S').length;
  return '4 av 4 valda. '+s+' sköna av 6 och '+(4-s)+' obekväma av 8. '+(s===2?'Exakt två sköna.':'Prova ett byte för att få exakt två sköna.');
});
const sida = document.getElementById('andra-sidan');
if (sida) {
  const alla = [...document.querySelectorAll('[data-taco]')];
  function bytSida() {
    const rest = sida.checked;
    alla.forEach(b=>b.classList.toggle('valt',rest && b.getAttribute('aria-pressed')!=='true'));
    document.getElementById('komplement').textContent = rest ?
      'Övriga fyra: '+alla.filter(b=>b.getAttribute('aria-pressed')!=='true').map(b=>b.textContent).join(', ')+'. Varje trippel bestämmer exakt en fyrgrupp och omvänt. C(7,3) = C(7,4).' :
      'Jämför dina tre med dem som är kvar.';
  }
  sida.onchange=bytSida;
  alla.forEach(b=>b.addEventListener('click',()=>{sida.checked=false;bytSida();}));
}

const triangel = document.getElementById('triangle');
if (triangel) {
  function markera() {
    const rows = [...triangel.querySelectorAll('.r')];
    const rad = rows.length-1;
    const k = Math.min(2,Math.floor((rad+1)/2));
    const text = document.getElementById('sum-fraga');
    rows.forEach(row=>row.querySelectorAll('.co').forEach(cell=>cell.classList.remove('mal','foralder')));
    if (rad===5) {
      rows[5].querySelectorAll('.co')[2].classList.add('mal');
      text.textContent='Rad fem är klar. Jämför tredje talet med din förutsägelse.';
    } else {
      const celler = rows[rad].querySelectorAll('.co');
      [k-1,k].forEach(i=>celler[i]?.classList.add('foralder'));
      text.textContent=rad===0?'Översta ettan ger båda kanttalen. Vad blir nästa rad?':
        'Förutsäg talet på rad '+(rad+1)+', plats k = '+k+'. Lägg ihop de två inramade talen.';
    }
  }
  new MutationObserver(markera).observe(triangel,{childList:true});
  markera();
}

const dag = document.getElementById('dag');
if (dag) {
  function startaDag() {
    const index = document.getElementById('jump').selectedIndex;
    if (index===9 && dag.textContent) return;
    const fredag = index>=3;
    document.querySelectorAll('[data-dag]').forEach(p=>{const hidden=p.dataset.dag!==(fredag?'fre':'tor');if(p.hidden!==hidden)p.hidden=hidden;});
    dag.textContent=fredag?'Fredag 29 januari · Räkna gynnsamma urval och välj metod. 1166–1174 och Tema Poker.':
      'Torsdag 28 januari · Skilj väg från händelse och beräkna sannolikheter. 1156–1165.';
  }
  new MutationObserver(startaDag).observe(document.querySelector('main'),{attributes:true,attributeFilter:['hidden'],subtree:true});
  window.addEventListener('hashchange',startaDag);
  startaDag();
}

const etikett = document.getElementById('etikett');
if (etikett) {
  const parent = document.getElementById('markta-ord');
  const original = [...parent.childNodes].filter(node=>node.nodeType===3);
  const markerat = original.map(node=>node.textContent);
  etikett.onclick=()=>{
    const dolj = etikett.textContent==='Dölj märkningen';
    original.forEach((node,i)=>node.textContent=dolj ? markerat[i].replace(/[₁₂]/g,'') : markerat[i]);
    etikett.textContent=dolj?'Visa märkningen':'Dölj märkningen';
  };
}

const smaker = [...document.querySelectorAll('[data-smak]')];
if (smaker.length) {
  const antal = smaker.map(()=>0);
  const rad = document.getElementById('glasrad');
  function rita() {
    rad.textContent = antal.map(n=>'●'.repeat(n)).join(' | ');
    document.getElementById('smaklista').textContent = antal.join(', ')+'. '+(4-antal.reduce((a,b)=>a+b))+' kulor kvar.';
  }
  smaker.forEach((b,i)=>b.onclick=()=>{
    if (antal.reduce((a,b)=>a+b)<4) antal[i]++;
    else if (antal[i]) antal[i]--;
    rita();
  });
  document.getElementById('glass-om').onclick=()=>{antal.fill(0);rita();};
  rita();
}

const tacoOm = document.getElementById('taco-om');
if (tacoOm) {
  const status = document.getElementById('taco-status');
  status.before(tacoOm);
  tacoOm.onclick = () => {
    document.querySelectorAll('[data-taco][aria-pressed=true]').forEach(button=>button.click());
    status.textContent='0 av 3 valda.';
    document.querySelector('#taco details').open=false;
  };
}

const radval = document.getElementById('faktor-rad');
if (radval) {
  const faktorer = [...radval.querySelectorAll('[data-faktor]')];
  const visa = () => {
    const aktiva = faktorer.filter(b=>b.getAttribute('aria-pressed')==='true');
    const produkt = aktiva.map(b=>b.textContent).join(' · ');
    const fraga = aktiva.length>3 ? 'Hur många val gör du? Räkna platserna.' :
      produkt==='9 · 8 · 7' ? 'Tre val. Vad återstår av 9! när de tre första faktorerna har brutits ut?' :
      'Hur många finns att välja på när du börjar? Ta en faktor per plats.';
    radval.querySelector('output').textContent = aktiva.length ? produkt+' — '+fraga : '';
  };
  faktorer.forEach(b=>b.onclick=()=>{
    b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));
    visa();
  });
  document.getElementById('tom-faktor').onclick=()=>{
    faktorer.forEach(b=>b.setAttribute('aria-pressed','false'));
    visa();
  };
}

document.querySelectorAll('[data-stolar]').forEach(button=>button.onclick=()=>{
  const elever = Number(button.dataset.stolar);
  const tomma = 32-elever;
  document.getElementById('stolsrad').textContent =
    'Elev 1: 32 val. Elev 2: 31 val. Elev '+elever+': '+(tomma+1)+' val. '+
    '32 · 31 · … · '+(tomma+1)+' = 32! / '+tomma+'! eftersom '+tomma+' stolar är tomma.';
});

const tecken = document.querySelector('#tolv [data-val]');
if (tecken) {
  const knappar = [...tecken.querySelectorAll('[data-valj]')];
  const steg = [...document.querySelectorAll('#tolv details')].slice(0,3);
  knappar.forEach((knapp,i)=>knapp.addEventListener('click',()=>{
    const k = knapp.getAttribute('aria-pressed')==='true' ? i : -1;
    tecken.querySelector('output').textContent=k<0?'':'k = '+k+'. Förutsäg tecknet för termen och kontrollera exponenterna '+(12-k)+' för a och '+k+' för b. Pröva att multiplicera hela (−2b) '+k+' gånger.';
    steg.forEach((d,j)=>d.hidden=k!==j);
  }));
  steg.forEach(d=>d.hidden=true);
  tecken.querySelector('[data-om]').addEventListener('click',()=>steg.forEach(d=>d.hidden=true));
}

const termval = document.querySelector('#tvasatt [data-val]');
if (termval) {
  const flytta = document.querySelector('#tvasatt a[href="#pascal"]');
  flytta.onclick=()=>{
    document.getElementById('pascal-reset').click();
    for(let i=0;i<4;i++)document.getElementById('pascal-next').click();
  };
}

const triangelSvar = document.getElementById('sum-fraga');
if (triangelSvar) {
  const reglage = document.createElement('div');
  reglage.className='forsok';
  reglage.innerHTML='<label>Min förutsägelse för den utpekade platsen <input type="number" min="0" inputmode="numeric" style="width:5em"></label><button type="button">Pröva summan</button><output role="status"></output>';
  triangelSvar.after(reglage);
  const input = reglage.querySelector('input');
  const feedback = reglage.querySelector('output');
  reglage.querySelector('button').onclick=()=>{
    const rader = [...document.querySelectorAll('#triangle .r')];
    const rad = rader.length-1;
    const k = Math.min(2,Math.floor((rad+1)/2));
    const tal = [1,2,3,6,10,10][rad];
    if (!input.value) feedback.textContent='Skriv en förutsägelse först.';
    else if (input.valueAsNumber!==tal) feedback.textContent=rad===0?'Hur många tomma val finns det?':'Kontrollera vilka två tal som ligger ovanför rutan.';
    else feedback.textContent=rad===0?'Ja, kanttalet är ett.':rad===5?'Ja, det är samma tal som för valet av två y.':'Ja. Bygg nästa rad och kontrollera plats '+k+'.';
  };
  for (const id of ['pascal-next','pascal-reset']) document.getElementById(id).addEventListener('click',()=>{
    input.value='';feedback.textContent='';
  });
}

const valrad = document.querySelector('#tvasatt [data-val]');
if (valrad) {
  const panel = document.createElement('div');
  panel.className='fack';
  valrad.querySelector('output').before(panel);
  const uppdatera = () => {
    const val = [...valrad.querySelectorAll('[data-valj]')];
    panel.replaceChildren();
    val.forEach((knapp,i)=>{
      const ruta=document.createElement('span');
      const valt=knapp.getAttribute('aria-pressed')==='true';
      ruta.classList.toggle('valt',valt);
      ruta.textContent=(i+1)+' → '+(valt?'y':'2x');
      panel.append(ruta);
    });
    const k = val.filter(b=>b.getAttribute('aria-pressed')==='true').length;
    if (k===2) {
      const uppgift = document.createElement('p');
      uppgift.textContent = 'Tre 2x och två y. En produkt är 8x³y². Hur många sådana val finns?';
      panel.append(uppgift);
    }
    valrad.closest('section').querySelectorAll('details').forEach(d=>{if (!valrad.contains(d)) d.hidden=k!==2;});
  };
  valrad.addEventListener('click',uppdatera);
  uppdatera();
}
