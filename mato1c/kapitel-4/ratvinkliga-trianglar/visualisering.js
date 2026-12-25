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
style.textContent+='#pf-ui:not([data-pf-docked]):not([data-pf-footer]){right:24px}.diagram svg text{font-size:24px}[data-role-attempt]{display:grid;grid-template-columns:minmax(0,1fr) minmax(70px,auto);gap:8px;align-items:center;margin:12px 0}[data-role-attempt] select{font:inherit;min-height:44px;max-width:100%}[data-role-attempt] button,[data-role-attempt] p{grid-column:1/-1}.trig-tools select{font:inherit;min-height:44px;max-width:100%}.trig-tools button{min-height:44px}#rat-definitions .math-line{margin:8px 0}[data-title="Två trianglar tillsammans"] .diagram{padding:10px}';
style.textContent+='section.slide{overflow-x:auto}@media(max-width:600px){#answer-two .math-line{font-size:1rem;padding:6px 8px}#answer-two math{max-width:100%;overflow-x:auto}}section:has([data-arc-readout]){overflow-x:auto}section:has([data-arc-readout]) .illustrated-solution,section:has([data-arc-readout]) figure,[data-arc-readout]{min-width:0;max-width:100%}[data-arc-readout] math{display:block;max-width:100%;overflow-x:auto;font-size:clamp(1rem,4vw,1.3rem)}';
document.head.append(style);
function button(label,attrs={}){return element('button',{type:'button',class:'btn',...attrs},label)}
function foMath(x,y,w,h,parts,color='#1d455c',size=22){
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
const factorFraction=mathEl('mfrac');
for(const v of ['3','5']){const r=mathEl('mrow');r.append(mathEl('mn','2'),mathEl('mo','·'),mathEl('mn',v));factorFraction.append(r)}
scaleRow.append(fraction('3','5'),mathEl('mo','='),factorFraction,mathEl('mo','='),scaledFraction,mathEl('mo','='),mathEl('mn','0,6'));scaleMath.append(scaleRow);scaleResult.append(scaleMath);
const scalePrompt=element('p',{'data-focus-reveal':''},'Förutsäg innan du drar: vad händer med längderna, vinklarna och kvoten? Ändra sedan skalfaktorn och förklara varför samma faktor kan förkortas bort.');
const scaleExplanation=element('p',{'data-focus-reveal':''},'Startfrågan gäller skalfaktor 2. Återställ modellen för att återgå till de givna längderna.');
scaleTools.hidden=true;scaleResult.hidden=true;scaleFig.append(scaleTools,scaleResult);recall.append(scalePrompt,scaleExplanation);
function setScale(value){const k=Number(value);if(!Number.isFinite(k)||k<1||k>3)return;scaleRange.value=String(k);scaleSvg.querySelector('[data-trig-triangle="scaled"]')?.remove();scaleSvg.append(scaleTriangle(k,185,180,true));scaleOut.textContent=fmt(k);factorFraction.querySelectorAll('mrow > mn:first-child').forEach(e=>e.textContent=fmt(k));scaledFraction.children[0].textContent=fmt(3*k);scaledFraction.children[1].textContent=fmt(5*k);scaleCaption.textContent=k===2?'De två trianglarna i startfrågan.':'Modellen med en annan skalfaktor.';scaleSvg.setAttribute('aria-label','Rätvinkliga trianglar med sidorna 3, 4, 5 och '+[3*k,4*k,5*k].map(fmt).join(', ')+'.');refresh()}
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
const roleAttempt=element('div',{'data-role-attempt':''}),roleStatus=element('p',{'role':'status'});
const roleSelects={};
for(const [key,name] of [['c','hypotenusa'],['a','motstående katet'],['b','närliggande katet']]){
 const id='role-'+key,sel=element('select',{id});
 sel.append(element('option',{value:''},'Välj sida'),...['a','b','c'].map(v=>element('option',{value:v},v)));
 roleSelects[key]=sel;roleAttempt.append(element('label',{for:id},name+' '),sel);
}
const roleCheck=button('Kontrollera sidnamnen'),roleReveal=button('Visa sidnamnen'),roleRetry=button('Försök igen');
roleAttempt.append(roleCheck,roleReveal,roleRetry,roleStatus);roleFeedback.before(roleAttempt);
let roleAngle='A',rolesShown=false;
const hypText=[...roleSvg.querySelectorAll('text')].find(t=>t.textContent==='c · hypotenusa');hypText.textContent='c';hypText.setAttribute('x','230');hypText.setAttribute('y','90');hypText.setAttribute('text-anchor','middle');hypText.setAttribute('data-role-hypotenuse','');
function showRoles(){rolesShown=true;selectAngle(roleAngle,true)}
roleReveal.addEventListener('click',showRoles);
roleCheck.addEventListener('click',()=>{
 const expect={c:'c',a:roleAngle==='A'?'a':'b',b:roleAngle==='A'?'b':'a'};
 const errors=Object.keys(expect).filter(k=>roleSelects[k].value!==expect[k]);
 if(!errors.length){showRoles();roleStatus.textContent='Rätt. Hypotenusan är c; kateternas namn utgår från den valda vinkeln.'}
 else roleStatus.textContent=errors.includes('c')?'Leta efter 90°-markeringen. Hypotenusan ligger mitt emot den, inte längs en av dess sidor. Försök igen.':'Kateten mitt emot den valda vinkeln rör inte vid den. Den närliggande kateten rör vid vinkeln. Försök igen.';
});
roleRetry.addEventListener('click',()=>selectAngle(roleAngle));
const theta=Math.atan2(225,350);
function selectAngle(v,keep=false){
 roleAngle=v;if(!keep){rolesShown=false;roleStatus.textContent='Välj sidor innan du visar namnen.';Object.values(roleSelects).forEach(e=>e.value='')}
 hypText.textContent=rolesShown?'c · hypotenusa':'c';
 const atA=v==='A';roleSvg.querySelector('[data-trig-role-layer]')?.remove();
 const g=svgEl('g',{'data-trig-role-layer':v,class:'after-case'});
 const mark=atA?arc(88,268,46,0,-theta,0):arc(438,43,46,Math.PI/2,Math.PI-theta,1);
 g.append(svgEl('path',{d:mark,class:'angle-mark','data-trig-active-angle':v}),foMath(atA?134:398,atA?239:77,28,25,[['mi','v']],'#08766b'));
 g.append(svgEl('text',{x:259,y:294,'text-anchor':'middle',class:'side','data-trig-role':'b'},'b'+(rolesShown?' · '+(atA?'närliggande':'motstående'):'')),svgEl('text',{x:426,y:196,'text-anchor':'end',class:'side','data-trig-role':'a'},'a'+(rolesShown?' · '+(atA?'motstående':'närliggande'):'')));
 roleSvg.append(g);
 roleSvg.setAttribute('aria-label','Rätvinklig triangel med vinkeln v vid '+v+', sidor a, b, c och rät vinkel vid C.');
 roleQuestion.textContent=atA?roleOriginal:'För vinkeln v: Om vi känner a och söker b – vilken kvot kopplar ihop just de två kateterna?';
 roleFeedback.open=false;roleButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.trigAngle===v)));refresh();
}
roleButtons.forEach(b=>b.addEventListener('click',()=>selectAngle(b.dataset.trigAngle)));selectAngle('A');
// A highlighted numerator/denominator always refers to the same sides in the figure.
const colors={num:'#a34a24',den:'#146b87'};
const mm=body=>'<math xmlns="'+M+'" display="block"><mrow>'+body+'</mrow></math>';
const mi=x=>'<mi>'+x+'</mi>',mn=x=>'<mn>'+x+'</mn>',mo=x=>'<mo>'+x+'</mo>';
const mf=(a,b)=>'<mfrac><mrow>'+a+'</mrow><mrow>'+b+'</mrow></mfrac>';
const fn=(f,v)=>mi(f)+mo('⁡')+v;
function html(tag,attrs,body){const e=element(tag,attrs);e.innerHTML=body;return e}
function triangleSides(figure){
 const svg=figure.querySelector('svg'),path=svg.querySelector('path');
 const xy=path.getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number);
 return {svg,points:{a:[xy[2],xy[3],xy[4],xy[5]],b:[xy[0],xy[1],xy[2],xy[3]],c:[xy[4],xy[5],xy[0],xy[1]]}};
}
function markSides(figure,num,den){
 const {svg,points}=triangleSides(figure);svg.querySelector('[data-ratio-highlight]')?.remove();
 const g=svgEl('g',{'data-ratio-highlight':'','pointer-events':'none'});
 for(const [role,key] of [['num',num],['den',den]])if(key){const [x1,y1,x2,y2]=points[key];g.append(svgEl('line',{x1,y1,x2,y2,stroke:colors[role],'stroke-width':6,'stroke-dasharray':role==='den'?'9 5':'none','data-ratio-side':key}))}
 // Put the highlights behind typeset labels.
 svg.insertBefore(g,svg.children[1]);
}
const defFigure=slides[2].querySelector('[data-right-triangle]'),defCards=[...document.querySelectorAll('#rat-definitions > .card')];
const definitionSides=[['a','c'],['b','c'],['a','b']];
const defTools=element('div',{class:'trig-tools','data-focus-exclude':'','aria-label':'Markera en definition'});
defCards.forEach((card,i)=>{const b=button(['Markera sinus','Markera cosinus','Markera tangens'][i],{'data-trig-function':['sin','cos','tan'][i]});b.addEventListener('click',()=>markDefinition(i+1));defTools.append(b)});
const defStatus=element('p',{'data-ratio-status':''});document.getElementById('rat-definitions').after(defTools,defStatus);defTools.hidden=true;
function markDefinition(n){
 const host=document.getElementById('rat-definitions');defTools.hidden=!host.classList.contains('on');
 if(!n){markSides(defFigure);defStatus.textContent='';return}
 const [num,den]=definitionSides[n-1];markSides(defFigure,num,den);
 defCards.forEach((c,i)=>{const f=c.querySelector('mfrac');f.children[0].style.color=i===n-1?colors.num:'';f.children[1].style.color=i===n-1?colors.den:''});
 defStatus.textContent='Täljare: '+num+' (heldragen). Nämnare: '+den+' (streckad).';
 defTools.querySelectorAll('button').forEach((b,i)=>{b.hidden=defCards[i].hidden;b.setAttribute('aria-pressed',String(i===n-1))});
 refresh();
}
const complement=html('details',{id:'rat-komplement','data-reasoning':'proof'},'<summary>Bevis: sinus och cosinus för komplementvinklar · fördjupning</summary><p>De spetsiga vinklarna har summan 90°. Samma katet är motstående till den ena vinkeln och närliggande till den andra.</p>'+mm(fn('sin',mi('v'))+mo('=')+mf(mi('a'),mi('c'))+mo('=')+fn('cos',mn('90°')+mo('−')+mi('v')))+'<p>Villkor: v är spetsig. Byt markerad vinkel i samma triangel och följ sidan a.</p>');
const compButton=button('Byt till komplementvinkeln',{'data-complement-swap':''});complement.append(compButton);document.getElementById('rat-tangens').after(complement);
let complementSwapped=false;
function compRender(){
 const svg=defFigure.querySelector('svg');svg.querySelector('[data-complement-angle]')?.remove();
 const originalArc=svg.querySelectorAll(':scope > path')[2];if(originalArc)originalArc.style.opacity=complementSwapped?'.25':'1';
 if(complementSwapped){const {points}=triangleSides(defFigure),[bx,base,,top]=points.a,theta=Math.atan2(base-top,points.b[2]-points.b[0]);
 const g=svgEl('g',{'data-complement-angle':''});g.append(svgEl('path',{d:arc(bx,top,32,Math.PI/2,Math.PI-theta,1),fill:'none',stroke:'#08766b','stroke-width':3}),foMath(bx-102,top+36,90,30,[['mn','90°'],['mo','−'],['mi','v']]));svg.append(g);
 }
 markSides(defFigure,'a','c');compButton.textContent=complementSwapped?'Återgå till vinkeln v':'Byt till komplementvinkeln';refresh();
}
compButton.addEventListener('click',()=>{complementSwapped=!complementSwapped;compRender()});
complement.addEventListener('toggle',()=>{if(!complement.open){complementSwapped=false;compRender();markDefinition([...defCards].filter(c=>!c.hidden).length)}});
// Method choice precedes the worked solutions; a wrong choice explains the side mismatch.
const exampleSpecs={
 'answer-tan':{i:3,f:'tan',num:'a',den:'b',a:'motstående katet',b:'närliggande katet',v:'36°',d:'9,0',check:'36° är mindre än 45°, så motstående katet ska vara kortare än 9,0 cm.'},
 'answer-cos':{i:4,f:'cos',num:'b',den:'c',a:'närliggande katet',b:'hypotenusa',v:'52°',d:'14',check:'En katet är kortare än hypotenusan: svaret ska ligga mellan 0 och 14 cm.'},
 'answer-hyp':{i:5,f:'sin',num:'a',den:'c',a:'motstående katet',b:'hypotenusa',v:'35°',d:'8,0',check:'Hypotenusan är längst: svaret ska vara större än 8,0 dm.'},
 'answer-arc':{i:7,f:'cos',num:'b',den:'c',a:'närliggande katet',b:'hypotenusa',check:'12 är kortare än 20. Kvoten är mellan 0 och 1 och vinkeln ska vara spetsig.'}
};
for(const [id,q] of Object.entries(exampleSpecs)){
 const slide=slides[q.i],host=document.getElementById(id),opener=slide.querySelector('[data-reveal="'+id+'"]');
 const tools=element('div',{class:'trig-tools','data-function-choice':'','data-focus-exclude':''}),status=element('p',{'role':'status'});
 const hint=element('p',{},'Vilka sidor känner du och vilken söker du? Välj sinus, cosinus eller tangens.');
 for(const f of ['sin','cos','tan']){const b=button(f,{'data-choose-function':f});b.addEventListener('click',()=>{
 tools.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 status.textContent=f===q.f?'Rätt: '+q.a+' och '+q.b+'. Läs definitionen innan du sätter in värdena.':'Den kvoten använder en annan sidkombination. Här behöver du '+q.a+' och '+q.b+'. Identifiera sidorna igen.';
 markSides(slide.querySelector('figure'),q.num,q.den);refresh();
 });tools.append(b)}
 opener.before(tools,status);
 if(id!=='answer-arc'){
 const chain=host.querySelector('.eq-chain');
 chain.prepend(html('div',{class:'math-line'},mm(fn(q.f,mi('v'))+mo('=')+mf('<mtext>'+q.a+'</mtext>','<mtext>'+q.b+'</mtext>'))));
 }
 const final=host.querySelector('.eq-chain').nextElementSibling;final.after(element('p',{'data-example-check':''},'Rimlighetskontroll: '+q.check));
}
function markExample(id,n){const q=exampleSpecs[id];if(q)markSides(slides[q.i].querySelector('figure'),n?q.num:null,n?q.den:null)}
// One controllable triangle connects forward and inverse operations, in degrees.
const arcFigure=slides[6].querySelector('figure'),arcSvg=arcFigure.querySelector('svg');
const arcTools=element('div',{class:'trig-tools','data-focus-exclude':''});
const arcRange=element('input',{id:'trig-arc-angle',type:'range',min:10,max:80,step:1,value:42});
const arcFunction=element('select',{id:'trig-arc-function'});for(const f of ['sin','cos','tan'])arcFunction.append(element('option',{value:f},f));
const arcDirection=button('Visa kvot → vinkel',{'data-arc-direction':''}),arcReset=button('Återställ',{'data-arc-reset':''});
arcTools.append(element('label',{for:'trig-arc-angle'},'Vinkel'),arcRange,element('label',{for:'trig-arc-function'},'Funktion'),arcFunction,arcDirection,arcReset);
const arcReadout=element('div',{'data-arc-readout':'','aria-live':'polite'});arcFigure.append(element('p',{},'Förutsäg: ökar eller minskar kvoten när vinkeln ökar? Dra sedan i reglaget.'),arcTools,arcReadout);
let inverse=false;
function renderArc(){
 const deg=Number(arcRange.value),r=deg*Math.PI/180,c=10,a=c*Math.sin(r),b=c*Math.cos(r),f=arcFunction.value,val=f==='sin'?a/c:f==='cos'?b/c:a/b;
 const base=260,ax=60,bx=ax+b*23,top=base-a*23;
 arcSvg.replaceChildren();arcSvg.setAttribute('viewBox','-50 0 500 320');
 arcSvg.append(svgEl('path',{d:`M ${ax} ${base} L ${bx} ${base} L ${bx} ${top} Z`,class:'triangle-outline'}),svgEl('path',{d:`M ${bx-12} ${base} v -12 h 12`,fill:'none',stroke:'#17384b','stroke-width':2}),svgEl('path',{d:arc(ax,base,32,0,-r,0),class:'angle-mark'}));
 arcSvg.append(foMath((ax+bx)/2-65,base+8,130,34,[['mi','b'],['mo','≈'],['mn',fmt(b)]]),foMath(bx+4,(base+top)/2-16,130,34,[['mi','a'],['mo','≈'],['mn',fmt(a)]]),foMath((ax+bx)/2-70*Math.sin(r)-65,(base+top)/2-70*Math.cos(r)-16,130,34,[['mi','c'],['mo','='],['mn','10']]),foMath(ax+32,base-38,70,30,[['mn',String(deg)],['mo','°']]));
 const [num,den]=definitionSides[['sin','cos','tan'].indexOf(f)];markSides(arcFigure,num,den);
 arcSvg.setAttribute('aria-label','Samma rätvinkliga triangel: v='+deg+' grader, c=10, a≈'+fmt(a)+', b≈'+fmt(b)+'.');
 const exactRatio=mf(mi(num),mi(den));arcReadout.innerHTML=mm(inverse?mi('v')+mo('=')+fn('arc'+f,mo('(')+exactRatio+mo(')'))+mo('=')+mn(deg+'°'):fn(f,mn(deg+'°'))+mo('=')+exactRatio+mo('≈')+mn(fmt(val)));
 arcDirection.textContent=inverse?'Visa vinkel → kvot':'Visa kvot → vinkel';arcDirection.setAttribute('aria-pressed',String(inverse));refresh();
}
arcRange.addEventListener('input',renderArc);arcFunction.addEventListener('change',renderArc);arcDirection.addEventListener('click',()=>{inverse=!inverse;renderArc()});arcReset.addEventListener('click',()=>{arcRange.value=42;arcFunction.value='sin';inverse=false;renderArc()});renderArc();
arcFigure.append(element('p',{},'Längderna visas avrundade. Arcus använder kvoten från den oförändrade geometrin. sin går från vinkel till kvot; arcsin går tillbaka till vinkeln. Räknarens sin⁻¹ betyder arcsin, inte 1/sin. Välj DEG. Kontrollera: sin 30° ska bli 0,5.'));
// Isolate without moving any original vertex; the full diagram can always be restored.
const twoFigure=slides[8].querySelector('figure'),twoOriginal=twoFigure.querySelectorAll('.triangle-outline');
const viewTools=element('div',{class:'trig-tools','data-focus-exclude':''}),viewStatus=element('p',{'data-two-view-status':'','role':'status'});
for(const [key,label] of [['whole','Hela figuren'],['large','Stora ACB'],['small','Mindre ACD'],['difference','Vinkelskillnaden vid C']]){
 const b=button(label,{'data-two-view':key});b.addEventListener('click',()=>setTwoView(key));viewTools.append(b)
}
twoFigure.append(viewTools,viewStatus);
function setTwoView(key){
 const svg=twoFigure.querySelector('svg');svg.querySelector('[data-two-isolation]')?.remove();
 twoOriginal.forEach(p=>p.style.opacity=key==='whole'?'1':'.18');
 const g=svgEl('g',{'data-two-isolation':key,'pointer-events':'none'});
 const path=key==='large'?'M80 60V240H470Z':key==='small'?'M80 60V240H320Z':key==='difference'?'M80 60L320 240H470Z':null;
 if(path)g.append(svgEl('path',{d:path,fill:'#146b8715',stroke:'#146b87','stroke-width':4}));
 if(key==='difference')g.append(svgEl('path',{d:'M80 60 L152.64 93.52 A80 80 0 0 1 144 108 Z',fill:'#a34a2450',stroke:'#a34a24','stroke-width':2}));
 svg.insertBefore(g,svg.firstChild);
 viewStatus.textContent={whole:'Alla punkter ligger kvar. Den räta vinkeln är vid A.',large:'ACB: börja med AB = AD + DB. Pythagoras ger CB, sedan kan cosinus användas.',small:'ACD: samma höjd AC, men basen är bara AD. Beräkna CD och därefter vinkeln ACD.',difference:'Vid C: hela vinkeln ACB består av ACD och DCB. Ta bort ACD; då återstår DCB.'}[key];
 viewTools.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.twoView===key)));refresh();
}
// Varje beräkningsled är samma befintliga DOM-element; tidigare led förblir synliga.
function stepper(host,steps,trailing,opener,onChange=()=>{},names=['Visa första steget','Dölj lösningen']){
 if(!steps.length)return;
 const tools=element('div',{class:'trig-tools','data-trig-step-tools':'','data-focus-exclude':''});
 const next=button('Visa nästa steg',{'data-trig-next':'',class:'btn primary'}),reset=button('Börja om',{'data-trig-reset':''}),counter=element('output',{'aria-live':'polite','data-trig-count':''});
 tools.append(next,reset,counter);
 const first=steps[0];if(first.parentElement.matches('.eq-chain'))first.parentElement.before(tools);else first.parentElement.insertBefore(tools,first);
 steps.forEach((s,i)=>{s.setAttribute('data-trig-step',String(i+1));s.setAttribute('data-focus-reveal','')});
 trailing=[...trailing,...trailing.flatMap(s=>s.nextElementSibling?.matches('[data-example-check]')?[s.nextElementSibling]:[])];
 trailing.forEach(s=>{s.setAttribute('data-trig-final','');s.setAttribute('data-focus-reveal','')});
 let shown=0;
 function show(n){shown=Math.max(0,Math.min(steps.length,n));steps.forEach((s,i)=>s.hidden=i>=shown);trailing.forEach(s=>s.hidden=shown!==steps.length);next.disabled=shown===steps.length;next.textContent=next.disabled?'Alla steg visas':'Visa nästa steg';counter.textContent=shown+' / '+steps.length;onChange(shown);refresh()}
 next.addEventListener('click',()=>show(shown+1));reset.addEventListener('click',()=>show(1));
 if(opener){opener.textContent=names[0];opener.addEventListener('click',()=>{const open=host.classList.contains('on');show(open?1:0);opener.textContent=open?names[1]:names[0]})}
 else host.addEventListener('toggle',()=>show(host.open?1:0));
 show(0);
}
for(const [id,names] of [['rat-definitions',['Visa första definitionen','Dölj definitionerna']],['rat-arc-defs',['Visa första arcusoperationen','Dölj operationerna']]]){
 const host=document.getElementById(id);stepper(host,[...host.querySelectorAll(':scope > .card')],[],document.querySelector('[data-reveal="'+id+'"]'),n=>{if(id==='rat-definitions')markDefinition(n)},names);
}
const proof=slides[2].querySelector('.ratio-proof'),proof2=proof.nextElementSibling;
for(const d of [proof,proof2]){if(d?.matches('details')){const steps=[...d.querySelectorAll(':scope > .math-line')],last=steps.at(-1),tail=last?.nextElementSibling;stepper(d,steps,tail?.matches('p')?[tail]:[],null)}}
// Deltrianglarna markeras successivt i samma originalfigur. Inga nya räkneled.
const twoSvg=slides[8].querySelector('figure svg'),qmark=[...twoSvg.querySelectorAll('text')].find(t=>t.textContent==='?');
const questionLayer=svgEl('g',{'data-trig-layer':'question'});qmark.before(questionLayer);questionLayer.append(qmark);
const acd=svgEl('g',{'data-trig-layer':'ACD',class:'after-case'});
acd.append(svgEl('path',{d:arc(80,60,55,Math.PI/2,Math.atan2(180,240),0),fill:'none',stroke:'#087d70','stroke-width':3.5}),foMath(91,113,70,25,[['mo','∠'],['mi','ACD']],'#08766b',22));
const acb=svgEl('g',{'data-trig-layer':'ACB',class:'after-case'});
acb.append(svgEl('path',{d:arc(80,60,106,Math.PI/2,Math.atan2(180,390),0),fill:'none',stroke:'#a85918','stroke-width':3.5}),foMath(111,164,76,25,[['mo','∠'],['mi','ACB']],'#a85918',22));
const atB=svgEl('g',{'data-trig-layer':'CBD',class:'after-case'});
atB.append(svgEl('path',{d:arc(470,240,64,Math.PI,Math.PI+Math.atan2(180,390),1),fill:'none',stroke:'#a85918','stroke-width':3.5}),foMath(361,207,65,25,[['mo','∠'],['mi','CBD']],'#a85918',22));
const atD=svgEl('g',{'data-trig-layer':'BDC',class:'after-case'});
atD.append(svgEl('path',{d:arc(320,240,34,Math.atan2(-180,-240),0,1),fill:'none',stroke:'#087d70','stroke-width':3.5}),foMath(266,172,100,34,[['mo','≈'],['mn','143,1'],['mo','°']],'#08766b',22));
const final=svgEl('g',{'data-trig-layer':'DCB',class:'after-case'});
final.append(svgEl('path',{d:'M 150 102 L 184 78 L 205 78',fill:'none',stroke:'#08766b','stroke-width':1.4}),foMath(205,60,100,34,[['mo','≈'],['mn','12,1'],['mo','°']],'#08766b',18));
twoSvg.append(acd,acb,atB,final,atD);
const markTwo=n=>{setTwoView(n===0?'whole':n<8?'large':n<11?'small':n===11?'difference':'whole');acd.toggleAttribute('hidden',n<9);acb.toggleAttribute('hidden',n<4);atB.toggleAttribute('hidden',n<6);final.toggleAttribute('hidden',n<11);atD.toggleAttribute('hidden',n<12);questionLayer.toggleAttribute('hidden',n>=11)};
for(const id of ['answer-tan','answer-cos','answer-hyp','answer-arc','answer-two']){
 const host=document.getElementById(id),chain=host.querySelector('.eq-chain'),tail=chain.nextElementSibling;
 stepper(host,[...chain.querySelectorAll(':scope > .math-line')],tail?.matches('p')?[tail]:[],document.querySelector('[data-reveal="'+id+'"]'),id==='answer-two'?markTwo:n=>markExample(id,n));
}
})();
