/* Granskade lokala förklaringar för Fy1 v2–8. Ingen nätverksåtkomst eller elevdata.
 * Koppla varje fråga till det befintliga ämnesinnehållet och konkreta led. */
(function(root){
'use strict';
const cards={
 nuclear:[
 [4,'Varför ökar atomnumret vid beta minus?',/beta minus|atomnumr.*(okar|stiger)|negativ.*(lamnar|karnan)/,'Laddningen vid beta minus',[
 'En neutron omvandlas till en proton. Följ kärnan: antalet nukleoner är oförändrat.',
 'En elektron och en elektronantineutrino lämnar kärnan. Atomen har fått en proton till.',
 'Laddningen bevaras: 0 = 1 − 1. Atomnumret ökar med ett.']],
 [7,'Varför är partikeln en neutron?',/okand partikel|partikeln.*neutron|varfor.*proton.*neutron/,'Bestäm den okända partikeln',[
 'Räkna nukleoner före och efter. Aluminium-27 och helium-4 ger tillsammans 31.',
 'Fosfor-30 har 30 nukleoner. Partikeln har därför masstalet 1.',
 'Laddningen före är 13 + 2 = 15. Fosfor har atomnummer 15. Partikelns laddning är noll, alltså en neutron.']],
 [9,'Varför tar vi bort en elektron?',/elektron.*(massa|bort)|bort.*elektron|atom.*karnmassa/,'Atomens massa och kärnans massa',[
 'Tabellvärdet för den neutrala deuteriumatomen omfattar även en elektron.',
 'I kärnan finns en proton och en neutron. Jämför samma partiklar på båda sidor.',
 'Dra bort elektronmassan från atommassan enligt lektionens metod. Skillnaden mellan fria nukleonernas massa och kärnmassan ger massdefekten.']]
 ],
 decay:[
 [2,'Gjorde vi fel om 13 tärningar blev kvar?',/13.*(kvar|tarning)|tarning.*(fel|halv)|exakt halften/,'Slump och förväntat värde',['Börja med 20 tärningar. Varje tärning har sannolikheten en halv att bli kvar.','Tio är det förväntade antalet, men ett enskilt kast kan ge exempelvis 13 kvar.','Vid nästa kast har de kvarvarande 13 samma sannolikhet var. Det är den kvarvarande mängden vi utgår från.']],
 [6,'Vad betyder trean i exponenten?',/trean.*exponent|exponent.*tre|18 min.*6 min/,'Tre halveringstider',['18 minuter består av tre intervall på 6 minuter.','2 400 → 1 200 → 600 → 300. Halvera det antal som fortfarande finns kvar vid varje steg.','Efter tre halveringstider finns 300 kärnor kvar.']],
 [5,'Varför halveras också aktiviteten?',/aktivitet.*(halver|fjardedel|samma)|halver.*aktivitet/,'Antal och aktivitet',['N är antal kvarvarande radioaktiva kärnor. A mäter sönderfall per sekund.','För samma nuklid är sönderfallskonstanten lika hela tiden. A = λN.','När N halveras halveras också den förväntade aktiviteten.']]
 ],
 materia:[[6,'Betyder 50 Bq att vi hör 50 klick varje sekund?',/bq.*(klick|puls)|klick.*bq|aktivitet.*(detektor|klick)/,'Källa och detektor',['50 Bq betyder i genomsnitt 50 sönderfall per sekund i källan.','Strålningen måste nå röret och registreras där. En skärm eller avstånd kan påverka hur många pulser som registreras.','Jämför lika långa mättider. Färre pulser kan därför uppstå även om källans aktivitet är oförändrad.']]],
 dos:[[5,'Varför delar vi med massan?',/delar.*massa|absorberad.*(massa|dubbelt)/,'Energi per kilogram',['Absorberad dos mäter hur mycket energi varje kilogram absorberar.','Om 2 J fördelas jämnt över 1 kg blir dosen 2 Gy. Fördelas samma energi över 2 kg blir det 1 Gy.','D = E/m. En gray är en joule per kilogram.']],[7,'Hur vet jag vilken dos det är när båda står i Sv?',/bada.*sv|sievert.*skillnad|effektiv.*ekvivalent|ekvivalent.*effektiv/,'Två doser med samma enhet',['Ekvivalent dos viktar absorberad dos efter strålslag.','Effektiv dos tar också hänsyn till vilka vävnader som bestrålats och summerar deras viktade bidrag.','Läs vad storheten avser och vilken viktning som gjorts. Båda kan anges i Sv.']]],
 fusion:[[4,'Hur kan kedjan vara oförändrad?',/kedj.*(oforandrad|stabil|lika manga)|flera neutron.*(klyv|kedj)/,'Kedja i medeltal',['Följ en neutron från klyvningen. Den kan ge en ny klyvning eller lämna processen utan en ny klyvning.','Räkna klyvningarna i nästa generation. Antalet utsända neutroner är en annan storhet.','Om varje klyvning i genomsnitt ger en ny klyvning blir antalet klyvningar i medeltal oförändrat.']],[8,'Varför blir massdefekten negativ i min beräkning?',/massdefekt.*negativ|negativ.*massdefekt/,'Masskillnad och frigjord energi',['Skriv massorna före reaktionen i en rad och massorna efter i en annan.','För det energiavgivande exemplet är massan före större än massan efter. Kontrollera elektronbalansen enligt exemplet.','Beräkna Δm som massa före minus massa efter. Multiplicera därefter med c².']]],
 medical:[[6,'Varför vet vi inte exakt var det hände vid PET?',/pet.*(exakt|linje|plats)|exakt.*(hande|punkt|plats)|tva.*traff.*(plats|punkt)/,'PET och möjliga platser',['Två nästan samtidiga träffar på motsatta sidor ger en möjlig linje genom kroppen.','Markera två olika platser längs linjen. Båda kan ge samma träffpar i denna modell.','Många händelser längs olika linjer bidrar till att bygga upp bilden.']]],
 matnoggrannhet:[[3,'Varför är ena punkten tom?',/tom.*punkt|punkt.*tom|16[ ,.]*50|16[ ,.]*49/,'Avrundningens gränser',['Hanteln är märkt 16 kg avrundat till hela kilogram.','15,50 kg avrundas till 16 kg. 16,49 kg gör det också.','16,50 kg avrundas till 17 kg. Därför är den övre punkten öppen och ingår inte.']]],
 'storheter-och-enheter':[[5,'Hur märker jag att jag vänt på divisionen?',/vant.*division|fel.*enhet|division.*enhet/,'Kontrollera kvotens enhet',['Söker vi hastighet vill vi ha meter per sekund.','1,2 m på 0,40 s ger 3 m/s när vi dividerar sträckan med tiden.','Om vi byter plats på dem får vi sekunder per meter. Rätt enhet är en kontroll, men vi måste också kontrollera beräkningen.']]],
 hastighet:[[1,'Varför multiplicerar vi från m/s till km/h?',/m s.*(km h|kilometer per timme)|meter per sekund.*(km h|kilometer per timme)|multiplicer.*3[ ,.]*6/,'Omvandla till kilometer per timme',['Utgå från 10 meter på en sekund. På 3 600 sekunder blir sträckan 36 000 meter vid samma fart.','36 000 meter är 36 kilometer. En timme är 3 600 sekunder.','Från m/s till km/h multiplicerar vi med 3 600 och dividerar med 1 000, alltså multiplicerar vi med 3,6.']],[1,'Varför delar vi med 3,6 när vi går från km/h till m/s?',/3[ ,.]*6|km.*(m s|meter per sekund)|kilometer.*meter per sekund/,'Omvandla hastigheten',['Tänk att du kör 36 km på en timme. Det är 36 000 meter på 3 600 sekunder.','Vid jämn fart hinner du 10 meter på en sekund.','Från km/h till m/s multiplicerar vi med 1 000 och dividerar med 3 600. Det är att dividera med 3,6. För motsatt riktning multiplicerar vi med 3,6.']],[2,'Varför blir det både 7 och 5 meter?',/7.*5.*meter|stracka.*forflyttning|forflyttning.*stracka/,'Sträcka och förflyttning',['Följ vägen: först 3 m och sedan 4 m. Sträckan är 7 m.','Dra en pil från start till mål. Det är förflyttningen.','Pythagoras ger pilens belopp 5 m. Förflyttningen har också en riktning.']]],
 's-t-graf':[[2,'Står jag vid noll när linjen är vågrät?',/vagrat|horisontell.*(graf|linje)|stilla.*noll/,'Läge och lutning',['Läs höjden på grafen. Om den är 0,4 m står eleven 0,4 m från nolläget.','Följ linjen åt höger. Tiden går men läget ändras inte.','Lutningen är noll, så hastigheten är noll. Läget behöver inte vara noll.']],[4,'Vad är skillnaden mellan tangent och sekant?',/tangent.*sekant|ogonblick.*medel|sekant.*tangent/,'Momentan hastighet',['En sekant förbinder två punkter. Lutningen visar medelhastigheten under intervallet.','En tangent följer kurvans riktning vid en enda tidpunkt.','Tangentens lutning ger momentan hastighet där.']]],
 acceleration:[[5,'Är hastigheten negativ när jag bromsar?',/broms|negativ.*hastighet/,'Hastighetens och accelerationens tecken',['Välj rörelseriktningen som positiv. Föremålet går från +12 till +4 m/s.','Hastighetsändringen är 4 − 12 = −8 m/s. Rörelsen är fortfarande åt positivt håll.','Dela ändringen med den tid som gått för att få acceleration i m/s². Accelerationen är negativ.']]],
 'v-t-och-a-t-grafer':[[4,'Varför blir det meter av en area?',/area.*meter|meter.*area|area.*enhet/,'Area under hastighetsgrafen',['Markera 3 m/s på höjden och 10 s längs tidsaxeln.','Arean är höjd gånger bredd: 3 m/s · 10 s = 30 m.','Sekunderna förkortas bort. Arean under v–t-grafen ger förflyttningen med tecken. Lutningen ger accelerationen.']]],
 'konstant-acceleration':[[3,'Var kommer halvan ifrån?',/halvan|varfor.*halv|triangel.*area/,'Rektangel och triangel',['Dela arean under v–t-grafen i en rektangel och en triangel.','Rektangeln har höjd v₀ och bredd t. Triangelns höjd är at och bredden t.','Triangelns area är hälften av motsvarande rektangels area. Därifrån kommer termen at²/2.']]],
 'newtons-forsta-lag':[[4,'Hur kan klossen röra sig när summan är noll?',/summan.*noll|resultant.*noll|kraft.*fortsatta/,'Tröghetslagen',['Välj klossen som kropp och markera alla krafter på den.','Om summan är noll är accelerationen noll. Hastigheten ändras inte.','Klossen kan därför vara stilla eller röra sig med konstant hastighet.']]],
 newton:[[3,'Varför får jag inte använda dragkraften direkt?',/dragkraft.*(direkt|anvand)|varfor.*resultant|summa.*kraft/,'Resultanten före kraftlagen',['Välj lådan som system. Rita alla krafter på lådan.','Krafter i motsatt riktning får olika tecken. Räkna fram summan.','Dela resultanten med massan. Om samma resultant verkar på dubbla massan blir accelerationen hälften.']]],
 'newtons-tredje-lag':[[2,'Varför tar krafterna inte ut varandra?',/tar.*ut varandra|kraftpar.*(noll|jamvikt)|tyngre.*(mer|kraft)/,'Två olika kroppar',['Markera kraften Kim utövar på Robin. Den verkar på Robin.','Markera kraften Robin utövar på Kim. Den verkar på Kim och har samma belopp och motsatt riktning.','Vid beräkning av en kropps resultant räknar vi endast krafter på den kroppen. De två pilarna hör därför till olika kraftsummor.']]]
};
const key=kind=>String(kind)==='live-norm-newton3'?'newtons-tredje-lag':String(kind).replace(/^live-vt27-fy1-kapitel-\d+-/,'');
function find(kind,q,rows){
 const list=cards[key(kind)]||[];
 if(key(kind)==='hastighet'&&/km h.*m s|kilometer per timme.*meter per sekund/.test(q))return list.find(c=>c[3]==='Omvandla hastigheten'&&rows[c[0]-1]&&!rows[c[0]-1].protected)||null;
 return list.find(c=>rows[c[0]-1]&&!rows[c[0]-1].protected&&c[2].test(q))||null;
}
const mn=x=>'<mn>'+x+'</mn>',mi=x=>'<mi>'+x+'</mi>',op=x=>'<mo>'+x+'</mo>',u=x=>'<mi mathvariant="normal">'+x+'</mi>',row=x=>'<mrow>'+x+'</mrow>',frac=(a,b)=>'<mfrac>'+row(a)+row(b)+'</mfrac>',eq=(...x)=>x.join(op('=')),space='<mspace width=".24em"/>',q=(n,v)=>mn(n)+space+v;
const formulas={
 'Omvandla till kilometer per timme':[eq(q(10,u('m')+op('/')+u('s'))+op('·')+q(3600,u('s')),q('36 000',u('m'))),eq(q('36 000',u('m')),q(36,u('km'))),eq(frac(mn(3600),mn(1000)),mn('3,6'))],
 'Omvandla hastigheten':[eq(q(36,u('km')+op('/')+u('h')),frac(q('36 000',u('m')),q('3 600',u('s')))),eq(frac(q('36 000',u('m')),q('3 600',u('s'))),q(10,u('m')+op('/')+u('s'))),eq(frac(mn(1000),mn(3600)),frac(mn(1),mn('3,6')))],
 'Tre halveringstider':[eq(frac(q(18,u('min')),q(6,u('min'))),mn(3)),mn('2 400')+op('→')+mn('1 200')+op('→')+mn(600)+op('→')+mn(300),eq(mi('N'),mn('2 400')+op('·')+'<msup>'+row(op('(')+frac(mn(1),mn(2))+op(')'))+mn(3)+'</msup>',mn(300))],
 'Antal och aktivitet':['',eq(mi('A'),mi('λ')+mi('N')),''],
 'Laddningen vid beta minus':['','',eq(mn(0),mn(1)+op('−')+mn(1))],
 'Bestäm den okända partikeln':[eq(mn(27)+op('+')+mn(4),mn(31)),eq(mn(31)+op('−')+mn(30),mn(1)),eq(mn(13)+op('+')+mn(2)+op('−')+mn(15),mn(0))],
 'Energi per kilogram':['',eq(frac(q(2,u('J')),q(2,u('kg'))),q(1,u('Gy'))),eq(mi('D'),frac(mi('E'),mi('m')))],
 'Avrundningens gränser':['','',q('15,5',u('kg'))+op('≤')+mi('m')+op('&lt;')+q('16,5',u('kg'))],
 'Kontrollera kvotens enhet':['',eq(frac(q('1,2',u('m')),q('0,40',u('s'))),q(3,u('m')+op('/')+u('s'))),''],
 'Hastighetens och accelerationens tecken':['',eq(mn(4)+op('−')+mn(12),op('−')+mn(8)),eq(mi('a'),frac(op('Δ')+mi('v'),op('Δ')+mi('t')))],
 'Area under hastighetsgrafen':['',eq(q(3,u('m')+op('/')+u('s'))+op('·')+q(10,u('s')),q(30,u('m'))),''],
 'Rektangel och triangel':['','',frac(mi('a')+'<msup>'+mi('t')+mn(2)+'</msup>',mn(2))],
 'Resultanten före kraftlagen':['','',eq(mi('a'),frac('<msub>'+mi('F')+'<mtext>res</mtext></msub>',mi('m')))]
};
function math(title,step){const f=formulas[title]?.[step];return f?'<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+row(f)+'</math>':''}
root.Fy1QuestionSupport={cards,find,key,math};
if(typeof module!=='undefined'&&module.exports)module.exports=root.Fy1QuestionSupport;
})(globalThis);
