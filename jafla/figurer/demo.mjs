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
  if(i===0&&state.kind!=='graph'){
   const prompt=document.createElement('p');prompt.textContent='Försök själv innan du öppnar nästa steg.';block.append(prompt);
  }
  const math=document.createElement('div');math.innerHTML=current.math.slice(prior).join('');block.append(math);
  calc.append(block);
 }
 article.dataset.step=String(step);
}
function sync(){ $('value').textContent=$('parameter').value;$('next').disabled=step>=2||$('kind').value==='graph'; }
function rebuild(){render();sync();}
$('next').addEventListener('click',()=>{if(step<2&&$('kind').value!=='graph'){step++;render(true);sync();}});
$('reset').addEventListener('click',()=>{step=0;rebuild();});
$('parameter').addEventListener('input',rebuild);
$('kind').addEventListener('change',()=>{step=0;$('parameter-label').textContent=({forces:'F₂ (N)',graph:'Koefficient för x',integral:'Övre gräns', 'right-triangle':'Katet b'})[$('kind').value];rebuild();});
$('kind').dispatchEvent(new Event('change'));
