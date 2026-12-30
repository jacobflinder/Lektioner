/* Local, optional guidance for the two introductory Fy1 lessons. No network or storage. */
(() => {
'use strict';
const data=Fy1Lesson.data, si=data.title==='SI-systemet';
const C=(slide,term,symbol,definition,question,aliases=[])=>({slide,term,symbol,definition,question,aliases});
const common=[
C(2,'Hastighet','v','Vid konstant fart gäller v = s/t: sträckan längs rörelsen delad med tiden.','Vilken enhet bildas av meter och sekund?',['fart','m/s']),
C(si?3:3,'Prefix','','En faktor som skrivs före en enhet.','Vad betyder ett prefix före sekund?'),
C(si?7:3,'Grundpotensform','','Ett tal skrivs som en faktor från 1 till mindre än 10 multiplicerad med en tiopotens (för positiva tal).','Hur kompenserar exponenten om faktorn blir tio gånger större?'),
C(si?6:3,'Värdesiffra','','En siffra som bidrar till hur noggrant ett mätvärde anges. Ledande nollor räknas inte; antal värdesiffror är inte i sig ett mått på mätosäkerheten.','Hur många värdesiffror har 0,00502?',['värdesiffror','nolla','avrundning']),
C(si?8:4,'Volym','V','Hur mycket utrymme föremålet upptar.','Hur många cm³ går det på en dm³?',['cm3','dm3','kubikcentimeter','liter'])
];
const prefixes=[['peta','P',15],['tera','T',12],['giga','G',9],['mega','M',6],['kilo','k',3],['hekto','h',2],['deka','da',1],['utan prefix','',0],['deci','d',-1],['centi','c',-2],['milli','m',-3],['mikro','µ',-6],['nano','n',-9],['piko','p',-12],['femto','f',-15],['atto','a',-18]];
const concepts=common.concat(si?[
C(1,'Tiopotens','','10 upphöjt till en exponent. En negativ exponent betyder att vi tar inversen av motsvarande positiva tiopotens.','Vad är 10⁻³?',['exponent','negativ exponent']),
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
C(8,'Kubikenhet','','En volymenhet: en kub med sidan en längdenhet.','Varför blir det tre faktorer tio?',['omvandlingsfaktor','kubikenhet'])
]:[
C(1,'Massa','m','Massa beskriver bland annat ett föremåls tröghet. Den mäts i kilogram eller gram. Volym beskriver i stället hur stor plats föremålet tar.','Vad säger massan om densiteten om volymen är lika?',['vikt']),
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
['Jämför lika stora kuber.','Densitet är massa per volymenhet (ρ = m/V), inte massa. Massan ges av m = ρV.','Vad betyder 2,7 gram per kubikcentimeter?'],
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
['Densitet är massan delad med volymen.','6 g för 2 cm³ ger 3 g/cm³.','En kub med volymen 1 cm³ och massan 2 g har densiteten 2 g/cm³. Samma material i 2 cm³ har massan 4 g.','Massa, volym och division.','Beräkna densiteten för 12 g och 4 cm³.','ρ = m/V = 12 g / 4 cm³ = 3 g/cm³. Kvoten anger massan per kubikcentimeter, inte hela massan.','Hur påverkas densiteten om massa och volym båda tredubblas?','Den är oförändrad eftersom kvoten är densamma.'],
['Byt både täljare och nämnare när densiteten byter enhet.','3 g/cm³ = 3 kg/dm³ = 3 000 kg/m³.','1 g/cm³ = 1 kg/dm³.','1 dm³ = 1 000 cm³ och 1 kg = 1 000 g.','Skriv 0,8 g/cm³ i kg/m³.','800 kg/m³','Förklara varför faktorn mellan g/cm³ och kg/dm³ är ett.','Både massa och volym skalas med samma faktor 1 000.'],
['Börja i definitionen ρ = m/V. Avgör vilken storhet som söks. Gör samma operation på båda leden så att den står ensam.','ρ = m/V ger m = ρV. Om ρ = 2 g/cm³ och V = 3 cm³ blir m = 6 g.','Om ρ = 1 g/cm³ och V = 2 cm³ blir m = 2 g.','Multiplikation och division av båda leden.','En metallbit har massan 20 g och densiteten 4 g/cm³. Beräkna volymen.','V = m/ρ = 20 g / (4 g/cm³) = 5 cm³. Gram förkortas bort.','Motivera varför m/ρ har enheten cm³.','g dividerat med g/cm³ ger cm³.'],
['En proportionell graf är en rät linje genom origo och har konstant lutning.','2 g/cm³ ger 2 g vid 1 cm³ och 4 g vid 2 cm³.','Vid volym noll är massan noll i modellen.','Axlar, koordinater och räta linjer.','Ett homogent material har densiteten 3 g/cm³. Vad är massan vid volymen 4 cm³?','m = ρV = 3 g/cm³ · 4 cm³ = 12 g. Kubikcentimeter förkortas bort.','Förklara varför en taxi med startavgift inte är proportionell.','Kostnaden är större än noll vid noll sträcka.'],
['I en massa–volymgraf är lutningens enhet massa per volym.','Från 2 cm³ och 4 g till 4 cm³ och 8 g: Δm/ΔV = 4/2 = 2 g/cm³.','10 g per 5 cm³ ger 2 g/cm³.','Läs av båda axlarna och dividera ändringar.','Massan ökar 15 g för en volymökning på 5 cm³. Vad är densiteten?','ρ = Δm/ΔV = 15 g / 5 cm³ = 3 g/cm³.','Varför är kvoten Δm/ΔV densamma för två valfria olika punkter på samma ideala linje?','Sambandet är linjärt med konstant lutning.'],
['Mät först massa och mått, beräkna volym, jämför först därefter kvoterna.','Två idealiska vikter av samma material kan ge 10 g/5 cm³ och 20 g/10 cm³.','En vikt vägs och mäts med passande enheter.','Använd våg och linjal samt skriv enheter.','En uppmätt massa är 24 g och volymen 8 cm³. Vad blir densiteten?','ρ = m/V = 24 g / 8 cm³ = 3 g/cm³.','Varför hamnar verkliga mätpunkter ibland utanför en anpassad linje?','Mätosäkerhet påverkar massa och volym; materialskillnad kan också påverka.']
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
// A single six-frame pointing gesture, rendered locally as a one-shot sprite.
// It is the same avatar, moving its arm toward the selected detail.
const gesture=document.createElement('span');gesture.className='jf-gesture';gesture.hidden=true;gesture.setAttribute('role','img');gesture.setAttribute('aria-label','Jafla pekar mot den markerade detaljen');panel.insertBefore(gesture,nav);
let gestureActive=false,gestureTarget=null,gestureFallback=null;
const pointer=document.createElement('span');pointer.innerHTML='<svg width="20" height="22" viewBox="0 0 20 22" style="vertical-align:middle"><path d="M0 11H17M10 4L17 11L10 18" stroke="#006758" stroke-width="3" fill="none"/></svg>';pointer.className='jf-gesture-pointer';pointer.setAttribute('aria-hidden','true');pointer.style.cssText='position:fixed;pointer-events:none;z-index:20;color:#086c7b;font-size:30px;line-height:1;display:none';document.body.append(pointer);
function positionPointer(){
 let room=false,x=0,y=0;
 if(gestureActive&&gestureTarget?.isConnected&&!panel.hidden&&!host.hidden){
  pointer.style.display='none';avatar.hidden=true;gesture.hidden=false;
  if(gesture.parentNode!==gestureTarget)gestureTarget.prepend(gesture);
  return
 }
 if(gestureActive&&mark?.isConnected&&!panel.hidden&&!host.hidden&&innerWidth>=850){
  const r=mark.getBoundingClientRect(),box=mark.hasAttribute('data-jf-point')?mark.ownerSVGElement.getBoundingClientRect():r;
  const mid=r.top+r.height/2;
  room=box.left>=110&&mid>=44&&mid<=innerHeight-44;
  x=box.left-108;y=mid-44;
  if(!mark.hasAttribute('data-jf-point')&&room)room=![...document.elementsFromPoint(x+40,mid)].some(e=>e.closest('math,button,td,p,text'));
 }
 pointer.style.display=room?'flex':'none';
 if(!gestureActive){gesture.hidden=true;avatar.hidden=false;return}
 avatar.hidden=true;gesture.hidden=false;
 if(room){if(gesture.parentNode!==pointer)pointer.prepend(gesture);pointer.style.left=x+'px';pointer.style.top=y+'px'}
 else if(gestureFallback?.isConnected){if(gesture.parentNode!==gestureFallback)gestureFallback.prepend(gesture)}else if(gesture.parentNode!==panel)panel.insertBefore(gesture,nav);
}
function newExplanation(node,kind='text'){
 const row=document.createElement('div');row.className='jf-new-explanation';row.dataset.jfNew=kind;node.before(row);
 const content=document.createElement('div');content.className='jf-new-content';row.append(content);content.append(node);
 return row
}
function beginGesture(target=null,fallback=null){
 gestureTarget=target;gestureFallback=fallback;gestureActive=true;gesture.classList.remove('jf-motion');positionPointer();
 // Force only one intentional motion for each new teaching step; no loop.
 void gesture.offsetWidth;gesture.classList.add('jf-motion');if(target?.isConnected)target.scrollIntoView({block:'nearest',behavior:'instant'})
}
addEventListener('resize',positionPointer);addEventListener('scroll',positionPointer,true);
const clear=()=>{gestureActive=false;gestureTarget=null;gestureFallback=null;gesture.hidden=true;gesture.classList.remove('jf-motion');if(gesture.parentNode!==panel)panel.insertBefore(gesture,nav);avatar.hidden=false;avatar.style.removeProperty('display');output.classList.remove('jf-story');if(mark){mark.style.outline=mark.dataset.jaflaOutline||'';mark.style.stroke=mark.dataset.jaflaStroke||'';delete mark.dataset.jaflaOutline;delete mark.dataset.jaflaStroke;mark=null}output.replaceChildren();pointer.style.display='none'};
const active=()=>document.querySelector('.slide.active');
const target=()=>{const i=getIndex();const sel=si?(i===3?'.light-route':i===7?'#dimension-model':i===1||i===2?'.side':'.body-copy'):(i===7?'#density-model':i===0||i===3||i===8?'.side':'.body-copy');return active()?.querySelector(sel)};
function point(selector){if(!guides[getIndex()])return;const t=selector?active()?.querySelector(selector):target();if(!t||!t.getClientRects().length)return;if(mark!==t){clear();mark=t;t.dataset.jaflaOutline=t.style.outline;t.style.outline='3px solid #08788b';if(t.hasAttribute('data-delta-v')||t.hasAttribute('data-delta-m')){t.dataset.jaflaStroke=t.style.stroke;t.style.stroke='#08788b';}}face(2);output.replaceChildren();const cue=document.createElement('p');cue.textContent='Titta här: '+guides[getIndex()][0];output.append(cue);const fallback=newExplanation(cue);beginGesture(null,fallback);const view=document.createElement('button');view.type='button';view.textContent='Till markerad detalj';view.onclick=()=>{t.scrollIntoView({block:'center',behavior:'instant'});positionPointer()};output.append(view);}
// Lokala räkneuppgifter med återkoppling på tal, enhet och vanliga fel.
let currentFigureBlock=null;
let practiceRound=0;
function readCalculation(text){
 const raw=text.trim().replace(/,/g,'.').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/²/g,'^2').replace(/³/g,'^3');
 if(!raw||raw.length>80||/[^0-9eE+*/^().\-\s]/.test(raw))return NaN;
 const tokens=raw.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|[()+*/^\-]/g)||[];
 if(tokens.join('')!==raw.replace(/\s/g,''))return NaN;
 let pos=0;
 function atom(){const t=tokens[pos++];if(t==='('){const v=sum();if(tokens[pos++]!==')')throw Error();return v}if(t===undefined||!/^\d|^\./.test(t))throw Error();return Number(t)}
 function power(){let v=atom();if(tokens[pos]==='^'){pos++;const e=unary();if(Math.abs(e)>20)throw Error();v=v**e}return v}
 function unary(){if(tokens[pos]==='-'){pos++;return -unary()}if(tokens[pos]==='+'){pos++;return unary()}return power()}
 function product(){let v=unary();while(tokens[pos]==='*'||tokens[pos]==='/'){const op=tokens[pos++],r=unary();v=op==='*'?v*r:v/r}return v}
 function sum(){let v=product();while(tokens[pos]==='+'||tokens[pos]==='-'){const op=tokens[pos++],r=product();v=op==='+'?v+r:v-r}return v}
 try{const v=sum();return pos===tokens.length&&Number.isFinite(v)?v:NaN}catch{return NaN}
}
// Show the student's typed calculation in MathML without evaluating code.
function calculationPreview(value){
 const raw=value.trim().replace(/,/g,'.').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/²/g,'^2').replace(/³/g,'^3');
 if(!raw||raw.length>80||/[^0-9eE+*/^().\-\s]/.test(raw))return null;
 const tokens=raw.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|[()+*/^\-]/g)||[];
 if(tokens.join('')!==raw.replace(/\s/g,''))return null;
 let pos=0;
 const row=(...items)=>{const n=mnode('mrow');n.append(...items);return n};
 const op=t=>mnode('mo',t);
 function atom(){
  const t=tokens[pos++];
  if(t==='('){const v=sum();if(tokens[pos++]!==')')throw Error();return row(op('('),v,op(')'))}

  if(!t||!/^\d|^\./.test(t))throw Error();
  const [base,exp]=t.split(/[eE]/);
  if(exp!==undefined){const power=mnode('msup');power.append(mnode('mn','10'),mnode('mn',exp));return row(mnode('mn',base.replace('.',',')),op('·'),power)}
  return mnode('mn',t.replace('.',','))
 }
 function power(){let v=atom();if(tokens[pos]==='^'){pos++;const p=mnode('msup');p.append(v,unary());v=p}return v}
 function unary(){if(tokens[pos]==='-'||tokens[pos]==='+'){const t=tokens[pos++];return row(op(t==='-'?'−':'+'),unary())}return power()}
 function product(){let v=unary();while(tokens[pos]==='*'||tokens[pos]==='/'){const t=tokens[pos++],r=unary();if(t==='/'){const f=mnode('mfrac');f.append(v,r);v=f}else v=row(v,op('·'),r)}return v}
 function sum(){let v=product();while(tokens[pos]==='+'||tokens[pos]==='-'){const t=tokens[pos++];v=row(v,op(t==='-'?'−':'+'),product())}return v}
 try{const content=sum();if(pos!==tokens.length)return null;const math=mnode('math');math.setAttribute('aria-label',value);math.append(content);return math}catch{return null}
}
function practiceSpec(i,round){
 const n=round%3, pick=a=>a[n];
 if(!si){
  const rho=pick([2,2.7,4]),V=pick([3,5,2]),m=rho*V;
  if(i===3)return {q:'Ett homogent material har densiteten '+rho.toLocaleString('sv-SE')+' g/cm³. Vad är massan vid '+V+' cm³?',v:m,u:'g',wrong:[[rho/V,'Det talet tyder på att du kan ha delat densiteten med volymen. Varje cm³ bidrar med '+rho+' g. Multiplicera med antalet cm³.'],[V/rho,'När massan söks multiplicerar du densitet och volym.']],why:'m = ρ · V = '+rho+' g/cm³ · '+V+' cm³ = '+Number(m.toFixed(5))+' g. cm³ förkortas bort.'};
  if(i===4)return {q:'Aluminium har densiteten 2,7 g/cm³. Vad är densiteten uttryckt i kg/dm³?',v:2.7,u:'kg/dm³',wrong:[[2700,'En dm³ innehåller 1 000 cm³, men 1 000 g är också 1 kg. Faktorerna tar ut varandra.']],why:'2,7 g/cm³ = 2 700 g/dm³ = 2,7 kg/dm³.'};
  if(i===5)return {q:'En bit har massan '+Number(m.toFixed(5)).toLocaleString('sv-SE')+' g och densiteten '+rho.toLocaleString('sv-SE')+' g/cm³. Hur stor är volymen?',v:V,u:'cm³',wrong:[[m*rho,'Det talet kan komma av att multiplicera. För att få volymen delar du massan med densiteten.']],why:'V = m/ρ = '+Number(m.toFixed(5))+' g / ('+rho+' g/cm³) = '+V+' cm³.'};
  if(i===7)return {q:'För samma material ökar volymen med '+V+' cm³ och massan med '+Number(m.toFixed(5)).toLocaleString('sv-SE')+' g. Vad är densiteten?',v:rho,u:'g/cm³',wrong:[[m*V,'Lutningen är massaändring delad med volymändring.']],why:'ρ = Δm/ΔV = '+Number(m.toFixed(5))+' g / '+V+' cm³ = '+rho+' g/cm³.'};
 }else{
  if(i===0){const e=pick([3,-3,-2]),v=10**e;return {q:'Vad är 10^'+e+' som decimaltal?',v,u:'utan enhet',wrong:e>0?[[e,'Exponentens värde anger antalet faktorer tio. Multiplicera 10 · 10 · 10.']]:[[e,'Exponentens värde anger hur många gånger du delar 1 med tio.'],[-v,'En negativ exponent ger en invers. Talet är positivt.'],[-(10**(-e)),'En negativ exponent ger en invers. Börja med 1 och dela med tio.']],why:'10^'+e+' = '+(e<0?'1 / 10^'+(-e)+' = ':'')+v.toLocaleString('sv-SE')+'.'}}
  if(i===1){const x=pick([3,5,8]);return {q:'En sträcka är '+x*2+' m och tiden är 2 s. Vad är medelfarten i m/s?',v:x,u:'m/s',wrong:[[x*4,'Dela sträckan med tiden för att få meter per sekund.']],why:'v = s/t = '+x*2+' m / 2 s = '+x+' m/s.'}}
  if(i===2){const x=pick([2,4,7]);return {q:'Skriv '+x+' km i meter.',v:x*1000,u:'m',wrong:[[x*10,'Kilo betyder 10³, alltså 1 000. Multiplicera med 1 000.']],why:x+' km = '+x+' · 10³ m = '+x*1000+' m.'}}
  if(i===6){const x=pick([0.0052,0.0034,0.0071]);return {q:'Hur många milligram är '+x.toLocaleString('sv-SE',{minimumFractionDigits:4,maximumFractionDigits:4})+' g?',v:x*1000,u:'mg',wrong:[[x/1000,'Ett milligram är en tusendel av ett gram. Antalet milligram blir större.']],why:x.toLocaleString('sv-SE',{minimumFractionDigits:4,maximumFractionDigits:4})+' g = '+(x*1000).toLocaleString('sv-SE')+' mg eftersom 1 g = 1 000 mg.'}}
  if(i===7){const x=pick([1,2,3]);return {q:'Hur många cm³ är '+x+' dm³?',v:1000*x,u:'cm³',wrong:[[10*x,'Faktorn 10 gäller en kant. Volymen har tre riktningar.'],[100*x,'100 gäller en area. För volym behövs tre faktorer 10.']],why:x+' · (10 cm)³ = '+(1000*x)+' cm³.'}}
  if(i===3){const t=pick([2,3,4]);return {q:'En kropp rör sig med 4 m/s i '+t+' s. Hur lång är sträckan i meter?',v:4*t,u:'m',wrong:[[4/t,'Sträckan är hastigheten multiplicerad med tiden.']],why:'s = v · t = 4 m/s · '+t+' s = '+4*t+' m.'}}
 }
 return null
}
function numericPractice(i,challenge=false){
 const spec=practiceSpec(i,practiceRound);if(!spec)return false;
 clear();face(6);
 const title=document.createElement('p');title.append(siMathText(spec.q));output.append(title);
 const label=document.createElement('label');label.textContent='Skriv ditt värde eller din beräkning';const input=document.createElement('input');input.type='text';input.setAttribute('aria-label','Beräkning');input.placeholder='Till exempel 2,7 × 3';input.autocomplete='off';label.append(input);output.append(label);
 const preview=document.createElement('div');preview.className='jf-math-preview';preview.setAttribute('aria-label','Förhandsvisning av beräkningen');output.append(preview);
 function updatePreview(){const math=calculationPreview(input.value);preview.replaceChildren(...(math?[math]:[]));if(math&&unit.value!=='Välj enhet'&&unit.value!=='utan enhet'){const space=document.createElement('span');space.textContent=' ';preview.append(space,siEquation(unit.value))}}
 input.addEventListener('input',updatePreview);
 const pad=document.createElement('div');pad.className='jf-math-pad';pad.setAttribute('aria-label','Matematikknappar');
 for(const [key,value] of [['×',' × '],['÷',' / '],['10ˣ','10^'],['x²','^2'],['x³','^3'],['(', '('],[')',')']]){
  control(pad,key,()=>{input.setRangeText(value,input.selectionStart,input.selectionEnd,'end');updatePreview();input.focus()})
 }
 output.append(pad);
 const unitLabel=document.createElement('label');unitLabel.textContent='Enhet ';const unit=document.createElement('select');unit.setAttribute('aria-label','Svarets enhet');
 for(const u of ['Välj enhet','g','kg','cm³','dm³','m³','g/cm³','kg/dm³','kg/m³','m','s','m/s','km/h','mg','utan enhet']){const o=document.createElement('option');o.value=u;o.textContent=u;unit.append(o)}unitLabel.append(unit);output.append(unitLabel);unit.addEventListener('change',updatePreview);
 const feedback=document.createElement('div');feedback.className='jf-math-feedback';feedback.setAttribute('role','status');output.append(feedback);let attempts=0;
 function check(){
  const v=readCalculation(input.value);feedback.replaceChildren();
  const msg=t=>{const p=document.createElement('p');p.append(siMathText(t));feedback.append(p)};
  if(!Number.isFinite(v)){msg('Skriv ett tal eller en beräkning, till exempel 2,7 × 3. Kontrollera parenteserna.');return}
  if(unit.value==='Välj enhet'){msg('Välj också enhet för den storhet du söker.');return}
  const close=(a,b)=>Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b));
  if(close(v,spec.v)&&unit.value===spec.u){face(4);msg('Ditt värde och din enhet stämmer. '+spec.why);control(feedback,'Ny uppgift',()=>{practiceRound++;numericPractice(i,challenge)});return}
  attempts++;face(3);
  if(close(v,spec.v))msg('Talet stämmer. Den sökta storheten ska anges i '+spec.u+'. Se hur enheterna förkortas i lösningen.');
  else {const wrong=spec.wrong.find(([w])=>close(v,w));msg(wrong?wrong[1]:'Skriv gärna ett mellanled så att du kan kontrollera vilken operation du valde. Börja med vad som är givet och vad du söker. '+(attempts>1?spec.why:'Försök igen med rätt räknesätt.'))}
  if(attempts===1)control(feedback,'Visa ett förklarande steg',()=>{msg(spec.why)});
 }
 control(output,'Kontrollera mitt svar',check).className='jf-primary';
 input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();check()}});
 control(output,'Jämför med förklaringen',()=>{
  feedback.replaceChildren();const solution=document.createElement('p');solution.append(siMathText(spec.why));feedback.append(solution);face(5);
  control(feedback,'Jag kunde förklara',()=>{face(4);feedback.textContent='Gå vidare till en ny uppgift när du är redo.'});
  control(feedback,'Jag vill försöka igen',()=>numericPractice(i,challenge));
 });
 control(output,'Ny uppgift',()=>{practiceRound++;numericPractice(i,challenge)});
 return true
}

function exercise(i,challenge=false){
 if(!challenge&&numericPractice(i,challenge))return;
 clear();face(6);
 const a=activities[i];if(!a)return;
 const prompt=document.createElement('p');prompt.append(siMathText(a[challenge?6:4]));output.append(prompt);
 const label=document.createElement('label');label.textContent='Skriv eller tänk ut ditt svar först.';const entry=document.createElement('textarea');entry.rows=2;entry.setAttribute('aria-label','Ditt övningssvar (sparas inte)');entry.style.cssText='width:100%;box-sizing:border-box';label.append(entry);output.append(label);
 const reveal=document.createElement('button');reveal.type='button';reveal.textContent='Jämför med förklaringen';reveal.onclick=()=>{face(5);const answer=document.createElement('p');answer.append(siMathText(a[challenge?7:5]||'Gå tillbaka till bilden för att jämföra din lösning.'));output.append(answer);reveal.remove();
 const yes=document.createElement('button');yes.textContent='Jag kunde förklara';yes.onclick=()=>{face(4);output.replaceChildren(document.createTextNode('Bra att du kunde motivera. Pröva nästa uppgift själv.'))};
 const retry=document.createElement('button');retry.textContent='Jag vill försöka igen';retry.onclick=()=>{face(3);exercise(i,challenge)};output.append(yes,retry)};output.append(reveal)
}
function display(i,mode){if(!guides[i]||i!==getIndex())return;clear();face(mode==='practice'?6:4);const g=guides[i];if(mode==='practice'){exercise(i);return}lessonHelp(i,mode,1);}
const rows=data.pages.map((p,i)=>({title:p.title,body:(p.body||'').replace(/<[^>]*>/g,' '),protected:!guides[i]}));
const stories=si?[
 ['Vad händer när vi delar med tio?','Från 100 till 10 delar vi med tio. Samma regel gäller när vi passerar 1.','Tre steg från 1 ger en tiondel, en hundradel och en tusendel. En negativ exponent betyder att vi tar inversen av en positiv tiopotens: 10⁻³ = 1/10³ = 0,001. Alla dessa tal är positiva.','1000|100|10|1|0,1|0,01|0,001'],
 ['Vad betyder ”per sekund”?','Tänk dig att du går 6 meter på 2 sekunder med konstant fart. Dela tiden i två intervall på en sekund. Du hinner lika långt i båda intervallen.','På varje sekund hinner du 3 meter. Kvoten 6 m / 2 s = 3 m/s anger sträckan per tidsenhet. I formeln står s för sträckan, i enheten står s för sekund.','0 m|3 m|6 m'],
 ['Var finns snedstrecket?','I ms sitter m direkt framför s. Milli gör sekunden tusen gånger mindre. I m/s delar vi en sträcka med en tid.','I Mm/s hör M till meter. Varje megameter är en miljon meter. Läs därför tecknen från vänster innan du räknar.','ms|m/s|Mm/s'],
 ['Vad söker vi mellan sändaren och mottagaren?','Vi söker sträckan. På en sekund går ljuset 300 miljoner meter i modellen. Hur stor del av en sekund har vi här?','Milli betyder en tusendel. Tiden är en tiotusendels sekund. Ljuset hinner därför en tiotusendel av sträckan på en sekund.','Sändare|s = ?|Mottagare'],
 ['Hur hittar vi bollens ruta?','Följ kolumnen för större föremål. En boll är stor jämfört med en atom. Välj nu rad genom att jämföra farten med ljusets.','Bollen är långsam i den jämförelsen. Där raden och kolumnen möts hittar vi klassisk fysik. Om farten närmade sig ljusets skulle raden ändras.','Storlek|Fart|Modell'],
 ['Var börjar precisionen synas?','Täck över nollorna framför femman. De anger hur litet talet är. Börja räkna värdesiffror vid femman.','I 0,00520 g anger sista nollan en ytterligare värdesiffra jämfört med 0,0052 g. Mätetalen har samma numeriska värde. I 0,00502 g ligger nollan mellan 5 och 2. Tar vi bort den ändras själva värdet.','0,0052|0,00520|0,00502'],
 ['Hur kan 5,2 och 0,0052 beskriva samma massa?','Vi skriver om mätetalet 0,0052 till 5,2 · 10⁻³. Faktorn 5,2 är tusen gånger större och 10⁻³ kompenserar precis. Enheten är fortfarande gram.','En tusendels gram är ett milligram. Därför är 5,2 mg precis samma massa som 0,0052 g.','0,0052 g|5,2 · 10⁻³ g|5,2 mg'],
 ['Varifrån kommer den tredje faktorn tio?','Lägg tio småkuber i en rad. Tio sådana rader täcker botten. Du har nu 100 småkuber i ett lager.','Varje småkub är 1 cm hög. Kuben är 10 cm hög, så vi behöver tio lager. Vi får 10 · 100 småkuber, var och en med volymen 1 cm³.','Kant|Lager|Kub'],
 null,['Vad behöver du för att börja?','Skriv vad du vet och stryk under den enhet som efterfrågas. Jämför först hur stora enheterna är.','Byter du från meter till centimeter behövs fler centimeter för samma längd. Använd det som kontroll av ditt svar.','1 m|10 dm|100 cm']
]:[
 ['Vad kan vågen säga om klossarna?','Båda tar lika stor plats. Tänk dig att vi delar vardera klossen i lika många lika stora småkuber.','Den tyngre klossen har då mer massa i varje liten kub om materialet är jämnt fördelat. Vid olika volym behöver vi först jämföra lika stora delar.','Trä|Metall'],
 ['Varför just 3,6?','Vid 1 m/s går du 60 m på en minut. En timme består av 60 sådana minuter. Då blir sträckan 60 · 60 m.','3 600 m är 3,6 km. Samma rörelse kan alltså beskrivas med 1 m/s eller 3,6 km/h. På vägen tillbaka delar vi med 3,6.','1 s|1 min|1 h'],
 ['Varför ändras exponenten?','Nano står för en miljarddel. Skriv 48 som 4,8 gånger 10. Den extra tian hör ihop med tiopotensen.','Tio miljarddelar är en hundramiljondel. Därför blir exponenten −8 när 48 blir 4,8. Vid avrundning av 2,3456 är det i stället den första borttagna siffran 5 som gör att 4 höjs till 5.','48 ns|48 · 10⁻⁹ s|4,8 · 10⁻⁸ s'],
 ['Vad betyder per kubikcentimeter?','Titta på de lika stora kuberna. Båda har volymen 1 cm³. Vattnets massa är ungefär 1 g, aluminiumets är 2,7 g. Aluminium har alltså mer massa i samma volym. Därför är aluminiumets densitet större.','Densiteten 2,7 g/cm³ betyder att varje kubikcentimeter aluminium har massan 2,7 g. Tre sådana kuber har tillsammans volymen 3 cm³ och massan 8,1 g. Vill vi beräkna massan multiplicerar vi densiteten med volymen. Vill vi i stället beräkna densiteten delar vi massan med volymen. Svaret får då enheten g/cm³, inte g.','Vatten|Aluminium'],
 ['Varför ändras talet när vi byter enhet?','En dm är 10 cm, så 1 dm³ rymmer 10 · 10 · 10 = 1 000 kubikcentimeter. Varje cm³ aluminium har massan 2,7 g. Massan i 1 dm³ blir därför 1 000 · 2,7 g = 2 700 g = 2,7 kg. Densiteten är då 2,7 kg/dm³.','En meter är 10 dm. En m³ rymmer därför 1 000 dm³. Massan blir 1 000 · 2,7 kg = 2 700 kg. Densiteten är 2 700 kg/m³. Den har inte ändrats: vi har bara bytt hur stor volymenhet vi jämför massan med.','1 cm³|1 dm³|1 m³'],
 ['Hur får vi volymen ensam?','V står i nämnaren. Multiplicera båda leden med V. Då tar faktorerna V ut varandra på höger sida och massan återstår där.','Nu är volymen multiplicerad med densiteten. Dela båda leden med densiteten. Tänk på hur många bitar om 2,7 g som ryms i 27 g. Varje bit upptar 1 cm³.','ρ = m/V|ρV = m|V = m/ρ'],
 ['Vad kostar resan innan taxin har rullat?','Läs av priset vid noll körd sträcka. Där finns startavgiften. För potatis betalar du däremot ingenting när du köper noll kilogram.','Vid dubbla sträckan fördubblas körkostnaden men startavgiften tas bara ut en gång. Potatisens hela pris fördubblas. Därför är bara potatispriset proportionellt mot mängden.','Potatis|Taxi'],
 ['Varför delar vi 27 med 10?','Följ aluminiumlinjen från 10 till 20 cm³. Vågrätt tillkommer 10 cm³. Lodrätt ser du att massan ökar från 27 till 54 g.','De 27 extra grammen hör till 10 cm³ av samma material. Varje kubikcentimeter bidrar med lika mycket massa. Därför delar vi massaändringen 27 g med volymändringen 10 cm³. Kvoten 2,7 g/cm³ är densiteten, inte en massa. Om vi i stället söker massan för 10 cm³ multiplicerar vi 2,7 g/cm³ med 10 cm³ och får 27 g.','10 cm³|20 cm³'],
 ['Var ska linjalen börja?','Lägg kanten vid nollstrecket. Om kanten är vid 1 cm och föremålet slutar vid 4 cm är längden skillnaden, alltså 3 cm.','Vågen behöver också en nollpunkt. Ett fel i nollan följer med vid varje vägning. Kontrollera därför nollan innan du jämför vikter av samma material.','0|1|2|3|4'],
 ['Vilken storhet söker du?','Skriv enheten som svaret ska få. Om du söker volym behöver du veta hur mycket massa som ryms i varje kubikcentimeter.','Om volymen söks delar vi massan med densiteten: V = m/ρ. Enheten g/(g/cm³) blir cm³. Söker vi massan multiplicerar vi i stället: m = ρV. Söker vi densiteten delar vi massa med volym: ρ = m/V.','Massa|Densitet|Volym']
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
 }else if(!si&&i===3&&phase===2){
   cube(44,17,34,'#ffdbab');cube(199,17,34,'#b1d9e3');txt(61,67,'Vatten ≈ 1 g',ink,13);txt(216,67,'Aluminium 2,7 g',ink,13);txt(155,86,'Båda: V = 1 cm³',teal,13);
   line(12,98,298,98,'#bdd8d6',1);
   txt(155,117,'Tre lika stora aluminiumkuber',ink,13);
   for(let j=0;j<3;j++){cube(31+j*99,130,44,'#b1d9e3');txt(53+j*99,193,'1 cm³',ink,13);txt(53+j*99,211,'2,7 g',teal,13)}
   line(31,219,283,219,teal);txt(155,237,'Totalt: 3 cm³ och 8,1 g',ink,13);
   caption='Tre gånger volymen ger tre gånger massan. Densiteten är fortfarande 2,7 g/cm³.';
  }else if(!si&&(i===0||i===3)){
  cube(31,28,57,'#ffdbab');cube(186,28,57,'#b1d9e3');labels.forEach((v,j)=>{txt(69+155*j,107,v);if(phase&&i===3)txt(69+155*j,128,j?'2,7 g':'≈ 1 g',teal)});
  caption=i===3?'Varje kub har volymen 1 cm³. '+(phase?'Densitet: vatten ≈ 1 g/cm³, aluminium 2,7 g/cm³.':'Jämför massorna när volymen är lika.'):'Samma volym. Vilken massa visar vågen?';
 }else if(!si&&i===4){
  const cases=[['1 cm³','2,7 g',26],['1 dm³','2,7 kg',43],['1 m³','2 700 kg',62]];
  for(let j=0;j<=phase;j++){const [v,m,size]=cases[j];const x=53+j*102;cube(x-size/2,80-size,size,'#b1d9e3');txt(x,100,v);txt(x,119,m,teal,13);if(j)txt(x-51,38,'× 1 000',orange,10)}
  caption='Schematisk bild, inte skalenlig. Varje större kub har 1 000 gånger föregående kubs volym och massa. Densiteten är densamma.';
 }else if(si&&i===7){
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
 const h=!si&&i===3&&phase===2?246:!si&&i===7?(phase>1?226:158):!si&&i===6?156:art.includes('<rect')||art.includes('scale(')||si&&i===5?142:96;
 f.innerHTML='<svg viewBox="0 0 310 '+h+'" role="img" aria-label="'+stories[i][0]+'" style="width:100%;display:block;font:14px system-ui">'+art+'</svg>';
 if(caption){const cap=document.createElement('figcaption');cap.textContent=caption;f.append(cap)}
 return f;
}
// These cards are explanations of the selected concept, not slide summaries.
// Each row has a visual example, a causal explanation, and a common contrast.
const precise={
 'Hastighet':['6 m på 2 s → 3 m på 1 s','Dela tiden 2 s i två intervall på 1 s. Vid konstant fart hinner man lika långt i båda intervallen. Dela därför 6 m med 2 s och få 3 m/s. Därför betyder 3 m/s tre meter per sekund.','6 m är en sträcka. 6 m/s beskriver fart: för varje sekund tillkommer 6 m vid konstant fart.'],
 'Medelhastighet':['6 m på 2 s → 3 m/s','Dela hela sträckan med hela tiden. Resultatet säger hur långt man i genomsnitt hinner på en sekund i detta exempel.','Medelhastigheten behöver inte vara hastigheten i varje ögonblick.'],
 'Prefix':['1 km = 1 000 m','Prefixet kilo gör enheten tusen gånger större. Ett sådant mått motsvarar därför tusen meter.','Prefixet är en faktor, inte en egen fysikalisk storhet.'],
 'Grundpotensform':['0,0052 → 5,2 · 10⁻³','När 0,0052 blir 5,2 blir faktorn tusen gånger större. För att värdet ska vara oförändrat multiplicerar vi därför med en tusendel.','5,2 · 10³ är ett helt annat värde.'],
 'Värdesiffra':['0,00 | 502 → 3 värdesiffror','Börja på femman. Nollan mellan femman och tvåan behövs för att ange själva talet och räknas också.','De tre nollorna framför femman anger storleksordningen, inte precisionen.'],
 'Volym':['1 dm × 1 dm × 1 dm = 1 dm³','Varje kant är 10 cm. Ett lager innehåller 10 · 10 småkuber och kuben innehåller tio lager.','Area räknar två riktningar, volym tre.'],
 'Tiopotens':['10³ → 10² → 10¹ → 10⁰ → 10⁻¹','Varje steg åt höger betyder division med tio. Efter 1 kommer 0,1. Tre steg från 1 ger 0,001.','Ett negativt exponenttecken gör inte talet negativt.'],
 'SI-systemet':['längd → meter → m','Gemensamma enheter gör att ett mätetal betyder samma sak för olika personer. Exempelvis kan två längder i meter jämföras direkt.','Mätetalet utan enheten räcker inte: 3 m och 3 cm är olika längder.'],
 'Härledd enhet':['meter per sekund → m/s','När sträcka delas med tid måste även enheterna delas. Det ger meter per sekund.','m/s är inte en SI-grundenhet; den är bildad av två.'],
 'Millisekund':['ms = 10⁻³ s | m/s = meter per sekund','I ms sitter m direkt framför s och står för milli. Snedstrecket i m/s visar i stället att en sträcka delas med en tid.','ms och m/s är olika enheter.'],
 'Megameter per sekund':['Mm/s = 10⁶ m/s','Läs först stora M som mega, sedan lilla m som meter. En megameter är en miljon meter.','Stora M är inte samma prefix som lilla m.'],
 'Sträcka':['2 m/s · 3 s = 6 m','Varje sekund tillkommer två meter. Under tre sekunder blir det tre sådana delar.','Tiden multipliceras med hastigheten; sekunderna förkortas bort.'],
 'Klassisk fysik':['fotboll → stor + låg fart','Jämför bollens storlek med en atom och farten med ljusets. Då passar klassisk fysik för den här rörelsen.','Storlek och fart behöver bedömas tillsammans.'],
 'Relativitetsteori':['större föremål → fart nära ljusets','Vid farter nära ljusets räcker inte den klassiska beskrivningen av rörelsen. Då behövs relativitetsteori.','Hög fart betyder nära ljusets fart i denna jämförelse, inte bara snabbt i vardagen.'],
 'Kvantfysik':['atom → mycket liten skala','På atomskala behövs en modell som tar hänsyn till kvanteffekter.','En liten vardagsboll är inte liten på atomskala.'],
 'Relativistisk kvantfysik':['mycket liten skala + relativistiska effekter','När både kvanteffekter och relativistiska effekter är viktiga behövs en modell som tar hänsyn till båda.','Modellvalet avgörs inte av bara en av egenskaperna.'],
 'Storhet':['ℓ = 3 m | ℓ → längd','ℓ står för det vi mäter. Talet 3 anger antalet och m anger måttet.','Storheten är längd, inte talet 3 eller enheten meter.'],
 'Ledande nollor':['0,00 | 52 → 2 värdesiffror','Nollorna före femman visar femmans platsvärde. I 0,0052 står femman på tusendelsplatsen. Starta räkningen vid femman.','Ledande nollor räknas inte som värdesiffror.'],
 'Mellanliggande nolla':['0,00 | 502 → 3 värdesiffror','Nollan mellan 5 och 2 anger en plats i själva mätetalet. Om den tas bort blir talet 0,0052, vilket är ett annat värde.','Nollan mellan värdesiffrorna räknas.'],
 'Avslutande nolla':['0,0052 | 0,00520','Båda mätetalen har samma numeriska värde. Den avslutande nollan efter decimaltecknet visar att mätvärdet angetts med ytterligare en värdesiffra.','Det andra talet har tre värdesiffror, det första två.'],
 'Celsius':['temperatur → °C eller K','Celsius och kelvin är två temperaturskalor. Kelvin är SI-grundenheten för temperatur.','Grundenheten är K, inte °C.'],
 'Mätetal':['ℓ = 3 m | 3 → mätetal','Talet anger hur många av enheten som längden motsvarar. Tre meter är tre längder på en meter.','Samma mätetal med annan enhet kan betyda en annan längd.'],
 'Enhet':['3 m | 3 cm','Enheten anger vilket standardmått vi räknar i. Tre meter och tre centimeter är därför inte lika långa.','Enheten är inte en del av själva mätetalet.'],
 'Area':['10 cm × 10 cm = 100 cm²','Tio rutor i varje rad och tio rader ger hundra kvadrater med arean 1 cm².','En kvadrat har två längdriktningar, inte tre.'],
 'Liter':['1 l = 1 dm³ = 1 000 cm³','En liter fyller en kub med kanten 1 dm. Tio lager med hundra småkuber vardera ger tusen cm³.','1 cm³ motsvarar 1 ml, inte 1 l.'],
 'Kubikenhet':['10 cm × 10 cm × 10 cm = 1 000 cm³','Varje kant bidrar med en faktor tio. Multiplicera längd, bredd och höjd.','Det räcker inte att multiplicera omvandlingsfaktorn med tre.'],
 'Massa':['lika stora klossar | 30 g | 15 g','När volymen hålls lika betyder mer massa också mer massa per volymenhet. Den första klossen har därför högre densitet.','Om volymerna skiljer sig måste man jämföra kvoterna.'],
 'Enhetsomvandling':['1 m/s → 3 600 m/h → 3,6 km/h','På en timme går det 3 600 sekunder. En meter varje sekund ger 3 600 m under timmen. Dela med tusen för kilometer.','Omvandlingen tillbaka görs med division med 3,6.'],
 'Nano':['48 ns = 48 · 10⁻⁹ s = 4,8 · 10⁻⁸ s','Nano betyder en miljarddel. När 48 skrivs som 4,8 gånger tio höjs exponenten med ett.','Nano är inte milli, som betyder en tusendel.'],
 'Densitet':['4 cm³ | 12 g → 3 g/cm³','Fyra lika stora kuber av samma homogena material har tillsammans massan 12 g och volymen 4 cm³. En kub har massan 3 g. Densiteten anger massan per volymenhet: 12 g / 4 cm³ = 3 g/cm³. Det är en densitet, inte massan 3 g. För att få massan av exempelvis 2 cm³ multiplicerar vi 3 g/cm³ med 2 cm³ och får 6 g.','En större bit av samma material kan ha större massa men samma densitet.'],
 'Densitetens enheter':['2,7 g/cm³ → 2,7 kg/dm³ → 2 700 kg/m³','Tusen små cm³ ryms i en dm³. Deras sammanlagda massa är 2 700 g, alltså 2,7 kg. I en m³ ryms i sin tur tusen dm³.','Materialets densitet har inte ändrats, bara enheten och mätetalet.'],
 'Lösa ut':['ρ = m/V → ρV = m → V = m/ρ','Utgå från ρ = m/V. Multiplicera båda led med V: ρV = m. Om massan söks är vi klara. Om volymen söks delar vi därefter båda leden med ρ: V = m/ρ. Exempel: ρ = 2 g/cm³ och V = 3 cm³ ger m = 6 g. Om m = 6 g och ρ = 2 g/cm³ ger V = 3 cm³.','Samma operation måste göras på båda leden för att likheten ska bevaras.'],
 'Proportionalitet':['0 cm³ → 0 g | 10 cm³ → 27 g | 20 cm³ → 54 g','Dubbel volym ger dubbel massa för samma material. Vid noll volym är massan noll i modellen. Därför är kvoten konstant och grafen går genom origo.','En rät linje med startvärde skilt från noll är inte proportionell.'],
 'Lutning':['ΔV = 10 cm³ | Δm = 27 g','Mellan två punkter på aluminiumlinjen ökar volymen med tio cm³ och massan med 27 g. Dela massaändringen 27 g med volymändringen 10 cm³ för att få densiteten 2,7 g/cm³. Det betyder att varje ny cm³ bidrar med 2,7 g massa.','Lutningen är inte själva massan i en punkt.'],
 'Origo':['(0, 0) → V = 0 cm³, m = 0 g','Origo är där axlarna möts, så båda värdena är noll. För samma material har modellen ingen massa vid noll volym.','En startavgift gör att taxigrafen inte börjar i origo.'],
 'Mätpunkt':['(10 cm³, 27 g) → volym på x, massa på y','Gå först vågrätt längs volymaxeln till 10. Gå sedan lodrätt till 27 g. Punkten visar de två värden som hör ihop.','Byt inte plats på axlarnas värden.'],
 'Ändring':['V₁ = 10 cm³ | V₂ = 20 cm³ → ΔV = 10 cm³','Delta betyder skillnaden mellan värden. Ta det andra värdet minus det första: 20 − 10.','ΔV är förändringen, inte hela slutvolymen.'],
 'Idealmodell':['idealt: 10 cm³ → 27 g | mätt: nära 27 g','I modellen har materialet konstant densitet. En verklig mätning kan avvika något när mått eller massa är osäkra.','En avvikelse betyder inte automatiskt att sambandet är fel.'],
 'Mätning':['våg → massa | linjal → längd','Vågen ger massan. Linjalen ger de mått som behövs för att beräkna volymen utifrån formen.','Linjalen mäter inte volym direkt i det här försöket.'],
 'Nollställning':['tom våg → 0 g | föremål → avläst massa','Om vågen redan visar 2 g när den är tom läggs ett fel på alla avläsningar. Nollställ därför innan du väger.','Avläs inte föremålets massa förrän tomvågens nollpunkt kontrollerats.'],
 'Regression':['mätpunkter → anpassad linje → lutning','Anpassa en linje till flera uppmätta par av massa och volym från samma material. Linjens lutning uppskattar densiteten.','En felaktig eller osäker mätpunkt behöver inte ligga exakt på linjen.']
};
const baseExamples={'Längd':'3 m','Massa':'2 kg','Tid':'5 s','Elektrisk ström':'2 A','Temperatur':'293 K','Substansmängd':'1 mol','Ljusstyrka':'5 cd'};
const checkAnswers={
 "Hastighet": "Meter per sekund (m/s). Sträckans enhet meter delas med tidens enhet sekund.",
 "Prefix": "Prefixet anger en faktor före enheten. Milli före sekund betyder exempelvis en tusendels sekund.",
 "Grundpotensform": "Exponentens värde minskar med ett om faktorn blir tio gånger större, så produkten är oförändrad.",
 "Värdesiffra": "Tre: 5, 0 och 2. Nollan mellan 5 och 2 räknas, inte nollorna framför 5.",
 "Volym": "1 000 cm³. En kub med kanten 1 dm = 10 cm har volymen 10 · 10 · 10 cm³.",
 "Tiopotens": "10⁻³ = 1/10³ = 1/1 000 = 0,001.",
 "SI-systemet": "För att kunna jämföra och kommunicera mätningar. Mätetalet utan enheten talar inte om hur stor storheten är.",
 "Härledd enhet": "Sträckans enhet meter delas med tidens enhet sekund, vilket ger m/s.",
 "Millisekund": "I ms är m prefixet milli. I m/s är m längdenheten meter.",
 "Megameter per sekund": "Stora M betyder mega, en miljon.",
 "Sträcka": "Meter (m). I (m/s) · s förkortas sekunderna bort.",
 "Klassisk fysik": "Storlek jämförd med atomskalan och fart jämförd med ljusets fart. En stor, relativt långsam boll kan beskrivas klassiskt.",
 "Relativitetsteori": "När farten närmar sig ljusets fart behövs relativistiska effekter. Bedöm även storleken.",
 "Kvantfysik": "Om kvanteffekter är viktiga behövs kvantfysik; bedöm även om relativistiska effekter är viktiga.",
 "Relativistisk kvantfysik": "Både kvanteffekter och relativistiska effekter måste vara viktiga.",
 "Storhet": "ℓ är beteckningen för längd. 3 är mätetalet och m är enheten.",
 "Ledande nollor": "Nollorna före femman räknas inte. Värdesiffrorna är 5 och 2.",
 "Mellanliggande nolla": "Ja. Nollan mellan 5 och 2 behövs för att ange talet.",
 "Avslutande nolla": "Den sista nollan visar en ytterligare angiven värdesiffra: tre i stället för två.",
 "Celsius": "Kelvin (K).",
 "Mätetal": "3.",
 "Enhet": "Meter (m).",
 "Area": "En yta mäts i två oberoende längdriktningar: längd · bredd ger exempelvis cm².",
 "Liter": "1 000 cm³, eftersom 1 liter = 1 dm³ = (10 cm)³.",
 "Kubikenhet": "En faktor tio i varje riktning: längd, bredd och höjd.",
 "Massa": "Vid lika volym innebär större massa större densitet, eftersom ρ = m/V.",
 "Enhetsomvandling": "3 600 m. En timme är 3 600 s; 1 m/s · 3 600 s = 3 600 m.",
 "Medelhastighet": "3 600 m vid 1 m/s under hela timmen, eftersom tiden är 3 600 s.",
 "Nano": "Nanosekund: en miljarddel av en sekund, 10⁻⁹ s.",
 "Densitet": "2,7 g/cm³ betyder att 1 cm³ av materialet har massan 2,7 g. Massan för 3 cm³ är 8,1 g; densiteten är alltjämt 2,7 g/cm³.",
 "Densitetens enheter": "Samma massa och volym uttrycks med andra enheter. I 1 dm³ aluminium finns 1 000 cm³ och massan är 2 700 g = 2,7 kg. Alltså 2,7 g/cm³ = 2,7 kg/dm³.",
 "Lösa ut": "Multiplicera båda leden med V. Då får vi ρV = m. Massan beräknas genom multiplikation; först om vi söker V delar vi båda leden med ρ.",
 "Proportionalitet": "Vid noll körd sträcka finns redan en startavgift. Den blir inte dubbelt så stor när sträckan fördubblas; därför är inte hela kostnaden proportionell.",
 "Lutning": "Densiteten är massaändring per volymändring. Här 27 g / 10 cm³ = 2,7 g/cm³.",
 "Origo": "0 g. Noll volym av materialet motsvarar noll massa i modellen.",
 "Mätpunkt": "Lodräta axeln, y-axeln, märkt m (g).",
 "Ändring": "Ta slutvolym minus startvolym, ΔV = V₂ − V₁. Exempel: 20 cm³ − 10 cm³ = 10 cm³.",
 "Idealmodell": "Mätosäkerhet i massa eller volym kan ge avvikelser. Olika material kan också ha olika densitet.",
 "Mätning": "För att tom våg ska visa 0 g. Annars kan ett nollpunktsfel ingå i varje mätning.",
 "Nollställning": "Om tom våg visar 2 g och felet är konstant, blir varje avläsning 2 g för hög.",
 "Regression": "Punkterna måste beskriva samma samband. Olika material kan ha olika densitet och därmed olika lutning."
};
function answerFor(c){
 const pref=si&&prefixes.find(p=>p[0]===c.term);
 if(pref){const e=pref[2];return 'Faktorn är '+(e>0?'större än ett':e<0?'mindre än ett':'exakt ett')+'. Den är 10 upphöjt till '+e+'.';}
 if(si&&baseExamples[c.term])return 'SI-grundenheten är '+c.aliases[0]+' ('+c.symbol+').';
 if(!checkAnswers[c.term])throw Error('Missing Jafla check answer: '+c.term);
 return checkAnswers[c.term];
}
function conceptDetail(c){
 const pref=si&&prefixes.find(p=>p[0]===c.term);
 if(pref){const [name,symbol,e]=pref;
  const factor=new Intl.NumberFormat('sv-SE',{maximumFractionDigits:20,useGrouping:true}).format(10**e);
  return [name+' → '+(symbol||'inget tecken')+' → '+factor,'Prefixet står precis före enheten och betyder att enheten multipliceras med faktorn '+factor+'. '+(e===0?'Utan prefix är faktorn ett.':e<0?'En sådan enhet är mindre än enheten utan prefix.':'En sådan enhet är större än enheten utan prefix.'),'Läs stora och små bokstäver noggrant. Prefixets symbol är inte en egen enhet.']
 }
 if(si&&baseExamples[c.term])return [c.term+' → '+c.aliases[0]+' → '+baseExamples[c.term],'För '+c.term.toLowerCase()+' har vi en gemensam grundenhet: '+c.aliases[0]+'. Exemplet visar hur enheten skrivs direkt efter mätetalet.','Storheten är det vi mäter; enheten är det mått vi använder.'];
 return precise[c.term];
}
function tiles(labels,kind='cube'){
 const f=document.createElement('div'),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 const w=310/labels.length;
 svg.setAttribute('viewBox','0 0 310 102');svg.setAttribute('role','img');svg.setAttribute('aria-label',labels.join(', '));svg.style.cssText='display:block;width:100%;font:14px system-ui';
 labels.forEach((label,i)=>{
  const x=w*(i+.5),left=x-23;
  const g=document.createElementNS(ns,'g');
  const art=kind==='cube'?'<path d="M'+left+' 28h42v42h-42Z" fill="#caeae4" stroke="#146b65"/><path d="M'+left+' 28l10 -8h42l-10 8Z" fill="#e1f4ef" stroke="#146b65"/><path d="M'+(left+42)+' 28l10 -8v42l-10 8Z" fill="#85c8b9" stroke="#146b65"/>':'<rect x="'+(x-w/2+5)+'" y="24" width="'+(w-10)+'" height="42" rx="4" fill="#cfece6" stroke="#146b65"/>';
  g.innerHTML=art;const t=document.createElementNS(ns,'text');t.setAttribute('x',x);t.setAttribute('y','92');t.setAttribute('text-anchor','middle');t.setAttribute('fill','#153948');t.textContent=label;g.append(t);svg.append(g)
 });f.append(svg);return f;
}
function conceptVisual(c){
 const [example]=conceptDetail(c),f=document.createElement('figure');f.className='jf-art jf-concept-art';
 // The visual is a structured reading path or a physical representation with matching values.
 if(si&&['Volym','Liter','Kubikenhet'].includes(c.term)||!si&&['Densitetens enheter','Lösa ut','Lutning','Mätpunkt','Ändring','Origo','Proportionalitet'].includes(c.term)){
  const index=!si&&['Lutning','Mätpunkt','Ändring','Origo','Proportionalitet'].includes(c.term)?7:c.slide-1;
  const g=diagram(index,c.term==='Mätpunkt'||c.term==='Origo'||c.term==='Proportionalitet'?0:c.term==='Ändring'?1:2,c);f.append(...g.childNodes);
 }else if(c.term==='Densitet')f.append(tiles(['3 g','3 g','3 g','3 g']));
 else if(c.term==='Massa'&&!si)f.append(tiles(['30 g','15 g']));
 else if(c.term==='Hastighet'||c.term==='Medelhastighet')f.append(tiles(['3 m på 1 s','3 m på 1 s'],'strip'));
 else if(c.term==='Area'){
  const grid=document.createElement('div');grid.className='jf-area-grid';grid.setAttribute('role','img');grid.setAttribute('aria-label','10 rader med 10 rutor, varje ruta 1 cm²');for(let i=0;i<100;i++)grid.append(document.createElement('span'));f.append(grid);
 }
 const path=document.createElement('div');path.className='jf-concept-path';path.setAttribute('aria-label','Exempel');
 for(const part of example.split(/ → | \| /)){const span=document.createElement('span');span.textContent=part;path.append(span)}
 f.append(path);return f;
}
function figureFor(c){return conceptVisual(c)}
let last=-1;
const guide=JaflaLocalGuide.mount({host:panel,kind:si?'si':'density',rows,concepts,figureFor,getIndex,request:i=>{Fy1Lesson.show(i);last=i;clear();host.hidden=false;showHelp();const b=active()?.querySelector('.jf-link');if(b){origin=b;dock(b)}guide.context(i)},display,openLesson:()=>active()?.scrollIntoView(),face,ready:()=>!!guides[getIndex()]});
// Komplettera gemensamma begreppssvar med lokalt granskade motiveringssteg.
const results=panel.querySelector('.jafla-query-results');
new MutationObserver(()=>{
 const title=results.querySelector(':scope > strong');
 if(!title||results.querySelector('[data-reasoning]'))return;
 const concept=concepts.find(c=>c.term===title.textContent);
 if(!concept)return;
 const [example,explanation,contrast]=conceptDetail(concept);
 const figure=results.querySelector('.jf-art');
 const why=document.createElement('p');why.className='jf-concept-why';why.append(siMathText(explanation));(figure||title.nextElementSibling).after(why);const focus=newExplanation(why);beginGesture(focus);
 const box=document.createElement('details');box.dataset.reasoning='';
 const summary=document.createElement('summary');summary.textContent='Förklara steg för steg';box.append(summary);
 const list=document.createElement('ol');for(const line of [example,explanation,contrast]){const li=document.createElement('li');li.append(siMathText(line));list.append(li)}box.append(list);
 const check=document.createElement('details'),label=document.createElement('summary');label.textContent='Pröva en vanlig tolkning';check.append(label);
 const prompt=document.createElement('p');prompt.textContent=concept.question+' Tänk själv innan du öppnar nästa del.';check.append(prompt);
 const answer=document.createElement('details'),a=document.createElement('summary');a.textContent='Jämför med förklaringen';answer.append(a);const correction=document.createElement('p');correction.append(siMathText(answerFor(concept)));answer.append(correction);check.append(answer);box.append(check);results.append(box);
}).observe(results,{childList:true});
const query=panel.querySelector('.jafla-query'), actions=document.createElement('div'), more=document.createElement('details');
const summary=document.createElement('summary');summary.textContent='Fler val';more.append(summary,actions);
panel.prepend(avatar);panel.append(more,query);
const css=document.createElement('style');css.textContent=`
#fy1-kursstart-jafla{font:normal 1rem/1.45 system-ui;text-align:left;clear:both}
#fy1-kursstart-jafla [hidden],.jf-link[hidden],#fy1-kursstart-jafla:has(>div[hidden]),html[data-jf-single-entry] button[data-jafla-source-help]{display:none!important}
#jf-start-guide img{width:30px;height:30px;object-fit:cover;border-radius:50%;vertical-align:middle;margin-right:7px}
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
.jf-gesture{display:inline-block;width:84px;height:84px;flex:none;border-radius:12px;background-image:url(data:image/webp;base64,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);background-repeat:no-repeat;background-size:600% 100%;background-position:100% center;vertical-align:middle}
.jf-gesture[hidden]{display:none!important}
.jf-gesture.jf-motion{animation:jf-point-once 900ms steps(5,end) 1 forwards}
@keyframes jf-point-once{from{background-position:0% center}to{background-position:100% center}}
@media(prefers-reduced-motion:reduce){.jf-gesture.jf-motion{animation:none;background-position:100% center}}
.jf-gesture-pointer{align-items:center;gap:3px}
#fy1-kursstart-jafla .jf-gesture{float:right;margin:0 6px 6px 8px}
#fy1-kursstart-jafla .jf-prior-step{color:#31575d}
#fy1-kursstart-jafla .jf-new-explanation{display:flex;align-items:center;gap:10px;padding:8px;margin:6px 0;border-left:3px solid #19776b;background:#e7f4ef;border-radius:9px;min-width:0}
#fy1-kursstart-jafla .jf-new-explanation .jf-gesture{float:none;margin:0;width:74px;height:74px}
#fy1-kursstart-jafla .jf-new-content{flex:1;min-width:0;overflow-x:auto}
#fy1-kursstart-jafla .jf-new-content p{margin:0}
#fy1-kursstart-jafla .jf-new-content{min-width:0;max-width:100%;overflow-x:auto} #fy1-kursstart-jafla .jf-new-explanation[data-jf-new=answer]{border-color:#a04a16;background:#fff2e4}
@media(max-width:480px){#fy1-kursstart-jafla .jf-new-explanation .jf-gesture{width:62px;height:62px}#fy1-kursstart-jafla .jf-new-explanation[data-jf-new=answer]{flex-wrap:wrap}#fy1-kursstart-jafla .jf-new-explanation[data-jf-new=answer] .jf-new-content{flex:1 1 100%}}
#fy1-kursstart-jafla .jf-concept-path{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;padding:8px 0}
#fy1-kursstart-jafla .jf-concept-path span{border:1px solid #a9ccca;border-radius:8px;padding:8px;background:#eff8f5;color:#164b4a;font-size:1.04rem;text-align:center;overflow-wrap:anywhere}
#fy1-kursstart-jafla .jf-concept-path span+span:before{content:'→ ';color:#14756a}
#fy1-kursstart-jafla .jf-cue{font-weight:650;color:#075b56}
#fy1-kursstart-jafla .jf-alt-cubes{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px}
#fy1-kursstart-jafla .jf-alt-cubes span{border:2px solid #19776b;background:#d3eee7;padding:8px;text-align:center;border-radius:5px}
#fy1-kursstart-jafla .jf-concept-why{clear:both}
#fy1-kursstart-jafla .jf-area-grid{display:grid;grid-template-columns:repeat(10,1fr);aspect-ratio:1;max-width:180px;margin:auto;border:1px solid #19776b}
#fy1-kursstart-jafla .jf-area-grid span{background:#d3eee7;border:1px solid #19776b}
#fy1-kursstart-jafla:has(.jf-story){width:min(100%,61rem)!important}
#fy1-kursstart-jafla .jf-story>strong{display:block;font-size:1.13em;margin-block:8px}
#fy1-kursstart-jafla:has(.jf-story)>div>img{float:right;width:44px;height:44px}
#fy1-kursstart-jafla:has(.jf-story)>button{font-size:.84rem;padding:6px 9px}
@media(min-width:850px){
 #fy1-kursstart-jafla .jf-story{display:flow-root;padding-left:108px}
 #fy1-kursstart-jafla .jf-story>.jf-art{float:left;width:44%;margin:5px 22px 10px 0}
 #fy1-kursstart-jafla .jf-story>math,#fy1-kursstart-jafla .jf-story>div{overflow:auto}
 #fy1-kursstart-jafla .jf-story>button:first-of-type{clear:left}
 #fy1-kursstart-jafla:has(.jf-story)>div>img{display:block;width:60px;height:60px}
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
  if(!si&&i===3&&phase===2){[x,y]=[155,211]}
 if(si&&i===7){[x,y]=[[54,89],[151,60],[249,40]][phase]}
  if(!si&&i===4){[x,y]=[[53,65],[155,60],[257,50]][phase]}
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
query.addEventListener('click',e=>{if(e.target.closest('.jafla-query-controls')||e.target.closest('[role=option]')){originalClear();clear()}},true);
let origin=null;
function dock(node){
 if(!node?.isConnected){home.after(host);return}
 const layout=node.closest('.layout');
 if(layout&&innerWidth>=850)layout.after(host);else node.after(host)
}
function tidy(){currentFigureBlock=null;
 clear();results.replaceChildren();more.open=false;nav.hidden=false;first.textContent='Jag fattar inte';simple.textContent='Visa ett enklare exempel';simple.hidden=true;
}
function focusOutput(){output.tabIndex=-1;output.focus({preventScroll:true});output.scrollIntoView({block:'nearest',behavior:'instant'})}
function firstLook(i){
 const observations=si?['Börja på 1. Varje steg åt höger i figuren delar talet med tio.','Den hela sträckan är 6 m, och tiden är 2 s.','Jämför var bokstäverna och snedstrecket sitter.','Börja med sträckan mellan sändaren och mottagaren.','Hitta kolumnen för större föremål.','Alla tre talen börjar med nollor. Leta efter den första siffran som inte är noll.','De tre uttrycken ska beskriva exakt samma massa.','Längs kanten ryms tio lika stora småkuber.','','Jämför en meter med tio decimeter och hundra centimeter.']:['Klossarna har samma volym. Vi vill jämföra hur mycket massa som ryms i den volymen.','Tänk på samma rörelse under olika lång tid.','Vi vill skriva 48 ns på grundpotensform i sekunder.','Kuberna har samma volym: 1 cm³ vardera.','Varje liten aluminiumkub har volymen 1 cm³ och massan 2,7 g.','Vi börjar med definitionen. Vilken storhet behöver stå ensam?','Titta där vardera grafen möter den lodräta axeln.','Volymen ligger på den vågräta axeln, massan på den lodräta.','Hitta nollstrecket på linjalen.','Vi behöver veta vilka värden vi har och vilken storhet vi söker.'];
 return observations[i]
}
// Hjälp till den specifika frågan om liter, skild från materialfiguren.
// MathML för SI-stödet. Enhetssymboler sätts upprätt.
const MNS='http://www.w3.org/1998/Math/MathML';
const mnode=(tag,text)=>{const e=document.createElementNS(MNS,tag);if(text!==undefined)e.textContent=text;return e};
function siMathToken(token){
 const math=mnode('math');math.setAttribute('aria-label',token);
 const row=mnode('mrow');math.append(row);
 const powers={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-'};
 function putPower(base,exp,unit=false){
  const b=mnode(unit?'mi':'mn',base);if(unit)b.setAttribute('mathvariant','normal');
  if(!exp){row.append(b);return}const p=mnode('msup');p.append(b,mnode('mn',exp));row.append(p)
 }
 const parts=token.split(/(\s+|·|=|\/)/).filter(Boolean);
 for(const part of parts){
  if(/^\s+$/.test(part)){const sp=mnode('mspace');sp.setAttribute('width','.22em');row.append(sp);continue}
  if(['·','=','/'].includes(part)){row.append(mnode('mo',part));continue}
  const match=part.match(/^([A-Za-zµ]+|[0-9]+(?:,[0-9]+)?)([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?$/);
  if(match){const base=match[1],exp=match[2]?[...match[2]].map(c=>powers[c]).join(''):null;putPower(base,exp,/^[A-Za-zµ]+$/.test(base))}
  else row.append(mnode('mi',part))
 }
 return math
}
// Equations used in the SI explanations are set as native MathML.
const siEquations=[
 '1 dm³ = (10 cm)³ = 10³ cm³ = 1 000 cm³',
 '1 dm² = 100 cm²','1 dm³ = 1 000 cm³','1 dm = 10 cm',
 '0,10 ms = 0,10 · 10⁻³ s = 10⁻⁴ s',
 '300 Mm/s = 300 · 10⁶ m/s = 3 · 10⁸ m/s',
 's = v · t','v = s/t','ρ = m/V','V = m/ρ','m = ρV','ρV = m','10⁻³ = 1/10³ = 0,001'
];
function siEquation(expression){
 // Explicit semantic operands for variable quotients, independent of unit names.
 const symbolic={
 'ρ = m/V':['ρ','m','V'],'V = m/ρ':['V','m','ρ'],'v = s/t':['v','s','t'],'ρ = Δm/ΔV':['ρ','Δm','ΔV']
 }[expression];
 if(symbolic){const math=mnode('math'),frac=mnode('mfrac');math.setAttribute('aria-label',expression);
  const vars=t=>{const r=mnode('mrow');r.append(...[...t].map(c=>mnode('mi',c)));return r};
  frac.append(vars(symbolic[1]),vars(symbolic[2]));math.append(vars(symbolic[0]),mnode('mo','='),frac);return math}
 // Explicit grouped operands for a quotient of measurements. Unit slashes remain inline.
 const measured=expression.match(/^(.+?) ([/]) (.+)$/);
 if(measured&&!measured[1].includes('=')&&!measured[3].includes('=')){
  const math=mnode('math'),frac=mnode('mfrac');math.setAttribute('aria-label',expression);
  frac.append(siEquation(measured[1]).firstChild,siEquation(measured[3]).firstChild);math.append(frac);return math
 }

 const powers={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'−'};
 const tokens=expression.match(/\d+(?: \d{3})*(?:,\d+)?|[A-Za-zµ]+|[ρΔ]|[₀₁₂₃₄₅₆₇₈₉]+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+|[^\s]/g)||[];
 let pos=0;
 const row=(...children)=>{const r=mnode('mrow');r.append(...children);return r};
 const op=t=>mnode('mo',t);
 const units=new Set(['dm','cm','ms','Mm','m','s','g','mg','km','kg','ns','l','ml','h','min']);
 function atom(){
  const t=tokens[pos++];let e;
  if(t==='('){e=row(op('('),sequence(')'),op(')'));if(tokens[pos]===')')pos++}
  else if(/^\d/.test(t))e=mnode('mn',t.replaceAll(' ','\u2009'));
  else if(/^[A-Za-zµρΔ]/.test(t)){
   const unit=units.has(t)&&!((t==='s'||t==='m')&&tokens[pos]==='='&&!(pos>1&&(/^\d/.test(tokens[pos-2])||tokens[pos-2]==='/'||/^[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+$/.test(tokens[pos-2]))))&&!(t==='s'&&expression==='v = s/t')&&!(t==='m'&&/ρ/.test(expression)&&!/^\d/.test(tokens[pos-2]||''))&&!/^[₀₁₂₃₄₅₆₇₈₉]+$/.test(tokens[pos]||'');
   e=mnode('mi',t);if(unit)e.setAttribute('mathvariant','normal')
  }else e=op(t);
  if(/^[₀₁₂₃₄₅₆₇₈₉]+$/.test(tokens[pos]||'')){const sub=mnode('msub');sub.append(e,mnode('mn',[...tokens[pos++]].map(c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('')));e=sub}
  if(/^[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+$/.test(tokens[pos]||'')){
   const exponent=[...tokens[pos++]].map(c=>powers[c]).join(''),p=mnode('msup');p.append(e,mnode('mn',exponent));e=p
  }
  return e
 }
 function product(){
  let e=atom();
  while(tokens[pos]==='/'){
   pos++;const b=atom();const upright=n=>n.getAttribute?.('mathvariant')==='normal'||(n.localName==='msup'&&n.firstChild?.getAttribute('mathvariant')==='normal');
   if(upright(e)&&upright(b)){const slash=op('/');slash.setAttribute('lspace','0');slash.setAttribute('rspace','0');e=row(e,slash,b)}else{const f=mnode('mfrac');f.append(e,b);e=f}
  }
  return e
 }
 function sequence(end){
  const r=row();
  while(pos<tokens.length&&tokens[pos]!==end){
   if(['=','·','−','+'].includes(tokens[pos]))r.append(op(tokens[pos++]));
   else {if(r.childNodes.length&&r.lastChild?.localName!=='mo'){const sp=mnode('mspace');sp.setAttribute('width','.18em');r.append(sp)}r.append(product())}
  }
  return r
 }
 const math=mnode('math');math.setAttribute('aria-label',expression);math.append(sequence());return math
}
function siMathText(text){
 const f=document.createDocumentFragment();
 const escape=s=>s.replace(/[.*+?^\x7b\x7d()|[\]\\]/g,'\\$&');
 const equations=[...siEquations].sort((a,b)=>b.length-a.length).map(escape).join('|');
 const pattern=new RegExp(equations+String.raw`|\d+(?:,\d+)?\s+(?:m|g|kg|cm³|dm³|m³)\s+/\s+\d+(?:,\d+)?\s+(?:s|cm³|dm³|m³)|1\s*/\s*10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+|(?<![A-Za-z0-9])\d+(?: \d{3})*(?:,\d+)?\s*(?:Mm/s|km/h|m/s|g/cm³|kg/dm³|kg/m³|cm³|cm²|dm³|dm²|m³|m²|ms|ns|mg|kg|km|cm|dm|Mm|ml|m|s|g|l)(?![A-Za-zÅÄÖåäö])|(?<![A-Za-zÅÄÖåäö])(?:Mm/s|km/h|m/s|g/cm³|kg/dm³|kg/m³)(?![A-Za-zÅÄÖåäö])|10\^-?\d+|10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+|(?<![A-Za-z0-9])\d+(?: \d{3})*(?:,\d+)?(?![A-Za-z0-9])`,'g');
 let last=0;for(const m of text.matchAll(pattern)){
  if(m.index>last)f.append(document.createTextNode(text.slice(last,m.index)));
  const tok=m[0];
  if(/^10\^-?\d+$/.test(tok)){const sup='⁰¹²³⁴⁵⁶⁷⁸⁹',e=tok.slice(3).replace(/[0-9-]/g,c=>c==='-'?'⁻':sup[Number(c)]);f.append(siEquation('10'+e))}
  else if(siEquations.includes(tok)||/^\d{1,3} \d{3}/.test(tok)||/ \/ /.test(tok))f.append(siEquation(tok));
  else if(/^1\s*\//.test(tok)){
   const math=mnode('math'),frac=mnode('mfrac');math.setAttribute('aria-label',tok);frac.append(mnode('mn','1'));const den=siMathToken(tok.split('/')[1].trim());frac.append(den.firstChild);math.append(frac);f.append(math)
  }else if(tok.includes('/'))f.append(siEquation(tok));
  else f.append(siMathToken(tok));
  last=m.index+tok.length
 }
 if(last<text.length)f.append(document.createTextNode(text.slice(last)));return f
}

// Frågestöd för SI-systemet, kopplat till frågan på respektive bild.
const siQuestionSteps={
 0:[
  ['Räkna uppåt','Varje steg upp i exponenten multiplicerar talet med tio. Tre faktorer tio ger tusen.','10³ = 10 · 10 · 10 = 1 000'],
  ['Gå åt andra hållet','När exponenten minskar med ett delar vi med tio. Från ett till exponenten minus tre blir det tre sådana divisioner.','10⁻³ = 1/10³ = 0,001'],
  ['Kontrollera tecknet','En negativ exponent ger här ett positivt tal mindre än ett. Produkten med motsvarande positiva tiopotens är ett.','10³ · 10⁻³ = 1']
 ],
 2:[
  ['Läs enheten','I Mm/s betyder snedstrecket ”per sekund”. Titta sedan på de två bokstäverna framför strecket.',''],
  ['Skilj prefix från enhet','Stora M är prefixet mega. Lilla m är symbolen för meter. Tillsammans betyder Mm megameter.',''],
  ['Sätt in faktorn','En megameter är en miljon meter. Hastigheten uttrycks därför i en miljon meter per sekund.','1 Mm = 10⁶ m']
 ],
 3:[
  ['Gör om tiden','Milli betyder en tusendel. Multiplicera därför 0,10 med 10⁻³ för att få tiden i sekunder.','0,10 ms = 0,10 · 10⁻³ s'],
  ['Gör om hastigheten','Stora M i Mm betyder mega, en miljon. Multiplicera 300 med en miljon och skriv gärna på grundpotensform.','300 Mm/s = 300 · 10⁶ m/s'],
  ['Sätt in i sambandet','Sträckan är hastigheten gånger tiden. Sekunderna i hastighetens nämnare och i tiden förkortas.','s = v · t = (300 · 10⁶ m/s) · (0,10 · 10⁻³ s)'],
  ['Samla faktorerna','Multiplicera 300 med 0,10 och addera exponenterna 6 och −3.','s = 30 · 10³ m'],
  ['Svara i kilometer','Tusen meter är en kilometer. Trettio tusen meter är trettio kilometer.','s = 30 000 m = 30 km']
 ],
 4:[
  ['Jämför storleken','En boll är mycket större än en atom. I tabellen väljer vi därför kolumnen för större föremål.',''],
  ['Jämför farten','En rullande boll rör sig mycket långsammare än ljuset. Välj raden för låga farter.',''],
  ['Välj modellen','Där raden och kolumnen möts finns klassisk fysik. Både storlek och fart behövs för valet.','']
 ],
 5:[
  ['Hitta första värdesiffran','Nollorna före femman i 0,0052 anger storleksordningen. Börja räkna vid femman. Då återstår 5 och 2.',''],
  ['Räkna den sista nollan','I 0,00520 står en nolla efter tvåan. Den anger att värdet skrivits med en extra värdesiffra. Talvärdet är fortfarande detsamma.',''],
  ['Räkna nollan i mitten','I 0,00502 ligger en nolla mellan 5 och 2. Den måste vara med för att talet ska behålla sitt värde. Därför blir antalen 2, 3 och 3.','']
 ],
 6:[
  ['Flytta decimaltecknet','För 0,0052 g flyttar vi decimaltecknet tre steg åt höger för att få faktorn 5,2. Då behöver vi multiplicera med 10⁻³.','0,0052 g = 5,2 · 10⁻³ g'],
  ['Byt enhet för massan','Milli betyder 10⁻³. Därför är 10⁻³ gram ett milligram. På samma sätt kan vi skriva 1 500 meter som 1,5 kilometer.','1 500 m = 1,5 · 10³ m = 1,5 km'],
  ['Kontrollera värdet','Båda skrivsätten beskriver samma massa. När enheten blir tusen gånger mindre behövs tusen gånger fler enheter.','5,2 · 10⁻³ g = 5,2 mg']
 ],
 7:[
  ['Börja med en kant','En decimeter är tio centimeter. Titta på kubens kant. Längs den ryms tio småkuber med kanten en centimeter.','1 dm = 10 cm'],
  ['Räkna ett lager','Ett lager har tio rader med tio småkuber i varje. På en yta multiplicerar vi därför två längder.','1 dm² = 100 cm²'],
  ['Räkna alla lager','Kuben är också tio centimeter hög. Tio lager med hundra småkuber ger tusen kubikcentimeter. Därför måste även omvandlingsfaktorn upphöjas till tre.','1 dm³ = (10 cm)³ = 10³ cm³ = 1 000 cm³']
 ]
};
function siQuestionHelp(i){
 if(!si||getIndex()!==i||!siQuestionSteps[i])return;
 tidy();let phase=0;
 function draw(){
  clear();output.classList.add('jf-story');nav.hidden=true;face(phase===siQuestionSteps[i].length-1?4:2);
  const title=document.createElement('strong');title.textContent='Förklara frågan på bilden';output.append(title);
  if(i===7){const drawing=diagram(i,phase);drawing.classList.add('jf-si-question-art');output.append(drawing)}
  else {const drawing=diagram(i,phase);drawing.classList.add('jf-si-question-art');output.append(drawing)}
  const steps=siQuestionSteps[i];
  for(let n=0;n<=phase;n++){
   const [heading,reason,equation]=steps[n],section=document.createElement('div');
   if(n<phase)section.className='jf-prior-step';else section.dataset.jfCurrent='';
   const h=document.createElement('strong');h.textContent=heading;section.append(h);
   const p=document.createElement('p');p.append(siMathText(reason));section.append(p);
   if(i===3&&n===3){section.append(siEquation('300 · 0,10 = 30'),siEquation('10⁶ · 10⁻³ = 10³'))}
   if(equation){const eq=siEquation(equation);section.append(eq)}
   output.append(section)
  }
  if(phase<steps.length-1)control(output,'Nästa steg',()=>{phase++;draw()}).className='jf-primary';
  else control(output,'Pröva själv',()=>exercise(i)).className='jf-primary';
  if(phase)control(output,'Tillbaka',()=>{phase--;draw()});
  control(output,'Visa igen',()=>{phase=0;draw()});
  const focus=newExplanation(output.querySelector('[data-jf-current] math:last-of-type')||output.querySelector('[data-jf-current]'),phase===siQuestionSteps[i].length-1?'answer':'text');focusOutput();beginGesture(focus)
 }
 draw()
}

// Explain the representation that the student selected, including the current model shape.
function siFigureHelp(i,block){
 const shape=block.querySelector('[data-shape][aria-pressed="true"]')?.dataset.shape||'length';
 const model={
  length:[['Läs kanten','Figuren visar en längd på en decimeter. En decimeter är tio centimeter.','1 dm = 10 cm'],['Byt enhet','Vi mäter samma sträcka i centimeter. Eftersom varje centimeter är mindre behövs tio av dem.','1 dm = 10 cm']],
  area:[['Läs båda sidorna','Kvadratens längd och bredd är vardera en decimeter. Varje sida är tio centimeter.','1 dm = 10 cm'],['Räkna rutorna','Tio rutor i varje rad och tio rader ger hundra rutor med arean en kvadratcentimeter.','1 dm² = 100 cm²']],
  volume:[['Läs kubens kanter','Varje kant är en decimeter, alltså tio centimeter. En liten kub med kanten en centimeter har volymen en kubikcentimeter.','1 dm = 10 cm'],['Räkna lager och kuber','Ett lager innehåller tio gånger tio småkuber. Kuben är tio lager hög. Därför blir det tio gånger tio gånger tio småkuber.','1 dm³ = (10 cm)³ = 10³ cm³ = 1 000 cm³']]
 };
 const steps=i===7?model[shape]:({
  1:[['Läs en rad','Varje rad kopplar en storhet till dess grundenhet och symbol. För tid är grundenheten sekund med symbolen s.',''],['Jämför kolumnerna','Storheten är det vi mäter. Symbolen visar hur enheten skrivs efter mätetalet. Exempelvis betyder 3 s tre sekunder.','3 s']],
  2:[['Läs prefixet','I tabellen står prefixets namn och symbol bredvid faktorn. Mega har stort M och faktorn en miljon.',''],['Sätt faktorn framför enheten','I Mm står M för mega och m för meter. En megameter är en miljon meter.','1 Mm = 10⁶ m']],
  3:[['Följ ljuspulsen','Följ vägen från sändaren till mottagaren. Det är sträckan längs vägen vi söker.',''],['Koppla tiden till sträckan','Vid konstant hastighet multiplicerar vi hastigheten med tiden. Gör först om milli och mega till tiopotenser. Då kan sekunderna förkortas bort.','s = v · t']],
  4:[['Välj kolumn','Jämför bollens storlek med en atoms. Bollen hör till större föremål.',''],['Välj rad','Bollens fart är långt under ljusets. Följ raden för låg fart till kolumnen för större föremål. Där passar klassisk fysik.','']]
 })[i];
 if(!steps)return lessonHelp(i);
 tidy();currentFigureBlock=block;let phase=0;
 function draw(){
  clear();output.classList.add('jf-story');nav.hidden=true;face(phase?4:2);
  const title=document.createElement('strong');title.textContent='Förklara figuren eller tabellen';output.append(title);
  const visual=document.createElement('div');visual.className='jf-art';
  for(const source of block.querySelectorAll('table,svg')){
   if(source.closest('[hidden],details:not([open])')||source.closest('svg')!==source&&source.closest('svg'))continue;
   const copy=source.cloneNode(true);
   for(const e of [copy,...copy.querySelectorAll('[id],[aria-labelledby]')]){e.removeAttribute('id');e.removeAttribute('aria-labelledby')}
   visual.append(copy);
  }
  if(visual.childNodes.length)output.append(visual);
  for(let n=0;n<=phase;n++){
   const section=document.createElement('div');if(n<phase)section.className='jf-prior-step';else section.dataset.jfCurrent='';
   const h=document.createElement('strong');h.textContent=steps[n][0];section.append(h);
   const p=document.createElement('p');p.append(siMathText(steps[n][1]));section.append(p);
   if(steps[n][2])section.append(siEquation(steps[n][2]));output.append(section);
  }
  if(!phase)control(output,'Nästa steg',()=>{phase=1;draw()}).className='jf-primary';
  else control(output,'Tillbaka',()=>{phase=0;draw()});
  control(output,'Visa igen',()=>{phase=0;draw()});
  const focus=newExplanation(output.querySelector('[data-jf-current] math:last-of-type')||output.querySelector('[data-jf-current]'),phase?'answer':'text');focusOutput();beginGesture(focus)
 }
 draw()
}

document.addEventListener('click',e=>{const shape=e.target.closest('[data-shape]');if(shape&&currentFigureBlock?.contains(shape)&&!panel.hidden)queueMicrotask(()=>{if(currentFigureBlock&&!panel.hidden)siFigureHelp(getIndex(),currentFigureBlock)})});
function litreQuestionHelp(initial=0){
 if(si||getIndex()!==3)return;
 tidy();let phase=initial;
 function draw(){
  clear();output.classList.add('jf-story');nav.hidden=true;face(phase===2?4:2);
  const title=document.createElement('strong');title.textContent='Hur stor del av en liter är 1 cm³?';output.append(title);
  const fig=document.createElement('figure');fig.className='jf-art';
  let art='<path d="M25 35H113V123H25Z M25 35L45 19H133L113 35 M113 35L133 19V107L113 123" fill="#d2eee8" stroke="#146b65" stroke-width="2"/>';
  if(phase>=1){
   for(let k=1;k<10;k++){let d=8.8*k;art+='<path d="M'+(25+d)+' 35v88 M25 '+(35+d)+'h88" stroke="#368b82" stroke-width=".8" fill="none"/>'}
  }
  art+='<text x="69" y="146" text-anchor="middle" font-size="13" fill="#173b48">1 dm = 10 cm</text>';
  if(phase>=1)art+='<text x="215" y="55" text-anchor="middle" font-size="14" fill="#173b48">10 · 10</text><text x="215" y="76" text-anchor="middle" font-size="14" fill="#006757">= 100 per lager</text>';
  if(phase>=2)art+='<text x="215" y="105" text-anchor="middle" font-size="14" fill="#173b48">10 lager</text><text x="215" y="126" text-anchor="middle" font-size="14" fill="#006757">= 1 000 kuber</text>';
  fig.innerHTML='<svg viewBox="0 0 310 160" role="img" aria-label="Kub med kanten 10 centimeter'+(phase?' och hundra rutor i ett lager':'')+'" style="width:100%;display:block">'+art+'</svg>';
  const cap=document.createElement('figcaption');cap.textContent='Varje liten kub har kanten 1 cm och volymen 1 cm³. Bilden visar ett av kubens lager.';fig.append(cap);output.append(fig);
  const texts=['En liter är 1 dm³. En kub med kanten 1 dm har kanten 10 cm. Hur många centimeter ryms längs en kant?','Längs en kant ryms 10 småkuber. Ett lager har 10 rader med 10 kuber i varje rad. Det blir 10 · 10 = 100 kuber.','Kuben är också 10 cm hög. Det behövs därför 10 lager med 100 kuber i varje. Totalt ryms 10 · 10 · 10 = 1 000 kuber. En kubikcentimeter är en tusendel av en liter.'];for(let n=0;n<phase;n++)para(texts[n]).className='jf-prior-step';const p=para(texts[phase]);
  if(phase===2){
   const eq=document.createElement('div');eq.className='jf-volume-equations';eq.innerHTML='<math display="block"><mn>1</mn><mspace width=".2em"/><msup><mi mathvariant="normal">dm</mi><mn>3</mn></msup><mo>=</mo><msup><mrow><mo>(</mo><mn>10</mn><mspace width=".2em"/><mi mathvariant="normal">cm</mi><mo>)</mo></mrow><mn>3</mn></msup><mo>=</mo><msup><mn>10</mn><mn>3</mn></msup><mspace width=".2em"/><msup><mi mathvariant="normal">cm</mi><mn>3</mn></msup><mo>=</mo><mn>1000</mn><mspace width=".2em"/><msup><mi mathvariant="normal">cm</mi><mn>3</mn></msup></math><math display="block"><mn>1</mn><mspace width=".2em"/><msup><mi mathvariant="normal">cm</mi><mn>3</mn></msup><mo>=</mo><mn>0,001</mn><mspace width=".2em"/><mi mathvariant="normal">l</mi></math>';output.append(eq);
   control(output,'Pröva själv',()=>{tidy();para('Hur många cm³ är 2 liter?');control(output,'Visa svaret',()=>para('2 · 1 000 = 2 000 cm³.'))});
  }else control(output,'Nästa steg',()=>{phase++;draw()}).className='jf-primary';
  if(phase)control(output,'Tillbaka',()=>{phase--;draw()});
  control(output,'Visa igen',()=>{phase=0;draw()});
  if(phase)control(output,'Börja från grunden',()=>{phase=0;draw()});
  const focus=newExplanation(phase===2?output.querySelector('.jf-volume-equations')||p:p,phase===2?'answer':'text');focusOutput();beginGesture(focus);
 }
 draw()
}
function lessonHelp(i,mode='why',initial=0){
 if(!stories[i]||i!==getIndex())return;
 tidy();const [question,a,b]=stories[i];let phase=initial;
 function draw(){
  clear();output.classList.add('jf-story');nav.hidden=true;face([2,5,4][phase]);first.textContent=phase===0?'Jag fattar inte':phase===1?'Jag fattar fortfarande inte':'Börja från grunden';simple.hidden=phase===0;
  const title=document.createElement('strong');title.textContent=question;const fig=diagram(i,phase);output.append(title,fig);indicate(fig,i,phase);const cue=document.createElement('p');cue.className='jf-cue';cue.textContent=['Titta först: '+guides[i][0],'Så hänger det ihop','Nu kopplar vi till beräkningen'][phase];output.append(cue);const observation=para(firstLook(i));if(phase)observation.className='jf-prior-step';
  if(!si&&i===7)para('Exempel: aluminium, från 10 till 20 cm³. Under genomgången prövar vi modellen tillsammans på projektorn. Vid eget arbete kan du ändra värdena själv.');
  const newPart=phase?para(a):null;
  let responsePart=null;
  if(si&&i===3&&phase)para('0,10 ms = 0,10 · 10⁻³ s. Stora M i Mm/s betyder mega, så hastigheten är 300 · 10⁶ m/s.');
  if(si&&i===3&&phase===2){para('Multiplicera hastigheten med tiden. Sekunderna förkortas bort. Exponenterna ger 6 − 3 = 3.');const math=[...active().querySelectorAll('.step .si-math')].filter(el=>!host.contains(el));for(const eq of [...math].slice(2)){const strip=document.createElement('div');strip.style.overflowX='auto';strip.append(eq.cloneNode(true));output.append(strip)}}
  if(!si&&i===6&&phase===2)para('Samma idé gäller för massa och volym. Noll volym av materialet ger noll massa. Dubbel volym ger dubbel massa.');
  if(phase===1)para(!si&&i===4?'Hur många dm³ ryms i 1 m³? Vad blir då massan?':!si&&i===3?'Vad blir massan av tre sådana aluminiumkuber? Tänk först: en kub har massan 2,7 g.':si&&i===3?'Vad blir 6 − 3 när vi samlar tiopotenserna?':si&&i===7?'Hur många lager behövs?':!si&&i===7?'Hur många gram tillkommer för varje ny kubikcentimeter?':guides[i][2]);
  if(phase===2){
   responsePart=para(b);
   if(si&&i===7)output.insertAdjacentHTML('beforeend','<math display="block"><mn>10</mn><mspace width=".2em"/><mi mathvariant="normal">cm</mi><mo>·</mo><mn>10</mn><mspace width=".2em"/><mi mathvariant="normal">cm</mi><mo>·</mo><mn>10</mn><mspace width=".2em"/><mi mathvariant="normal">cm</mi><mo>=</mo><mn>1000</mn><mspace width=".24em"/><msup><mi mathvariant="normal">cm</mi><mn>3</mn></msup></math>');
   if(!si&&i===3)output.insertAdjacentHTML('beforeend','<math display="block"><mi>m</mi><mo>=</mo><mi>ρ</mi><mi>V</mi><mo>=</mo><mn>2,7</mn><mspace width=".24em"/><mtext>g/cm³</mtext><mo>·</mo><mn>3</mn><mspace width=".24em"/><mtext>cm³</mtext><mo>=</mo><mn>8,1</mn><mspace width=".24em"/><mtext>g</mtext></math><math display="block"><mi>ρ</mi><mo>=</mo><mfrac><mi>m</mi><mi>V</mi></mfrac><mo>=</mo><mfrac><mrow><mn>8,1</mn><mspace width=".24em"/><mtext>g</mtext></mrow><mrow><mn>3</mn><mspace width=".24em"/><mtext>cm³</mtext></mrow></mfrac><mo>=</mo><mn>2,7</mn><mspace width=".24em"/><mtext>g/cm³</mtext></math>');
    if(!si&&i===7){para('Samma homogena material har konstant densitet. För två olika volymer gäller');for(const eq of ['m₂ = ρV₂','m₁ = ρV₁','m₂ − m₁ = ρ(V₂ − V₁)'])output.append(siEquation(eq));para('Dela båda leden med volymändringen som inte är noll.');}if(!si&&i===7)output.insertAdjacentHTML('beforeend','<math display="block"><mi>ρ</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>m</mi></mrow><mrow><mi>Δ</mi><mi>V</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>54</mn><mo>−</mo><mn>27</mn></mrow><mrow><mn>20</mn><mo>−</mo><mn>10</mn></mrow></mfrac><mspace width=".25em"/><mtext>g/cm³</mtext></math><math display="block"><mi>ρ</mi><mo>=</mo><mfrac><mrow><mn>27</mn><mspace width=".24em"/><mtext>g</mtext></mrow><mrow><mn>10</mn><mspace width=".24em"/><mtext>cm³</mtext></mrow></mfrac><mo>=</mo><mn>2,7</mn><mspace width=".24em"/><mtext>g/cm³</mtext></math>');
   if(output.querySelector(':scope > math:last-of-type'))responsePart=output.querySelector(':scope > math:last-of-type');
   control(output,'Pröva själv',()=>exercise(i)).className='jf-primary';
  }else control(output,phase?'Nästa steg':'Visa varför',()=>{phase++;draw()}).className='jf-primary';
  if(phase)control(output,'Tillbaka',()=>{phase--;draw()});
  if(phase)control(output,'Visa igen',()=>{phase=0;draw()});
  if(phase)control(output,phase===1?'Jag fattar fortfarande inte':'Börja från grunden',()=>{simpler({currentTarget:{textContent:phase===1?'Visa ett enklare exempel':'Börja från grunden'}})});
  if(phase===2)control(output,'Nu förstår jag',()=>{tidy();face(6);para('Vill du prova utan hjälp?');control(output,'Testa om jag förstått',()=>exercise(i));control(output,'Till lektionen',closeHelp)});
  const focus=phase===2?responsePart:phase===1?newPart:null;
  if(focus){const row=newExplanation(focus,focus.matches('math')?'answer':'text');focusOutput();beginGesture(row)}else{const fallback=newExplanation(cue);focusOutput();if(fig.querySelector('svg'))beginGesture(null,fallback);else beginGesture(fallback)}
 }
 draw()
}
function para(s){const p=document.createElement('p');p.append(siMathText(s));output.append(p);return p}
// A smaller worked example must use the same numbers in the figure and explanation.
const alternative=si?[
 [['10²','100'],['10¹','10'],'Två faktorer tio ger hundra.','En faktor tio ger tio.'],
 [['6 m','2 s','3 m/s'],['1 m','1 s','1 m/s'],'Under två sekunder med konstant fart hinner du sex meter. Varje sekund tillryggalägger du tre meter, så farten är 3 m/s.','En meter under en sekund är en meter per sekund.'],
 [['2 km','2 · 1 000 m','2 000 m'],['1 km','1 000 m'],'Kilo betyder tusen, så två sådana enheter är två tusen meter.','Kilo ersätts med faktorn tusen.'],
 [['2 m/s','3 s','6 m'],['1 m/s','1 s','1 m'],'Två meter i varje sekund, tre gånger.','En meter under en sekund ger en meter.'],
 [['fotboll','stor','låg fart'],['bok','stor','stilla'],'Jämför med atomer och ljusets fart.','Boken är stor jämfört med en atom och farten är noll.'],
 [['7','kg'],['1','m'],'Sju är antalet; kg är vad vi räknar.','Ett är antalet; meter är enheten.'],
 [['450 m','4,5 · 10² m'],['20 m','2 · 10¹ m'],'När faktorn delas med hundra måste vi multiplicera med hundra igen.','Två gånger tio är tjugo.'],
 [['10 rader','10 rutor/rad','100 cm²'],['1 dm','10 cm'],'Räkna rutorna rad för rad.','Längd mäts längs en enda kant.'],
 null,[['exempel','givna värden','sökt enhet'],['1 m','100 cm'],'Skriv givna och sökta storheter före formeln.','En meter innehåller hundra centimeter.']
]:[
 [['2 g','4 g','samma volym'],['lika volym','jämför massa'],'Klossarna tar lika stor plats. Den andra har dubbelt så stor massa.','Jämför samma volym så att jämförelsen blir rättvis.'],
 [['2 m/s','7 200 m/h','7,2 km/h'],['1 m/s','3 600 m/h','3,6 km/h'],'Två meter varje sekund ger 7 200 meter per timme.','En meter i varje sekund ger 3 600 meter på en timme.'],
 [['2,346','2,35'],['2,34','3 värdesiffror'],'Siffran efter fyran är sex, så fyran höjs till fem.','Börja vid tvåan och räkna tre siffror.'],
 [['3 g','3 g'],['2 g'],'Två kuber av samma material är vardera 1 cm³. Deras sammanlagda massa är 6 g. Densiteten är 6 g / 2 cm³ = 3 g/cm³; massan i varje kub är 3 g.','En kub om 1 cm³ har massan 2 g. Densiteten är 2 g / 1 cm³ = 2 g/cm³. Densitet och massa har olika enheter.'],
 [['3 g/cm³','3 kg/dm³','3 000 kg/m³'],['1 g/cm³','1 kg/dm³'],'En dm³ innehåller tusen små cm³ och gram omvandlas till kilogram.','Tusen kuber med massan ett gram vardera har massan ett kilogram.'],
 [['2 g/cm³','3 cm³','6 g'],['1 g/cm³','2 cm³','2 g'],'Varje cm³ bidrar med två gram, tre gånger.','Två lika stora kuber har ett gram vardera.'],
 [['1 cm³ → 2 g','2 cm³ → 4 g'],['0 cm³ → 0 g'],'Dubbelt så stor volym ger dubbelt så stor massa.','Ingen volym av materialet innebär ingen massa i modellen.'],
 [['2 cm³ → 4 g','4 cm³ → 8 g'],['5 cm³ → 10 g'],'Massaändringen fyra gram hör till volymändringen två cm³.','Fem kuber om 1 cm³ har tillsammans massan 10 g. Varje kub har massan 2 g; densiteten är 10 g / 5 cm³ = 2 g/cm³.'],
 [['5 cm³ → 10 g','10 cm³ → 20 g'],['våg → massa','linjal → mått'],'Båda kvoterna måste stämma för samma ideala material.','Måtten behövs för att beräkna volymen.'],
 [['m','V','ρ'],['givna värden','sökt storhet'],'Välj de värden du behöver och skriv enheterna.','Börja med att avgöra vad frågan söker.']
];
function alternateWhy(i,again){return alternative[i][again?3:2]}
function simpleVisual(i,again){
 const items=alternative[i][again?1:0],el=document.createElement('div');
 if(!si&&i===3)return tiles(items);
 if(!si&&i===0&&!again)return tiles(['2 g','4 g']);
 el.className=!si&&i===3?'jf-alt-cubes':'jf-concept-path';
 for(const item of items){const part=document.createElement('span');part.textContent=item;el.append(part)}
 return el
}
function simpler(e){
 nav.hidden=false;first.textContent='Jag fattar inte';
 const i=getIndex(),again=e.currentTarget.textContent.includes('ännu')||e.currentTarget.textContent.includes('grunden');
 clear();face(3);simple.hidden=false;simple.textContent='Visa ett ännu enklare exempel';
 const ex=activities[i][again?2:1];const f=document.createElement('figure');f.className='jf-art jf-concept-art';f.append(simpleVisual(i,again));output.append(f);para(ex);para(alternateWhy(i,again));control(output,'Till förklaringen',()=>lessonHelp(i,'why',1));focusOutput()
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
function linkVisibility(){document.querySelectorAll('.jf-link').forEach(x=>x.hidden=!(x.closest('.slide.active')&&guides[getIndex()]&&(!panel.hidden||document.body.classList.contains('repeat'))))}
new MutationObserver(linkVisibility).observe(document.body,{attributes:true,attributeFilter:['class']});
function closeHelp(){tidy();panel.hidden=true;startGuide.setAttribute('aria-expanded','false');launch.textContent='Öppna Jafla – visuell handledning';launch.setAttribute('aria-expanded','false');dock();linkVisibility();const back=origin?.isConnected&&!origin.hidden?origin:startGuide;back.focus({preventScroll:true});if(origin?.isConnected)origin.scrollIntoView({block:'nearest'});origin=null}
function showHelp(){
 if(!guides[getIndex()])return;
 if(document.querySelector('[data-jafla-source-dialog]:not([hidden])'))document.querySelector('button[data-jafla-source-help]')?.click();
 panel.hidden=false;startGuide.setAttribute('aria-expanded','true');launch.textContent='Stäng Jafla – visuell handledning';launch.setAttribute('aria-expanded','true');face(4);
 linkVisibility();
}
launch.onclick=()=>{if(!panel.hidden)return closeHelp();showHelp();host.scrollIntoView({block:'nearest'})};
control(actions,'Hoppa över / stäng stöd',closeHelp);
control(actions,'Fler frågor till bilden',()=>{const b=document.querySelector('button[data-jafla-source-help]');if(!b||b.disabled){tidy();para('Bildfrågorna är inte redo. Du kan fortsätta med den lokala förklaringen eller försöka igen om en stund.');return}closeHelp();b.click()});
// Keep the existing source panel independently reachable. The new guide has
// its own entry: neither launcher may open both panels.
const startGuide=document.createElement('button');
startGuide.type='button';startGuide.id='jf-start-guide';startGuide.dataset.focusExclude='';
startGuide.innerHTML='<img alt="" src="../../../jafla/avatar/pose-4.jpg">Jafla';startGuide.setAttribute('aria-controls',host.id);
document.documentElement.dataset.jfSingleEntry='';
startGuide.setAttribute('aria-expanded','false');
document.querySelector('header .toolbar').append(startGuide);
startGuide.onclick=()=>{if(!panel.hidden){closeHelp();return}showHelp();
 const link=active()?.querySelector('.jf-link');if(link){origin=link;dock(link)}
 host.scrollIntoView({block:'center',behavior:'instant'})};
document.addEventListener('click',e=>{
 if(e.target.closest('button[data-jafla-source-help]')&&!panel.hidden)closeHelp();
},true);
const renameSource=()=>{const b=document.querySelector('button[data-jafla-source-help]');
 if(b&&!b.dataset.jfRenamed){b.dataset.jfRenamed='true';b.tabIndex=-1;b.setAttribute('aria-hidden','true')}};
new MutationObserver(renameSource).observe(document.querySelector('header'),{childList:true,subtree:true});renameSource();
document.querySelectorAll('.slide').forEach((slide,i)=>{
 if(!guides[i])return;
 const blocks=slide.querySelectorAll('.body-copy,.side,.step');
 blocks.forEach((block,j)=>{
 const b=document.createElement('button');b.type='button';b.className='jf-link';b.hidden=true;b.dataset.focusExclude='';
 const step=block.matches('.step'),side=block.matches('.side');
 const localQuestion=(!step&&!side&&(!si&&i===3||si&&!!siQuestionSteps[i]))?block.querySelector('.question'):null;
 const label=step?'Hur kom vi hit?':side?(block.querySelector('table')?'Förklara tabellen':'Förklara figuren'):'Hjälp mig här';
 b.innerHTML='<img alt="" src="'+avatar.src+'">'+label;
 if(localQuestion){localQuestion.after(b);b.setAttribute('aria-label',si?'Hjälp mig med frågan på bilden':'Hjälp mig med frågan om liter och kubikcentimeter')}else block.append(b);
 b.onclick=()=>{origin=b;showHelp();dock(b);if(localQuestion){if(si)siQuestionHelp(i);else litreQuestionHelp();return}if(si&&side){siFigureHelp(i,block);return}lessonHelp(i,'why',step?1:0);
 if(step){
 const local=Number(block.dataset.step);
 const reason=si?{3:['Tiden måste uttryckas i sekunder för att sekunderna i hastighetens nämnare ska kunna förkortas bort.','Samla 300 och 0,10 för sig. De ger 30. Tiopotenserna ger tusen. Då får du 30 000 meter.'],6:['Faktorn blev tusen gånger större. Därför behövs 10⁻³.','Från 1 500 till 1,5 delar vi med tusen. Faktorn 10³ återställer värdet.']}:{1:['Varje minut går du 60 meter. På en timme hinner du sextio sådana sträckor.','För att gå tillbaka till m/s delar du 90 med 3,6. Kontrollera genom att multiplicera 25 med 3,6.'],2:['Behåll de tre första värdesiffrorna i 2,3456. Siffran direkt efter fyran är 5, så höj fyran till fem: 2,35.','Skriv 48 som 4,8 gånger tio. Tio gånger 10⁻⁹ är 10⁻⁸.'],3:['En liter är 1 dm³. En liten cm³ är en av tusen lika stora delar av litern.'],4:['En dm³ innehåller tusen cm³. Massan i gram blir därför tusen gånger större än för en cm³.','En m³ innehåller tusen dm³. Multiplicera därför 2,7 kg med tusen.']};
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
flatUnits($('#stage'));const densityOut=$('#density-result');if(densityOut)new MutationObserver(()=>flatUnits(densityOut)).observe(densityOut,{childList:true,subtree:true});
const input=panel.querySelector('#jafla-free-question');
const ask=panel.querySelector('.jafla-query-controls button');input.placeholder='Skriv din fråga';
const responsive=document.createElement('style');responsive.textContent='html[data-fy1-protected] #jf-start-guide,html[data-fy1-protected] [data-jafla-source-help],html[data-fy1-protected] [data-jafla-source-status],html[data-fy1-protected] [data-jafla-source-dialog]{display:none!important} #fy1-kursstart-jafla *{min-width:0;box-sizing:border-box} #fy1-kursstart-jafla button{max-width:100%;white-space:normal;overflow-wrap:anywhere} #fy1-kursstart-jafla input,#fy1-kursstart-jafla select{max-width:100%} #fy1-kursstart-jafla .jafla-query-controls{flex-wrap:wrap;max-width:100%} #fy1-kursstart-jafla .jafla-query-controls input{width:min(100%,20rem)}';host.append(responsive);
function disambiguate(e){if(!si||!['m','M','ms','m/s','Mm/s'].includes(input.value.trim()))return;
 e.preventDefault();e.stopImmediatePropagation();const value=input.value.trim();
 clear();face(4);
 if(value==='m'){
  para('Lilla m kan betyda meter eller vara prefixet milli. Vilket uttryck vill du undersöka?');
  for(const [label,key] of [['ms · millisekund','milli-meter'],['m/s · meter per sekund','compare-ms']]){
   control(output,label,()=>openTargeted(key))
  }
 }else if(value==='M')openTargeted('mega');
 else if(value==='ms'||value==='m/s'||value==='Mm/s')openTargeted('compare-ms');
}
// Vanliga hela frågor får en uttrycklig begreppskoppling.

// Reviewed whole-question routes. Preserve case before normalising words.
function questionIntent(raw,i,isSI){
 const q=raw.trim().normalize('NFC'),l=q.toLocaleLowerCase('sv-SE');
 if(/\b(prov|facit|veckokoll|examination)\b/i.test(q))return null;
 if(isSI){
  if(/ms/.test(q)&&/m\/s/.test(q))return 'compare-ms';
  if(/(?:sista|avslutande|slut).*noll|noll.*(?:sista|avslutande)/.test(l))return 'trailing-zero';
  if(/^(?:[Vv]ad (?:betyder|står) )?M(?: för)?[? ]*$/.test(q))return 'mega';
  if(/^(?:[Vv]ad (?:betyder|står) )?m(?: för)?[? ]*$/.test(q))return 'milli-meter';
  if(/(?:negativ|minus|invers|tusendel).*(?:exponent|10)|(?:10\s*\^?\s*[−⁻-][³²\d]+|negativ exponent).*(?:negativ|betyder|varför)/i.test(q))return 'negative-power';
  if(/försvinner|förkortas|tar ut.*sekund|sekund.*tar ut/.test(l)&&/sekund|enhet/.test(l))return 'seconds';
  if(/30\s*(?:000\s*m|km)|(?:ljus|ljuset).*(?:sträck|långt)|(?:sträck|långt).*ljus/.test(l))return 'light';
  if(/(?:första|ledande|framför|början).*noll|noll.*(?:första|ledande|framför|början)/.test(l))return 'leading-zero';
  if(/5[,.]2\s*mg|(?:gram|\bg\b).*(?:milligram|\bmg\b)|(?:milligram|\bmg\b).*(?:gram|\bg\b)/.test(l))return 'milligram';
  if(/(?:1000|1\s000|tusen).*(?:100|hundra)|(?:100|hundra).*(?:1000|1\s000|tusen)|(?:kubik|dm³|dm3|cm³|cm3).*(?:varför|hur många)/.test(l)&&i===7)return 'dimensions';
 }else{
  if(/(?:tyngst|tyngre|störst massa|större massa)/.test(l)&&/densitet/.test(l))return 'mass-density';
  if(/liter|\bl\b/.test(l)&&/cm[³3]|kubikcentimeter/.test(l))return 'litre';
  if(/(?:delar|halverar|skär|kapar).*(?:kloss|bit|material|volym)|(?:densitet).*(?:delar|halverar|skär|kapar)/.test(l))return 'split';
  if(/g\s*\/\s*cm[³3].*kg\s*\/\s*m[³3]|kg\s*\/\s*m[³3].*g\s*\/\s*cm[³3]/.test(l))return 'density-unit';
  if(/(?:får|löser|räknar|bestämmer).*\b(?:ut )?(?:v|volymen)\b/.test(l))return 'solve-volume';
  if(/lutning.*densitet|densitet.*lutning|delar.*27.*10/.test(l))return 'slope';
  if(/origo|(?:linjen|grafen).*noll/.test(l))return 'origin';
  if(/brant|(?:lutning).*(?:större|högre)/.test(l))return 'steep';
 }
 return null
}
const targeted={
 'compare-ms':[2,'Varför betyder m olika i ms och m/s?',[['Läs ms','I ms står m direkt framför s. Det är prefixet milli, en tusendel.','1 ms = 10⁻³ s'],['Läs m/s','I m/s står m för meter. Snedstrecket läses per och s betyder sekund.','m/s'],['Tolka Mm/s','Stora M är mega och lilla m är meter. Läs hela enheten som megameter per sekund.','1 Mm/s = 10⁶ m/s']]],
 'trailing-zero':[5,'Räknas den sista nollan?',[['Jämför mätetalen','0,0052 g och 0,00520 g har samma talvärde. Börja räkna värdesiffrorna vid 5.',''],['Räkna värdesiffrorna','Det första värdet har två värdesiffror. Det andra har tre. Den sista nollan visar att mätvärdet anges till en finare decimal.','0,00520 g = 5,20 · 10⁻³ g'],['Kontrollera nollan i mitten','I 0,00502 g ligger en nolla mellan 5 och 2. Den räknas också.','0,00502 g = 5,02 · 10⁻³ g']]],
 'mass-density':[3,'Har den tyngsta alltid högst densitet?',[['Jämför volymerna','En stor bit kan ha större massa även om materialet har lägre densitet. Jämför först lika stora volymer.',''],['Jämför lika stora kuber','En kubikcentimeter aluminium har massan ungefär 2,7 g. En kubikcentimeter vatten har massan ungefär 1 g. Aluminium har högre densitet.','ρ = m/V'],['Pröva olika stora bitar','Fem kubikcentimeter vatten har massan ungefär 5 g. En kubikcentimeter aluminium har massan ungefär 2,7 g. Vattnet har större massa här, trots lägre densitet.','']]],
 'mega':[2,'Vad betyder stora M?',[['Läs prefixet','Stora M i Mm/s betyder mega, en miljon. Lilla m står för meter.','1 Mm = 10⁶ m'],['Läs hela enheten','Snedstrecket läses per. En megameter per sekund är en miljon meter per sekund.','1 Mm/s = 10⁶ m/s']]],
 'milli-meter':[2,'Vad betyder lilla m?',[['Jämför positionen','I m/s står m för meter, men i ms står m direkt före sekund och betyder milli.','1 ms = 10⁻³ s'],['Läs snedstrecket','I m/s står m för meter och s för sekund. Snedstrecket betyder per.','m/s']]],
 'negative-power':[0,'Är en negativ exponent ett negativt tal?',[['Räkna tre faktorer tio','Tre faktorer tio ger tusen.','10³ = 10 · 10 · 10 = 1 000'],['Vänd på sambandet','Den negativa exponenten betyder att vi tar inversen. Talet är positivt och mindre än ett.','10⁻³ = 1/10³ = 0,001']]],
 'seconds':[3,'Varför försvinner sekunderna?',[['Se enheterna','Hastigheten anger meter per sekund. Tiden anger antal sekunder.','s = v · t'],['Förkorta sekunderna','I produkten multipliceras meter per sekund med sekunder. Sekunderna tar ut varandra eftersom samma enhet står i täljare och nämnare.','(m/s) · s = m']]],
 'leading-zero':[5,'Varför räknas inte den första nollan?',[['Visa platsvärdet','De ledande nollorna berättar hur liten massan är. Skriv om talet på grundpotensform så syns värdesiffrorna.','0,0052 g = 5,2 · 10⁻³ g'],['Jämför slutnollan','Den sista nollan i 0,00520 anger ytterligare en värdesiffra. Talvärdet är samma men det andra mätvärdet är angivet med fler siffror.','0,00520 g = 5,20 · 10⁻³ g']]],
 'milligram':[6,'Hur får vi 5,2 mg?',[['Byt enhet','Milli betyder en tusendel. Ett milligram är en tusendels gram.','1 mg = 10⁻³ g'],['Samma massa','Skriv först 0,0052 gram på grundpotensform. Eftersom ett milligram är en tusendels gram behövs tusen gånger fler milligram.','0,0052 g = 5,2 · 10⁻³ g = 5,2 mg']]],
 'split':[3,'Vad händer med densiteten när klossen delas?',[['Utgå från ett homogent material','En kloss har massan 12 g och volymen 4 cm³. Varje kubikcentimeter har samma massa.',''],['Dela i två lika stora bitar','Varje bit får halva massan och halva volymen. Densiteten är fortfarande tre gram per kubikcentimeter.','ρ = 3 g/cm³']]],
 'density-unit':[4,'Hur byter vi densitetsenhet?',[['Byt massa och volym','Ett tusental kubikcentimeter fyller en kubikdecimeter. Tusen gram är ett kilogram.','1 g/cm³ = 1 kg/dm³'],['Byt till kubikmeter','En kubikmeter innehåller tusen kubikdecimeter. Därför innehåller den tusen gånger så stor massa av samma material.','1 kg/dm³ = 1 000 kg/m³']]],
 'solve-volume':[5,'Hur får vi volymen ensam?',[['Börja med definitionen','Volymen står i nämnaren. Multiplicera båda leden med V.','ρ = m/V'],['Massan blir ensam','Om massan söks kan vi stanna här och skriva m = ρV.','ρV = m'],['Dela båda leden med densiteten','Då blir V ensam. Gram dividerat med gram per kubikcentimeter ger kubikcentimeter.','V = m/ρ']]],
 'slope':[7,'Varför är lutningen densiteten?',[['Jämför två punkter','Välj två skilda volymer av samma homogena material. I vårt separata aluminiumexempel ger 10 cm³ massan 27 g och 20 cm³ massan 54 g.','m = ρV'],['Subtrahera sambanden','Densiteten är samma i båda punkterna. Subtrahera massorna och bryt ut den gemensamma densiteten.','m₂ − m₁ = ρ(V₂ − V₁)'],['Dela med volymändringen','De extra 27 grammen hör till de extra 10 kubikcentimetrarna. Dela ändringarna. Då har du densiteten.','ρ = Δm/ΔV']]],
 'origin':[7,'Varför går linjen genom origo?',[['Noll volym','Vid noll volym finns inget material. Materialets massa blir noll.','m = ρV'],['Skilj material från behållare','Om vi väger en tom behållare också kan den ha massa. Då måste behållarens massa räknas bort innan vi använder modellen.','']]],
 'steep':[7,'Varför är grafen brantare?',[['Samma volymändring','Jämför två material med samma axelskalor och samma volymökning.',''],['Olika massaändring','Materialet som får störst massaökning per kubikcentimeter har störst densitet. Dess linje är brantare.','ρ = Δm/ΔV']]]
};
function openTargeted(key){
 const item=targeted[key];if(!item)return;
 if(getIndex()!==item[0]){Fy1Lesson.show(item[0]);last=item[0];guide.context(last);showHelp();const b=active()?.querySelector('.jf-link');if(b){origin=b;dock(b)}}
 targetedHelp(key)
}
function targetedHelp(key){
 const item=targeted[key];if(!item)return;
 const [i,title,steps]=item;tidy();let phase=0;
 function draw(){
  clear();output.classList.add('jf-story');nav.hidden=true;face(phase===steps.length-1?4:2);
  const h=document.createElement('strong');h.textContent=title;output.append(h);
  const art=diagram(i,Math.min(phase,2));
  if(key==='compare-ms'){
   art.innerHTML='<svg viewBox="0 0 310 105" role="img" aria-label="Jämförelse av millisekund, meter per sekund och megameter per sekund" style="width:100%;display:block;font:16px system-ui">'+
    ['ms','m/s','Mm/s'].map((t,j)=>'<rect x="'+(j*102+3)+'" y="12" width="98" height="55" rx="7" fill="'+(j===phase?'#cceee4':'#e9f2f1')+'" stroke="#146b65"/><text x="'+(j*102+52)+'" y="43" text-anchor="middle" fill="#173b48">'+t+'</text>').join('')+
    '<text x="155" y="89" text-anchor="middle" font-size="12" fill="#173b48">Läs prefix och snedstreck var för sig.</text></svg>';
  }
  if(key==='mass-density'&&phase===2){
   art.innerHTML='<svg viewBox="0 0 310 120" role="img" aria-label="Fem vattenkuber har tillsammans större massa än en aluminiumkub" style="width:100%;display:block;font:12px system-ui">'+
    Array.from({length:5},(_,j)=>'<rect x="'+(8+j*32)+'" y="24" width="27" height="27" fill="#b1d9e3" stroke="#146b65"/>').join('')+
    '<rect x="231" y="24" width="27" height="27" fill="#ffdbab" stroke="#146b65"/><g text-anchor="middle" fill="#173b48"><text x="84" y="73">Vatten · 5 cm³</text><text x="84" y="92">≈ 5 g</text><text x="245" y="73">Aluminium</text><text x="245" y="92">1 cm³ · 2,7 g</text></g></svg><figcaption>Varje ruta motsvarar en kubikcentimeter.</figcaption>';
  }
  if(key==='steep'){
   art.innerHTML='<svg viewBox="0 0 310 160" role="img" aria-label="Aluminium och vatten vid samma volym på gemensamma axlar" style="width:100%;display:block;font:12px system-ui"><g fill="none" stroke="#173b48" stroke-width="1.5"><path d="M37 18V133H292"/><path d="M37 133L237 24" stroke="#006757" stroke-width="3"/><path d="M37 133L237 93" stroke="#a04010" stroke-width="3" stroke-dasharray="6 3"/><path d="M137 133V78 M37 78H137 M37 113H137" stroke="#789593" stroke-dasharray="3 3"/></g><g fill="#173b48"><text x="13" y="15">m (g)</text><text x="267" y="151">V (cm³)</text><text x="132" y="148">10</text><text x="20" y="81">27</text><text x="20" y="116">10</text><text x="247" y="25" fill="#006757">Al</text><text x="244" y="96" fill="#a04010">Vatten</text></g></svg><figcaption>Samma axelskalor och 10 cm³ av vardera materialet. Aluminium ger 27 g, vatten cirka 10 g.</figcaption>';
  }
  if(key==='split'){
   art.replaceChildren();
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox','0 0 310 140');svg.setAttribute('role','img');svg.setAttribute('aria-label',phase?'Två bitar med två lika stora kuber vardera':'Fyra lika stora kuber, tre gram per kub');
   for(let j=0;j<4;j++){const x=17+j*50+(phase&&j>=2?65:0),y=24;
    const g=document.createElementNS(svg.namespaceURI,'g');
    g.innerHTML='<path d="M'+x+' '+y+'h36v36h-36z m0 0l9 -9h36l-9 9 m0 36l9 -9v-36" fill="#c7e9ea" stroke="#146b65" stroke-width="1.5"/><text x="'+(x+18)+'" y="82" text-anchor="middle" fill="#173b48" font-size="12">3 g</text>';
    svg.append(g)
   }
   const caption=document.createElement('figcaption');caption.textContent=phase?'Varje bit: 6 g och 2 cm³. Varje liten kub: 1 cm³.':'Hela klossen: 12 g och 4 cm³. Varje liten kub: 1 cm³.';art.append(svg,caption)
  }
  output.append(art);
  let current;
  for(let n=0;n<=phase;n++){
   const section=document.createElement('div');section.className=n===phase?'jf-current-step':'jf-prior-step';
   const label=document.createElement('strong');label.textContent=steps[n][0];section.append(label);
   const p=document.createElement('p');p.append(siMathText(steps[n][1]));section.append(p);
   if(key==='split'&&n===0)section.append(siEquation('12 g / 4 cm³'));
   if(key==='split'&&n===1)section.append(siEquation('6 g / 2 cm³'));
   if(key==='slope'&&n===2)section.append(siEquation('27 g / 10 cm³'),siEquation('ρ = 2,7 g/cm³'));
   if(steps[n][2])section.append(siEquation(steps[n][2]));
   output.append(section);current=section
  }
  if(phase<steps.length-1)control(output,'Nästa steg',()=>{phase++;draw()}).className='jf-primary';
  else control(output,'Pröva själv',()=>exercise(i)).className='jf-primary';
  if(phase)control(output,'Tillbaka',()=>{phase--;draw()});
  control(output,'Visa igen',()=>{phase=0;draw()});
  const focus=newExplanation(current.querySelector('math:last-of-type')||current,phase===steps.length-1?'answer':'text');focusOutput();beginGesture(focus)
 }
 draw()
}

function routeQuestion(e){

 const q=input.value.trim().toLocaleLowerCase('sv-SE');
 if(/\b(prov|facit|veckokoll|examination)\b/i.test(q)||!guides[getIndex()])return;
 const intent=questionIntent(input.value,getIndex(),si);
 if(intent){
  e.preventDefault();e.stopImmediatePropagation();
  const i=intent==='light'?3:intent==='dimensions'?7:intent==='litre'?3:targeted[intent][0];
  if(i!==getIndex()){Fy1Lesson.show(i);last=i;guide.context(i);showHelp();const b=active()?.querySelector('.jf-link');if(b){origin=b;dock(b)}}
  if(intent==='light'||intent==='dimensions')siQuestionHelp(i);
  else if(intent==='litre')litreQuestionHelp();
  else targetedHelp(intent);
  return
 }
 let term;
 if(si&&/ms.*m\/s|m\/s.*ms/.test(q))term='Millisekund';
 else if(si&&/mellanliggande nolla/.test(q))term='Mellanliggande nolla';else if(si&&/sista nollan/.test(q))term='Avslutande nolla';
 else if(!si&&/betyder (rå|rho|ρ)|per kubikcentimeter|massa per volym/.test(q))term='Densitet';
  else if(!si&&/(beräkna|räkna ut|bestämma|får vi|får man) (ut )?(massan|volymen)|varför (multiplicerar|delar).*densitet/.test(q))term='Lösa ut';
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
  if(!si&&term==='Densitet'&&getIndex()===3&&/per kubikcentimeter|massa per volym/.test(q)){lessonHelp(3,'why',0);return}
 clear();face(4);results.replaceChildren();
 const title=document.createElement('strong');title.textContent=c.term;results.append(title);
 const definition=document.createElement('p');definition.textContent=c.definition;results.append(definition);
 const figure=figureFor(c);if(figure)results.append(figure);
 const question=document.createElement('p');question.textContent=c.question;results.append(question);
 const link=document.createElement('button');link.type='button';link.textContent='Visa i lektionen';link.onclick=()=>{const i=c.slide-1;Fy1Lesson.show(i);last=i;guide.context(i);showHelp();const b=active()?.querySelector('.jf-link');if(b){origin=b;dock(b)}lessonHelp(i,'why',0)};results.append(link);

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
 clear();guide.context(i);host.hidden=protectedSlide;startGuide.hidden=protectedSlide;panel.hidden=true;startGuide.setAttribute('aria-expanded','false');launch.textContent='Öppna Jafla – visuell handledning';launch.setAttribute('aria-expanded','false');linkVisibility();
}
new MutationObserver(sync).observe($('#stage'),{subtree:true,attributes:true,attributeFilter:['aria-hidden']});
document.querySelectorAll('.slide').forEach(el=>el.addEventListener('lesson:reset',()=>{dock();origin=null;tidy();document.querySelectorAll('.jf-link').forEach(x=>x.hidden=true);panel.hidden=true;startGuide.setAttribute('aria-expanded','false');launch.textContent='Öppna Jafla – visuell handledning';launch.setAttribute('aria-expanded','false');input.value='';input.dispatchEvent(new Event('input'));linkVisibility()}));sync();
})();
