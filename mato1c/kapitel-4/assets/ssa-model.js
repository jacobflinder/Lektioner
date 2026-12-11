(()=>{
'use strict';
const S='http://www.w3.org/2000/svg',H='http://www.w3.org/1999/xhtml',M='http://www.w3.org/1998/Math/MathML';
const add=(parent,tag,attrs={})=>{const e=document.createElementNS(S,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,String(v)));parent.append(e);return e};
const fmt=(x,d=1)=>(Math.abs(x)<1e-8?0:x).toFixed(d).replace('.',',');
function mathLabel(svg,x,y,parts,color='#193649',width=90){
 const fo=add(svg,'foreignObject',{x,y,width,height:29,'pointer-events':'none','data-figure-given':''});
 const div=document.createElementNS(H,'div');div.style.cssText='font-size:19px;line-height:1.15;white-space:nowrap;color:'+color;
 const math=document.createElementNS(M,'math');math.setAttribute('display','inline');
 const row=document.createElementNS(M,'mrow');for(const [tag,value] of parts){
  if(tag==='msub'){const e=document.createElementNS(M,'msub'),base=document.createElementNS(M,'mi'),sub=document.createElementNS(M,'mn');base.textContent=value[0];sub.textContent=value[1];e.append(base,sub);row.append(e)}
  else{const e=document.createElementNS(M,tag);e.textContent=value;row.append(e)}
 }
 math.append(row);div.append(math);fo.append(div);
}
function solve(A,a){
 const b=10,rad=A*Math.PI/180,u=b*Math.cos(rad),h=b*Math.sin(rad),d=a*a-h*h,tol=1e-8;
 const roots=d < -tol?[]:Math.abs(d)<=tol?[u]:[u-Math.sqrt(d),u+Math.sqrt(d)];
 return {u,h,roots:roots.filter(x=>x>tol)};
}
for(const root of document.querySelectorAll('[data-ssa-model]')){
 const svg=root.querySelector('svg'),Ain=root.querySelector('#ssa-angle'),ain=root.querySelector('#ssa-length');
 const result=root.querySelector('[data-ssa-result]'),reveal=root.querySelector('[data-ssa-reveal]');
 let shown=false;
 function update(){
  const A=Number(Ain.value),a=Number(ain.value),{u,h,roots}=solve(A,a),rad=A*Math.PI/180;
  const ox=210,oy=263,k=20,px=ox+k*u,py=oy-k*h,red='#b74938',blue='#126c9a';
  // Fit the relevant circle, ray, and all labels; keep the exact scale unchanged when the answer opens.
  const minX=Math.min(ox-44,px-k*a-18),maxX=Math.max(ox+125,px+k*a+40),minY=Math.min(py-k*a-28,oy-95),maxY=Math.max(oy+68,py+k*a+18);
  svg.replaceChildren();svg.setAttribute('viewBox',[minX,minY,maxX-minX,maxY-minY].join(' '));
  const rayEnd=maxX-14;
  add(svg,'line',{x1:minX+12,y1:oy,x2:ox,y2:oy,stroke:'#b6c8d1','stroke-width':1.5,'stroke-dasharray':'5 5'});
  add(svg,'path',{d:'M '+ox+' '+oy+' H '+rayEnd+' M '+(rayEnd-9)+' '+(oy-5)+' L '+rayEnd+' '+oy+' L '+(rayEnd-9)+' '+(oy+5),stroke:'#415e70','stroke-width':2,fill:'none'});
  add(svg,'circle',{cx:px,cy:py,r:k*a,stroke:red,'stroke-width':2,'stroke-dasharray':'6 5',fill:'none'});
  add(svg,'line',{x1:px,y1:py,x2:px,y2:oy,stroke:'#768e9a','stroke-width':1.5,'stroke-dasharray':'5 5'});
  add(svg,'path',{d:'M '+px+' '+(oy-10)+' h 10 v 10',stroke:'#768e9a',fill:'none','stroke-width':1.5});
  if(shown){
   roots.forEach((t,i)=>{
    const x=ox+t*k, col=i===0?'#08766b':'#ad721d';
    add(svg,'path',{d:'M '+ox+' '+oy+' L '+px+' '+py+' L '+x+' '+oy+' Z',fill:col,'fill-opacity':'.08',stroke:col,'stroke-width':3,'stroke-linejoin':'round'});
    add(svg,'circle',{cx:x,cy:oy,r:4.5,fill:col,'data-ssa-vertex':i+1});
    mathLabel(svg,x-8,oy+24+(i===1&&roots[1]-roots[0]<2?22:0),roots.length===2?[['msub',['B',String(i+1)]]]:[['mi','B']],col,40);
    mathLabel(svg,(x+px)/2+(x<px?-22:9),(py+oy)/2+3,[['mi','a']],col,25);
   });
  }
  add(svg,'line',{x1:ox,y1:oy,x2:px,y2:py,stroke:blue,'stroke-width':3.3});
  add(svg,'path',{d:'M '+(ox+27)+' '+oy+' A 27 27 0 0 0 '+(ox+27*Math.cos(rad))+' '+(oy-27*Math.sin(rad)),fill:'none',stroke:'#835ab0','stroke-width':2.2});
  add(svg,'circle',{cx:ox,cy:oy,r:4,fill:'#193649','data-ssa-origin':''});add(svg,'circle',{cx:px,cy:py,r:4,fill:'#193649'});
  mathLabel(svg,ox-10,oy+8,[['mi','A']],'#193649',35);
  mathLabel(svg,px-9,py-29,[['mi','C']],'#193649',35);
  mathLabel(svg,(ox+px)/2-35,(oy+py)/2-34,[['mi','b'],['mo','='],['mn','10']],blue,86);
  mathLabel(svg,ox+48*Math.cos(rad/2)-6,oy-48*Math.sin(rad/2)-18,[['mn',A],['mo','°']],'#835ab0',65);
  mathLabel(svg,px+9,(py+oy)/2-10,[['mi','h']],'#415e70',30);
  // Mark the radius away from the intersection region, with a guide along the radius.
  const lx=px+k*a*.60,ly=py-k*a*.80;
  add(svg,'line',{x1:px,y1:py,x2:lx,y2:ly,stroke:red,'stroke-width':1.8,'stroke-dasharray':'5 5'});
  mathLabel(svg,Math.min(maxX-106,(px+lx)/2+8),Math.max(minY+5,(py+ly)/2-23),[['mi','a'],['mo','='],['mn',fmt(a)]],red,106);
  root.querySelector('[data-ssa-angle]').textContent=A+'°';root.querySelector('[data-ssa-length]').textContent=fmt(a);
  for(const btn of root.querySelectorAll('[data-ssa-preset]'))btn.setAttribute('aria-pressed',String(btn.dataset.ssaPreset===A+','+a));
  result.hidden=!shown;reveal.setAttribute('aria-expanded',String(shown));reveal.textContent=shown?'Dölj trianglarna':'Visa trianglarna';
  result.replaceChildren();if(shown){
   const count=document.createElement('h3');count.dataset.ssaCount=String(roots.length);count.textContent=['0 trianglar','1 triangel','2 trianglar'][roots.length];result.append(count);
   const p=document.createElement('p');p.textContent=A<90?(a<h-1e-8?'Sidan a når inte basen.':Math.abs(a-h)<1e-8?'Sidan a når precis höjdfoten. Triangeln är rätvinklig.':a<10?'Sidan a når strålen i två olika punkter.':'Bara en skärning framför A bildar en triangel.'):(a<=10?'Sidan a är inte längre än b. Ingen skärning framför A ger en triangel.':'Sidan a når strålen i exakt en punkt framför A.');result.append(p);
   const math=document.createElementNS(M,'math');math.setAttribute('display','block');const row=document.createElementNS(M,'mrow');for(const [tag,value] of [['mi','h'],['mo','='],['mn','10'],['mo','·'],['mi','sin'],['mo','⁡'],['mn',String(A)],['mo','°'],['mo','≈'],['mn',fmt(h,2)]]){const e=document.createElementNS(M,tag);e.textContent=value;row.append(e)}math.append(row);result.append(math);
  }
 }
 const reset=()=>{shown=false;update()};
 Ain.addEventListener('input',reset);ain.addEventListener('input',reset);
 for(const btn of root.querySelectorAll('[data-ssa-preset]'))btn.addEventListener('click',()=>{const [A,a]=btn.dataset.ssaPreset.split(',');Ain.value=A;ain.value=a;reset()});
 reveal.addEventListener('click',()=>{shown=!shown;update()});
 update();
}
})();
