const J15=createJafla15();
const J15Kind=__J15_LESSON_KIND__;
function ownAnswer(){
 const slide=index;if(!J15.map[J15Kind]?.[slide])return;
 let serial=0,level=1,streak=0,previous='';
 function next(){
  clear();$('heading').textContent='Träna med eget svar';$('result').hidden=false;$('face').src=poses[2];
  const taskLevel=level;let taskSerial=serial++;let q=J15.make(J15Kind,slide,taskSerial,taskLevel);
  for(let tries=0;tries<11&&q.prompt===previous;tries++){taskSerial=serial++;q=J15.make(J15Kind,slide,taskSerial,taskLevel)}
  previous=q.prompt;
  const explanation=document.createElement('p');explanation.textContent=q.prompt;$('explain').append(explanation);
  $('figure').innerHTML=q.figure;
  const form=document.createElement('form');form.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:end;min-width:0';
  const label=document.createElement('label');label.style.cssText='flex:1 1 160px;min-width:0;display:grid;gap:5px';
  const cap=document.createElement('span');cap.textContent=(q.pairAngles?'Båda vinklarna – skilj med ;':'Ditt svar')+(q.unit?' ('+q.unit+')':'');const input=document.createElement('input');input.type='text';input.inputMode='text';input.maxLength=120;input.autocomplete='off';input.spellcheck=false;input.placeholder=q.pairAngles?'t.ex. 12,34; 56,78':'Skriv tal eller uttryck';input.style.cssText='font:inherit;width:100%;min-height:44px;padding:8px;border:1px solid #aac3c9;border-radius:8px';
  label.append(cap,input);const check=document.createElement('button');check.type='button';check.textContent='Kontrollera';form.append(label,check);$('choices').append(form);

  // Native MathML preview displays the entered structure, never the evaluated answer.
  const tools=document.createElement('div');tools.className='j15-keyboard';tools.setAttribute('role','group');tools.setAttribute('aria-label','Matematiska tecken');
  const preview=document.createElement('div');preview.className='j15-preview';preview.setAttribute('aria-label','Matematisk förhandsvisning');
  const previewLabel=document.createElement('span');previewLabel.textContent='Så läser Jafla ditt uttryck:';
  const display=document.createElement('div');preview.append(previewLabel,display);preview.hidden=true;
  const refresh=()=>{if(!input.readOnly)j15React(false, !input.value.trim());
   if(!input.value.trim()){preview.hidden=true;display.replaceChildren();return}
   preview.hidden=false;
   try{display.innerHTML=J15.previewAnswer(q,input.value)}catch{display.textContent='Uttrycket är ännu inte fullständigt eller entydigt.'}
  };
  function insert(text,offset=text.length){
   if(input.readOnly)return;
   const start=input.selectionStart??input.value.length,end=input.selectionEnd??start;
   if(input.value.length-(end-start)+text.length>input.maxLength)return;
   input.setRangeText(text,start,end,'end');input.focus();input.setSelectionRange(start+offset,start+offset);refresh();
  }
  function key(label,desc,action){const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-label',desc);b.addEventListener('pointerdown',e=>e.preventDefault());b.addEventListener('click',action);tools.append(b)}
  key('a/b','Infoga bråk',()=>{let selected=input.value.slice(input.selectionStart,input.selectionEnd);if(selected)insert('('+selected+')/()',selected.length+4);else if((input.selectionStart??0)>0)insert('/()',2);else insert('()/()',1)});
  key('√','Infoga kvadratrot',()=>{let selected=input.value.slice(input.selectionStart,input.selectionEnd);if(selected)insert('√('+selected+')');else insert('√()',2)});
  key('²','Kvadrera',()=>{let selected=input.value.slice(input.selectionStart,input.selectionEnd);if(selected)insert('('+selected+')^2');else insert('^2')});
  key('10ⁿ','Tiopotens',()=>{const at=input.selectionStart??0;insert(at>0?'×10^()':'10^()',at>0?5:4)});
  key('( )','Infoga parenteser',()=>{let selected=input.value.slice(input.selectionStart,input.selectionEnd);if(selected)insert('('+selected+')');else insert('()',1)});
  key('−','Minustecken',()=>insert('−'));key('·','Multiplikation',()=>insert('·'));key(',','Decimaltecken',()=>insert(','));
  if(q.pairAngles)key(';','Skilj vinklarna åt',()=>insert('; '));
  input.addEventListener('input',refresh);
  $('choices').append(tools,preview);

  const format=document.createElement('details');format.className='j15-input-help';format.style.cssText='font-size:14px;color:#405962;min-width:0';const summary=document.createElement('summary');summary.textContent='Hjälp med att skriva svaret';const info=document.createElement('p');info.textContent=q.pairAngles?'Skriv två vinklar i grader, med eller utan gradtecken, med semikolon mellan. Ordningen spelar ingen roll.':'Skriv talet eller uttrycket i den angivna enheten. Du kan även skriva den angivna enheten efter uttrycket. Använd tangentbordet eller symbolknapparna.';format.append(summary,info);$('choices').append(format);
  let attempts=0,wrongAttempts=0,usedHelp=false,correct=false,revealed=0,lowered=false;
  const feedback=(s)=>{$('feedback').setAttribute('role','status');$('feedback').setAttribute('aria-live','polite');$('feedback').textContent=s;$('feedback').hidden=false};
  const diagnosis=mountJ15Diagnosis(J15,q,J15.diagnose(q,J15Kind,slide,taskSerial,taskLevel),$('choices'),()=>{usedHelp=true;streak=0});
  const diagnoseButton=button('Undersök mina mellanled',()=>diagnosis.start());
  bindJ15Answer(form,input,check,()=>{
   if(correct||!input.value.trim())return;
   const a=J15.assess(q,input.value);
   feedback(a.text);
   j15React(a.status==='correct');if(a.status==='unsupported')return;
   attempts++;
   if(a.status==='correct'){
    correct=true;diagnosis.hide();diagnoseButton.disabled=true;check.disabled=true;input.readOnly=true;tools.querySelectorAll('button').forEach(b=>b.disabled=true);
    if(attempts===1&&!usedHelp){streak++;if(streak>=2){level=Math.min(2,level+1);streak=0;feedback(a.text+' Två uppgifter utan ledtråd!')}}else{streak=0;feedback(a.text+' Pröva en ny uppgift utan ledtråd.');}
   }else{
    streak=0;if(a.status==='wrong'){wrongAttempts++;diagnosis.start()}
    if(wrongAttempts>=2&&!lowered){level=Math.max(0,level-1);lowered=true;}
   }
  });
  const hint=button('Ge mig en ledtråd',()=>{usedHelp=true;streak=0;feedback(q.hint)});
  const reveal=button('Visa nästa steg',()=>{
   if(revealed>=q.steps.length)return;usedHelp=true;streak=0;
   const s=q.steps[revealed];let pair=$('steps').lastElementChild;
   if(!pair){pair=document.createElement('div');pair.className='solution-pair';const side=document.createElement('div');side.append(...$('figure').childNodes);const work=document.createElement('div');work.className='pair-steps';pair.append(side,work);$('steps').append(pair)}
   if(s.figure)pair.firstElementChild.innerHTML=s.figure;
   const article=document.createElement('article');article.className='solution-step';const title=document.createElement('h3');title.textContent='Steg '+(revealed+1)+' · '+s.title;article.append(title);const content=document.createElement('div');content.innerHTML=s.body;article.append(content);pair.lastElementChild.append(article);
   revealed++;if(revealed===q.steps.length){reveal.disabled=true;reveal.textContent='Hela lösningen visas'}
  });
  $('nav').append(diagnoseButton,hint,reveal,button('Ny uppgift',()=>{if(!correct)streak=0;next()}),button('Till förklaringen',()=>choose('basic','Jag fattar inte')));
 }
 next();
}

