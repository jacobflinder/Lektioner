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
 const styleProps=['fill','stroke','stroke-width','stroke-dasharray','stroke-linecap','stroke-linejoin','font-family','font-size','font-weight','opacity','text-anchor','dominant-baseline','visibility','display','color'];
 for(const scope of scopes){
  for(const src of scope.querySelectorAll('svg,img,canvas')){
   if(results.length>=4)return results;
   if(!visible(src)||src.getBoundingClientRect().width<90||src.getBoundingClientRect().height<45||src.closest('button,nav,header,[data-focus-exclude]'))continue;
   if(src.tagName.toLowerCase()==='svg'){
    const copy=src.cloneNode(true),a=[src,...src.querySelectorAll('*')],b=[copy,...copy.querySelectorAll('*')];
    b.forEach((node,i)=>{const s=a[i].ownerDocument.defaultView.getComputedStyle(a[i]);for(const prop of styleProps){const v=s.getPropertyValue(prop);if(!/url\((?!["']?#)/i.test(v))node.style?.setProperty(prop,v)}
      if(a[i].closest(blocked)&&!a[i].closest('defs'))node.remove();
      for(const attr of [...node.attributes])if(/^on/i.test(attr.name)||/(?:href|src)$/i.test(attr.name)&&!attr.value.startsWith('#'))node.removeAttribute(attr.name);
    });
    // Keep inert XHTML/MathML labels in foreignObject; dropping them loses given values.
    copy.querySelectorAll('script,style,iframe,object,embed,a,animate,animateTransform,set').forEach(x=>x.remove());
    copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
    if(!copy.hasAttribute('viewBox')){const rect=src.getBoundingClientRect();copy.setAttribute('viewBox','0 0 '+rect.width+' '+rect.height)}
    copy.removeAttribute('width');copy.removeAttribute('height');
    let bg='transparent';for(let p=src;p&&bg==='transparent';p=p.parentElement){const c=p.ownerDocument.defaultView.getComputedStyle(p).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'&&c!=='transparent')bg=c}
    if(bg!=='transparent'){
     const v=copy.getAttribute('viewBox').split(/[ ,]+/).map(Number),rect=document.createElementNS('http://www.w3.org/2000/svg','rect');
     for(const [k,value] of Object.entries({x:v[0],y:v[1],width:v[2],height:v[3],fill:bg}))rect.setAttribute(k,value);
     copy.insertBefore(rect,copy.firstChild);
    }
    const svg=new XMLSerializer().serializeToString(copy);if(svg.length<=180000)results.push({svg,alt:src.getAttribute('aria-label')||src.querySelector('title')?.textContent||'Figur från lektionsbilden'});
   }else try{
    if(src.tagName==='IMG'&&(!src.complete||!src.naturalWidth||/jafla|avatar|logo/i.test(src.currentSrc)))continue;
    const w=src.naturalWidth||src.width,h=src.naturalHeight||src.height;if(!w||!h)continue;
    const c=document.createElement('canvas'),scale=Math.min(1,850/w,850/h);c.width=Math.round(w*scale);c.height=Math.round(h*scale);c.getContext('2d').drawImage(src,0,0,c.width,c.height);const data=c.toDataURL('image/png');if(data.length<=400000)results.push({data,alt:src.alt||'Figur från lektionsbilden'});
   }catch{}
  }
 }
 return results;
}
function render(holder,figures){
 holder.replaceChildren();holder.classList.add('jafla-source-figures');holder.hidden=true;
 for(const f of (Array.isArray(figures)?figures:[]).slice(0,4)){
  if(!f||!(typeof f.svg==='string'&&f.svg.length<=180000||typeof f.data==='string'&&f.data.length<=400000&&f.data.startsWith('data:image/png;base64,')))continue;
  const item=document.createElement('figure'),box=document.createElement('div'),img=document.createElement('img'),caption=document.createElement('figcaption'),zoom=document.createElement('button');
  box.className='jafla-figure-window';img.alt=String(f.alt||'Figur från lektionsbilden').slice(0,300);img.src=f.svg?'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(f.svg):f.data;box.append(img);
  caption.textContent='Figur från lektionsbilden';zoom.type='button';zoom.textContent='Förstora figur';zoom.onclick=()=>{zoom.textContent=box.classList.toggle('zoomed')?'Återställ figur':'Förstora figur'};item.append(box,caption,zoom);holder.append(item);holder.hidden=false;
 }
}
root.JaflaLessonBridge={navigate,capture,render,boxFigure};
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
let index=-1,ready=false,figureRequest=null,lastContextKey=null,guideNavSerial=0;
function snapshot(){
 if(!figureRequest||figureRequest.index!==index||dialog.hidden)return;
 const figures=JaflaLessonBridge.capture(current());
 frame.contentWindow.postMessage({type:'j15-source-figure',index,generation:figureRequest.generation,figures,svg:figures[0]?.svg||null},location.origin);
}
function send(reset=false){if(ready&&index>=0)frame.contentWindow.postMessage({type:'j15-context',lesson:id,index,reset,title:current()?.querySelector('h1,h2,h3')?.textContent?.trim(),count:document.querySelectorAll('.slide').length},location.origin)}
function current(){return document.querySelector('.slide.active')||Array.from(document.querySelectorAll('.slide')).find(x=>!x.hidden&&getComputedStyle(x).display!=='none')}
function sync(){const slides=Array.from(document.querySelectorAll('.slide')),slide=current(),next=slides.indexOf(slide);const key=next+'|'+slides.length+'|'+slide?.querySelector('h1,h2,h3')?.textContent?.trim();if(key===lastContextKey)return;lastContextKey=key;index=next;figureRequest=null;button.disabled=index<0;send()}
function close(){dialog.hidden=true;document.documentElement.classList.remove('j15-help-open','j15-help-in-view');button.setAttribute('aria-expanded','false');button.focus({preventScroll:true});current()?.scrollIntoView({block:'start',behavior:'instant'})}
button.onclick=()=>{sync();if(index<0)return;if(!dialog.hidden){close();return}dialog.hidden=false;document.documentElement.classList.add('j15-help-open');button.setAttribute('aria-expanded','true');send();dialog.scrollIntoView({block:'start',behavior:'instant'});dialog.focus({preventScroll:true})};
new IntersectionObserver(entries=>document.documentElement.classList.toggle('j15-help-in-view',!dialog.hidden&&entries.some(entry=>entry.isIntersecting))).observe(dialog);
dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}});
window.addEventListener('message',e=>{if(e.source!==frame.contentWindow||e.origin!==location.origin)return;
 if(e.data?.type==='j15-ready'){ready=true;sync();send()}
 if(e.data?.type==='j15-close')close();
 if(e.data?.type==='j15-height'&&Number.isFinite(e.data.height)&&!dialog.hidden)frame.style.height=Math.max(300,Math.min(24000,Math.ceil(e.data.height)))+'px';
 if(e.data?.type==='j15-request-figure'&&e.data.index===index&&Number.isInteger(e.data.generation)){figureRequest={index,generation:e.data.generation};snapshot()}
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
