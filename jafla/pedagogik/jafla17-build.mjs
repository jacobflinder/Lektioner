// The pilots share the audited J15 parser and diagnosis; generate a pilot-only
// variant so the other five embedded panels remain byte-for-byte unchanged.
import fs from 'node:fs';
const replace=(s,a,b)=>{if(s.split(a).length!==2)throw Error('Missing/ambiguous J17 anchor: '+a.slice(0,60));return s.replace(a,b)};
export function pilotRuntime(runtime){
 let out=replace(runtime,"let s=String(raw).trim().replace(/[−–]/g", "let s=String(raw).trim().replace(/(?<![\\d.,])\\d{1,3}(?:[ \\u00a0\\u202f]\\d{3})+(?!\\d|[ \\u00a0\\u202f]+\\d)/g, v=>v.replace(/[ \\u00a0\\u202f]/g,'' )).replace(/[−–]/g");
 out=replace(out,"if(!/^[0-6]$/.test(t||''))throw Error('range');","if(!/^\\d{1,2}$/.test(t||'')||Number(t)>20)throw Error('range');");
 out=replace(out,"if(possible.size===1)return", "if(/^Bestäm (?:sin|cos) 45°/.test(q.prompt)&&same(a,parse('1/2')))return {status:'wrong',known:true,text:'Kan du ha läst av 30° eller 60°? Jämför vinkeln med den halva kvadratens 45°. Vilken katet och hypotenusa hör till vinkeln?'};\n if(possible.size===1)return");
 return out+'\n'+fs.readFileSync('jafla/pedagogik/jafla17-shared.js','utf8')+'\n'+fs.readFileSync('jafla/pedagogik/jafla18-memory.js','utf8');
}
export function pilotUI(ui){
 const start=ui.indexOf('  function insert('),end=ui.indexOf("  input.addEventListener('input',refresh);",start);
 if(start<0||end<0)throw Error('J17 keyboard anchor');
 let result=ui.slice(0,start)+'  Jafla17Keyboard(input,tools,refresh,q.pairAngles);\n'+ui.slice(end);
 result=replace(result,"  previous=q.prompt;","  previous=q.prompt; $('feedback').dataset.j18Task=String(taskSerial);");
 result=replace(result,"   attempts++;","   attempts++;\n   const root=slide===2?2:slide===5&&/30°/.test(q.prompt)?3:slide===7?Number(/√([23])/.exec(q.prompt)?.[1]):0;\n   if(root===2||root===3)send('jafla18:attempt',{index:slide,root,task:taskSerial,correct:a.status==='correct',known:a.known===true,assisted:usedHelp,first:attempts===1});");
 result=replace(result,"   revealed++;","   if([2,5,7].includes(slide)&&/förläng|nämnaren.*rot/i.test(s.title+' '+s.body))send('jafla18:shown',{index:slide,code:'radical',step:Math.min(7,revealed)});\n   revealed++;");
 result=replace(result,"explanation.textContent=q.prompt;$('explain').append(explanation);","explanation.textContent=q.prompt;const fraction=/^Skriv (\\d+)\\/√([23]) exakt med heltal i nämnaren[.]$/.exec(q.prompt);if(fraction){explanation.replaceChildren(document.createTextNode('Skriv '));const span=document.createElement('span');span.innerHTML=J15.preview(fraction[1]+'/sqrt('+fraction[2]+')');explanation.append(span,document.createTextNode(' exakt med heltal i nämnaren.'))}$('explain').append(explanation);");
 return result+String.raw`
 window.addEventListener('message',e=>{
  if(e.source!==parent||e.origin!==origin)return;
  const d=e.data,feedback=$('feedback');
  if(d?.type==='jafla18:clear'){feedback.querySelectorAll('[data-j18-recall]').forEach(x=>x.remove());return}
  if(d?.type!=='jafla18:recall'||d.index!==index||String(d.task)!==feedback.dataset.j18Task||![2,3].includes(d.root)||feedback.hidden||!['praise','offer'].every(k=>typeof d[k]==='boolean'))return;
  feedback.querySelectorAll('[data-j18-recall]').forEach(x=>x.remove());
  if(!d.praise&&!d.offer)return;
  const box=document.createElement('div');box.dataset.j18Recall='';box.style.cssText='margin-top:8px;padding:8px;border:1px solid #aac2c6;border-radius:8px;background:#fff';
  const p=document.createElement('p');p.textContent=d.praise?'Nu klarade du en ny uppgift själv efter tidigare stöd. Bra jobbat!':'Vill du se igen varför vi får förlänga med roten ur '+(d.root===2?'två':'tre')+'?';box.append(p);
  if(d.offer){const yes=button('Visa återblick',()=>{const t=document.createElement('p');t.textContent='Multiplicera med 1 skrivet som samma positiva rot i täljare och nämnare. Då bevaras värdet i bråket.';box.append(t);const formula=document.createElement('div');const hand=document.createElement('span');hand.className='j17-point';hand.setAttribute('aria-label','Jafla pekar');formula.append(hand);const m=document.createElement('span');m.innerHTML='<math><mfrac><msqrt><mn>'+d.root+'</mn></msqrt><msqrt><mn>'+d.root+'</mn></msqrt></mfrac><mo>=</mo><mn>1</mn></math>';formula.append(m);box.append(formula);yes.disabled=true});box.append(yes)}
  box.append(button('Stäng återblick',()=>box.remove()));feedback.append(box);
 });
 `;
}
export function pilotPoint(html){
 const fy=fs.readFileSync('fy1/kapitel-2/kursstart-jafla.js','utf8');
 const css=fy.match(/\.jf-gesture\{display:inline-block[^\n]+/)[0].replace(/^\.jf-gesture/,'.j17-point');
 const style='/* J17 pointer begin */\n'+css+'\n.j17-point{float:left;margin:0 10px 6px 0}.j17-point{animation:j17-point-once 900ms steps(5,end) 1 forwards}@keyframes j17-point-once{from{background-position:0% center}to{background-position:100% center}}@media(prefers-reduced-motion:reduce){.j17-point{animation:none;background-position:100% center}}\n/* J17 pointer end */';
 const script='/* J17 pointer JS begin */\n'+fs.readFileSync('jafla/pedagogik/jafla17-point.js','utf8')+'\n'+fs.readFileSync('jafla/pedagogik/jafla17-exact-local.js','utf8')+'\n/* J17 pointer JS end */';
 function block(h,a,b,v,close){const i=h.indexOf(a);if(i>=0)return h.slice(0,i)+v+h.slice(h.indexOf(b,i)+b.length);const j=h.lastIndexOf(close);return h.slice(0,j)+v+'\n'+h.slice(j)}
 return block(block(html,'/* J17 pointer begin */','/* J17 pointer end */',style,'</style>'),'/* J17 pointer JS begin */','/* J17 pointer JS end */',script,'</script>');
}
export function generateFy(runtime,check){
 const path='jafla/pedagogik/jafla17-runtime.generated.js',out=pilotRuntime(runtime);
 if(check){if(fs.readFileSync(path,'utf8')!==out)throw Error('Outdated J17 runtime')}
 else fs.writeFileSync(path,out);
 const fy='fy1/kapitel-2/kursstart-jafla.js',before=fs.readFileSync(fy,'utf8');
 const start='/* J17 generated runtime begin */',end='/* J17 generated runtime end */';
 const block=start+'\n'+out+'\n'+fs.readFileSync('fy1/kapitel-2/jafla17-fy-tasks.js','utf8')+'\n'+end+'\n';
 const previous=before.startsWith(start)?before.slice(before.indexOf(end)+end.length+1):before;
 const result=block+previous;
 if(check){if(result!==before)throw Error('Outdated J17 Fy1 inline runtime')}
 else fs.writeFileSync(fy,result);
}

export function generateExactMemory(check){
 const p='mato1c/kapitel-4/exakta-trigonometriska-varden/jafla.js',before=fs.readFileSync(p,'utf8');
 const a='/* J18 shared memory begin */',b='/* J18 shared memory end */';
 const block=a+'\n'+fs.readFileSync('jafla/pedagogik/jafla18-memory.js','utf8')+'\n'+b+'\n';
 const previous=before.startsWith(a)?before.slice(before.indexOf(b)+b.length+1):before;
 const out=block+previous;
 if(check){if(out!==before)throw Error('Outdated J18 parent memory')}else fs.writeFileSync(p,out);
}
