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
let index=-1,ready=false,figureRequest=null,lastContextKey=null;
function snapshot(){
 if(!figureRequest||figureRequest.index!==index)return;
 const source=Array.from(current()?.querySelectorAll('svg')||[]).find(svg=>svg.getBoundingClientRect().width>0&&svg.getBoundingClientRect().height>0&&!svg.closest('details:not([open]),.step:not(.open)'));
 let svg=null;
 if(source){const copy=source.cloneNode(true),original=[source,...source.querySelectorAll('*')],nodes=[copy,...copy.querySelectorAll('*')];
  const properties=['fill','stroke','stroke-width','stroke-dasharray','stroke-linecap','stroke-linejoin','font-family','font-size','font-weight','opacity','text-anchor','dominant-baseline','visibility','display'];
  nodes.forEach((node,i)=>{const style=getComputedStyle(original[i]);for(const prop of properties)node.style.setProperty(prop,style.getPropertyValue(prop));for(const attr of Array.from(node.attributes))if(/^on/i.test(attr.name)||/(?:href|src)$/i.test(attr.name)&&!attr.value.startsWith('#'))node.removeAttribute(attr.name)});
  copy.querySelectorAll('script,iframe,object,a,animate,animateTransform,set').forEach(x=>x.remove());svg=new XMLSerializer().serializeToString(copy);if(svg.length>180000)svg=null;
 }
 frame.contentWindow.postMessage({type:'j15-source-figure',index,generation:figureRequest.generation,svg},location.origin);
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
 if(e.data?.type==='j15-view-slide'){current()?.scrollIntoView({block:'start',behavior:'instant'})}
});
for(const event of ['input','change','click'])document.addEventListener(event,()=>{if(!dialog.hidden&&figureRequest)setTimeout(snapshot,30)},true);
new MutationObserver(sync).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','aria-hidden']});
document.addEventListener('lesson:reset',e=>{if(e.target===current())send(true)},true);sync();
})();
