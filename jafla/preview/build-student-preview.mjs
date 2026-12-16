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
const helpers=read('jafla/figurer/expression.mjs').replace('export function decimalGrid(', 'function decimalGrid(').replace('export function compileExpression(', 'function compileExpression(');
const source=read('jafla/figurer/engine.mjs');
const dependency="import {compileExpression,decimalGrid} from './expression.mjs';";
if(source.split(dependency).length!==2||!helpers.includes('function decimalGrid(')||!helpers.includes('function compileExpression(')||/^\s*(?:import|export)\s/m.test(helpers))throw Error('Unexpected expression dependency');
const engine=helpers+'\n'+source.replace(dependency,'').replace('export function figure(', 'function jafla2Figure(');
if(/^\s*(?:import|export)\s/m.test(engine))throw Error('Unbundled preview module');
if(!engine.includes('function jafla2Figure(')||/<\/script/i.test(engine))throw Error('Unexpected engine source');
const inject=`
${engine}
// All original 1.0 help actions are kept. Only the simple example on image 5
// uses the new deterministic renderer; the rest still use 1.0.
const previewBaseChoose=choose,previewBaseClear=clear,previewBaseReveal=revealNext,previewBaseTopic=renderTopic;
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
 previewUpdateFigureQuestion();
}
clear=function(){previewRequest=null;previewStep=0;$('work-area').classList.remove('jafla2-preview-work');previewBaseClear();previewUpdateFigureQuestion();};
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
// Suggestions follow the exact source-pinned Newton lesson order.
// They are questions, not answers, and never submit automatically.
const previewQuestions=[
 ['Varför står lådan still trots att jag trycker?','Hur fungerar vilofriktion?','Vad händer när krafterna tar ut varandra?'],
 ['Vilken kraftpil ska jag titta på först?','Hur påverkar friktionen accelerationen?','Varför spelar massan roll?'],
 ['Vad menas med kraftresultanten?','Hur använder jag kraftlagen?','Vad är skillnaden mellan hastighet och acceleration?'],
 ['Vilken riktning ska jag välja som positiv?','Hur räknar jag ut kraftresultanten?','Vilken massa ska jag sätta in?'],
 ['Varför subtraherar vi krafterna?','Hur väljer jag positiv riktning?','Hur får jag fram accelerationen?'],
 ['Hur ritar jag parallellogrammet?','Varför använder vi Pythagoras?','Vilken riktning har kraftresultanten?'],
 ['Varför ligger resultanten mitt emellan krafterna?','Varför ska jag vänta med att avrunda?','Hur räknar jag vidare med rotuttrycket?'],
 ['Hur väljer jag vilket system jag ska räkna på?','Varför använder vi båda massorna?','Hur bestämmer jag spännkraften?'],
 ['Hur börjar jag med en kraftfigur?','När behöver jag använda Pythagoras?','Hur kontrollerar jag mitt svar?']
];
function previewTextRequest(question,index){
 if(typeof question!=='string'||!question.trim()||question.length>3000||!Number.isInteger(index)||index<0||index>=previewQuestions.length)return null;
 return {course:'Fy1',lesson:'fy1/kapitel-4/newtons-andra-lag/',slide:'bild-'+(index+1),question:question.trim()};
}
function previewQuestionIndex(){return embeddedIndex===-1?Number(context.value):embeddedIndex;}
function previewFigureReference(){return previewRequest&&previewQuestionIndex()===4?{figureId:'offline-force-variant-'+(previewVariant+1),step:previewStep}:null;}
function previewUpdateFigureQuestion(){
 const ref=previewFigureReference(),button=$('ask-about-step'),label=$('question-scope');
 button.hidden=!ref;label.textContent=ref?(ref.step===0?'Frågan gäller figuren och givna värden.':'Frågan gäller figuren och visat steg '+ref.step+' av 2.'):'Frågan gäller den aktuella lektionsbilden.';
}
$('ask-about-step').addEventListener('click',()=>{
 if(!previewFigureReference())return;
 const field=$('student-question');if(!field.value.trim())field.value='Varför gör vi så här?';
 field.focus();field.scrollIntoView({block:'nearest'});
});
function previewUpdateQuestions(){
 const index=previewQuestionIndex(),form=$('student-question-form'),field=$('student-question'),suggestions=$('student-question-suggestions');
 field.value='';$('student-question-status').textContent='';suggestions.replaceChildren();
 const questions=previewQuestions[index];
 form.hidden=!questions;
 if(!questions)return;
 for(const question of questions){
  const button=document.createElement('button');button.type='button';button.className='question-suggestion';button.textContent=question;
  button.addEventListener('click',()=>{field.value=question;$('student-question-status').textContent='';field.focus();});
  suggestions.append(button);
 }
}
renderTopic=function(){previewBaseTopic();previewUpdateQuestions();};
$('student-question-form').addEventListener('submit',event=>{
 event.preventDefault();
 const draft=previewTextRequest($('student-question').value,previewQuestionIndex()),ref=previewFigureReference();
 $('student-question-status').textContent=draft?
  (ref?'Frågan gäller figurvariant '+(previewVariant+1)+', visat steg '+ref.step+'. ':'Frågan har rätt lektionskontext. ')+'Förhandsvisningen är offline – ingen fråga har skickats och inget AI-svar har skapats.':
  'Skriv en fråga (högst 3 000 tecken). Fri dialog är inte tillgänglig vid den individuella avstämningen.';
});
$('student-question').addEventListener('input',()=>{$('student-question-status').textContent='';});
`;
const css=`
body.embedded #work-area.jafla2-preview-work{display:grid;grid-template-columns:minmax(0,.94fr) minmax(0,1.06fr);gap:14px;align-items:start}
body.embedded #work-area.jafla2-preview-work:has(#math[hidden]){grid-template-columns:minmax(0,1fr)}
body.embedded #work-area.jafla2-preview-work[hidden]{display:none!important}
body.embedded .jafla2-preview-work #figures{min-width:0;display:block}
body.embedded .jafla2-preview-work #figures .force-figure{max-width:100%;margin:0 auto}
body.embedded .jafla2-preview-work #math{min-width:0}
#ask-about-step{margin:8px 0;min-height:44px;background:var(--soft);border-color:var(--accent);font-weight:600;max-width:100%}
#preview-banner{font-size:13px;margin:6px 10px 12px;color:#405e68;font-weight:650}
.student-question-form{display:grid;gap:8px;margin:12px 0 18px;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--panel)}
.student-question-form h3{margin:0;font-size:16px}.question-suggestions{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}.question-suggestions .question-suggestion{font-size:14px;text-align:left;background:var(--soft);border-color:var(--line);padding:8px 10px;min-height:44px;max-width:100%;overflow-wrap:anywhere}.question-suggestions .question-suggestion:hover{border-color:var(--accent)}
.student-question-form label{font-size:16px}.student-question-form textarea{display:block;width:100%;min-width:0;resize:vertical;min-height:84px;font:inherit;color:var(--ink);background:var(--panel);padding:10px;border:1px solid var(--line);border-radius:8px}.student-question-form textarea:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.student-question-form button[type=submit]{justify-self:end;background:var(--accent);color:white;min-height:44px;font-weight:650}.student-question-form .note{margin:0}.student-question-form [role=status]{margin:0;overflow-wrap:anywhere}.student-question-form [role=status]:empty{display:none}
@media(max-width:520px){.student-question-form button[type=submit]{width:100%}.question-suggestions{display:grid;grid-template-columns:minmax(0,1fr)}}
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
html=replace(html,'<div class="actions" id="actions"></div>','<form id="student-question-form" class="student-question-form" novalidate><h3 id="question-suggestions-heading">Vanliga frågor om den här bilden</h3><div id="student-question-suggestions" class="question-suggestions" role="group" aria-labelledby="question-suggestions-heading"></div><label for="student-question">Ställ en egen fråga till Jafla</label><p class="note" id="question-scope">Frågan gäller den aktuella lektionsbilden.</p><textarea id="student-question" rows="3" maxlength="3000" autocomplete="off" placeholder="Skriv din fråga eller visa hur du har räknat …" aria-describedby="student-question-note"></textarea><p id="student-question-note" class="note">Förhandsvisning: ingen text skickas. Skriv inte personuppgifter.</p><button type="submit">Skicka fråga</button><p id="student-question-status" class="note" role="status" aria-live="polite"></p></form><div class="actions" id="actions"></div>');
html=replace(html,'<div class="followup" id="followup" hidden></div>','<button id="ask-about-step" type="button" class="step-question-button" hidden>Fråga om figuren eller detta steg</button><div class="followup" id="followup" hidden></div>');
html=replace(html,'<main>','<main><p id="preview-banner">Jafla 2.0 · Förhandsvisning för lärare · Ingen AI eller elevdrift</p>');
html=replace(html,'<title>Jafla – Newtons andra lag</title>','<title>Jafla 2.0 – elevvy, förhandsvisning</title>');
// Prevent accidental use as a second public panel: output is an explicit review file.
if(process.argv.length!==3)throw Error('Pass a review artifact path');
const output=resolve(process.argv[2]);
if(output.startsWith(root))throw Error('Write review artifacts outside the repository');
writeFileSync(output,html,'utf8');
console.log('Generated source-pinned offline student preview: '+output);
