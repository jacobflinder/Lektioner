'use strict';
// A separate worked example for a concept. No exercise or assessment answers are read.
function conceptFigure(lesson,{slide,term}){
 const blue='#126480',rust='#a3401c',ink='#153948',green='#13684e';
 const label=(x,y,t,color=ink)=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" text-anchor="middle" font-size="16">'+t+'</text>';
 const line=(x,y,u,v,color=blue,dash='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="2.5" stroke-dasharray="'+(dash||'none')+'"/>';
 const dot=(x,y,color=blue,r=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
 function draw(body,description,height=162){
  const fig=document.createElement('figure');
  fig.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 '+height+'" role="img"><rect width="340" height="'+height+'" rx="10" fill="#eff6f5"/>'+body+'</svg>';
  fig.firstChild.setAttribute('aria-label',description);
  const caption=document.createElement('figcaption');
  caption.textContent=description;fig.append(caption);return fig;
 }
 const list=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 if(lesson==='trig'){
  const cosine=term.startsWith('Cosinus');
  const x=cosine?200:222,y=cosine?34:56,u=cosine?200:118,v=cosine?138:56;
  return draw('<circle cx="170" cy="86" r="60" fill="none" stroke="'+blue+'" stroke-width="2"/>'+
   line(70,86,270,86,ink)+line(170,15,170,155,ink)+label(282,91,'x')+label(182,18,'y')+
   line(170,86,x,y)+line(170,86,u,v)+line(x,y,u,v,rust,'4 3')+dot(x,y,rust)+dot(u,v,rust)+
   label(x+30,y,cosine?'60°':'30°')+label(cosine?232:86,v,cosine?'300°':'150°')+
   label(170,181,cosine?'cos 60° = cos 300° = 1/2':'sin 30° = sin 150° = 1/2',rust),
   slide===9?'Lägg till 360° på varje lösning för nästa varv. Behåll de vinklar som ligger i intervallet.':cosine?'Samma x-koordinat ger samma cosinus. Här är den andra vinkeln 360° − 60°.':'Samma höjd ger samma sinus. Här är den andra vinkeln 180° − 30°.',196);
 }
 if(lesson==='area'){
  const wide=slide>=5,base=wide?130:52,top=base+75,other=base-75,end=base+155;
  const side=slide===2||slide>=5?'c':'a',angle=side==='c'?'A':'C';
  return draw(line(base,128,end,128)+line(base,128,top,28)+line(top,28,end,128)+
   line(top,28,top,128,rust,'5 3')+line(top,117,top+11,117,rust)+line(top+11,117,top+11,128,rust)+
   label(top+15,84,'h',rust)+label(base+78,149,side)+label(base+20,wide?51:70,'b')+label(base+27,119,angle)+
   (wide?line(other,28,base,128,green)+line(other,28,end,128,green)+line(other,28,other,128,rust,'5 3')+line(other,128,base,128,ink,'4 3')+label(other-15,84,'h',rust):'')+
   (wide?label(170,177,'sin A = 2T/(bc)'):label(90,177,'h = b sin '+angle)+label(250,177,'T = '+side+'h/2')),
   wide?'Båda trianglarna har samma bas och höjd. Om sin A = 1/2 fungerar både 30° och 150°.':'Den streckade höjden står vinkelrätt mot basen. Ersätt h med b gånger sinus för vinkeln mellan sidorna.',192);
 }
 if(lesson==='lada'){
  return draw(list(3,i=>line(19+91*i,51,19+91*i,112)+line(19+91*i,112,96+91*i,112)+line(96+91*i,112,96+91*i,51)+
    list(3,j=>dot(36+i*91+j*21,92,blue,8)))+dot(308,38,rust,9)+label(155,30,'Var ryms den tionde?')+label(92,144,'3 · 3 = 9')+label(243,144,'9 + 1 = 10'),
    'Om varje låda får innehålla högst tre ryms bara nio. Den tionde tvingar upp minst en låda till fyra eller fler.');
 }
 if(lesson==='intro'){
  if(slide===3)return draw(list(4,i=>dot(70+65*i,34)+label(70+65*i,58,i))+line(70,107,265,107,green)+dot(155,107,rust)+label(170,90,'Massa i kg')+label(70,134,'0')+label(265,134,'3'),'Antal anges med hela tal. På massans tallinje kan ett värde också ligga mellan två heltal.');
  return draw(list(6,i=>dot(45+50*i,53,i%2?green:blue,18)+label(45+50*i,59,i+1,'white'))+label(170,112,'P(jämnt) = 3/6 = 1/2',green),'Alla sex utfall är lika sannolika. De gröna utfallen 2, 4 och 6 uppfyller villkoret.',135);
 }
 if(lesson==='val'){
  if(slide===4)return draw('<g stroke-width="2" fill="none"><circle cx="126" cy="74" r="52" stroke="'+blue+'"/><circle cx="195" cy="74" r="52" stroke="'+green+'"/></g>'+
    label(100,79,'3')+label(161,79,'2',rust)+label(220,79,'4')+label(170,150,'5 + 6 − 2 = 9'),'I vänstra gruppen finns fem, i högra sex. De två i mitten skulle räknas två gånger om vi bara adderade.');
  if(slide===3)return draw(list(5,i=>dot(60+i*55,68,i<2?blue:green,12))+label(85,37,'Deckare')+label(225,37,'Fantasy')+label(170,120,'2 + 3 = 5'),'Du väljer en bok. Här tillhör varje bok bara en grupp, så du kan addera antalen.',140);
  return draw(list(2,i=>line(46,78,141,42+i*72)+list(3,j=>line(141,42+i*72,245,18+24*j+i*72)+dot(245,18+24*j+i*72,green))+dot(141,42+i*72,rust))+
    dot(46,78)+label(170,165,'2 · 3 = 6 vägar'),'Två första val har tre fortsättningar var. Varje punkt till höger avslutar en egen väg.',180);
 }
 if(lesson==='dos'){
  if(slide===1)return draw(list(3,i=>line(42+i*86,80,128+i*86,80,blue)+label(85+i*86,62,'2 µSv')+dot(42+i*86,80))+dot(300,80)+label(170,28,'Tre timmar med 2 µSv/h')+label(170,123,'2 + 2 + 2 = 6 µSv'),'Varje lika långt tidsintervall ger lika stor dos vid konstant doshastighet.',146);
  if(slide===8)return draw(label(62,60,'4 mGy')+label(170,60,'÷ 1 000',rust)+label(274,60,'0,004 Gy')+line(48,85,290,85)+label(170,115,'1 mGy = 0,001 Gy'),'Talet blir mindre när vi byter till den större enheten. Dosen är densamma.',136);
  if(slide===6||slide===7){
   const tissue=slide===7;
   return draw(label(170,30,tissue?'Ekvivalent dos i ett organ':'Samma absorberade dos')+
   label(170,58,tissue?'10 mSv':'1 mGy')+line(170,68,170,102,rust)+label(235,91,tissue?'· 0,04':'· 20',rust)+label(170,129,tissue?'0,4 mSv':'20 mSv',green),
   tissue?'För en vävnad med viktfaktorn 0,04 ger 10 mSv ett bidrag på 0,4 mSv. Summera bidragen för effektiv dos.':'För alfa använder vi Q = 20 i modellen. Multiplicera absorberad dos med Q för att få ekvivalent dos.',150);
  }
  if(slide===4)return draw(label(170,27,'Joniserande strålning')+line(170,37,170,70,rust)+dot(170,92,blue,28)+dot(170,92,'white',11)+label(170,149,'Energi överförs till cellen'),'Jonisation kan skada DNA. En skada kan repareras, men utfallet beror bland annat på hur energin fördelas.');
  return draw(label(170,25,'0,06 J absorberas')+line(170,34,90,68)+line(170,34,250,68)+
    list(2,i=>label(90+160*i,90,'1 kg · 0,03 J'))+label(170,131,'D = 0,06 J / 2 kg = 0,03 Gy'),'Här delas energin jämnt. En joule per kilogram motsvarar en gray.',150);
 }
 if(lesson==='materia'){
  if(slide===1)return draw(dot(55,74,rust,12)+list(5,i=>line(69,74,225,14+30*i))+line(226,49,226,99,green)+label(276,82,'Detektor')+label(55,111,'Källa'),'Bara en del av strålningen når detektorn. Pulsantal per sekund är därför inte direkt lika med sönderfall per sekund.');
  if(slide===8&&term==='Exponentiell dämpning')return draw(label(55,30,'100 %')+label(276,30,'53,3 %',green)+
    '<rect x="142" y="46" width="56" height="65" rx="3" fill="#c7d7de" stroke="'+ink+'"/>'+label(170,134,'10 mm')+line(20,77,142,77,blue)+line(198,77,320,77,green)+label(170,156,'μ = 0,063 mm⁻¹'),'Lektionens värden: intensiteten före skärmen är I₀. Efter 10 mm passerar cirka 53,3 % och 46,7 % dämpas.',174);
  if(slide===8)return draw(list(3,i=>line(85+86*i,34,85+86*i,122,ink,'4 4'))+
   list(4,i=>label(43+84*i,29,['100 %','50 %','25 %','12,5 %'][i])+list(8>>i,j=>dot(43+84*i,45+j*10,blue,3)))+label(170,146,'1 → 1/2 → 1/4 → 1/8'),'Här är varje skikt ett halveringsskikt. Minskningen gäller alltid andelen som återstår.');
  if(slide===7)return draw(list(4,i=>list(1<<i,j=>dot(52+78*i,78+(j-((1<<i)-1)/2)*14,blue,4)))+label(170,148,'Fler fria elektroner → en puls'),'Principskiss av en lavin. Elektroner accelererar i fältet och kan jonisera fler gasatomer. Antalen är exempel.');
  if(slide===3)return draw(line(24,78,305,78,rust)+list(term==='Alfastrålning'?9:4,i=>dot(45+i*(term==='Alfastrålning'?19:72),78,blue,8))+
   line(117,69,154,32,green)+label(172,33,'e⁻',green)+label(170,128,'Atom → positiv jon + elektron'),'Längs partikelns bana kan elektroner slås loss. Markeringarna visar exempel på jonisationer.');
  const products={'Fotoabsorption':['Elektron','Jon','Fotonen absorberas. Energin används för att frigöra elektronen och ge den rörelseenergi.'],
   'Comptonspridning':['Foton','Elektron','Fotonen fortsätter i ny riktning med lägre energi. Elektronen får rörelseenergi.'],
   'Parbildning':['Elektron','Positron','En foton med tillräcklig energi kan bilda ett par nära en kärna. Kärnan tar upp rekyl.'],
   'Neutroners växelverkan':['Neutron','Kärna','Ett exempel är elastisk spridning. Neutronen överför en del av sin rörelseenergi till kärnan.']}[term];
  if(products)return draw(label(56,63,slide===5?'Neutron':'Foton')+line(22,79,141,79)+dot(141,79,rust,8)+line(141,79,230,31,green)+line(141,79,230,127,rust)+label(280,36,products[0])+label(280,132,products[1]),products[2]);
 }
 if(lesson==='induktion'&&term==='Elektron')return draw(label(170,35,'Elektronernas rörelse')+label(170,64,'←   e⁻   ←',blue)+label(170,98,'→   I   →',rust)+label(170,128,'Konventionell strömriktning'),'I en metall rör sig elektronerna i motsatt riktning mot den konventionella strömmen.');
 return null;
}
