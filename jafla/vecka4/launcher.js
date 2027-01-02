/* Only existing lesson controls and visible, authored figures. */
(function(root){
'use strict';
const blocked='[hidden],[aria-hidden="true"],details:not([open]),.step:not(.open),.solution,.answer,.feedback,.teacher-notes,.teacher-only,[data-jafla-protected]';
function visible(el){if(!el||!el.getBoundingClientRect().width||!el.getBoundingClientRect().height||el.closest(blocked))return false;
 for(let p=el;p;p=p.parentElement){const s=p.ownerDocument.defaultView.getComputedStyle(p);if(s.display==='none'||s.visibility==='hidden'||Number(s.opacity)===0)return false}return true}
function navigate(i){
 const slides=[...document.querySelectorAll('.slide')],active=()=>{
  const marked=slides.findIndex(s=>s.classList.contains('active')&&!s.hidden&&getComputedStyle(s).display!=='none');
  return marked>=0?marked:slides.findIndex(s=>!s.hidden&&s.getAttribute('aria-hidden')!=='true'&&getComputedStyle(s).display!=='none');
 };
 if(!Number.isInteger(i)||i<0||i>=slides.length)return false;
 if(active()===i)return true;
 const jump=document.getElementById('jump');
 if(jump?.tagName==='SELECT'&&jump.options.length===slides.length){jump.selectedIndex=i;jump.dispatchEvent(new Event('change',{bubbles:true}));return active()===i}
 for(let k=0;k<slides.length&&active()>=0&&active()!==i;k++){const n=active(),b=document.getElementById(n<i?'next':'prev')||document.getElementById(n<i?'next':'previous');if(!b||b.disabled)return false;b.click();if(active()===n)return false}
 return active()===i;
}
function boxFigure(a,b){
 if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a+b>3)return null;
 const circle=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="#137487" stroke="#154654" stroke-width="2"/>';
 let body='<text x="24" y="30" font-size="18" fill="#18384a">Tre föremål fördelas i två lådor</text>';
 const left=3-a-b;
 for(let i=0;i<left;i++)body+=circle(145+i*46,64);
 body+='<rect x="20" y="112" width="166" height="114" rx="10" fill="#e6f4f6" stroke="#175d8a" stroke-width="2"/><rect x="204" y="112" width="166" height="114" rx="10" fill="#e6f4f6" stroke="#175d8a" stroke-width="2"/><text x="103" y="145" text-anchor="middle" font-size="18" fill="#18384a">Låda A</text><text x="287" y="145" text-anchor="middle" font-size="18" fill="#18384a">Låda B</text>';
 for(let i=0;i<a;i++)body+=circle(59+i*44,190);
 for(let i=0;i<b;i++)body+=circle(243+i*44,190);
 body+='<text x="195" y="258" text-anchor="middle" font-size="17" fill="#18384a">'+left+' föremål kvar att placera</text>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 280" role="img" aria-label="Aktuell fördelning av tre föremål i två lådor">'+body+'</svg>';
}
function capture(slide,allowSlideSnapshot=false){
 if(!slide)return [];
 const results=[],scopes=[slide];
 const boxes=slide.querySelector('#box-model');
 if(visible(boxes)){
  const a=boxes.querySelectorAll('#tokens-a .ma5-token').length,b=boxes.querySelectorAll('#tokens-b .ma5-token').length,svg=boxFigure(a,b);
  if(svg)results.push({svg,alt:'Aktuell fördelning i lektionens lådmodell'});
 }
 for(const f of slide.querySelectorAll('iframe'))if(visible(f))try{if(f.contentDocument?.body)scopes.push(f.contentDocument.body)}catch{}
 const styleProps=['fill','stroke','stroke-width','stroke-dasharray','stroke-linecap','stroke-linejoin','font-family','font-size','font-weight','opacity','text-anchor','dominant-baseline','visibility','display','color','background-color','border-collapse','border-spacing','border','border-radius','padding','margin','text-align','vertical-align','white-space','line-height','box-sizing','width','height','max-width','max-height','min-width','min-height','position','top','right','bottom','left','flex','flex-direction','flex-wrap','align-items','justify-content','gap','grid-template-columns','grid-template-rows','overflow','letter-spacing'];
 for(const scope of scopes){
  for(const src of scope.querySelectorAll('svg,img,canvas,table')){
   if(results.length>=4)return results;
   if(!visible(src)||src.getBoundingClientRect().width<90||src.getBoundingClientRect().height<45||src.closest('button,nav,header,[data-focus-exclude]'))continue;
   if(['svg','table'].includes(src.tagName.toLowerCase())){
    let copy=src.cloneNode(true);const a=[src,...src.querySelectorAll('*')],b=[copy,...copy.querySelectorAll('*')];
    b.forEach((node,i)=>{const s=a[i].ownerDocument.defaultView.getComputedStyle(a[i]);
      // MathML lays out fractions and scripts itself. Reapplying every computed
      // descendant font size would shrink scripts a second time in the copy.
      const props=node.namespaceURI==='http://www.w3.org/1998/Math/MathML'?(node.localName==='math'?['font-size','color']:[]):styleProps;
      for(const prop of props){const v=s.getPropertyValue(prop);if(!/url\((?!["']?#)/i.test(v))node.style?.setProperty(prop,v)}
      // The source focus state must not be baked into the new figure. Its
      // independent Jafla focus block controls dimming after rendering.
      if(a[i].closest('html[data-pf-enabled="true"] [data-pf-block][data-pf-active="false"]')){
       if(a[i].hasAttribute('data-pf-graphic'))node.style.opacity=s.getPropertyValue('--pf-base-opacity')||'1';
       if(a[i].hasAttribute('data-pf-math-ink'))node.style.color=s.getPropertyValue('--pf-color')||s.color;
      }
      if(a[i].closest(blocked)&&!a[i].closest('defs'))node.remove();
      for(const attr of [...node.attributes])if(/^on/i.test(attr.name)||/(?:href|src)$/i.test(attr.name)&&!attr.value.startsWith('#'))node.removeAttribute(attr.name);
    });
    // Keep inert XHTML/MathML labels in foreignObject; dropping them loses given values.
    copy.querySelectorAll('script,style,iframe,object,embed,a,animate,animateTransform,set').forEach(x=>x.remove());
    if(src.tagName.toLowerCase()==='table'){
     const targetWidth=Math.max(520,Math.min(680,src.getBoundingClientRect().width));
     copy.style.width=targetWidth+'px';copy.setAttribute('xmlns','http://www.w3.org/1999/xhtml');
     // Reflow the existing cells at a readable width. Measuring the inert clone
     // avoids cropping wrapped headings or shrinking the entire desktop table.
     for(const cell of [copy,...copy.querySelectorAll('th,td,math')])cell.style.fontSize=Math.max(18,parseFloat(cell.style.fontSize)||18)+'px';
     const host=src.ownerDocument.createElement('div');
     host.style.cssText='position:fixed;left:-100000px;top:0;width:'+targetWidth+'px;visibility:hidden;pointer-events:none';
     host.append(copy);src.ownerDocument.body.append(host);
     const height=Math.ceil(copy.getBoundingClientRect().height+8);copy.remove();host.remove();
     const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),fo=document.createElementNS('http://www.w3.org/2000/svg','foreignObject');
     svg.setAttribute('viewBox','0 0 '+targetWidth+' '+height);
     fo.setAttribute('width',String(targetWidth));fo.setAttribute('height',String(height));
     fo.append(copy);svg.append(fo);copy=svg;
    }
    copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
    if(!copy.hasAttribute('viewBox')){const rect=src.getBoundingClientRect();copy.setAttribute('viewBox','0 0 '+rect.width+' '+rect.height)}
    copy.removeAttribute('width');copy.removeAttribute('height');
    let bg='transparent';for(let p=src;p&&bg==='transparent';p=p.parentElement){const c=p.ownerDocument.defaultView.getComputedStyle(p).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'&&c!=='transparent')bg=c}
    if(bg!=='transparent'){
     const v=copy.getAttribute('viewBox').split(/[ ,]+/).map(Number),rect=document.createElementNS('http://www.w3.org/2000/svg','rect');
     for(const [k,value] of Object.entries({x:v[0],y:v[1],width:v[2],height:v[3],fill:bg}))rect.setAttribute(k,value);
     copy.insertBefore(rect,copy.firstChild);
    }
    const svg=new XMLSerializer().serializeToString(copy);if(svg.length<=180000)results.push({svg,alt:src.getAttribute('aria-label')||src.querySelector('title,caption')?.textContent||(src.tagName.toLowerCase()==='table'?'Tabell från lektionsbilden':'Figur från lektionsbilden')});
   }else try{
    if(src.tagName==='IMG'&&(!src.complete||!src.naturalWidth||/jafla|avatar|logo/i.test(src.currentSrc)))continue;
    const w=src.naturalWidth||src.width,h=src.naturalHeight||src.height;if(!w||!h)continue;
    const c=document.createElement('canvas'),scale=Math.min(1,850/w,850/h);c.width=Math.round(w*scale);c.height=Math.round(h*scale);c.getContext('2d').drawImage(src,0,0,c.width,c.height);const data=c.toDataURL('image/png');if(data.length<=400000)results.push({data,alt:src.alt||'Figur från lektionsbilden'});
   }catch{}
  }
 }
 if(!results.length&&allowSlideSnapshot&&visible(slide))try{
  const copy=slide.cloneNode(true),originals=[slide,...slide.querySelectorAll('*')],clones=[copy,...copy.querySelectorAll('*')];
  clones.forEach((node,i)=>{
   const source=originals[i];if(!source)return;
   const computed=source.ownerDocument.defaultView.getComputedStyle(source);
   const props=node.namespaceURI==='http://www.w3.org/1998/Math/MathML'?(node.localName==='math'?['font-size','color']:[]):styleProps;
   for(const prop of props){const value=computed.getPropertyValue(prop);if(!value.includes('url('))node.style?.setProperty(prop,value)}
   for(const attr of [...node.attributes])if(/^on/i.test(attr.name)||/(?:href|src)$/i.test(attr.name)&&!attr.value.startsWith('#')&&!attr.value.startsWith('data:'))node.removeAttribute(attr.name);
  });
  copy.querySelectorAll(blocked+',button,input,textarea,select,script,style,nav,header,footer,iframe,object,embed,canvas,video,audio,form,.reveal,.teacher,.teacher-support,[data-focus-exclude]').forEach(node=>node.remove());
  copy.querySelectorAll('a').forEach(node=>node.removeAttribute('href'));
  const rect=slide.getBoundingClientRect(),width=Math.ceil(rect.width),height=Math.ceil(rect.height);
  if(width>=90&&height>=45){
   copy.style.width=width+'px';copy.style.height=height+'px';copy.style.maxWidth='none';copy.style.maxHeight='none';copy.style.margin='0';copy.style.overflow='hidden';
   copy.setAttribute('xmlns','http://www.w3.org/1999/xhtml');
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),foreign=document.createElementNS('http://www.w3.org/2000/svg','foreignObject');
   svg.setAttribute('viewBox','0 0 '+width+' '+height);foreign.setAttribute('width',String(width));foreign.setAttribute('height',String(height));foreign.append(copy);svg.append(foreign);
   const serialized=new XMLSerializer().serializeToString(svg);if(serialized.length<=180000)results.push({svg:serialized,alt:'Lektionsbild med förklaring och matematik'});
  }
 }catch{}
 return results;
}
// A lesson may typeset its SVG labels on the next animation frame. Keep the
// snapshot tied to the live source, including later model and MathML changes.
function watch(slide,refresh){
 let stopped=false,pending=false;
 const observers=[],loads=[],docs=new WeakSet();
 const schedule=()=>{if(stopped||pending)return;pending=true;requestAnimationFrame(()=>{pending=false;if(!stopped)refresh()})};
 function observe(node){
  const observer=new MutationObserver(schedule);
  observer.observe(node,{subtree:true,childList:true,characterData:true,attributes:true});
  observers.push(observer);
 }
 function frame(child){try{const doc=child.contentDocument;if(doc?.body&&!docs.has(doc)){docs.add(doc);observe(doc.body)}}catch{}}
 if(slide){observe(slide);for(const child of slide.querySelectorAll('iframe')){frame(child);const load=()=>{frame(child);schedule()};child.addEventListener('load',load);loads.push([child,load])}}
 return ()=>{stopped=true;observers.forEach(o=>o.disconnect());loads.forEach(([child,load])=>child.removeEventListener('load',load))};
}
const lastFigures=new WeakMap();
function render(holder,figures){
 const fingerprint=JSON.stringify(figures);if(lastFigures.get(holder)===fingerprint)return;
 lastFigures.set(holder,fingerprint);
 const previous=[...holder.querySelectorAll('.jafla-figure-window')].map(box=>box.classList.contains('zoomed'));
 const focus=[...holder.querySelectorAll('button')].indexOf(holder.ownerDocument.activeElement);
 holder.replaceChildren();holder.classList.add('jafla-source-figures');holder.hidden=true;
 for(const f of (Array.isArray(figures)?figures:[]).slice(0,4)){
  if(!f||!(typeof f.svg==='string'&&f.svg.length<=180000||typeof f.data==='string'&&f.data.length<=400000&&f.data.startsWith('data:image/png;base64,')))continue;
  const item=document.createElement('figure'),box=document.createElement('div'),img=document.createElement('img'),caption=document.createElement('figcaption'),zoom=document.createElement('button');
  const index=holder.children.length;box.className='jafla-figure-window';if(previous[index])box.classList.add('zoomed');img.alt=String(f.alt||'Figur från lektionsbilden').slice(0,300);img.src=f.svg?'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(f.svg):f.data;box.append(img);
  // Tables need readable formulas rather than shrinking a full desktop
  // table into a phone-width thumbnail. Keep their source scale and scroll.
  const table=f.svg?.includes('<table'),tableWidth=table?Math.max(520,Number(f.svg.match(/viewBox="[^\"]*?([0-9.]+) ([0-9.]+)"/)?.[1])||520):0;
  if(table){img.style.width=(previous[index]?Math.max(850,tableWidth*1.5):tableWidth)+'px';img.style.maxWidth=previous[index]?'none':'100%';img.style.minWidth='520px'}
  caption.textContent=table?'Tabell från lektionsbilden. Kan rullas i sidled vid behov.':'Figur från lektionsbilden';zoom.type='button';zoom.textContent=previous[index]?'Återställ figur':'Förstora figur';zoom.onclick=()=>{const enlarged=box.classList.toggle('zoomed');zoom.textContent=enlarged?'Återställ figur':'Förstora figur';if(table){img.style.width=(enlarged?Math.max(850,tableWidth*1.5):tableWidth)+'px';img.style.maxWidth=enlarged?'none':'100%'}};item.append(box,caption,zoom);holder.append(item);holder.hidden=false;if(index===focus)zoom.focus({preventScroll:true});
 }
}
root.JaflaLessonBridge={navigate,capture,render,boxFigure,watch};
})(globalThis);





(() => {
'use strict';
const blocked='[hidden],[aria-hidden="true"],details:not([open]),.step:not(.open),.solution,.answer,.feedback,.teacher-notes,.teacher-only,[data-jafla-protected]';
function visible(el){if(!el||!el.getBoundingClientRect().width||!el.getBoundingClientRect().height||el.closest(blocked))return false;for(let p=el;p;p=p.parentElement){const s=p.ownerDocument.defaultView.getComputedStyle(p);if(s.display==='none'||s.visibility==='hidden'||Number(s.opacity)===0)return false}return true}
const ids={'fusion-och-fission':'fusion','medicinska-metoder':'medical','avslutning-elektromagnetism':'ac','elektromagnetiska-vagor':'em','sinussatsen':'sine','sinussatsens-tva-fall':'ambiguous','cosinussatsen':'cosine','permutationer':'permutation','kombinationer':'combination','kombinatorik-och-sannolikhetslara':'probability'};
const liveIds={'tillampningar-och-problemlosning':'live-ma3c-tillampningar','binomialsatsen':'live-ma5-binomialsatsen','mangder-grundbegrepp':'live-ma5-mangder','mangdoperatorer':'live-ma5-mangdoperatorer','venndiagram':'live-ma5-venndiagram','delbarhet-och-primtal':'live-ma5-delbarhet','gemensamma-och-icke-gemensamma-faktorer':'live-ma5-faktorer','kongruens-och-modulorakning':'live-ma5-kongruens','talsystem-med-olika-baser':'live-ma5-talsystem','interferens-spalt-gitter':'live-fy2-interferens','diffraktion':'live-fy2-diffraktion','cd-laboration':'live-fy2-cd','brytningslagen':'live-fy2-brytning','raknestuga-v7-v8':'live-fy2-raknestuga','andra-chansen-em-vagor':'live-fy2-andra-chansen','trigonometri-och-trianglar':'live-ma4-trianglar','enhetscirkeln':'live-ma4-enhetscirkeln','trigonometriska-ekvationer':'live-ma4-trigekvationer','enhetscirkeln-symmetrier':'live-ma4-symmetrier','trigonometriska-ettan':'live-ma4-ettan','additions-och-subtraktionsformler':'live-ma4-additionsformler','formler-for-dubbla-vinkeln':'live-ma4-dubbla-vinkeln','ekvationer-och-formler':'live-ma4-formler','inledning':'live-ma5-talfoljd-intro','rekursionsformler':'live-ma5-rekursion','aritmetiska':'live-ma5-aritmetisk','geometriska':'live-ma5-geometrisk','tillampningar':'live-ma5-tillampningar','direkta':'live-ma5-direkta-bevis','indirekta':'live-ma5-indirekta-bevis','induktion':'live-ma5-induktion','temperaturstralning':'live-fy2-temperaturstralning','fotoelektrisk-effekt':'live-fy2-fotoelektrisk','compton-parbildning-annihilation':'live-fy2-compton','introduktion':'live-augusti-ma3c-introduktion','polynom-och-rakneregler':'live-augusti-ma3c-polynom','ekvationer':'live-augusti-ma3c-ekvationer','ekvationer-och-faktorisering':'live-augusti-ma3c-faktorisering','absolutbelopp':'live-augusti-ma3c-absolutbelopp','produktregeln':'live-augusti-ma4-produktregeln','kvotregeln':'live-augusti-ma4-kvotregeln','derivatan-av-exponential-och-logaritmfunktioner':'live-augusti-ma4-exp-log','derivator-och-grafer':'live-augusti-ma4-grafer','derivator-och-tillampningar':'live-augusti-ma4-tillampningar','tillampningar-med-kedjeregeln':'live-augusti-ma4-kedjeregeln','repetition-arbete-och-energi':'live-augusti-fy1-arbete-energi','repetition-effekt-och-verkningsgrad':'live-augusti-fy1-effekt-verkningsgrad','rorelsemangd-och-impuls':'live-augusti-fy1-rorelsemangd-impuls','elastiska-och-oelastiska-stotar':'live-augusti-fy1-stotar','cirkular-centralrorelse':'live-augusti-fy2-cirkular','fortsatt-cirkular-centralrorelse':'live-augusti-fy2-cirkular-fortsatt','fy1/kapitel-5/laboration-impuls-och-rorelsemangd':'live-ht-fy1-laboration-impuls-och-rorelsemangd','fy1/kapitel-5/repetition-infor-veckokoll-rorelsemangd':'live-ht-fy1-repetition-infor-veckokoll-rorelsemangd','fy1/kapitel-6/arkimedes-princip':'live-ht-fy1-arkimedes-princip','fy1/kapitel-6/ideala-gaslagen':'live-ht-fy1-ideala-gaslagen','fy1/kapitel-6/extra-tryck-och-gaser':'live-ht-fy1-extra-tryck-och-gaser','fy1/kapitel-6/repetition-infor-veckokoll-tryck':'live-ht-fy1-repetition-infor-veckokoll-tryck','fy1/kapitel-6/tryck':'live-ht-fy1-tryck','fy1/kapitel-7/laboration-specifik-varmekapacitet':'live-ht-fy1-laboration-specifik-varmekapacitet','fy1/kapitel-7/smalta-och-stelna':'live-ht-fy1-smalta-och-stelna','fy1/kapitel-7/uppgifter-och-labbrapport':'live-ht-fy1-uppgifter-och-labbrapport','fy1/kapitel-7/repetition-tryck-och-varme':'live-ht-fy1-repetition-tryck-och-varme','fy2/kapitel-1/gravitation-och-keplers-lagar':'live-ht-fy2-gravitation-och-keplers-lagar','fy2/kapitel-1/gravitation-och-keplers-lagar-fortsatter':'live-ht-fy2-gravitation-och-keplers-lagar-fortsatter','fy2/kapitel-1/snett-kast':'live-ht-fy2-snett-kast','fy2/kapitel-1/vertikalt-och-horisontellt-kast':'live-ht-fy2-vertikalt-och-horisontellt-kast','fy2/kapitel-1/traffa-hinken':'live-ht-fy2-traffa-hinken','ma4/kapitel-2/olika-typer-av-grafer-och-dominerande-term':'live-ht-ma4-olika-typer-av-grafer-och-dominerande-term','ma4/kapitel-2/asymptoter':'live-ht-ma4-asymptoter','ma4/kapitel-2/skissa-grafer-med-derivata-och-asymptoter':'live-ht-ma4-skissa-grafer-med-derivata-och-asymptoter','ma4/kapitel-3/primitiva-funktioner':'live-ht-ma4-primitiva-funktioner','ma4/kapitel-3/area-under-x-axeln':'live-ht-ma4-area-under-x-axeln','ma4/kapitel-3/integralberakningar':'live-ht-ma4-integralberakningar','ma4/kapitel-3/arean-mellan-tva-kurvor':'live-ht-ma4-arean-mellan-tva-kurvor','ma4/kapitel-3/integraler-och-storheter':'live-ht-ma4-integraler-och-storheter','ma4/kapitel-3/sannolikhetsfordelning':'live-ht-ma4-sannolikhetsfordelning','ma4/kapitel-3/rotationsvolymer':'live-ht-ma4-rotationsvolymer','ma4/kapitel-4/komplexa-tal-och-i':'live-ht-ma4-komplexa-tal-och-i','ma4/kapitel-4/konjugat-och-absolutbelopp':'live-ht-ma4-konjugat-och-absolutbelopp','ma4/kapitel-4/komplexa-tal-som-vektorer':'live-ht-ma4-komplexa-tal-som-vektorer','ma4/kapitel-4/multiplikation-division-komplexa':'live-ht-ma4-multiplikation-division-komplexa','ma4/kapitel-4/polar-form':'live-ht-ma4-polar-form','mato1c/kapitel-1/forkorta-rationella-uttryck':'live-ht-mato1c-forkorta-rationella-uttryck','mato1c/kapitel-1/funktioner':'live-ht-mato1c-funktioner','mato1c/kapitel-1/polynomfunktioner':'live-ht-mato1c-polynomfunktioner','mato1c/kapitel-1/rationella-uttryck':'live-ht-mato1c-rationella-uttryck','mato1c/kapitel-1/ekvationer-och-rationella-uttryck':'live-ht-mato1c-ekvationer-och-rationella-uttryck','mato1c/kapitel-1/gransvarde':'live-ht-mato1c-gransvarde','mato1c/kapitel-1/multiplicera-och-dividera-rationella-uttryck':'live-ht-mato1c-multiplicera-och-dividera-rationella-uttryck','mato1c/kapitel-1/tangent-och-sekant':'live-ht-mato1c-tangent-och-sekant','mato1c/kapitel-1/kontinuerliga-funktioner':'live-ht-mato1c-kontinuerliga-funktioner','mato1c/kapitel-1/repetition-infor-provet':'live-ht-mato1c-repetition-infor-provet','mato1c/kapitel-2/andringskvoter':'live-ht-mato1c-andringskvoter','mato1c/kapitel-2/begreppet-derivata':'live-ht-mato1c-begreppet-derivata','mato1c/kapitel-2/derivatans-definition':'live-ht-mato1c-derivatans-definition','mato1c/kapitel-2/deriveringsregler':'live-ht-mato1c-deriveringsregler','mato1c/kapitel-2/numerisk-derivering':'live-ht-mato1c-numerisk-derivering','mato1c/kapitel-2/mer-om-polynom':'live-ht-mato1c-mer-om-polynom','mato1c/kapitel-2/potensfunktioner':'live-ht-mato1c-potensfunktioner','mato1c/kapitel-2/tangenter-och-derivata':'live-ht-mato1c-tangenter-och-derivata','mato1c/kapitel-2/exponentialfunktioner-och-logaritmer':'live-ht-mato1c-exponentialfunktioner-och-logaritmer','mato1c/kapitel-2/tillampningar':'live-ht-mato1c-tillampningar','mato1c/kapitel-3/vaxande-och-avtagande':'live-ht-mato1c-vaxande-och-avtagande','mato1c/kapitel-3/extrempunkter-och-terrasspunkter':'live-ht-mato1c-extrempunkter-och-terrasspunkter','mato1c/kapitel-3/andraderivatan':'live-ht-mato1c-andraderivatan','mato1c/kapitel-3/andraderivatans-roll-for-grafen':'live-ht-mato1c-andraderivatans-roll-for-grafen','mato1c/kapitel-3/funktionens-graf-och-derivatornas-grafer':'live-ht-mato1c-funktionens-graf-och-derivatornas-grafer','mato1c/kapitel-3/storsta-och-minsta-varde':'live-ht-mato1c-storsta-och-minsta-varde','mato1c/kapitel-3/extremvardesproblem-polynomfunktioner':'live-ht-mato1c-extremvardesproblem-polynomfunktioner','mato1c/kapitel-3/modellering-och-fler-extremvardesproblem':'live-ht-mato1c-modellering-och-fler-extremvardesproblem','mato1c/kapitel-3/blandade-problem':'live-ht-mato1c-blandade-problem','mato1c/kapitel-3/deriverbarhet':'live-ht-mato1c-deriverbarhet','mato1c/kapitel-3/primitiva-funktioner':'live-ht-mato1c-primitiva-funktioner','mato1c/kapitel-3/primitiva-funktioner-med-villkor':'live-ht-mato1c-primitiva-funktioner-med-villkor','mato1c/kapitel-3/integraler-och-area':'live-ht-mato1c-integraler-och-area','mato1c/kapitel-3/integralberakning-med-primitiv-funktion':'live-ht-mato1c-integralberakning-med-primitiv-funktion','mato1c/kapitel-3/mer-om-integraler':'live-ht-mato1c-mer-om-integraler','mato1c/kapitel-3/tillampningar-av-integraler':'live-ht-mato1c-tillampningar-av-integraler','ma4/kapitel-4/polar-multiplikation-division':'live-ht-ma4-polar-multiplikation-division','ma4/kapitel-4/multiplicera-dividera-med-i':'live-ht-ma4-multiplicera-dividera-med-i','ma4/kapitel-4/de-moivre':'live-ht-ma4-de-moivre','ma4/kapitel-4/ekvationen-zn-a':'live-ht-ma4-ekvationen-zn-a','ma4/kapitel-4/eulers-formel':'live-ht-ma4-eulers-formel','ma4/kapitel-4/andragradsekvationer':'live-ht-ma4-andragradsekvationer','ma4/kapitel-4/polynomdivision':'live-ht-ma4-polynomdivision','ma4/kapitel-4/faktorsatsen':'live-ht-ma4-faktorsatsen','ma4/kapitel-4/hogre-grad':'live-ht-ma4-hogre-grad','fy1/kapitel-8/coulombs-lag':'live-ht-fy1-coulombs-lag','fy1/kapitel-8/elektriska-kretsar':'live-ht-fy1-elektriska-kretsar','fy1/kapitel-8/serie-parallell':'live-ht-fy1-serie-parallell','fy1/kapitel-8/effekt':'live-ht-fy1-effekt','fy1/kapitel-8/elektriska-falt':'live-ht-fy1-elektriska-falt','fy1/kapitel-8/potential':'live-ht-fy1-potential','fy1/kapitel-9/standardmodellen':'live-ht-fy1-standardmodellen','fy1/kapitel-9/elektromagnetisk-stralning':'live-ht-fy1-elektromagnetisk-stralning','fy1/kapitel-9/isotoper-och-nuklider':'live-ht-fy1-isotoper-och-nuklider','fy1/kapitel-9/karnreaktioner':'live-ht-fy1-karnreaktioner','fy2/kapitel-2/vagor-aterblick':'live-ht-fy2-vagor-aterblick','fy2/kapitel-3/elektriska-falt':'live-ht-fy2-elektriska-falt','fy2/kapitel-3/magnetism':'live-ht-fy2-magnetism','fy2/kapitel-3/strom-ger-magnetfalt':'live-ht-fy2-strom-ger-magnetfalt','fy2/kapitel-3/spolar-och-solenoider':'live-ht-fy2-spolar-och-solenoider','fy2/kapitel-3/jordens-magnetfalt':'live-ht-fy2-jordens-magnetfalt','fy2/kapitel-3/laddade-partiklar':'live-ht-fy2-laddade-partiklar','fy2/kapitel-3/raknestuga-kraft-jordfalt':'live-ht-fy2-raknestuga-kraft-jordfalt','fy1/kapitel-2/si-systemet':'live-vt27-fy1-kapitel-2-si-systemet','fy1/kapitel-2/densitet':'live-vt27-fy1-kapitel-2-densitet','fy1/kapitel-2/matnoggrannhet':'live-vt27-fy1-kapitel-2-matnoggrannhet','fy1/kapitel-2/storheter-och-enheter':'live-vt27-fy1-kapitel-2-storheter-och-enheter','fy1/kapitel-3/hastighet':'live-vt27-fy1-kapitel-3-hastighet','fy1/kapitel-3/s-t-graf':'live-vt27-fy1-kapitel-3-s-t-graf','fy1/kapitel-3/acceleration':'live-vt27-fy1-kapitel-3-acceleration','fy1/kapitel-3/v-t-och-a-t-grafer':'live-vt27-fy1-kapitel-3-v-t-och-a-t-grafer','fy1/kapitel-3/hastigheten-for-en-vagn':'live-vt27-fy1-kapitel-3-hastigheten-for-en-vagn','fy1/kapitel-3/konstant-acceleration':'live-vt27-fy1-kapitel-3-konstant-acceleration','fy1/kapitel-4/newtons-forsta-lag':'live-vt27-fy1-kapitel-4-newtons-forsta-lag','fy1/kapitel-4/olika-krafter':'live-vt27-fy1-kapitel-4-olika-krafter','fy1/kapitel-4/vagn-och-vikt':'live-vt27-fy1-kapitel-4-vagn-och-vikt','fy1/kapitel-4/extra-ovning-newtons-lagar':'live-vt27-fy1-kapitel-4-extra-ovning-newtons-lagar','fy1/kapitel-4/tyngdkraft-och-normalkraft':'live-vt27-fy1-kapitel-4-tyngdkraft-och-normalkraft','fy1/kapitel-4/phet-newtons-andra-lag':'live-vt27-fy1-kapitel-4-phet-newtons-andra-lag','fy1/kapitel-4/hookes-lag-och-gravitationslagen':'live-vt27-fy1-kapitel-4-hookes-lag-och-gravitationslagen','fy1/kapitel-4/friktion':'live-vt27-fy1-kapitel-4-friktion','fy1/kapitel-4/lutande-plan':'live-vt27-fy1-kapitel-4-lutande-plan','fy1/kapitel-4/kraftmoment-och-tyngdpunkt':'live-vt27-fy1-kapitel-4-kraftmoment-och-tyngdpunkt','fy1/kapitel-4/extra-ovning-kraftkapitlet':'live-vt27-fy1-kapitel-4-extra-ovning-kraftkapitlet','fy1/kapitel-5/arbete-och-energi':'live-vt27-fy1-kapitel-5-arbete-och-energi','fy1/kapitel-5/bokarbete-arbete-och-energi':'live-vt27-fy1-kapitel-5-bokarbete-arbete-och-energi','fy1/kapitel-5/lage-och-rorelseenergi':'live-vt27-fy1-kapitel-5-lage-och-rorelseenergi','fy1/kapitel-5/effekt-och-verkningsgrad':'live-vt27-fy1-kapitel-5-effekt-och-verkningsgrad','fy1/kapitel-5/extra-ovning-energi':'live-vt27-fy1-kapitel-5-extra-ovning-energi','fy1/kapitel-5/extra-vagnens-energi':'live-vt27-fy1-kapitel-5-extra-vagnens-energi','fy1/kapitel-5/extra-vinschens-effekt':'live-vt27-fy1-kapitel-5-extra-vinschens-effekt','ma4/kapitel-1/forskjutna-kurvor':'live-vt27-ma4-kapitel-1-forskjutna-kurvor','ma4/kapitel-1/summan-av-sinus-och-cosinus':'live-vt27-ma4-kapitel-1-summan-av-sinus-och-cosinus','ma4/kapitel-1/tangensfunktioner':'live-vt27-ma4-kapitel-1-tangensfunktioner','ma4/kapitel-1/radianer-och-trigonometriska-ekvationer':'live-vt27-ma4-kapitel-1-radianer-och-trigonometriska-ekvationer','ma4/kapitel-1/trigonometriska-modeller':'live-vt27-ma4-kapitel-1-trigonometriska-modeller','ma4/kapitel-2/deriveringsregler-repetition':'live-vt27-ma4-kapitel-2-deriveringsregler-repetition','ma4/kapitel-2/derivatan-av-sinus-och-cosinus':'live-vt27-ma4-kapitel-2-derivatan-av-sinus-och-cosinus','ma4/kapitel-2/kedjeregeln':'live-vt27-ma4-kapitel-2-kedjeregeln','ma5/kapitel-2/bevis/induktion/exempel':'live-vt27-ma5-kapitel-2-bevis-induktion-exempel','ma5/kapitel-3/repetition':'live-vt27-ma5-kapitel-3-repetition','ma5/kapitel-3/implicit-derivering':'live-vt27-ma5-kapitel-3-implicit-derivering','ma5/kapitel-3/partiell-integration':'live-vt27-ma5-kapitel-3-partiell-integration','ma5/kapitel-3/substitution':'live-vt27-ma5-kapitel-3-substitution','ma5/kapitel-4/primitiva-funktioner':'live-vt27-ma5-kapitel-4-primitiva-funktioner','ma5/kapitel-4/verifiering':'live-vt27-ma5-kapitel-4-verifiering','ma5/kapitel-4/homogena-forsta-ordningen':'live-vt27-ma5-kapitel-4-homogena-forsta-ordningen','ma5/kapitel-4/inhomogena-forsta-ordningen':'live-vt27-ma5-kapitel-4-inhomogena-forsta-ordningen','ma5/kapitel-4/homogena-andra-ordningen':'live-vt27-ma5-kapitel-4-homogena-andra-ordningen','ma5/kapitel-4/inhomogena-andra-ordningen':'live-vt27-ma5-kapitel-4-inhomogena-andra-ordningen','fy2/kapitel-4/rontgen':'live-vt27-fy2-kapitel-4-rontgen','fy2/kapitel-4/partiklars-vagegenskaper':'live-vt27-fy2-kapitel-4-partiklars-vagegenskaper','fy2/kapitel-4/atomens-elektronstruktur':'live-vt27-fy2-kapitel-4-atomens-elektronstruktur','fy2/kapitel-4/kvanttal-pauliprincipen':'live-vt27-fy2-kapitel-4-kvanttal-pauliprincipen','fy2/kapitel-5/grupparbete':'live-vt27-fy2-kapitel-5-grupparbete','fy1/kapitel-4/newtons-tredje-lag':'live-norm-newton3','fy1/kapitel-7/varme-och-temperatur':'live-norm-varme','fy2/kapitel-2/grundton-overtoner-klang':'live-norm-klang','fy2/kapitel-3/demonstrationer-elektromagnetism':'live-norm-emdemo','fy2/kapitel-3/raknestuga':'live-norm-emrakna','ma4/kapitel-1/sinus-och-cosinusfunktioner':'live-norm-sincos','ma4/kapitel-1/trigonometriska-ekvationer-och-digitala-verktyg':'live-norm-trigverk','ma4/kapitel-4/enhetscirkeln':'live-norm-enhetscirkel'};
const routeParts=location.pathname.split('/').filter(Boolean),courseIndex=routeParts.findIndex(part=>['mato1c','ma4','fy1','fy2','ma5'].includes(part)),routeKey=courseIndex<0?'':routeParts.slice(courseIndex).filter(part=>part!=='index.html').join('/'),slug=routeParts.filter(part=>part!=='index.html').at(-1),sourceScript=document.currentScript,sourceId=liveIds[routeKey]||liveIds[slug],liveSource=!!sourceId&&sourceScript?.hasAttribute('data-jafla-source-help')===true,id=liveSource?sourceId:ids[slug];if(!id)return;

/* Two interactive workshops use tabs instead of the classroom slide shell. */
if(liveSource&&['live-norm-klang','live-norm-enhetscirkel'].includes(id)){
 const main=document.querySelector('main');
 if(main){main.classList.add('slide','active');main.dataset.jaflaWorkshop=id;main.dataset.jaflaTitle=document.querySelector('h1')?.textContent?.trim()||document.title}
}
function slideTitle(slide){
 if(!slide)return '';
 if(slide.dataset.jaflaWorkshop){
  const tab=slide.querySelector('[role=tab][aria-selected=true]');
  return [slide.dataset.jaflaTitle,tab?.textContent?.trim()].filter(Boolean).join(' · ');
 }
 return (slide.querySelector('h1,h2,h3')?.textContent||slide.dataset.title||'').replace(/\s+/g,' ').trim();
}
const versions={"fusion":[{"path":"fy1/kapitel-9/fusion-och-fission/demo-autoheight.js","sha256":"69ce9a4b1455bab175d9816007d174285f7259861a694ad2c5c2ffd9bfc46988"},{"path":"fy1/kapitel-9/fusion-och-fission/elevvy.js","sha256":"d1e87a4934cab8cc01ceb60ca9f9970f68bb9134a9d9ed12763f6ab8c8e94489"},{"path":"fy1/kapitel-9/fusion-och-fission/index.html","sha256":"cfa0f3dd5e81e3298feaad6b46d90cd0aa6f667eb69b8579ef9176cbd7ce68a9"},{"path":"fy1/kapitel-9/fusion-och-fission/karnmodell.html","sha256":"b48d849cc132f8e5ecb71326e41c06f7415f09b6ec7616e92085288971690de3"},{"path":"fy1/kapitel-9/fusion-och-fission/lektion.js","sha256":"50772393b6a96d63c5f160e0fe12a08c532bebd79a37ada0545964ee36b30e9e"},{"path":"fy1/kapitel-9/fusion-och-fission/val-aterkoppling.js","sha256":"3404ad765c8343e640f2558859c6033bbad8ba3a0f0df8c34a94e7cce57981eb"},{"path":"fy1/gemensamt/app.js","sha256":"972661157d301438c1291eb15ae477f58f3738fae26b5bc97ed81f2f4905d094"}],"medical":[{"path":"fy1/kapitel-9/medicinska-metoder/demo-autoheight.js","sha256":"69ce9a4b1455bab175d9816007d174285f7259861a694ad2c5c2ffd9bfc46988"},{"path":"fy1/kapitel-9/medicinska-metoder/dosmodell.html","sha256":"13d80d4666f469367a77eee8fbbd6ed21d93ac9e05b0ca73e70139f68f81418a"},{"path":"fy1/kapitel-9/medicinska-metoder/elevvy.js","sha256":"d1e87a4934cab8cc01ceb60ca9f9970f68bb9134a9d9ed12763f6ab8c8e94489"},{"path":"fy1/kapitel-9/medicinska-metoder/index.html","sha256":"c168483178e17dc08e4a2d4bcf19aa79d0117381abed584b3779bedbcb797aaa"},{"path":"fy1/kapitel-9/medicinska-metoder/lektion.js","sha256":"c23b6ee44afe5a49ee78c9c66798ff88dcebcbdefb834dbc5bacb33f553b2ae3"},{"path":"fy1/kapitel-9/medicinska-metoder/medicinsk-modell.html","sha256":"138948e119e02d875370ad0ceecd5a624fb43b0ff39aeeab3162fa0c610c8738"},{"path":"fy1/kapitel-9/medicinska-metoder/val-aterkoppling.js","sha256":"3404ad765c8343e640f2558859c6033bbad8ba3a0f0df8c34a94e7cce57981eb"},{"path":"fy1/gemensamt/app.js","sha256":"972661157d301438c1291eb15ae477f58f3738fae26b5bc97ed81f2f4905d094"}],"ac":[{"path":"fy2/kapitel-3/avslutning-elektromagnetism/index.html","sha256":"525bca5bedd8ada4fa5da3ece6f1df9d216c06c007aa73ecd1610ba957905ffd"}],"em":[{"path":"fy2/kapitel-4/elektromagnetiska-vagor/index.html","sha256":"1605e62ff5498c3f0bcb72cab2d1564054451c4fa51ea317258f637dd58ba4fc"}],"sine":[{"path":"mato1c/kapitel-4/sinussatsen/index.html","sha256":"d77e9ff2ffc8df19b055aa300346a54c1f9081ef37e83695bd1b3c0a99cf0f37"},{"path":"mato1c/kapitel-4/assets/del14-math.js","sha256":"5dbd1b97ab4e2d5f157d4b0d1c16c9e5b7015f23054d5f43c847382d16ad682a"},{"path":"mato1c/kapitel-4/assets/lesson.js","sha256":"ae412cf9d048c3f8883c370989575d990f20eebb0c2708ecb99bc7a1ac01082a"},{"path":"mato1c/kapitel-4/sinussatsen/pedagogik-v45.js","sha256":"29983c774f23c95589e3aa84afafe0a914f8480a0c480037319a0a857758595f"}],"ambiguous":[{"path":"mato1c/kapitel-4/sinussatsens-tva-fall/index.html","sha256":"577120d3b47478316596f0aea6d5e9b68685e0217734723db83fa878a3e6fdaf"},{"path":"mato1c/kapitel-4/assets/del14-math.js","sha256":"5dbd1b97ab4e2d5f157d4b0d1c16c9e5b7015f23054d5f43c847382d16ad682a"},{"path":"mato1c/kapitel-4/assets/lesson.js","sha256":"ae412cf9d048c3f8883c370989575d990f20eebb0c2708ecb99bc7a1ac01082a"},{"path":"mato1c/kapitel-4/assets/ssa-model.js","sha256":"9b905f5fea4ed505bcd8d97b94805c39c18eb1f5cb1936950554c1f6a7972e05"},{"path":"mato1c/kapitel-4/sinussatsens-tva-fall/pedagogik-v45.js","sha256":"d438b692132344dbb49d40d7baa2d8727b524627cb183a0c11abd4a1640834db"}],"cosine":[{"path":"mato1c/kapitel-4/cosinussatsen/index.html","sha256":"0b4b3d2e37cd85194f0ae2737079157f2c437ddcc6b515a1fb244b4050aaa2d4"},{"path":"mato1c/kapitel-4/assets/del14-math.js","sha256":"5dbd1b97ab4e2d5f157d4b0d1c16c9e5b7015f23054d5f43c847382d16ad682a"},{"path":"mato1c/kapitel-4/assets/lesson.js","sha256":"ae412cf9d048c3f8883c370989575d990f20eebb0c2708ecb99bc7a1ac01082a"},{"path":"mato1c/kapitel-4/cosinussatsen/pedagogik-v45.js","sha256":"1be8c1bee8c78f23890c56900eaa349e071bd34156c945d3a4cc0a56dd281cb8"}],"permutation":[{"path":"ma5/kapitel-1/permutationer/index.html","sha256":"6f5aaf3a13415b001778fd5ba75a2c52f9189f38288a8a9921b15bfec7a3aa8d"},{"path":"ma4/kapitel-1/trigonometri-och-trianglar/lesson.js","sha256":"45d749136ee9343c1a19473f9b02b6434874a243756d0377e24135d5c13456e7"},{"path":"ma5/kapitel-1/utfall.js","sha256":"e1ac11d00e9bb545a2bcaa8ccbded58d35048f34e3f0c78ca0829a8ef52c96f3"},{"path":"ma5/kapitel-1/utfall.css","sha256":"7159c6357ae3fdb68f03977865e89166fe6ab7c1da82ede02380ed583b28b513"}],"combination":[{"path":"ma5/kapitel-1/kombinationer/index.html","sha256":"f2a140b5da416652b285d0cd1e4f55baeea7f8905e0081fe5ac62eed20ec965d"},{"path":"ma4/kapitel-1/trigonometri-och-trianglar/lesson.js","sha256":"45d749136ee9343c1a19473f9b02b6434874a243756d0377e24135d5c13456e7"},{"path":"ma5/kapitel-1/utfall.js","sha256":"e1ac11d00e9bb545a2bcaa8ccbded58d35048f34e3f0c78ca0829a8ef52c96f3"},{"path":"ma5/kapitel-1/utfall.css","sha256":"7159c6357ae3fdb68f03977865e89166fe6ab7c1da82ede02380ed583b28b513"}],"probability":[{"path":"ma5/kapitel-1/kombinatorik-och-sannolikhetslara/index.html","sha256":"653f3de2a44674a4c989b21299285aca35a0dd07664b4c6a50bd1044a9250e1b"},{"path":"ma4/kapitel-1/trigonometri-och-trianglar/lesson.js","sha256":"45d749136ee9343c1a19473f9b02b6434874a243756d0377e24135d5c13456e7"},{"path":"ma5/kapitel-1/utfall.js","sha256":"e1ac11d00e9bb545a2bcaa8ccbded58d35048f34e3f0c78ca0829a8ef52c96f3"},{"path":"ma5/kapitel-1/utfall.css","sha256":"7159c6357ae3fdb68f03977865e89166fe6ab7c1da82ede02380ed583b28b513"}]};
'use strict';
/* SHA-256 over UTF-8 bytes. Also works on a local HTTP LAN without SubtleCrypto. */
function jaflaSourceHash(text){
 const bytes=new TextEncoder().encode(text),length=bytes.length,padded=new Uint8Array((Math.floor((length+8)/64)+1)*64);padded.set(bytes);padded[length]=128;
 const view=new DataView(padded.buffer);view.setUint32(padded.length-8,Math.floor(length/0x20000000));view.setUint32(padded.length-4,(length*8)>>>0);
 const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
 const H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19],W=new Int32Array(64),ro=(x,n)=>(x>>>n)|(x<<(32-n));
 for(let offset=0;offset<padded.length;offset+=64){for(let j=0;j<16;j++)W[j]=view.getInt32(offset+j*4);for(let j=16;j<64;j++){const x=W[j-15],y=W[j-2];W[j]=(W[j-16]+(ro(x,7)^ro(x,18)^(x>>>3))+W[j-7]+(ro(y,17)^ro(y,19)^(y>>>10)))|0}let [a,b,c,d,e,f,g,h]=H;for(let j=0;j<64;j++){const t1=(h+(ro(e,6)^ro(e,11)^ro(e,25))+((e&f)^(~e&g))+K[j]+W[j])|0,t2=((ro(a,2)^ro(a,13)^ro(a,22))+((a&b)^(a&c)^(b&c)))|0;h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0}for(const [j,v]of [a,b,c,d,e,f,g,h].entries())H[j]=(H[j]+v)|0}
 return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('');
}
function jaflaGitBlobHash(text){
 const raw=new TextEncoder().encode(text),prefix=new TextEncoder().encode('blob '+raw.length+'\0'),length=prefix.length+raw.length,padded=new Uint8Array((Math.floor((length+8)/64)+1)*64);
 padded.set(prefix);padded.set(raw,prefix.length);padded[length]=128;
 const view=new DataView(padded.buffer);view.setUint32(padded.length-8,Math.floor(length/0x20000000));view.setUint32(padded.length-4,(length*8)>>>0);
 const H=[0x67452301,0xefcdab89,0x98badcfe,0x10325476,0xc3d2e1f0],W=new Int32Array(80),rol=(x,n)=>(x<<n)|(x>>>(32-n));
 for(let offset=0;offset<padded.length;offset+=64){
  for(let j=0;j<16;j++)W[j]=view.getInt32(offset+j*4);
  for(let j=16;j<80;j++)W[j]=rol(W[j-3]^W[j-8]^W[j-14]^W[j-16],1);
  let [a,b,c,d,e]=H;
  for(let j=0;j<80;j++){
   let f,k;if(j<20){f=(b&c)|(~b&d);k=0x5a827999}else if(j<40){f=b^c^d;k=0x6ed9eba1}else if(j<60){f=(b&c)|(b&d)|(c&d);k=0x8f1bbcdc}else{f=b^c^d;k=0xca62c1d6}
   const temp=(rol(a,5)+f+e+k+W[j])>>>0;e=d;d=c;c=rol(b,30);b=a;a=temp;
  }
  H[0]=(H[0]+a)>>>0;H[1]=(H[1]+b)>>>0;H[2]=(H[2]+c)>>>0;H[3]=(H[3]+d)>>>0;H[4]=(H[4]+e)>>>0;
 }
 return H.map(x=>x.toString(16).padStart(8,'0')).join('');
}

const launcherScript=document.currentScript;
const base=launcherScript?.src?new URL('.',launcherScript.src):new URL('../../../jafla/vecka4/',location.href);
const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('../vecka3/launcher.css',base);document.head.append(css);
const localCSS=document.createElement('link');localCSS.rel='stylesheet';localCSS.href=new URL('launcher.css',base);document.head.append(localCSS);
const legacyShell=Boolean(document.querySelector('script[data-jafla-kapitel-2]')||document.getElementById('j15-open')||document.getElementById('j15-dialog'));
const suffix=legacyShell?'-v4':'',openId='j15-open'+suffix,dialogId='j15-dialog'+suffix,statusId='j15-source-status'+suffix;
const button=document.createElement('button');button.type='button';button.id=openId;if(liveSource)button.setAttribute('data-jafla-source-help','');button.setAttribute('data-focus-exclude','');button.setAttribute('aria-controls',dialogId);button.setAttribute('aria-expanded','false');
const image=document.createElement('img');image.src=new URL('../vecka3/jafla.jpg',base);image.alt='';image.width=image.height=42;button.append(image,document.createTextNode('Jafla'));
const header=document.querySelector('header'),buttonHost=liveSource?(header?.querySelector('.wrap')||header):header;(buttonHost||document.body).append(button);
button.disabled=true;
const status=document.createElement('p');status.id=statusId;status.className='j15-checking';status.dataset.jaflaSourceStatus='';status.setAttribute('role','status');status.textContent='Kontrollerar kopplingen till lektionen…';button.insertAdjacentElement('afterend',status);
const dialog=document.createElement('section');dialog.hidden=true;dialog.tabIndex=-1;dialog.id=dialogId;dialog.dataset.jaflaSourceDialog='';dialog.setAttribute('aria-label','Jafla – hjälp till aktuell lektionsbild');dialog.setAttribute('data-focus-exclude','');
const frame=document.createElement('iframe');frame.title='Jafla – förklaring och övningar till aktuell bild';frame.referrerPolicy='no-referrer';frame.dataset.jaflaSourceFrame='';
const url=new URL('panel.html',base);url.searchParams.set('lesson',id);frame.src=url;dialog.append(frame);const lessonRoot=document.querySelector('main');if(lessonRoot)lessonRoot.insertAdjacentElement('afterend',dialog);else document.body.append(dialog);
let verified=false,index=-1,ready=false,figureRequest=null,lastContextKey=null,guideNavSerial=0,stopFigureWatch=()=>{};
function effectiveValueFigure(){
 const points=Array.from({length:61},(_,i)=>{const x=76+i*8.6,y=145-72*Math.sin(i*Math.PI/30);return (i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}).join(' ');
 return '<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"En växelspänning med toppvärdet 325 volt har effektivvärdet 230 volt. En likspänning på 230 volt ger samma genomsnittliga effekt i samma resistor.\"><rect width=\"640\" height=\"360\" rx=\"14\" fill=\"#f4f8fa\"/><text x=\"24\" y=\"31\" font-size=\"20\" font-weight=\"700\" fill=\"#17384a\">Toppen är högre än effektivvärdet</text><line x1=\"64\" y1=\"145\" x2=\"598\" y2=\"145\" stroke=\"#56727f\" stroke-width=\"2\"/><line x1=\"64\" y1=\"58\" x2=\"64\" y2=\"225\" stroke=\"#56727f\" stroke-width=\"2\"/><path d=\"'+points+'\" fill=\"none\" stroke=\"#087f8c\" stroke-width=\"4\"/><line x1=\"64\" y1=\"73\" x2=\"590\" y2=\"73\" stroke=\"#cf7030\" stroke-width=\"2\" stroke-dasharray=\"7 6\"/><text x=\"73\" y=\"65\" font-size=\"16\" fill=\"#9c4c16\">toppvärde ≈ 325 V</text><text x=\"80\" y=\"127\" font-size=\"16\" fill=\"#075d68\">växelspänning u(t)</text><line x1=\"76\" y1=\"255\" x2=\"306\" y2=\"255\" stroke=\"#b9dce0\" stroke-width=\"2\"/><rect x=\"20\" y=\"236\" width=\"291\" height=\"91\" rx=\"12\" fill=\"#e5f4f5\" stroke=\"#157887\" stroke-width=\"2\"/><text x=\"37\" y=\"264\" font-size=\"17\" font-weight=\"700\" fill=\"#17384a\">Växelspänning</text><text x=\"37\" y=\"296\" font-size=\"17\" fill=\"#17384a\">U_eff = Û/√2 ≈ 230 V</text><rect x=\"329\" y=\"236\" width=\"291\" height=\"91\" rx=\"12\" fill=\"#fff4e8\" stroke=\"#bb712d\" stroke-width=\"2\"/><text x=\"346\" y=\"264\" font-size=\"17\" font-weight=\"700\" fill=\"#17384a\">Likspänning</text><text x=\"346\" y=\"296\" font-size=\"17\" fill=\"#17384a\">U = 230 V</text><text x=\"320\" y=\"348\" text-anchor=\"middle\" font-size=\"16\" fill=\"#17384a\">Samma genomsnittliga effekt i samma resistor</text></svg>';
}
function snapshot(){
 if(!figureRequest||figureRequest.index!==index||dialog.hidden)return;
 const figures=JaflaLessonBridge.capture(current(),liveSource);
 if(id==='ac'&&index===5&&!figures.length)figures.push({svg:effectiveValueFigure(),alt:'Växelspänningens toppvärde och effektivvärde jämfört med likspänning i samma resistor'});
 frame.contentWindow.postMessage({type:'j15-source-figure',index,generation:figureRequest.generation,figures,svg:figures[0]?.svg||null},location.origin);
}
function current(){return document.querySelector('.slide.active')||Array.from(document.querySelectorAll('.slide')).find(x=>!x.hidden&&getComputedStyle(x).display!=='none')}
function liveRows(){
 return Array.from(document.querySelectorAll('.slide')).map((slide,i)=>{
  const title=slideTitle(slide)||'Bild '+(i+1);
  const copy=slide.cloneNode(true);
  copy.querySelectorAll(blocked+',button,input,textarea,select,script,style,nav,.reveal,.teacher,.teacher-note,.teacher-support,[data-focus-exclude]').forEach(node=>node.remove());
  const fields=Array.from(copy.querySelectorAll('h1,h2,h3,p,li,blockquote,figcaption,summary'))
   .map(node=>node.textContent.replace(/\s+/g,' ').trim()).filter(Boolean);
  const body=(fields.length?[...new Set(fields)].join('\n'):copy.textContent.replace(/\s+/g,' ').trim()).slice(0,6000);
  const protectedSlide=!!slide.querySelector('#tab-challenge[aria-selected=true]')||slide.matches('[data-assessment],.assessment,.final-goal-slide,[aria-labelledby="goals-and-exercises"]')||
   /(?:^|[^\p{L}\p{N}])(?:självkontroll|veckokoll|slutkontroll|kontrollera (?:målen|vad du kan)|stäm av lektionsmålen|visa vad du kan|vad kan du nu|prov|examination|facit|bedömningsuppgift|bedömningsfacit|andra chansen|tredje chansen|avslut)(?=$|[^\p{L}\p{N}])/iu.test(title);
  const formulaScopes=[slide];for(const child of slide.querySelectorAll('iframe'))if(visible(child))try{if(child.contentDocument?.body)formulaScopes.push(child.contentDocument.body)}catch{}
  const formulas=formulaScopes.flatMap(scope=>Array.from(scope.querySelectorAll('math')).filter(visible)).slice(0,6).map(mathNode=>{
   const copy=mathNode.cloneNode(true);copy.querySelectorAll('annotation,annotation-xml,script').forEach(node=>node.remove());return copy.outerHTML;
  });
  return {title,body,formulas,protected:protectedSlide};
 });
}
function send(reset=false){if(verified&&ready&&index>=0){
 const payload={type:'j15-context',lesson:id,index,reset,title:slideTitle(current()),count:document.querySelectorAll('.slide').length};
 if(liveSource)payload.rows=liveRows();
 frame.contentWindow.postMessage(payload,location.origin);
}}
function sync(){const slides=Array.from(document.querySelectorAll('.slide')),slide=current(),next=slides.indexOf(slide);button.disabled=!verified||!ready||next<0;const key=next+'|'+slides.length+'|'+slideTitle(slide);if(key===lastContextKey){if(liveSource)send();return}lastContextKey=key;index=next;stopFigureWatch();figureRequest=null;send()}
frame.addEventListener('load',()=>{ready=true;sync();send()});
function close(){stopFigureWatch();figureRequest=null;dialog.hidden=true;document.documentElement.classList.remove('j15-help-open','j15-help-in-view');button.setAttribute('aria-expanded','false');button.focus({preventScroll:true});current()?.scrollIntoView({block:'start',behavior:'instant'})}
button.onclick=()=>{sync();if(!verified||index<0)return;if(!dialog.hidden){close();return}dialog.hidden=false;document.documentElement.classList.add('j15-help-open');button.setAttribute('aria-expanded','true');send();dialog.scrollIntoView({block:'start',behavior:'instant'});dialog.focus({preventScroll:true})};
new IntersectionObserver(entries=>document.documentElement.classList.toggle('j15-help-in-view',!dialog.hidden&&entries.some(entry=>entry.isIntersecting))).observe(dialog);
dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}});
window.addEventListener('message',e=>{if(e.source!==frame.contentWindow||e.origin!==location.origin)return;
 if(e.data?.type==='j15-ready'){ready=true;sync();send()}
 if(e.data?.type==='j15-close')close();
 if(e.data?.type==='j15-height'&&Number.isFinite(e.data.height)&&!dialog.hidden)frame.style.height=Math.max(300,Math.min(24000,Math.ceil(e.data.height)))+'px';
 if(e.data?.type==='j15-request-figure'&&e.data.index===index&&Number.isInteger(e.data.generation)){stopFigureWatch();figureRequest={index,generation:e.data.generation};stopFigureWatch=JaflaLessonBridge.watch(current(),snapshot);snapshot()}
 if(e.data?.type==='j15-guide-nav'&&verified&&!dialog.hidden){
  const target=e.data.index,serial=++guideNavSerial;
  if(!Number.isInteger(target)||target<0||target>=document.querySelectorAll('.slide').length){console.error('Jafla guide navigation target invalid',JSON.stringify({target,slideCount:document.querySelectorAll('.slide').length}));frame.contentWindow.postMessage({type:'j15-guide-nav-failed'},location.origin);return}
  JaflaLessonBridge.navigate(target);
  const started=performance.now();let nextRetry=started+250;
  const confirm=()=>requestAnimationFrame(()=>{
   if(serial!==guideNavSerial||dialog.hidden)return;
   const slides=Array.from(document.querySelectorAll('.slide')),actual=slides.indexOf(current());
   if(actual===target){sync();send();dialog.scrollIntoView({block:'start'});return}
   const now=performance.now(),elapsed=now-started;
   if(now>=nextRetry){JaflaLessonBridge.navigate(target);nextRetry=now+750}
   if(elapsed<10000){confirm();return}
   sync();console.error('Jafla guide navigation failed',JSON.stringify({target,actual:slides.indexOf(current()),slideCount:slides.length,active:current()?.querySelector('h1,h2,h3')?.textContent?.trim()||null}));frame.contentWindow.postMessage({type:'j15-guide-nav-failed'},location.origin);
  });
  confirm();
 }
 if(e.data?.type==='j15-view-slide'){current()?.scrollIntoView({block:'start',behavior:'instant'})}
});
const watchedDocuments=new WeakSet();function watchFrame(child){try{const doc=child.contentDocument;if(!doc||watchedDocuments.has(doc))return;watchedDocuments.add(doc);for(const event of ['input','change','click'])doc.addEventListener(event,()=>{if(liveSource)send();if(!dialog.hidden&&figureRequest)setTimeout(snapshot,30)},true)}catch{}}
for(const child of document.querySelectorAll('.slide iframe')){watchFrame(child);child.addEventListener('load',()=>watchFrame(child))}
for(const event of ['input','change','click'])document.addEventListener(event,()=>{if(liveSource)send();if(!dialog.hidden&&figureRequest)setTimeout(snapshot,30)},true);
new MutationObserver(sync).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','hidden','aria-hidden','aria-selected']});
document.addEventListener('lesson:reset',e=>{if(e.target===current()){const before=index;sync();if(index===before)send(true)}},true);sync();
const tag='<script defer src="../../../jafla/vecka4/launcher.js" data-jafla-vecka4></script>';
const versionedTag='<script defer src="../../../jafla/vecka4/launcher.js?v=20261227-gammakamera" data-jafla-vecka4></script>';
const liveTag=/<script\b(?=[^>]*\bdata-jafla-source-help\b)(?=[^>]*\bsrc=["'][^"']*\/jafla\/vecka4\/launcher\.js["'])[^>]*><\/script>/u;
const sourceFiles=liveSource?fetch(new URL('live-source-versions.json',base),{cache:'no-store',credentials:'omit'}).then(response=>{if(!response.ok)throw Error('manifest');return response.json()}).then(manifest=>{const files=manifest[id];if(!Array.isArray(files)||!files.length)throw Error('unbound live source');return files}):Promise.resolve(versions[id]);
sourceFiles.then(files=>{if(!Array.isArray(files)||!files.length)throw Error('source');return Promise.all(files.map(async source=>{const response=await fetch(new URL('../../'+source.path,base),{cache:'no-store',credentials:'omit'});if(!response.ok)throw Error('source');const raw=await response.text(),actual=raw.replace(liveSource?liveTag:tag,'').replace(versionedTag,'');if(source.gitSha1?jaflaGitBlobHash(actual)!==source.gitSha1:jaflaSourceHash(actual)!==source.sha256)throw Error('changed')}))}).then(()=>{verified=true;status.remove();lastContextKey=null;sync();send()}).catch(()=>{button.disabled=true;status.className='';status.textContent='Jafla behöver uppdateras till den här lektionsversionen. Du kan fortsätta använda lektionen.'});
})();

/* Fy1 1.8 legacy memory: only the selected teaching/repetition routes. */
(()=>{const route=location.pathname.match(/\/fy1\/kapitel-[2349]\/([^/]+)\/(?:index\.html)?$/);if(!route||!['matnoggrannhet','storheter-och-enheter','hastighet','s-t-graf','acceleration','v-t-och-a-t-grafer','konstant-acceleration','newtons-forsta-lag','newtons-andra-lag','newtons-tredje-lag','karnreaktioner','aktivitet-och-halveringstid','stralning-moter-materia','straldoser','fusion-och-fission','medicinska-metoder','si-systemet','densitet'].includes(route[1])||document.querySelector('script[data-fy1-j18-bootstrap]'))return;const s=document.createElement('script');s.dataset.fy1J18Bootstrap='';s.src=new URL('../../../jafla/pedagogik/fy1-legacy-bootstrap.js',location.href);document.head.append(s)})();
