import {figure} from './engine.mjs';
const $=id=>document.getElementById(id);
let step=0;
function request(){
 const n=Number($('parameter').value),kind=$('kind').value;
 const base={version:1,kind};
 switch(kind){
 case 'forces':return {...base,mass:2,forces:[{x:3,y:0},{x:0,y:n}]};
 case 'graph':return {...base,coefficients:[0,n,1],domain:[-4,4]};
 case 'right-triangle':return {...base,legs:[3,n]};
 case 'integral':return {...base,coefficients:[0,0,1],domain:[0,8],interval:[0,n]};
 default:throw Error('Unsupported demo');
 }
}
function append(i){
 const state=figure(request(),i);
 const prior=i===0?0:figure(request(),i-1).math.length;
 const article=document.createElement('article');
 article.dataset.step=String(i);
 const fig=document.createElement('figure');
 // The strings below originate solely in the trusted deterministic renderer;
 // no raw model/visitor markup is ever passed to this function.
 fig.innerHTML=state.svg;
 const caption=document.createElement('figcaption');caption.textContent=state.summary;fig.append(caption);
 const calc=document.createElement('section'),title=document.createElement('h2');
 title.textContent=i===0?'Uppgift och givna värden':'Steg '+i;
 calc.append(title);
 if(i===0&&state.kind!=='graph'){
  const prompt=document.createElement('p');prompt.textContent='Försök själv innan du öppnar nästa steg.';calc.append(prompt);
 }
 const math=document.createElement('div');math.innerHTML=state.math.slice(prior).join('');calc.append(math);
 article.append(fig,calc);$('work').append(article);
}
function sync(){ $('value').textContent=$('parameter').value;$('next').disabled=step>=2||$('kind').value==='graph'; }
function rebuild(){ $('work').replaceChildren();for(let i=0;i<=step;i++)append(i);sync(); }
$('next').addEventListener('click',()=>{if(step<2&&$('kind').value!=='graph'){append(++step);sync();}});
$('reset').addEventListener('click',()=>{step=0;rebuild();});
$('parameter').addEventListener('input',rebuild);
$('kind').addEventListener('change',()=>{step=0;$('parameter-label').textContent=({forces:'F₂ (N)',graph:'Koefficient för x',integral:'Övre gräns', 'right-triangle':'Katet b'})[$('kind').value];rebuild();});
$('kind').dispatchEvent(new Event('change'));
