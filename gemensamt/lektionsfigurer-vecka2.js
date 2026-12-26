/* Samma undervisningsfigurer i lektionsvyn och Jaflas sandboxade panel. */
(function(root){
  'use strict';
  const blue='#146b87', orange='#a34a24', green='#176a50', ink='#233f49';
  const text=(x,y,t,color=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="16">'+t+'</text>';
  const line=(x,y,X,Y,color=ink,width=2,dash='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+color+'" stroke-width="'+width+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
  const dot=(x,y,r,color)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
  const svg=(label,h,body)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'" width="100%" font-family="system-ui,sans-serif"><rect width="340" height="'+h+'" rx="10" fill="#eff6f5"/>'+body+'</svg>';
  function triangle(n,mode){
    const swap=mode==='swap',opp=swap?'b':'a',adj=swap?'a':'b';
    const vertical=n?(swap?blue:orange):ink,horizontal=n?(swap?orange:blue):ink;
    let body=line(57,155,257,155,horizontal,4)+line(257,155,257,45,vertical,4)+line(257,45,57,155,n?green:ink,4)+
      '<path d="M240 155V138H257" fill="none" stroke="'+ink+'" stroke-width="2"/>'+
      '<path d="'+(swap?'M257 75 A30 30 0 0 1 230.7 59.46':'M85.04 139.58 A32 32 0 0 1 89 155')+'" fill="none" stroke="'+ink+'" stroke-width="2"/>'+
      text(swap?235:107,swap?90:147,'v');
    if(n>=1)body+=text(157,180,swap?'b · motstående':'b · närliggande',horizontal)+text(298,96,'a',vertical)+text(298,116,swap?'närl.':'motst.',vertical)+text(148,88,'c',green);
    if(n>=2)body+=mode==='arcus'
      ?text(170,213,'tan v = a/b')+text(170,238,'v = arctan(a/b)')
      :text(170,213,'sin v = '+opp+'/c, cos v = '+adj+'/c')+text(170,238,'tan v = '+opp+'/'+adj);
    return svg('Rätvinklig triangel med vinkeln v '+(swap?'uppe till höger':'nere till vänster'),260,body);
  }
  function special(n,mode){
    const is45=mode==='square'||mode==='sin45',x=is45?96:145,y=180,X=is45?240:231,Y=is45?36:31;
    const steps={
      square:['d² = 1² + 1² = 2','d = √2'],
      sin45:['sin 45° = 1/√2 = √2/2','cos 45° = 1/√2 = √2/2'],
      equilateral:['h² = 2² − 1² = 3','h = √3'],
      ratios:['sin 30° = cos 60° = 1/2','sin 60° = cos 30° = √3/2'],
      tangent:['tan 60° = √3/1 = √3','tan 30° = 1/√3 = √3/3']
    };
    const derive=mode==='square'||mode==='equilateral';
    let body=line(x,y,X,y,blue,4)+line(x,y,x,Y,orange,4)+line(x,Y,X,y,green,4)+
      '<path d="M'+x+' 163h17v17" fill="none" stroke="'+ink+'"/>'+
      text((x+X)/2,203,'1',blue)+text(x-24,112,is45?'1':derive&&n<2?'h':'√3',orange)+
      text(is45?200:219,104,is45?(derive&&n<2?'d':'√2'):'2',green)+
      text(X-(is45?44:32),y-9,is45?'45°':'60°')+text(x+(is45?24:21),Y+(is45?56:84),is45?'45°':'30°');
    if(is45)body+=line(X,y,X,Y,'#92aaa9',1,'5 4')+line(X,Y,x,Y,'#92aaa9',1,'5 4');
    else body+=line(x,Y,2*x-X,y,'#92aaa9',1,'5 4')+line(2*x-X,y,x,y,'#92aaa9',1,'5 4');
    if(n>=1)body+=text(170,233,steps[mode][0]);
    if(n>=2)body+=text(170,258,steps[mode][1]);
    return svg(is45?'Halv kvadrat med kateterna 1':'Halv liksidig triangel med hypotenusan 2',278,body);
  }
  function circle(n,mode){
    const cx=170,cy=142,r=92;
    const px=cx+Math.round(r*.8),py=cy-Math.round(r*.6);
    let b='<circle cx="170" cy="142" r="92" fill="none" stroke="'+ink+'" stroke-width="2"/>'+line(52,cy,293,cy)+line(cx,260,cx,20)+text(304,147,'x')+text(181,19,'y')+
      line(cx,cy,px,py,green,3)+dot(px,py,5,green)+text(px+15,py-12,'P')+text(196,106,'1',green)+
      '<path d="M192 142 A22 22 0 0 0 187.6 128.8" fill="none" stroke="'+ink+'" stroke-width="2"/>'+text(205,136,'v');
    if(n>=1)b+=line(px,py,px,cy,orange,3,'5 3')+line(cx,cy,px,cy,blue,4)+text(209,161,'cos v',blue)+text(px+42,115,'sin v',orange);
    if(n>=2){
      if(mode==='y')b+=line(cx,cy,2*cx-px,py,green,3)+dot(2*cx-px,py,5,green)+line(2*cx-px,py,px,py,orange,2,'5 3')+text(97,py-12,'Q')+text(170,281,'Samma y · motsatt x');
      else if(mode==='x')b+=line(cx,cy,px,2*cy-py,green,3)+dot(px,2*cy-py,5,green)+line(px,py,px,2*cy-py,orange,2,'5 3')+text(px+14,2*cy-py+22,'Q')+text(170,281,'Samma x · motsatt y');
      else b+=text(170,281,mode==='tangent'?'tan v = sin v / cos v   (cos v ≠ 0)':'P = (cos v, sin v)');
    }
    return svg('Enhetscirkel med koordinatprojektioner och eventuell spegling',300,b);
  }
  function decay(n,mode){
    let b=line(45,180,316,180)+line(45,180,45,24)+text(25,21,mode==='activity'?'A/A₀':'N/N₀')+text(307,218,'t/T½');
    const y=v=>180-140*v,x=t=>45+85*t;
    let d='M45 40';
    for(let i=1;i<=60;i++){let t=i/20;d+='L'+x(t)+' '+y(Math.pow(.5,t));}
    b+='<path d="'+d+'" stroke="'+green+'" stroke-width="3" fill="none"/>';
    for(let i=0;i<=Math.min(n,3);i++){const h=Math.pow(.5,i);b+=dot(x(i),y(h),5,orange)+line(45,y(h),x(i),y(h),orange,1,'4 4')+line(x(i),180,x(i),y(h),blue,1,'4 4')+text(x(i),200,String(i))+text(23,y(h)+5,['1','½','¼','⅛'][i]);}
    if(mode==='carbon'&&n>0)b+=text(170,248,n+' · 5 730 år = '+['','5 730','11 460','17 190'][n]+' år');
    return svg('Exponentiell sönderfallskurva, tid i halveringstider',mode==='carbon'?264:228,b);
  }
  function balance(n,mode){
    if(mode==='mass'){
      let b=text(85,30,'Fria nukleoner')+text(255,30,'Bunden kärna');
      [[60,92],[110,92]].forEach(([x,y],i)=>{b+=dot(x,y,15,i===0?blue:orange)+text(x,y+5,i===0?'p':'n','#fff')});
      [[243,92],[265,92]].forEach(([x,y],i)=>{b+=dot(x,y,15,i===0?blue:orange)+text(x,y+5,i===0?'p':'n','#fff')});
      if(n)b+=text(170,94,'→',green)+text(170,165,'m(fria) > m(kärna)');
      if(n>=2)b+=text(170,193,'Δm = m(fria) − m(kärna)')+text(170,220,'E = Δm · c²');
      return svg('Deuterium: samma proton och neutron fria och bundna',240,b);
    }
    let b=text(170,24,'A uppe · Z nere');
    const isBeta=mode==='beta',isPlus=mode==='plus',isGamma=mode==='gamma',isAtom=mode==='atom';
    if(isAtom){let a=text(170,30,'Helium-4');[[150,80],[190,80],[150,120],[190,120]].forEach(([x,y],i)=>{a+=dot(x,y,18,i<2?blue:orange)+text(x,y+5,i<2?'p':'n','#fff')});if(n)a+=text(170,169,'Z = 2 protoner');if(n>=2)a+=text(170,198,'A = 4 nukleoner');return svg('Heliumkärna med två protoner och två neutroner',220,a)}
    if(isGamma){let a=line(50,58,140,58,green,4)+line(50,170,140,170,green,4)+text(95,42,'Exciterat')+text(95,192,'Grundtillstånd');if(n)a+=line(94,58,94,165,orange,3)+text(109,117,'↓')+text(232,108,'γ');if(n>=2)a+=text(238,144,'A och Z bevaras');return svg('Kärnans övergång mellan två energinivåer',220,a)}
    const a=isBeta?'14':isPlus?'18':'241',z=isBeta?'6':isPlus?'9':'95';
    const nuclide=(x,A,Z,symbol)=>text(x-15,70,A)+text(x-15,99,Z)+text(x+14,88,symbol);
    if(mode==='aluminium'){
      b+=nuclide(42,'27','13','Al')+text(82,88,'+')+nuclide(120,'4','2','He')+text(166,88,'→')+nuclide(218,'30','15','P')+text(259,88,'+')+nuclide(301,n>=2?'1':'A',n>=2?'0':'Z',n>=2?'n':'?');
      if(n>=1)b+=text(170,145,'27 + 4 = 30 + A  ⇒  A = 1');
      if(n>=2)b+=text(170,179,'13 + 2 = 15 + Z  ⇒  Z = 0')+text(170,208,'En neutron');
      return svg('Kontroll av masstal och laddning i aluminiumuppgiften',230,b);
    }
    b+=nuclide(63,a,z,isBeta?'C':isPlus?'F':'Am')+text(140,89,'→');
    if(n>=1)b+=nuclide(199,isBeta?'14':isPlus?'18':'237',isBeta?'7':isPlus?'8':'93',isBeta?'N':isPlus?'O':'Np')+text(249,89,'+')+nuclide(298,isBeta||isPlus?'0':'4',isBeta?'−1':isPlus?'+1':'2',isBeta?'e⁻':isPlus?'e⁺':'He');
    if(n>=1&&(isBeta||isPlus))b+=text(170,119,isBeta?'+ ν̄ₑ':'+ νₑ');
    if(n>=2)b+=text(170,154,isBeta?'14 = 14 + 0 + 0':isPlus?'18 = 18 + 0 + 0':'241 = 237 + 4')+text(170,181,isBeta?'6 = 7 − 1 + 0':isPlus?'9 = 8 + 1 + 0':'95 = 93 + 2')+(isBeta?text(170,209,'+ elektronantineutrino (ν̄ₑ)'):isPlus?text(170,209,'+ elektronneutrino (νₑ)'):'');
    return svg('Bevarande av masstal och laddning vid sönderfall',230,b);
  }
  const specs={
    nuclear:[
      [1,'Atomnummer','Z',['protoner'],'Atomnumret är antalet protoner i kärnan. Masstalet är summan av protoner och neutroner.','Vad är lika hos isotoper av samma grundämne?',balance,'atom'],
      [3,'Alfasönderfall','α',['alfa','masstal','atomnummer'],'Kärnan avger två protoner och två neutroner. A minskar med fyra och Z med två.','Vad är dotterkärnans masstal om A från början är 226?',balance,'alpha'],
      [4,'Betasönderfall','β⁻',['beta','betaminus'],'Vid beta minus omvandlas en neutron till en proton, en elektron och en antineutrino. A bevaras och Z ökar med ett.','Vad händer med Z vid beta plus?',balance,'beta'],
      [4,'Beta plus','β⁺',['betaplus','positron'],'En proton omvandlas till en neutron, en positron och en neutrino. A bevaras och Z minskar med ett.','Vad händer med Z vid beta minus?',balance,'plus'],
      [5,'Gammasönderfall','γ',['gammastrålning'],'Kärnan övergår till en lägre energinivå och avger en foton. A och Z är oförändrade.','Vad avgör energin hos fotonen?',balance,'gamma'],
      [7,'Reaktionsformel','',['laddning','bevarande'],'Kontrollera summan av masstalen och summan av laddningstalen på vardera sida.','Vilken partikel har A = 1 och Z = 0?',balance,'aluminium'],
      [8,'Massdefekt','Δm',['massa','bindningsenergi'],'De fria nukleonernas sammanlagda massa överstiger den bundna kärnans massa. Skillnaden motsvarar bindningsenergin enligt E = Δm c².','Vad händer med energin om massdefekten fördubblas?',balance,'mass']
    ],
    decay:[
      [4,'Halveringstid','T½',['halvering','moderkärnor'],'Efter varje halveringstid återstår i genomsnitt hälften av de ännu osönderfallna kärnorna.','Hur stor del återstår efter fyra halveringstider?',decay,'number'],
      [5,'Aktivitet','A',['becquerel','bq','sönderfall per sekund'],'Antalet sönderfall per sekund. Vid konstant sönderfallskonstant är A proportionell mot N.','Om A₀ = 800 Bq, hur stor är A efter två halveringstider?',decay,'activity'],
      [6,'Sönderfallslagen','N',['exponentialfunktion','sönderfall'],'N = N₀ · (1/2) upphöjt till t/T½. Varje lika långt tidsintervall ger samma relativa minskning.','Är antalet som sönderfaller lika stort varje halveringstid?',decay,'number'],
      [7,'Sönderfallskonstant','λ',['lambda'],'Sönderfallskonstanten är ln 2 delat med halveringstiden. Den anger sönderfallstakten per kvarvarande kärna.','Vad händer med λ när halveringstiden fördubblas?',decay,'number'],
      [10,'Kol-14','¹⁴C',['datering','kol14'],'Efter döden upphör upptaget av kol, medan kol-14 fortsätter att sönderfalla.','Om 1/8 av kol-14 återstår, hur många år har gått? Använd halveringstiden 5 730 år.',decay,'carbon']
    ],
    triangle:[
      [2,'Hypotenusa','c',['hypotenusan'],'Sidan mittemot den räta vinkeln.','Byter den namn om du byter spetsig vinkel?',triangle,'normal'],
      [2,'Motstående katet','b',['katet','motstående'],'Kateten mittemot den valda spetsiga vinkeln. Här är det b.','Vilken katet blir motstående om du byter spetsig vinkel?',triangle,'swap'],
      [3,'Sinus','sin',['sin v'],'Motstående katet dividerad med hypotenusan.','Vad händer med kvoten om alla sidor fördubblas?',triangle,'normal'],
      [3,'Cosinus','cos',['cos v','närliggande katet'],'Närliggande katet dividerad med hypotenusan.','Vilka två sidor ska du använda för den andra spetsiga vinkeln?',triangle,'normal'],
      [3,'Tangens','tan',['tan v'],'Motstående katet dividerad med närliggande katet.','Vilken kvot får du i en rätvinklig likbent triangel?',triangle,'normal'],
      [7,'Arcusoperation','arcsin',['arccos','arctan','vinkel'],'Arcusoperationen ger vinkeln utifrån den kända trigonometriska kvoten.','Vilken arcusoperation passar när båda kateterna är givna?',triangle,'arcus']
    ],
    exact:[
      [2,'Pythagoras sats','',['pythagoras'],'Kvadraten på hypotenusan är summan av kvadraterna på kateterna.','Vad blir hypotenusan när båda kateterna är 2?',special,'square'],
      [3,'Exakt sinus för 45°','sin 45°',['45 grader','sin 45'],'Läs motstående katet 1 och hypotenusa √2. Kvoten kan skrivas √2/2.','Varför har cos 45° samma värde?',special,'sin45'],
      [4,'Halv liksidig triangel','',['30 grader','60 grader'],'Dela en liksidig triangel med sidan 2 längs höjden. Kateterna blir 1 och √3.','Vilken katet är motstående 30°?',special,'equilateral'],
      [5,'Exakta trigonometriska värden','',['sin 30','cos 60','sin 60','cos 30'],'Använd kvoterna i den halva liksidiga triangeln med hypotenusan 2.','Varför är sin 30° och cos 60° lika?',special,'ratios'],
      [6,'Tangens','tan',['tan 30','tan 60'],'Dividera sinus med cosinus för samma vinkel.','Vilka kateter bildar kvoten för 60°?',special,'tangent']
    ],
    circle:[
      [3,'Enhetscirkel','r=1',['cirkel'],'Cirkeln har centrum i origo och radien ett.','Vilka koordinater har punkten längst till höger?',circle,'normal'],
      [4,'Sinus','sin',['y koordinat'],'Sinus är y-koordinaten på enhetscirkeln.','Vilket tecken har sinus under x-axeln?',circle,'normal'],
      [4,'Cosinus','cos',['x koordinat'],'Cosinus är x-koordinaten på enhetscirkeln.','Vilket tecken har cosinus till vänster om y-axeln?',circle,'normal'],
      [4,'Tangens','tan',['sin genom cos'],'Tangens är sinus dividerat med cosinus när cosinus inte är noll.','Varför är tan 90° odefinierad?',circle,'tangent'],
      [7,'Spegling i y-axeln','',['sinusekvation','samma sinus'],'Punkterna har samma y-koordinat och motsatta x-koordinater.','Vilken vinkel har samma sinus som 30° mellan 0° och 180°?',circle,'y'],
      [8,'Spegling i x-axeln','',['cosinusekvation','samma cosinus'],'Punkterna har samma x-koordinat och motsatta y-koordinater.','Vilken positiv vinkel under 360° har samma cosinus som 40°?',circle,'x']
    ]
  };
  function concepts(kind){return (specs[kind]||[]).map(([slide,term,symbol,aliases,definition,question])=>({slide,term,symbol,aliases,definition,question}));}
  function find(kind,term){return (specs[kind]||[]).find(s=>s[1]===term);}
  function figure(kind,term,step=3){
    const s=find(kind,term);if(!s)return null;
    const f=document.createElement('figure');f.className='week2-figure';f.style.cssText='max-width:28rem;margin:0.6em auto;min-width:0';
    f.innerHTML=s[6](step,s[7]);return f;
  }
  const prompts={
    nuclear:{1:'Vad anger A och Z i helium-4?',3:'Hur förändras A och Z?',4:'Vad händer med A och Z när en neutron blir en proton?',5:'Vad ändras när kärnan avger en gammafoton?',7:'Vilket A och Z måste den okända partikeln ha?',8:'Vilken massa är större, de fria nukleonernas eller kärnans?'},
    decay:{4:'Förutsäg andelen som återstår efter en, två och tre halveringstider.',5:'Hur ändras aktiviteten efter en halveringstid?',6:'Är minskningen lika stor i varje intervall?',7:'Hur hänger halveringstid och kurvans form ihop?',10:'Hur stor andel kol-14 finns kvar efter två halveringstider?'},
    triangle:{2:'Vilka sidor byter namn när du byter vinkel?',3:'Vilka två sidor ingår i varje kvot?',7:'Hur bestämmer du vinkeln när du känner kateterna?'},
    exact:{2:'Bestäm diagonalen med Pythagoras.',3:'Vilka sidor bildar sinus och cosinus?',4:'Bestäm höjden i den liksidiga triangeln.',5:'Läs de exakta kvoterna från samma triangel.',6:'Vilka kateter ska du dividera?'},
    circle:{3:'Vad betyder radien ett?',4:'Var läser du av sinus och cosinus?',7:'Vilken koordinat behålls vid spegling?',8:'Vilken koordinat behålls vid spegling?'}
  };
  function attach(kind){
    const slides=[...document.querySelectorAll('main .slide')];
    for(const [number,prompt] of Object.entries(prompts[kind]||{})){
      const slide=slides[Number(number)-1];if(!slide)continue;
      const s=specs[kind].find(s=>s[0]===Number(number));if(!s)continue;
      const box=document.createElement('details');box.className='week2-explanation';
      const summary=document.createElement('summary');summary.textContent='Följ resonemanget i figuren';
      const q=document.createElement('p');q.textContent=prompt;
      const holder=document.createElement('div'),next=document.createElement('button'),caption=document.createElement('p');
      next.type='button';next.textContent='Visa nästa steg';
      const comparison=kind==='nuclear'&&number==='4'?find(kind,'Beta plus'):
        kind==='triangle'&&number==='2'?find(kind,'Motstående katet'):null;
      const swap=comparison?document.createElement('button'):null;
      let stage=0,current=s;
      const maxStep=kind==='decay'?3:2;
      caption.setAttribute('aria-live','polite');
      box.dataset.reasoning='motivation';
      box.id='week2-'+kind+'-'+number;
      const paint=()=>{
        holder.replaceChildren(figure(kind,current[1],stage));
        const other=current!==s;
        q.textContent=other?(kind==='nuclear'?'Vad händer med A och Z när en proton blir en neutron?':'Vilken katet ligger nu mittemot v?'):prompt;
        if(swap)swap.textContent=kind==='nuclear'?(other?'Tillbaka till beta minus':'Jämför med beta plus'):'Byt referensvinkel';
        let message=stage===0?'Förutsäg innan du går vidare.':'Följ markeringen. Förklara vad som har ändrats.';
        if(kind==='decay'&&stage>0)message=['','Hälften återstår.','Hälften av en halv är en fjärdedel.','Hälften av en fjärdedel är en åttondel.'][stage];
        if(kind==='triangle'&&stage===1)message='Orange markerar motstående katet och blått närliggande katet. Hypotenusan är grön.';
        if(kind==='nuclear'&&number==='7'&&stage===1)message='Masstalet är nu känt. Bestäm laddningstalet innan nästa steg.';
        if(kind==='nuclear'&&number==='4'&&stage===1)message='Jämför laddningstalen på var sida om pilen. Hur stor är summan till höger?';
        if(stage===maxStep)message=kind==='decay'?message+' '+current[4]:current[4];
        caption.textContent=message;
        next.textContent=stage===maxStep?'Börja om':'Visa nästa steg';
      };
      next.addEventListener('click',()=>{stage=stage===maxStep?0:stage+1;paint();});
      box.append(summary,q,holder,caption,next);
      if(swap){
        swap.type='button';
        swap.onclick=()=>{current=current===s?comparison:s;paint();};
        box.append(swap);
      }
      paint();
      const target=slide.querySelector('.illustrated-solution,.grid,.layout')||slide.querySelector('h1');
      target?.after(box);
      slide.addEventListener('lesson:reset',()=>{box.open=false;current=s;stage=0;paint();});
      new MutationObserver(()=>{if(!slide.classList.contains('active')){box.open=false;current=s;stage=0;paint();}}).observe(slide,{attributes:true,attributeFilter:['class']});
    }
  }
  root.Week2Figures={concepts,figure,attach};
  const kind=typeof document!=='undefined'&&document.currentScript?.dataset.week2Kind;
  if(kind)attach(kind);
})(globalThis);
