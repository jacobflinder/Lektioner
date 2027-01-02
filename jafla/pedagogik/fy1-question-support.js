/* Granskade lokala förklaringar för Fy1 v2–8. Ingen nätverksåtkomst eller elevdata.
 * Koppla varje fråga till det befintliga ämnesinnehållet och konkreta led. */
(function(root){
'use strict';
const cards={
 nuclear:[
 [4,'Varför minskar atomnumret vid beta plus?',/beta plus|betaplus|positron|atomnumr.*(minskar|sjunker)/,'Laddningen vid beta plus',[
 'En proton i kärnan omvandlas till en neutron. Masstalet är oförändrat, eftersom en nukleon fortfarande finns kvar.',
 'I fluor-18 minskar antalet protoner från nio till åtta. Dotterkärnan är syre-18. En positron och en elektronneutrino lämnar kärnan.',
 'Laddningen bevaras: 1 = 0 + 1 + 0. En positiv laddning lämnar kärnan och atomnumret minskar med ett.']],
 [4,'Varför ökar atomnumret vid beta minus?',/beta minus|atomnumr.*(okar|stiger)|negativ.*(lamnar|karnan)/,'Laddningen vid beta minus',[
 'En neutron omvandlas till en proton. Följ kärnan: antalet nukleoner är oförändrat.',
 'En elektron och en elektronantineutrino lämnar kärnan. Kärnan har fått en proton till.',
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
 [6,'Vad betyder trean i exponenten?',/trean.*exponent|exponent.*tre|18 min.*6 min/,'Tre halveringstider',['18 minuter består av tre intervall på 6 minuter.','2 400 → 1 200 → 600 → 300. Halvera det antal som fortfarande finns kvar vid varje steg.','Modellen ger 300 kvarvarande kärnor i medeltal efter tre halveringstider. Ett verkligt antal kan avvika något.']],
 [5,'Varför halveras också aktiviteten?',/aktivitet.*(halver|fjardedel|samma)|halver.*aktivitet/,'Antal och aktivitet',['N är antal kvarvarande radioaktiva kärnor. A mäter sönderfall per sekund.','För samma nuklid är sönderfallskonstanten lika hela tiden. A = λN.','När N halveras halveras också den förväntade aktiviteten.']]
 ],
 materia:[[6,'Betyder 50 Bq att vi hör 50 klick varje sekund?',/bq.*(klick|puls)|klick.*bq|aktivitet.*(detektor|klick)/,'Källa och detektor',['50 Bq betyder i genomsnitt 50 sönderfall per sekund i källan.','Strålningen måste nå röret och registreras där. En skärm eller avstånd kan påverka hur många pulser som registreras.','Jämför lika långa mättider. Färre pulser kan därför uppstå även om källans aktivitet är oförändrad.']]],
 dos:[[5,'Varför delar vi med massan?',/delar.*massa|absorberad.*(massa|dubbelt)/,'Energi per kilogram',['Absorberad dos mäter hur mycket energi varje kilogram absorberar.','Om 2 J fördelas jämnt över 1 kg blir dosen 2 Gy. Fördelas samma energi över 2 kg blir det 1 Gy.','D = E/m. En gray är en joule per kilogram.']],[7,'Hur vet jag vilken dos det är när båda står i Sv?',/bada.*sv|sievert.*skillnad|effektiv.*ekvivalent|ekvivalent.*effektiv/,'Två doser med samma enhet',['Ekvivalent dos viktar absorberad dos efter strålslag.','Effektiv dos tar också hänsyn till vilka vävnader som bestrålats och summerar deras viktade bidrag.','Läs vad storheten avser och vilken viktning som gjorts. Båda kan anges i Sv.']]],
 fusion:[[4,'Hur kan kedjan vara oförändrad?',/kedj.*(oforandrad|stabil|lika manga)|flera neutron.*(klyv|kedj)/,'Kedja i medeltal',['Följ en neutron från klyvningen. Den kan ge en ny klyvning eller lämna processen utan en ny klyvning.','Räkna klyvningarna i nästa generation. Antalet utsända neutroner är en annan storhet.','Om varje klyvning i genomsnitt ger en ny klyvning blir antalet klyvningar i medeltal oförändrat.']],[8,'Varför blir massdefekten negativ i min beräkning?',/massdefekt.*negativ|negativ.*massdefekt/,'Masskillnad och frigjord energi',['I lektionens deuteriumexempel finns två deuteriumatomer före reaktionen. Addera deras massor.','Efter reaktionen finns en helium-3-atom och en fri neutron. Addera båda massorna. Två elektroner före och två efter: elektronmassorna tar ut varandra.','Dra hela massan efter från massan före. Om tecknet blev negativt i just detta exempel, kontrollera ordningen och parentesen. Omvandla sedan masskillnaden till energi med lektionsvärdet för en atommassenhet.']]],
 medical:[[6,'Varför vet vi inte exakt var det hände vid PET?',/pet.*(exakt|linje|plats)|exakt.*(hande|punkt|plats)|tva.*traff.*(plats|punkt)/,'PET och möjliga platser',['Två nästan samtidiga träffar på motsatta sidor ger en möjlig linje genom kroppen.','Markera två olika platser längs linjen. Båda kan ge samma träffpar i denna modell.','Många händelser längs olika linjer bidrar till att bygga upp bilden.']]],
 matnoggrannhet:[[3,'Varför är ena punkten tom?',/tom.*punkt|punkt.*tom|16[ ,.]*50|16[ ,.]*49/,'Avrundningens gränser',['Hanteln är märkt 16 kg avrundat till hela kilogram.','15,50 kg avrundas till 16 kg. 16,49 kg gör det också.','16,50 kg avrundas till 17 kg. Därför är den övre punkten öppen och ingår inte.']]],
 'storheter-och-enheter':[[5,'Hur märker jag att jag vänt på divisionen?',/vant.*division|fel.*enhet|division.*enhet/,'Kontrollera kvotens enhet',['Söker vi hastighet vill vi ha meter per sekund.','1,2 m på 0,40 s ger 3 m/s när vi dividerar sträckan med tiden.','Om vi byter plats på dem får vi sekunder per meter. Rätt enhet är en kontroll, men vi måste också kontrollera beräkningen.']]],
 hastighet:[[1,'Varför multiplicerar vi från m/s till km/h?',/m s.*(km h|kilometer per timme)|meter per sekund.*(km h|kilometer per timme)|multiplicer.*3[ ,.]*6/,'Omvandla till kilometer per timme',['Utgå från 10 meter på en sekund. På 3 600 sekunder blir sträckan 36 000 meter vid samma fart.','36 000 meter är 36 kilometer. En timme är 3 600 sekunder.','Från m/s till km/h multiplicerar vi med 3 600 och dividerar med 1 000, alltså multiplicerar vi med 3,6.']],[1,'Varför delar vi med 3,6 när vi går från km/h till m/s?',/3[ ,.]*6|km.*(m s|meter per sekund)|kilometer.*meter per sekund/,'Omvandla hastigheten',['Tänk att du kör 36 km på en timme. Det är 36 000 meter på 3 600 sekunder.','Vid jämn fart hinner du 10 meter på en sekund.','Från km/h till m/s multiplicerar vi med 1 000 och dividerar med 3 600. Det är att dividera med 3,6. För motsatt riktning multiplicerar vi med 3,6.']],[2,'Varför blir det både 7 och 5 meter?',/7.*5.*meter|stracka.*forflyttning|forflyttning.*stracka/,'Sträcka och förflyttning',['Följ vägen: först 3 m och sedan 4 m. Sträckan är 7 m.','Dra en pil från start till mål. Det är förflyttningen.','Pythagoras ger pilens belopp 5 m. Förflyttningen har också en riktning.']]],
 's-t-graf':[[2,'Står jag vid noll när linjen är vågrät?',/vagrat|horisontell.*(graf|linje)|stilla.*noll/,'Läge och lutning',['Läs höjden på grafen. Om den är 0,4 m står eleven 0,4 m från nolläget.','Följ linjen åt höger. Tiden går men läget ändras inte.','Lutningen är noll, så hastigheten är noll. Läget behöver inte vara noll.']],[4,'Vad är skillnaden mellan tangent och sekant?',/tangent.*sekant|ogonblick.*medel|sekant.*tangent/,'Momentan hastighet',['En sekant förbinder två punkter. Lutningen visar medelhastigheten under intervallet.','En tangent följer kurvans riktning vid en enda tidpunkt.','Tangentens lutning ger momentan hastighet där.']]],
 acceleration:[[5,'Är hastigheten negativ när jag bromsar?',/broms|negativ.*hastighet/,'Hastighetens och accelerationens tecken',['Välj rörelseriktningen som positiv. Föremålet går från +12 till +4 m/s.','Hastighetsändringen är 4 − 12 = −8 m/s. Rörelsen är fortfarande åt positivt håll.','−8 m/s är hastighetsändringen, inte accelerationen. Hur lång tid tog ändringen? Det behöver vi veta för att kunna räkna ut accelerationens storlek. Den är negativ så länge tiden är positiv.']]],
 'v-t-och-a-t-grafer':[[4,'Varför blir det meter av en area?',/area.*meter|meter.*area|area.*enhet/,'Area under hastighetsgrafen',['Markera 3 m/s på höjden och 10 s längs tidsaxeln.','Arean är höjd gånger bredd: 3 m/s · 10 s = 30 m.','Sekunderna förkortas bort. Arean under v–t-grafen ger förflyttningen med tecken. Lutningen ger accelerationen.']]],
 'konstant-acceleration':[[3,'Var kommer halvan ifrån?',/halvan|varfor.*halv|triangel.*area/,'Rektangel och triangel',['Dela arean under v–t-grafen i en rektangel och en triangel.','Rektangeln har höjd v₀ och bredd t. Triangelns höjd är at och bredden t.','Triangelns area är basen gånger höjden delat med två. Addera rektangelns area: då får du hela förflyttningen. Om vagnen startar från vila försvinner rektangeln.']]],
 'newtons-forsta-lag':[[4,'Hur kan klossen röra sig när summan är noll?',/summan.*noll|resultant.*noll|kraft.*fortsatta/,'Tröghetslagen',['Välj klossen som kropp och markera alla krafter på den.','Om summan är noll är accelerationen noll. Hastigheten ändras inte.','Klossen kan därför vara stilla eller röra sig med konstant hastighet.']]],
 newton:[[3,'Varför får jag inte använda dragkraften direkt?',/dragkraft.*(direkt|anvand)|varfor.*resultant|summa.*kraft/,'Resultanten före kraftlagen',['Välj lådan som system och höger som plus. I lektionens mätfall är tryckkraften 350 N åt höger och friktionen 244 N åt vänster. Normalkraft och tyngdkraft balanserar varandra.','Friktionen motverkar dragkraften. Subtrahera 244 N från 350 N. Det är den återstående kraften, inte hela dragkraften, som accelererar lådan.','Massan i mätfallet är 130 kg. Dela resultanten med hela massan. Accelerationen är ungefär 0,82 m/s² åt höger. Vid samma resultant och dubbelt så stor massa blir accelerationen hälften.']]],
 'newtons-tredje-lag':[[2,'Varför tar krafterna inte ut varandra?',/tar.*ut varandra|kraftpar.*(noll|jamvikt)|tyngre.*(mer|kraft)/,'Två olika kroppar',['Markera kraften Kim utövar på Robin. Den verkar på Robin.','Markera kraften Robin utövar på Kim. Den verkar på Kim och har samma belopp och motsatt riktning.','Vid beräkning av en kropps resultant räknar vi endast krafter på den kroppen. De två pilarna hör därför till olika kraftsummor.']]]
};
const key=kind=>String(kind)==='live-norm-newton3'?'newtons-tredje-lag':String(kind).replace(/^live-vt27-fy1-kapitel-\d+-/,'');
function find(kind,q,rows){
 const list=cards[key(kind)]||[];
 if(key(kind)==='hastighet'&&/km h.*m s|kilometer per timme.*meter per sekund/.test(q))return list.find(c=>c[3]==='Omvandla hastigheten'&&rows[c[0]-1]&&!rows[c[0]-1].protected)||null;
 const matches=list.filter(c=>rows[c[0]-1]&&!rows[c[0]-1].protected&&c[2].test(q));
 return matches.length===1?matches[0]:null;
}
const mn=x=>'<mn>'+x+'</mn>',mi=x=>'<mi>'+x+'</mi>',op=x=>'<mo>'+x+'</mo>',u=x=>'<mi mathvariant="normal">'+x+'</mi>',row=x=>'<mrow>'+x+'</mrow>',frac=(a,b)=>'<mfrac>'+row(a)+row(b)+'</mfrac>',eq=(...x)=>x.join(op('=')),space='<mspace width=".24em"/>',q=(n,v)=>mn(n)+space+v;
const sub=(x,n)=>'<msub>'+mi(x)+'<mtext>'+n+'</mtext></msub>',power=(x,n)=>'<msup>'+mi(x)+mn(n)+'</msup>',lines=(...rs)=>'<mtable columnalign="left">'+rs.map(r=>'<mtr><mtd>'+r+'</mtd></mtr>').join('')+'</mtable>';
const formulas={
 'Omvandla till kilometer per timme':[eq(q(10,u('m')+op('/')+u('s'))+op('·')+q(3600,u('s')),q('36 000',u('m'))),eq(q('36 000',u('m')),q(36,u('km'))),eq(frac(mn(3600),mn(1000)),mn('3,6'))],
 'Omvandla hastigheten':[eq(q(36,u('km')+op('/')+u('h')),frac(q('36 000',u('m')),q('3 600',u('s')))),eq(frac(q('36 000',u('m')),q('3 600',u('s'))),q(10,u('m')+op('/')+u('s'))),eq(frac(mn(1000),mn(3600)),frac(mn(1),mn('3,6')))],
 'Tre halveringstider':[eq(frac(q(18,u('min')),q(6,u('min'))),mn(3)),mn('2 400')+op('→')+mn('1 200')+op('→')+mn(600)+op('→')+mn(300),eq(mi('N'),mn('2 400')+op('·')+'<msup>'+row(op('(')+frac(mn(1),mn(2))+op(')'))+mn(3)+'</msup>',mn(300))],
 'Antal och aktivitet':['',eq(mi('A'),mi('λ')+mi('N')),''],
 'Laddningen vid beta minus':['','',eq(mn(0),mn(1)+op('−')+mn(1))],
 'Laddningen vid beta plus':['', '<mmultiscripts><mi>F</mi><mprescripts/><mn>9</mn><mn>18</mn></mmultiscripts>'+op('→')+'<mmultiscripts><mi>O</mi><mprescripts/><mn>8</mn><mn>18</mn></mmultiscripts>'+op('+')+'<msup><mi>e</mi><mo>+</mo></msup>'+op('+')+'<msub><mi>ν</mi><mi>e</mi></msub>',eq(mn(1),mn(0)+op('+')+mn(1)+op('+')+mn(0))],
 'Bestäm den okända partikeln':[eq(mn(27)+op('+')+mn(4),mn(31)),eq(mn(31)+op('−')+mn(30),mn(1)),eq(mn(13)+op('+')+mn(2)+op('−')+mn(15),mn(0))],
 'Energi per kilogram':['',eq(frac(q(2,u('J')),q(2,u('kg'))),q(1,u('Gy'))),eq(mi('D'),frac(mi('E'),mi('m')))],
 'Avrundningens gränser':['','',q('15,5',u('kg'))+op('≤')+mi('m')+op('&lt;')+q('16,5',u('kg'))],
 'Kontrollera kvotens enhet':['',eq(frac(q('1,2',u('m')),q('0,40',u('s'))),q(3,u('m')+op('/')+u('s'))),''],
 'Hastighetens och accelerationens tecken':['',eq(mn(4)+op('−')+mn(12),op('−')+mn(8)),eq(mi('a'),frac(op('Δ')+mi('v'),op('Δ')+mi('t')))],
 'Area under hastighetsgrafen':['',eq(q(3,u('m')+op('/')+u('s'))+op('·')+q(10,u('s')),q(30,u('m'))),''],
 'Rektangel och triangel':['',lines(eq(sub('A','rekt'),sub('v','0')+op('·')+mi('t')),eq(sub('A','tri'),frac(mi('t')+op('·')+mi('a')+mi('t'),mn(2)))),lines(eq(mi('s'),sub('A','rekt')+op('+')+sub('A','tri')),eq(mi('s'),sub('v','0')+mi('t')+op('+')+frac(mi('a')+power('t',2),mn(2))))],
 'Resultanten före kraftlagen':['',eq(sub('F','res'),q(350,u('N'))+op('−')+q(244,u('N')),q(106,u('N'))),lines(eq(mi('a'),frac(sub('F','res'),mi('m'))),eq(mi('a'),frac(q(106,u('N')),q(130,u('kg')))),mi('a')+op('≈')+q('0,82',u('m')+op('/')+'<msup>'+u('s')+mn(2)+'</msup>'))],
 'Masskillnad och frigjord energi':[lines(eq(sub('m','före'),mn(2)+op('·')+q('2,014102',u('u'))),eq(sub('m','före'),q('4,028204',u('u')))),lines(eq(sub('m','efter'),q('3,016029',u('u'))+op('+')+q('1,008665',u('u'))),eq(sub('m','efter'),q('4,024694',u('u')))),lines(eq(mi('Δ')+mi('m'),sub('m','före')+op('−')+sub('m','efter')),eq(mi('Δ')+mi('m'),q('0,003510',u('u'))),mi('E')+op('≈')+mn('0,003510')+op('·')+q('931,5',u('MeV')),mi('E')+op('≈')+q('3,27',u('MeV')))]
};
function math(title,step){const f=formulas[title]?.[step];return f?'<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+row(f)+'</math>':''}
/* Each schematic corresponds to a concrete observation or calculation in its card.
   All coordinates and labels are authored, not taken from a pupil's input. */
function figure(title,step){
 const ink='#183f4b',teal='#0b7180',orange='#a9571b',pale='#e5f3f5';
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const t=(x,y,s,size=16,align='middle',fill=ink)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+align+'" fill="'+fill+'">'+esc(s)+'</text>';
 const r=(x,y,w,h,fill=pale,stroke=teal)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
 const c=(x,y,rad,fill=pale,stroke=teal)=>'<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
 const l=(x1,y1,x2,y2,stroke=teal,dash='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+stroke+'" stroke-width="2.6" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
 const a=(x1,y1,x2,y2,stroke=teal)=>l(x1,y1,x2,y2,stroke)+'<path d="M'+x2+' '+y2+' l'+(-9*Math.cos(Math.atan2(y2-y1,x2-x1)-.5))+' '+(-9*Math.sin(Math.atan2(y2-y1,x2-x1)-.5))+' M'+x2+' '+y2+' l'+(-9*Math.cos(Math.atan2(y2-y1,x2-x1)+.5))+' '+(-9*Math.sin(Math.atan2(y2-y1,x2-x1)+.5))+'" stroke="'+stroke+'" stroke-width="2.6" fill="none"/>';
 const active=i=>i===step?orange:teal;
 const cells=(labels,y=30)=>labels.map((label,i)=>r(12+i*156,y,144,60,i===step?'#fff0d9':pale,active(i))+t(84+i*156,y+35,label,15)).join('');
 const rows=(labels)=>labels.map((label,i)=>r(28,12+i*37,424,32,i===step?'#fff0d9':pale,active(i))+t(240,34+i*37,label,15)).join('');
 const axis=(yl,xl)=>a(48,142,48,20,ink)+a(48,142,438,142,ink)+t(53,17,yl,14,'start')+t(435,160,xl,14,'end');
 let art='',alt=title;
 switch(title){
 case 'Laddningen vid beta plus':
  art=c(84,70,34,'#e5f3f5',active(0))+t(84,66,'p',26)+t(84,87,'+1')+a(120,70,211,70,active(0))+c(250,70,34,'#e5f3f5',active(1))+t(250,66,'n',26)+t(250,87,'0')+a(282,64,395,34,active(1))+t(412,30,'e⁺  +1',16)+a(281,82,395,108,active(1))+t(415,123,'νₑ  0',16)+t(240,151,'1 = 0 + 1 + 0',18,'middle',active(2));break;
 case 'Laddningen vid beta minus':
  art=c(84,70,34,'#e5f3f5',active(0))+t(84,66,'n',26)+t(84,87,'0')+a(120,70,211,70,active(0))+c(250,70,34,'#e5f3f5',active(1))+t(250,66,'p',26)+t(250,87,'+1')+a(282,64,395,34,active(1))+t(412,30,'e⁻  −1',16)+a(281,82,395,108,active(1))+t(415,123,'ν̅ₑ  0',16)+t(240,151,'0 = 1 − 1 + 0',18,'middle',active(2));break;
 case 'Bestäm den okända partikeln':
  art=rows(['Al-27 + He-4 → P-30 + X','A: 27 + 4 = 30 + 1','Z: 13 + 2 = 15 + 0','X: neutron']);break;
 case 'Atomens massa och kärnans massa':
  art=c(122,75,60,'#fff',active(0))+c(111,72,17,'#e5f3f5',active(1))+t(111,78,'p')+c(142,72,17,'#e5f3f5',active(1))+t(142,78,'n')+c(165,32,8,'#fff0d9',active(0))+t(170,23,'e⁻',14)+t(122,151,'Neutral atom')+a(189,75,287,75,active(2))+t(238,61,'− elektron',14)+c(352,75,34,'#e5f3f5',active(2))+t(352,80,'p + n')+t(352,151,'Kärna');break;
 case 'Slump och förväntat värde':
  for(let i=0;i<20;i++)art+=r(30+(i%10)*43,30+Math.floor(i/10)*42,32,30,i<13?'#c9e8ea':'#fff',i<13?active(1):'#879b9f');
  art+=t(240,128,'20 från början · 13 kvar i detta exempel',16)+t(240,152,'Förväntat antal: 10',16,'middle',active(2));break;
 case 'Tre halveringstider':
  [2400,1200,600,300].forEach((n,i)=>{art+=r(22+i*116,25,103,Math.max(14,n/2400*86),'#c9e8ea',active(Math.min(i,2)))+t(73+i*116,126,String(n),17)+t(73+i*116,151,(i*6)+' min',14)});break;
 case 'Antal och aktivitet':
  art=axis('N, A (relativt)','tid')+ '<path d="'+Array.from({length:41},(_,i)=>(i?'L':'M')+(48+i*9.75)+' '+(142-112*2**(-i/10))).join(' ')+'" stroke="'+active(1)+'" stroke-width="4" fill="none"/>'+l(145.5,142,145.5,86,orange,'5 4')+t(145.5,77,'halva startvärdet',14,'start')+t(288,50,'Samma relativa minskning',15);break;
 case 'Källa och detektor':
  art=r(22,52,98,62,'#d7e9ed',active(0))+t(71,76,'Källa')+t(71,98,'50 Bq')+a(122,68,335,68,active(1))+a(122,96,335,96,active(1))+r(215,30,17,108,'#d2d7d9',active(1))+t(224,21,'Skärm',14)+r(337,48,121,73,'#e5f3f5',active(2))+t(397,78,'Detektor')+t(397,100,'pulser',15);break;
 case 'Energi per kilogram':
  art=r(28,30,142,90,'#fff0d9',active(0))+t(99,66,'1 kg')+t(99,90,'2 J → 2 Gy')+r(206,30,117,90,'#e5f3f5',active(1))+r(323,30,117,90,'#e5f3f5',active(1))+t(265,63,'1 kg')+t(382,63,'1 kg')+t(265,93,'1 J')+t(382,93,'1 J')+t(323,145,'2 kg totalt → 1 Gy',16,'middle',active(2));break;
 case 'Två doser med samma enhet':
  art=rows(['Absorberad dos · Gy','Viktning för strålslag → ekvivalent dos · Sv','Viktning för vävnad → effektiv dos · Sv']);break;
 case 'Kedja i medeltal':
  art=c(74,76,19,pale,active(0))+t(74,81,'1')+a(95,76,212,37,active(1))+a(95,76,212,76,active(1))+a(95,76,212,116,active(1))+c(226,76,18,pale,active(2))+t(226,81,'1')+t(258,38,'försvinner',14,'start')+t(258,119,'absorberas',14,'start')+a(245,76,385,76,active(2))+c(405,76,18,pale,active(2))+t(405,81,'1')+t(240,151,'En ny klyvning i medeltal per klyvning',14);break;
 case 'Masskillnad och frigjord energi':
  art=r(30,22,178,48,pale,active(0))+t(119,52,'massa före')+r(30,89,145,48,pale,active(1))+t(102,118,'massa efter')+a(216,46,303,46,active(2))+r(310,23,145,48,'#fff0d9',active(2))+t(382,51,'Δm · c²')+t(240,153,'Jämför samma partiklar',15);break;
 case 'PET och möjliga platser':
  art=c(240,78,67,'#e5f3f5',teal)+r(28,51,29,53,pale,active(0))+r(423,51,29,53,pale,active(0))+l(57,78,423,78,active(1),'6 4')+c(202,78,8,'#fff0d9',active(1))+c(274,78,8,'#fff0d9',active(1))+t(202,54,'A')+t(274,54,'B')+(step===2?l(105,20,375,136,orange,'6 4'):'')+t(240,161,'Samma träffpar kan komma från A eller B',14);break;
 case 'Avrundningens gränser':
  art=a(36,80,444,80,ink)+l(90,80,390,80,active(1))+c(90,80,7,teal,active(1))+c(390,80,7,'#fff',active(2))+t(90,112,'15,50 kg',14)+t(240,112,'16 kg',14)+t(390,112,'16,50 kg',14)+t(240,53,'Avrundas till 16 kg',17);break;
 case 'Kontrollera kvotens enhet':
  art=rows(['Sträcka: 1,2 m','Tid: 0,40 s','Sträcka / tid → m/s','Tid / sträcka → s/m']);break;
 case 'Omvandla till kilometer per timme':
 case 'Omvandla hastigheten':
  art=rows(title==='Omvandla hastigheten'?['36 km på 1 h','36 000 m på 3 600 s','10 m på 1 s','Dividera med 3,6']:['10 m på 1 s','36 000 m på 3 600 s','36 km på 1 h','Multiplicera med 3,6']);break;
 case 'Sträcka och förflyttning':
  art=a(90,150,195,150,active(0))+a(195,150,195,10,active(0))+a(90,150,195,10,active(1))+t(142,168,'3 m')+t(220,82,'4 m')+t(126,65,'5 m',17,'middle',active(2))+t(355,70,'Vägen 7 m')+t(355,96,'Pilen 5 m');break;
 case 'Läge och lutning':
  art=axis('s (m)','t (s)')+l(48,69,436,69,active(1))+t(43,74,'0,4',14,'end')+t(256,51,'Samma läge hela tiden',17)+t(256,121,'Lutning = 0',17,'middle',active(2));break;
 case 'Momentan hastighet':
  art=axis('s (m)','t (s)')+'<path d="M48 140 Q239 140 430 30" stroke="#0b7180" stroke-width="3" fill="none"/>'+l(100,138,370,62,active(0),'5 3')+l(148,142,438,49,active(1))+c(260,106,5,orange,orange)+t(320,125,'tangent',14)+t(168,80,'sekant',14);break;
 case 'Hastighetens och accelerationens tecken':
  art=a(65,49,397,49,active(0))+t(220,36,'+12 m/s')+a(65,103,176,103,active(1))+t(120,93,'+4 m/s')+a(397,120,176,120,active(2))+t(286,149,'Δv = −8 m/s');break;
 case 'Area under hastighetsgrafen':
  art=axis('v (m/s)','t (s)')+r(48,48,325,94,'#c9e8ea',active(1))+l(48,48,373,48,active(0))+t(43,52,'3',14,'end')+t(373,158,'10',14)+t(210,98,'30 m',22,'middle',active(2));break;
 case 'Rektangel och triangel':
  art=axis('v (m/s)','t (s)')+r(48,92,330,50,'#c9e8ea',active(0))+'<path d="M48 92 L378 25 L378 92 Z" fill="#fff0d9" stroke="'+active(1)+'" stroke-width="2"/>'+t(210,122,'v₀t',18)+t(300,78,'½ at²',18,'middle',active(2))+t(378,158,'t',14);break;
 case 'Tröghetslagen':
  art=r(183,54,112,65,pale,active(0))+t(239,90,'Kloss')+a(183,86,75,86,active(1))+a(295,86,403,86,active(1))+a(239,54,239,18,active(1))+a(239,119,239,155,active(1))+t(240,45,'N',15,'start')+t(247,151,'mg',15,'start')+t(239,17,'a = 0',16,'middle',active(2));break;
 case 'Resultanten före kraftlagen':
  art=r(183,55,112,65,pale,active(0))+t(239,92,'Låda')+a(183,86,98,86,active(1))+a(295,86,427,86,active(1))+t(118,72,'244 N',16)+t(360,72,'350 N',16)+t(118,110,'Friktion',14)+t(360,110,'Tryckkraft',14)+a(239,55,239,21,teal)+a(239,120,239,154,teal)+t(240,16,'N',14)+t(240,164,'mg',14)+t(356,144,'a = Fᵣₑₛ/m',17,'middle',active(2));break;
 case 'Två olika kroppar':
  art=r(35,52,150,65,pale,active(0))+t(110,88,'Kim')+r(295,52,150,65,pale,active(1))+t(370,88,'Robin')+a(184,123,80,123,active(1))+a(296,123,400,123,active(0))+t(110,149,'På Kim',14)+t(370,149,'På Robin',14)+t(240,30,'Lika stora · motsatt riktning',16,'middle',active(2));break;
 default:return '';
 }
 return '<figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 172" role="img" aria-label="'+esc(alt)+'" style="font-family:system-ui,sans-serif;background:#fff;border-radius:8px">'+art+'</svg></figure>';
}

function point(target){
 if(!target||typeof document==='undefined')return;
 document.querySelectorAll('.fy1-point').forEach(e=>e.remove());
 if(target.matches('math,svg'))target=target.parentElement;
 if(!target||target.closest('[hidden]'))return;
 const sprite=document.createElement('span');sprite.className='fy1-point';sprite.setAttribute('role','img');sprite.setAttribute('aria-label','Jafla pekar på det nya steget');target.prepend(sprite);
}
/* Targeted numerical practice uses the existing bounded J15 evaluator,
   keyboard, diagnosis and MathML. Concept tasks use explicit choices. */
function makePractice(title,serial=0,level=1){
 const k=((Math.max(0,Number(serial)||0))%12)+1, mult=level===2?2:1, n=k*mult+2;
 const er=(value,feedback)=>({value:String(value),feedback});
 const un=x=>x.split('/').map((part,i)=>(i?op('/'):'')+(part.endsWith('²')?'<msup>'+u(part.slice(0,-1))+mn(2)+'</msup>':u(part))).join('');
 const Q=(v,unit='')=>mn(String(v).replace('-', '−').replace('.',','))+(unit?space+un(unit):'');
 const M=(text,formula)=>({text,math:'<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+row(formula)+'</math>'});
 const div=(a,b)=>frac(a,b);

 const spec=(prompt,expected,unit,hint,steps,errors=[],check=null)=>({prompt,expected:String(expected),unit,hint,steps,errors,check,exact:true,tolerance:0});
 const choice=(prompt,options,correct,why)=>({prompt,options,correct,why});
 switch(title){
 case 'Omvandla hastigheten':{const v=18*(2+k%5);return spec('En bil håller '+v+' km/h. Vad är farten i m/s?',v*5/18,'m/s','Omvandla kilometer till meter och timme till sekunder.',[M('Omvandla sträckan och tiden.',eq(Q(v,'km'),Q(v*1000,'m'))+op(';')+eq(Q(1,'h'),Q(3600,'s'))),M('Dividera metrarna med sekunderna.',eq(div(Q(v*1000,'m'),Q(3600,'s')),Q(v*5/18,'m/s')))],[er(v*3.6,'Du kan ha multiplicerat med 3,6. Vilken tidsenhet ska stå i nämnaren?'),er(v/36,'Kontrollera faktorn: 1 km = 1 000 m och 1 h = 3 600 s.')],{prompt:'Hur många sekunder går det på en timme?',expected:'3600',unit:'s',explain:'60 minuter med 60 sekunder i varje minut.'})}
 case 'Omvandla till kilometer per timme':{const v=5*n;return spec('Farten är '+v+' m/s. Skriv farten i km/h.',v*18/5,'km/h','På en timme fortsätter föremålet i 3 600 sekunder.',[M('Sträckan på en timme.',eq(Q(v,'m/s')+op('·')+Q(3600,'s'),Q(v*3600,'m'))),M('Omvandla sträckan från meter till kilometer och ange farten per timme.',eq(Q(v*3600,'m'),Q(v*18/5,'km'))+op(';')+eq(mi('v'),Q(v*18/5,'km/h')))],[er(v/3.6,'Du kan ha dividerat i stället för att multiplicera; kontrollera vilken tidsenhet som efterfrågas.')],{prompt:'Hur många meter går det på en kilometer?',expected:'1000',unit:'m',explain:'En kilometer är 1 000 meter.'})}
 case 'Tre halveringstider':{const h=2+k%3,start=400*n*2**h,T=3+2*(k%4);return spec('En källa har '+start+' kvarvarande kärnor och halveringstiden '+T+' min. Hur många återstår i modellen efter '+h*T+' min?',400*n,'','Räkna först hur många hela halveringstider som har gått.',[M('Antal halveringstider.',eq(div(Q(h*T,'min'),Q(T,'min')),Q(h))),M('Halvera det kvarvarande antalet varje gång.',Array.from({length:h+1},(_,i)=>Q(start/2**i)).join(op('→')))],[er(start/2**(h-1),'Du kan ha slutat en halvering för tidigt. Markera tidsintervallen.'),er(start/h,'Halvering gäller mängden som finns kvar vid varje intervall.')],{prompt:'Hur många halveringstider har gått?',expected:String(h),unit:'',explain:'Dividera den gångna tiden med halveringstiden.'})}
 case 'Antal och aktivitet':{const A=120*n;return spec('Aktiviteten är '+A+' Bq. Vad är den förväntade aktiviteten efter två halveringstider?',A/4,'Bq','Aktiviteten halveras för samma nuklid när antalet moderkärnor halveras.',[M('Efter första halveringen.',eq(Q(A,'Bq')+op('·')+frac(mn(1),mn(2)),Q(A/2,'Bq'))),M('Halvera återstående aktivitet.',eq(Q(A/2,'Bq')+op('·')+frac(mn(1),mn(2)),Q(A/4,'Bq')))],[er(A/2,'Du kan ha räknat med bara en halvering.'),er(0,'Efter två halveringar finns fortfarande en fjärdedel kvar.')],{prompt:'Hur stor del återstår efter två halveringstider? Svara med ett tal eller bråk.',expected:'1/4',unit:'',explain:'Halvera den första halvan: 1/2 · 1/2.'})}
 case 'Energi per kilogram':{const m=n,dose=2+k%5+level,E=dose*m;return spec('En kropp med massan '+m+' kg absorberar '+E+' J. Bestäm den absorberade dosen.',dose,'Gy','Absorberad dos betyder energi per kilogram.',[M('Använd definitionen.',eq(mi('D'),frac(mi('E'),mi('m')))),M('Dividera absorberad energi med massan.',eq(div(Q(E,'J'),Q(m,'kg')),Q(dose,'Gy')))],[er(E*m,'Du kan ha multiplicerat. Frågan gäller energi per kilogram.'),er(E,'Du kan ha glömt massan; energi och absorberad dos är olika storheter.')],{prompt:'Vilken massa i kilogram ska stå i nämnaren?',expected:String(m),unit:'kg',explain:'Massan som den angivna energin absorberats i.'})}
 case 'Kontrollera kvotens enhet':{const t=2+k%4,d=t*n;return spec('En kropp förflyttas '+d+' m på '+t+' s. Bestäm medelhastighetens belopp.',n,'m/s','Meter per sekund betyder meter dividerat med sekunder.',[M('Sträcka dividerad med tid.',eq(mi('v'),div(Q(d,'m'),Q(t,'s')))),M('Värde med enhet.',eq(mi('v'),Q(n,'m/s')))],[er(t/d,'Du kan ha vänt på divisionen; då blir enheten s/m.'),er(d*t,'Du kan ha multiplicerat; kontrollera den sökta enheten.')],{prompt:'Vilken tid ska stå i nämnaren?',expected:String(t),unit:'s',explain:'Utgå från den angivna tiden.'})}
 case 'Sträcka och förflyttning':{const scale=1+k%4;return spec('Gå '+3*scale+' m åt höger och sedan '+4*scale+' m uppåt. Hur lång är förflyttningens pil?',5*scale,'m','Förflyttning är pilen mellan start och slut, inte hela vägen.',[M('Pythagoras sats för diagonalens längd.',eq('<msup>'+mi('c')+mn(2)+'</msup>','<msup>'+Q(3*scale)+mn(2)+'</msup>'+op('+')+'<msup>'+Q(4*scale)+mn(2)+'</msup>',Q(25*scale*scale))),M('Ta kvadratroten.',eq(mi('c'),'<msqrt>'+Q(25*scale*scale)+'</msqrt>'+space+u('m'),Q(5*scale,'m')))],[er(7*scale,'Du kan ha räknat hela sträckan i stället för diagonalens längd.'),er(25*scale*scale,'Glöm inte kvadratroten: kvadraten av längden är ännu inte längden.')],{prompt:'Hur lång är hela vägen du gick?',expected:String(7*scale),unit:'m',explain:'Addera de båda delsträckorna; jämför med diagonalen.'})}
 case 'Hastighetens och accelerationens tecken':{const dt=2+k%5,rate=2+k%4,start=rate*dt+n,end=n;return spec('Välj färdriktningen som positiv. Hastigheten minskar från '+start+' m/s till '+end+' m/s på '+dt+' s. Vad är medelaccelerationen?',-rate,'m/s²','Beräkna sluthastighet minus starthastighet, sedan dividera med tiden.',[M('Slutvärde minus startvärde.',eq(Q(end,'m/s')+op('−')+Q(start,'m/s'),Q(end-start,'m/s'))),M('Dividera hastighetsändringen med tiden.',eq(div(Q(end-start,'m/s'),Q(dt,'s')),Q(-rate,'m/s²')))],[er(rate,'Du kan ha tagit startvärde minus slutvärde. Vilken ordning gäller?'),er(end-start,'Du har kanske hittat hastighetsändringen men inte dividerat med tiden.')],{prompt:'Vad är ändringen i hastighet, med tecken?',expected:String(end-start),unit:'m/s',explain:'Sluthastighet minus starthastighet.'})}
 case 'Area under hastighetsgrafen':{const v=n,t=3+k%6;return spec('I en v–t-graf är hastigheten konstant '+v+' m/s i '+t+' s. Bestäm förflyttningen.',v*t,'m','Arean är bredden längs tidsaxeln gånger höjden längs hastighetsaxeln.',[M('Bredd gånger höjd.',Q(t,'s')+op('·')+Q(v,'m/s')),M('Sekunderna förkortas bort.',eq(Q(t,'s')+op('·')+Q(v,'m/s'),Q(v*t,'m')))],[er(v/t,'Du kan ha beräknat en lutning i stället för area.')],{prompt:'Vilken bredd har rektangeln i tid?',expected:String(t),unit:'s',explain:'Bredden är det angivna tidsintervallet.'})}
 case 'Rektangel och triangel':{const t=2*(2+k%4),a=n,v0=level===0?0:4;const ans=v0*t+a*t*t/2;return spec('En kropp har starthastigheten '+v0+' m/s och accelerationen '+a+' m/s² under '+t+' s. Bestäm förflyttningen.',ans,'m','Använd rektangeln och triangeln under v–t-grafen.',[M('Rektangelns area.',eq(Q(v0,'m/s')+op('·')+Q(t,'s'),Q(v0*t,'m'))),M('Triangelns area.',eq(div(Q(a,'m/s²')+op('·')+'<msup>'+row(op('(')+Q(t,'s')+op(')'))+mn(2)+'</msup>',Q(2)),Q(a*t*t/2,'m'))),M('Addera areorna.',eq(Q(v0*t,'m')+op('+')+Q(a*t*t/2,'m'),Q(ans,'m')))],[er(v0*t+a*t*t,'Du kan ha räknat hela rektangeln där grafen bara bildar en triangel.'),...(v0?[er(a*t*t/2,'Du kan ha glömt arean från starthastigheten.')]:[])],{prompt:'Vilken höjd har triangeln uttryckt som hastighetsändring?',expected:String(a*t),unit:'m/s',explain:'Hastighetsändringen är acceleration gånger tid.'})}
 case 'Resultanten före kraftlagen':{const m=n,rate=2+k%5,F=(rate+2)*m,fr=2*m;return spec('En låda med massan '+m+' kg dras med '+F+' N åt höger. Friktionen är '+fr+' N åt vänster. Bestäm accelerationen åt höger.',rate,'m/s²','Räkna först kraftsumman på lådan, sedan dividera med massan.',[M('Beräkna resultanten.',eq(Q(F,'N')+op('−')+Q(fr,'N'),Q(F-fr,'N'))),M('Kraftlagen med resultanten.',eq(div(Q(F-fr,'N'),Q(m,'kg')),Q(rate,'m/s²')))],[er(F/m,'Du kan ha använt dragkraften utan friktionen.'),er((F+fr)/m,'Friktionen verkar åt motsatt håll.')],{prompt:'Vad är kraftsumman åt höger?',expected:String(F-fr),unit:'N',explain:'Dragkraften minus den motriktade friktionen.'})}
 case 'Laddningen vid beta plus':return spec('En kärna har atomnummer '+n+'. Den genomgår ett beta-plus-sönderfall. Vad blir det nya atomnumret?',n-1,'','En proton omvandlas till en neutron.',[M('En proton blir en neutron.',eq(mi('Z'),Q(n)+op('−')+Q(1))),M('Nytt atomnummer.',eq(Q(n)+op('−')+Q(1),Q(n-1)))],[er(n+1,'Du kan ha blandat ihop beta plus och beta minus.'),er(n,'Masstalet är oförändrat, men atomnumret minskar.')],{prompt:'Hur många protoner försvinner ur kärnan när en proton blir en neutron?',expected:'1',unit:'',explain:'En proton omvandlas till en neutron.'});
 case 'Laddningen vid beta minus':return spec('En kärna har atomnummer '+n+'. Den genomgår ett beta-minus-sönderfall. Vad blir det nya atomnumret?',n+1,'','En neutron omvandlas till en proton.',[M('En ny proton tillkommer.',eq(mi('Z'),Q(n)+op('+')+Q(1))),M('Nytt atomnummer.',eq(Q(n)+op('+')+Q(1),Q(n+1)))], [er(n-1,'Du kan ha blandat ihop beta minus och beta plus.'),er(n,'Masstalet är oförändrat, men atomnumret ökar.')],{prompt:'Hur många protoner tillkommer?',expected:'1',unit:'',explain:'En neutron omvandlas till en proton.'});
 case 'Bestäm den okända partikeln':return k%2?choice('En okänd partikel har masstal 1 och atomnummer 0. Vilken är den?',['Proton','Neutron','Elektron'],1,'En neutron har en nukleon och laddningen noll.'):choice('En okänd partikel har masstal 1 och atomnummer 1. Vilken är den?',['Neutron','Elektron','Proton'],2,'En proton har en nukleon och laddningen +1.');
 case 'Atomens massa och kärnans massa':return k%2?choice('Du använder en tabellmassa för en neutral väteatom men vill jämföra kärnans massa. Vad gör du enligt lektionens metod?',['Lägg till elektronmassan','Ta bort elektronmassan','Dela massan med två'],1,'Tabellmassan omfattar elektronen; kärnan gör det inte.'):choice('Vilka partiklar jämförs med deuteriumkärnan när vi använder fria nukleoner?',['Proton och elektron','Två protoner','Proton och neutron'],2,'Deuteriumkärnan har en proton och en neutron.');
 case 'Slump och förväntat värde':return k%2?choice('Av 20 tärningar blev 12 kvar vid ett kast. Vad gäller?',['Kastet är fel eftersom exakt tio ska vara kvar.','Tio är väntevärdet; ett enskilt kast kan ge tolv.','Nästa kast måste ge exakt åtta kvar.'],1,'Slumpen tillåter variation. Väntevärdet är ett medelvärde, inte en garanti.'):choice('Efter ett kast finns 14 tärningar kvar. Vilken mängd utgår du från vid nästa kast?',['De ursprungliga 20','Det förväntade antalet 10','De faktiskt kvarvarande 14'],2,'Det är de faktiskt kvarvarande tärningarna som kastas igen.');
 case 'Källa och detektor':return k%2?choice('En skärm sätts framför ett GM-rör, och färre pulser registreras. Vad kan vi hävda?',['Källans aktivitet har säkert minskat.','Skärmen kan ha gjort att färre partiklar når detektorn.','Varje sönderfall ger alltid en puls.'],1,'Mätningen påverkas av vägen till detektorn.'):choice('Källan har aktiviteten 80 Bq. Vad betyder det?',['I genomsnitt 80 sönderfall per sekund i källan.','Exakt 80 registrerade pulser varje sekund i alla detektorer.','Att aktiviteten är 80 joule.'],0,'Becquerel gäller sönderfall per sekund i källan.');
 case 'Två doser med samma enhet':return k%2?choice('Vilken dos tar också hänsyn till vilka vävnader som bestrålats?',['Absorberad dos','Ekvivalent dos','Effektiv dos'],2,'Effektiv dos summerar vävnadsviktade ekvivalenta doser.'):choice('Vilken utförda viktning skiljer absorberad och ekvivalent dos?',['Strålslaget','Mättid','Vävnadens massa ensam'],0,'Ekvivalent dos viktar absorberad dos efter strålslag.');
 case 'Kedja i medeltal':return k%2?choice('Flera neutroner frigörs per klyvning, men i medeltal orsakar en ny klyvning. Vad händer med antalet klyvningar per generation?',['Det ökar alltid.','Det kan vara stabilt i medeltal.','Det måste bli noll.'],1,'Det är antalet nya klyvningar som avgör om kedjan växer.'):choice('Vad är relevant när vi jämför två generationer i kedjan?',['Hur många neutroner som faktiskt orsakar nya klyvningar.','Bara hur många neutroner som frigörs.','Bara neutronernas massa.'],0,'Alla utsända neutroner leder inte till nya klyvningar.');
 case 'Masskillnad och frigjord energi':return k%2?choice('I ett energiavgivande kärnreaktionsexempel jämför vi massorna före och efter. Vilken är större?',['Massan efter','Massan före','De måste vara exakt lika'],1,'Den frigjorda energin förknippas med positiv masskillnad före minus efter.'):choice('Vilken masskillnad ger positiv frigjord energi i lektionens exempel?',['Massan före minus massan efter','Massan efter minus massan före','Summan av massorna'],0,'Använd Δm = massa före − massa efter för frigjord energi.');
 case 'PET och möjliga platser':return k%2?choice('Ett PET-träffpar ger i den enkla modellen vilken information?',['En exakt punkt','En möjlig linje genom kroppen','Ett CT-snitt utan fler träffar'],1,'Två träffar räcker inte för att avgöra var längs linjen händelsen inträffade.'):choice('Vad bidrar till att bygga upp PET-bilden?',['Många händelser längs olika detektionslinjer','En enda händelse','Enbart avståndet till den ena detektorn'],0,'Många registreringar behövs för rekonstruktionen.');
 case 'Avrundningens gränser':{const m=10+n;return k%2?choice('Ett mätvärde ska avrundas till '+m+' kg, hela kilogram. Vilken övre gräns ska inte ingå?',[String(m-.5)+' kg',String(m+.5)+' kg',String(m)+' kg'],1,'Precis vid den övre halvan avrundas värdet till nästa heltal.'):choice('Vilken nedre gräns ingår när massan avrundas till '+m+' kg?',[String(m+.5)+' kg',String(m-1)+' kg',String(m-.5)+' kg'],2,'Den nedre halvan avrundas upp till det angivna heltalet.')}
 case 'Läge och lutning':return choice('En s–t-graf ligger vågrätt på '+(n/10).toFixed(1).replace('.',',')+' m. Vad stämmer?',['Kroppen rör sig i positiv riktning.','Kroppen är stilla på det angivna läget.','Kroppen måste stå på läget noll.'],1,'Lutningen är noll, inte nödvändigtvis läget.');
 case 'Momentan hastighet':return k%2?choice('Vilken lutning ger momentan hastighet vid en tidpunkt?',['Sekantens lutning','Tangenten vid tidpunkten','Grafens höjd'],1,'Tangenten vid den valda tidpunkten ger momentan hastighet.'):choice('Vad beskriver sekantens lutning mellan två punkter på en s–t-graf?',['Medelhastigheten under intervallet','Momentan acceleration','Läget vid start'],0,'Kvoten mellan lägesändring och tidsändring ger medelhastigheten.');
 case 'Tröghetslagen':return k%2?choice('Resultanten på en kloss som redan glider är noll. Vad händer med dess hastighet?',['Den stannar direkt.','Hastigheten förblir konstant.','Hastigheten måste växa.'],1,'Noll resultant innebär noll acceleration.'):choice('En person flyter stilla. Resultanten är noll. Vilken förklaring stämmer?',['Inga krafter får verka.','Alla krafter måste vara lika på olika kroppar.','Krafterna på personen summeras till noll.'],2,'Krafterna på just personen summeras till noll, även om enskilda krafter verkar.');
 case 'Två olika kroppar':return k%2?choice('Kim påverkar Robin med en kraft. Vad gäller för Robins kraft på Kim?',['Lika stor, motsatt riktning, på Kim.','Mindre om Robin är lättare.','Verkar också på Robin.'],0,'Kraftparet består av lika stora och motriktade krafter på olika kroppar.'):choice('Kan de två krafterna i ett kraftpar ta ut varandra i kraftsumman på Kim ensam?',['Ja, eftersom de är lika stora.','Nej, eftersom de verkar på olika kroppar.','Ja, om Kim väger mest.'],1,'Endast krafter på den valda kroppen ingår i dess kraftsumma.');
 default:return null;
 }
}
function mountPractice(host,title,index,face){
 if(typeof createJafla15!=='function'||typeof Jafla17Keyboard!=='function')return;
 const engine=createJafla15(),progress=createJafla17Progress();let round=taskId()-1;
 const el=(tag,value='')=>{const e=document.createElement(tag);e.textContent=value;return e};
 const button=(label,fn)=>{const b=el('button',label);b.type='button';b.onclick=fn;return b};
 function next(){
  host.replaceChildren();let task=taskId(),q=makePractice(title,++round,progress.level),attempts=0,assisted=false,done=false,step=0;if(!q)return;
  host.append(el('h3','Pröva själv'),el('p',q.prompt));
  const controls=el('div'),feedback=el('p'),worked=el('div');feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
  const submit=(value)=>{
   if(done)return;
   const a=q.options?{status:Number(value)===q.correct?'correct':'wrong',known:true,text:Number(value)===q.correct?'Rätt! '+q.why:attempts?'Inte riktigt. '+q.why:'Inte riktigt. Gå tillbaka till figuren och jämför alternativen igen.'}:engine.assess(q,value);
   feedback.textContent=a.text;if(a.status==='unsupported')return;attempts++;
   const correct=a.status==='correct';notify('j18-fy-attempt',index,{task,correct,known:a.known===true,assisted,first:attempts===1});
   face?.(correct?4:5);point(feedback);if(correct){done=true;controls.querySelectorAll('button,input').forEach(e=>e.disabled=true);progress.result(true,assisted,attempts);newTask.hidden=false}
   else{progress.result(false,assisted,attempts);if(attempts>=2)progress.lower();if(!q.options)reveal.hidden=false;else newTask.hidden=false}
  };
  if(q.options){q.options.forEach((v,i)=>controls.append(button(v,()=>submit(i))));host.append(controls)}
  else{
   const label=el('label',q.unit?'Ditt svar ('+q.unit+')':'Ditt svar');const input=el('input');input.type='text';input.inputMode='text';input.maxLength=120;label.append(input);const preview=el('div');preview.setAttribute('aria-label','Matematisk förhandsvisning');
   const refresh=()=>{try{preview.innerHTML=input.value.trim()?engine.previewAnswer(q,input.value):''}catch{preview.textContent='Uttrycket behöver förtydligas.'}};input.addEventListener('input',refresh);
   input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submit(input.value)}});const keys=el('div');keys.className='j15-keyboard';Jafla17Keyboard(input,keys,refresh,false,true);
   controls.append(label,preview,keys,button('Kontrollera mitt svar',()=>submit(input.value)));host.append(controls);
  }
  host.append(feedback,worked);
  const reveal=button('Visa nästa steg',()=>{if(!attempts||!q.steps||step>=q.steps.length)return;assisted=true;const line=el('div');const entry=q.steps[step];const p=el('p',entry.text);line.append(p);const formula=el('div');formula.innerHTML=entry.math;line.append(formula);worked.append(line);point(line);notify('j18-fy-shown',index,{step:Math.min(7,step++)});reveal.textContent=step===q.steps.length?'Alla steg visas':'Visa nästa steg';reveal.disabled=step===q.steps.length;if(reveal.disabled)newTask.hidden=false});reveal.hidden=true;
  const newTask=button('Ny uppgift',next);newTask.hidden=true;
  if(!q.options){host.append(button('Ge mig en ledtråd',()=>{assisted=true;feedback.textContent=q.hint;point(feedback)}));if(q.check){
   const checkHost=el('div');host.append(button('Undersök mina mellanled',()=>{if(!attempts)return;assisted=true;checkHost.replaceChildren();const l=el('label',q.check.prompt);const input=el('input');input.type='text';l.append(input);const response=el('p');checkHost.append(l,button('Kontrollera mellanled',()=>{const r=engine.assess({...q.check,errors:[],exact:true},input.value);response.textContent=r.status==='correct'?'Mellanledet stämmer. Gå tillbaka till uppgiften.':r.status==='unsupported'?r.text:q.check.explain;point(response)}),response)}),checkHost)
  }}
  host.append(reveal,newTask);
 }
 next()
}

function notify(type,index,extra={}){if(typeof window==='undefined'||window.parent===window)return;window.parent.postMessage({type,index,...extra},new URL(location.href).origin)}
let serial=0;
function taskId(){return ++serial}
root.Fy1QuestionSupport={cards,find,key,math,notify,taskId,point,figure,makePractice,mountPractice};
if(typeof module!=='undefined'&&module.exports)module.exports=root.Fy1QuestionSupport;
})(globalThis);
