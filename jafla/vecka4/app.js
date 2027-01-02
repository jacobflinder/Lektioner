'use strict';
const $=id=>document.getElementById(id),engine=createWeek4Engine();
const params=new URLSearchParams(location.search),embedded=params.get('embedded')==='1';
const messageTarget=location.protocol==='file:'?'*':location.origin;
let initialRepeat=embedded&&params.get('repeat')==='1';
let fyAttempts=0,fyCurrentTask=0;
let lesson,topic=0,serial=Math.max(0,Number(params.get('serial'))||0),q,shown=0,assisted=false,independent=false,repeated=false;
const seenPrompts=new Set();
const addOption=(el,text,value)=>{const o=document.createElement('option');o.textContent=text;o.value=value;el.append(o)};
V4.forEach(x=>addOption($('lesson'),x.course+' · '+x.title,x.id));
const setFace=n=>{const avatar=document.querySelector(".avatar");if(avatar)avatar.src="../avatar/pose-"+n+".jpg"};
function begin(solo=false){
 fyAttempts=0;fyCurrentTask++;
 setFace(2);
 independent=solo;assisted=false;shown=0;q=task(lesson.id,topic,serial++);
 if(solo){for(let i=0;i<4&&seenPrompts.has(q.prompt);i++){const candidate=task(lesson.id,topic,serial++);if(!seenPrompts.has(candidate.prompt)){q=candidate;break}}}
 repeated=seenPrompts.has(q.prompt)||initialRepeat;initialRepeat=false;seenPrompts.add(q.prompt);
 if(embedded)parent.postMessage({type:'j15-practice-task',prompt:q.prompt},messageTarget);
 if(q.pairExpected)q.pairAngles=q.pairExpected;
 $('prompt').innerHTML=promptMarkup(q);$('visual').innerHTML=q.figure;$('steps').replaceChildren();$('feedback').textContent='';$('reason').value='';$('answer').value='';$('preview').replaceChildren();$('options').replaceChildren();$('symbols').replaceChildren();$('diagnosis').hidden=true;$('cp-answer').value='';$('cp-feedback').textContent='';
 $('mode').textContent=solo&&repeated?'Den här uppgiften har redan visats. Pröva igen utan hjälp; det är återkallning av samma uppgift.':solo?'Egen prövning – hjälp och lösningssteg är dolda. Börja med ett eget försök.':'Öva med stöd – välj hjälp när du behöver den.';
 $('support').hidden=solo;$('answer-label').hidden=!!q.options;$('format').hidden=!!q.options;
 $('answer-label').firstChild.textContent=(q.pairAngles?'Båda vinklarna med semikolon mellan':'Ditt svar')+(q.unit?' ('+q.unit+')':'');
 $('answer').required=!q.options;$('check').disabled=false;$('step').disabled=false;
 if(q.options)q.options.forEach((text,i)=>{const label=document.createElement('label'),input=document.createElement('input');input.type='radio';input.name='option';input.value=i;input.required=true;const span=document.createElement('span');span.innerHTML=text;label.append(input,span);$('options').append(label)});
 if(!q.options){
  const keys=[['a/b','()/()',1],['√','sqrt()',5],['²','^2',2],['10ⁿ','10^()',4],['( )','()',1],['−','−',1],['·','·',1]];
  if(lesson.course==='Ma5')keys.unshift(['!','!',1]);
  if(q.pairAngles)keys.push([';','; ',2]);
  for(const [label,text,caret] of keys){const button=document.createElement('button');button.type='button';button.textContent=label;button.addEventListener('pointerdown',e=>e.preventDefault());button.onclick=()=>{const input=$('answer'),start=input.selectionStart??input.value.length,end=input.selectionEnd??start;if(input.value.length-end+start+text.length>120)return;input.setRangeText(text,start,end,'end');input.focus();input.setSelectionRange(start+caret,start+caret);input.dispatchEvent(new Event('input',{bubbles:true}))};$('symbols').append(button)}
 }
 $('diagnose').disabled=!q.checkpoint;
}
function changeLesson(initialTopic=0){lesson=V4.find(x=>x.id===$('lesson').value);$('title').textContent=lesson.title;$('summary').textContent=lesson.summary;$('source').href='../../'+lesson.path;$('topic').replaceChildren();lesson.topics.forEach((t,i)=>addOption($('topic'),t,i));topic=Number.isSafeInteger(initialTopic)&&initialTopic>=0&&initialTopic<lesson.topics.length?initialTopic:0;$('topic').value=String(topic);begin(embedded&&params.get('mode')==='test');history.replaceState(null,'','#'+lesson.id)}
$('lesson').onchange=()=>changeLesson();$('topic').onchange=()=>{topic=Number($('topic').value);begin()};$('new').onclick=()=>begin();$('transfer').onclick=()=>begin(true);
$('answer').oninput=()=>{try{$('preview').innerHTML=engine.previewAnswer(q,$('answer').value)}catch{$('preview').textContent=$('answer').value?'Uttrycket är ännu inte fullständigt eller entydigt.':''}};
$('answer-form').onsubmit=e=>{e.preventDefault();let result;
 if(q.options){const selected=$('options').querySelector(':checked');if(!selected)return;result={status:Number(selected.value)===q.correct?'correct':'wrong',text:Number(selected.value)===q.correct?'Valet stämmer. Motivera varför.':'Valet stämmer inte. Jämför med definitionen eller undersök ett mellanled.'}}
 else result=engine.assess(q,$('answer').value);
 setFace(result.status==='correct'?0:2);
 $('feedback').textContent=result.text+(result.status==='correct'?(independent&&!assisted&&repeated?' Rätt på en tidigare visad uppgift. Motivera metoden igen.':independent&&!assisted?' Du klarade just denna uppgift utan öppnad hjälp. Motivera nu metoden.':' Gör också en ny uppgift utan hjälp.'):'');
 if(result.status==='unsupported')return;
 if(embedded&&lesson.course==='Fy1')parent.postMessage({type:'j18-fy-practice-attempt',task:fyCurrentTask,correct:result.status==='correct',known:result.known===true,assisted,first:++fyAttempts===1},messageTarget);
 if(result.status==='correct')$('check').disabled=true;
 if(independent&&result.status!=='correct'){$('support').hidden=false;independent=false;assisted=true;$('mode').textContent='Eget försök genomfört. Du kan nu använda stöd. Den här uppgiften räknas därefter som övning med hjälp.'}
};
$('hint').onclick=()=>{setFace(1);assisted=true;$('feedback').textContent=q.hint};
$('step').onclick=()=>{setFace(1);assisted=true;if(shown>=q.steps.length)return;const s=q.steps[shown++],section=document.createElement('section'),h=document.createElement('h3'),p=document.createElement('p');h.textContent=shown+'. '+s.title;p.innerHTML=s.text;section.append(h,p);if(s.math){const div=document.createElement('div');div.className='math-lines';div.innerHTML=s.math;section.append(div)}if(s.figure)$('visual').innerHTML=s.figure;$('steps').append(section);if(embedded&&lesson.course==='Fy1')parent.postMessage({type:'j18-fy-practice-shown',step:Math.min(7,shown-1)},messageTarget);if(lesson.course==='Fy1')window.Fy1QuestionSupport?.point(section);$('step').disabled=shown===q.steps.length};
$('diagnose').onclick=()=>{if(!q.checkpoint)return;setFace(1);assisted=true;$('diagnosis').hidden=false;$('cp-prompt').textContent=q.checkpoint.prompt;$('cp-answer').focus()};
$('cp-back').onclick=()=>{$('diagnosis').hidden=true;$('answer').focus()};
$('cp-help').onclick=()=>{$('cp-feedback').textContent=q.checkpoint.help};
$('cp-form').onsubmit=e=>{e.preventDefault();const result=engine.assess({...q,pairAngles:null,unit:q.checkpoint.unit||'',exact:true,expected:q.checkpoint.expected,errors:[],follow:'Återvänd till ditt ursprungliga svar och pröva sambandet igen.'},$('cp-answer').value);$('cp-feedback').textContent=result.text+(result.status==='wrong'?' '+q.checkpoint.help:'')};
const hash=location.hash.slice(1);if(V4.some(x=>x.id===hash))$('lesson').value=hash;changeLesson(embedded?Number(params.get('topic')):0);

window.addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(V4.some(x=>x.id===id)&&$('lesson').value!==id){$('lesson').value=id;changeLesson()}});

if(embedded){
 document.documentElement.classList.add('embedded');
 $('topic').closest('label').hidden=true;
 let lastHeight=0,pending=false;
 const resize=()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;const height=Math.ceil(document.querySelector('main').getBoundingClientRect().bottom+scrollY+18);if(height!==lastHeight){lastHeight=height;parent.postMessage({type:'j15-practice-height',height},messageTarget)}})};
 new ResizeObserver(resize).observe(document.body);resize();
}

if(embedded)document.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();parent.postMessage({type:'j15-practice-close'},messageTarget)}});

