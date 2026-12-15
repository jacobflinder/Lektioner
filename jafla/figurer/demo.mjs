import {decimalGrid} from './expression.mjs';
import {figure} from './engine.mjs';
const $=id=>document.getElementById(id);
let step=0;
const gridSpec={min:"-2",max:"2",step:"0.1"},grid=decimalGrid(gridSpec);
const x={op:"x"},p={op:"p"};
function request(){
 const n=Number($('parameter').value),kind=$('kind').value;
 const base={version:1,kind};
 switch(kind){
 case 'forces':return {...base,mass:2,forces:[{x:3,y:0},{x:0,y:n}]};
 case 'graph':return {...base,coefficients:[0,n,1],domain:[-4,4]};
 case 'trig-graph':{const unit=$('angle-unit').value,deg=unit==='deg',type=$('trig-type').value,curves=[{type,A:Number($('trig-a').value),k:Number($('trig-k').value),v:Number($('trig-v').value)/(deg?1:180),B:Number($('trig-b').value)}];if($('trig-compare').checked)curves.push({type,A:1,k:1,v:0,B:0});return {...base,unit,domain:deg?[-180,360]:[-1,2],curves};}
 case 'exponential-graph':return {...base,domain:[-2,4],curves:[{type:'base',C:n,a:Number($('exp-base').value)},{type:'natural',C:n,k:Number($('exp-k').value)}]};
 case 'decay-graph':{const halfLife=Number($('decay-half').value),timeUnit=$('decay-unit').value;return {...base,initial:Number($('decay-initial').value),halfLife,timeUnit,time:n*halfLife/2,periods:4,...(timeUnit==='yr'?{yearDays:Number($('decay-year-days').value)}:{})};}
 case 'expression-graph':return {...base,domain:[-2,2],parameter:{...gridSpec,index:n},curves:[{expression:{op:'pow',base:x,exponent:2}},{expression:{op:'mul',left:p,right:x}}]};
 case 'right-triangle':return {...base,legs:[3,n]};
 case 'integral':return {...base,coefficients:[0,0,1],domain:[0,8],interval:[0,n]};
 case 'area-between':return {...base,coefficients:[2,n+1,-1],lowerCoefficients:[2,1,0],domain:[0,n+1],interval:[0,n]};
 default:throw Error('Unsupported demo');
 }
}
function render(preserve=false){
 const r=request(),state=figure(r,step),work=$('work');
 let article=work.querySelector('article');
 if(!preserve||!article){
  article=document.createElement('article');
  article.append(document.createElement('figure'),document.createElement('section'));
  work.replaceChildren(article);
 }
 const fig=article.querySelector('figure'),calc=article.querySelector('section');
 // Trusted deterministic renderer only; no raw model or visitor markup.
 fig.innerHTML=state.svg;
 const caption=document.createElement('figcaption');caption.textContent=state.summary;fig.append(caption);
 const start=preserve?calc.children.length:0;
 if(!preserve)calc.replaceChildren();
 for(let i=start;i<=step;i++){
  const current=figure(r,i),prior=i===0?0:figure(r,i-1).math.length;
  const block=document.createElement('div');block.className='math-step';block.dataset.step=String(i);
  const title=document.createElement('h2');title.textContent=i===0?'Uppgift och givna värden':'Steg '+i;
  block.append(title);
  if(i===0&&!['graph','trig-graph','exponential-graph','expression-graph'].includes(state.kind)){
   const prompt=document.createElement('p');prompt.textContent='Försök själv innan du öppnar nästa steg.';block.append(prompt);
  }
  const math=document.createElement('div');math.innerHTML=current.math.slice(prior).join('');block.append(math);
  calc.append(block);
 }
 article.dataset.step=String(step);
}
function sync(){const trig=$('kind').value==='trig-graph';$('trig-controls').hidden=!trig;const decay=$('kind').value==='decay-graph';$('decay-controls').hidden=!decay;$('exp-controls').hidden=$('kind').value!=='exponential-graph';$('decay-year-label').hidden=$('decay-unit').value!=='yr';$('parameter-controls').hidden=trig; const r=request();$('value').textContent=decay?String(r.time).replace('.',',')+' '+(r.timeUnit==='yr'?'år':r.timeUnit):r.kind==='expression-graph'?grid.at(r.parameter.index).text:$('parameter').value;$('next').disabled=step>=2||['graph','trig-graph','exponential-graph','expression-graph'].includes($('kind').value); }
function rebuild(){render();sync();}
$('next').addEventListener('click',()=>{if(step<2&&!['graph','trig-graph','exponential-graph','expression-graph'].includes($('kind').value)){step++;render(true);sync();}});
$('reset').addEventListener('click',()=>{step=0;rebuild();});
$('parameter').addEventListener('input',rebuild);
$('kind').addEventListener('change',()=>{step=0;const decay=$('kind').value==='decay-graph',generic=$('kind').value==='expression-graph';$('parameter').min=decay||generic?'0':'1';$('parameter').max=generic?String(grid.count):'8';if(generic)$('parameter').value=String(grid.count/2);else if(!decay&&Number($('parameter').value)<1)$('parameter').value='1';$('parameter-label').textContent=({forces:'F₂ (N)',graph:'Koefficient för x','trig-graph':'Parametrar','exponential-graph':'Startvärde C','expression-graph':'Parameter p','decay-graph':'Tid t',integral:'Övre gräns','area-between':'Höger gräns och kurva', 'right-triangle':'Katet b'})[$('kind').value];rebuild();});
for(const id of ['angle-unit','trig-type','trig-a','trig-k','trig-v','trig-b','trig-compare'])$(id).addEventListener('change',()=>{const rad=$('angle-unit').value==='pi';for(const o of $('trig-v').options){const d=Number(o.value);o.textContent=rad?({[-60]:'−π/3',[-30]:'−π/6',0:'0',30:'π/6',60:'π/3'})[d]:String(d).replace('-','−')+'°';}rebuild();});
for(const id of ['decay-half','decay-unit','decay-initial','decay-year-days','exp-base','exp-k'])$(id).addEventListener('change',rebuild);
$('kind').dispatchEvent(new Event('change'));
