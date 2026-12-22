/* Samma undervisningsfigurer i lektionsvyn och Jaflas sandboxade panel. */
(function(root){
  'use strict';
  const blue='#146b87', orange='#a34a24', green='#176a50', ink='#233f49';
  const text=(x,y,t,color=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="16">'+t+'</text>';
  const line=(x,y,X,Y,color=ink,width=2,dash='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+color+'" stroke-width="'+width+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
  const dot=(x,y,r,color)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
  const svg=(label,h,body)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'" width="100%" font-family="system-ui,sans-serif"><rect width="340" height="'+h+'" rx="10" fill="#eff6f5"/>'+body+'</svg>';
  const triangle=(n,mode)=>{
    const x=65,y=155,X=265,Y=45;
    let body=line(x,y,X,y,n>=1?blue:ink,4)+line(X,y,X,Y,n>=1?orange:ink,4)+line(X,Y,x,y,n>=1?green:ink,4)+
      '<path d="M248 155V138H265" fill="none" stroke="'+ink+'" stroke-width="2"/>'+
      text(mode==='swap'?245:108,mode==='swap'?82:148,'v');
    if(n>=1)body+=text(165,180,mode==='swap'?'b · motstående':'b · närliggande',blue)+text(301,96,'a',orange)+text(301,116,mode==='swap'?'närl.':'motst.',orange)+text(155,87,'c',green);
    if(n>=2)body+=text(170,213,mode==='swap'?'sin v = b/c, cos v = a/c':'sin v = a/c, cos v = b/c')+
      text(170,238,mode==='swap'?'tan v = b/a':'tan v = a/b');
    return svg('Rätvinklig triangel med markerad referensvinkel',260,body);
  };
  function special(n,mode){
    const is45=mode==='square',x=84,y=180,X=is45?228:170,Y=is45?36:31;
    let body=line(x,y,X,y,blue,4)+line(x,y,x,Y,orange,4)+line(x,Y,X,y,green,4)+
      '<path d="M84 163H101V180" fill="none" stroke="'+ink+'"/>'+
      text(128,203,'1',blue)+text(56,102,is45?'1':n?'√3':'h',orange)+text(is45?182:162,91,is45?(n?'√2':'d'):'2',green)+text(X-19,y-9,is45?'45°':'60°')+text(x+23,Y+41,is45?'45°':'30°');
    if(is45)body+=line(X,y,X,Y,'#92aaa9',1,'5 4')+line(X,Y,x,Y,'#92aaa9',1,'5 4');
    else body+=line(x,Y,2*x-X,y,'#92aaa9',1,'5 4')+line(2*x-X,y,x,y,'#92aaa9',1,'5 4');
    if(n>=2)body+=text(170,233,is45?'d² = 1² + 1²':'h² = 2² − 1²')+text(170,258,is45?'d = √2':'h = √3');
    return svg(is45?'Halv kvadrat med kateterna 1':'Halv liksidig triangel med hypotenusan 2',278,body);
  }
  function circle(n,mode){
    const cx=170,cy=142,r=92;
    const px=cx+Math.round(r*.8),py=cy-Math.round(r*.6);
    let b='<circle cx="170" cy="142" r="92" fill="none" stroke="'+ink+'" stroke-width="2"/>'+line(52,cy,293,cy)+line(cx,260,cx,20)+text(304,147,'x')+text(181,19,'y')+
      line(cx,cy,px,py,green,3)+dot(px,py,5,green)+text(px+15,py-12,'P')+text(196,106,'1',green);
    if(n>=1)b+=line(px,py,px,cy,orange,3,'5 3')+line(cx,cy,px,cy,blue,4)+text(209,161,'cos v',blue)+text(px+23,115,'sin v',orange);
    if(n>=2){
      if(mode==='y')b+=line(cx,cy,2*cx-px,py,green,3)+dot(2*cx-px,py,5,green)+line(2*cx-px,py,px,py,orange,2,'5 3')+text(97,py-12,'Q')+text(170,281,'Samma y · motsatt x');
      else if(mode==='x')b+=line(cx,cy,px,2*cy-py,green,3)+dot(px,2*cy-py,5,green)+line(px,py,px,2*cy-py,orange,2,'5 3')+text(px+14,2*cy-py+22,'Q')+text(170,281,'Samma x · motsatt y');
      else b+=text(170,281,'P = (cos v, sin v)');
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
    return svg('Exponentiell sönderfallskurva, tid i halveringstider',222,b);
  }
  function balance(n,mode){
    if(mode==='mass'){
      let b=text(85,30,'Fria nukleoner')+text(255,30,'Bunden kärna');
      [[60,70],[110,70],[60,114],[110,114]].forEach(([x,y],i)=>{b+=dot(x,y,15,i<2?blue:orange)+text(x,y+5,i<2?'p':'n','#fff')});
      [[243,80],[265,80],[243,102],[265,102]].forEach(([x,y],i)=>{b+=dot(x,y,12,i<2?blue:orange)+text(x,y+5,i<2?'p':'n','#fff')});
      if(n)b+=text(170,94,'→',green)+text(170,165,'m(fria) > m(kärna)');
      if(n>=2)b+=text(170,193,'Δm = m(fria) − m(kärna)')+text(170,220,'E = Δm · c²');
      return svg('Samma fyra nukleoner fria och bundna',240,b);
    }
    let b=text(170,24,'A uppe · Z nere');
    const isBeta=mode==='beta',isPlus=mode==='plus',isGamma=mode==='gamma',isAtom=mode==='atom';
    if(isAtom){let a=text(170,30,'Helium-4');[[150,80],[190,80],[150,120],[190,120]].forEach(([x,y],i)=>{a+=dot(x,y,18,i<2?blue:orange)+text(x,y+5,i<2?'p':'n','#fff')});if(n)a+=text(170,169,'Z = 2 protoner');if(n>=2)a+=text(170,198,'A = 4 nukleoner');return svg('Heliumkärna med två protoner och två neutroner',220,a)}
    if(isGamma){let a=line(50,58,140,58,green,4)+line(50,170,140,170,green,4)+text(95,42,'Exciterat')+text(95,192,'Grundtillstånd');if(n)a+=line(94,58,94,165,orange,3)+text(109,117,'↓')+text(232,108,'γ');if(n>=2)a+=text(238,144,'A och Z bevaras');return svg('Kärnans övergång mellan två energinivåer',220,a)}
    const a=isBeta?'14':isPlus?'22':'241',z=isBeta?'6':isPlus?'11':'95';
    const nuclide=(x,A,Z,symbol)=>text(x-15,70,A)+text(x-15,99,Z)+text(x+14,88,symbol);
    b+=nuclide(63,a,z,isBeta?'C':isPlus?'Na':'Am')+text(140,89,'→');
    if(n>=1)b+=nuclide(199,isBeta?'14':isPlus?'22':'237',isBeta?'7':isPlus?'10':'93',isBeta?'N':isPlus?'Ne':'Np')+text(249,89,'+')+nuclide(298,isBeta||isPlus?'0':'4',isBeta?'−1':isPlus?'+1':'2',isBeta?'e⁻':isPlus?'e⁺':'He');
    if(n>=2)b+=text(170,154,isBeta?'14 = 14 + 0':isPlus?'22 = 22 + 0':'241 = 237 + 4')+text(170,181,isBeta?'6 = 7 − 1':isPlus?'11 = 10 + 1':'95 = 93 + 2')+(isBeta?text(170,209,'Även en antineutrino avges'):isPlus?text(170,209,'Även en neutrino avges'):'');
    return svg('Bevarande av masstal och laddning vid sönderfall',230,b);
  }
  const specs={
    nuclear:[
      [1,'Atomnummer','Z',['protoner'],'Atomnumret är antalet protoner i kärnan. Masstalet är summan av protoner och neutroner.','Vad är lika hos isotoper av samma grundämne?',balance,'atom'],
      [3,'Alfasönderfall','α',['alfa','masstal','atomnummer'],'Kärnan avger två protoner och två neutroner. A minskar med fyra och Z med två.','Vad är dotterkärnans masstal om A från början är 226?',balance,'alpha'],
      [4,'Betasönderfall','β⁻',['beta','betaminus'],'Vid beta minus omvandlas en neutron till en proton, en elektron och en antineutrino. A bevaras och Z ökar med ett.','Vad händer med Z vid beta plus?',balance,'beta'],
      [4,'Beta plus','β⁺',['betaplus','positron'],'En proton omvandlas till en neutron, en positron och en neutrino. A bevaras och Z minskar med ett.','Vad händer med Z vid beta minus?',balance,'plus'],
      [5,'Gammasönderfall','γ',['gammastrålning'],'Kärnan övergår till en lägre energinivå och avger en foton. A och Z är oförändrade.','Vad avgör energin hos fotonen?',balance,'gamma'],
      [7,'Reaktionsformel','',['laddning','bevarande'],'Kontrollera summan av masstalen och summan av laddningstalen på vardera sida.','Hur förändras Z om en alfapartikel avges?',balance,'alpha'],
      [8,'Massdefekt','Δm',['massa','bindningsenergi'],'De fria nukleonernas sammanlagda massa överstiger den bundna kärnans massa. Skillnaden motsvarar bindningsenergin enligt E = Δm c².','Vad händer med energin om massdefekten fördubblas?',balance,'mass']
    ],
    decay:[
      [4,'Halveringstid','T½',['halvering','moderkärnor'],'Efter varje halveringstid återstår i genomsnitt hälften av de ännu osönderfallna kärnorna.','Hur stor del återstår efter fyra halveringstider?',decay,'number'],
      [5,'Aktivitet','A',['becquerel','bq','sönderfall per sekund'],'Antalet sönderfall per sekund. Vid konstant sönderfallskonstant är A proportionell mot N.','Om A₀ = 800 Bq, hur stor är A efter två halveringstider?',decay,'activity'],
      [6,'Sönderfallslagen','N',['exponentialfunktion','sönderfall'],'N = N₀ · (1/2) upphöjt till t/T½. Varje lika långt tidsintervall ger samma relativa minskning.','Är antalet som sönderfaller lika stort varje halveringstid?',decay,'number'],
      [7,'Sönderfallskonstant','λ',['lambda'],'Sönderfallskonstanten är ln 2 delat med halveringstiden. Den anger sönderfallstakten per kvarvarande kärna.','Vad händer med λ när halveringstiden fördubblas?',decay,'number'],
      [10,'Kol-14','¹⁴C',['datering','kol14'],'Efter döden upphör upptaget av kol, medan kol-14 fortsätter att sönderfalla.','Om 1/8 av kol-14 återstår, hur många år har gått?',decay,'number']
    ],
    triangle:[
      [2,'Hypotenusa','c',['hypotenusan'],'Sidan mittemot den räta vinkeln.','Byter den namn om du byter spetsig vinkel?',triangle,'normal'],
      [2,'Motstående katet','a',['katet','motstående'],'Kateten mittemot den valda spetsiga vinkeln.','Vilken katet blir motstående om du byter spetsig vinkel?',triangle,'swap'],
      [3,'Sinus','sin',['sin v'],'Motstående katet dividerad med hypotenusan.','Vad händer med kvoten om alla sidor fördubblas?',triangle,'normal'],
      [3,'Cosinus','cos',['cos v','närliggande katet'],'Närliggande katet dividerad med hypotenusan.','Vilka två sidor ska du använda för den andra spetsiga vinkeln?',triangle,'normal'],
      [3,'Tangens','tan',['tan v'],'Motstående katet dividerad med närliggande katet.','Vilken kvot får du i en rätvinklig likbent triangel?',triangle,'normal'],
      [7,'Arcusoperation','arcsin',['arccos','arctan','vinkel'],'Arcusoperationen ger vinkeln utifrån den kända trigonometriska kvoten.','Vilken arcusoperation passar när båda kateterna är givna?',triangle,'normal']
    ],
    exact:[
      [2,'Pythagoras sats','',['pythagoras'],'Kvadraten på hypotenusan är summan av kvadraterna på kateterna.','Vad blir hypotenusan när båda kateterna är 2?',special,'square'],
      [3,'Exakt sinus för 45°','sin 45°',['45 grader','sin 45'],'Läs motstående katet 1 och hypotenusa √2. Kvoten kan skrivas √2/2.','Varför har cos 45° samma värde?',special,'square'],
      [4,'Halv liksidig triangel','',['30 grader','60 grader'],'Dela en liksidig triangel med sidan 2 längs höjden. Kateterna blir 1 och √3.','Vilken katet är motstående 30°?',special,'equilateral'],
      [5,'Exakta trigonometriska värden','',['sin 30','cos 60','sin 60','cos 30'],'Använd kvoterna i den halva liksidiga triangeln med hypotenusan 2.','Varför är sin 30° och cos 60° lika?',special,'equilateral'],
      [6,'Tangens','tan',['tan 30','tan 60'],'Dividera sinus med cosinus för samma vinkel.','Vilka kateter bildar kvoten för 60°?',special,'equilateral']
    ],
    circle:[
      [3,'Enhetscirkel','r=1',['cirkel'],'Cirkeln har centrum i origo och radien ett.','Vilka koordinater har punkten längst till höger?',circle,'normal'],
      [4,'Sinus','sin',['y koordinat'],'Sinus är y-koordinaten på enhetscirkeln.','Vilket tecken har sinus under x-axeln?',circle,'normal'],
      [4,'Cosinus','cos',['x koordinat'],'Cosinus är x-koordinaten på enhetscirkeln.','Vilket tecken har cosinus till vänster om y-axeln?',circle,'normal'],
      [4,'Tangens','tan',['sin genom cos'],'Tangens är sinus dividerat med cosinus när cosinus inte är noll.','Varför är tan 90° odefinierad?',circle,'normal'],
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
    nuclear:{1:'Vad anger A och Z i helium-4?',3:'Hur förändras A och Z?',4:'Vad händer med A och Z när en neutron blir en proton?',5:'Vad ändras när kärnan avger en gammafoton?',7:'Kontrollera båda sidor av reaktionen.',8:'Vilken massa är större, de fria nukleonernas eller kärnans?'},
    decay:{4:'Förutsäg antalet kvar efter en, två och tre halveringstider.',5:'Hur ändras aktiviteten efter en halveringstid?',6:'Är minskningen lika stor i varje intervall?',7:'Hur hänger halveringstid och kurvans form ihop?',10:'Hur stor andel kol-14 finns kvar efter två halveringstider?'},
    triangle:{2:'Vilka sidor byter namn när du byter vinkel?',3:'Vilka två sidor ingår i varje kvot?',7:'Vilka två sidor behöver du för att bestämma vinkeln?'},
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
      let stage=0;
      const maxStep=kind==='decay'?3:2;
      const paint=()=>{holder.replaceChildren(figure(kind,s[1],stage));caption.textContent=stage===maxStep?s[4]:stage===0?'Förutsäg innan du går vidare.':'Följ markeringen. Förklara vad som har ändrats.';next.textContent=stage===maxStep?'Börja om':'Visa nästa steg';};
      next.addEventListener('click',()=>{stage=stage===maxStep?0:stage+1;paint();});
      box.append(summary,q,holder,caption,next);paint();
      if(kind==='nuclear'&&Number(number)===4){
        const swap=document.createElement('button');swap.type='button';swap.textContent='Jämför med beta plus';
        swap.onclick=()=>holder.replaceChildren(figure(kind,'Beta plus',2));box.append(swap);
      }
      if(kind==='triangle'&&Number(number)===2){
        const swap=document.createElement('button');swap.type='button';swap.textContent='Byt referensvinkel';
        swap.onclick=()=>holder.replaceChildren(figure(kind,'Motstående katet',2));box.append(swap);
      }
      const target=slide.querySelector('.illustrated-solution,.grid,.layout')||slide.querySelector('h1');
      target?.after(box);
      slide.addEventListener('lesson:reset',()=>{box.open=false;stage=0;paint();});
      new MutationObserver(()=>{if(!slide.classList.contains('active')){box.open=false;stage=0;paint();}}).observe(slide,{attributes:true,attributeFilter:['class']});
    }
  }
  root.Week2Figures={concepts,figure,attach};
  const kind=typeof document!=='undefined'&&document.currentScript?.dataset.week2Kind;
  if(kind)attach(kind);
})(globalThis);
