/* Local, optional guidance for the two introductory Fy1 lessons. No network or storage. */
(() => {
'use strict';
const data=Fy1Lesson.data, si=data.title==='SI-systemet';
const C=(slide,term,symbol,definition,question,aliases=[])=>({slide,term,symbol,definition,question,aliases});
const common=[
C(si?2:2,'Hastighet','v','Sträcka per tidsenhet. Vid konstant hastighet gäller v = s/t.','Vilken enhet bildas av meter och sekund?',['fart','m/s']),
C(si?3:3,'Prefix','','En faktor som skrivs före en enhet.','Vad betyder ett prefix före sekund?'),
C(si?7:3,'Grundpotensform','','En positiv faktor från 1 till mindre än 10 multiplicerad med en tiopotens.','Hur kompenserar exponenten om faktorn blir tio gånger större?'),
C(si?6:3,'Värdesiffra','','En siffra som anger mätvärdets precision. Ledande nollor räknas inte.','Hur många värdesiffror har 0,00502?',['värdesiffror','nolla','avrundning']),
C(si?8:4,'Volym','V','Hur mycket utrymme föremålet upptar.','Hur många cm³ går det på en dm³?',['cm3','dm3','kubikcentimeter','liter'])
];
const prefixes=[['peta','P',15],['tera','T',12],['giga','G',9],['mega','M',6],['kilo','k',3],['hekto','h',2],['deka','da',1],['utan prefix','',0],['deci','d',-1],['centi','c',-2],['milli','m',-3],['mikro','µ',-6],['nano','n',-9],['piko','p',-12],['femto','f',-15],['atto','a',-18]];
const concepts=common.concat(si?[
C(1,'Tiopotens','','10 upphöjt till en exponent. Negativ exponent ger ett positivt bråk.','Vad är 10⁻³?',['exponent','negativ exponent']),
C(2,'SI-systemet','SI','Internationellt system med gemensamma måttenheter.','Varför behöver vi gemensamma enheter?',['grundenhet']),
...['Längd|m|meter','Massa|kg|kilogram','Tid|s|sekund','Elektrisk ström|A|ampere','Temperatur|K|kelvin','Substansmängd|mol|mol','Ljusstyrka|cd|candela'].map(t=>{const [a,b,c]=t.split('|');return C(2,a,b,'SI-grundenheten är '+c+'.','Vilken grundenhet hör till '+a.toLowerCase()+'?',[c,b])}),
C(2,'Härledd enhet','','Enhet bildad av andra enheter, exempelvis m/s.','Hur bildas hastighetens enhet?'),
C(3,'Millisekund','ms','En tusendels sekund. I m/s är m däremot meter.','Varför betyder m olika i ms och m/s?',['ms']),
C(3,'Megameter per sekund','Mm/s','En miljon meter per sekund. M är mega, m är meter.','Vad står stora M för?',['Mm/s']),
...prefixes.map(([a,b,e])=>C(3,a,b,'Prefixfaktorn är 10 upphöjt till '+e+'.','Är faktorn större eller mindre än ett? '+a,[b].filter(Boolean))),
C(4,'Sträcka','s','Vid konstant hastighet fås sträckan som hastighet gånger tid.','Vilken enhet återstår när tid i sekunder multipliceras med m/s?',['ljus','ljusets hastighet']),
...['Klassisk fysik|Större föremål vid låga farter.','Relativitetsteori|Behövs när farter närmar sig ljusets.','Kvantfysik|Beskriver mycket små system.','Relativistisk kvantfysik|Mycket små system där relativistiska effekter är viktiga.'].map(t=>{let [a,b]=t.split('|');return C(5,a,'',b,'Vilka egenskaper hos situationen avgör modellvalet? '+a)}),
C(6,'Storhet','','Något som kan mätas, exempelvis längd.','Vilken del av ℓ = 3 m är storhetsbeteckningen?',['storhetsbeteckning']),
C(6,'Ledande nollor','','Nollor före första siffra som inte är noll. De räknas inte som värdesiffror.','Vilka nollor räknas i 0,0052?'),
C(6,'Mellanliggande nolla','','Nollan mellan två siffror som inte är noll räknas som värdesiffra.','Räknas nollan mellan 5 och 2 i 0,00502?'),
C(6,'Avslutande nolla','','En avslutande nolla efter decimaltecknet kan ange precision.','Varför har 0,00520 fler värdesiffror än 0,0052?'),
C(2,'Celsius','°C','Temperaturskala som används i vardagen. Kelvin är SI-grundenheten.','Vilken är SI-grundenheten för temperatur?'),
C(6,'Mätetal','','Talet i ett mätvärde.','Vilket är mätetalet i 3 m?',['mätvärde']),
C(6,'Enhet','','Det mått som mätetalet anges i.','Vilken är enheten i 3 m?'),
C(8,'Area','A','Storleken på en yta.','Varför används två längdfaktorer?',['cm2','m²','kvadratcentimeter']),
C(8,'Liter','l','En liter är en kubikdecimeter.','Hur många kubikcentimeter går det på en liter?',['dm³','milliliter','ml']),
C(8,'Kubikenhet','','En längdenhet i tre riktningar.','Varför blir det tre faktorer tio?',['omvandlingsfaktor','kubikenhet'])
]:[
C(1,'Massa','m','Mängden massa i ett föremål, mäts i kg eller g.','Vad säger massan om densiteten om volymen är lika?',['vikt']),
C(2,'Enhetsomvandling','3,6','Från m/s till km/h multipliceras med 3,6, tillbaka delas med 3,6.','Hur många meter går man på en timme vid 1 m/s?',['km/h','3,6']),
C(2,'Medelhastighet','v','Sträckan delad med tiden för rörelsen. Vid konstant hastighet är den lika med hastigheten under hela rörelsen.','Hur långt hinner du på en timme vid 1 m/s?'),
C(3,'Nano','n','En miljarddel, 10 upphöjt till −9.','Vad betyder ns?',['ns']),
C(4,'Densitet','ρ','Massa per volymenhet. ρ = m/V.','Vad betyder 2,7 g/cm³?',['rho','rå','ρ','per','kvot']),
C(5,'Densitetens enheter','','1 g/cm³ = 1 kg/dm³ = 1 000 kg/m³.','Varför ändras inte densiteten när enheten byts?',['g/cm³','g/cm3','kg/dm3','kg/m3','kg/m³','omvandling']),
C(6,'Lösa ut','','Gör samma operation i båda leden för att få den sökta storheten ensam.','Vilken operation gör att m blir ensam i ρ = m/V?',['sökt storhet','massa','volym']),
C(7,'Proportionalitet','','En rät linje genom origo visar ett konstant förhållande.','Varför är en taxi med startavgift inte proportionell?',['origo','y=kx']),
C(8,'Lutning','Δm/ΔV','Ändringen i massa delad med ändringen i volym.','Varför delar jag 27 med 10?',['lutning','delta','Δm','ΔV','axlar','mätpunkt']),
C(7,'Origo','','Punkten där båda koordinater är noll.','Vilken massa motsvarar noll volym i modellen?'),
C(8,'Mätpunkt','','Ett par värden inritat i grafen, här volym och massa.','Vilken axel visar massan?',['axlar']),
C(8,'Ändring','Δ','Skillnaden mellan två värden.','Hur bestämmer du ΔV från två volymer?',['delta']),
C(8,'Idealmodell','','En modell av ett förenklat samband. Verkliga mätpunkter kan avvika.','Vad kan göra att mätpunkter hamnar utanför linjen?'),
C(9,'Mätning','','Bestäm en storhet med ett mätinstrument.','Varför nollställer vi vågen?',['nollställning']),
C(9,'Nollställning','','Ställ vågen på noll innan föremålet vägs.','Vilket fel kan uppstå om vågen visar något utan föremål?'),
C(9,'Regression','','Anpassa en linje till mätpunkterna.','Varför behöver flera mätpunkter vara från samma material?',['linjeanpassning'])
]);
const guides=si?[
['Tänk på 10³ och 10⁻³.','En negativ exponent ger en invers.','Förklara varför produkten är ett.'],
['Peka ut längd och tid i tabellen.','Hastighetens enhet bildas av m och s.','Varför har hastighet ingen egen grundenhet?'],
['Läs ms, m/s och Mm/s.','m i ms är milli, M i Mm är mega.','Förklara vad bråkstrecket betyder.'],
['Vilket avstånd söker du? Vilka enheter har tiden och farten?','Byt prefix mot tiopotenser innan multiplikationen.','Varför försvinner sekunderna i s = vt?'],
['Välj modell från både storlek och fart.','En rullande boll är stor och långsam jämfört med ljuset.','Vilka två egenskaper avgör modellvalet?'],
['Markera mätetal och enhet.','Ledande nollor visar storleksordning.','Vilka nollor i 0,00502 g räknas?'],
['Flytta kommatecknet först.','Kompensera ändrad faktor med tiopotensen.','Varför måste exponenten byta när faktorn ökar?'],
['Räkna en kant, sedan en rad och därefter lager.','Tio lager med tio gånger tio småkuber.','Varför räcker det inte att räkna en kubyta?'],
null,null,null
]:[
['Vad är lika hos klossarna?','Vid lika volym jämför vi massan.','Hur jämför du olika stora klossar?'],
['Hur långt hinner du på en minut?','60 gånger 60 ger sträckan på en timme.','Varför delar vi vid km/h till m/s?'],
['Vilka siffror behåller du?','Titta på första borttagna siffran.','Hur påverkas exponenten när faktorn blir större?'],
['Jämför lika stora kuber.','Densitet betyder massa per volymenhet.','Vad betyder 2,7 gram per kubikcentimeter?'],
['Följ massan i 1 000 kubikcentimeter.','Både massa och volym byter enhet.','Varför är 2,7 g/cm³ samma densitet som 2 700 kg/m³?'],
['Vilken storhet söker du?','Gör samma operation i båda led.','Vilken enhet behövs om volymen söks?'],
['Var börjar grafen?','Vid proportionalitet är förhållandet konstant.','Varför innebär taxins startavgift ett annat samband?'],
['Jämför två olika volymer.','Lutningen är ändringen i massa delad med ändringen i volym.','Varför ändras inte densiteten när volymen dubblas?'],
['Kontrollera vågens nolla och linjalens start.','Mät volym och massa med passande enheter.','Varför bör vikterna vara av samma material?'],null,null
];
// Each exercise is a new, ungraded practice item, separate from the lesson checks.
const activities=si?[
['10³ betyder 10·10·10. 10⁻³ betyder 1/(10·10·10).','10² = 100.','10¹ = 10.','Multiplikation och division med tio.','Skriv 10⁻² som decimaltal.','0,01','Förklara varför 10³·10⁻³ = 1.','Faktorerna är 1 000 och 1/1 000; produkten blir 1.'],
['En längd mäts i meter, en tid i sekunder. Enheten för hastighet är därför meter per sekund.','6 m på 2 s ger 3 m/s.','1 m på 1 s ger 1 m/s.','Längd, tid och division.','Vilken enhet har arean hos en rektangel med sidor i meter?','m²','Förklara varför volymens SI-enhet är m³.','Tre längdfaktorer i meter multipliceras.'],
['Prefixet ändrar faktorn framför enheten. Läs varje tecken.','2 km = 2·10³ m.','1 km = 1 000 m.','Skiftläge och tiopotenser.','Skriv 4 ms i sekunder.','0,004 s','Förklara vad varje tecken i Mm/s betyder.','Mega, meter, per sekund; en miljon meter per sekund.'],
['Byt enheter före insättning i s = vt.','2 m/s i 3 s ger 6 m.','1 m/s i 1 s ger 1 m.','Multiplikation, tid i sekunder och hastighet i m/s.','Beräkna sträckan vid 4 m/s under 250 ms.','1 m','Förklara varför 300·10⁶·0,10·10⁻³ är exakt 30 000 i modellen.','Samla 300·0,10 = 30 och 10⁶·10⁻³ = 10³.'],
['Storlek och fart avgör vilken modell som behövs.','En fotboll nära marken beskrivs med klassisk fysik.','En bok som ligger stilla är ett stort föremål vid låg fart.','Läs tabellens rader och kolumner.','Vilken modell passar en gående elev?','Klassisk fysik','Varför är både storlek och fart relevanta?','Mycket små system kräver kvantfysik och höga farter relativistisk beskrivning.'],
['Mätetalet anger antal, enheten anger vad som räknas.','I 7 kg är 7 mätetal och kg enhet.','I 1 m är m enheten.','Skillnaden mellan tal och symbol.','Hur många värdesiffror har 0,040?','2','Jämför 0,040 och 0,04.','Samma värde, olika antal angivna värdesiffror.'],
['Gör faktorn mellan 1 och 10 och kompensera med exponenten.','450 m = 4,5·10² m.','20 m = 2·10¹ m.','Multiplicera och dividera med tio.','Skriv 0,0034 s på grundpotensform.','3,4·10⁻³ s','Skriv samma värde med ett prefix och motivera.','3,4 ms eftersom milli motsvarar 10⁻³.'],
['Ett cm-steg per riktning. Räkna tio i varje riktning.','1 dm² är tio rader med tio cm².','1 dm är 10 cm.','Längd, area och multiplikation.','Hur många cm³ går det på 2 dm³?','2 000 cm³','Varför är 1 dm³ = 1 000 cm³ men 1 dm² = 100 cm²?','Tre respektive två faktorer 10.']
]:[
['Två lika stora föremål kan ha olika massa.','Två lika stora klossar har massorna 2 g och 4 g. Den senare har högre densitet.','Samma volym: jämför massorna.','Massa och volym.','Två klossar är lika stora. A väger 30 g och B 15 g. Vilken har högst densitet?','A','Kan en mindre kloss ha högre densitet trots lägre massa?','Ja, kvoten massa/volym avgör.'],
['Byt enhet genom att följa sträckan under samma tid.','2 m/s = 7,2 km/h.','1 m/s = 3,6 km/h.','60 minuter per timme och 1 000 meter per kilometer.','Omvandla 72 km/h till m/s.','20 m/s','Härled faktorn 3,6 med sekunder och meter.','1 m/s · 3 600 s/h = 3 600 m/h = 3,6 km/h.'],
['Räkna värdesiffror från första siffran som inte är noll.','2,346 avrundas till 2,35 med tre värdesiffror.','2,34 har tre värdesiffror.','Avrundning och tiopotenser.','Skriv 25 ns på grundpotensform i sekunder.','2,5·10⁻⁸ s','Förklara exponentsteget från 25·10⁻⁹.','25 = 2,5·10¹ så 10¹·10⁻⁹ = 10⁻⁸.'],
['Densitet är massan delad med volymen.','6 g för 2 cm³ ger 3 g/cm³.','2 g för 1 cm³ ger 2 g/cm³.','Massa, volym och division.','Beräkna densiteten för 12 g och 4 cm³.','3 g/cm³','Hur påverkas densiteten om massa och volym båda tredubblas?','Den är oförändrad eftersom kvoten är densamma.'],
['Byt både täljare och nämnare när densiteten byter enhet.','3 g/cm³ = 3 kg/dm³ = 3 000 kg/m³.','1 g/cm³ = 1 kg/dm³.','1 dm³ = 1 000 cm³ och 1 kg = 1 000 g.','Skriv 0,8 g/cm³ i kg/m³.','800 kg/m³','Förklara varför faktorn mellan g/cm³ och kg/dm³ är ett.','Både massa och volym skalas med samma faktor 1 000.'],
['Börja i definitionen och gör samma operation på båda leden.','ρ = m/V ger m = ρV. Om ρ = 2 g/cm³ och V = 3 cm³ blir m = 6 g.','Om ρ = 1 g/cm³ och V = 2 cm³ blir m = 2 g.','Multiplikation och division av båda leden.','En metallbit har massan 20 g och densiteten 4 g/cm³. Beräkna volymen.','5 cm³','Motivera varför m/ρ har enheten cm³.','g dividerat med g/cm³ ger cm³.'],
['En proportionell graf börjar i origo och har konstant lutning.','2 g/cm³ ger 2 g vid 1 cm³ och 4 g vid 2 cm³.','Vid volym noll är massan noll i modellen.','Axlar, koordinater och räta linjer.','I modellen m = 3V, vad är massan vid 4 cm³?','12 g','Förklara varför en taxi med startavgift inte är proportionell.','Kostnaden är större än noll vid noll sträcka.'],
['I en massa–volymgraf är lutningens enhet massa per volym.','Från 2 cm³ och 4 g till 4 cm³ och 8 g: Δm/ΔV = 4/2 = 2 g/cm³.','10 g per 5 cm³ ger 2 g/cm³.','Läs av båda axlarna och dividera ändringar.','Massan ökar 15 g för en volymökning på 5 cm³. Vad är densiteten?','3 g/cm³','Varför är kvoten Δm/ΔV densamma för två valfria olika punkter på samma ideala linje?','Sambandet är linjärt med konstant lutning.'],
['Mät först massa och mått, beräkna volym, jämför först därefter kvoterna.','Två idealiska vikter av samma material kan ge 10 g/5 cm³ och 20 g/10 cm³.','En vikt vägs och mäts med passande enheter.','Använd våg och linjal samt skriv enheter.','En uppmätt massa är 24 g och volymen 8 cm³. Vad blir densiteten?','3 g/cm³','Varför hamnar verkliga mätpunkter ibland utanför en anpassad linje?','Mätosäkerhet påverkar massa och volym; materialskillnad kan också påverka.']
];
const bookIndex=9;
guides[bookIndex]=['Välj en metod från tidigare bilder.','Öva först själv och ta hjälp med begrepp eller ett eget liknande exempel.','Vilket lektionsmål tränar du nu?'];
activities[bookIndex]=['Välj bild efter vilket begrepp du behöver.','Repetera ett av de genomgångna exemplen.','Börja med att skriva givna och sökta storheter.','Läs målen och gröna rutor.','Välj en ny uppgift från en tidigare bild.','','Förklara din lösningsmetod för en kamrat.','Kontrollera att värden och enheter är rimliga.'];
const $=s=>document.querySelector(s), getIndex=()=>Number($('#jump').value);
const host=document.createElement('aside');host.id='fy1-kursstart-jafla';host.dataset.focusExclude='';
host.style.cssText='box-sizing:border-box;width:min(100%,45rem);min-width:0;overflow-wrap:anywhere;margin:12px auto;padding:10px;border:1px solid #aac2c6;border-radius:12px;background:#f4faf9;color:#173b48';
const launch=document.createElement('button');launch.textContent='Öppna Jafla – visuell handledning'; launch.type='button';launch.setAttribute('aria-expanded','false');const panel=document.createElement('div');panel.hidden=true;host.append(launch,panel);$('.end-controls').after(host);
const avatar=document.createElement('img');avatar.width=84;avatar.height=84;avatar.alt='Jafla';avatar.style.cssText='object-fit:contain;display:block';panel.append(avatar);
const face=n=>{avatar.src='../../../jafla/avatar/pose-'+n+'.jpg'};face(4);
const nav=document.createElement('nav');nav.setAttribute('aria-label','Välj hjälp');nav.style.cssText='display:flex;flex-wrap:wrap;gap:6px';panel.append(nav);
const output=document.createElement('div');output.setAttribute('aria-live','polite');panel.append(output);let mark=null;
const pointer=document.createElement('span');pointer.innerHTML='<img alt="" style="width:44px;height:44px;border-radius:50%;vertical-align:middle" src="../../../jafla/avatar/pose-5.jpg"><svg width="20" height="22" viewBox="0 0 20 22" style="vertical-align:middle"><path d="M0 11H17M10 4L17 11L10 18" stroke="#006758" stroke-width="3" fill="none"/></svg>';pointer.setAttribute('aria-hidden','true');pointer.style.cssText='position:fixed;pointer-events:none;z-index:20;color:#086c7b;font-size:30px;line-height:1;display:none';document.body.append(pointer);
function positionPointer(){
 if(mark?.isConnected&&mark.hasAttribute('data-jf-point')){
  const svg=mark.ownerSVGElement,box=svg.getBoundingClientRect(),r=mark.getBoundingClientRect();
  const y=r.top+r.height/2;
  const room=!panel.hidden&&!host.hidden&&innerWidth>=850&&box.left>76&&y>26&&y<innerHeight-26;
  pointer.style.display=room?'block':'none';
  if(room){pointer.querySelector('img').src=avatar.src;pointer.style.left=(box.left-72)+'px';pointer.style.top=(y-22)+'px'}
  return
 }
 if(!mark||!mark.isConnected||panel.hidden||host.hidden){pointer.style.display='none';return}const r=mark.getBoundingClientRect();const room=innerWidth>=760&&r.left>=68&&![...document.elementsFromPoint(r.left-33,r.top+20)].some(e=>e.closest('math,button,td,p,text'))&&r.top>=0&&r.top<innerHeight-58;pointer.style.display=room?'block':'none';if(room){pointer.style.left=(r.left-67)+'px';pointer.style.top=Math.max(0,r.top-11)+'px';if(mark.hasAttribute('data-jf-point')){const box=pointer.getBoundingClientRect();const hit=[...mark.ownerSVGElement.querySelectorAll('text')].some(e=>{const t=e.getBoundingClientRect();return t.left<box.right&&t.right>box.left&&t.top<box.bottom&&t.bottom>box.top});if(hit)pointer.style.display='none'}}}
addEventListener('resize',positionPointer);addEventListener('scroll',positionPointer,true);
const clear=()=>{avatar.style.removeProperty('display');output.classList.remove('jf-story');if(mark){mark.style.outline=mark.dataset.jaflaOutline||'';mark.style.stroke=mark.dataset.jaflaStroke||'';delete mark.dataset.jaflaOutline;delete mark.dataset.jaflaStroke;mark=null}output.replaceChildren();pointer.style.display='none'};
const active=()=>document.querySelector('.slide.active');
const target=()=>{const i=getIndex();const sel=si?(i===3?'.light-route':i===7?'#dimension-model':i===1||i===2?'.side':'.body-copy'):(i===7?'#density-model':i===0||i===3||i===8?'.side':'.body-copy');return active()?.querySelector(sel)};
function point(selector){if(!guides[getIndex()])return;const t=selector?active()?.querySelector(selector):target();if(!t||!t.getClientRects().length)return;if(mark!==t){clear();mark=t;t.dataset.jaflaOutline=t.style.outline;t.style.outline='3px solid #08788b';if(t.hasAttribute('data-delta-v')||t.hasAttribute('data-delta-m')){t.dataset.jaflaStroke=t.style.stroke;t.style.stroke='#08788b';}}positionPointer();if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&pointer.style.display==='block')pointer.animate([{transform:'translateX(-5px)'},{transform:'translateX(0)'}],{duration:220});face(5);output.textContent='👉 '+guides[getIndex()][0];const view=document.createElement('button');view.type='button';view.textContent='Till markerad detalj';view.onclick=()=>{t.scrollIntoView({block:'center',behavior:'instant'});positionPointer()};output.append(view);}
function exercise(i,challenge=false){
 clear();face(6);
 const a=activities[i];if(!a)return;
 const prompt=document.createElement('p');prompt.textContent=a[challenge?6:4];output.append(prompt);
 const label=document.createElement('label');label.textContent='Skriv eller tänk ut ditt svar först.';const entry=document.createElement('textarea');entry.rows=2;entry.setAttribute('aria-label','Ditt övningssvar (sparas inte)');entry.style.cssText='width:100%;box-sizing:border-box';label.append(entry);output.append(label);
 const reveal=document.createElement('button');reveal.type='button';reveal.textContent='Jämför med förklaringen';reveal.onclick=()=>{face(5);const answer=document.createElement('p');answer.textContent=a[challenge?7:5]||'Gå tillbaka till bilden för att jämföra din lösning.';output.append(answer);reveal.remove();
 const yes=document.createElement('button');yes.textContent='Jag kunde förklara';yes.onclick=()=>{face(4);output.replaceChildren(document.createTextNode('Bra att du kunde motivera. Pröva nästa uppgift själv.'))};
 const retry=document.createElement('button');retry.textContent='Jag vill försöka igen';retry.onclick=()=>{face(3);exercise(i,challenge)};output.append(yes,retry)};output.append(reveal)
}
function display(i,mode){if(!guides[i]||i!==getIndex())return;clear();face(mode==='practice'?6:4);const g=guides[i];if(mode==='practice'){exercise(i);return}lessonHelp(i,mode,1);}
const rows=data.pages.map((p,i)=>({title:p.title,body:(p.body||'').replace(/<[^>]*>/g,' '),protected:!guides[i]}));
const stories=si?[
 ['Hur tar vi ett steg åt vänster?','Från 100 till 10 delar vi med tio. Samma regel gäller när vi passerar 1.','Tre steg från 1 ger en tiondel, en hundradel och en tusendel. Minustecknet visar åt vilket håll vi går. Alla talen är positiva.','1000|100|10|1|0,1|0,01|0,001'],
 ['Vad betyder ”per sekund”?','Tänk dig att du går 6 meter på 2 sekunder med konstant fart. Dela vägen i två lika långa delar.','Varje del är 3 meter. Därför anger vi hastigheten i meter per sekund. I formeln står s för sträckan, i enheten står s för sekund.','0 m|3 m|6 m'],
 ['Var finns snedstrecket?','I ms sitter m direkt framför s. Milli gör sekunden tusen gånger mindre. I m/s delar vi en sträcka med en tid.','I Mm/s hör M till meter. Varje megameter är en miljon meter. Läs därför tecknen från vänster innan du räknar.','ms|m/s|Mm/s'],
 ['Vad söker vi mellan sändaren och mottagaren?','Vi söker sträckan. På en sekund går ljuset 300 miljoner meter i modellen. Hur stor del av en sekund har vi här?','Milli betyder en tusendel. Tiden är en tiotusendels sekund. Ljuset hinner därför en tiotusendel av sträckan på en sekund.','Sändare|s = ?|Mottagare'],
 ['Hur hittar vi bollens ruta?','Följ kolumnen för större föremål. En boll är stor jämfört med en atom. Välj nu rad genom att jämföra farten med ljusets.','Bollen är långsam i den jämförelsen. Där raden och kolumnen möts hittar vi klassisk fysik. Om farten närmade sig ljusets skulle raden ändras.','Storlek|Fart|Modell'],
 ['Var börjar precisionen synas?','Täck över nollorna framför femman. De anger hur litet talet är. Börja räkna värdesiffror vid femman.','I 0,00520 g anger den sista nollan en extra decimal. I 0,00502 g ligger nollan mellan 5 och 2. Tar vi bort den ändras själva värdet.','0,0052|0,00520|0,00502'],
 ['Hur kan 5,2 och 0,0052 beskriva samma massa?','När 0,0052 blir 5,2 har talet blivit tusen gånger större. För att behålla massan måste varje enhet bli tusen gånger mindre.','En tusendels gram är ett milligram. Därför är 5,2 mg precis samma massa som 0,0052 g.','0,0052 g|5,2 · 10⁻³ g|5,2 mg'],
 ['Varifrån kommer den tredje faktorn tio?','Lägg tio småkuber i en rad. Tio sådana rader täcker botten. Du har nu 100 småkuber i ett lager.','Varje småkub är 1 cm hög. Kuben är 10 cm hög, så vi behöver tio lager. Vi får 10 · 100 småkuber, var och en med volymen 1 cm³.','Kant|Lager|Kub'],
 null,['Vad behöver du för att börja?','Skriv vad du vet och stryk under den enhet som efterfrågas. Jämför först hur stora enheterna är.','Byter du från meter till centimeter behövs fler centimeter för samma längd. Använd det som kontroll av ditt svar.','1 m|10 dm|100 cm']
]:[
 ['Vad kan vågen säga om klossarna?','Båda tar lika stor plats. Tänk dig att vi delar vardera klossen i lika många lika stora småkuber.','Den tyngre klossen har då mer massa i varje liten kub om materialet är jämnt fördelat. Vid olika volym behöver vi först jämföra lika stora delar.','Trä|Metall'],
 ['Varför just 3,6?','Vid 1 m/s går du 60 m på en minut. En timme består av 60 sådana minuter. Då blir sträckan 60 · 60 m.','3 600 m är 3,6 km. Samma rörelse kan alltså beskrivas med 1 m/s eller 3,6 km/h. På vägen tillbaka delar vi med 3,6.','1 s|1 min|1 h'],
 ['Varför ändras exponenten?','Nano står för en miljarddel. Skriv 48 som 4,8 gånger 10. Den extra tian hör ihop med tiopotensen.','Tio miljarddelar är en hundramiljondel. Därför blir exponenten −8 när 48 blir 4,8. Vid avrundning av 2,3456 är det i stället den första borttagna siffran 5 som gör att 4 höjs till 5.','48 ns|48 · 10⁻⁹ s|4,8 · 10⁻⁸ s'],
 ['Vad betyder per kubikcentimeter?','Gå tillbaka till klossarna. Vi tar en lika stor bit av varje material för att jämförelsen ska bli rättvis. Här jämför vi i stället vatten och aluminium.','Varje kub rymmer 1 cm³. Vattnet har massan ungefär 1 g och aluminiumet 2,7 g. Division med volymen ger just massan i en sådan kub.','Vatten|Aluminium'],
 ['Varför ändras talet när vi byter enhet?','Fyll 1 dm³ med 1 000 småkuber av aluminium. Varje cm³ har massan 2,7 g. Tillsammans blir det 2 700 g, alltså 2,7 kg.','Nu har vi 2,7 kg i varje dm³. En m³ rymmer 1 000 dm³. Därför får vi 2 700 kg i en m³ av samma material.','1 cm³|1 dm³|1 m³'],
 ['Hur får vi volymen ensam?','V står i nämnaren. Multiplicera båda leden med V. Då tar faktorerna V ut varandra på höger sida och massan återstår där.','Nu är volymen multiplicerad med densiteten. Dela båda leden med densiteten. Tänk på hur många bitar om 2,7 g som ryms i 27 g. Varje bit upptar 1 cm³.','ρ = m/V|ρV = m|V = m/ρ'],
 ['Vad kostar resan innan taxin har rullat?','Läs av priset vid noll körd sträcka. Där finns startavgiften. För potatis betalar du däremot ingenting när du köper noll kilogram.','Vid dubbla sträckan fördubblas körkostnaden men startavgiften tas bara ut en gång. Potatisens hela pris fördubblas. Därför är bara potatispriset proportionellt mot mängden.','Potatis|Taxi'],
 ['Varför delar vi 27 med 10?','Följ aluminiumlinjen från 10 till 20 cm³. Vågrätt tillkommer 10 cm³. Lodrätt ser du att massan ökar från 27 till 54 g.','De 27 extra grammen hör till tio nya kuber av samma material. Fördela dem lika för att få massan för en enda cm³. Varje kub har massan 2,7 g. Det är därför lutningen anger densiteten.','10 cm³|20 cm³'],
 ['Var ska linjalen börja?','Lägg kanten vid nollstrecket. Om kanten är vid 1 cm och föremålet slutar vid 4 cm är längden skillnaden, alltså 3 cm.','Vågen behöver också en nollpunkt. Ett fel i nollan följer med vid varje vägning. Kontrollera därför nollan innan du jämför vikter av samma material.','0|1|2|3|4'],
 ['Vilken storhet söker du?','Skriv enheten som svaret ska få. Om du söker volym behöver du veta hur mycket massa som ryms i varje kubikcentimeter.','Dela hela massan med massan per kubikcentimeter. Antalet sådana kuber ger volymen i cm³.','Massa|Densitet|Volym']
];
function diagram(i,phase=2,c){
 const f=document.createElement('figure');f.className='jf-art';
 let art='',caption='',labels=stories[i][3].split('|');
 const teal='#006757',orange='#a04010',ink='#153948';
 const line=(x,y,X,Y,col=ink,w=2)=>art+='<path d="M'+x+' '+y+' L'+X+' '+Y+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"/>';
 const txt=(x,y,t,col=ink,size=14)=>art+='<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+col+'" font-size="'+size+'">'+t+'</text>';
 function cube(x,y,s,color){art+='<g transform="translate('+x+' '+y+') scale('+s/20+')" stroke="'+teal+'" stroke-width=".8"><path fill="'+color+'" d="M0 0h20v20H0Z"/><path fill="#d7f6ef" d="M0 0l6 -5h20l-6 5Z"/><path fill="#86c8bc" d="M20 0l6 -5v20l-6 5Z"/></g>'}
 if(!si&&i===7){
  line(42,12,42,132);line(42,132,292,132);txt(40,11,'m (g)',ink,12);txt(265,151,'V (cm³)',ink,12);
  line(42,132,262,22,teal,3);
  for(const [x,y,v,m] of [[132,87,10,27],[222,42,20,54]]){
   line(x,132,x,y,'#b3c7c7',1);line(42,y,x,y,'#b3c7c7',1);txt(24,y+4,m);txt(x,148,v);art+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+ink+'"/>'
  }
  if(phase>=1){line(132,87,222,87,teal,3);txt(177,105,'+10 cm³',teal);line(222,87,222,42,orange,3);txt(255,70,'+27 g',orange)}
  if(phase>=2){for(let j=0;j<10;j++)cube(14+29*j,174,20,j?'#c3eee6':'#ffce98');txt(155,215,'10 lika stora delar av de 27 grammen')}
  caption='Aluminium · samma material i båda punkterna';
 }else if(!si&&i===6){
  for(let j=0;j<2;j++){let x=25+j*153;line(x,29,x,112);line(x,112,x+119,112);txt(x+4,21,'kr');txt(x+105,129,j?'sträcka':'kg',ink,12);txt(x-9,125,'0');line(x,j?77:112,x+108,35,teal,3);art+='<circle cx="'+x+'" cy="'+(j?77:112)+'" r="4" fill="'+orange+'"/>';txt(x+65,146,labels[j]);if(j&&phase)txt(x+62,96,'startavgift',orange)}
  caption='Jämför de orange punkterna vid noll.';
 }else if(!si&&(i===0||i===3)){
  cube(31,28,57,'#ffdbab');cube(186,28,57,'#b1d9e3');labels.forEach((v,j)=>{txt(69+155*j,107,v);if(phase&&i===3)txt(69+155*j,128,j?'2,7 g':'≈ 1 g',teal)});
  caption=i===3?'Varje kub har volymen 1 cm³.':'Samma volym. Vilken massa visar vågen?';
 }else if((si&&i===7)||(!si&&i===4)){
  for(let j=0;j<10;j++){cube(9+j*9,85,7,'#c7e9ea');if(phase>0)for(let k=0;k<10;k++)art+='<rect x="'+(111+j*8)+'" y="'+(18+k*8)+'" width="8" height="8" stroke="#13746c" stroke-width=".6" fill="#d6f5ee"/>';if(phase>1)art+='<path d="M207 '+(88-j*7)+'l16 -10h66l-16 10v7h-66Z M273 '+(88-j*7)+'l16 -10v7l-16 10Z" fill="'+(j===9?'#ffce98':'#b0e6dc')+'" stroke="#006757" stroke-width="1"/>' }
  txt(54,121,'En rad');if(phase>0)txt(151,121,'Ett lager');if(phase>1)txt(249,121,'Tio lager');caption='Varje liten kub har kanten 1 cm.';
 }else if(!si&&i===5){
  const block=(s)=>'<math display="block">'+s+'</math>',v=a=>'<mi>'+a+'</mi>',frac=(a,b)=>'<mfrac><mrow>'+a+'</mrow><mrow>'+b+'</mrow></mfrac>',eq='<mo>=</mo>',dot='<mo>·</mo>',V=v('V'),m=v('m'),r=v('ρ');
  f.innerHTML=block(r+eq+frac(m,V))+(phase?block(r+dot+V+eq+frac(m,V)+dot+V)+block(r+V+eq+m):'')+(phase>1?block(frac(r+V,r)+eq+frac(m,r))+block(V+eq+frac(m,r)):'');return f;
 }else if(si&&i===5){
  ['0,0052','0,00520','0,00502'].forEach((a,j)=>[...a].forEach((d,k)=>txt(64+30*k,28+39*j,d,phase&&k>=4?(d==='0'?orange:teal):ink,23)));caption='Börja på femman. Vilka nollor ligger efter den?';
 }else if(si&&i===4){
  ['Mycket litet','Större'].forEach((a,j)=>txt(138+j*110,16,a,ink,12));['Låg fart','Nära ljusfart'].forEach((a,j)=>txt(43,49+42*j,a,ink,12));
  for(let j=0;j<4;j++){let x=85+j%2*109,y=25+42*Math.floor(j/2);art+='<rect x="'+x+'" y="'+y+'" width="107" height="40" fill="'+(phase&&j===1?'#ffe1ae':'#d9f1ef')+'"/>';txt(x+53,y+24,['Kvantfysik','Klassisk fysik','Rel. kvantfysik','Relativitetsteori'][j],ink,12)}
  caption='Bollen · följ kolumnen för storlek och raden för fart.';
 }else{
  if(si&&i===1&&c&&c.aliases.length>=2&&c.term!=='Hastighet')labels=[c.term,c.aliases[0],c.symbol];
  if(si&&i===1&&c?.term==='Celsius')labels=['Temperatur','kelvin','K'];
  if(si&&i===2&&c&&prefixes.some(p=>p[0]===c.term)){const p=prefixes.find(p=>p[0]===c.term);labels=[p[0],p[1]||'–','10'+[...String(p[2])].map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]||'⁻').join('')]}
  const w=308/labels.length;
  labels.forEach((a,j)=>{let x=w*(j+.5);if(j)line(x-w,52,x,52,teal);line(x,44,x,60,teal,3);txt(x,30,a,j===1?orange:ink,Math.min(15,1.56*w/a.length));
   if(phase){const extra=si?[['10³','10²','10¹','10⁰','10⁻¹','10⁻²','10⁻³'],['0 s','1 s','2 s'],['millisekund','meter per s','Mm per s'],['0,10 ms','300 Mm/s',''],[],[],['× 1 000','× 10⁻³','milli']]:[[],['1 m','60 m','3 600 m'],['nano','48 = 4,8 · 10','10 · 10⁻⁹']];
    if(extra[i]?.[j]&&!(si&&c&&(i===1||i===2)))txt(x,83,extra[i][j],teal,12)}
  });caption=si&&i===3?'Schematisk ljuspuls från vänster till höger.':!si&&i===8?'Mät mellan två streck. Längden anges i cm.':'';
 }
 const h=!si&&i===7?(phase>1?226:158):!si&&i===6?156:art.includes('<rect')||art.includes('scale(')||si&&i===5?142:96;
 f.innerHTML='<svg viewBox="0 0 310 '+h+'" role="img" aria-label="'+stories[i][0]+'" style="width:100%;display:block;font:14px system-ui">'+art+'</svg>';
 if(caption){const cap=document.createElement('figcaption');cap.textContent=caption;f.append(cap)}
 return f;
}
function figureFor(c){return diagram(c.slide-1,2,c)}
// Förklaringssteg hör till samma bild som begreppet.
const reasoning=si?[
 ['10³ är 1 000. En negativ exponent betyder att vi tar inversen.','10⁻³ är −1 000.','10⁻³ är 1/1 000, alltså 0,001.'],
 ['Läs grundstorheten och enheten i samma rad. Bilda sedan hastighet av sträcka delat med tid.','s betyder alltid sekund.','s kan beteckna sträckan i en formel. Efter ett mätetal betyder s sekund.'],
 ['Dela upp beteckningen i prefix och enhet. Läs sedan bråkstrecket.','ms och m/s betyder samma sak.','ms är millisekund. m/s är meter per sekund.'],
 ['Skriv först tiden i sekunder och hastigheten i meter per sekund. Multiplicera sedan och kontrollera enheten.','M och m ger samma faktor.','Stora M är mega, lilla m framför enhet är milli.'],
 ['Läs först storlek, sedan fart i tabellen. Välj rutan där de möts.','Bara föremålets fart avgör modellen.','I tabellens modellval spelar både storlek och fart roll.'],
 ['Identifiera storhetsbeteckningen, mätetalet och enheten. Börja räkna värdesiffror vid första siffran som inte är noll.','Alla nollor räknas likadant.','Ledande nollor räknas inte. En nolla mellan värdesiffror räknas.'],
 ['Flytta decimaltecknet så att faktorn ligger mellan 1 och 10. Kompensera med tiopotensen.','Du kan ändra faktorn utan att ändra exponenten.','När faktorn blir tio gånger större minskar exponenten med ett.'],
 ['En kant har tio centimeter. En kvadrat har tio gånger tio rutor. En kub har tio lager av hundra småkuber.','En kub har lika många småkuber som rutor på en sida.','Varje lager har hundra småkuber och kuben har tio lager.']
]:[
 ['Jämför först volymerna. Vid lika volym ger större massa högre densitet.','Störst massa betyder alltid högst densitet.','Jämför massan per volymenhet när volymerna skiljer sig.'],
 ['Följ samma rörelse under en sekund och en timme. Byt sedan meter till kilometer.','Du multiplicerar med 3,6 åt båda hållen.','Från m/s till km/h multiplicerar du med 3,6. Tillbaka delar du med 3,6.'],
 ['Räkna värdesiffrorna från första siffran som inte är noll. Vid prefixbyte följer enheten med.','Nano betyder en tusendel.','Nano betyder 10⁻⁹. Milli betyder 10⁻³.'],
 ['Jämför lika stora kuber. Dela massan med volymen för att få massa per volymenhet.','Densitet är samma sak som massa.','Densiteten anger massa per volymenhet.'],
 ['Byt enhet för både massa och volym. Kontrollera kvoten med samma material.','Det räcker att byta volymens enhet.','Både täljare och nämnare måste uttryckas i de nya enheterna.'],
 ['Börja med ρ = m/V. Multiplicera båda leden med V. Dela sedan båda leden med ρ om V söks.','Du kan multiplicera massa och densitet för att få volym.','För volym delar du massan med densiteten. Enheten blir cm³ om massan anges i g och densiteten i g/cm³.'],
 ['Läs av värdet vid noll på den vågräta axeln. Kontrollera sedan om linjen går genom origo.','Alla räta linjer beskriver proportionalitet.','En proportionell graf är en rät linje genom origo.'],
 ['Läs av volymändringen vågrätt och massaändringen lodrätt. Dela massaändringen med volymändringen.','Lutningen är bara massan i den övre punkten.','Lutningen är Δm/ΔV och har enheten g/cm³ när axlarna har g och cm³.'],
 ['Nollställ vågen, mät föremålets mått och beräkna volymen. Jämför kvoter för samma material.','Alla mätpunkter måste ligga exakt på linjen.','Mätosäkerhet kan ge spridning kring en anpassad linje.']
];
let last=-1;
const guide=JaflaLocalGuide.mount({host:panel,kind:si?'si':'density',rows,concepts,figureFor,getIndex,request:i=>{Fy1Lesson.show(i);last=i;clear();guide.context(i);host.hidden=false;panel.hidden=false;startGuide.setAttribute('aria-expanded','true');launch.textContent='Stäng Jafla – visuell handledning';launch.setAttribute('aria-expanded','true')},display,openLesson:()=>active()?.scrollIntoView(),face,ready:()=>!!guides[getIndex()]});
// Komplettera gemensamma begreppssvar med lokalt granskade motiveringssteg.
const results=panel.querySelector('.jafla-query-results');
new MutationObserver(()=>{
 const title=results.querySelector(':scope > strong');
 if(!title||results.querySelector('[data-reasoning]'))return;
 const concept=concepts.find(c=>c.term===title.textContent),r=reasoning[(concept?.slide||0)-1];
 if(!r)return;
 const story=stories[concept.slide-1];
 const why=document.createElement('p');why.textContent=story[1];
 if(si&&concept.slide===1)why.textContent=story[1];
 if(si&&concept.slide===2&&concept.symbol&&concept.aliases.length>=2&&concept.term!=='Hastighet')why.textContent='Läs från vänster. Först står det vi mäter, sedan vad enheten heter och sist hur den skrivs efter ett tal.';
 if(si&&concept.slide===3&&prefixes.some(p=>p[0]===concept.term))why.textContent='Byt ut prefixet mot faktorn till höger. En negativ exponent ger en mindre enhet, en positiv en större. Utan prefix är faktorn ett.';title.nextElementSibling.after(why);
 const box=document.createElement('details');box.dataset.reasoning='';
 const summary=document.createElement('summary');summary.textContent='Förklara steg för steg';box.append(summary);
 const list=document.createElement('ol');for(const line of [r[0],story[2]]){const li=document.createElement('li');li.textContent=line;list.append(li)}box.append(list);
 const check=document.createElement('details'),label=document.createElement('summary');label.textContent='Pröva en vanlig tolkning';check.append(label);
 const prompt=document.createElement('p');prompt.textContent=r[1]+' Stämmer det? Förklara varför.';check.append(prompt);
 const answer=document.createElement('details'),a=document.createElement('summary');a.textContent='Jämför med förklaringen';answer.append(a);const correction=document.createElement('p');correction.textContent=r[2];answer.append(correction);check.append(answer);box.append(check);results.append(box);
}).observe(results,{childList:true});
const query=panel.querySelector('.jafla-query'), actions=document.createElement('div'), more=document.createElement('details');
const summary=document.createElement('summary');summary.textContent='Fler val';more.append(summary,actions);
panel.prepend(avatar);panel.append(more,query);
const css=document.createElement('style');css.textContent=`
#fy1-kursstart-jafla{font:normal 1rem/1.45 system-ui;text-align:left;clear:both}
#fy1-kursstart-jafla [hidden],.jf-link[hidden]{display:none!important}
#fy1-kursstart-jafla img{float:left;width:60px;height:60px;border-radius:50%;margin:0 10px 6px 0}
#fy1-kursstart-jafla nav{padding:8px 0;background:none;position:static}
#fy1-kursstart-jafla summary{cursor:pointer;padding:7px 0;font-weight:650}
#fy1-kursstart-jafla button,.jf-link{font:600 .94rem/1.3 system-ui;border:1px solid #96b6bd;background:white;color:#17424a;border-radius:10px;padding:9px 11px;margin:2px;cursor:pointer}
#fy1-kursstart-jafla nav button:first-child,#fy1-kursstart-jafla .jf-primary{background:#09616a;color:white}
#fy1-kursstart-jafla .jf-art{max-width:23rem;background:white;padding:8px;border-radius:10px;margin:10px auto}
#fy1-kursstart-jafla math{font-size:1.15em;margin-block:7px}
#fy1-kursstart-jafla .jafla-query{clear:both;padding-top:10px;border-top:1px solid #c5dada}
#fy1-kursstart-jafla [aria-live]{clear:both}
#fy1-kursstart-jafla p{margin:8px 0}
.jf-link{display:block;color:#065863;margin:5px 0;font-size:.88rem}
.jf-link img{width:26px;height:26px;border-radius:50%;vertical-align:middle;margin-right:6px}
@media print{.jf-link,#fy1-kursstart-jafla{display:none!important}}`;
css.textContent+='#fy1-kursstart-jafla .jafla-query-controls input{flex:1 1 11rem} #fy1-kursstart-jafla .jafla-query-controls{gap:4px} #fy1-kursstart-jafla .jf-art{position:relative}';
css.textContent+=`
#fy1-kursstart-jafla:has(.jf-story){width:min(100%,61rem)!important}
#fy1-kursstart-jafla .jf-story>strong{display:block;font-size:1.13em;margin-block:8px}
#fy1-kursstart-jafla:has(.jf-story)>div>img{float:right;width:44px;height:44px}
#fy1-kursstart-jafla:has(.jf-story)>button{font-size:.84rem;padding:6px 9px}
@media(min-width:850px){
 #fy1-kursstart-jafla .jf-story{display:flow-root;padding-left:72px}
 #fy1-kursstart-jafla .jf-story>.jf-art{float:left;width:44%;margin:5px 22px 10px 0}
 #fy1-kursstart-jafla .jf-story>math,#fy1-kursstart-jafla .jf-story>div{overflow:auto}
 #fy1-kursstart-jafla .jf-story>button:first-of-type{clear:left}
 #fy1-kursstart-jafla:has(.jf-story)>div>img{display:none!important}
}
`;document.head.append(css);
function control(parent,label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;parent.append(b);return b}
const home=$('.end-controls');
function indicate(fig,i,phase){
 const svg=fig.querySelector('svg');if(!svg){avatar.style.setProperty('display','block','important');return}
 avatar.style.removeProperty('display');
 const targets=si?[[157,53],[156,52],[52,52],[153,54],[244,45],[157,65],[154,53],[54,89],[0,0],[150,52]]:[[58,61],[155,52],[155,52],[190,64],[52,89],null,[178,77],[132,87],[94,51],[155,52]];
 let [x,y]=targets[i];
 if(!si&&i===7){[x,y]=[[132,87],[177,87],[222,64]][phase]}
 if(si&&i===7||!si&&i===4){[x,y]=[[54,89],[151,60],[249,40]][phase]}
 if(si&&i===2)x=[52,154,257][phase];
 if(si&&i===3){[x,y]=[[153,52],[52,79],[154,79]][phase]}
 if(si&&i===5){y=[20,60,99][phase];x=[184,244,214][phase]}
 if(!si&&i===6&&phase===2)x=25,y=112;
 const dot=document.createElementNS(svg.namespaceURI,'circle');dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('r',11);dot.setAttribute('stroke','#9c4409');dot.setAttribute('fill','none');dot.setAttribute('stroke-width',2);dot.dataset.jfPoint='';svg.append(dot);
 mark=dot;positionPointer()
}
const originalClear=()=>{nav.hidden=false;simple.hidden=true;first.textContent='Jag fattar inte'};
output.addEventListener('click',e=>{if(e.target.textContent==='Pröva själv')originalClear()},true);
query.addEventListener('input',()=>{originalClear();more.open=false});
query.addEventListener('click',()=>{originalClear();clear()},true);
let origin=null;
function dock(node){
 if(!node?.isConnected){home.after(host);return}
 const layout=node.closest('.layout');
 if(layout&&innerWidth>=850)layout.after(host);else node.after(host)
}
function tidy(){
 clear();results.replaceChildren();more.open=false;nav.hidden=false;first.textContent='Jag fattar inte';simple.textContent='Visa ett enklare exempel';simple.hidden=true;
}
function focusOutput(){output.tabIndex=-1;output.focus({preventScroll:true});output.scrollIntoView({block:'nearest',behavior:'instant'})}
function lessonHelp(i,mode='why',initial=0){
 if(!stories[i]||i!==getIndex())return;
 tidy();const [question,a,b]=stories[i];let phase=initial;
 function draw(){
  clear();output.classList.add('jf-story');nav.hidden=true;face([1,5,4][phase]);first.textContent=phase===0?'Jag fattar inte':phase===1?'Jag fattar fortfarande inte':'Börja från grunden';simple.hidden=phase===0;
  const title=document.createElement('strong');title.textContent=question;const fig=diagram(i,phase);output.append(title,fig);indicate(fig,i,phase);
  if(!si&&i===7&&$('#density-material').value==='water')para('Du har valt vatten. Här jämför vi i stället två punkter för aluminium.');
  if(phase)para(a);
  if(si&&i===3&&phase)para('0,10 ms = 0,10 · 10⁻³ s. Stora M i Mm/s betyder mega, så hastigheten är 300 · 10⁶ m/s.');
  if(si&&i===3&&phase===2){para('Multiplicera hastigheten med tiden. Sekunderna förkortas bort. Exponenterna ger 6 − 3 = 3.');const math=[...active().querySelectorAll('.step .si-math')].filter(el=>!host.contains(el));for(const eq of [...math].slice(2)){const strip=document.createElement('div');strip.style.overflowX='auto';strip.append(eq.cloneNode(true));output.append(strip)}}
  if(!si&&i===6&&phase===2)para('Samma idé gäller för massa och volym. Noll volym av materialet ger noll massa. Dubbel volym ger dubbel massa.');
  if(phase===1)para(si&&i===3?'Vad blir 6 − 3 när vi samlar tiopotenserna?':si&&i===7?'Hur många lager behövs?':!si&&i===7?'Hur många gram tillkommer för varje ny kubikcentimeter?':guides[i][2]);
  if(phase===2){
   para(b);
   if(!si&&i===7)output.insertAdjacentHTML('beforeend','<math display="block"><mi>ρ</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>m</mi></mrow><mrow><mi>Δ</mi><mi>V</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>54</mn><mo>−</mo><mn>27</mn></mrow><mrow><mn>20</mn><mo>−</mo><mn>10</mn></mrow></mfrac><mspace width=".25em"/><mtext>g/cm³</mtext></math><math display="block"><mi>ρ</mi><mo>=</mo><mfrac><mrow><mn>27</mn><mspace width=".24em"/><mtext>g</mtext></mrow><mrow><mn>10</mn><mspace width=".24em"/><mtext>cm³</mtext></mrow></mfrac><mo>=</mo><mn>2,7</mn><mspace width=".24em"/><mtext>g/cm³</mtext></math>');
   control(output,'Pröva själv',()=>exercise(i)).className='jf-primary';
  }else control(output,phase?'Nästa steg':'Visa varför',()=>{phase++;draw()}).className='jf-primary';
  if(phase)control(output,'Tillbaka',()=>{phase--;draw()});
  if(phase)control(output,'Visa igen',()=>{phase=0;draw()});
  if(phase)control(output,phase===1?'Jag fattar fortfarande inte':'Börja från grunden',()=>{if(phase===1){phase=2;draw()}else simpler({currentTarget:first})});
  if(phase===2)control(output,'Nu förstår jag',()=>{tidy();face(6);para('Vill du prova utan hjälp?');control(output,'Testa om jag förstått',()=>exercise(i));control(output,'Till lektionen',closeHelp)});
  focusOutput();positionPointer()
 }
 draw()
}
function para(s){const p=document.createElement('p');p.textContent=s;output.append(p)}
function simpler(e){
 nav.hidden=false;first.textContent='Jag fattar inte';
 const i=getIndex(),again=e.currentTarget.textContent.includes('ännu')||e.currentTarget.textContent.includes('grunden');
 clear();face(3);simple.hidden=false;simple.textContent='Visa ett ännu enklare exempel';
 para(activities[i][again?2:1]);output.append(diagram(i,1));para(stories[i][1]);control(output,'Till förklaringen',()=>lessonHelp(i,'why',2));focusOutput()
}
const first=control(nav,'Jag fattar inte',()=>{if(first.textContent==='Börja från grunden')simpler({currentTarget:first});else lessonHelp(getIndex(),'why',first.textContent.includes('fortfarande')?2:1)});
control(nav,'Visa och förklara',()=>lessonHelp(getIndex()));
control(nav,'Öva själv',()=>{tidy();exercise(getIndex());focusOutput()});
const simple=control(nav,'Visa ett enklare exempel',simpler);simple.hidden=true;
for(const [label,fn] of [
 ['Kan du sammanfatta?',()=>{para(activities[getIndex()][0]);output.append(diagram(getIndex()))}],
 ['Vad behöver jag kunna?',()=>para(activities[getIndex()][3])],
 ['Förklara varför',()=>lessonHelp(getIndex(),'why',1)],
 ['Visa ett enklare exempel',()=>simpler({currentTarget:simple})],
 ['Ge mig en uppgift',()=>exercise(getIndex())],['Testa om jag förstått',()=>exercise(getIndex())],
 ['Utmana mig mer',()=>exercise(getIndex(),true)],['Visa var jag ska titta',()=>point()],
 ['Visa mig steg för steg med en figur',()=>lessonHelp(getIndex())]
])control(actions,label,()=>{tidy();fn();focusOutput()});
function closeHelp(){tidy();panel.hidden=true;startGuide.setAttribute('aria-expanded','false');launch.textContent='Öppna Jafla – visuell handledning';launch.setAttribute('aria-expanded','false');dock();document.querySelectorAll('.jf-link').forEach(x=>x.hidden=true);launch.focus({preventScroll:true});if(origin?.isConnected)origin.scrollIntoView({block:'center'});origin=null}
function showHelp(){
 if(!guides[getIndex()])return;
 if(document.querySelector('[data-jafla-source-dialog]:not([hidden])'))document.querySelector('button[data-jafla-source-help]')?.click();
 panel.hidden=false;startGuide.setAttribute('aria-expanded','true');launch.textContent='Stäng Jafla – visuell handledning';launch.setAttribute('aria-expanded','true');face(4);
 active().querySelectorAll('.jf-link').forEach(b=>b.hidden=false);
}
launch.onclick=()=>{if(!panel.hidden)return closeHelp();showHelp();host.scrollIntoView({block:'nearest'})};
control(actions,'Hoppa över / stäng stöd',closeHelp);
control(actions,'Öppna övrig bildhjälp',()=>{closeHelp();const b=document.querySelector('button[data-jafla-source-help]');if(b&&!b.disabled)b.click()});
// Keep the existing source panel independently reachable. The new guide has
// its own entry: neither launcher may open both panels.
const startGuide=document.createElement('button');
startGuide.type='button';startGuide.id='jf-start-guide';startGuide.dataset.focusExclude='';
startGuide.textContent='Jafla – förklara';startGuide.setAttribute('aria-controls',host.id);
startGuide.setAttribute('aria-expanded','false');
document.querySelector('header .toolbar').append(startGuide);
startGuide.onclick=()=>{if(!panel.hidden){closeHelp();return}showHelp();
 const link=active()?.querySelector('.jf-link');if(link){origin=link;dock(link)}
 host.scrollIntoView({block:'center',behavior:'instant'})};
document.addEventListener('click',e=>{
 if(e.target.closest('button[data-jafla-source-help]')&&!panel.hidden)closeHelp();
},true);
const renameSource=()=>{const b=document.querySelector('button[data-jafla-source-help]');
 if(b&&!b.dataset.jfRenamed){b.dataset.jfRenamed='true';const label=[...b.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(label)label.textContent='Bildfrågor';b.setAttribute('aria-label','Jafla – bildfrågor')}};
new MutationObserver(renameSource).observe(document.querySelector('header'),{childList:true,subtree:true});renameSource();
document.querySelectorAll('.slide').forEach((slide,i)=>{
 if(!guides[i])return;
 const blocks=slide.querySelectorAll('.body-copy,.side,.step');
 blocks.forEach((block,j)=>{
 const b=document.createElement('button');b.type='button';b.className='jf-link';b.hidden=true;b.dataset.focusExclude='';
 const step=block.matches('.step'),side=block.matches('.side');
 const label=step?'Hur kom vi hit?':side?(block.querySelector('table')?'Förklara tabellen':'Förklara figuren'):'Hjälp mig här';
 b.innerHTML='<img alt="" src="'+avatar.src+'">'+label;
 block.append(b);
 b.onclick=()=>{origin=b;showHelp();dock(b);lessonHelp(i,'why',step?1:0);
 if(step){
 const local=Number(block.dataset.step);
 const reason=si?{3:['Tiden måste uttryckas i sekunder för att sekunderna i hastighetens nämnare ska kunna förkortas bort.','Samla 300 och 0,10 för sig. De ger 30. Tiopotenserna ger tusen. Då får du 30 000 meter.'],6:['Faktorn blev tusen gånger större. Därför behövs 10⁻³.','Från 1 500 till 1,5 delar vi med tusen. Faktorn 10³ återställer värdet.']}:{1:['Varje minut går du 60 meter. På en timme hinner du sextio sådana sträckor.','För att gå tillbaka till m/s delar du 90 med 3,6. Kontrollera genom att multiplicera 25 med 3,6.'],2:['Behåll 2,34. Siffran direkt efter fyran är 5, så avrunda uppåt till 2,35.','Skriv 48 som 4,8 gånger tio. Tio gånger 10⁻⁹ är 10⁻⁸.'],3:['En liter är 1 dm³. En liten cm³ är en av tusen lika stora delar av litern.'],4:['En dm³ innehåller tusen cm³. Massan i gram blir därför tusen gånger större än för en cm³.','En m³ innehåller tusen dm³. Multiplicera därför 2,7 kg med tusen.']};
 if(reason[i]?.[local]){const note=document.createElement('p');note.textContent=reason[i][local];output.prepend(note)}
 const m=block.querySelector('math');if(m){const math=m.cloneNode(true);math.setAttribute('display','block');const strip=document.createElement('div');strip.style.overflowX='auto';strip.append(math);output.prepend(strip)}}
 if(side||step){const t=block.querySelector('svg,table,math');if(t&&t.getClientRects().length){t.animate([{outline:'3px solid #08788b'},{outline:'3px solid transparent'}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:900})}}
 };
 });
});
function flatUnits(root){
 for(const f of root.querySelectorAll('mfrac')){
 const [a,b]=f.children;if(!a||!b||!a.querySelector('mi[mathvariant=normal]')&&!a.matches('mi[mathvariant=normal]'))continue;
 if(!/^(m|km|Mm|g|kg)$/.test(a.textContent.trim())||! /^(s|min|h|cm3|dm3|m3)$/.test(b.textContent.trim()))continue;
 const row=document.createElementNS(f.namespaceURI,'mrow'),slash=document.createElementNS(f.namespaceURI,'mo');slash.textContent='/';slash.setAttribute('lspace','0');slash.setAttribute('rspace','0');row.append(a,slash,b);f.replaceWith(row)
 }
}
flatUnits($('#stage'));const densityOut=$('#density-result');if(densityOut)new MutationObserver(()=>flatUnits(densityOut)).observe(densityOut,{childList:true});
const input=panel.querySelector('#jafla-free-question');
const ask=panel.querySelector('.jafla-query-controls button');input.placeholder='Skriv din fråga';
const responsive=document.createElement('style');responsive.textContent='html[data-fy1-protected] #jf-start-guide,html[data-fy1-protected] [data-jafla-source-help],html[data-fy1-protected] [data-jafla-source-status],html[data-fy1-protected] [data-jafla-source-dialog]{display:none!important} #fy1-kursstart-jafla *{min-width:0;box-sizing:border-box} #fy1-kursstart-jafla button{max-width:100%;white-space:normal;overflow-wrap:anywhere} #fy1-kursstart-jafla input,#fy1-kursstart-jafla select{max-width:100%} #fy1-kursstart-jafla .jafla-query-controls{flex-wrap:wrap;max-width:100%} #fy1-kursstart-jafla .jafla-query-controls input{width:min(100%,20rem)}';host.append(responsive);
function disambiguate(e){if(!si||!['m','M','ms','m/s','Mm/s'].includes(input.value.trim()))return;
 e.preventDefault();e.stopImmediatePropagation();const value=input.value.trim();
 clear();face(4);output.textContent=value==='m'?'m kan vara meter eller prefixet milli. Se vilken enhet det står intill.':value==='M'?'Stora M är mega, faktorn 10⁶.':value==='ms'?'ms är millisekund, 10⁻³ s.':value==='m/s'?'m/s är meter per sekund.':'Mm/s betyder megameter per sekund, 10⁶ m/s.';
}
// Vanliga hela frågor får en uttrycklig begreppskoppling.

function routeQuestion(e){

 const q=input.value.trim().toLocaleLowerCase('sv-SE');
 let term;
 if(si&&/ms.*m\/s|m\/s.*ms/.test(q))term='Millisekund';
 else if(si&&/mellanliggande nolla/.test(q))term='Mellanliggande nolla';else if(si&&/sista nollan/.test(q))term='Avslutande nolla';
 else if(!si&&/betyder (rå|rho|ρ)/.test(q))term='Densitet';
 else if(!si&&/tyngst.*densitet|densitet.*tyngst/.test(q))term='Densitet';
 else if(!si&&/delar.*27.*10|27.*delat.*10/.test(q))term='Lutning';
 else if(/varför blir.*tusen/.test(q)){
  if(si&&getIndex()===7)term='Kubikenhet';
  else if(!si&&getIndex()===4)term='Densitetens enheter';
  else {e.preventDefault();e.stopImmediatePropagation();clear();face(4);output.textContent='Menar du prefixet kilo, kubens lager eller ett byte av densitetsenhet? Välj ett begrepp i listan.';return}
 }
 if(!term)return;
 e.preventDefault();e.stopImmediatePropagation();
 const c=concepts.find(x=>x.term===term);if(!c)return;
 if(!si&&term==='Lutning'&&getIndex()===7){lessonHelp(7,'why',1);return}
 clear();face(4);results.replaceChildren();
 const title=document.createElement('strong');title.textContent=c.term;results.append(title);
 const definition=document.createElement('p');definition.textContent=c.definition;results.append(definition);
 const figure=figureFor(c);if(figure)results.append(figure);
 const question=document.createElement('p');question.textContent=c.question;results.append(question);
 const link=document.createElement('button');link.type='button';link.textContent='Visa i lektionen';link.onclick=()=>{Fy1Lesson.show(c.slide-1);active()?.scrollIntoView()};results.append(link);

}
ask.addEventListener('click',routeQuestion,true);
input.addEventListener('keydown',e=>{if(e.key==='Enter')routeQuestion(e)},true);
input.addEventListener('input',()=>{clear();face(1)});ask.addEventListener('click',disambiguate,true);input.addEventListener('keydown',e=>{if(e.key==='Enter')disambiguate(e)},true);
function sync(){let i=getIndex();if(i===last)return;last=i;
 dock();origin=null;tidy();document.querySelectorAll('.jf-link').forEach(x=>x.hidden=true);const protectedSlide=!guides[i];
 if(protectedSlide){
  document.querySelectorAll('[data-jafla-source-dialog]:not([hidden])').forEach(()=>document.querySelector('[data-jafla-source-help]')?.click());
  document.documentElement.dataset.fy1Protected='';
 }else delete document.documentElement.dataset.fy1Protected;
 clear();guide.context(i);host.hidden=protectedSlide;startGuide.hidden=protectedSlide;panel.hidden=true;startGuide.setAttribute('aria-expanded','false');launch.textContent='Öppna Jafla – visuell handledning';launch.setAttribute('aria-expanded','false');
}
new MutationObserver(sync).observe($('#stage'),{subtree:true,attributes:true,attributeFilter:['aria-hidden']});
document.querySelectorAll('.slide').forEach(el=>el.addEventListener('lesson:reset',()=>{dock();origin=null;tidy();document.querySelectorAll('.jf-link').forEach(x=>x.hidden=true);panel.hidden=true;startGuide.setAttribute('aria-expanded','false');launch.textContent='Öppna Jafla – visuell handledning';launch.setAttribute('aria-expanded','false');input.value='';input.dispatchEvent(new Event('input'))}));sync();
})();
