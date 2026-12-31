/* Lesson-specific concepts and independently checked practice models. */
(function(root){
'use strict';
const lessons=[
  {
    "route": "fy1/kapitel-4/newtons-tredje-lag",
    "id": "live-norm-newton3",
    "title": "Newtons tredje lag",
    "course": "Fy1",
    "topics": [
      "Kraftpar",
      "Olika massor",
      "Kontaktkraft",
      "Rörelsemängd"
    ],
    "terms": [
      [
        "Newtons tredje lag",
        "Två föremål påverkar varandra med lika stora och motriktade krafter på olika föremål.",
        "kraftpar"
      ],
      [
        "Motkraft",
        "Kraften som det andra föremålet utövar på det första är lika stor och riktad åt motsatt håll.",
        "motkraft"
      ],
      [
        "Resultantkraft",
        "Summan av krafterna på ett och samma föremål bestämmer dess acceleration.",
        "resultant"
      ],
      [
        "Acceleration",
        "Hastighetens förändring per tidsenhet. En given resultantkraft ger a=F/m.",
        "acceleration"
      ],
      [
        "Kontaktkraft",
        "En kraft som uppstår när föremål är i kontakt, exempelvis när en hand trycker på en vägg.",
        "kontakt"
      ]
    ]
  },
  {
    "route": "fy1/kapitel-7/varme-och-temperatur",
    "id": "live-norm-varme",
    "title": "Värme och temperatur",
    "course": "Fy1",
    "topics": [
      "Temperatur och energi",
      "Värmeöverföring",
      "Värmekapacitet",
      "Fasövergång"
    ],
    "terms": [
      [
        "Temperatur",
        "Temperatur beskriver ett termiskt tillstånd och hänger i en gas samman med partiklarnas genomsnittliga rörelseenergi.",
        "temperatur"
      ],
      [
        "Värme",
        "Energi som överförs på grund av en temperaturskillnad.",
        "värme"
      ],
      [
        "Värmekapacitet",
        "Värmekapaciteten C anger hur mycket energi som krävs för en grads temperaturändring hos ett föremål.",
        "värmekapacitet"
      ],
      [
        "Specifik värmekapacitet",
        "Storheten c anger energi per kilogram och grad vid temperaturändring. Q=mcΔT.",
        "specifik värmekapacitet"
      ],
      [
        "Värmeledning",
        "Energi överförs genom materialets partiklar utan att materialet som helhet strömmar.",
        "ledning"
      ],
      [
        "Fasövergång",
        "När ett ämne byter fas kan energi tillföras utan att temperaturen ändras.",
        "fasövergång"
      ]
    ]
  },
  {
    "route": "fy2/kapitel-2/grundton-overtoner-klang",
    "id": "live-norm-klang",
    "title": "Grundton, övertoner och klang",
    "course": "Fy2",
    "topics": [
      "Grundton",
      "Övertoner",
      "Våglängd",
      "Klang"
    ],
    "terms": [
      [
        "Grundton",
        "Den lägsta grundläggande frekvensen i en periodisk ton.",
        "grundton"
      ],
      [
        "Överton",
        "En ton med frekvens som är en högre heltalsmultipel av grundfrekvensen i en harmonisk serie.",
        "överton"
      ],
      [
        "Klang",
        "Klangfärgen påverkas av vilka deltoner som finns och hur starka de är.",
        "klang"
      ],
      [
        "Frekvens",
        "Antal svängningar per sekund, mätt i hertz.",
        "frekvens"
      ],
      [
        "Ljudvåg",
        "En ljudvåg i luft består av förtätningar och förtunningar som fortplantas.",
        "ljudvåg"
      ]
    ]
  },
  {
    "route": "fy2/kapitel-3/demonstrationer-elektromagnetism",
    "id": "live-norm-emdemo",
    "title": "Demonstrationer i elektromagnetism",
    "course": "Fy2",
    "topics": [
      "Magnetfält",
      "Ström i magnetfält",
      "Laddning i fält",
      "Förutsäg och förklara"
    ],
    "terms": [
      [
        "Magnetfält",
        "Ett magnetfält beskrivs med flödestäthet B och riktning.",
        "magnetfält"
      ],
      [
        "Magnetisk kraft",
        "En strömförande ledare i ett magnetfält påverkas av en kraft som är vinkelrät mot strömmen och fältet.",
        "magnetisk kraft"
      ],
      [
        "Ström",
        "Elektrisk ström är laddning som passerar ett tvärsnitt per tidsenhet.",
        "ström"
      ],
      [
        "Flödestäthet",
        "B anger magnetfältets flödestäthet och mäts i tesla.",
        "flödestäthet"
      ],
      [
        "Lorentzkraft",
        "En laddning som rör sig i ett magnetfält påverkas av kraften qvB sin θ i belopp.",
        "lorentz"
      ]
    ]
  },
  {
    "route": "fy2/kapitel-3/raknestuga",
    "id": "live-norm-emrakna",
    "title": "Räknestuga – elektromagnetism",
    "course": "Fy2",
    "topics": [
      "Elektrisk kraft",
      "Magnetisk kraft",
      "Magnetiskt flöde",
      "Rörelse och energi"
    ],
    "terms": [
      [
        "Elektriskt fält",
        "Fältstyrkan E är kraft per positiv testladdning, E=F/q.",
        "elektriskt fält"
      ],
      [
        "Elektrisk kraft",
        "En laddning q i fältet E påverkas av kraften F=qE.",
        "elektrisk kraft"
      ],
      [
        "Magnetisk kraft",
        "Kraftens belopp på en laddning i magnetfält är |q|vB sin θ.",
        "magnetisk kraft"
      ],
      [
        "Magnetiskt flöde",
        "I ett homogent fält är flödet genom en plan yta Φ=BA cos θ, där θ mäts mot normalen.",
        "magnetiskt flöde"
      ],
      [
        "Flödestäthet",
        "B mäts i tesla och beskriver magnetfältets flödestäthet.",
        "flödestäthet"
      ],
      [
        "Rörelseenergi",
        "En partikels rörelseenergi är mv²/2 vid låga hastigheter jämfört med ljusets.",
        "rörelseenergi"
      ]
    ]
  },
  {
    "route": "ma4/kapitel-1/sinus-och-cosinusfunktioner",
    "id": "live-norm-sincos",
    "title": "Sinus- och cosinusfunktioner",
    "course": "Ma4",
    "topics": [
      "Amplitud",
      "Period",
      "Vinkelförskjutning",
      "Funktionsvärde"
    ],
    "terms": [
      [
        "Sinusfunktion",
        "Sinus är y-koordinaten på enhetscirkeln och beskriver en periodisk kurva.",
        "sinus"
      ],
      [
        "Cosinusfunktion",
        "Cosinus är x-koordinaten på enhetscirkeln och beskriver en periodisk kurva.",
        "cosinus"
      ],
      [
        "Amplitud",
        "Amplituden är avståndet från mittlinjen till ett maximum i en sinuskurva.",
        "amplitud"
      ],
      [
        "Period",
        "Perioden är längden av ett helt varv i funktionens argument.",
        "period"
      ],
      [
        "Mittlinje",
        "Mittlinjen ligger mitt emellan kurvans största och minsta värde.",
        "mittlinje"
      ],
      [
        "Fasförskjutning",
        "En fasförskjutning flyttar kurvan i sidled längs vinkelaxeln.",
        "förskjutning"
      ]
    ]
  },
  {
    "route": "ma4/kapitel-1/trigonometriska-ekvationer-och-digitala-verktyg",
    "id": "live-norm-trigverk",
    "title": "Trigonometriska ekvationer och digitala verktyg",
    "course": "Ma4",
    "topics": [
      "Sinusekvation",
      "Cosinusekvation",
      "Flera perioder",
      "Grafisk lösning"
    ],
    "terms": [
      [
        "Sinusekvation",
        "En sinusekvation söker vinklar vars sinus har ett givet värde.",
        "sinus"
      ],
      [
        "Cosinusekvation",
        "En cosinusekvation söker vinklar vars cosinus har ett givet värde.",
        "cosinus"
      ],
      [
        "Arcsin",
        "Arcsin ger ett huvudvärde för vinkeln när sinusvärdet är känt.",
        "arcsin"
      ],
      [
        "Arccos",
        "Arccos ger ett huvudvärde för vinkeln när cosinusvärdet är känt.",
        "arccos"
      ],
      [
        "Period",
        "Sinus och cosinus upprepar sina värden efter ett helt varv.",
        "period"
      ],
      [
        "Skärningspunkt",
        "En skärningspunkt mellan två grafer motsvarar ett gemensamt funktionsvärde.",
        "skärning"
      ]
    ]
  },
  {
    "route": "ma4/kapitel-4/enhetscirkeln",
    "id": "live-norm-enhetscirkel",
    "title": "Enhetscirkeln",
    "course": "Ma4",
    "topics": [
      "Koordinater",
      "Exakta värden",
      "Symmetrier",
      "Trigonometriska ekvationer"
    ],
    "terms": [
      [
        "Enhetscirkel",
        "En cirkel med centrum i origo och radien 1.",
        "enhetscirkel"
      ],
      [
        "Sinus",
        "Sinus för vinkeln är punktens y-koordinat på enhetscirkeln.",
        "sinus"
      ],
      [
        "Cosinus",
        "Cosinus för vinkeln är punktens x-koordinat på enhetscirkeln.",
        "cosinus"
      ],
      [
        "Radian",
        "En radian är vinkeln som spänner över en båglängd lika stor som cirkelns radie.",
        "radian"
      ],
      [
        "Symmetri",
        "Cirkelns speglingar hjälper oss hitta vinklar med samma sinus eller cosinus.",
        "symmetri"
      ],
      [
        "Referensvinkel",
        "Den spetsiga vinkeln mot x-axeln hjälper oss bestämma värden och tecken i olika kvadranter.",
        "referensvinkel"
      ]
    ]
  }
];

const lookup=id=>lessons.find(x=>x.id===id);
const fold=s=>String(s||'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function concepts(id,rows){
 const lesson=lookup(id);if(!lesson)return null;
 return lesson.terms.flatMap(([term,definition,anchor])=>{
  const needle=fold(anchor), candidates=rows.map((r,i)=>({i,score:r.protected?0:fold(r.title).includes(needle)?2:fold(r.body).includes(needle)?1:0})).filter(x=>x.score).sort((a,b)=>b.score-a.score||a.i-b.i);
  if(!candidates.length&&(rows.length!==1||rows[0].protected))return [];
  return [{term,definition,slide:candidates.length?candidates[0].i+1:1,question:'Hur används '+term.toLowerCase()+' i den här situationen?'}];
 });
}
function topic(id,title,index){
 const l=lookup(id);if(!l)return null;
 const t=fold(title);
 if(id==='live-norm-enhetscirkel'){if(t.includes('utforska'))return 1;if(t.includes('fran borjan'))return 0;if(t.includes('trana'))return 2;}
 const patterns={
  'live-norm-newton3':[['kraftpar','motkraft','tredje'],['massa','acceleration'],['kontakt','tryck'],['rörelsemängd','rörelse']],
  'live-norm-varme':[['temperatur','partikl'],['ledning','strömning','strålning'],['värmekapacitet','energi','beräkna'],['fas','smält','förång']],
  'live-norm-klang':[['grundton','grundfrekvens'],['överton','delton'],['våglängd','frekvens'],['klang','ljudvåg','summa']],
  'live-norm-emdemo':[['magnetfält','kompass'],['ledare','ström'],['laddning','elektron','lorentz'],['förutsäg','observation']],
  'live-norm-emrakna':[['elektriskt','elektrisk'],['magnetisk kraft','partikel','lorentz'],['flöde','normal'],['energi','rörelse']],
  'live-norm-sincos':[['sinus','cosinus','cirkel'],['period','vinkel'],['amplitud','mittlinje'],['förskjut','funktionsuttryck']],
  'live-norm-trigverk':[['sinus'],['cosinus'],['period','intervall'],['graf','skärning','olikhet']],
  'live-norm-enhetscirkel':[['koordinat','sinus','cosinus'],['exakt','radie','pythagoras'],['symmetri','kvadrant'],['radian','ekvation']]
 }[id];
 let best=-1,score=0;patterns.forEach((words,i)=>{const s=words.reduce((n,w)=>n+(t.includes(fold(w))?1:0),0);if(s>score){best=i;score=s}});
 return best>=0?best:Math.max(0,index)%4;
}
const line=(x1,y1,x2,y2,c='#205e83',w=3)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
const txt=(x,y,s,c='#173c50')=>'<text x="'+x+'" y="'+y+'" font-size="15" fill="'+c+'">'+escape(s)+'</text>';
const rect=(x,y,w,h,c='#d8edf0')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+c+'" stroke="#205e83"/>';
function arrow(x,y,X,Y,c='#176c88'){
 const a=Math.atan2(Y-y,X-x),b=9;
 return line(x,y,X,Y,c)+line(X,Y,X-b*Math.cos(a-.5),Y-b*Math.sin(a-.5),c)+line(X,Y,X-b*Math.cos(a+.5),Y-b*Math.sin(a+.5),c);
}
function fig(type,v={}){
 let b='',label='';
 if(type==='force'){b=rect(30,75,125,70)+rect(225,75,125,70)+arrow(150,110,75,110)+arrow(230,110,305,110)+txt(40,58,'A')+txt(320,58,'B')+txt(25,175,'B på A: '+v.f+' N')+txt(203,175,'A på B: '+v.f+' N');label='Kraftparet verkar på var sitt föremål. Pilarna har samma längd.'}
 if(type==='acc'){b=rect(112,82,125,60)+arrow(237,110,340,110)+txt(125,115,v.m+' kg')+txt(241,85,v.f+' N')+line(45,150,355,150)+txt(40,186,'Resultantkraften ger acceleration.');label='Kraftpilen visar riktningen för accelerationen i modellen.'}
 if(type==='heat'){b=rect(34,68,135,90,'#fce5cc')+rect(221,68,135,90,'#d8edf0')+arrow(170,110,220,110,'#a94e12')+txt(44,55,'Varmare')+txt(239,55,'Kallare')+txt(80,184,'Energi överförs vid temperaturskillnad.');label='Värme överförs spontant från högre till lägre temperatur.'}
 if(type==='thermal'){b=rect(55,45,95,140)+rect(75,65,55,100,'#f8cb91')+arrow(155,113,220,113,'#a94e12')+txt(230,94,'m = '+v.m+' kg')+txt(230,119,'ΔT = '+v.dt+' K')+txt(230,144,'c = '+v.c+' J/(kg·K)');label='Storheterna i Q = mcΔT hör till samma föremål.'}
 if(type==='wave'){let pts=[];for(let i=0;i<=320;i++){let x=i/320*4*Math.PI,y=120-35*Math.sin(x)-(v.n?20*Math.sin(v.n*x):0);pts.push((35+i)+','+y.toFixed(2))}b=line(35,120,360,120)+line(35,42,35,194)+'<polyline points="'+pts.join(' ')+'" fill="none" stroke="#176c88" stroke-width="2.5"/>'+txt(35,32,'Utslag')+txt(265,190,'Läge')+txt(35,218,v.n?'Grundton + överton':'Periodisk våg');label='Kurvan visar hur utslaget varierar längs vågen i modellen.'}
 if(type==='mag'){b=rect(70,35,240,150);for(let x=95;x<310;x+=35)for(let y=55;y<185;y+=32)b+='<circle cx="'+x+'" cy="'+y+'" r="7" fill="none" stroke="#205e83"/>'+line(x-3,y-3,x+3,y+3)+line(x-3,y+3,x+3,y-3);b+=arrow(190,153,190,67,'#a94e12')+arrow(190,110,105,110,'#176c88')+txt(14,210,'B in i planet')+txt(135,230,'I uppåt')+txt(72,92,'F åt vänster');label='Kryss visar fält in i bilden. Ström uppåt ger kraft åt vänster.'}

 if(type==='phase'){b=line(45,180,345,180)+line(45,180,45,34)+line(50,155,130,95,'#176c88')+line(130,95,260,95,'#a94e12')+line(260,95,330,43,'#176c88')+txt(7,28,'T')+txt(285,204,'Energi')+txt(140,83,'Smältning')+txt(55,143,'Is')+txt(300,38,'Vatten');label='Temperaturen är konstant under smältningen i modellen trots att energi tillförs.'}
 if(type==='particle'){b=rect(50,32,260,145);for(let x=75;x<310;x+=35)for(let y=52;y<170;y+=32)b+='<circle cx="'+x+'" cy="'+y+'" r="7" fill="none" stroke="#205e83"/>'+line(x-3,y-3,x+3,y+3)+line(x-3,y+3,x+3,y-3);
 b+='<circle cx="170" cy="111" r="13" fill="#f3b35e" stroke="#205e83"/>'+txt(165,116,'+')+arrow(170,100,170,50,'#a94e12')+arrow(157,111,85,111)+txt(180,49,'v')+txt(70,107,'F')+txt(45,205,'B in i planet');label='En positiv laddning rör sig uppåt i ett magnetfält in i planet och påverkas åt vänster.'}
 if(type==='motion'){b=rect(60,77,65,58)+arrow(125,105,275,105)+txt(67,110,'Partikel')+txt(190,90,'v = '+v.v+' m/s')+txt(60,170,'Rörelseenergi: Eₖ = mv²/2');label='Hastighetspilen hör till partikeln. Rörelseenergin beror på massan och hastigheten i kvadrat.'}
 if(type==='electric'){b=rect(55,38,12,146,'#d8edf0')+rect(315,38,12,146,'#fce5cc')+txt(45,28,'−')+txt(315,28,'+');for(let y=65;y<=165;y+=34)b+=arrow(305,y,78,y);b+='<circle cx="190" cy="113" r="13" fill="#f3b35e" stroke="#205e83"/>'+txt(185,118,'+')+txt(98,210,'E = '+v.e+' N/C');label='Fältet går från plus till minus. En positiv laddning påverkas i fältets riktning.'}

 if(type==='flux'){const a=(v.angle||0)*Math.PI/180,X=185+80*Math.sin(a),Y=110-80*Math.cos(a);
 b=rect(95,65,180,90,'#d8edf0')+arrow(185,110,185,28)+arrow(185,110,X,Y,'#a94e12')+txt(193,28,'n')+txt(Math.min(340,X+6),Y-5,'B')+txt(205,89,'θ = '+v.angle+'°')+txt(83,190,'A = '+v.area+' m²');label='Vinkeln mäts mellan magnetfältet B och ytans normal n.'}

 if(type==='circle'||type==='graph'){
  const angle=v.angle??45,r=65,cx=type==='circle'?110:85,cy=112,a=angle*Math.PI/180,
   x=cx+r*Math.cos(a),y=cy-r*Math.sin(a),ar=23,ax=cx+ar*Math.cos(a),ay=cy-ar*Math.sin(a);
  b=line(cx-78,cy,cx+83,cy)+line(cx,cy+78,cx,cy-78)+txt(cx+83,cy+5,'x')+txt(cx+5,35,'y')+
   '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="#205e83" stroke-width="2"/>'+
   line(cx,cy,x,y,'#a94e12')+'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#a94e12"/>'+
   line(x,y,x,cy,'#176c88',2)+line(cx,y,x,y,'#176c88',2)+
   (angle>0?'<path d="M'+(cx+ar)+' '+cy+' A'+ar+' '+ar+' 0 '+(angle>180?1:0)+' 0 '+ax.toFixed(2)+' '+ay.toFixed(2)+'" fill="none" stroke="#a94e12" stroke-width="2"/>':'')+
   txt(12,214,'Vinkel '+angle+'°');
  if(type==='circle'){
   b+=txt(220,82,'x = cos v','#176c88')+txt(220,112,'y = sin v','#176c88')+txt(220,142,'Radie = 1');
  }else{
   const pts=[];for(let i=0;i<=150;i++){const xx=185+i,aa=i/150*2*Math.PI,yy=112-45*(v.cos?Math.cos(aa):Math.sin(aa));pts.push(xx+','+yy.toFixed(1))}
   const gx=185+angle/360*150,gy=112-45*(v.cos?Math.cos(a):Math.sin(a));
   b+=line(182,112,345,112)+line(185,55,185,170)+'<polyline points="'+pts.join(' ')+'" fill="none" stroke="#176c88" stroke-width="2.5"/>'+
    (Number.isFinite(v.level)?line(185,112-45*v.level,335,112-45*v.level,'#a94e12',2):'')+'<circle cx="'+gx+'" cy="'+gy+'" r="4" fill="#a94e12"/>'+line(gx,gy,gx,112,'#a94e12',1)+txt(184,198,'0°')+txt(305,198,'360°');
  }
  label=type==='circle'?'De blå sträckorna visar x- och y-koordinaterna. Den orange radien anger vinkeln.':'Den markerade punkten på kurvan motsvarar cirkelns vinkel.';
 }
 if(type==='period'){const amp=v.amp||1,offset=v.offset||0,scale=60/(amp+Math.abs(offset)||1),mid=112-offset*scale;let pts=[];
 for(let i=0;i<=300;i++){let x=40+i,y=112-scale*(offset+amp*Math.sin(i/300*2*Math.PI*v.k));pts.push(x+','+y.toFixed(1))}
 b=line(35,112,355,112)+line(40,30,40,192)+line(40,mid,340,mid,'#a94e12',1)+'<polyline points="'+pts.join(' ')+'" fill="none" stroke="#176c88" stroke-width="2.5"/>'+txt(40,218,'0°')+txt(295,218,'360°')+txt(58,38,'A = '+amp)+txt(170,mid-5,'Mittlinje');label='Sinuskurvan visar amplitud från mittlinjen och antal perioder under ett varv.'}

 return b?'<figure><svg viewBox="0 0 390 245" role="img" aria-label="'+escape(label)+'">'+b+'</svg><figcaption>'+escape(label)+'</figcaption></figure>':'';
}
// Render the authored expressions as MathML. Keep fractions, powers and units
// structural so the same notation remains readable on small screens.
const mml=s=>{
 const supers='⁰¹²³⁴⁵⁶⁷⁸⁹',subs='₀₁₂₃₄₅₆₇₈₉';
 const superMap=Object.fromEntries([...supers].map((c,i)=>[c,String(i)]));superMap['⁻']='−';
 const subMap=Object.fromEntries([...subs].map((c,i)=>[c,String(i)]));Object.assign(subMap,{'ₙ':'n','ₖ':'k'});
 const tag=(name,x,attrs='')=>'<'+name+attrs+'>'+x+'</'+name+'>';
 const row=x=>tag('mrow',x), mo=x=>tag('mo',escape(x)), mn=x=>tag('mn',escape(String(x).replace('.',',')));
 const mi=(x,unit=false)=>tag('mi',escape(x),unit?' mathvariant="normal"':'');
 const power=(base,exp)=>tag('msup',row(base)+row(exp));
 const fraction=(a,b)=>tag('mfrac',row(a)+row(b));
 function postfix(base,chars,table,tagName){
  const v=[...chars].map(c=>table[c]).join(''),n=/^−/.test(v)?mo('−')+tag('mn',escape(v.slice(1))):/^\d+$/.test(v)?tag('mn',escape(v)):mi(v);
  return tag(tagName,row(base)+row(n));
 }
 function unitPart(part){
  const match=part.match(/^(.+?)([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)$/);
  if(!match)return mi(part,true);
  const exp=[...match[2]].map(c=>superMap[c]).join('');
  return power(mi(match[1],true),exp.startsWith('−')?mo('−')+mn(exp.slice(1)):mn(exp));
 }
 function unit(text){
  const parts=text.split('/');
  const product=x=>x.split('·').map(unitPart).join(mo('·'));
  return parts.length===2?fraction(product(parts[0]),product(parts[1])):product(text);
 }
 function render(text){
  const t=text.trim();if(!t)return '';
  let depth=0,bar=false,equals=[],signs=[],slashes=[];
  for(let i=0;i<t.length;i++){
   const c=t[i];
   if(c==='(')depth++;else if(c===')')depth--;else if(c==='|')bar=!bar;
   if(depth||bar)continue;
   if('=≈≠<>≤≥'.includes(c))equals.push(i);
   else if((c==='+'||c==='−'||c==='-')&&i>0&&!/[=≈≠<>≤≥+−*/·(eE-]\s*$/.test(t.slice(0,i)))signs.push(i);
   else if(c==='/')slashes.push(i);
  }
  const split=(positions)=>{
   let last=0,result='';
   for(const i of positions){result+=render(t.slice(last,i))+mo(t[i]==='-'?'−':t[i]);last=i+1}
   return row(result+render(t.slice(last)));
  };
  if(equals.length)return split(equals);
  if(signs.length)return split(signs);
  if(slashes.length){const i=slashes.at(-1);return fraction(render(t.slice(0,i)),render(t.slice(i+1)))}
  const tokens=t.match(/\d+(?:[.,]\d+)?(?:[eE][+−-]?\d+)?|(?:arcsin|arccos|sin|cos|tan|ln|på)|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+|[₀₁₂₃₄₅₆₇₈₉ₙₖ]+|[^\s]/gu)||[];
  let out='';
  for(let i=0;i<tokens.length;i++){
   let x=tokens[i],node;
   if(/^\d/.test(x)){
    const [mant,exp]=x.toLowerCase().split('e');
    node=exp===undefined?mn(mant):row(mn(mant)+mo('·')+power(mn(10),(/^[−-]/.test(exp)?mo('−')+mn(exp.slice(1)):mn(exp.replace('+','')))));
   }else if(x==='√'&&/^\d/.test(tokens[i+1]||'')){node=tag('msqrt',mn(tokens[++i]))}
   else if(['sin','cos','tan','ln','arcsin','arccos'].includes(x))node=mi(x,true);
   else if(x==='på')node=tag('mtext',' på ');
   else if(/^[A-Za-zÅÄÖåäöµα-ωΑ-Ω]$/u.test(x))node=mi(x);
   else if(x==='('){let n=1,j=i+1;for(;j<tokens.length&&n;j++){if(tokens[j]==='(')n++;if(tokens[j]===')')n--}
    if(n){node=mo(x)}else{node=row(mo('(')+render(tokens.slice(i+1,j-1).join(' '))+mo(')'));i=j-1}
   }else node=mo(x==='-'?'−':x);
   const next=tokens[i+1];
   if(next&&[...next].every(c=>Object.hasOwn(superMap,c))){node=postfix(node,next,superMap,'msup');i++}
   else if(next&&[...next].every(c=>Object.hasOwn(subMap,c))){node=postfix(node,next,subMap,'msub');i++}
   out+=node;
  }
  return row(out);
 }
 let expr=String(s).trim(),suffix='';
 const units=['m/s²','m/s','N/C','N·s','m²','m³','Hz','Wb','Bq','J','N','C','T','K','V','kg','m','s'];
 for(const u of units)if(expr.endsWith(' '+u)){expr=expr.slice(0,-u.length).trimEnd();suffix=unit(u);break}
 return '<math xmlns="http://www.w3.org/1998/Math/MathML">'+row(render(expr)+(suffix?'<mspace width="0.25em"/>'+suffix:''))+'</math>';
};
function task(id,topic,serial=0){
 if(!lookup(id))return null;
 const k=2+Math.abs(Math.trunc(serial))%5, t=Number(topic);
 const step=(title,text,math='')=>({title,text,math:math?mml(math):''});
 const result=(prompt,expected,unit,hint,steps,figure,checkpoint=null)=>({id:id+'-'+t,prompt,expected:String(expected),unit,exact:true,tolerance:0,hint,steps,figure,checkpoint,errors:[],follow:'Förklara varför sambandet gäller i figuren.'});
 const choice=(prompt,options,correct,why,figure)=>({id:id+'-'+t,prompt,options,correct,steps:[step('Förklaring',why)],hint:'Jämför alternativen med figuren och definitionen.',figure,checkpoint:null,errors:[]});
 const cp=(prompt,expected,help)=>({prompt,expected:String(expected),help});
 const f=(type,v)=>fig(type,v);

 if(id==='live-norm-newton3'){
  const F=6*k,dt=k/10;
  if(t===0)return result('A trycker på B med '+F+' N. Hur stort är kraftbeloppet från B på A?',F,'N','Kraftparets båda krafter är lika stora.',[step('Avgränsa','A påverkar B. Motkraften verkar på A.'),step('Använd lagen','Newtons tredje lag ger lika stora, motriktade krafter.','F(B på A) = F(A på B)'),step('Resultat','Motkraftens belopp är samma som den givna kraftens.',F+' N')],f('force',{f:F}),cp('Vilket belopp anges för kraften från A?',F,'Läs värdet vid A:s kraftpil.'));
  if(t===1)return result('Två vagnar är i kontakt. A påverkar B med '+F+' N. Vagn B har massan '+k+' kg och inga andra horisontella krafter. Bestäm B:s acceleration i m/s².',6,'m/s²','Välj B som system och använd F=ma.',[step('Kraftpar','Kraften på B är '+F+' N. Motkraften verkar på A.'),step('Newtons andra lag','På B är resultantkraften lika med kontaktkraften.','F = ma'),step('Lös ut och sätt in','Dela med massan.','a = '+F+'/'+k+' = 6 m/s²')],f('acc',{m:k,f:F}));
  if(t===2)return choice('En hand trycker på en vägg. Vilket är kraftparet enligt Newtons tredje lag?',['Handens kraft på väggen och väggens kraft på handen.','Handens kraft och tyngdkraften på handen.','Väggens kraft och tyngdkraften på väggen.'],0,'Kraftparet består av två krafter mellan samma två föremål. De verkar på olika föremål.',f('force',{f:F}));
  return result('A och B påverkar varandra med '+F+' N under '+dt+' s. Kraften är konstant. Hur stort är kraftimpulsens belopp för B i N·s?',Number((F*dt).toPrecision(8)),'N·s','Kraft gånger tid ger kraftimpuls vid konstant kraft.',[step('Identifiera','Kraften på B är '+F+' N under '+dt+' s.'),step('Kraftimpuls','För konstant kraft gäller I=FΔt.','I = F Δt'),step('Beräkna','Multiplicera kraft med tiden.','I = '+F+' · '+dt+' = '+Number((F*dt).toPrecision(8))+' N·s')],f('force',{f:F}));
 }
 if(id==='live-norm-varme'){
  if(t===0)return choice('Två föremål har olika temperatur och kan utbyta värme. Vad sker spontant?',['Energi överförs från det varmare till det kallare.','Temperaturen är samma som överförd energi.','Energi går alltid från mindre till större massa.'],0,'Temperaturskillnaden driver värmeöverföringen. Vid jämvikt upphör nettotransporten.',f('heat'));
  if(t===1)return choice('Vilken process beskriver värmeledning genom en metallstav?',['Energi överförs genom växelverkan mellan närliggande partiklar.','Hela staven strömmar mot den kalla änden.','Energin överförs enbart som ljus genom vakuum.'],0,'Vid ledning överförs energi genom materialet utan att det som helhet strömmar.',f('heat'));
  if(t===2){const m=k,dt=k+1,c=4200,Q=m*dt*c;return result('I en modell värms '+m+' kg vatten '+dt+' K. Använd c = 4 200 J/(kg·K). Hur mycket energi behövs i J?',Q,'J','Använd Q=mcΔT när ingen fasövergång sker.',[step('Givet','Massan är '+m+' kg och temperaturändringen är '+dt+' K.'),step('Samband','Multiplicera massa, specifik värmekapacitet och temperaturändring.','Q = mcΔT'),step('Beräkna','Energin blir produkten.','Q = '+m+' · 4200 · '+dt+' = '+Q+' J')],f('thermal',{m,dt,c}),cp('Hur stor är temperaturändringen?',dt,'Läs ΔT i figuren.'))}
  return choice('Is vid 0 °C smälter vid normalt tryck. Vad händer med den tillförda energin under själva smältningen?',['Den används till fasövergången.','Den höjer alltid temperaturen direkt.','Den försvinner utan att påverka ämnet.'],0,'Under smältningen går energi till fasövergången. Temperaturen är då ungefär konstant.',f('phase'));
 }
 if(id==='live-norm-klang'){
  if(t===0||t===1){const base=80+k*20,n=t===0?2:3+k%3;return result('En harmonisk ton har grundfrekvensen '+base+' Hz. Bestäm frekvensen för harmonisk nummer '+n+' i Hz.',base*n,'Hz','Den n:te harmoniska har n gånger grundfrekvensen.',[step('Identifiera','Grundfrekvensen är '+base+' Hz och ordningstalet är '+n+'.'),step('Multiplicera','Frekvenserna i den harmoniska serien är heltalsmultiplar.','fₙ = n · f₁'),step('Resultat','Multiplicera.','f = '+n+' · '+base+' = '+base*n+' Hz')],f('wave',{n}),cp('Vilket är ordningstalet?',n,'Läs harmonisk nummer i frågan.'))}
  if(t===2){const f0=100*k,v=340;return {...result('En ljudvåg har frekvensen '+f0+' Hz och hastigheten 340 m/s. Bestäm våglängden i meter. Avrunda vid behov till fyra decimaler.',Number((v/f0).toFixed(4)),'m','Använd v=fλ.',[step('Samband','Hastigheten är frekvens gånger våglängd.','v = fλ'),step('Lös ut','Dela med frekvensen.','λ = v/f'),step('Beräkna','Sätt in värdena.','λ = 340/'+f0+' ≈ '+Number((v/f0).toFixed(4))+' m')],f('wave',{n:0})),exact:false,tolerance:0.00005}}
  return choice('Två instrument spelar samma grundfrekvens. Vad kan ge olika klang?',['Olika fördelning av övertonernas styrka.','Grundfrekvensen måste vara olika.','Alla ljudvågor har alltid samma form.'],0,'Övertonernas relativa styrkor påverkar den sammanlagda vågens form och klang.',f('wave',{n:2}));
 }
 if(id==='live-norm-emdemo'){
  if(t===0)return choice('Kryssen i figuren visar ett magnetfält in i bildplanet. Vilken riktning har B?',['In i bildplanet','Ut ur bildplanet','Uppåt i bildplanet'],0,'Kryss markerar en pil som går bort från betraktaren. En punkt markerar motsatt riktning.',f('mag'));
  if(t===3)return choice('Strömmen i figuren vänds medan magnetfältet är oförändrat. Åt vilket håll verkar då kraften?',['Åt höger','Åt vänster','Kraften försvinner'],0,'När strömmen vänds byter den magnetiska kraften riktning. Jämför med pilen i ursprungsläget.',f('mag'));
  if(t===1)return choice('I figuren går strömmen uppåt och magnetfältet in i bildplanet. Åt vilket håll verkar kraften på ledaren?',['Åt vänster','Åt höger','Uppåt'],0,'Använd högerhandsregeln för strömmens riktning och magnetfältet. Kraften pekar åt vänster, vinkelrätt mot båda.',f('mag'));
  const B=k/10,v=1000*k,q=2e-6,F=q*v*B;return result('En positiv laddning på 2 µC rör sig vinkelrätt mot ett fält på '+B+' T med '+v+' m/s. Bestäm kraftens belopp i N.',Number(F.toPrecision(8)),'N','Vid 90° är sin θ=1.',[step('Vinkel','Hastigheten står vinkelrätt mot fältet.'),step('Samband','Använd F=|q|vB sin θ.','F = |q|vB'),step('Sätt in','Omvandla mikroculomb till coulomb.','F = 0,000002 · '+v+' · '+B+' = '+Number(F.toPrecision(8))+' N')],f('particle',{v,B}),cp('Hur många coulomb är 2 µC?',0.000002,'Mikro betyder en miljondel.'));
 }
 if(id==='live-norm-emrakna'){
  if(t===0){const e=k*30,q=k,force=e*q*1e-6;return result('En positiv laddning på '+q+' µC placeras i ett elektriskt fält med styrkan '+e+' N/C. Bestäm kraftens belopp i N.',Number(force.toPrecision(8)),'N','Omvandla µC till C och använd F=qE.',[step('Omvandla','En mikroculomb är 10⁻⁶ C.','q = '+q+' · 10⁻⁶ C'),step('Samband','Kraften på en positiv laddning följer fältet.','F = qE'),step('Beräkna','Sätt in värdena.','F = '+q+' · 10⁻⁶ · '+e+' = '+Number(force.toPrecision(8))+' N')],f('electric',{e}));}
  if(t===2){const area=k/100,B=.2,phi=B*area;return result('En yta på '+area+' m² står vinkelrätt mot ett homogent fält på 0,2 T. Bestäm flödet i Wb.',Number(phi.toPrecision(8)),'Wb','När normalen följer fältet är cos θ=1.',[step('Vinkel','Normalen är parallell med fältet.'),step('Samband','Flödet är BA cos θ.','Φ = BA cos 0°'),step('Beräkna','Multiplicera fält och area.','Φ = 0,2 · '+area+' = '+Number(phi.toPrecision(8))+' Wb')],f('flux',{area,angle:0}),cp('Vad är ytans area i m²?',area,'Läs värdet i figuren.'));}
  if(t===3){const m=k*1e-27,v=k*1e4,E=.5*m*v*v;return result('En partikel med massan '+m.toExponential(2)+' kg har hastigheten '+v+' m/s. Beräkna rörelseenergin i J med klassisk mekanik.',Number(E.toPrecision(8)),'J','Använd Eₖ=mv²/2.',[step('Samband','Hastigheten ska kvadreras.','Eₖ = mv²/2'),step('Insättning','Sätt in massa och hastighet i SI-enheter.','Eₖ = '+m.toExponential(2)+' · ('+v+')²/2'),step('Resultat','Beräkna produkten.','Eₖ = '+Number(E.toPrecision(8))+' J')],f('motion',{v}));}
  const v=k*1000,B=.2,q=2e-6,F=q*v*B;return result('En laddning på 2 µC rör sig vinkelrätt mot ett magnetfält på 0,2 T med '+v+' m/s. Bestäm kraftens belopp i N.',Number(F.toPrecision(8)),'N','Använd F=|q|vB.',[step('Vinkel','Vinkelrät rörelse ger sin 90°=1.'),step('Samband','Använd laddning i coulomb.','F = |q|vB'),step('Beräkna','Multiplicera värdena.','F = 0,000002 · '+v+' · 0,2 = '+Number(F.toPrecision(8))+' N')],f('particle',{v,B}));
 }
 if(id==='live-norm-sincos'){
  if(t===1){const n=k;return result('Funktionen y=sin('+n+'x) använder grader för x. Hur lång är perioden i grader?',360/n,'°','Ett helt varv är 360°. Dividera med koefficienten.',[step('Grundperiod','Sinus upprepas efter 360°.'),step('Skala','Argumentet ökar '+n+' gånger så snabbt.','T = 360°/'+n),step('Resultat','Perioden är '+360/n+'°.','T = '+360/n+'°')],f('period',{amp:1,k:n}));}
  if(t===2){const a=k;return result('För y='+a+' sin x + 1, vad är amplituden?',a,'','Amplituden är avståndet från mittlinjen till maxvärdet.',[step('Mittlinje','Konstanten 1 flyttar mittlinjen till y=1.'),step('Amplitud','Koefficientens absolutbelopp ger amplituden.','A = |'+a+'| = '+a)],f('period',{amp:a,k:1,offset:1}));}
  if(t===3){const a=k;return result('En sinuskurva har största värdet '+(a+1)+' och minsta värdet '+(1-a)+'. Bestäm mittlinjens y-värde.',1,'','Mittlinjen ligger mitt emellan största och minsta värdet.',[step('Skriv värden','Max är '+(a+1)+' och min är '+(1-a)+'.'),step('Medelvärde','Ta medelvärdet av ytterlägena.','('+ (a+1)+' + '+(1-a)+')/2 = 1')],f('period',{amp:a,k:1,offset:1}));}
  return choice('Vilken koordinat på enhetscirkeln ger sinus för vinkeln?',['x-koordinaten','y-koordinaten','Radien'],1,'Sinus är y-koordinaten och cosinus är x-koordinaten.',f('graph',{angle:60}));
 }

 if(id==='live-norm-trigverk'){
  const ang=[30,45,60][k%3],sin={30:'1/2',45:'√2/2',60:'√3/2'}[ang],cos={30:'√3/2',45:'√2/2',60:'1/2'}[ang];
  if(t===0||t===1){
   const fn=t===0?'sin':'cos',value=t===0?sin:cos,range=t===0?'90':'180';
   return result('Lös '+fn+' v = '+value+' för 0° ≤ v ≤ '+range+'°. Ange vinkeln i grader.',ang,'°','Använd enhetscirkeln och kontrollera intervallet.',[
    step('Välj samband',fn==='sin'?'Sinus är punktens y-koordinat.':'Cosinus är punktens x-koordinat.'),
    step('Bestäm vinkeln','Specialvinklarna ger '+fn+' '+ang+'° = '+value+'.',fn+' '+ang+'° = '+value),
    step('Kontrollera intervallet',ang+'° ligger i det angivna intervallet.')],f('circle',{angle:ang}));
  }
  if(t===2)return result('En lösning till sin v = '+sin+' är '+ang+'°. Vilken vinkel i andra kvadranten är också en lösning?',180-ang,'°','Sinus är lika för spegelpunkter på var sin sida om y-axeln.',[
   step('Spegelpunkt','Spegelpunkterna har samma y-koordinat.'),step('Vinkel','Dra den första vinkeln från 180°.','v = 180° − '+ang+'° = '+(180-ang)+'°')],f('circle',{angle:180-ang}));
  const level={30:.5,45:Math.SQRT1_2,60:Math.sqrt(3)/2}[ang];
  return result('I grafen skär y=sin v den horisontella linjen y='+sin+' för 0° ≤ v ≤ 90°. Läs av den första koordinaten i skärningspunkten i grader.',ang,'°','Skärningspunkten har samma y-värde på båda graferna.',[
   step('Läs axlarna','Vinkel ligger på x-axeln och sinusvärde på y-axeln.'),
   step('Skärning','Hitta punkten där kurvan möter den horisontella linjen.','sin v = '+sin),
   step('Läs av','I intervallet är vinkeln '+ang+'°.','v = '+ang+'°')],f('graph',{angle:ang,level}));
 }
 if(id==='live-norm-trigverk'||id==='live-norm-enhetscirkel'){
  const ang=[30,45,60][k%3],useCos=t===1,exact=useCos?({30:'sqrt(3)/2',45:'sqrt(2)/2',60:'1/2'}[ang]):({30:'1/2',45:'sqrt(2)/2',60:'sqrt(3)/2'}[ang]);
  if(t===0||t===1){return result('Bestäm '+(useCos?'cos':'sin')+' '+ang+'° exakt. Skriv ett bråk eller ett rotuttryck.',exact,'','Läs koordinaten på enhetscirkeln eller använd en specialtriangel.',[step('Vinkel','Markera '+ang+'° från positiva x-axeln.'),step('Koordinat',useCos?'Cosinus är x-koordinaten.':'Sinus är y-koordinaten.'),step('Exakt värde','Använd 30°–60°–90°- eller 45°–45°–90°-triangeln.',(useCos?'cos':'sin')+' '+ang+'° = '+exact.replace('sqrt(2)','√2').replace('sqrt(3)','√3'))],f('circle',{angle:ang}));}
  if(t===2){const val=k%2?30:45;return result('Sinus är positiv och referensvinkeln är '+val+'°. Vilken vinkel i andra kvadranten har samma sinus? Svara i grader.',180-val,'°','Spegelpunkten ligger på andra sidan y-axeln.',[step('Symmetri','Samma y-koordinat fås genom spegling i y-axeln.'),step('Vinkel','Den nya vinkeln är supplementvinkeln.','180° − '+val+'° = '+(180-val)+'°')],f('circle',{angle:180-val}));}
  if(id==='live-norm-trigverk'){const n=k;return result('Lösningen till en sinusekvation upprepas med perioden 360°. Om en lösning är 30°, vilken är samma lösningsfamiljs vinkel efter '+n+' hela varv?',30+360*n,'°','Lägg till ett helt antal perioder.',[step('Period','Sinus upprepas efter 360°.'),step('Lägg till','Lägg till '+n+' varv.','30° + '+n+' · 360° = '+(30+360*n)+'°')],f('circle',{angle:30}));}
  const degrees=k*30;
  return result('Vinkeln är '+degrees+'°. Skriv den som en multipel av π radianer. Ange bara koefficienten framför π som ett bråk.',k+'/6','','180° motsvarar π radianer.',[step('Grundsamband','Ett halvt varv är 180° eller π radianer.'),step('Andel av ett halvt varv','Dela gradtalet med 180.','v/π = '+degrees+'/180 = '+k+'/6'),step('Tolka','Multiplicera koefficienten med π.','v = '+k+'π/6')],f('circle',{angle:degrees}));

 }
 return null;
}

function decorate(id,base,source,index){
 if(!lookup(id)||source.protected)return base;
 const t=topic(id,source.title,index),q=task(id,t,0);if(!q)return base;
 const prompt=q.prompt+(q.options?' Alternativ · '+q.options.join(' / '):'');
 const steps=q.steps.map(s=>({text:s.text,math:s.math||''}));
 const worked={label:'Förklarat övningsexempel',prompt,stages:steps,steps,requiresAttempt:true,figure:q.figure};
 const question={...worked,label:'Pröva ett exempel med figur'};
 return {...base,practiceTopic:t,worked,questions:[question],
  support:{...base.support,topic:t,stages:steps,explain:q.steps.map(s=>s.text).join(' '),
   prior:'Vilka givna värden och samband i figuren behöver du för att börja?',
   challenge:'Pröva en ny variant och motivera hur svaret påverkas.',
   answer:q.steps.map(s=>s.text).join(' ')}};
}
function mountConcepts(host,id,rows,navigate){
 if(!lookup(id))return;
 let box=host.querySelector('#norm-concepts');
 if(!box){box=document.createElement('section');box.id='norm-concepts';box.className='jafla-query';box.setAttribute('data-focus-exclude','');
  host.insertBefore(box,host.querySelector('nav')||host.firstChild)}
 const list=concepts(id,rows),signature=JSON.stringify(list);
 if(box.dataset.signature===signature)return;box.dataset.signature=signature;box.replaceChildren();
 if(!list.length){box.hidden=true;return}box.hidden=false;
 const heading=document.createElement('h2');heading.textContent='Lektionens begrepp';
 const label=document.createElement('label');label.htmlFor='norm-concept-search';label.textContent='Sök bland lektionens begrepp';
 const input=document.createElement('input');input.id='norm-concept-search';input.type='text';input.autocomplete='off';input.placeholder='Skriv en bokstav eller ett begrepp';
 input.setAttribute('role','combobox');input.setAttribute('aria-autocomplete','list');input.setAttribute('aria-expanded','false');input.setAttribute('aria-controls','norm-concept-options');
 const options=document.createElement('ul');options.id='norm-concept-options';options.setAttribute('role','listbox');options.setAttribute('aria-label','Begreppsförslag');options.hidden=true;
 const status=document.createElement('p');status.className='norm-concept-status';status.setAttribute('role','status');
 const details=document.createElement('div');details.setAttribute('aria-live','polite');
 let matches=[],active=-1;
 function close(){options.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');active=-1;status.textContent=''}
 function activate(i){active=i;[...options.children].forEach((el,n)=>el.setAttribute('aria-selected',String(n===i)));
  if(i>=0){input.setAttribute('aria-activedescendant',options.children[i].id);options.children[i].scrollIntoView({block:'nearest'})}else input.removeAttribute('aria-activedescendant')}
 function choose(i){const c=matches[i];if(!c)return;input.value=c.term;close();details.replaceChildren();
  const definition=document.createElement('p');definition.textContent=c.definition;
  const question=document.createElement('p');question.textContent=c.question;
  const open=document.createElement('button');open.type='button';open.textContent='Visa i lektionen';open.onclick=()=>navigate(c.slide-1);
  details.append(definition,question,open)}
 function suggest(){const query=fold(input.value.trim());matches=list.filter(c=>fold(c.term).includes(query));options.replaceChildren();active=-1;input.removeAttribute('aria-activedescendant');
  matches.forEach((c,i)=>{const item=document.createElement('li');item.id='norm-concept-option-'+i;item.setAttribute('role','option');item.setAttribute('aria-selected','false');item.textContent=c.term;
   item.addEventListener('pointerdown',e=>e.preventDefault());item.addEventListener('click',()=>choose(i));options.append(item)});
  options.hidden=!matches.length;input.setAttribute('aria-expanded',String(!!matches.length));
  status.textContent=matches.length?matches.length+' begrepp visas.':'Inga begrepp matchar sökningen.'}
 input.addEventListener('focus',suggest);
 input.addEventListener('input',()=>{details.replaceChildren();suggest()});
 input.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(!options.hidden||status.textContent){e.preventDefault();e.stopPropagation();close()}return}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(options.hidden)suggest();if(!matches.length)return;
   activate(e.key==='ArrowDown'?Math.min(active+1,matches.length-1):active<0?matches.length-1:Math.max(0,active-1));return}
  if(e.key==='Enter'&&!options.hidden&&matches.length){e.preventDefault();choose(active<0?0:active)}
 });
 box.addEventListener('focusout',e=>{if(!box.contains(e.relatedTarget))close()});
 label.append(input);box.append(heading,label,options,status,details);
}
root.J15NormTasks=Object.freeze({lessons:lessons.map(({id,title,course,route,topics})=>({id,title,course,path:route+'/',topics,summary:title})),concepts,topic,task,lookup,decorate,mountConcepts});
})(globalThis);
