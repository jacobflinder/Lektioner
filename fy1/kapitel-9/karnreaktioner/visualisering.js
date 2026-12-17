/* Visualisering av befintlig partikelbokföring, inte en ny beräkningsmetod. */
(()=>{
'use strict';
const S='http://www.w3.org/2000/svg',M='http://www.w3.org/1998/Math/MathML',H='http://www.w3.org/1999/xhtml';
const node=(tag,attrs={},text)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;return e};
const sv=(tag,attrs={},text)=>{const e=document.createElementNS(S,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;return e};
const mm=(tag,text)=>{const e=document.createElementNS(M,tag);if(text!==undefined)e.textContent=text;return e};
const math=(parts,block=false)=>{const m=mm('math');m.setAttribute('display',block?'block':'inline');const r=mm('mrow');for(const p of parts)r.append(Array.isArray(p)?mm(p[0],p[1]):p);m.append(r);return m};
const sub=(a,b)=>{const x=mm('msub');x.append(mm('mi',a),mm('mtext',b));return x};
const me=()=>sub('m','e');
function fo(x,y,w,h,parts,color='#214653',size=17){const f=sv('foreignObject',{x,y,width:w,height:h,'pointer-events':'none'}),d=document.createElementNS(H,'div');d.setAttribute('style','display:flex;align-items:center;justify-content:center;height:100%;width:100%;font-size:'+size+'px;color:'+color+';white-space:nowrap;line-height:1');d.append(math(parts));f.append(d);return f}
const txt=(x,y,s,attrs={})=>sv('text',{x,y,fill:'#214653','font-size':15,'font-family':'system-ui,sans-serif',...attrs},s);
const line=(x1,y1,x2,y2,attrs={})=>sv('line',{x1,y1,x2,y2,stroke:'#476773','stroke-width':2,...attrs});
const circle=(cx,cy,r,fill)=>sv('circle',{cx,cy,r,fill,stroke:'#fff','stroke-width':1});
function arrow(g,x1,y,x2,color,attrs={}){if(x1===x2)return;const d=Math.sign(x2-x1);g.append(line(x1,y,x2,y,{stroke:color,'stroke-width':3.3,...attrs}),sv('path',{d:'M '+(x2-d*10)+' '+(y-5)+' L '+x2+' '+y+' L '+(x2-d*10)+' '+(y+5),stroke:color,'stroke-width':3.3,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'}))}
const refresh=()=>window.PedagogicalFocus?.refresh();
const style=node('style',{'data-nuclear-visual-style':''});
style.textContent='.nuclear-bookkeeping{min-width:0;margin:10px 0;padding:10px 12px;border:1px solid #c8dce2;border-radius:12px;background:#f3f9fa}.nuclear-bookkeeping figure{margin:8px 0;min-width:0}.nuclear-bookkeeping svg{width:100%;height:auto;display:block}.nuclear-bookkeeping figcaption,.nuclear-bookkeeping .small-context{font-size:.87rem;line-height:1.35}.nuclear-choice{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}.nuclear-choice button[aria-pressed=true]{background:#146d80;color:white}.nuclear-plot{position:relative;min-width:0}.nuclear-plot svg[data-chain-layer]{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.nuclear-bookkeeping [hidden]{display:none!important}.nuclear-bookkeeping .nuclear-result{margin:7px 0;padding:6px;min-width:0}.nuclear-bookkeeping math{max-width:100%}.nuclear-bookkeeping summary{font-weight:700;cursor:pointer}@media(min-width:1050px){#bild-12 .layout.nuclear-chain-layout{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);align-items:start;gap:14px}#bild-12 .nuclear-bookkeeping{margin:0}#bild-10 .nuclear-bookkeeping svg{max-height:174px}}';
document.head.append(style);
// Slide 10: a signed accounting diagram, not a physical electron orbit or particle path.
const massSlide=document.getElementById('bild-10'),chainSlide=document.getElementById('bild-12');
if(!massSlide||!chainSlide)return;
const model=node('details',{class:'nuclear-bookkeeping','data-nuclear-electrons':''});
model.append(node('summary',{},'Varför blir elektronmassornas korrigering olika?'));
const intro=node('p',{},'Jämför neutrala moder- och dotteratommassor. Följ två bidrag: skillnaden i tabellernas elektronantal och elektronen eller positronen som deltar i kärnreaktionen. Pilarna visar massbokföring, inte partikelbanor.');
model.append(intro);
const tools=node('div',{class:'nuclear-choice','data-focus-exclude':'',role:'group','aria-label':'Välj sönderfallstyp'});
const choices=[['minus','Beta minus'],['plus','Beta plus'],['capture','Elektroninfångning']];
for(const [id,title] of choices)tools.append(node('button',{type:'button','data-nuclear-mode':id,'aria-pressed':String(id==='minus')},title));
model.append(tools);
const fig=node('figure',{'data-focus-reveal':''}),plot=sv('svg',{viewBox:'0 0 520 176',role:'img','aria-label':'Massbokföring i elektronmassor'});
const explanation=node('figcaption',{'data-nuclear-explanation':''});
fig.append(plot,explanation);model.append(fig);
const result=node('div',{class:'math-block nuclear-result','data-focus-reveal':'','data-nuclear-result':'','aria-live':'polite'});model.append(result);
const x=c=>75+(c+2)*120;
const cases={
 minus:{a:1,b:-1,why:'Dotteratomen har en elektron mer i den neutrala tabellen. Den utsända elektronens massa tar ut det bidraget.'},
 plus:{a:-1,b:-1,why:'Dotteratomen har en elektron mindre i den neutrala tabellen. Dessutom avges en positron. Båda massbidragen ska dras bort.'},
 capture:{a:-1,b:1,why:'Dotteratomen har en elektron mindre i den neutrala tabellen. Den infångade elektronens massa tar ut det bidraget.'}
};
const signed=n=>n===0?[['mn','0']]:[['mo',n>0?'+':'−'],...(Math.abs(n)===1?[]:[['mn',String(Math.abs(n))]]),me()];
function massRender(id){
 const c=cases[id];if(!c)return;
 const total=c.a+c.b;model.dataset.nuclearSelected=id;plot.replaceChildren();plot.setAttribute('aria-label','Elektronmassans korrigeringsbidrag: '+c.a+', '+c.b+', totalt '+total+' elektronmassor');
 for(const k of [-2,-1,0,1]){plot.append(line(x(k),22,x(k),146,{stroke:'#cad9dd','stroke-width':1,'stroke-dasharray':'4 5'}),fo(x(k)-33,146,66,26,k===0?[['mn','0']]:signed(k),'#214653',16))}
 plot.append(txt(16,19,'1. Elektronantal i tabellerna'),txt(16,86,'2. Deltagande partikel'));
 const a=sv('g',{'data-nuclear-term':'table','data-from':0,'data-to':c.a}),b=sv('g',{'data-nuclear-term':'particle','data-from':c.a,'data-to':total});
 arrow(a,x(0),47,x(c.a),'#08766b');arrow(b,x(c.a),114,x(total),'#a85b1b');
 a.append(fo((x(0)+x(c.a))/2-37,48,74,25,signed(c.a),'#08766b',19));
 b.append(fo((x(c.a)+x(total))/2-37,115,74,25,signed(c.b),'#a85b1b',19));
 plot.append(a,b,line(x(total),137,x(total),145,{stroke:'#17384b','stroke-width':3}));
 explanation.textContent=c.why+' Här räknar vi elektronernas vilomassor, inte elektronskalens bindningsenergier.';
 const parts=[['mi','Δm'],['mo','='],sub('m','moderatom'),['mo','−'],sub('m','dotteratom')];
 if(total!==0)parts.push(['mo','−'],['mn',String(-total)],me());
 result.replaceChildren(math(parts,true));result.dataset.nuclearCorrection=String(total);
 for(const b of tools.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.nuclearMode===id));refresh();
}
tools.addEventListener('click',e=>{const b=e.target.closest('button[data-nuclear-mode]');if(b)massRender(b.dataset.nuclearMode)});
massSlide.querySelector('.account-table').after(model);
massSlide.addEventListener('lesson:reset',()=>{model.open=false;massRender('minus')});massRender('minus');
// Slide 12: separate A and Z number lines. Never imply a physical order of decay.
const chain=node('div',{class:'nuclear-bookkeeping','data-nuclear-chain':''});
chain.append(node('h3',{},'Räkna först masstal, sedan atomnummer'));
const plotHost=node('div',{class:'nuclear-plot'}),base=sv('svg',{viewBox:'0 0 600 250',role:'img','aria-label':'Två skilda talaxlar för masstal 238 till 206 och atomnummer 92 till 82','data-chain-base':''});
const ax=a=>100+(a-206)*12.5,zx=z=>80+(z-74)*24;
base.append(fo(9,53,38,25,[['mi','A']]),line(70,80,540,80),fo(9,171,38,25,[['mi','Z']]),line(70,198,560,198));
for(const [v,label] of [[206,'mål'],[238,'före']]){base.append(line(ax(v),75,ax(v),86),fo(ax(v)-30,89,60,25,[['mn',String(v)]]),txt(ax(v),127,label,{'text-anchor':'middle'}))}
for(const [v,label] of [[82,'mål'],[92,'före']]){base.append(line(zx(v),193,zx(v),205),fo(zx(v)-25,207,50,24,[['mn',String(v)]]),txt(zx(v),244,label,{'text-anchor':'middle'}))}
base.setAttribute('data-focus-reveal','');
const baseTemplate=base.cloneNode(true);
plotHost.append(base);
const layers=[];
function layer(id){const e=sv('svg',{viewBox:'0 0 600 250','aria-hidden':'true','data-chain-layer':id,'data-focus-reveal':'',hidden:''});plotHost.append(e);layers.push(e);return e}
const a=layer('alpha-A');
arrow(a,ax(238),57,ax(206),'#08766b',{'data-chain-arrow':'A'});
for(let i=0;i<=8;i++)a.append(circle(ax(238-4*i),57,3.8,'#08766b'));
a.append(fo(202,11,190,36,[['mn','8'],['mo','·'],['mn','4'],['mo','='],['mn','32']],'#08766b',22));
const z=layer('alpha-Z');
arrow(z,zx(92),156,zx(76),'#08766b',{'data-chain-arrow':'Z-alpha'});
for(let i=0;i<=8;i++)z.append(circle(zx(92-2*i),156,3.5,'#08766b'));
z.append(fo(200,125,240,28,[['mn','92'],['mo','−'],['mn','8'],['mo','·'],['mn','2'],['mo','='],['mn','76']],'#08766b',19),line(zx(76),193,zx(76),205),fo(zx(76)-25,207,50,24,[['mn','76']],'#08766b'));
const b=layer('beta-Z');
arrow(b,zx(76),181,zx(82),'#a85b1b',{'data-chain-arrow':'Z-beta'});
for(let i=0;i<=6;i++)b.append(circle(zx(76+i),181,3.5,'#a85b1b'));
b.append(fo(282,170,174,24,[['mn','82'],['mo','−'],['mn','76'],['mo','='],['mn','6']],'#a85b1b',18));
chain.append(plotHost,node('p',{class:'small-context'},'Talaxlarna visar räkneordningen och ändringarnas storlek. De visar inte den verkliga tidsordningen i sönderfallskedjan.'));
const layout=chainSlide.querySelector('.layout');layout.classList.remove('single');layout.classList.add('nuclear-chain-layout');const side=node('div',{class:'side'});side.append(chain);layout.append(side);
const steps=[...chainSlide.querySelectorAll('.step[data-step]')];
function syncChain(){const n=steps.filter(s=>s.classList.contains('open')).length;const prior=Number(chain.dataset.nuclearStep||0);if(n!==prior){/* Refresh the reference axis as part of the newly revealed mathematical model, not as an unrelated dimmed object. */plotHost.querySelector('[data-chain-base]').replaceWith(baseTemplate.cloneNode(true));}layers.forEach((g,i)=>g.toggleAttribute('hidden',n<=i));chain.dataset.nuclearStep=String(n);refresh()}
new MutationObserver(syncChain).observe(chainSlide,{attributes:true,subtree:true,attributeFilter:['class']});chainSlide.addEventListener('lesson:reset',syncChain);syncChain();
})();
