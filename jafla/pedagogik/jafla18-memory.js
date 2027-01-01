/* Local explanation memory. No network, identifiers or raw answers. */
function createJafla18Memory({individual,storage=()=>localStorage,now=()=>Date.now(),ttl=30,persistentAllowed=()=>true,course=null,courseTopics=null,volatile=false}){
 const key=course?'jafla18.course.'+course+'.v1':'jafla18.explanations.v1', day=()=>Math.floor(now()/86400000);
 const topics=course?courseTopics:{volume:{label:'Volymenheter – kant, lager och kub',max:2},radical:{label:'Förlänga bråk med en rot',max:7},prefix:{label:'Prefix och enheter',max:4},precision:{label:'Värdesiffror',max:3},density:{label:'Densitet och formelomskrivning',max:5},slope:{label:'Densitet och lutning',max:4},powers:{label:'Tiopotenser',max:5},speed:{label:'Hastighet och tid',max:5},units:{label:'Enheter och mätning',max:5},models:{label:'Fysikens modeller',max:5},proportion:{label:'Proportionalitet',max:5},exact0:{label:'Lika vinklar och sidor',max:0},exact1:{label:'Den halva kvadraten',max:0},exact2:{label:'Exakta värden för 45°',max:0},exact3:{label:'Den halva liksidiga triangeln',max:0},exact4:{label:'Exakta värden för 30° och 60°',max:0},exact5:{label:'Tangens ur sinus och cosinus',max:0},exact6:{label:'Exakta tabellvärden',max:0},exact7:{label:'Förlänga bråk med rot',max:0},exact8:{label:'Exakt triangelberäkning',max:0},exact9:{label:'Minnesstöd för exakta värden',max:0}};
 const valid=(code,step)=>Object.hasOwn(topics,code)&&Number.isInteger(step)&&step>=0&&step<=topics[code].max;
 let session=new Map(),ignored=new Set(),shownHere=new Set(),temporary={v:1,enabled:true,items:[]};
 const read=()=>{if(!individual())return null;if(volatile)return temporary.enabled?{...temporary,items:temporary.items.map(x=>({...x}))}:null;if(!persistentAllowed())return null;try{const stored=storage().getItem(key);if(stored===null)return {v:1,enabled:true,items:[]};const raw=JSON.parse(stored);if(raw?.v!==1||raw.enabled!==true||!Array.isArray(raw.items))return null;
 const items=raw.items.filter(x=>x&&valid(x.code,x.step)&&Number.isInteger(x.day)&&x.day<=day()&&day()-x.day<ttl).map(({code,step,day})=>({code,step,day}));const clean={v:1,enabled:true,items:[...new Map(items.map(x=>[x.code,x])).values()]};if(JSON.stringify(raw)!==JSON.stringify(clean))write(clean);return clean}catch{return null}};
 function write(data){if(volatile){temporary=data;return true}try{storage().setItem(key,JSON.stringify(data));return true}catch{return false}}
 function enable(){return individual()&&(volatile||persistentAllowed())&&write({v:1,enabled:true,items:[]})}
 function disable(){if(!individual())return false;write({v:1,enabled:false,items:[]});reset()}
 function erase(){const data=read();if(data)write({v:1,enabled:true,items:[]});reset()}
 function remove(code){if(!individual())return;const data=read();if(data)write({...data,items:data.items.filter(x=>x.code!==code)});ignored.add(code)}
 function record(code,step){const data=read();if(!data||!valid(code,step))return false;shownHere.add(code);return write({...data,items:[...data.items.filter(x=>x.code!==code),{code,step:course?Math.max(step,data.items.find(x=>x.code===code)?.step??0):step,day:day()}]})}
 function reset(){session.clear();ignored.clear();shownHere.clear();if(volatile)temporary={v:1,enabled:temporary.enabled,items:[]}}
 function purgeLegacy(){if(volatile&&individual())try{storage().removeItem(key)}catch{}}
 function attempt(code,task,{correct,assisted=false,known=false,first=false}){
  if(course||!individual()||!Object.hasOwn(topics,code))return {};
  const old=session.get(code)||{task:null,errors:0,help:false,streak:0,offered:false};
  const different=old.task!==null&&old.task!==task;
  const priorHelp=old.help,priorErrors=old.errors;
  if(correct&&first&&!assisted){if(different||old.task===null)old.streak++;old.errors=0}
  else if(!correct){old.streak=0;if(known)old.errors++}
  else old.streak=0;
  if(assisted)old.help=true;
  const praise=!!(correct&&first&&!assisted&&different&&priorHelp);
  const suggest=!!(different&&priorErrors>=2&&old.streak<2&&!old.offered&&!ignored.has(code));
  if(suggest)old.offered=true;
  if(old.streak>=2){old.help=false;old.errors=0;ignored.add(code)}
  old.task=task;session.set(code,old);return {praise,suggest,mastered:old.streak>=2}
 }
 function recall(code){return individual()&&!ignored.has(code)&&!shownHere.has(code)&&!!read()?.items.some(x=>x.code===code)}
 function markHelp(code){if(course||!individual())return;const old=session.get(code);if(old)old.help=true}
 function dismiss(code){ignored.add(code)}
 return {key,topics,course,ttl,volatile,read,enable,disable,erase,remove,reset,record,attempt,recall,dismiss,valid,markHelp,purgeLegacy};
}
function mountJafla18Settings(memory,host,individual,currentCourseCode=()=>null){
 const root=document.createElement('details');if(memory.course)root.dataset.j18CourseSettings='';else root.dataset.j18Settings='';root.setAttribute('data-focus-exclude','');
 const summary=document.createElement('summary');summary.textContent=memory.course?'Jaflas kursminne på den här enheten':'Jaflas lokala elevminne';root.append(summary);
 const body=document.createElement('div');root.append(body);host.append(root);
 const btn=(name,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=fn;body.append(b);return b};
 function clearRecaps(){document.querySelectorAll(memory.course?"[data-j18-course-recap]":"[data-j18-recall]").forEach(x=>{if(memory.course){x.hidden=true;x.open=false}else x.remove()})}
 function refresh(){root.hidden=!individual();body.replaceChildren();if(root.hidden){root.open=false;return}memory.purgeLegacy();
  const p=document.createElement('p');p.textContent=memory.course?'Kursminnet är på i klassrumsläge. Det kommer ihåg vilka förklaringar som öppnats och vilka avsnitt läraren markerat som genomgångna på den här webbläsarprofilen. Det registrerar inga elevsvar, resultat eller deltagare. Poster gallras efter '+memory.ttl+' dagar. Kursminnet är skilt från elevens minne.':memory.volatile?'Arbetspassets minne håller reda på öppnade förklaringar under detta pass. Det rensas när sidan laddas om eller du byter läge. Inga elevsvar eller resultat sparas.':'Minnet sparar enbart tidigare öppnade förklaringar, steg och dag lokalt i den här webbläsarprofilen i '+memory.ttl+' dagar. Inga elevsvar eller resultat sparas. Använd egen profil eller radera minnet vid elevbyte. Du kan stänga av minnet.';body.append(p);
  if(!memory.course)btn('Nollställ arbetspassets minne',()=>{memory.reset();clearRecaps();refresh()});
  const data=memory.read();
  if(!data){const t=document.createElement('p');t.textContent=memory.volatile?'Arbetspassets minne är avstängt.':'Minnet är avstängt eller lagringen är otillgänglig.';body.append(t);btn(memory.volatile?'Slå på arbetspassets minne':'Slå på lokalt minne',()=>{if(!memory.enable())t.textContent='Lagring är inte tillgänglig.';else refresh()});return}
  if(memory.course){const code=currentCourseCode();if(code&&memory.valid(code,1))btn('Markera aktuellt avsnitt som genomgånget',()=>{const current=currentCourseCode();if(current&&memory.valid(current,1))memory.record(current,1);refresh()})}
  for(const item of data.items){const row=document.createElement('p');row.textContent=memory.topics[item.code].label+(memory.course?(item.step===1?' – genomgånget':' – förklaring öppnad'):'')+' ';body.append(row);const b=document.createElement('button');b.type='button';b.textContent='Ta bort';b.onclick=()=>{memory.remove(item.code);clearRecaps();refresh()};row.append(b)}
  btn('Radera alla förklaringar',()=>{memory.erase();clearRecaps();refresh()});
  btn('Stäng av och radera minnet',()=>{memory.disable();clearRecaps();refresh()});
 }
 root.addEventListener('toggle',()=>{if(root.open)refresh()});
 addEventListener('storage',e=>{if(e.key===memory.key||e.key===null){memory.reset();clearRecaps();refresh()}});
 addEventListener('pagehide',()=>{memory.reset();document.querySelectorAll('[data-j18-recall]').forEach(x=>x.remove())});
 new MutationObserver(()=>{if(!individual()){memory.reset();clearRecaps();if(!root.hidden)refresh()}else if(root.hidden)refresh()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 refresh();return refresh
}
