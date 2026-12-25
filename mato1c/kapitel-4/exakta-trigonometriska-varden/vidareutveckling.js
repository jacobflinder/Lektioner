(()=>{
'use strict';
const slides=[...document.querySelectorAll('main .slide')],NS='http://www.w3.org/2000/svg',XHTML='http://www.w3.org/1999/xhtml';
const refresh=()=>window.PedagogicalFocus?.refresh();
const el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e};
const btn=(text,fn)=>{const b=el('button',text);b.type='button';b.className='btn';b.onclick=fn;return b};
const math=s=>'<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+s+'</math>';
const mi=s=>'<mi>'+s+'</mi>',mn=s=>'<mn>'+s+'</mn>',mo=s=>'<mo>'+s+'</mo>',sqrt=s=>'<msqrt>'+s+'</msqrt>',frac=(a,b)=>'<mfrac>'+a+b+'</mfrac>';
const svgEl=(tag,attrs={})=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e};
const line=(x1,y1,x2,y2,stroke='#17384b',width=3,dash='')=>svgEl('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash});
function label(svg,x,y,w,s){
 const f=svgEl('foreignObject',{x,y,width:w,height:42,'pointer-events':'none'}),d=document.createElementNS(XHTML,'div');
 d.setAttribute('style','font: 600 22px/1.5 system-ui;color:#17384b;text-align:center;white-space:nowrap');d.innerHTML='<math xmlns="http://www.w3.org/1998/Math/MathML">'+s+'</math>';f.append(d);svg.append(f);
}
function typesetLabels(svg){
 for(const t of [...svg.querySelectorAll('text')]){
  const value=t.textContent.trim(),x=Number(t.getAttribute('x')),y=Number(t.getAttribute('y'));
  if(!Number.isFinite(x)||!Number.isFinite(y))continue;
  const content=value==='√2'?sqrt(mn('2')):value==='√3'?sqrt(mn('3')):/^[0-9]+°?$/.test(value)?mn(value):value==='12 cm'?mn('12')+'<mspace width="0.2em"/>'+mi('cm'):mi(value);
  const width=value.length>3?92:68,view=svg.viewBox.baseVal.width||520;
  label(svg,Math.max(0,Math.min(view-width,x-width/2+8)),Math.max(0,y-27),width,content);t.remove();
 }
}
for(const svg of document.querySelectorAll('main .slide svg'))typesetLabels(svg);
function tools(){const d=el('div');d.className='exact-tools';return d}
const style=el('style');style.textContent='.exact-tools{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.exact-tools button,.exact-tools select{min-height:44px}.exact-stage{padding:10px;border-left:4px solid #08766b}.exact-stage svg{width:100%;max-width:520px;display:block}.exact-step[hidden]{display:none!important}#exact-table td{cursor:pointer}#exact-table td:focus-visible{outline:3px solid #126c9a}.exact-tools select{font:inherit;max-width:100%}.exact-stage math{max-width:100%}';document.head.append(style);
function staged(svg,frames){
 const box=tools(),status=el('p');status.setAttribute('role','status');let n=0;
 const back=btn('Föregående konstruktionssteg',()=>{n--;render()}),next=btn('Nästa konstruktionssteg',()=>{n++;render()}),reset=btn('Återställ konstruktionen',()=>{n=0;render()});
 function render(){svg.innerHTML=frames[n].svg;typesetLabels(svg);status.textContent=frames[n].text;next.disabled=n===frames.length-1;back.disabled=n===0;refresh()}
 box.append(back,next,reset);svg.after(box,status);render();
}
const square='<path d="M99 288H356V31H99Z" fill="none" stroke="#17384b" stroke-width="3"/><text x="210" y="315">1</text><text x="60" y="160">1</text>';
const diag='<path d="M356 288L99 31" stroke="#08766b" stroke-width="4"/>';
const svg45=slides[1].querySelector('svg'),original45=svg45.innerHTML;
staged(svg45,[{svg:square,text:'Kvadraten har sidan 1. Valet förenklar beräkningen av sidornas förhållanden.'},{svg:square+diag,text:'Diagonalen delar kvadraten i två rätvinkliga trianglar.'},{svg:original45,text:'Kateterna är lika långa. De två spetsiga vinklarna är lika och har summan 90°, alltså 45° var. Beräkna d med Pythagoras.'}]);
const svg60=slides[3].querySelector('svg');svg60.setAttribute('viewBox','0 0 520 390');
const equi='<path d="M83 338H443L263 26Z" fill="none" stroke="#17384b" stroke-width="3"/><text x="138" y="180">2</text><text x="370" y="180">2</text><text x="250" y="370">2</text>';
const height='<path d="M263 26V338" stroke="#08766b" stroke-width="3" stroke-dasharray="6 4"/><path d="M263 318H283V338" fill="none" stroke="#17384b"/>';
staged(svg60,[{svg:equi,text:'Tre lika sidor ger tre lika vinklar. Vinkelsumman 180° ger 60° i varje hörn.'},{svg:equi+height,text:'Dra höjden vinkelrätt mot basen. Varför delar den basen och toppvinkeln lika?'},{svg:equi+height+'<text x="170" y="365">1</text><text x="340" y="365">1</text><text x="276" y="180">h</text><text x="270" y="88">30°</text><text x="100" y="325">60°</text>',text:'De kongruenta halvorna har bas 1 och toppvinkel 30°. Bestäm höjden med Pythagoras.'}]);
const proof=el('details');proof.id='exact-height-proof';proof.dataset.reasoning='proof';proof.innerHTML='<summary>Bevis för att höjden halverar basen och toppvinkeln</summary><p>De två deltrianglarna är rätvinkliga. De har lika hypotenusor (2) och samma höjd h. Pythagoras ger samma kvadrat på den återstående kateten i båda, alltså lika positiva basdelar. Basen är 2, så vardera delen är 1. Trianglarna har därmed tre par lika sidor och är kongruenta. Toppvinklarna är därför lika och delar 60° i två vinklar på 30°.</p>';slides[3].append(proof);
for(const id of ['pyt-45','values-45','pyt-60','tan-exact','triangle-exact']){
 const host=document.getElementById(id),rows=[...host.querySelectorAll('.eq-chain > .math-line')];if(!rows.length)continue;
 const box=tools();let n=1;const update=()=>{rows.forEach((r,i)=>{r.hidden=i>=n;r.classList.add('exact-step')});next.disabled=n===rows.length;refresh()};
 const next=btn('Visa nästa beräkningsled',()=>{n++;update()}),reset=btn('Börja om beräkningen',()=>{n=1;update()});
 box.append(next,reset);host.prepend(box);document.querySelector('[data-reveal="'+id+'"]').addEventListener('click',()=>{n=1;update()});update();
}
// Draw a geometrically proportional triangle with the selected reference angle.
function triangle(angle,fn){
 const svg=svgEl('svg',{viewBox:'0 0 500 340',role:'img','aria-label':'Rätvinklig triangel med markerad vinkel '+angle+' grader och sidor för '+fn});
 const base=angle===45?205:305,high=angle===45?205:base/Math.sqrt(3),ax=(500-base)/2-12,bx=ax+base,y=270,top=y-high;
 const sides={base:[ax,y,bx,y],height:[bx,y,bx,top],hyp:[ax,y,bx,top]};
 svg.append(line(...sides.base),line(...sides.height),line(...sides.hyp),svgEl('path',{d:`M${bx-18} ${y}v-18h18`,fill:'none',stroke:'#17384b','stroke-width':2}));
 const atBase=angle!==60,opp=atBase?'height':'base',adj=atBase?'base':'height';
 for(const [side,color,dash] of [[fn==='cos'?adj:opp,'#a34a24',''],[fn==='tan'?adj:'hyp','#126c9a','8 5']])svg.append(line(...sides[side],color,6,dash));
 const rad=angle*Math.PI/180;
 const arc=atBase?`M${ax+40} ${y} A40 40 0 0 0 ${ax+40*Math.cos(rad)} ${y-40*Math.sin(rad)}`:`M${bx} ${top+40} A40 40 0 0 1 ${bx-40*Math.sin(rad)} ${top+40*Math.cos(rad)}`;
 svg.append(svgEl('path',{d:arc,fill:'none',stroke:'#08766b','stroke-width':4}));
 label(svg,atBase?ax+38:bx-100,atBase?y-54:top+35,66,mn(angle+'°'));
 label(svg,ax+base/2-35,y+7,70,angle===45?mn('1'):sqrt(mn('3')));
 label(svg,bx+4,(y+top)/2-18,54,mn('1'));
 label(svg,ax+base/2-65,(y+top)/2-46,65,angle===45?sqrt(mn('2')):mn('2'));
 return svg;
}
function markRatio(figure,angle,fn){
 const svg=figure.querySelector('svg');svg.querySelectorAll('[data-exact-mark]').forEach(e=>e.remove());
 const baseAngle=Number(figure.dataset.angle||30),r=baseAngle*Math.PI/180,w=Math.min(355,235/Math.tan(r)),ax=Math.max(58,(520-w)/2-25),bx=ax+w,y=290,top=y-w*Math.tan(r);
 const sides={a:[bx,y,bx,top],b:[ax,y,bx,y],c:[ax,y,bx,top]},opposite=angle===baseAngle?'a':'b',adjacent=opposite==='a'?'b':'a';
 for(const [key,color,dash] of [[fn==='cos'?adjacent:opposite,'#a34a24',''],[fn==='tan'?adjacent:'c','#126c9a','8 5']]){
  const e=line(...sides[key],color,6,dash);e.dataset.exactMark=key;svg.append(e)
 }
 const status=figure.querySelector('[data-exact-status]');if(status)status.textContent='Vald vinkel '+angle+'°. Heldragen markering visar täljaren och streckad markering visar nämnaren.';
 refresh();
}
const fig=slides[4].querySelector('figure'),angleTools=tools(),role=el('p');role.dataset.exactStatus='';role.setAttribute('role','status');let selectedAngle=30;
function selectAngle(v){
 selectedAngle=v;const svg=fig.querySelector('svg');svg.querySelectorAll('[data-selected-angle]').forEach(x=>x.remove());
 const r=Math.PI/6,w=Math.min(355,235/Math.tan(r)),ax=Math.max(58,(520-w)/2-25),bx=ax+w,y=290,top=y-w*Math.tan(r);
 const arc=v===30?`M${ax+43} ${y} A43 43 0 0 0 ${ax+43*Math.cos(r)} ${y-43*Math.sin(r)}`:`M${bx} ${top+43} A43 43 0 0 1 ${bx-43*Math.sin(Math.PI/3)} ${top+43*Math.cos(Math.PI/3)}`;
 const mark=svgEl('path',{d:arc,fill:'none',stroke:'#08766b','stroke-width':5,'data-selected-angle':''});svg.append(mark);
 svg.querySelectorAll(':scope > path').forEach(p=>{if(p!==mark&&p.getAttribute('stroke')==='#087d70')p.style.opacity=v===30?'1':'.2'});
 angleTools.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent==='Vinkel '+v+'°')));
 role.textContent=v===30?'30° har motstående katet 1 och närliggande katet √3. Hypotenusan är 2.':'60° har motstående katet √3 och närliggande katet 1. Hypotenusan är 2.';
 if(fig.dataset.lastFunction)markRatio(fig,v,fig.dataset.lastFunction);refresh();
}
for(const v of [30,60])angleTools.append(btn('Vinkel '+v+'°',()=>selectAngle(v)));fig.append(angleTools,role);selectAngle(30);
for(const idx of [2,4,5,8]){
 const f=slides[idx].querySelector('figure[data-right-triangle]');if(!f)continue;
 const box=tools(),status=el('p');status.dataset.exactStatus='';status.setAttribute('role','status');
 for(const fn of ['sin','cos','tan'])box.append(btn('Markera sidor för '+fn,()=>{f.dataset.lastFunction=fn;markRatio(f,idx===4?selectedAngle:Number(f.dataset.angle),fn)}));
 f.append(box,status);
}
const rootNote=el('details');rootNote.id='exact-root-proof';rootNote.dataset.reasoning='derivation';rootNote.innerHTML='<summary>Härledning med multiplikation med 1</summary><p>Förlängning ändrar inte värdet, eftersom √2/√2 = 1. Roten √2 är positiv och har kvadraten 2.</p>'+math(frac(mn('1'),sqrt(mn('2')))+mo('·')+frac(sqrt(mn('2')),sqrt(mn('2')))+mo('=')+frac(sqrt(mn('2')),mn('2')))+math(sqrt(mn('2'))+mo('·')+sqrt(mn('2'))+mo('=')+'<msup><mrow>'+sqrt(mn('2'))+'</mrow>'+mn('2')+'</msup>'+mo('=')+mn('2'));slides[7].append(rootNote);
const endpoint=slides[6].querySelector('.endpoint-hint'),svg=endpoint.querySelector('svg');svg.setAttribute('viewBox','0 0 400 300');
function radiusFigure(target,d){
 target.replaceChildren();const r=d*Math.PI/180,x=70+200*Math.cos(r),y=240-200*Math.sin(r);
 target.append(line(70,20,70,240,'#647d89',2),line(70,240,300,240,'#647d89',2),line(70,240,x,y),line(70,240,x,240,'#126c9a',6),line(x,240,x,y,'#a34a24',5,'7 3'),svgEl('circle',{cx:x,cy:y,r:5,fill:'#17384b'}));
 label(target,5,250,70,mn(d+'°'));label(target,180,82,85,mn('1'));label(target,105,252,95,mi('cos'));label(target,2,112,65,mi('sin'));
}
const range=el('input');range.type='range';range.min=0;range.max=90;range.value=0;range.setAttribute('aria-label','Rotera radien från 0 till 90 grader');const output=el('p');
function rotate(){const d=Number(range.value),r=d*Math.PI/180;radiusFigure(svg,d);const fmt=x=>(Math.abs(x)<1e-10?0:x).toFixed(3).replace('.',',');output.textContent='Vinkel '+d+'°. cos ≈ '+fmt(Math.cos(r))+', sin ≈ '+fmt(Math.sin(r))+'. Vågrät projektion är cosinus och lodrät projektion är sinus.';refresh()}
range.oninput=rotate;endpoint.append(range,output);rotate();
const table=document.getElementById('exact-table'),cells=[...table.querySelectorAll('td')],tableTools=tools(),why=el('div');why.className='exact-stage';why.hidden=true;
const show=indices=>{table.classList.remove('show-answer');for(const i of indices)cells[i].querySelector('.teacher-answer').style.visibility='visible';refresh()};
const reset=()=>{table.classList.remove('show-answer');cells.forEach(c=>c.querySelector('.teacher-answer').style.visibility='');why.hidden=true;refresh()};
const selection=el('select');selection.setAttribute('aria-label','Välj tabellvärde');const angles=[0,30,45,60,90],funcs=['sin','cos','tan'];
cells.forEach((c,i)=>{const o=el('option',funcs[i%3]+' '+angles[Math.floor(i/3)]+'°');o.value=i;selection.append(o);c.tabIndex=0;c.setAttribute('aria-label',o.textContent+' – visa värdet');c.onclick=()=>{selection.value=i;show([i])};c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();c.click()}}});
function explain(){
 const i=Number(selection.value),a=angles[Math.floor(i/3)],f=funcs[i%3];why.replaceChildren();
 const p=el('p',a===0||a===90?'Radien har längden 1. Den vågräta projektionen ger cosinus och den lodräta ger sinus.': 'Läs kvoten för '+f+' ur triangeln. Heldragen markering visar täljaren och streckad markering visar nämnaren.');
 why.append(p);
 if(a===0||a===90){const s=svgEl('svg',{viewBox:'0 0 400 300',role:'img','aria-label':'Radie och projektioner vid '+a+' grader'});radiusFigure(s,a);why.append(s)}
 else why.append(triangle(a,f));
 if(a===90&&f==='tan')why.append(el('p','Cosinus är 0. Om 1/0 vore ett tal q skulle 0·q vara 1. Produkten 0·q är alltid 0, så tangens är inte definierad.'));
 else if(f==='tan')why.append(el('p','Tangens är sinus delat med cosinus. För en triangel förkortas den gemensamma hypotenusan.'));
 const number=n=>n===2?sqrt(mn('2')):n===3?sqrt(mn('3')):mn(String(n));
 const sides=a===45?[mn('1'),mn('1'),number(2)]:a===30?[mn('1'),number(3),mn('2')]:a===60?[number(3),mn('1'),mn('2')]:null;
 const answer=cells[i].querySelector('math')?.firstElementChild?.outerHTML||'';
 const finish=answer?mo('=')+answer:'';
 const lhs=mi(f)+mo('⁡')+mn(a+'°')+mo('=');
 if(sides){
  const [op,adj,hyp]=sides,ratio=f==='sin'?frac(op,hyp):f==='cos'?frac(adj,hyp):frac(op,adj);
  const formula=el('div');formula.innerHTML=math(lhs+ratio+finish);why.append(formula);
 }else if(f==='tan'&&a===90){
  const formula=el('div');formula.innerHTML=math(mi('cos')+mo('⁡')+mn('90°')+mo('=')+mn('0'));why.append(formula);
 }else{
  const c=a===0?mn('1'):mn('0'),s=a===0?mn('0'):mn('1');
  const formula=el('div');formula.innerHTML=math(lhs+(f==='tan'?frac(s,c):f==='sin'?s:c)+(f==='tan'?finish:''));why.append(formula);
 }
 why.hidden=false;refresh();
}
tableTools.append(selection,btn('Visa ett värde',()=>show([Number(selection.value)])),btn('Visa en rad',()=>{const r=Math.floor(Number(selection.value)/3);show([3*r,3*r+1,3*r+2])}),btn('Visa en kolumn',()=>{const c=Number(selection.value)%3;show([c,c+3,c+6,c+9,c+12])}),btn('Visa hela tabellen',()=>show(cells.map((_,i)=>i))),btn('Återställ tabellen',reset),btn('Visa varför',explain));
table.after(tableTools,why);selection.onchange=()=>{why.hidden=true};
document.querySelector('[data-table-reveal="exact-table"]').addEventListener('click',()=>{cells.forEach(c=>c.querySelector('.teacher-answer').style.visibility='');why.hidden=true});
const tang=el('details');tang.id='exact-tangent-proof';tang.dataset.reasoning='derivation';tang.innerHTML='<summary>Härledning där hypotenusan försvinner</summary>'+math(frac(frac(mi('a'),mi('c')),frac(mi('b'),mi('c')))+mo('=')+frac(mi('a'),mi('c'))+mo('·')+frac(mi('c'),mi('b'))+mo('=')+frac(mi('a'),mi('b')))+'<p>Vi multiplicerar med det omvända bråket. c är samma positiva hypotenusa och förkortas bort. För 45° är kateterna lika, så tangens är 1.</p>';slides[5].append(tang);
const exercise=el('div');exercise.className='question';exercise.append(el('p','Vilken operation isolerar a i nästa led? Skriv gärna ledet själv först.'));
const choices=tools(),feedback=el('div');feedback.setAttribute('role','status');
const reveal=document.querySelector('[data-reveal="triangle-exact"]');reveal.disabled=true;
for(const [text,correct] of [['Dividera båda leden med 12',false],['Multiplicera båda leden med 12',true],['Addera 12 till båda leden',false]]){
 const choice=btn(text,()=>{
  if(!correct){feedback.textContent='Pröva igen. a är dividerat med 12.';return}
  feedback.innerHTML='<p>Multiplicera båda leden med 12.</p>'+math(mi('a')+mo('=')+mn('12')+mo('·')+frac(mn('1'),mn('2')));
  reveal.disabled=false;choices.querySelectorAll('button').forEach(b=>b.disabled=true);refresh();
 });
 if(correct)choice.dataset.exactAttempt='correct';choices.append(choice);
}
exercise.append(choices,feedback);reveal.before(exercise);
const enrich=el('details');enrich.id='exact-rebuild';enrich.dataset.reasoning='derivation';enrich.innerHTML='<summary>Utmaning – återskapa hela tabellen</summary><p>Rita de två trianglarna med sidorna 1, 1, √2 och 1, √3, 2. Läs sinus och cosinus för 30°, 45° och 60°. Dividera sedan sinus med cosinus för tangens. Lägg till ändlägena från radien med längden 1. Förklara varför tangens 45° är 1 och varför tangens 90° saknar värde. Visa med förlängning att 1/√3 och √3/3 är samma tal.</p>';slides[9].append(enrich);
})();
