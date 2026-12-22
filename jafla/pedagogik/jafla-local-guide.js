/* Jafla: deterministic question search over authored lesson explanations.
 * No generated subject answers, network, storage or learner profile. */
(function(root){
'use strict';
const fold=v=>String(v??'').normalize('NFKC').toLocaleLowerCase('sv-SE')
 .replace(/β|\bb(?=\s*[+−–-])/gu,'beta').replace(/α/gu,'alfa').replace(/γ/gu,'gamma')
 .replace(/beta\s*[+]/gu,'beta plus').replace(/beta\s*[−–-]/gu,'beta minus')
 .normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[^a-z0-9]+/gu,' ').trim();
const stop=new Set('jag du mig min vad hur varfor var vart vilken vilket vilka kan kunde ska vill behover forstar fattar inte ar det den de en ett i pa om som och eller av for med till fran att har blir bli fungerar forklarar forklaring forklara betyder menas skillnad skillnaden visa ritar raknar rakna berakna exempel uppgift hjalp ge gar gor har tack snalla egentligen mycket samma den dar'.split(' '));
const terms=s=>[...new Set(fold(s).split(/\s+/).filter(w=>w.length>=2&&!stop.has(w)&&!/^\d+$/.test(w)))];
const match=(a,b)=>a===b||Math.min(a.length,b.length)>=5&&(a.startsWith(b)||b.startsWith(a));
const has=(xs,t)=>xs.some(x=>match(x,t));
const plain=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/&(?:nbsp|amp|lt|gt|#\d+);/g,' ');
const protection=t=>/\b(?:socrative|sj[aä]lvkontroll|slutkontroll|kontrollera m[aå]len|st[aä]m av lektionsm[aå]len|avslut|visa vad du kan|vad kan du nu)\b/iu.test(t);
const aliases={
 nuclear:[[1,'masstal atomnummer isotoper protoner neutroner'],[2,'karnstabilitet instabil stabil moderkarnan dotterkarnan stark karnkraft'],[3,'alfasonderfall alfapartikel alfa helium'],[4,'beta plus beta minus betasonderfall positron elektron neutron proton'],[5,'gamma elektroninfangning'],[7,'balansera karnreaktion reaktionsformel'],[8,'massdefekt masskillnad massa energi e mc2 einsteins formel mev'],[9,'deuterium massdefekt berakning'],[10,'atommassa neutral atom elektronmassor korrigering'],[11,'bindningsenergi per nukleon fission fusion'],[12,'uran till bly sonderfallskedja uran blir bly uran bly']],
 triangle:[[2,'hypotenusa katet motstaende narliggande sidroller'],[3,'sinus cosinus tangens sin cos tan definitioner'],[4,'motstaende katet'],[5,'narliggande katet'],[6,'hypotenusans langd'],[7,'arcus arcsin arccos arctan'],[8,'berakna vinkel']],
 exact:[[2,'halva kvadraten pythagoras'],[3,'45 grader rot tva'],[4,'halva liksidiga triangeln'],[5,'30 60 grader exakta varden'],[6,'tangens sinus cosinus'],[8,'rationalisera rot namnare']],
 circle:[[3,'enhetscirkel radie'],[4,'sinus cosinus koordinater'],[6,'tangens'],[7,'symmetri y axel'],[8,'symmetri x axel'],[10,'sinusekvation'],[11,'cosinusekvation'],[13,'period helt varv'],[14,'flera varv period']],
 decay:[[4,'antal karnor sonderfall kurva'],[5,'aktivitet bq becquerel'],[6,'halveringstid halvering'],[7,'sonderfallskonstant lambda exponentialfunktion'],[8,'aktivitet antal karnor'],[9,'berakna tid'],[10,'kol 14 koldatering'],[11,'kalium argon berg']],
 flux:[[1,'elektron riktning kraft hogerhandsregel'],[8,'inducerad spanning blv'],[12,'magnetiskt flode flux'],[15,'andra magnetiskt flode'],[16,'lenz lag motverka forandring'],[19,'medelspanning faraday induktionslagen'],[21,'lutning flodesgraf spanning'],[23,'tangent']],
 newton:[[1,'vilofriktion stilla jamvikt'],[3,'newtons andra lag kraftlagen kraftresultant acceleration massa fres ma'],[5,'krafter motsatta riktningar'],[6,'vinkelrata krafter resultant pythagoras'],[8,'system tråd spannkraft']],
 materia:[[3,'jonisation joniserar'],[4,'fotoeffekt comptonspridning parbildning'],[5,'neutroner'],[6,'gm ror detektor'],[7,'lavin puls'],[8,'dampning skarm gamma']],
 dos:[[5,'absorberad dos gray gy energi massa'],[6,'ekvivalent dos kvalitetsfaktor sievert'],[7,'effektiv dos viktfaktor organ'],[8,'absorberad dos berakning']],
 trig:[[3,'andra vinkel symmetri'],[4,'sinusekvation sinus ekvation'],[6,'cosinusekvation cosinus ekvation'],[8,'exakta varden'],[9,'period losningar intervall']],
 area:[[2,'hojd sinus'],[3,'areasats area triangel'],[5,'trubbig vinkel area'],[6,'vinkel area baklanges'],[7,'tva trianglar tva vinklar']],
 induktion:[[1,'elektron riktning kraft hogerhandsregel'],[8,'inducerad spanning blv'],[12,'magnetiskt flode flux'],[16,'lenz lag motverka forandring'],[19,'medelspanning faraday induktionslagen'],[21,'lutning flodesgraf spanning'],[23,'tangent']],
 intro:[[3,'diskret kontinuerlig'],[4,'antal satt'],[5,'sannolikhet']],
 lada:[[2,'ladprincip ladprincipen duvslag pigeonhole'],[3,'generaliserade ladprincipen garantera minst'],[4,'parkrutor'],[5,'rutan kvadrat']],
 val:[[2,'multiplikationsprincipen och val'],[3,'additionsprincipen eller val'],[4,'olika villkor klader'],[8,'binar tal binara']],
 fusion:[[3,'fission klyvning'],[4,'kedjereaktion'],[5,'karnkraftverk reaktor'],[6,'fusion solens energi'],[8,'energi vid fusion massdefekt']],
 medical:[[3,'rontgen'],[4,'ct datortomografi'],[5,'mr magnetkamera'],[6,'pet positron'],[7,'gammakamera'],[8,'stralbehandling']],
 ac:[[2,'generator vaxelstrom'],[3,'flode fas sinus spanning'],[4,'period frekvens amplitud'],[5,'effektivvarde varme'],[6,'230 v rms effektivvarde']],
 em:[[1,'elektromagnetiska spektrum'],[2,'vag partikel'],[3,'intensitet'],[4,'vaglangd frekvens hastighet'],[6,'polarisation interferens'],[7,'synligt ljus']],
 sine:[[2,'harledning bevis hojd'],[3,'sinussats sinussatsen'],[5,'motstaende par']],
 ambiguous:[[2,'tva fall tva vinklar'],[3,'hojd ssa'],[4,'tva losningar'],[5,'trubbig vinkel']],
 cosine:[[1,'cosinussats cosinussatsen'],[3,'bevis spetsig'],[4,'bevis trubbig'],[5,'pythagoras rat vinkel'],[6,'berakna sida'],[7,'berakna vinkel']],
 permutation:[[2,'permutation fakultet ordning'],[3,'permutation val k n'],[5,'noll fakultet'],[6,'identiska bokstaver'],[7,'upprepade bokstaver']],
 combination:[[2,'permutation kombination skillnad'],[3,'kombination utan ordning n k'],[5,'symmetri komplement'],[6,'dela upp fall']],
 probability:[[3,'slantsingling'],[4,'strumpor urval'],[6,'fyrfaltstabell'],[7,'med repetition utan ordning'],[8,'cirkel rotation'],[9,'poker']]
};
function rank(kind,rows,question,current=-1){
 const q=fold(question),tokens=terms(question);
 const eligible=i=>!!rows[i]&&!rows[i].protected&&!protection(rows[i].title);
 if(!q||q.length>350)return {hits:[],reason:'empty'};
 if(/\b(?:prov|veckokoll|facit|examination)\b/.test(q))return {hits:[],reason:'protected'};
 if(/^(?:jag )?(?:fattar inte|forstar inte|forklara(?: den har)? bilden|forklara detta|sammanfatta(?: bilden)?|ge mig en uppgift|visa ett enklare exempel|forklara varfor)$/.test(q)&&rows[current]&&!rows[current].protected)return {hits:[{i:current,score:100}],certain:true};
 if(kind==='nuclear'&&/\bbly(?: 206)?\b.*\buran(?: 238)?\b/.test(q)&&!/skillnad|jamfor/.test(q))return {hits:[],reason:'unsupported'};
 // These are directional/compound questions, explicitly matched to the actual concept.
 if(kind==='nuclear'&&eligible(11)&&/\buran(?: 238)?\b.*\bbly(?: 206)?\b/.test(q))return {hits:[{i:11,score:100}],certain:true};
 if(kind==='nuclear'&&eligible(3)&&/\bbeta plus\b/.test(q)&&/\bbeta minus\b/.test(q))return {hits:[{i:3,score:100}],certain:true};
 if(kind==='permutation'&&eligible(4)&&/\b0\s*=\s*1\b/.test(String(question)))return {hits:[{i:4,score:100}],certain:true};
 const exact=rows.map((r,i)=>({r,i})).filter(({r,i})=>eligible(i)&&fold(r.title)===q);
 if(exact.length===1)return {hits:[{i:exact[0].i,score:100}],certain:true};
 if(!tokens.length)return {hits:[],reason:'empty'};
 const indexed=rows.map((r,i)=>{
  const t=terms(r.title),a=terms((aliases[kind]||[]).filter(([n])=>n===i+1).map(([,s])=>s).join(' ')),b=terms(plain(r.body));
  return {i,t,a,b,r};
 }).filter(x=>!x.r.protected&&!protection(x.r.title));
 const frequency=t=>indexed.filter(x=>has([...x.t,...x.a,...x.b],t)).length;
 const hits=indexed.map(x=>{
  let score=0,strong=0,matched=0;
  for(const t of tokens){const title=has(x.t,t),alias=has(x.a,t),body=has(x.b,t);if(title||alias||body){matched++;score+=(title?14:alias?11:3)*(1+1/(1+frequency(t)));if(title||alias)strong++;}}
  const title=fold(x.r.title);
  if(q===title||q===title.replace(/^(vad menas med|vad ar|hur fungerar) /,'')){score+=50;strong++}
  if(x.i===0&&rows.length>3&&q!==title)score*=.63;
  if(/\b(?:bokarbete|grupparbete|rakna i nokflex|tre mal|start och mal)\b/.test(title)&&q!==title)score*=.35;
  return {i:x.i,score,strong,matched};
 }).filter(h=>h.matched&&h.score>=6).sort((a,b)=>b.score-a.score||a.i-b.i).slice(0,4);
 const best=hits[0],second=hits[1];
 // A lone weak body hit is an offered source, never an asserted solution.
 const certain=!!best&&best.strong>0&&best.matched>=Math.min(tokens.length,2)&&(!second||best.score>=second.score*1.35);
 return {hits,certain};
}
const modeOf=q=>/\b(?:ova|uppgift|exempel|trana|testa)\b/.test(fold(q))?'practice':/\b(?:varfor|harledning|bevis)\b/.test(fold(q))?'why':/\bsammanfatta\b/.test(fold(q))?'summary':'explain';
// Optional course data overrides the built-in lesson register.
const inductionTerms=[
 ['Area','A',12,'Storleken på ytan som fältet passerar.','Vad händer med flödet om arean halveras?','yta'],
 ['Arbete','W',16,'När du drar staven mot den magnetiska kraften tillför du energi. I den resistiva kretsen blir energin värme.','Vad händer om kretsen öppnas?','mekaniskt arbete'],
 ['Ampere','A',16,'Enhet för strömstyrka. Som storhet i flödesformeln betyder A i stället area.','Vilken enhet har area?'],
 ['Elektron','e⁻',1,'En negativ laddning. Använd motsatt riktning mot elektronens rörelse som strömriktning i handregeln.','Vilket håll ska tummen peka?','högerhandsregeln','magnetkraft'],
 ['Laddningsseparation','',6,'Elektroner samlas i ena änden av staven. Laddningsskillnaden ger ett elektriskt fält.','När balanserar krafterna varandra?','elektriskt fält','polaritet'],
 ['Rörelseinduktion','BLv',7,'En öppen stav kan ha spänning när laddningarna har separerats. För stadig ström behövs en sluten krets.','Hur ändras polariteten om du vänder rörelsen?','spänning utan ström','öppen krets'],
 ['Magnetfält','B',12,'Magnetisk flödestäthet mäts i tesla. Bara komponenten vinkelrät mot ytan bidrar till flödet.','Hur påverkar riktningen flödet?','magnetisk flödestäthet','tesla'],
 ['Magnetiskt flöde','Φ',12,'Flödet genom en plan yta i ett homogent fält är fältets normalkomponent gånger arean. Enheten är weber.','Kan flödet vara stort när spänningen är noll?','flöde','phi','weber','flode'],
 ['Ytans normal','',12,'Normalen är vinkelrät mot ytan. Vinkeln θ mäts mellan normalen och fältet. Vid 90° går fältet längs ytan. B cos 90° = 0 ger noll flöde.','Vad händer om B fördubblas vid 90°?','normal','vinkel','theta','θ'],
 ['Flödesändring per sekund','ΔΦ/Δt',21,'Lutningen visar hur snabbt flödet förändras. I sista intervallet ändras flödet med −3 mWb på 0,2 s. För 200 varv får du −200 · (−0,003)/0,2 V.','Varför blir tecknet positivt?','ändringshastighet'],
 ['Flödesändring','ΔΦ',14,'Slutflödet minus startflödet. Skillnaden kan vara negativ även om båda flödena är positiva.','Vad blir skillnaden efter stoppet?','delta phi'],
 ['Faradays lag','',15,'Medelspänningen är minus antalet varv gånger flödesändringen per varv delad med tiden.','Vad händer om samma ändring tar dubbelt så lång tid?','induktionslagen','induktionsspänning','medelspänning','antal varv','induktion','flödesändring per tidsenhet'],
 ['Lenz lag','',16,'Minustecknet anger riktningen. När flödet inåt ökar ger strömmen ett fält utåt. Med positivt omlopp medurs blir spänningen negativ.','Vilket håll får strömmen om flödet inåt minskar?','minustecken','induktionsström','strömriktning'],
 ['Magnet och spole','',10,'När magneten hålls stilla i en stilla spole är flödet konstant. Då blir spänningen noll. När magneten förs in eller ut ändras flödet och voltmetern ger utslag.','Vad händer med utslaget om du gör samma rörelse snabbare?','voltmetern','stilla magnet','spole'],
 ['Virvelströmmar','',18,'När magneten faller ändras flödet genom tvärsnitt i röret. Slutna strömmar i rörväggen skapar ett magnetfält som bromsar magneten. Energi övergår till värme.','Vad skulle en längsgående skåra göra?','virvelström','bromsande kraft'],
 ['Flödesgraf','Φ(t)',21,'Läs ändringen i höjd och dela med tidsintervallet. När flödet minskar är lutningen negativ. Minustecknet i Faradays lag ger då positiv spänning.','Vilket intervall ger störst spänningsbelopp?','lutning','graflutning'],
 ['Tangent','',23,'Tangentens lutning ger flödets derivata. Multiplicera med minus antalet varv för att få den momentana spänningen.','Hur lutar tangenten i en mjuk topp?','derivata','momentan spänning']
].map(([term,symbol,slide,definition,question,...aliases])=>({term,symbol,slide,definition,question,aliases}));
function suggest({el,group,input,feedback,items,select,getIndex,ready,figureFor}){
 const normal=s=>s.trim().normalize('NFC').toLocaleLowerCase('sv-SE');
 const names=c=>[c.term,...(c.aliases||[]),c.symbol].filter(Boolean).map(normal);
 const list=el('div'),status=el('div'),all=el('button','Alla begrepp');
 all.type='button';list.id=input.id+'-list';list.setAttribute('role','listbox');list.setAttribute('aria-label','Begrepp');
 status.setAttribute('role','status');group.insertBefore(list,feedback);group.insertBefore(status,feedback);group.insertBefore(all,feedback);
 input.setAttribute('role','combobox');input.setAttribute('aria-autocomplete','list');input.setAttribute('aria-controls',list.id);
 let matches=[],active=-1,whole=false;
 function close(){active=-1;whole=false;list.replaceChildren();list.hidden=true;status.textContent='';input.removeAttribute('aria-activedescendant');input.setAttribute('aria-expanded','false');all.textContent='Alla begrepp'}
 function explain(c){
  close();feedback.replaceChildren(el('strong',c.term),el('p',c.definition));
  const figure=figureFor?.(c);
  if(figure)feedback.append(feedback.ownerDocument.importNode(figure,true));
  feedback.append(el('p',c.question));
  const b=el('button','Visa i lektionen');b.type='button';b.onclick=()=>select(c.slide-1,'explain');feedback.append(b)
 }
 function choose(c){
  const v=input.value;
  if(!whole&&/\s/.test(v.trim())&&!names(c).includes(normal(v))){
   input.value=v.replace(/\S+$/,c.term.toLocaleLowerCase('sv-SE'));close();input.focus();return
  }
  input.value=c.term;explain(c)
 }
 function update(expand=false){
  close();feedback.replaceChildren();const q=normal(input.value),last=q.split(/\s+/).pop();
  if(!ready()||(!expand&&!q)||/\b(prov|facit|veckokoll|examination)\b/.test(fold(q)))return;
  whole=expand;
  const starts=(c,t)=>names(c).some(n=>n.startsWith(t));
  matches=items.filter(c=>expand||starts(c,q)||starts(c,last));
  matches.sort((a,b)=>Number(starts(b,q))-Number(starts(a,q))||Number(b.slide===getIndex()+1)-Number(a.slide===getIndex()+1)||a.term.localeCompare(b.term,'sv'));
  const count=matches.length;if(!expand)matches=matches.slice(0,5);
  status.textContent=count?matches.length+' av '+count+' begrepp':'Inga begrepp hittades. Prova en hel fråga.';
  if(!count)return;
  list.hidden=false;input.setAttribute('aria-expanded','true');all.textContent=expand?'Stäng listan':'Alla begrepp';
  matches.forEach((c,i)=>{
   const alias=!expand&&(!normal(c.term).startsWith(last))&&(c.aliases||[]).find(a=>normal(a).startsWith(q)||normal(a).startsWith(last));
   const option=el('div',(alias?alias+' · ':'')+c.term+(c.symbol?' · '+c.symbol:''));option.id=list.id+i;option.setAttribute('role','option');
   option.style.cssText='padding:.7rem;cursor:pointer;border-bottom:1px solid #aac2c6';
   option.onclick=()=>choose(c);list.append(option)
  });
  list.style.cssText='max-height:36vh;overflow:auto;background:white;color:#163442'
 }
 all.onclick=()=>{if(whole)close();else{input.focus();update(true)}};
 input.addEventListener('input',()=>update());
 input.addEventListener('keydown',e=>{
  if(list.hidden||e.isComposing)return;
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();return}
  if(e.key==='Enter'&&active>=0){e.preventDefault();e.stopImmediatePropagation();choose(matches[active]);return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();e.stopPropagation();active=active<0?(e.key==='ArrowDown'?0:matches.length-1):(active+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length;
  [...list.children].forEach((o,i)=>{o.setAttribute('aria-selected',String(i===active));o.style.background=i===active?'#ceebed':''});
  const o=list.children[active];input.setAttribute('aria-activedescendant',o.id);o.scrollIntoView({block:'nearest'})
 });
 close();return {close,explain}
}

// Existing panels can use reviewed starter terms until they supply their own list.
function defaultTerms(kind){
 const data={
  intro:[3,'Diskret','Möjliga värden är åtskilda, som antalet elever i en klass.','Kan antalet vara 2,5?'],
  lada:[2,'Lådprincipen','Fler föremål än lådor ger minst två föremål i någon låda.','Vad är garanterat med fem föremål och fyra lådor?'],
  val:[2,'Multiplikationsprincipen','Multiplicera antalet val i varje steg när antalet alternativ i nästa steg är samma för varje tidigare val.','Hur många par ger tre tröjor och två byxor?'],
  fusion:[3,'Fission','En tung atomkärna delas i lättare kärnor.','Hur kan en neutron sätta igång en ny klyvning?'],
  medical:[3,'Röntgen','Röntgenstrålning dämpas olika mycket i olika vävnader.','Hur uppstår kontrasten i bilden?'],
  ac:[2,'Generator','En generator omvandlar mekanisk energi till elektrisk energi genom induktion.','Vad ändras när spolen roterar?'],
  em:[4,'Våglängd','Avståndet mellan två på varandra följande vågtoppar.','Vad händer vid dubbla frekvensen och oförändrad fart?'],
  sine:[3,'Sinussatsen','Kvoten mellan en sida och sinus för motstående vinkel är lika för alla tre paren.','Vilket helt par känner du?'],
  ambiguous:[2,'Två fall','Två olika vinklar mellan 0° och 180° kan ha samma sinus.','Ryms båda med den redan kända vinkeln?'],
  cosine:[1,'Cosinussatsen','Sambandet mellan tre sidor och en vinkel är a² = b² + c² − 2bc cos A.','Vilket samband får du vid 90°?'],
  permutation:[2,'Permutation','En ordning av olika föremål.','Ger ett platsbyte ett nytt utfall?'],
  combination:[3,'Kombination','Ett urval där ordningen saknar betydelse.','Hur många gånger har samma grupp räknats om du räknar alla ordningar?'],
  probability:[6,'Fyrfältstabell','En tabell som delar upp utfallen efter två egenskaper med två alternativ vardera.','Vad visar en radsumma?'],
  nuclear:[1,'Atomnummer','Antalet protoner i kärnan.','Vad är lika hos isotoper av samma grundämne?'],
  triangle:[2,'Hypotenusa','Sidan mitt emot den räta vinkeln.','Byter den plats om du väljer den andra spetsiga vinkeln?'],
  exact:[2,'Pythagoras sats','I en rätvinklig triangel är summan av kateternas kvadrater lika med hypotenusans kvadrat.','Vilken sida är hypotenusan?'],
  circle:[3,'Enhetscirkel','En cirkel med radien ett och centrum i origo.','Vilka koordinater har punkten längst till höger?'],
  decay:[5,'Aktivitet','Antalet sönderfall per tidsenhet, mätt i becquerel.','Hur ändras aktiviteten efter en halveringstid?'],
  newton:[3,'Acceleration','Hastighetens förändring per tidsenhet. Accelerationen har samma riktning som kraftresultanten.','Vad händer med accelerationen om massan fördubblas vid samma kraftresultant?'],
  materia:[3,'Jonisation','En atom eller molekyl blir laddad när den tar upp eller förlorar elektroner.','Vilket tecken får jonen om en elektron lossnar?'],
  dos:[5,'Absorberad dos','Energi som strålningen avger per kilogram i materialet.','Vad händer om samma energi fördelas över dubbla massan?'],
  trig:[4,'Sinusekvation','En ekvation där den okända vinkeln finns i sinus.','Vilka punkter på enhetscirkeln har samma höjd?'],
  area:[3,'Areasatsen','Multiplicera två sidlängder med sinus för den mellanliggande vinkeln och dela med två.','Vilken vinkel ligger mellan sidorna?']
 }[kind];
 if(!data)return [];
 const [slide,term,definition,question]=data;
 return [{slide,term,definition,question}]
}

function mount({host,kind,rows,concepts,figureFor,getIndex,request,display,openLesson,face,ready=()=>true}){
 const doc=host.ownerDocument,el=(tag,txt)=>{const x=doc.createElement(tag);if(txt)x.textContent=txt;return x};
 const group=el('div');group.className='jafla-query';group.setAttribute('data-focus-exclude','');
 const label=el('label','Fråga Jafla om lektionen');const input=el('input');input.type='search';input.id='jafla-free-question';input.placeholder='Skriv en fråga eller ett begrepp';input.maxLength=350;input.autocomplete='off';label.htmlFor=input.id;
 const ask=el('button','Hitta förklaring');ask.type='button';const controls=el('div');controls.className='jafla-query-controls';controls.append(input,ask);
 const feedback=el('div');feedback.className='jafla-query-results';feedback.setAttribute('aria-live','polite');group.append(label,controls,feedback);host.insertBefore(group,host.querySelector(':scope > nav,:scope > #actions')||host.firstChild);
 let pending=null,queryMode=null,question='',shownIndex=null;
 function show(i,mode){if(!rows[i]||rows[i].protected||protection(rows[i].title)||getIndex()!==i)return;
  pending=null;shownIndex=i;feedback.replaceChildren(el('p','Från bild '+(i+1)+' · '+rows[i].title));const b=el('button','Till lektionsbilden');b.type='button';b.onclick=openLesson;feedback.append(b);
  if(/\d/.test(question)&&/\b(?:berakna|hur mycket|hur stor|bestam|rakna)\b/.test(fold(question)))feedback.append(el('p','Här är lektionens metod. Jag räknar inte automatiskt med egna värden i en fri fråga.'));
  if(face)face(mode==='practice'?2:1);display(i,mode);
 }
 function select(i,mode){if(!rows[i]||rows[i].protected||protection(rows[i].title))return;pending={i,mode};if(i===getIndex()){show(i,mode);return}feedback.replaceChildren(el('p','Öppnar bild '+(i+1)+' …'));request(i);}
 const induction=kind==='induktion'||kind==='flux';
 const authored=rows.flatMap((r,i)=>(r.concepts||[]).map(c=>({...c,slide:i+1})));
 const source=concepts??(authored.length?authored:induction?inductionTerms:defaultTerms(kind));
 const items=source.filter(c=>rows[c.slide-1]&&!rows[c.slide-1].protected&&!protection(rows[c.slide-1].title));
 const menu=items.length?suggest({el,group,input,feedback,items,select,getIndex,ready,figureFor}):null;
 let lastIndex=getIndex();
 function run(){
  menu?.close();
  if(!ready()){feedback.replaceChildren(el('p','Öppna en giltig lektionsbild först.'));return}
  pending=null;question=input.value.trim();queryMode=modeOf(question);const r=rank(kind,rows,question,getIndex());feedback.replaceChildren();
  if(menu&&r.reason!=='protected'&&['explain','why'].includes(queryMode)){
   const q=fold(question), literal=question.toLocaleLowerCase('sv-SE');
   let c=items.find(c=>[c.term,...(c.aliases||[])].some(n=>n.toLocaleLowerCase('sv-SE')===literal));
   if(induction){
    const target=[
     [/virvelstrom|magnet.*(roret|faller|broms)|broms.*magnet/,'Virvelströmmar'],
     [/voltmet|magnet.*still|still.*magnet|magnet.*spol|spol.*magnet/,'Magnet och spole'],
     [/90|vinkel|normalen/,'Ytans normal'],
     [/minustecken|varfor minus|lenz/,'Lenz lag'],
     [/utan strom|rorelseinduktion/,'Rörelseinduktion'],
     [/laddningsseparation|elektron.*stav/,'Laddningsseparation'],
     [/3 v|tre volt/,'Flödesändring per sekund'],
     [/flodesgraf|lutningen/,'Flödesgraf'],
     [/faraday/,'Faradays lag'],
     [/magnetiskt flode/,'Magnetiskt flöde']
    ].find(([re])=>re.test(q))?.[1];
    if(target)c=items.find(x=>x.term===target);
    if(c&&figureFor){menu.explain(c);return}
   }
   if(!c&&figureFor&&!induction){
    const matches=items.filter(c=>[c.term,...(c.aliases||[])].some(n=>fold(n).length>=4&&(' '+q+' ').includes(' '+fold(n)+' ')));
    if(matches.length===1)c=matches[0];
   }
   if(c&&(figureFor||!r.certain||/90|minustecken|virvelstrom|utan strom|3 v|tre volt/.test(q))){menu.explain(c);return}
  }
  if(!r.hits.length){if(face)face(0);feedback.append(el('p',r.reason==='protected'?'Jag hjälper dig att repetera materialet, inte med bedömningsfacit. Välj ett begrepp.':'Jag hittar ingen tillräckligt säker lektionskoppling. Skriv ett begrepp eller precisera frågan.'));return;}
  if(r.certain){select(r.hits[0].i,queryMode);return}
  feedback.append(el('p','Vilken av de här delarna menar du?'));
  for(const hit of r.hits){const b=el('button','Bild '+(hit.i+1)+' · '+rows[hit.i].title);b.type='button';b.onclick=()=>select(hit.i,queryMode);feedback.append(b);}
 }
 ask.onclick=run;input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();run()}});
 return {context(i){if(lastIndex!==i){lastIndex=i;menu?.close();feedback.replaceChildren()}if(pending){if(i===pending.i)show(i,pending.mode);}else if(shownIndex!==null&&i!==shownIndex){shownIndex=null;feedback.replaceChildren();}},failed(){pending=null;feedback.replaceChildren(el('p','Bilden kunde inte öppnas. Använd lektionens bildväljare.'));}};
}
root.JaflaLocalGuide={rank,mount,protection,fold};
if(typeof module!=='undefined'&&module.exports)module.exports=root.JaflaLocalGuide;
})(globalThis);
