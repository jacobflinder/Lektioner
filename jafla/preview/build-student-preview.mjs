// Generate a private, offline review artifact from the actual versioned 1.0 panel.
// No modification of the published lesson, no student endpoint, no model calls.
// Usage: node jafla/preview/build-student-preview.mjs /absolute/path/preview.html
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root=fileURLToPath(new URL('../../',import.meta.url));
const read=path=>readFileSync(resolve(root,path),'utf8');
const gitBlob=s=>createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex');
const original=read('fy1/kapitel-4/newtons-andra-lag/jafla-panel.html');
const lesson=read('fy1/kapitel-4/newtons-andra-lag/newtons-andra-lag.js');
if(gitBlob(original)!=='d72c022f1a77695b6ca7966d267d782d028e2e90'||gitBlob(lesson)!=='ea5ee47871142cd74cf82bffdff52b95b1d4ed80')throw Error('Source changed: review lesson context before generating preview');
const engine=read('jafla/figurer/engine.mjs').replace('export function figure(', 'function jafla2Figure(');
if(!engine.includes('function jafla2Figure(')||/<\/script/i.test(engine))throw Error('Unexpected engine source');
const inject=`
${engine}
// All original 1.0 help actions are kept. Only the simple example on image 5
// uses the new deterministic renderer; the rest still use 1.0.
const previewBaseChoose=choose,previewBaseClear=clear,previewBaseReveal=revealNext;
const previewExamples=[
 {version:1,kind:'forces',mass:4,forces:[{x:12,y:0},{x:-4,y:0}]},
 {version:1,kind:'forces',mass:2,forces:[{x:8,y:0},{x:-2,y:0}]},
 {version:1,kind:'forces',mass:2,forces:[{x:10,y:0},{x:-2,y:0}]}
];
let previewRequest=null,previewStep=0,previewVariant=-1;
function previewRender(){
 const state=jafla2Figure(previewRequest,previewStep);
 const f=document.createElement('figure');f.className='force-figure';
 f.innerHTML=state.svg; // fixed local renderer only
 const caption=document.createElement('figcaption');caption.className='figure-caption';caption.textContent=state.summary;f.append(caption);
 $('figures').replaceChildren(f);
 if(previewStep>0){
  const prior=jafla2Figure(previewRequest,previewStep-1).math.length;
  const article=document.createElement('article');article.className='solution-step';
  const h=document.createElement('h3');h.textContent=previewStep===1?'Bestäm kraftresultanten':'Använd kraftlagen';article.append(h);
  if(previewStep===1){
   const text=document.createElement('p');text.textContent='Kraften åt vänster får minustecken.';article.append(text);
   article.insertAdjacentHTML('beforeend','<math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><mrow><msub><mi>F</mi><mi>res</mi></msub><mo>=</mo><msub><mi>F</mi><mn>1</mn></msub><mo>−</mo><msub><mi>F</mi><mn>2</mn></msub></mrow></math>');
  }else{
   const text=document.createElement('p');text.textContent='Massan är redan angiven i kilogram. Använd resultanten från föregående steg.';article.append(text);
  }
  article.insertAdjacentHTML('beforeend',state.math.slice(prior).join(''));
  $('math').append(article);annotateMath(article);$('math').hidden=false;
 }
 $('step-status').hidden=false;$('step-status').textContent=previewStep+' av 2 steg';
 $('solution').textContent=previewStep===2?'Hela lösningen visas':'Visa nästa steg';$('solution').disabled=previewStep===2;
 if(previewStep===2)setPose(0,'Kontrollera hela lösningen.');
}
clear=function(){previewRequest=null;previewStep=0;$('work-area').classList.remove('jafla2-preview-work');previewBaseClear();};
choose=function(label,key){
 if(Number(context.value)!==4||key!=='example')return previewBaseChoose(label,key);
 clear();mode=label;modeKey=key;previewVariant=(previewVariant+1)%previewExamples.length;
 previewRequest=previewExamples[previewVariant];previewStep=0;
 $('result').hidden=false;$('heading').textContent=label;
 for(const b of $('actions').children)b.setAttribute('aria-pressed',String(b.dataset.key===key));
 setPose(1,'Vi tittar på ett exempel.');
 $('explain').textContent='Två motriktade krafter verkar på en kropp. Välj höger som positiv riktning. Bestäm accelerationen.';
 $('given').textContent='Försök själv innan du öppnar nästa steg.';$('given').hidden=false;
 $('work-area').classList.add('jafla2-preview-work');$('work-area').hidden=false;
 $('solution').hidden=false;$('solution').disabled=false;$('new').hidden=false;
 const follow=document.createElement('button');follow.textContent='Visa ett ännu enklare exempel';follow.addEventListener('click',()=>choose(follow.textContent,'easier'));$('followup').append(follow);$('followup').hidden=false;
 previewRender();
};
revealNext=function(){if(!previewRequest)return previewBaseReveal();if(previewStep<2){previewStep++;previewRender();}};
`;
const css=`
body.embedded #work-area.jafla2-preview-work{display:grid;grid-template-columns:minmax(0,.94fr) minmax(0,1.06fr);gap:14px;align-items:start}
body.embedded #work-area.jafla2-preview-work:has(#math[hidden]){grid-template-columns:minmax(0,1fr)}
body.embedded #work-area.jafla2-preview-work[hidden]{display:none!important}
body.embedded .jafla2-preview-work #figures{min-width:0;display:block}
body.embedded .jafla2-preview-work #figures .force-figure{max-width:100%;margin:0 auto}
body.embedded .jafla2-preview-work #math{min-width:0}
#preview-banner{font-size:13px;margin:6px 10px 12px;color:#405e68;font-weight:650}
@media(max-width:760px){body.embedded #work-area.jafla2-preview-work{grid-template-columns:minmax(0,1fr)}}
`;
const replace=(s,a,b)=>{if(s.split(a).length!==2)throw Error('Source insertion point changed: '+a.slice(0,80));return s.replace(a,b)};
let html=replace(original,'// Add the existing help choices and wire the avatar to the menu.',inject+'\n// Add the existing help choices and wire the avatar to the menu.');
html=replace(html,'context.selectedIndex=2;renderTopic();',`context.selectedIndex=4;renderTopic();
if(parent===window){
 document.body.classList.add('embedded');$('jafla-context').hidden=false;
 $('jafla-context').textContent='Bild 5 av 10 · Krafter längs samma linje';
 toggleMenu(true);
}`);
html=replace(html,'</style>',css+'</style>');
html=replace(html,'<main>','<main><p id="preview-banner">Jafla 2.0 · Förhandsvisning för lärare · Ingen AI eller elevdrift</p>');
html=replace(html,'<title>Jafla – Newtons andra lag</title>','<title>Jafla 2.0 – elevvy, förhandsvisning</title>');
// Prevent accidental use as a second public panel: output is an explicit review file.
if(process.argv.length!==3)throw Error('Pass a review artifact path');
const output=resolve(process.argv[2]);
if(output.startsWith(root))throw Error('Write review artifacts outside the repository');
writeFileSync(output,html,'utf8');
console.log('Generated source-pinned offline student preview: '+output);
