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
function capture(slide){
 if(!slide)return [];
 const results=[],scopes=[slide];
 const boxes=slide.querySelector('#box-model');
 if(visible(boxes)){
  const a=boxes.querySelectorAll('#tokens-a .ma5-token').length,b=boxes.querySelectorAll('#tokens-b .ma5-token').length,svg=boxFigure(a,b);
  if(svg)results.push({svg,alt:'Aktuell fördelning i lektionens lådmodell'});
 }
 for(const f of slide.querySelectorAll('iframe'))if(visible(f))try{if(f.contentDocument?.body)scopes.push(f.contentDocument.body)}catch{}
 const styleProps=['fill','stroke','stroke-width','stroke-dasharray','stroke-linecap','stroke-linejoin','font-family','font-size','font-weight','opacity','text-anchor','dominant-baseline','visibility','display','color','background-color','border-collapse','border-spacing','border','padding','text-align','vertical-align','white-space','line-height','box-sizing'];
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
const ids={'stralning-moter-materia':'materia','straldoser':'dos','trigonometriska-ekvationer':'trig','areasatsen':'area','induktion':'induktion','introduktion':'intro','ladprincipen':'lada','multiplikations-och-additionsprincipen':'val'};
const slug=location.pathname.split('/').filter(Boolean).filter(x=>x!=='index.html').at(-1),id=ids[slug];if(!id)return;
const base=new URL('../../../jafla/vecka3/',location.href);
const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('launcher.css',base);document.head.append(css);
const button=document.createElement('button');button.type='button';button.id='j15-open';button.setAttribute('data-focus-exclude','');button.setAttribute('aria-controls','j15-dialog');button.setAttribute('aria-expanded','false');
const image=document.createElement('img');image.src=new URL('jafla.jpg',base);image.alt='';image.width=image.height=42;button.append(image,document.createTextNode('Jafla'));
(document.querySelector('header')||document.body).append(button);
const dialog=document.createElement('section');dialog.hidden=true;dialog.tabIndex=-1;dialog.id='j15-dialog';dialog.setAttribute('aria-label','Jafla – hjälp till aktuell lektionsbild');dialog.setAttribute('data-focus-exclude','');
const frame=document.createElement('iframe');frame.title='Jafla – förklaring och övningar till aktuell bild';frame.referrerPolicy='no-referrer';
const url=new URL('panel.html',base);url.searchParams.set('lesson',id);frame.src=url;dialog.append(frame);const lessonRoot=document.querySelector('main');if(lessonRoot)lessonRoot.insertAdjacentElement('afterend',dialog);else document.body.append(dialog);
let index=-1,ready=false,figureRequest=null,lastContextKey=null,guideNavSerial=0,stopFigureWatch=()=>{};
function snapshot(){
 if(!figureRequest||figureRequest.index!==index||dialog.hidden)return;
 const figures=JaflaLessonBridge.capture(current());
 frame.contentWindow.postMessage({type:'j15-source-figure',index,generation:figureRequest.generation,figures,svg:figures[0]?.svg||null},location.origin);
}
function send(reset=false){if(ready&&index>=0)frame.contentWindow.postMessage({type:'j15-context',lesson:id,index,reset,title:current()?.querySelector('h1,h2,h3')?.textContent?.trim(),count:document.querySelectorAll('.slide').length},location.origin)}
function current(){return document.querySelector('.slide.active')||Array.from(document.querySelectorAll('.slide')).find(x=>!x.hidden&&getComputedStyle(x).display!=='none')}
function sync(){const slides=Array.from(document.querySelectorAll('.slide')),slide=current(),next=slides.indexOf(slide);const key=next+'|'+slides.length+'|'+slide?.querySelector('h1,h2,h3')?.textContent?.trim();if(key===lastContextKey)return;lastContextKey=key;index=next;stopFigureWatch();figureRequest=null;button.disabled=index<0;send()}
function close(){stopFigureWatch();figureRequest=null;dialog.hidden=true;document.documentElement.classList.remove('j15-help-open','j15-help-in-view');button.setAttribute('aria-expanded','false');button.focus({preventScroll:true});current()?.scrollIntoView({block:'start',behavior:'instant'})}
button.onclick=()=>{sync();if(index<0)return;if(!dialog.hidden){close();return}dialog.hidden=false;document.documentElement.classList.add('j15-help-open');button.setAttribute('aria-expanded','true');send();dialog.scrollIntoView({block:'start',behavior:'instant'});dialog.focus({preventScroll:true})};
new IntersectionObserver(entries=>document.documentElement.classList.toggle('j15-help-in-view',!dialog.hidden&&entries.some(entry=>entry.isIntersecting))).observe(dialog);
dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}});
window.addEventListener('message',e=>{if(e.source!==frame.contentWindow||e.origin!==location.origin)return;
 if(e.data?.type==='j15-ready'){ready=true;sync();send()}
 if(e.data?.type==='j15-close')close();
 if(e.data?.type==='j15-height'&&Number.isFinite(e.data.height)&&!dialog.hidden)frame.style.height=Math.max(300,Math.min(24000,Math.ceil(e.data.height)))+'px';
 if(e.data?.type==='j15-request-figure'&&e.data.index===index&&Number.isInteger(e.data.generation)){stopFigureWatch();figureRequest={index,generation:e.data.generation};stopFigureWatch=JaflaLessonBridge.watch(current(),snapshot);snapshot()}
 if(e.data?.type==='j15-guide-nav'&&!dialog.hidden){
  const target=e.data.index,serial=++guideNavSerial;
  if(!Number.isInteger(target)||target<0||target>=document.querySelectorAll('.slide').length){frame.contentWindow.postMessage({type:'j15-guide-nav-failed'},location.origin);return}
  JaflaLessonBridge.navigate(target);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(serial!==guideNavSerial||dialog.hidden)return;
   sync();if(index===target){send();dialog.scrollIntoView({block:'start'})}else frame.contentWindow.postMessage({type:'j15-guide-nav-failed'},location.origin);
  }));
 }
 if(e.data?.type==='j15-view-slide'){current()?.scrollIntoView({block:'start',behavior:'instant'})}
});
for(const event of ['input','change','click'])document.addEventListener(event,()=>{if(!dialog.hidden&&figureRequest)setTimeout(snapshot,30)},true);
new MutationObserver(sync).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','aria-hidden']});
document.addEventListener('lesson:reset',e=>{if(e.target===current()){const before=index;sync();if(index===before)send(true)}},true);sync();
})();

/* Fy1 1.8 legacy memory: only the selected teaching/repetition routes. */
(()=>{const route=location.pathname.match(/\/fy1\/kapitel-[2349]\/([^/]+)\/(?:index\.html)?$/);if(!route||!['matnoggrannhet','storheter-och-enheter','hastighet','s-t-graf','acceleration','v-t-och-a-t-grafer','konstant-acceleration','newtons-forsta-lag','newtons-andra-lag','newtons-tredje-lag','karnreaktioner','aktivitet-och-halveringstid','stralning-moter-materia','straldoser','fusion-och-fission','medicinska-metoder','si-systemet','densitet'].includes(route[1])||document.querySelector('script[data-fy1-j18-bootstrap]'))return;const s=document.createElement('script');s.dataset.fy1J18Bootstrap='';s.src=new URL('../../../jafla/pedagogik/fy1-legacy-bootstrap.js',location.href);document.head.append(s)})();
