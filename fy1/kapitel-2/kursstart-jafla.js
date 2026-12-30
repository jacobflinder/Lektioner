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
C(6,'Storhet','ℓ','Något som kan mätas, exempelvis längd.','Vilken del av ℓ = 3 m är storhetsbeteckningen?',['storhetsbeteckning']),
C(6,'Mätetal','','Talet i ett mätvärde.','Vilket är mätetalet i 3 m?',['mätvärde']),
C(6,'Enhet','','Det mått som mätetalet anges i.','Vilken är enheten i 3 m?'),
C(8,'Area','A','Storleken på en yta.','Varför används två längdfaktorer?',['cm2','m²','kvadratcentimeter']),
C(8,'Kubikenhet','','En längdenhet i tre riktningar.','Varför blir det tre faktorer tio?',['omvandlingsfaktor','kubikenhet'])
]:[
C(1,'Massa','m','Mängden massa i ett föremål, mäts i kg eller g.','Vad säger massan om densiteten om volymen är lika?',['vikt']),
C(2,'Enhetsomvandling','3,6','Från m/s till km/h multipliceras med 3,6, tillbaka delas med 3,6.','Hur många meter går man på en timme vid 1 m/s?',['km/h','3,6','medelhastighet']),
C(3,'Nano','n','En miljarddel, 10 upphöjt till −9.','Vad betyder ns?',['ns']),
C(4,'Densitet','ρ','Massa per volymenhet. ρ = m/V.','Vad betyder 2,7 g/cm³?',['rho','rå','ρ','per','kvot']),
C(5,'Densitetens enheter','','1 g/cm³ = 1 kg/dm³ = 1 000 kg/m³.','Varför ändras inte densiteten när enheten byts?',['g/cm³','g/cm3','kg/dm3','kg/m3','kg/m³','omvandling']),
C(6,'Lösa ut','','Gör samma operation i båda leden för att få den sökta storheten ensam.','Vilken operation gör att m blir ensam i ρ = m/V?',['sökt storhet','massa','volym']),
C(7,'Proportionalitet','','En rät linje genom origo visar ett konstant förhållande.','Varför är en taxi med startavgift inte proportionell?',['origo','y=kx']),
C(8,'Lutning','Δm/ΔV','Ändringen i massa delad med ändringen i volym.','Varför delar jag 27 med 10?',['lutning','delta','Δm','ΔV','axlar','mätpunkt']),
C(8,'Idealmodell','','En modell av ett förenklat samband. Verkliga mätpunkter kan avvika.','Vad kan göra att mätpunkter hamnar utanför linjen?'),
C(9,'Mätning','','Bestäm en storhet med ett mätinstrument.','Varför nollställer vi vågen?',['nollställning']),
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
const $=s=>document.querySelector(s), getIndex=()=>Number($('#jump').value);
const host=document.createElement('aside');host.id='fy1-kursstart-jafla';host.dataset.focusExclude='';
host.style.cssText='max-width:45rem;margin:12px auto;padding:10px;border:1px solid #aac2c6;border-radius:12px;background:#f4faf9;color:#173b48';
const launch=document.createElement('button');launch.textContent='Öppna Jafla'; const panel=document.createElement('div');panel.hidden=true;host.append(launch,panel);$('#stage').before(host);
const avatar=document.createElement('img');avatar.width=84;avatar.height=84;avatar.alt='Jafla';avatar.style.cssText='object-fit:contain;display:block';panel.append(avatar);
const face=n=>{avatar.src='../../../jafla/avatar/pose-'+n+'.jpg'};face(4);
const nav=document.createElement('nav');nav.setAttribute('aria-label','Välj hjälp');nav.style.cssText='display:flex;flex-wrap:wrap;gap:6px';panel.append(nav);
const output=document.createElement('div');output.setAttribute('aria-live','polite');panel.append(output);let mark=null,stage=0;
const clear=()=>{if(mark){mark.style.outline=mark.dataset.jaflaOutline||'';delete mark.dataset.jaflaOutline;mark=null}output.replaceChildren();stage=0};
const active=()=>document.querySelector('.slide.active');
const target=()=>{const i=getIndex();const sel=si?(i===3?'.light-route':i===7?'#dimension-model':i===1||i===2?'.side':'.body-copy'):(i===7?'#density-model':i===0||i===3||i===8?'.side':'.body-copy');return active()?.querySelector(sel)};
function point(selector){if(!guides[getIndex()])return;const t=selector?active()?.querySelector(selector):target();if(!t)return;if(mark!==t){clear();mark=t;t.dataset.jaflaOutline=t.style.outline;t.style.outline='3px solid #08788b';}face(5);output.textContent='👉 '+guides[getIndex()][0];}
function display(i,mode){if(!guides[i]||i!==getIndex())return;output.replaceChildren();face(mode==='practice'?6:4);const g=guides[i];output.textContent=mode==='practice'?g[2]:mode==='why'||mode==='summary'?g[1]:g[0];}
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
const guide=JaflaLocalGuide.mount({host:panel,kind:si?'si':'density',rows,concepts,figureFor,getIndex,request:i=>{Fy1Lesson.show(i);last=i;clear();guide.context(i);host.hidden=false;panel.hidden=false},display,openLesson:()=>active()?.scrollIntoView(),face,ready:()=>!!guides[getIndex()]});
function btn(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;nav.append(b);return b}
for(const [label,k,n] of [['Jag fattar inte',0,3],['Jag fattar fortfarande inte',0,5],['Kan du sammanfatta?',1,4],['Förklara varför',1,5],['Visa ett enklare exempel',0,3],['Visa ett ännu enklare exempel',0,3],['Vad behöver jag kunna?',0,4],['Ge mig en uppgift',2,6],['Testa om jag förstått',2,2],['Utmana mig mer',2,6]])btn(label,()=>{clear();face(n);output.textContent=guides[getIndex()]?.[k]||''});
btn('Visa var jag ska titta',()=>point());
btn('Visa mig steg för steg med en figur',()=>{
 const i=getIndex(),g=guides[i];if(!g)return;
 const sequence=si&&i===3?[
 ['.light-route','Vad är det sökta avståndet?','Sträckan mellan sändare och mottagare.'],
 ['.question math:first-of-type','Vad betyder milli i ms?','Tidsvärdet multipliceras med 10⁻³.'],
 ['.question math:nth-of-type(2)','Vad betyder stora M i Mm/s?','Hastighetsvärdet multipliceras med 10⁶.'],
 ['.body-copy > math, .body-copy .calculation, .body-copy','Vilka enheter tar ut varandra?','Vid s = vt multipliceras m/s med s. Meter återstår. Använd Visa nästa steg för originalets hela lösning.']
 ]:si&&i===7?[
 ['#dimension-model [data-shape="length"]','Hur många centimeter ryms längs en kant?','Tio. Välj längd i modellen.'],
 ['#dimension-model [data-shape="area"]','Hur många rader innehåller en kvadrat?','Tio rader med tio rutor. Välj area.'],
 ['#dimension-model [data-shape="volume"]','Hur många lager behövs i kuben?','Tio lager. Välj volym och dra lagerväljaren.']
 ]:!si&&i===7?[
 ['#density-volume','Förutsäg massan vid tio kubikcentimeter.','Pröva i modellen och byt sedan till tjugo.'],
 ['#density-model svg','Vilka två ändringar behöver vi?','Jämför de två punkterna och följ den streckade triangeln.'],
 ['#density-result','Vad är kvoten mellan ändringarna?','Dela massaändringen med volymändringen. Enheten blir g/cm³.']
 ]:[[null,g[0],g[1]]];
 let k=0,answer=false;
 function render(){point(sequence[k][0]);output.replaceChildren();let t=document.createElement('p');t.textContent=sequence[k][answer?2:1];output.append(t);face(answer?4:5);
 const next=document.createElement('button');next.textContent=answer?(k===sequence.length-1?'Pröva själv':'Nästa steg'):'Visa varför';
 next.onclick=()=>{if(!answer){answer=true;render()}else if(++k<sequence.length){answer=false;render()}else{clear();face(6);output.textContent=g[2]}};output.append(next);
 const back=document.createElement('button');back.textContent='Tillbaka';back.disabled=k===0;back.onclick=()=>{k--;answer=false;render()};output.append(back);
 const again=document.createElement('button');again.textContent='Visa igen';again.onclick=()=>{k=0;answer=false;render()};output.append(again)}
 render();
});
btn('Hoppa över / stäng stöd',clear);
launch.onclick=()=>{panel.hidden=!panel.hidden;launch.textContent=panel.hidden?'Öppna Jafla':'Stäng Jafla';if(panel.hidden)clear();else face(4)};
const input=panel.querySelector('#jafla-free-question');
const ask=panel.querySelector('.jafla-query-controls button');
function disambiguate(e){if(!si||!['m','M','ms','m/s','Mm/s'].includes(input.value.trim()))return;
 e.preventDefault();e.stopImmediatePropagation();const value=input.value.trim();
 clear();face(4);output.textContent=value==='m'?'m kan vara meter eller prefixet milli. Se vilken enhet det står intill.':value==='M'?'Stora M är mega, faktorn 10⁶.':value==='ms'?'ms är millisekund, 10⁻³ s.':value==='m/s'?'m/s är meter per sekund.':'Mm/s betyder megameter per sekund, 10⁶ m/s.';
}
ask.addEventListener('click',disambiguate,true);input.addEventListener('keydown',e=>{if(e.key==='Enter')disambiguate(e)},true);
let last=-1;function sync(){let i=getIndex();if(i===last)return;last=i;clear();guide.context(i);host.hidden=!guides[i];panel.hidden=true;launch.textContent='Öppna Jafla';}
new MutationObserver(sync).observe($('#stage'),{subtree:true,attributes:true,attributeFilter:['aria-hidden']});
document.querySelectorAll('.slide').forEach(el=>el.addEventListener('lesson:reset',clear));sync();
})();
