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
const pointer=document.createElement('span');pointer.innerHTML=`<svg style="width:64px;height:58px" aria-hidden="true" viewBox="0 0 84 76">
      <path d="M3 76Q3 49 24 48H43Q59 48 62 76" fill="#22222b"/>
      <path d="M19 50L30 76M46 50L36 76" stroke="#f8ce54" stroke-width="4"/>
      <path d="M19 50L30 76M46 50L36 76" stroke="#2658a0" stroke-width="2"/>
      <g class="jv-head">
        <path d="M13 25C10 -2 52 -6 52 24Q59 24 52 34Q50 53 34 53Q17 53 14 35Q6 24 13 25" stroke="#743f30" stroke-width="1.5" fill="#f3b07f"/>
        <path d="M15 31Q20 41 24 36Q35 31 44 36Q48 39 51 31Q50 53 34 53Q16 53 15 31" fill="#624035"/>
        <path d="M18 19Q23 15 29 18M37 18Q44 14 49 17" stroke="#633728" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M15 22H31Q32 33 23 32Q15 32 15 22M36 22H52Q52 32 44 32Q36 32 36 22" fill="#fff5e3" stroke="#201e23" stroke-width="2.5"/>
        <path d="M31 24Q34 22 36 24M34 27L36 31L32 32" stroke="#422b22" fill="none" stroke-width="1.8"/>
        <g class="jv-eyes" fill="#33221f"><circle cx="24" cy="27" r="3"/><circle cx="44" cy="27" r="3"/></g>
        <path class="jv-smile" d="M25 38Q34 42 44 37Q35 53 25 38" fill="white" stroke="#f3b07f" stroke-width="1.6"/>
      </g>
      <g class="jv-arm" stroke="#803e25" stroke-width="1.4" fill="#f3b07f">
        <path d="M49 60Q59 76 72 61L78 25L67 24L61 49L56 51Z"/>
        <path d="M67 28Q63 23 63 17Q64 14 68 18V5Q70 0 73 5V15Q81 14 81 20L78 28Z"/>
        <path d="M46 51L54 46Q61 45 64 54L55 66Q46 65 46 51" fill="#24232a" stroke="#24232a"/>
      </g>
    </svg>`;pointer.setAttribute('aria-hidden','true');pointer.style.cssText='position:fixed;pointer-events:none;z-index:20;color:#086c7b;font-size:30px;line-height:1;display:none';document.body.append(pointer);
function positionPointer(){if(!mark||!mark.isConnected||panel.hidden||host.hidden){pointer.style.display='none';return}const r=mark.getBoundingClientRect();const room=r.left>=68&&r.top>=0&&r.top<innerHeight-58;pointer.style.display=room?'block':'none';if(room){pointer.style.left=(r.left-67)+'px';pointer.style.top=Math.max(0,r.top)+'px'}}
addEventListener('resize',positionPointer);addEventListener('scroll',positionPointer,true);
const clear=()=>{if(mark){mark.style.outline=mark.dataset.jaflaOutline||'';mark.style.stroke=mark.dataset.jaflaStroke||'';delete mark.dataset.jaflaOutline;delete mark.dataset.jaflaStroke;mark=null}output.replaceChildren();pointer.style.display='none'};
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
function display(i,mode){if(!guides[i]||i!==getIndex())return;clear();face(mode==='practice'?6:4);const g=guides[i];if(mode==='practice'){exercise(i);return}output.textContent=mode==='why'?g[1]:mode==='summary'?activities[i][0]:g[0];}
const rows=data.pages.map((p,i)=>({title:p.title,body:(p.body||'').replace(/<[^>]*>/g,' '),protected:!guides[i]}));
function figureFor(c){
 const fig=document.createElement('figure');fig.style.margin='8px 0';
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 300 90');svg.setAttribute('role','img');svg.setAttribute('aria-label','Begrepp: '+c.term);svg.style.cssText='max-width:100%;height:auto';
 const t=(x,y,label)=>{const a=document.createElementNS(svg.namespaceURI,'text');a.setAttribute('x',x);a.setAttribute('y',y);a.setAttribute('font-size','14');a.setAttribute('fill','#173b48');a.textContent=label;svg.append(a)};
 if(si&&c.slide===8){svg.innerHTML='<path d="M24 64H84V4H24Z M104 64h60V24h-60Z M104 24l25 -20h60v40l-25 20 M164 24l25 -20" fill="#def0ed" stroke="#146b7b"/>';t(22,84,'Yta');t(104,84,'Volym');}
 else if(!si&&c.slide===4){svg.innerHTML='<rect x="20" y="12" width="56" height="56" fill="#d5e9f4" stroke="#146b7b"/><rect x="170" y="12" width="56" height="56" fill="#dedede" stroke="#146b7b"/>';t(16,85,'Vatten: 1 g');t(150,85,'Aluminium: 2,7 g');}
 else if(!si&&c.slide===8){svg.innerHTML='<path d="M25 5V75H280M25 75L235 15M95 55H165V35" stroke="#146b7b" fill="none" stroke-width="2"/>';t(0,12,'m');t(280,85,'V');t(115,72,'ΔV');t(169,50,'Δm');}
 else return undefined;
 fig.append(svg);return fig;
}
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
const guide=JaflaLocalGuide.mount({host:panel,kind:si?'si':'density',rows,concepts,figureFor,getIndex,request:i=>{Fy1Lesson.show(i);last=i;clear();guide.context(i);host.hidden=false;panel.hidden=false;launch.textContent='Stäng Jafla – visuell handledning';launch.setAttribute('aria-expanded','true')},display,openLesson:()=>active()?.scrollIntoView(),face,ready:()=>!!guides[getIndex()]});
// Komplettera gemensamma begreppssvar med lokalt granskade motiveringssteg.
const results=panel.querySelector('.jafla-query-results');
new MutationObserver(()=>{
 const title=results.querySelector(':scope > strong');
 if(!title||results.querySelector('[data-reasoning]'))return;
 const concept=concepts.find(c=>c.term===title.textContent),r=reasoning[(concept?.slide||0)-1];
 if(!r)return;
 const box=document.createElement('details');box.dataset.reasoning='';
 const summary=document.createElement('summary');summary.textContent='Förklara steg för steg';box.append(summary);
 const list=document.createElement('ol');for(const line of [concept.definition,r[0]]){const li=document.createElement('li');li.textContent=line;list.append(li)}box.append(list);
 const check=document.createElement('details'),label=document.createElement('summary');label.textContent='Pröva en vanlig tolkning';check.append(label);
 const prompt=document.createElement('p');prompt.textContent=r[1]+' Stämmer det? Förklara varför.';check.append(prompt);
 const answer=document.createElement('details'),a=document.createElement('summary');a.textContent='Jämför med förklaringen';answer.append(a);const correction=document.createElement('p');correction.textContent=r[2];answer.append(correction);check.append(answer);box.append(check);results.append(box);
}).observe(results,{childList:true});
function btn(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;nav.append(b);return b}
for(const [label,k,n] of [['Jag fattar inte',0,3],['Jag fattar fortfarande inte',2,5],['Kan du sammanfatta?',0,4],['Visa ett enklare exempel',1,3],['Visa ett ännu enklare exempel',2,3],['Vad behöver jag kunna?',3,4]])btn(label,()=>{clear();face(n);output.textContent=activities[getIndex()]?.[k]||''});
btn('Förklara varför',()=>display(getIndex(),'why'));
btn('Ge mig en uppgift',()=>exercise(getIndex()));
btn('Testa om jag förstått',()=>exercise(getIndex()));
btn('Utmana mig mer',()=>exercise(getIndex(),true));
btn('Visa var jag ska titta',()=>point());
btn('Visa mig steg för steg med en figur',()=>{
 const i=getIndex(),g=guides[i];if(!g)return;
 const sequence=si&&i===3?[
 ['[data-light-anchor="distance"]','Vad är det sökta avståndet?','Sträckan mellan sändare och mottagare.'],
 ['[data-light-anchor="time"]','Vad betyder milli i ms?','Tidsvärdet multipliceras med 10⁻³.'],
 ['[data-light-anchor="speed"]','Vad betyder stora M i Mm/s?','Hastighetsvärdet multipliceras med 10⁶.'],
 ['[data-light-anchor="units"]','Vilka enheter tar ut varandra?','Vid s = vt multipliceras m/s med s. Meter återstår.']
 ]:si&&i===7?[
 ['#dimension-model [data-shape="length"]','Hur många centimeter ryms längs en kant?','Tio. Välj längd i modellen.'],
 ['#dimension-model [data-shape="area"]','Hur många rader innehåller en kvadrat?','Tio rader med tio rutor. Välj area.'],
 ['#dimension-model [data-shape="volume"]','Hur många lager behövs i kuben?','Tio lager. Välj volym och dra lagerväljaren.']
 ]:!si&&i===7?[
 ['#density-volume','Förutsäg massan vid tio kubikcentimeter.','Pröva i modellen och välj sedan tjugo.'],
 ['[data-delta-v]','Vilken ändring ser du vågrätt?','Volymen ökar från 10 till 20 cm³.'],
 ['[data-delta-m]','Vilken ändring ser du lodrätt?','Massan ökar från 27 till 54 g.'],
 ['#density-result','Vad är kvoten mellan ändringarna?','Dela massaändringen med volymändringen. Enheten blir g/cm³.']
 ]:[[null,g[0],g[1]]];
 if(si&&i===3){
  const slide=active(),q=slide?.querySelectorAll('.question math');
  const distance=slide?.querySelector('.light-route path[d^="M102 143"]');if(distance)distance.setAttribute('data-light-anchor','distance');
  const prefix=(el,text,key)=>{if(!el)return;const ns='http://www.w3.org/1998/Math/MathML',row=document.createElementNS(ns,'mrow'),a=document.createElementNS(ns,'mi'),b=document.createElementNS(ns,'mi');a.setAttribute('mathvariant','normal');b.setAttribute('mathvariant','normal');a.textContent=text[0];b.textContent=text.slice(1);a.setAttribute('data-light-anchor',key);row.append(a,b);el.replaceWith(row)};
  prefix(q?.[0]?.querySelector('mi[mathvariant="normal"]'),'ms','time');
  prefix(q?.[1]?.querySelector('mi[mathvariant="normal"]'),'Mm','speed');
  if(slide&&!slide.querySelector('#light-unit-guide')){
   const source=slide.querySelector('.step p math');
   if(source){const hint=document.createElement('p');hint.id='light-unit-guide';hint.hidden=true;const math=source.cloneNode(true);math.setAttribute('data-light-anchor','units');hint.append(math);slide.querySelector('.light-route').after(hint)}
  }
  slide?.querySelectorAll('.step .calculation .si-math').forEach(e=>e.style.removeProperty('display'));
 }
 let k=0,answer=false;
 function demonstrate(){
  if(si&&i===3){const slides=active()?.querySelectorAll('.step');if(slides&&k>=1){slides[0]?.classList.add('open');const equations=slides[0]?.querySelectorAll('.si-math');if(equations?.[1])equations[1].style.display=k===1?'none':'';if(k===3){slides[1]?.classList.add('open');const hint=active()?.querySelector('#light-unit-guide');if(hint)hint.hidden=true;}}}
  if(si&&i===7){const b=active()?.querySelector(sequence[k][0]);b?.click();if(k===2){const slider=active()?.querySelector('#dimension-layers input');if(slider){slider.closest('details').open=true;slider.value='10';slider.dispatchEvent(new Event('input',{bubbles:true}))}}}
  if(!si&&i===7){
   const model=active()?.querySelector('#density-model');if(!model)return;
   if(k===0){const input=model.querySelector('input');input.value='10';input.dispatchEvent(new Event('input',{bubbles:true}));if(model.querySelector('#density-point').hasAttribute('hidden'))model.querySelector('#density-reveal').click();}
   if(k===1){const input=model.querySelector('input');input.value='20';input.dispatchEvent(new Event('input',{bubbles:true}));if(model.querySelector('#density-point').hasAttribute('hidden'))model.querySelector('#density-reveal').click();}
  }
 }

 function render(){
 if(si&&i===3){const hint=active()?.querySelector('#light-unit-guide');if(hint)hint.hidden=k!==3||answer;}

 if(!si&&i===7&&k>0){const m=active()?.querySelector('#density-model');if(m&&m.querySelector('#density-point').hasAttribute('hidden')){m.querySelector('#density-material').value='aluminum';m.querySelector('#density-material').dispatchEvent(new Event('change'));m.querySelector('#density-volume').value='20';m.querySelector('#density-volume').dispatchEvent(new Event('input'));m.querySelector('#density-reveal').click()}}
 point(sequence[k][0]);output.replaceChildren();let t=document.createElement('p');t.textContent=sequence[k][answer?2:1];output.append(t);face(answer?4:5);
 const next=document.createElement('button');next.textContent=answer?(k===sequence.length-1?'Pröva själv':'Nästa steg'):'Visa varför';
 next.onclick=()=>{if(!answer){answer=true;demonstrate();render()}else if(++k<sequence.length){answer=false;render()}else{clear();face(6);output.textContent=g[2]}};output.append(next);
 const back=document.createElement('button');back.textContent='Tillbaka';back.disabled=k===0;back.onclick=()=>{k--;answer=false;render()};output.append(back);
 const again=document.createElement('button');again.textContent='Visa igen';again.onclick=()=>{k=0;answer=false;if(si&&i===3){active()?.querySelectorAll('.step').forEach(e=>e.classList.remove('open'));active()?.querySelectorAll('.si-math').forEach(e=>e.style.removeProperty('display'))}render()};output.append(again)}
 render();
});
btn('Hoppa över / stäng stöd',clear);
document.addEventListener('click',e=>{if(e.target.closest('button[data-jafla-source-help]')&&!panel.hidden){panel.hidden=true;launch.textContent='Öppna Jafla – visuell handledning';launch.setAttribute('aria-expanded','false');clear()}},true);
launch.onclick=()=>{const other=document.querySelector('[data-jafla-source-dialog]:not([hidden])');if(other)document.querySelector('button[data-jafla-source-help]')?.click();panel.hidden=!panel.hidden;launch.textContent=panel.hidden?'Öppna Jafla – visuell handledning':'Stäng Jafla – visuell handledning';launch.setAttribute('aria-expanded',String(!panel.hidden));if(panel.hidden)clear();else face(4)};
const input=panel.querySelector('#jafla-free-question');
const ask=panel.querySelector('.jafla-query-controls button');
const responsive=document.createElement('style');responsive.textContent='html[data-fy1-protected] [data-jafla-source-help],html[data-fy1-protected] [data-jafla-source-status],html[data-fy1-protected] [data-jafla-source-dialog]{display:none!important} #fy1-kursstart-jafla *{min-width:0;box-sizing:border-box} #fy1-kursstart-jafla button{max-width:100%;white-space:normal;overflow-wrap:anywhere} #fy1-kursstart-jafla input,#fy1-kursstart-jafla select{max-width:100%} #fy1-kursstart-jafla .jafla-query-controls{flex-wrap:wrap;max-width:100%} #fy1-kursstart-jafla .jafla-query-controls input{width:min(100%,20rem)}';host.append(responsive);
function disambiguate(e){if(!si||!['m','M','ms','m/s','Mm/s'].includes(input.value.trim()))return;
 e.preventDefault();e.stopImmediatePropagation();const value=input.value.trim();
 clear();face(4);output.textContent=value==='m'?'m kan vara meter eller prefixet milli. Se vilken enhet det står intill.':value==='M'?'Stora M är mega, faktorn 10⁶.':value==='ms'?'ms är millisekund, 10⁻³ s.':value==='m/s'?'m/s är meter per sekund.':'Mm/s betyder megameter per sekund, 10⁶ m/s.';
}
// Vanliga hela frågor får en uttrycklig begreppskoppling.

function routeQuestion(e){

 const q=input.value.trim().toLocaleLowerCase('sv-SE');
 let term;
 if(si&&/ms.*m\/s|m\/s.*ms/.test(q))term='Millisekund';
 else if(si&&/sista nollan|mellanliggande nolla/.test(q))term='Avslutande nolla';
 else if(!si&&/betyder (rå|rho|ρ)/.test(q))term='Densitet';
 else if(!si&&/tyngst.*densitet|densitet.*tyngst/.test(q))term='Densitet';
 else if(!si&&/delar.*27.*10/.test(q))term='Lutning';
 else if(/varför blir.*tusen/.test(q)){
  if(getIndex()===7)term=si?'Kubikenhet':'Lutning';
  else if(!si&&getIndex()===4)term='Densitetens enheter';
  else {e.preventDefault();e.stopImmediatePropagation();clear();face(4);output.textContent='Menar du prefixet kilo, kubens lager eller ett byte av densitetsenhet? Välj ett begrepp i listan.';return}
 }
 if(!term)return;
 e.preventDefault();e.stopImmediatePropagation();
 const c=concepts.find(x=>x.term===term);if(!c)return;
 clear();face(4);results.replaceChildren();
 const title=document.createElement('strong');title.textContent=c.term;results.append(title);
 const definition=document.createElement('p');definition.textContent=c.definition;results.append(definition);
 const figure=figureFor(c);if(figure)results.append(figure);
 const question=document.createElement('p');question.textContent=c.question;results.append(question);
 const link=document.createElement('button');link.type='button';link.textContent='Visa i lektionen';link.onclick=()=>{Fy1Lesson.show(c.slide-1);active()?.scrollIntoView()};results.append(link);

}
ask.addEventListener('click',routeQuestion,true);
input.addEventListener('keydown',e=>{if(e.key==='Enter')routeQuestion(e)},true);
input.addEventListener('input',()=>face(1));ask.addEventListener('click',disambiguate,true);input.addEventListener('keydown',e=>{if(e.key==='Enter')disambiguate(e)},true);
function sync(){let i=getIndex();if(i===last)return;last=i;
 const protectedSlide=!guides[i];
 if(protectedSlide){
  document.querySelectorAll('[data-jafla-source-dialog]:not([hidden])').forEach(()=>document.querySelector('[data-jafla-source-help]')?.click());
  document.documentElement.dataset.fy1Protected='';
 }else delete document.documentElement.dataset.fy1Protected;
 clear();guide.context(i);host.hidden=protectedSlide;panel.hidden=true;launch.textContent='Öppna Jafla – visuell handledning';launch.setAttribute('aria-expanded','false');
}
new MutationObserver(sync).observe($('#stage'),{subtree:true,attributes:true,attributeFilter:['aria-hidden']});
document.querySelectorAll('.slide').forEach(el=>el.addEventListener('lesson:reset',()=>{clear();panel.hidden=true;launch.textContent='Öppna Jafla – visuell handledning';launch.setAttribute('aria-expanded','false');input.value='';input.dispatchEvent(new Event('input'))}));sync();
})();
