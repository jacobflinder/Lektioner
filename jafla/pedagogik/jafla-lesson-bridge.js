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
