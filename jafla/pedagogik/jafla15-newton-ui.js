/* Newton adapter: keep the original pilot menu and solution bank unchanged. */
{
const engine=createJafla15(),practice=createNewtonPractice(engine);
const own=button('Träna med eget svar',ownAnswer);own.dataset.key='own';$('actions').append(own);
const refreshOwn=()=>{own.hidden=!practice.supported.includes(Number(context.value))||embeddedIndex===9};
context.addEventListener('change',refreshOwn);
new MutationObserver(refreshOwn).observe($('topic'),{childList:true});
window.addEventListener('message',e=>{if(e.source===parent&&e.origin===new URL(location.href).origin&&e.data?.type==='jafla:context')refreshOwn()});
function ownAnswer(){
 const i=Number(context.value);if(!practice.supported.includes(i)||embeddedIndex===9)return;
 let serial=0,level=1,streak=0,previous='';
 function next(){
  clear();$('result').hidden=false;$('heading').textContent='Träna med eget svar';setPose(2,'Pröva själv!');
  for(const b of $('actions').children)b.setAttribute('aria-pressed',String(b===own));
  const taskLevel=level;let taskSerial=serial++,q=practice.make(i,taskSerial,taskLevel);for(let tries=0;tries<11&&q.prompt===previous;tries++){taskSerial=serial++;q=practice.make(i,taskSerial,taskLevel)}previous=q.prompt;$('explain').textContent=q.prompt;
  $('figures').innerHTML=q.figure;$('work-area').hidden=false;$('math').hidden=false;
  const form=document.createElement('form');form.className='j15-form';
  const label=document.createElement('label');label.textContent='Ditt svar ('+q.unit+')';
  const input=document.createElement('input');input.type='text';input.autocomplete='off';input.spellcheck=false;input.maxLength=120;input.placeholder='Skriv tal eller uttryck';label.append(input);
  const check=document.createElement('button');check.type='button';check.textContent='Kontrollera';form.append(label,check);
  const keys=document.createElement('div');keys.className='j15-keyboard';keys.setAttribute('role','group');keys.setAttribute('aria-label','Matematiska tecken');
  const preview=document.createElement('div');preview.className='j15-preview';preview.hidden=true;
  const refresh=()=>{if(!input.readOnly)j15React(false, !input.value.trim());preview.hidden=!input.value.trim();if(preview.hidden){preview.replaceChildren();return}try{preview.innerHTML='<small>Så läser Jafla ditt uttryck:</small>'+engine.previewAnswer(q,input.value)}catch{preview.textContent='Uttrycket är ännu inte fullständigt eller entydigt.'}};
  function insert(text,offset=text.length){if(input.readOnly)return;let a=input.selectionStart??input.value.length,b=input.selectionEnd??a;if(input.value.length-b+a+text.length>input.maxLength)return;input.setRangeText(text,a,b,'end');input.focus();input.setSelectionRange(a+offset,a+offset);refresh()}
  for(const [name,desc,str,offset] of [['a/b','Infoga bråk','/()',2],['√','Infoga kvadratrot','√()',2],['²','Kvadrera','^2',2],['10ⁿ','Tiopotens','×10^()',5],['( )','Parenteser','()',1],['−','Minustecken','−',1],['·','Multiplikation','·',1],[',','Decimaltecken',',',1]]){const b=button(name,()=>insert(str,offset));b.setAttribute('aria-label',desc);b.addEventListener('pointerdown',e=>e.preventDefault());keys.append(b)}
  input.addEventListener('input',refresh);
  const controls=document.createElement('div');controls.className='nav';
  const feedback=document.createElement('p');feedback.className='feedback';feedback.setAttribute('role','status');feedback.hidden=true;
  const say=s=>{feedback.textContent=s;feedback.hidden=false};
  let usedHelp=false,correct=false,attempts=0,wrong=0,stepIndex=0;
  $('choices').append(form,keys,preview,feedback);
  const diagnosis=mountJ15Diagnosis(engine,q,engine.diagnose(q,'newton',i,taskSerial,taskLevel),$('choices'),()=>{usedHelp=true;streak=0});
  const diagnoseButton=button('Undersök mina mellanled',()=>diagnosis.start());
  bindJ15Answer(form,input,check,()=>{if(correct||!input.value.trim())return;const a=engine.assess(q,input.value);say(a.text);j15React(a.status==='correct');if(a.status==='unsupported')return;attempts++;if(a.status==='correct'){correct=true;diagnosis.hide();diagnoseButton.disabled=true;input.readOnly=true;check.disabled=true;keys.querySelectorAll('button').forEach(b=>b.disabled=true);if(attempts===1&&!usedHelp){if(++streak>=2){level=Math.min(2,level+1);streak=0;say(a.text+' Två uppgifter utan ledtråd!')}}else{streak=0;say(a.text+' Pröva en ny uppgift utan ledtråd.')}}else{streak=0;if(a.status==='wrong'){diagnosis.start();if(++wrong===2)level=Math.max(0,level-1)}}});
  const hint=button('Ge mig en ledtråd',()=>{usedHelp=true;streak=0;say(q.hint)});
  const reveal=button('Visa nästa steg',()=>{if(stepIndex>=q.steps.length)return;usedHelp=true;streak=0;let s=q.steps[stepIndex++];if(s.figure)$('figures').innerHTML=s.figure;const article=document.createElement('article');article.className='solution-step';const title=document.createElement('h3');title.textContent='Steg '+stepIndex+' · '+s.title;const body=document.createElement('div');body.innerHTML=s.body;article.append(title,body);$('math').append(article);annotateMath(article);if(stepIndex===q.steps.length){reveal.disabled=true;reveal.textContent='Hela lösningen visas'}});
  controls.append(diagnoseButton,hint,reveal,button('Ny uppgift',()=>{if(!correct)streak=0;next()}),button('Till förklaringen',()=>choose('Jag fattar inte','basic')));
  $('choices').append(controls);
 }
 next();
}
refreshOwn();
}
