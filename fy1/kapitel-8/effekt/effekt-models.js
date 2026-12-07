/* Lektion 8.4: två fysikmodeller, enbart för denna lektion. Ingen nätverkskod. */
(()=>{'use strict';
const {convertMarkup,physical,M:EM,quantityNodes,V,O,N,U,Q,sub:ES,frac,pow,modelProse,controlLabel}=window.Fy1ElectricMath;
const original=window.Fy1Models;
const f=(x,d=2)=>Number(x).toLocaleString('sv-SE',{minimumFractionDigits:d,maximumFractionDigits:d});
const mUnit=u=>'<mspace width="0.17em"/><mtext>'+u+'</mtext>';
const mLine=body=>'<div class="effect-model-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+body+'</math></div>';
function tx(x,y,v,sz=15,col='#244e5c',anchor='middle',weight=650){return `<text x="${x}" y="${y}" fill="${col}" font-family="system-ui" font-size="${sz}" font-weight="${weight}" text-anchor="${anchor}">${v}</text>`}
function svg(w,h,body,label){return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" viewBox="0 0 ${w} ${h}">${convertMarkup(body,w,h)}</svg>`}
function build(root,defs,draw){const init=Object.fromEntries(defs.map(d=>[d.id,d.value]));let s={...init};let visible=false,exploring=false;
root.classList.add('effect-model');root.innerHTML='<div class="model-controls"></div><div class="model-button"><button type="button" class="primary reveal-model">Visa resultat</button><button type="button" class="reset-model">Återställ</button></div><div class="drawing"></div><div class="energy-flow" hidden></div><p class="figcap"></p><div class="model-result" aria-live="polite"></div>';
const controls=root.querySelector('.model-controls');
for(const d of defs){const wrap=document.createElement('div');wrap.className='control';const lab=document.createElement('label');const text=document.createElement('span');text.innerHTML=controlLabel(d.label);const val=document.createElement('b');val.className='range-value';lab.append(text,val);
const inp=document.createElement('input');inp.type='range';inp.min=d.min;inp.max=d.max;inp.step=d.step;inp.value=d.value;inp.id='e84-'+d.id;lab.htmlFor=inp.id;inp.addEventListener('input',()=>{s[d.id]=Number(inp.value);exploring=true;render()});wrap.append(lab,inp);controls.append(wrap);}
function render(){for(const d of defs){const inp=root.querySelector('#e84-'+d.id);inp.value=s[d.id];root.querySelector('label[for="'+inp.id+'"] .range-value').innerHTML=EM(quantityNodes(f(s[d.id],d.digits??1)+' '+(d.unit||'')))}
const out=draw(s,visible,visible||exploring);root.querySelector('.drawing').innerHTML=out.svg;const flow=root.querySelector('.energy-flow');flow.hidden=!out.flow;flow.innerHTML=out.flow||'';root.querySelector('.model-result').innerHTML=visible?out.result:'<b>Förutsäg först.</b> Förutsäg, ändra en parameter och se staplarna reagera direkt. Visa resultat för beräkningen.';root.querySelector('.figcap').innerHTML=modelProse(out.caption);root.querySelector('.reveal-model').textContent=visible?'Dölj resultat':'Visa resultat';}
root.querySelector('.reveal-model').onclick=()=>{visible=!visible;render()};function reset(){s={...init};visible=false;exploring=false;render()};root.querySelector('.reset-model').onclick=reset;render();return {reset,getState:()=>({...s}),show:()=>{visible=true;render()}};
}
function power(root){return build(root,[
{id:'p1',label:'Effekt 1',min:100,max:1500,step:100,value:500,unit:'W',digits:0},
{id:'p2',label:'Effekt 2',min:100,max:1500,step:100,value:1000,unit:'W',digits:0},
{id:'time',label:'Tid',min:0,max:30,step:1,value:10,unit:'s',digits:0}],(s,shown,live)=>{
const e1=s.p1*s.time,e2=s.p2*s.time;const max=45000;const bx=128,bw=365;
let inner=tx(274,32,'Energi som omvandlats',20);
for(const [i,y,e,P,c] of [[0,88,e1,s.p1,'#147e9c'],[1,190,e2,s.p2,'#c56d3d']]){
inner+=tx(67,y+22,f(P,0)+' W',17,'#244e5c');inner+=`<rect x="${bx}" y="${y}" width="${bw}" height="38" rx="5" fill="#dbe8ed"/>`;
if(live){inner+=`<rect x="${bx}" y="${y}" width="${(e/max*bw).toFixed(6)}" height="38" rx="5" fill="${c}"/>`;
if(shown)inner+=tx(bx+2,y+63,f(e,0)+' J',17,'#204e61','start');}
else{inner+=tx(bx+bw/2,y+26,'?',22,'#7d98a5');}
}
const axis=291;inner+=`<path d="M${bx} ${axis} H${bx+bw}" stroke="#577684" stroke-width="2"/>`;
for(let i=0;i<=3;i++){const x=bx+i*bw/3;inner+=`<path d="M${x} ${axis-5}v10" stroke="#577684" stroke-width="2"/>`+tx(x,axis+25,i*15+' kJ',16);}
return {svg:svg(550,335,inner,'Två energistaplar med en fast linjär skala från 0 till 45 kilojoule, samma skala för båda effekter'),result:`<b>Energi efter ${EM(Q(f(s.time,0),'s'))}</b><div class="effect-model-math">${mLine('<msub><mi>E</mi><mn>1</mn></msub><mo>=</mo><mn>'+f(s.p1,0)+'</mn>'+mUnit('W')+'<mo>·</mo><mn>'+f(s.time,0)+'</mn>'+mUnit('s'))}
${mLine('<msub><mi>E</mi><mn>1</mn></msub><mo>=</mo><mn>'+f(e1,0)+'</mn>'+mUnit('J'))}
${mLine('<msub><mi>E</mi><mn>2</mn></msub><mo>=</mo><mn>'+f(s.p2,0)+'</mn>'+mUnit('W')+'<mo>·</mo><mn>'+f(s.time,0)+'</mn>'+mUnit('s'))}
${mLine('<msub><mi>E</mi><mn>2</mn></msub><mo>=</mo><mn>'+f(e2,0)+'</mn>'+mUnit('J'))}</div><div>${e1===e2?'Samma energi omvandlas i båda.':e1>e2?'Apparat 1 omvandlar mer energi under denna tid.':'Apparat 2 omvandlar mer energi under denna tid.'}</div>`,caption:'Staplarna använder samma fasta skala 0–45 kJ. De visar energi, inte temperatur. Staplarna ändras direkt när reglaget ändras. Exakta beräknade värden visas separat.'};});}
function internal(root){return build(root,[
{id:'emf',label:'Ems ℰ',min:2,max:12,step:1,value:6,unit:'V',digits:0},
{id:'r',label:'Inre resistans r',min:0.5,max:3,step:0.5,value:1,unit:'Ω',digits:1},
{id:'R',label:'Yttre resistans R',min:1,max:10,step:0.5,value:5,unit:'Ω',digits:1}],(s,shown,live)=>{
const I=s.emf/(s.r+s.R),inside=I*s.r,U=I*s.R,pin=s.r*I*I,pout=s.R*I*I,ptotal=s.emf*I;
let a='<path d="M82 117V60H464V214H82V145" fill="none" stroke="#335b6a" stroke-width="3"/>';
a+='<path d="M63 117h38M72 145h20" stroke="#c67543" stroke-width="4"/>'+tx(44,109,'+',19,'#c67543')+tx(44,166,'−',19,'#c67543');
a+='<rect x="261" y="47" width="79" height="26" fill="white" stroke="#c67543" stroke-width="3"/>' + tx(299,38,'r = '+f(s.r,1)+' Ω',15);
a+='<rect x="257" y="201" width="83" height="26" fill="white" stroke="#19778f" stroke-width="3"/>' + tx(298,252,'R = '+f(s.R,1)+' Ω',15);a+=tx(117,256,'ℰ = '+f(s.emf,0)+' V',16);
// Voltmeter branch across terminals in parallel with outer resistor; voltmeter circle breaks the branch, no short-circuiting wire.
a+='<path d="M201 214V162H263 M323 162H390V214" stroke="#397080" stroke-width="2.5" fill="none"/><circle cx="293" cy="162" r="30" fill="white" stroke="#397080" stroke-width="2.5"/>'+tx(293,170,'V',24);
a+=tx(449,181,'U',17,'#19778f');
const left=80,total=392,bary=297,maxEmf=12,scale=total/maxEmf;
a+=`<rect x="${left}" y="${bary}" width="${total}" height="42" fill="#dce9ed" rx="5"/>`;
if(live){
  // A fixed physical scale (0–12 V): changing emf changes TOTAL bar length.
  // In contrast, the former normalized 100% bar could hide changes in emf.
  const innerWidth=inside*scale,outerWidth=U*scale;
  a+=`<rect id="inner-voltage-bar" x="${left}" y="${bary}" width="${innerWidth.toFixed(6)}" height="42" fill="#c57543" rx="5"/>`+
     `<rect id="terminal-voltage-bar" x="${(left+innerWidth).toFixed(6)}" y="${bary}" width="${outerWidth.toFixed(6)}" height="42" fill="#197a9a" rx="5"/>`;
  a+=shown?tx(166,406,'inre: '+f(inside,2)+' V',15,'#a35a35')+tx(395,406,'polspänning: '+f(U,2)+' V',15,'#176d89'):tx(166,406,'inre spänningsfall',14,'#ad6845')+tx(395,406,'polspänning',14,'#197a9a');
}else{
  a+=tx(273,323,'Förutsäg hur ℰ fördelas',17,'#527481')+tx(166,406,'inre spänningsfall',14,'#ad6845')+tx(395,406,'polspänning',14,'#197a9a');
}
for(let tick=0;tick<=12;tick+=3){
 const x=left+tick*scale;
 a+=`<line x1="${x}" y1="343" x2="${x}" y2="352" stroke="#527481" stroke-width="1.7"/>`+tx(x,376,tick+' V',17,'#416778');
}
// Power is energy transformed per second. Fixed scale 0–96 W, since
// max emf=12 V and minimum total resistance=1.5 ohm.
const pw=360, px=95, ph=14, maxP=96;
const bar=(id,y,P,col)=>'<rect x="'+px+'" y="'+y+'" width="'+pw+'" height="'+ph+'" rx="3" fill="#dce8eb"/><rect data-energy-flow="'+id+'" data-power="'+P+'" x="'+px+'" y="'+y+'" width="'+(pw*P/maxP)+'" height="'+ph+'" rx="3" fill="'+col+'"/>';
const flow= '<h3>Energiomvandling per sekund</h3><p>Batteriets kemiska energi omvandlas till värme i den inre och yttre resistansen. Följ hur effekten fördelas när du ändrar reglagen.</p>'+
svg(550,250,tx(275,25,'Kemisk energi i batteriet',18)+
'<path d="M275 35V53 M267 45L275 53L283 45" stroke="#315b6b" stroke-width="2" fill="none"/>'+
tx(275,73,'Tillförd effekt',16)+bar('input',82,ptotal,'#597b88')+
'<path d="M275 99V115H140V130 M275 115H410V130" stroke="#315b6b" stroke-width="2" fill="none"/>'+
tx(140,150,'Värme i batteriet',16,'#a35a35')+tx(410,150,'Värme i resistorn',16,'#176d89')+
bar('internal',161,pin,'#c57543')+bar('external',193,pout,'#197a9a')+
tx(85,173,'Inre',14,'#a35a35','end')+tx(85,205,'Yttre',14,'#176d89','end')+
tx(px,232,'0 W',13,'#244e5c','start')+tx(px+pw,232,'96 W',13,'#244e5c','end'),
'Kemisk effekt fördelas till värme i inre och yttre resistans. Alla tre staplar har samma fasta skala 0 till 96 watt.')+
'<p class="small-context">Varje stapel har samma skala. Summan av de två värmeeffekterna är den tillförda effekten. Modellen visar energi per sekund, inte temperatur.</p>';
return {flow,svg:svg(550,440,a,'Seriekrets med elektromotorisk spänning och inre samt yttre resistans. Voltmeter i parallell över yttre resistans. Under schemat syns två spänningsandelar som summerar till ems.'),result:`<b>Beräknat för samma seriekrets</b><div class="effect-model-math">
${mLine('<mi>I</mi><mo>=</mo><mfrac><mi>ℰ</mi><mrow><mi>r</mi><mo>+</mo><mi>R</mi></mrow></mfrac>')}
${mLine('<mi>I</mi><mo>=</mo><mn>'+f(I,2)+'</mn>'+mUnit('A'))}
${mLine('<mi>r</mi><mi>I</mi><mo>=</mo><mn>'+f(inside,2)+'</mn>'+mUnit('V'))}
${mLine('<mi>U</mi><mo>=</mo><mi>R</mi><mi>I</mi><mo>=</mo><mn>'+f(U,2)+'</mn>'+mUnit('V'))}
${mLine('<mi>ℰ</mi><mo>=</mo><mn>'+f(inside,2)+'</mn>'+mUnit('V')+'<mo>+</mo><mn>'+f(U,2)+'</mn>'+mUnit('V')+'<mo>=</mo><mn>'+f(s.emf,2)+'</mn>'+mUnit('V'))}
${mLine('<msub><mi>P</mi><mtext>inre</mtext></msub><mo>=</mo><mi>r</mi><msup><mi>I</mi><mn>2</mn></msup><mo>=</mo><mn>'+f(pin,2)+'</mn>'+mUnit('W'))}
</div>`,caption:'Fast gemensam skala 0–12 V. Orange är inre spänningsfall, blå är polspänning. Längdernas summa motsvarar aktuell ems; grått visar resterande del av skalan. Staplarna visar volt, inte temperatur eller energi.'};});}
const override={effektpower:power,effektinternal:internal};
window.Fy1Models={attach:(name,root)=>override[name]?override[name](root):original.attach(name,root)};
})();
