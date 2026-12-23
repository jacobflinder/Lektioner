/* Rätvinkliga trianglar: successiv, elev- och lärarstyrd visualisering.
   Ordinarie innehåll, matematisk notation och lösningsordning bevaras. */
(()=>{
'use strict';
const S='http://www.w3.org/2000/svg', M='http://www.w3.org/1998/Math/MathML', H='http://www.w3.org/1999/xhtml';
const slides=[...document.querySelectorAll('main .slide')];
if(slides.length!==10||slides[8].dataset.title!=='Två trianglar tillsammans')return;
const element=(tag,attrs={},text)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;return e};
const svgEl=(tag,attrs={},text)=>{const e=document.createElementNS(S,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;return e};
const mathEl=(tag,text)=>{const e=document.createElementNS(M,tag);if(text!==undefined)e.textContent=text;return e};
const refresh=()=>window.PedagogicalFocus?.refresh();
const style=element('style',{'data-trig-visual-style':''});
style.textContent='[data-trig-step][hidden],[data-trig-final][hidden],[data-trig-layer][hidden],.trig-tools[hidden],.trig-scale-result[hidden]{display:none!important}.trig-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0}.trig-tools .btn{flex:0 1 auto}.trig-tools output{font-size:.92em;min-width:5ch}.trig-scale{max-width:680px;margin:10px auto}.trig-scale svg{max-height:210px}.trig-tools input[type=range]{accent-color:#087d70;min-width:100px;max-width:100%;flex:1 1 150px}.trig-scale-result{margin:8px 0}#answer-two .math-line:has(math+math){display:grid;grid-template-columns:minmax(0,1fr);row-gap:10px}#answer-two .math-line:has(math+math) math{min-height:1.6em;margin:0}.trig-tools label{font-weight:650}.trig-tools button:focus-visible,.trig-tools input:focus-visible{outline:3px solid #126c9a;outline-offset:3px}@media(min-width:791px){section[data-title="Två trianglar tillsammans"] .illustrated-solution{grid-template-columns:minmax(0,1fr) minmax(0,2fr)}#answer-two .math-line{padding:7px 8px;font-size:clamp(1.05rem,1.35vw,1.25rem)}#answer-two .math-line.long-angle-line{font-size:1.1rem}}@media(min-width:1250px){#answer-two .eq-chain{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(6,auto);grid-auto-flow:column;align-items:start;gap:8px}}@media(max-width:790px){.trig-tools{gap:6px}.trig-tools .btn{padding:7px 10px}.trig-scale svg{max-height:none}}';
document.head.append(style);
function button(label,attrs={}){return element('button',{type:'button',class:'btn',...attrs},label)}
function foMath(x,y,w,h,parts,color='#1d455c',size=18){
 const fo=svgEl('foreignObject',{x,y,width:w,height:h,'pointer-events':'none'});
 const d=document.createElementNS(H,'div');d.setAttribute('style','display:flex;align-items:center;justify-content:center;height:100%;width:100%;white-space:nowrap;color:'+color+';font-size:'+size+'px;line-height:1');
 const m=mathEl('math');m.setAttribute('display','inline');const row=mathEl('mrow');
 for(const [tag,value] of parts)row.append(mathEl(tag,value));
 m.append(row);d.append(m);fo.append(d);return fo;
}
const fmt=x=>String(Math.round(x*1000)/1000).replace('.',',');
function arc(cx,cy,r,start,end,sweep){return 'M '+(cx+r*Math.cos(start))+' '+(cy+r*Math.sin(start))+' A '+r+' '+r+' 0 0 '+sweep+' '+(cx+r*Math.cos(end))+' '+(cy+r*Math.sin(end))}
function scaleTriangle(k,x,baseline,dynamic){
 const unit=18,base=4*k*unit,height=3*k*unit,rx=x+base,top=baseline-height,r=Math.min(24,base*.35),theta=Math.atan2(3,4);
 const g=svgEl('g',{'data-trig-triangle':dynamic?'scaled':'base','data-k':k,class:dynamic?'after-case':''});
 g.append(svgEl('path',{'data-trig-outline':'',d:'M '+x+' '+baseline+' L '+rx+' '+baseline+' L '+rx+' '+top+' Z',class:'triangle-outline'}));
 g.append(svgEl('path',{d:'M '+(rx-11)+' '+baseline+' V '+(baseline-11)+' H '+rx,stroke:'#17384b','stroke-width':1.8,fill:'none'}));
 g.append(svgEl('path',{d:arc(x,baseline,r,0,-theta,0),class:'angle-mark'}));
 const labels=[['b',(x+rx)/2-19,baseline+4,38,25,4*k],['a',rx+3,(top+baseline)/2-13,42,26,3*k],['c',(x+rx)/2-29,(top+baseline)/2-32,40,25,5*k]];
 for(const [key,lx,ly,w,h,v] of labels){const label=foMath(lx,ly,w,h,[['mn',fmt(v)]]);label.setAttribute('data-trig-length',key);g.append(label)}
 return g;
}
// Startfrågans båda trianglar visas före återblicken. Förstoringen blir styrbar först efter eget försök.
const start=slides[0].querySelector('[data-start-question]'),recall=start.querySelector('details');
const scaleFig=element('figure',{class:'diagram trig-scale','data-trig-scale':''});
const scaleSvg=svgEl('svg',{viewBox:'0 0 460 216',role:'img','aria-label':'Två rätvinkliga trianglar'});
const scaleCaption=element('figcaption',{},'De två trianglarna i startfrågan.');
scaleFig.append(scaleSvg,scaleCaption);start.insertBefore(scaleFig,recall);
scaleSvg.append(scaleTriangle(1,36,180,false));
const scaleTools=element('div',{class:'trig-tools','data-focus-exclude':''});
const scaleRange=element('input',{id:'trig-scale-k',type:'range',min:1,max:3,step:.5,value:2});
const scaleOut=element('output',{'for':'trig-scale-k','aria-live':'polite'});
const scaleReset=button('Återställ',{'data-trig-scale-reset':''});
scaleTools.append(element('label',{for:'trig-scale-k'},'Skalfaktor'),scaleRange,scaleOut,scaleReset);
const scaleResult=element('div',{class:'math-line trig-scale-result','data-focus-reveal':'','data-trig-scale-result':''});
const scaleMath=mathEl('math');scaleMath.setAttribute('display','block');const scaleRow=mathEl('mrow');
const fraction=(a,b)=>{const f=mathEl('mfrac');f.append(mathEl('mn',a),mathEl('mn',b));return f};
const scaledFraction=fraction('6','10');
scaleRow.append(fraction('3','5'),mathEl('mo','='),scaledFraction,mathEl('mo','='),mathEl('mn','0,6'));scaleMath.append(scaleRow);scaleResult.append(scaleMath);
const scalePrompt=element('p',{'data-focus-reveal':''},'Pröva en annan skalfaktor. Jämför sidornas längder, vinkeln och den aktuella kvoten.');
const scaleExplanation=element('p',{'data-focus-reveal':''},'Startfrågan gäller skalfaktor 2. Återställ modellen för att återgå till de givna längderna.');
scaleTools.hidden=true;scaleResult.hidden=true;scaleFig.append(scaleTools,scaleResult);recall.append(scalePrompt,scaleExplanation);
function setScale(value){const k=Number(value);if(!Number.isFinite(k)||k<1||k>3)return;scaleRange.value=String(k);scaleSvg.querySelector('[data-trig-triangle="scaled"]')?.remove();scaleSvg.append(scaleTriangle(k,185,180,true));scaleOut.textContent=fmt(k);scaledFraction.children[0].textContent=fmt(3*k);scaledFraction.children[1].textContent=fmt(5*k);scaleCaption.textContent=k===2?'De två trianglarna i startfrågan.':'Modellen med en annan skalfaktor.';scaleSvg.setAttribute('aria-label','Rätvinkliga trianglar med sidorna 3, 4, 5 och '+[3*k,4*k,5*k].map(fmt).join(', ')+'.');refresh()}
scaleRange.addEventListener('input',()=>setScale(scaleRange.value));
scaleReset.addEventListener('click',()=>setScale(2));
recall.addEventListener('toggle',()=>{scaleTools.hidden=!recall.open;scaleResult.hidden=!recall.open;if(!recall.open)setScale(2);refresh()});
setScale(2);
// Sidrollerna byts relativt vald vinkel; själva triangeln och c förblir identiska.
const roleFigure=slides[1].querySelector('figure'),roleSvg=roleFigure.querySelector('svg'),roleQuestion=slides[1].querySelector('.question'),roleFeedback=slides[1].querySelector('details'),roleOriginal=roleQuestion.textContent;
const roleTools=element('div',{class:'trig-tools','data-focus-exclude':'','role':'group','aria-label':'Välj spetsig vinkel'});
const roleButtons=['A','B'].map(v=>button('Vinkel vid '+v,{'data-trig-angle':v,'aria-pressed':String(v==='A')}));
roleTools.append(...roleButtons);roleFigure.querySelector('figcaption').before(roleTools);
for(const t of [...roleSvg.querySelectorAll('text')])if(t.textContent==='v'||/^[ab] · /.test(t.textContent))t.remove();
roleSvg.querySelector('.angle-mark').remove();
const theta=Math.atan2(225,350);
function selectAngle(v){
 const atA=v==='A';roleSvg.querySelector('[data-trig-role-layer]')?.remove();
 const g=svgEl('g',{'data-trig-role-layer':v,class:'after-case'});
 const mark=atA?arc(88,268,46,0,-theta,0):arc(438,43,46,Math.PI/2,Math.PI-theta,1);
 g.append(svgEl('path',{d:mark,class:'angle-mark','data-trig-active-angle':v}),foMath(atA?134:398,atA?239:77,28,25,[['mi','v']],'#08766b'));
 g.append(svgEl('text',{x:259,y:294,'text-anchor':'middle',class:'side','data-trig-role':'b'},'b · '+(atA?'närliggande':'motstående')),svgEl('text',{x:426,y:196,'text-anchor':'end',class:'side','data-trig-role':'a'},'a · '+(atA?'motstående':'närliggande')));
 roleSvg.append(g);
 roleSvg.setAttribute('aria-label','Rätvinklig triangel med vinkeln v vid '+v+', katet '+(atA?'b':'a')+' närmast vinkeln, katet '+(atA?'a':'b')+' mitt emot och hypotenusa c.');
 roleQuestion.textContent=atA?roleOriginal:'För vinkeln v: Om vi känner a och söker b – vilken kvot kopplar ihop just de två kateterna?';
 roleFeedback.open=false;roleButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.trigAngle===v)));refresh();
}
roleButtons.forEach(b=>b.addEventListener('click',()=>selectAngle(b.dataset.trigAngle)));selectAngle('A');
// Varje beräkningsled är samma befintliga DOM-element; tidigare led förblir synliga.
function stepper(host,steps,trailing,opener,onChange=()=>{},names=['Visa första steget','Dölj lösningen']){
 if(!steps.length)return;
 const tools=element('div',{class:'trig-tools','data-trig-step-tools':'','data-focus-exclude':''});
 const next=button('Visa nästa steg',{'data-trig-next':'',class:'btn primary'}),reset=button('Börja om',{'data-trig-reset':''}),counter=element('output',{'aria-live':'polite','data-trig-count':''});
 tools.append(next,reset,counter);
 const first=steps[0];if(first.parentElement.matches('.eq-chain'))first.parentElement.before(tools);else first.parentElement.insertBefore(tools,first);
 steps.forEach((s,i)=>{s.setAttribute('data-trig-step',String(i+1));s.setAttribute('data-focus-reveal','')});
 trailing.forEach(s=>{s.setAttribute('data-trig-final','');s.setAttribute('data-focus-reveal','')});
 let shown=0;
 function show(n){shown=Math.max(0,Math.min(steps.length,n));steps.forEach((s,i)=>s.hidden=i>=shown);trailing.forEach(s=>s.hidden=shown!==steps.length);next.disabled=shown===steps.length;next.textContent=next.disabled?'Alla steg visas':'Visa nästa steg';counter.textContent=shown+' / '+steps.length;onChange(shown);refresh()}
 next.addEventListener('click',()=>show(shown+1));reset.addEventListener('click',()=>show(1));
 if(opener){opener.textContent=names[0];opener.addEventListener('click',()=>{const open=host.classList.contains('on');show(open?1:0);opener.textContent=open?names[1]:names[0]})}
 else host.addEventListener('toggle',()=>show(host.open?1:0));
 show(0);
}
for(const [id,names] of [['rat-definitions',['Visa första definitionen','Dölj definitionerna']],['rat-arc-defs',['Visa första arcusoperationen','Dölj operationerna']]]){
 const host=document.getElementById(id);stepper(host,[...host.querySelectorAll(':scope > .card')],[],document.querySelector('[data-reveal="'+id+'"]'),()=>{},names);
}
const proof=slides[2].querySelector('.ratio-proof'),proof2=proof.nextElementSibling;
for(const d of [proof,proof2]){if(d?.matches('details')){const steps=[...d.querySelectorAll(':scope > .math-line')],last=steps.at(-1),tail=last?.nextElementSibling;stepper(d,steps,tail?.matches('p')?[tail]:[],null)}}
// Deltrianglarna markeras successivt i samma originalfigur. Inga nya räkneled.
const twoSvg=slides[8].querySelector('figure svg'),qmark=[...twoSvg.querySelectorAll('text')].find(t=>t.textContent==='?');
const questionLayer=svgEl('g',{'data-trig-layer':'question'});qmark.before(questionLayer);questionLayer.append(qmark);
const acd=svgEl('g',{'data-trig-layer':'ACD',class:'after-case'});
acd.append(svgEl('path',{d:arc(80,60,55,Math.PI/2,Math.atan2(180,240),0),fill:'none',stroke:'#087d70','stroke-width':3.5}),foMath(91,113,70,25,[['mo','∠'],['mi','ACD']],'#08766b',16));
const acb=svgEl('g',{'data-trig-layer':'ACB',class:'after-case'});
acb.append(svgEl('path',{d:arc(80,60,106,Math.PI/2,Math.atan2(180,390),0),fill:'none',stroke:'#a85918','stroke-width':3.5}),foMath(111,164,76,25,[['mo','∠'],['mi','ACB']],'#a85918',16));
const atB=svgEl('g',{'data-trig-layer':'CBD',class:'after-case'});
atB.append(svgEl('path',{d:arc(470,240,64,Math.PI,Math.PI+Math.atan2(180,390),1),fill:'none',stroke:'#a85918','stroke-width':3.5}),foMath(361,207,65,25,[['mo','∠'],['mi','CBD']],'#a85918',16));
const atD=svgEl('g',{'data-trig-layer':'BDC',class:'after-case'});
atD.append(svgEl('path',{d:arc(320,240,34,Math.atan2(-180,-240),0,1),fill:'none',stroke:'#087d70','stroke-width':3.5}),foMath(276,178,70,25,[['mo','≈'],['mn','143,1'],['mo','°']],'#08766b',16));
const final=svgEl('g',{'data-trig-layer':'DCB',class:'after-case'});
final.append(svgEl('path',{d:'M 150 102 L 184 78 L 205 78',fill:'none',stroke:'#08766b','stroke-width':1.4}),foMath(205,65,88,26,[['mo','≈'],['mn','12,1'],['mo','°']],'#08766b',18));
twoSvg.append(acd,acb,atB,final,atD);
const markTwo=n=>{acd.toggleAttribute('hidden',n<9);acb.toggleAttribute('hidden',n<4);atB.toggleAttribute('hidden',n<6);final.toggleAttribute('hidden',n<11);atD.toggleAttribute('hidden',n<12);questionLayer.toggleAttribute('hidden',n>=11)};
for(const id of ['answer-tan','answer-cos','answer-hyp','answer-arc','answer-two']){
 const host=document.getElementById(id),chain=host.querySelector('.eq-chain'),tail=chain.nextElementSibling;
 stepper(host,[...chain.querySelectorAll(':scope > .math-line')],tail?.matches('p')?[tail]:[],document.querySelector('[data-reveal="'+id+'"]'),id==='answer-two'?markTwo:()=>{});
}
})();
