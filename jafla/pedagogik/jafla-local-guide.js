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
   Object.assign(option.style,{padding:'.7rem',cursor:'pointer',borderBottom:'1px solid #aac2c6'});
   option.onclick=()=>choose(c);list.append(option)
  });
  Object.assign(list.style,{maxHeight:'36vh',overflow:'auto',background:'white',color:'#163442'})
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
const detailedTerms={
 ac:[
  {slide:2,term:'Generator',definition:'En generator omvandlar rörelse till elektrisk energi. När spolen roterar ändras flödet genom den, så en spänning induceras.',question:'Varför ger ett konstant flöde ingen inducerad spänning?',aliases:['växelströmsgenerator']},
  {slide:1,term:'Magnetiskt flöde',symbol:'Φ',definition:'Flödet beskriver magnetfältet genom spolens yta. I ett homogent fält gäller Φ = BA cos θ, där θ mäts mellan fältet och ytans normal.',question:'När flödet är som störst, är spänningen också som störst?',aliases:['flöde','phi']},
  {slide:1,term:'Magnetisk flödestäthet',symbol:'B',definition:'Flödestätheten beskriver magnetfältets styrka och mäts i tesla. Bara fältets komponent vinkelrät mot spolen bidrar till flödet.',question:'Hur påverkas flödet om B fördubblas?',aliases:['magnetfältets styrka','tesla']},
  {slide:1,term:'Ytans normal',symbol:'n',definition:'Normalen pekar vinkelrätt mot spolens yta. Vinkeln θ i flödesformeln mäts mellan normalens riktning och magnetfältet.',question:'Vad händer med flödet när fältet går längs spolens yta?',aliases:['normal','spolens normal']},
  {slide:3,term:'Faradays induktionslag',symbol:'U_med = −N ΔΦ/Δt',definition:'Den inducerade medelspänningen U_med är −N gånger flödets ändring per sekund. N är antalet varv; minustecknet anger riktningen enligt Lenz lag.',question:'Hur ändras spänningen om samma flödesändring sker på halva tiden?',aliases:['Faradays lag','induktionslagen']},
  {slide:3,term:'Flödesändringstakt',symbol:'ΔΦ/Δt',definition:'Flödesändringstakten är flödets ändring delad med tiden. I en flödesgraf motsvarar den lutningen; större lutning ger större spänningsbelopp.',question:'Vilket intervall i grafen ger störst spänningsbelopp?',aliases:['flödesändring per sekund','grafens lutning']},
  {slide:3,term:'Inducerad spänning',symbol:'u',definition:'En spänning induceras när magnetiska flödet genom en spole ändras. Den beror på hur snabbt flödet ändras, inte på att flödet bara är stort.',question:'Kan en spole ha inducerad spänning när kretsen är öppen?',aliases:['induktionsspänning']},
  {slide:1,term:'Växelspänning',symbol:'u(t)',definition:'En växelspänning ändrar både storlek och riktning periodiskt. I den här lektionen uppstår den när en spole roterar i ett magnetfält.',question:'Vad visar att spänningen har bytt riktning i grafen?',aliases:['växelströmsspänning']},
  {slide:1,term:'Sinusformad växelspänning',symbol:'u(t) = Û sin(ωt + φ₀)',definition:'Vid jämn rotation i ett homogent magnetfält varierar spänningen sinusformigt. Startfasen φ₀ anger var i perioden rörelsen börjar.',question:'Varför blir sambandet sinusformat när spolen roterar jämnt?',aliases:['sinusform','sinuskurva']},
  {slide:4,term:'Toppvärde',symbol:'Û',definition:'Toppvärdet är växelspänningens största belopp, alltså grafens höjd från noll till en topp. Det är inte samma sak som effektivvärdet.',question:'Hur skiljer du toppvärdet från periodtid i grafen?',aliases:['amplitud','maxspänning']},
  {slide:4,term:'Periodtid',symbol:'T',definition:'Periodtiden är tiden för en hel upprepning av växelspänningens graf. Den mäts i sekunder.',question:'Hur hittar du en hel period i spänningsgrafen?',aliases:['period','svängningstid']},
  {slide:4,term:'Frekvens',symbol:'f = 1/T',definition:'Frekvensen anger antalet hela perioder per sekund. Enheten hertz betyder s⁻¹.',question:'Hur många perioder per sekund motsvarar 50 Hz?',aliases:['hertz','Hz']},
  {slide:4,term:'Vinkelhastighet',symbol:'ω = 2πf',definition:'Vinkelhastigheten beskriver hur snabbt fasvinkeln ökar. För en periodisk sinusformad spänning gäller ω = 2πf.',question:'Vad händer med ω om frekvensen fördubblas?',aliases:['vinkelfrekvens','vinkelhastigheten']},
  {slide:5,term:'Effekt i en resistor',symbol:'p(t) = u²(t)/R',definition:'I en resistor bestäms den momentana effekten av spänningen i kvadrat. Därför är effekten positiv även när spänningen är negativ.',question:'Varför utvecklas värme under båda halvorna av perioden?',aliases:['resistoreffekt','momentan effekt']},
  {slide:5,term:'Medeleffekt',symbol:'P',definition:'Medeleffekt är genomsnittet av den momentana effekten under en hel period. En växelspänning med medelvärdet noll kan ändå ge positiv medeleffekt.',question:'Varför betyder noll medelspänning inte noll medeleffekt?',aliases:['medelvärd effekt','genomsnittlig effekt']},
  {slide:5,term:'Växelspänningens medelvärde',symbol:'Ū',definition:'Medelvärdet av en sinusformad växelspänning över en hel period är noll eftersom positiva och negativa delar tar ut varandra.',question:'Vilka delar av grafen tar ut varandra när du medelvärdesbildar en hel period?',aliases:['medelspänning','medelvärde av växelspänningen']},
  {slide:6,term:'Effektivvärde',symbol:'U_eff = Û/√2',definition:'Effektivvärdet är den likspänning som ger samma medelvärda effekt i samma resistor. För en sinusformad spänning är U_eff = Û/√2.',question:'Vilket likspänningsvärde skulle värma samma resistor lika mycket?',aliases:['RMS','rms-värde']},
  {slide:7,term:'Transformator',symbol:'U₂/U₁ = N₂/N₁',definition:'En växelström i primärspolen ger ett växlande magnetiskt flöde som inducerar spänning i sekundärspolen. I en ideal transformator följer spänningarna antalet varv.',question:'Hur påverkas sekundärspänningen när sekundärspolen har fler varv?',aliases:['primärspole','sekundärspole','omsättning']}
 ],
 newton:[
  {slide:3,term:'Newtons andra lag',symbol:'F_res = ma',definition:'Newtons andra lag kopplar kraftresultanten till massan och accelerationen: F_res = ma. Accelerationen har samma riktning som kraftresultanten.',question:'Vad händer med accelerationen om kraftresultanten fördubblas och massan är oförändrad?',aliases:['kraftlagen','newtons kraftlag']},
  {slide:8,term:'Kraftresultant',symbol:'F_res',definition:'Kraftresultanten är vektorsumman av alla yttre krafter på det valda föremålet. Den bestämmer accelerationens riktning.',question:'Hur får du resultanten när två krafter verkar åt motsatta håll?',aliases:['resultant','kraftsumma','resulterande kraft']},
  {slide:3,term:'Acceleration',symbol:'a',definition:'Acceleration beskriver hur hastigheten förändras per tidsenhet. Enheten är m/s², och riktningen följer kraftresultanten.',question:'Kan accelerationen ändra riktning utan att farten ökar?',aliases:['hastighetsändring per tid']},
  {slide:3,term:'Massa',symbol:'m',definition:'Massa mäts i kilogram och anger hur mycket kraft som krävs för en viss acceleration. I F_res = ma är a = F_res/m.',question:'Hur ändras accelerationen om massan fördubblas vid samma resultant?',aliases:['trög massa','kilogram']},
  {slide:2,term:'Friktionskraft',symbol:'F_fr',definition:'Friktion verkar mot den relativa glidrörelsen eller dess tendens. På en låda kan den minska den resulterande kraften i rörelseriktningen.',question:'Hur ändras kraftresultanten när friktionen ökar men dragkraften är oförändrad?',aliases:['friktion']},
  {slide:9,term:'Kraftkomposanter',symbol:'F₁, F₂',definition:'Krafter i olika riktningar adderas som vektorer. För vinkelräta krafter kan resultantens belopp bestämmas med Pythagoras sats.',question:'Varför räcker det inte att addera beloppen för två vinkelräta krafter?',aliases:['kraftkomponenter','vektorsumma','vinkelräta krafter']},
  {slide:8,term:'System och omgivning',definition:'När flera föremål rör sig tillsammans kan du först välja hela systemet. Krafter mellan delar av systemet är då interna; yttre krafter ändrar systemets rörelse.',question:'Vilka krafter blir interna när vagnen och den hängande vikten behandlas som ett system?',aliases:['systemgräns','val av system','inre och yttre krafter']}
 ],
 materia:[
  {slide:1,term:'Aktivitet',symbol:'A',definition:'Aktivitet är antalet kärnsönderfall per sekund i källan och mäts i becquerel. Den är inte samma sak som antalet pulser som detektorn registrerar.',question:'Varför kan GM-röret registrera färre pulser än källans aktivitet?',aliases:['becquerel','Bq']},
  {slide:1,term:'Räknehastighet',symbol:'n/t',definition:'Räknehastighet är antalet detektorpulser per tidsenhet. Avstånd, geometri, detektoreffektivitet och bakgrund påverkar den.',question:'Vilka förhållanden måste hållas lika när två räknehastigheter jämförs?',aliases:['registreringshastighet','pulser per sekund','räknade pulser']},
  {slide:3,term:'Jonisation',definition:'Jonisation sker när en atom förlorar eller tar upp en elektron och blir laddad. Laddade partiklar kan skapa jonisation längs sina banor.',question:'Vad händer med atomen när en elektron lossnar?',aliases:['jonisering','jonisera']},
  {slide:3,term:'Alfastrålning',symbol:'α',definition:'Alfapartiklar joniserar tätt längs en kort bana. De har ofta kort räckvidd i material jämfört med beta- och gammastrålning.',question:'Hur hänger tät jonisation ihop med alfapartikelns räckvidd?',aliases:['alfapartikel','alfa']},
  {slide:3,term:'Betastrålning',symbol:'β',definition:'Betapartiklar är laddade och joniserar materia. Deras spridning och räckvidd skiljer sig från alfapartiklarnas.',question:'Vilken skillnad ser du mellan alfa- och betastrålning i material?',aliases:['betapartikel','beta']},
  {slide:4,term:'Fotoabsorption',definition:'Vid fotoabsorption absorberas en foton och en elektron frigörs. Fotonens energi överförs i växelverkan.',question:'Vad händer med fotonen vid fotoabsorption?',aliases:['fotoelektrisk effekt','fotoeffekt']},
  {slide:4,term:'Comptonspridning',definition:'Vid Comptonspridning ändrar fotonen riktning och överför en del av sin energi till en elektron.',question:'Vad ändras för fotonen efter Comptonspridning?',aliases:['compton']},
  {slide:4,term:'Parbildning',definition:'Vid parbildning omvandlas en foton till en elektron och en positron nära en atomkärna. Processen kräver minst 1,022 MeV.',question:'Vilka två partiklar bildas?',aliases:['elektron-positronpar']},
  {slide:5,term:'Neutroners växelverkan',definition:'En neutron kan spridas elastiskt eller oelastiskt, fångas in eller bidra till fission. Elastisk spridning överför rörelseenergi.',question:'Vad skiljer elastisk spridning från infångning?',aliases:['neutronväxelverkan','neutronspridning','neutron']},
  {slide:7,term:'GM-rör',definition:'I ett GM-rör joniserar strålning gasen. Det elektriska fältet gör att en händelse kan bli en mätbar puls.',question:'Hur blir en jonisation till en puls i mätkretsen?',aliases:['geigermüllerrör','geiger-rör']},
  {slide:7,term:'Elektronlavin',definition:'Elektroner som frigjorts i GM-rörets gas accelereras och joniserar fler gasatomer. Den kedjan förstärker signalen till en puls.',question:'Varför kan en enda jonisation ge en tydlig signal?',aliases:['lavin','gasförstärkning']},
  {slide:8,term:'Exponentiell dämpning',symbol:'I = I₀e^(−μx)',definition:'I en homogen skärm minskar den primära gammaintensiteten exponentiellt med tjockleken. μ måste anges med en längdenhet som passar x.',question:'Vad händer med den återstående andelen när tjockleken ökar lika mycket till?',aliases:['dämpningslagen','attenuation']}
 ],
 dos:[
  {slide:4,term:'Biologisk verkan',definition:'Joniserande strålning kan skada celler, bland annat genom att påverka DNA. Utfallet beror på strålningen, dosen, vävnaden och tiden.',question:'Varför spelar både dos och vävnad roll?',aliases:['cellskada','biologisk effekt']},
  {slide:5,term:'Absorberad dos',symbol:'D = E/m',definition:'Absorberad dos är den strålningsenergi som avges per kilogram material. Enheten gray motsvarar joule per kilogram.',question:'Vad händer med dosen om samma energi absorberas i dubbla massan?',aliases:['dos','absorberad energi per massa']},
  {slide:5,term:'Gray',symbol:'Gy = J/kg',definition:'Gray är enheten för absorberad dos. En gray motsvarar en joule absorberad energi per kilogram.',question:'Vilken enhet får du när du delar joule med kilogram?',aliases:['Gy']},
  {slide:6,term:'Ekvivalent dos',symbol:'H = DQ',definition:'Ekvivalent dos väger den absorberade dosen med hänsyn till strålslag. Den förenklade relationen i lektionen är H = DQ.',question:'Varför kan samma absorberade dos ge olika ekvivalent dos?',aliases:['H']},
  {slide:6,term:'Strålningsviktfaktor',symbol:'Q',definition:'Strålningsviktfaktorn beskriver hur strålslaget vägs i ekvivalent dos. Q är dimensionslös och värdet för neutroner beror på energin.',question:'Vilken storhet multipliceras med Q för att få ekvivalent dos?',aliases:['kvalitetsfaktor','Q']},
  {slide:6,term:'Sievert',symbol:'Sv',definition:'Sievert är enheten för ekvivalent och effektiv dos. Gray används för absorberad dos; enheterna beskriver olika storheter.',question:'Vilka dosstorheter uttrycks i sievert?',aliases:['Sv']},
  {slide:7,term:'Effektiv dos',symbol:'ε = ΣH_Tw_T',definition:'Effektiv dos summerar vävnadernas ekvivalenta doser med deras vävnadsvikter. Den används som strålskyddsstorhet och mäts i sievert.',question:'Varför vägs olika organ olika i den effektiva dosen?',aliases:['vägd dos']},
  {slide:7,term:'Vävnadsviktsfaktor',symbol:'w_T',definition:'Vävnadsviktsfaktorn anger organets relativa bidrag i modellen för effektiv dos. Bidragen summeras över de vävnader som ingår.',question:'Hur används w_T tillsammans med organets ekvivalenta dos?',aliases:['organvikt','vävnadsvikt','wT']},
  {slide:1,term:'Doshastighet',symbol:'D/t',definition:'Doshastighet beskriver hur snabbt dosen tillförs. Vid konstant doshastighet ökar den sammanlagda dosen med vistelsetiden.',question:'Hur påverkas dosen om samma doshastighet varar dubbelt så länge?',aliases:['dos per tid','dosrat']},
  {slide:8,term:'Milli till grundenhet',symbol:'1 mGy = 10⁻³ Gy',definition:'Prefixet milli betyder tusendel. Omvandla mGy till Gy före beräkningen så att alla storheter använder enheter som passar ihop.',question:'Hur många gray är 250 mGy?',aliases:['milligray','enhetsomvandling']}
 ],
 trig:[
  {slide:3,term:'Arcusoperation',symbol:'arcsin, arccos',definition:'En arcusoperation ger en vinkel från en känd sinus- eller cosinuskvot. Ställ räknaren i grader när uppgiften gäller grader.',question:'Vilken arcusoperation passar när du känner cos v?',aliases:['invers trigonometrisk funktion','arcsin','arccos']},
  {slide:4,term:'Sinusekvation',symbol:'sin v = k',definition:'Lös först med arcsin. I ett varv kan en andra vinkel med samma sinus fås genom spegling i y-axeln.',question:'Varför kan samma sinusvärde ge två vinklar mellan 0° och 180°?',aliases:['sinus','sinusekvationer']},
  {slide:6,term:'Cosinusekvation',symbol:'cos v = k',definition:'Lös först med arccos. En andra vinkel med samma cosinus fås genom spegling i x-axeln.',question:'Vilken koordinat är lika för två vinklar med samma cosinus?',aliases:['cosinus','cosinusekvationer']},
  {slide:3,term:'Referensvinkel',definition:'Referensvinkeln är den spetsiga vinkel som hjälper dig känna igen en trigonometrisk vinkel i en annan kvadrant.',question:'Hur hittar du referensvinkeln för en vinkel i andra kvadranten?',aliases:['spetsig referensvinkel']},
  {slide:7,term:'Sinusens symmetri',symbol:'sin(180° − v) = sin v',definition:'Spegling i y-axeln ger samma y-koordinat på enhetscirkeln. Därför får två vinklar i första och andra kvadranten samma sinus.',question:'Vilka två vinklar under ett halvt varv har samma sinus?',aliases:['spegling i y-axeln','samma sinus']},
  {slide:7,term:'Cosinusens symmetri',symbol:'cos(−v) = cos v',definition:'Spegling i x-axeln behåller x-koordinaten. Vinklarna v och 360° − v får därför samma cosinus.',question:'Vilka vinklar på varsin sida om x-axeln har samma cosinus?',aliases:['spegling i x-axeln','samma cosinus']},
  {slide:9,term:'Periodiska lösningar',symbol:'v + 360°n',definition:'Sinus och cosinus upprepar sina värden efter ett helt varv. Lägg till hela varv och behåll bara lösningar i det givna intervallet.',question:'Hur hittar du nästa lösning efter ett helt varv?',aliases:['periodicitet','360 grader']},
  {slide:9,term:'Vinkelintervall',definition:'När ekvationen ska lösas i ett intervall listar du varv för varv och tar med endast vinklar som ligger inom intervallets gränser.',question:'Hur kontrollerar du att ingen lösning i intervallet saknas?',aliases:['lösningar i intervallet']}
 ],
 area:[
  {slide:1,term:'Triangelarea',symbol:'T = bh/2',definition:'Triangelns area är bas gånger vinkelrät höjd delat med två. Den här modellen leder vidare till areasatsen.',question:'Vilken sträcka måste vara vinkelrät mot basen?',aliases:['area av triangel']},
  {slide:2,term:'Höjd med sinus',symbol:'h = b sin A',definition:'När en sida och en mellanliggande vinkel är kända kan höjden skrivas med sinus. Sätt sedan höjden i T = ch/2.',question:'Varför behövs sinus för att hitta den vinkelräta höjden?',aliases:['triangelns höjd']},
  {slide:3,term:'Areasatsen',symbol:'T = ab sin C/2',definition:'Triangelns area är halva produkten av två sidor och sinus för vinkeln mellan dem. Vinkeln måste ligga mellan de två givna sidorna.',question:'Vilken vinkel ska användas när två sidor är givna?',aliases:['satsen för triangelarea']},
  {slide:4,term:'Mellanliggande vinkel',definition:'Den mellanliggande vinkeln ligger mellan de två sidor som används i areasatsen. En annan känd vinkel ger inte samma uttryck.',question:'Hur ser du i figuren vilken vinkel som ligger mellan sidorna?',aliases:['vinkel mellan sidor']},
  {slide:5,term:'Trubbig vinkel och sinus',symbol:'sin(180° − A) = sin A',definition:'En trubbig vinkel och dess supplementvinkel har samma sinus. Därför kan en trubbig triangel ge samma area som en spetsig.',question:'Varför är sinusvärdet positivt även när vinkeln är trubbig?',aliases:['sinus för trubbig vinkel']},
  {slide:6,term:'Bestäm vinkel från area',symbol:'sin A = 2T/(bc)',definition:'Lös areasatsen efter sinus för den okända vinkeln. Kontrollera sedan både vinkeln och dess supplementvinkel mot triangeln.',question:'Hur får du fram sinus för vinkeln när arean är känd?',aliases:['okänd vinkel med areasatsen']},
  {slide:7,term:'Två möjliga trianglar',definition:'När två sidor och en area är kända kan två mellanliggande vinklar ibland ge samma sinus och därmed samma area.',question:'Vilka två vinklar kan ha samma sinus mellan 0° och 180°?',aliases:['två trianglar','tvetydigt fall']},
  {slide:7,term:'Supplementvinkel',symbol:'A₂ = 180° − A₁',definition:'Två vinklar som tillsammans är 180° är supplementvinklar. De har samma sinus och kan ge två möjliga trianglar.',question:'Hur beräknar du den andra vinkeln när den första är känd?',aliases:['180 grader minus vinkel']}
 ],
 intro:[
  {slide:3,term:'Diskret storhet',definition:'En diskret storhet antar åtskilda räkningsbara värden, som antalet möjliga tärningsutfall.',question:'Kan ett antal möjliga utfall vara 2,5?',aliases:['diskret']},
  {slide:3,term:'Kontinuerlig storhet',definition:'En kontinuerlig storhet kan anta vilket värde som helst inom ett intervall, till exempel en uppmätt längd.',question:'Varför kan en längd anges med fler decimaler än antalet föremål?',aliases:['kontinuerlig']},
  {slide:4,term:'Utfall',definition:'Ett utfall är ett enskilt möjligt resultat av ett slumpförsök, som ett visst värde på en tärning.',question:'Vad är ett enskilt utfall när du kastar en tärning?',aliases:['resultat']},
  {slide:4,term:'Utfallsmängd',definition:'Utfallsmängden innehåller alla möjliga resultat av försöket. Skriv upp den innan du räknar gynnsamma fall.',question:'Vilka möjliga utfall finns när du kastar en vanlig tärning?',aliases:['utfallsrum','möjliga utfall']},
  {slide:5,term:'Gynnsamt utfall',definition:'Ett gynnsamt utfall uppfyller villkoret i frågan. Vid likformiga utfall är sannolikheten gynnsamma utfall delat med möjliga utfall.',question:'Vilka tärningsutfall är gynnsamma om du vill få ett jämnt tal?',aliases:['gynnsamma fall']},
  {slide:5,term:'Sannolikhet',symbol:'P(A) = gynnsamma/möjliga',definition:'Vid lika sannolika utfall är sannolikheten kvoten mellan antalet gynnsamma och antalet möjliga utfall.',question:'Varför är sannolikheten för ett jämnt tärningstal 3/6?',aliases:['sannolikhetsbråk']}
 ],
 lada:[
  {slide:2,term:'Lådprincipen',definition:'Om fler föremål än lådor ska placeras måste minst en låda innehålla två eller fler föremål.',question:'Vad är garanterat med fem föremål och fyra lådor?',aliases:['duvslagsprincipen','pigeonhole principle']},
  {slide:3,term:'Generaliserade lådprincipen',definition:'Om n föremål fördelas i k lådor finns en låda med minst ⌈n/k⌉ föremål.',question:'Hur hittar du den minsta säkra maxbelastningen i någon låda?',aliases:['generaliserade pigeonhole-principen']},
  {slide:3,term:'Kapacitet',definition:'Räkna först hur många föremål som får plats om alla lådor håller sig under en viss gräns. Ett föremål till tvingar fram ett större innehåll.',question:'Hur många föremål ryms om varje låda innehåller högst tre?',aliases:['maximal kapacitet','kapacitetsargument']},
  {slide:4,term:'Garanterat minsta antal',definition:'Lådprincipen ger en säker undre gräns för någon låda. Den säger inte exakt hur föremålen faktiskt är fördelade.',question:'Hur skiljer du en garanti från ett sannolikt utfall?',aliases:['garanterat innehåll','undre gräns']},
  {slide:5,term:'Lådargument',definition:'För att visa en garanti jämför du först lådornas sammanlagda kapacitet med antalet föremål. Om kapaciteten inte räcker måste någon låda överskrida gränsen.',question:'Vilket steg i kapacitetsargumentet ger motsägelsen?',aliases:['pigeonholebevis','lådor och föremål']}
 ],
 val:[
  {slide:2,term:'Multiplikationsprincipen',definition:'När ett val görs i flera steg multiplicerar du antalet alternativ i stegen, om fortsättningsmöjligheterna är lika för varje tidigare val.',question:'Hur många kombinationer ger tre tröjor och två byxor?',aliases:['multiplikationsprincip','produktregeln']},
  {slide:2,term:'Val i flera steg',definition:'Dela ett val i tydliga steg. Skriv hur många alternativ som finns i varje steg innan du multiplicerar.',question:'Hur ändras antalet utfall om du lägger till ett steg med två alternativ?',aliases:['valkedja','flera val']},
  {slide:3,term:'Additionsprincipen',definition:'Addera antalet utfall för alternativ som inte kan inträffa samtidigt. Om alternativen överlappar måste överlappningen korrigeras.',question:'När kan du lägga ihop två antal direkt?',aliases:['additionsprincip','summaregeln']},
  {slide:4,term:'Överlappande fall',definition:'Om samma utfall finns i två kategorier blir det dubbelräknat när kategorierna adderas.',question:'Vilket utfall förekommer i båda fallen?',aliases:['överlapp']},
  {slide:4,term:'Dubbelräkning',definition:'Vid överlapp tar du bort de utfall som räknats två gånger en gång från summan av fallen.',question:'Varför ska överlappet dras bort en gång?',aliases:['inklusion-exklusion','inklusion och exklusion']},
  {slide:5,term:'Gynnsamma utfall',definition:'Ett utfall är gynnsamt om det uppfyller villkoret i uppgiften. Räkna dessa systematiskt med val i steg eller åtskilda fall.',question:'Hur skiljer du gynnsamma utfall från alla möjliga utfall?',aliases:['gynnsamma fall']}
 ]
};
function defaultTerms(kind){
 if(detailedTerms[kind])return detailedTerms[kind];
 const data={
  fusion:[3,'Fission','En tung atomkärna delas i lättare kärnor.','Hur kan en neutron sätta igång en ny klyvning?'],
  medical:[3,'Röntgen','Röntgenstrålning dämpas olika mycket i olika vävnader.','Hur uppstår kontrasten i bilden?'],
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
  decay:[5,'Aktivitet','Antalet sönderfall per tidsenhet, mätt i becquerel.','Hur ändras aktiviteten efter en halveringstid?']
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
  // A specific authored Fy1 question takes priority over a generic slide match.
  const qfold=fold(question),definition=qfold.replace(/^(?:vad betyder|vad ar) /,'');
  const namedConcept=menu&&items.find(c=>[c.term,...(c.aliases||[])].some(n=>fold(n)===definition));
  if(namedConcept&&r.reason!=='protected'&&['explain','why'].includes(queryMode)&&root.Fy1QuestionSupport?.find(kind,qfold,rows)){menu.explain(namedConcept);return;}
  const specific=r.reason!=='protected'&&question.length<=350&&root.Fy1QuestionSupport?.find(kind,qfold,rows);
  if(specific&&queryMode!=='practice'){
   const [slide,, ,title,steps]=specific;
   const body=el('div');body.className='jafla-specific-explanation';
   body.append(el('strong',title),el('p','Vi tar det steg för steg.'));
   const go=el('button','Till bild '+slide);go.type='button';go.onclick=()=>select(slide-1,'explain');body.append(go);
   const sequence=el('div');sequence.className='stages';body.append(sequence);
   let step=0;
   const next=el('button','Visa första steget');next.type='button';
   next.onclick=()=>{
    sequence.querySelectorAll('figure').forEach(n=>n.remove());
    const line=el('div'),p=el('p',steps[step]);line.append(p);
    const illustration=root.Fy1QuestionSupport.figure(title,step);if(illustration){const box=el('div');box.innerHTML=illustration;line.append(box)}
    const equation=root.Fy1QuestionSupport.math(title,step);
    if(equation){const box=el('div');box.innerHTML=equation;line.append(box)}
    face?.([3,4,6][step%3]);
    sequence.append(line);root.Fy1QuestionSupport.point(line);root.Fy1QuestionSupport.notify('j18-fy-shown',slide-1,{step});step++;next.disabled=step===steps.length;next.textContent=next.disabled?'Alla steg visas':'Visa nästa steg';
   };
   body.append(next);const practice=el('button','Pröva själv');practice.type='button';practice.onclick=()=>{practice.hidden=true;const exercise=el('section');body.append(exercise);root.Fy1QuestionSupport.mountPractice(exercise,title,slide-1,face)};practice.hidden=true;next.addEventListener('click',()=>{if(next.disabled)practice.hidden=false});body.append(practice);feedback.append(body);shownIndex=getIndex();if(face)face(1);return;
  }
  // En uttrycklig fråga från bildens begreppskort har en entydig källa.
  const authoredQuestion=items.find(c=>fold(c.question)===fold(question));
  if(menu&&r.reason!=='protected'&&authoredQuestion){menu.explain(authoredQuestion);return;}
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
 return {reset(){pending=null;shownIndex=null;question="";queryMode=null;input.value="";menu?.close();feedback.replaceChildren()},context(i){if(lastIndex!==i){lastIndex=i;menu?.close();feedback.replaceChildren()}if(pending){if(i===pending.i)show(i,pending.mode);}else if(shownIndex!==null&&i!==shownIndex){shownIndex=null;feedback.replaceChildren();}},failed(){pending=null;feedback.replaceChildren(el('p','Bilden kunde inte öppnas. Använd lektionens bildväljare.'));}};
}
root.JaflaLocalGuide={rank,mount,protection,fold};
if(typeof module!=='undefined'&&module.exports)module.exports=root.JaflaLocalGuide;
})(globalThis);
