/* Local entry points on the exact-value lesson. One contextual panel, no answer data from parent. */
(()=>{
 const questions=[
  [['Båda spetsvinklarna är 45°.','Lika stora vinklar står mot lika långa sidor. De två kateterna är därför lika långa.']],
  [['Kateterna är 1 och 1. Sök hypotenusan.','Använd Pythagoras: kvadrera båda kateterna och addera.','#pyth45','Hypotenusans kvadrat är 2. Ta den positiva kvadratroten, eftersom hypotenusan är en längd.','#dEnd']],
  [['Vid 45° är båda kateterna 1. Hypotenusan är roten ur två.','Sinus är motstående katet delad med hypotenusan. Cosinus är närliggande katet delad med hypotenusan. Här blir båda kvoterna lika.','@1/sqrt(2)','Förläng med roten ur två. Ett tal skilt från noll dividerat med sig självt blir 1. Roten ur två är större än noll. Vi multiplicerar därför bråket med 1, vilket bevarar värdet.','#one2','#extend2','Produkten i nämnaren blir 2.','@sqrt(2)/2']],
  [['Hypotenusan är 2 och korta kateten 1.','Pythagoras ger höjdens kvadrat som hypotenusans kvadrat minus katetens kvadrat.','#pyth30','Det ger 3 för höjdens kvadrat. Ta den positiva kvadratroten, eftersom höjden är en längd.','#hEnd']],
  [['Utgå från referensvinkeln 30°. Den korta kateten är motstående och den långa är närliggande.','Sinus är motstående katet delad med hypotenusan och cosinus är närliggande katet delad med hypotenusan.','#trig30','Byt till 60°. Sidrollerna byter plats medan hypotenusan fortfarande är 2. Därmed byter också kvoterna plats.','#trig60'],['Vid 30° är den korta kateten motstående.','Vid 60° är samma katet närliggande. Båda kvoterna är samma sida delad med samma hypotenusa.','@1/2']],
  [['Tangens är motstående katet delad med närliggande katet. Börja med definitionerna på samma triangel: a är motstående, b närliggande och c hypotenusan.','#tanDerive','#tanSimplify','Sinus 30° är en halv och cosinus 30° är roten ur tre delad med två.','@((1/2)/(sqrt(3)/2))','Division med ett bråk är multiplikation med dess invers. Då förkortas tvåorna bort.','@(1/2)*(2/sqrt(3))','@1/sqrt(3)','Förläng med roten ur tre. Eftersom roten ur tre är större än noll blir den dividerad med sig själv 1. Multiplikation med 1 bevarar bråkets värde.','#one3','#extend3','Roten ur tre gånger sig själv blir tre. Därför blir nämnaren ett heltal.','@sqrt(3)/3']],
  [],
  [['Vi vill få ett heltal i nämnaren. Ett tal skilt från noll delat med sig självt är 1. Roten ur två är positiv, så kvoten nedan är 1. Multiplicera bråket med den kvoten.','#one2','#extend2','Kvadratroten ur två är per definition det positiva tal vars kvadrat är två. Därför blir produkten i nämnaren två.','@sqrt(2)/2'],['Vi vill få ett heltal i nämnaren. Roten ur tre är positiv. Ett tal skilt från noll delat med sig självt är 1, så vi kan multiplicera bråket med den kvoten.','#one3','#extend3','Kvadratroten ur tre är det positiva tal vars kvadrat är tre. Därför blir produkten i nämnaren tre.','@sqrt(3)/3']],
  [['Utgå från referensvinkeln 30°. Hypotenusan är 12 cm.','Sinus är motstående katet delad med hypotenusan. Cosinus är närliggande katet delad med hypotenusan. Täljaren är den sökta sidan och nämnaren är 12.','#sin','Sinus 30° är en halv, cosinus 30° är roten ur tre delad med två.','#cos','Multiplicera båda leden med 12 i varje ekvation. Beräkna kateternas längder.','#aEnd','#bEnd'],['Titta på ekvationen för sinus. Du söker a och vill få a ensam.','#aStart','Tolv finns i nämnaren. Multiplicera båda leden med 12 så att tolvorna förkortas på höger sida.','#aMultiply','Kvar blir den motstående katetens längd.','#aEnd']],
  [],
  []
 ];
 function extend(n){
  const root='<msqrt><mn>'+n+'</mn></msqrt>';
  const fraction=(a,b)=>'<mfrac><mrow>'+a+'</mrow><mrow>'+b+'</mrow></mfrac>';
  return fraction('<mn>1</mn>',root)+'<mo>·</mo>'+fraction(root,root)+'<mo>=</mo>'+fraction('<mn>1</mn><mo>·</mo>'+root,root+'<mo>·</mo>'+root)
 }
 const sym={
  extend2:extend(2),extend3:extend(3),
  ratio45:'<mi>sin</mi><mn>45°</mn><mo>=</mo><mi>cos</mi><mn>45°</mn><mo>=</mo><mfrac><mn>1</mn><msqrt><mn>2</mn></msqrt></mfrac>',
  pyth45:'<msup><mi>d</mi><mn>2</mn></msup><mo>=</mo><msup><mn>1</mn><mn>2</mn></msup><mo>+</mo><msup><mn>1</mn><mn>2</mn></msup><mo>=</mo><mn>2</mn>',
  dEnd:'<mi>d</mi><mo>=</mo><msqrt><mn>2</mn></msqrt>',
  pyth30:'<msup><mi>h</mi><mn>2</mn></msup><mo>=</mo><msup><mn>2</mn><mn>2</mn></msup><mo>−</mo><msup><mn>1</mn><mn>2</mn></msup><mo>=</mo><mn>3</mn>',
  hEnd:'<mi>h</mi><mo>=</mo><msqrt><mn>3</mn></msqrt>',
  one2:'<mfrac><msqrt><mn>2</mn></msqrt><msqrt><mn>2</mn></msqrt></mfrac><mo>=</mo><mn>1</mn>',
  one3:'<mfrac><msqrt><mn>3</mn></msqrt><msqrt><mn>3</mn></msqrt></mfrac><mo>=</mo><mn>1</mn>',
  tanDerive:'<mfrac><mrow><mi>sin</mi><mo>⁡</mo><mi>v</mi></mrow><mrow><mi>cos</mi><mo>⁡</mo><mi>v</mi></mrow></mfrac><mo>=</mo><mfrac><mfrac><mi>a</mi><mi>c</mi></mfrac><mfrac><mi>b</mi><mi>c</mi></mfrac></mfrac><mo>=</mo><mfrac><mi>a</mi><mi>c</mi></mfrac><mo>·</mo><mfrac><mi>c</mi><mi>b</mi></mfrac>',
  tanSimplify:'<mfrac><mi>a</mi><mi>c</mi></mfrac><mo>·</mo><mfrac><mi>c</mi><mi>b</mi></mfrac><mo>=</mo><mfrac><mi>a</mi><mi>b</mi></mfrac><mo>=</mo><mi>tan</mi><mo>⁡</mo><mi>v</mi>',
  trig30:'<mi>sin</mi><mo>⁡</mo><mn>30°</mn><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mspace width=".6em"/><mi>cos</mi><mo>⁡</mo><mn>30°</mn><mo>=</mo><mfrac><msqrt><mn>3</mn></msqrt><mn>2</mn></mfrac>',
  trig60:'<mi>sin</mi><mo>⁡</mo><mn>60°</mn><mo>=</mo><mfrac><msqrt><mn>3</mn></msqrt><mn>2</mn></mfrac><mspace width=".6em"/><mi>cos</mi><mo>⁡</mo><mn>60°</mn><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac>',
  sin:'<mrow><mi>sin</mi><mo>⁡</mo><mn>30°</mn><mo>=</mo><mfrac><mi>a</mi><mn>12</mn></mfrac></mrow>',
  cos:'<mrow><mi>cos</mi><mo>⁡</mo><mn>30°</mn><mo>=</mo><mfrac><mi>b</mi><mn>12</mn></mfrac></mrow>',
  bEnd:'<mrow><mi>b</mi><mo>=</mo><mn>12</mn><mo>·</mo><mfrac><msqrt><mn>3</mn></msqrt><mn>2</mn></mfrac><mo>=</mo><mn>6</mn><msqrt><mn>3</mn></msqrt><mspace width=".2em"/><mi mathvariant="normal">cm</mi></mrow>',
  aStart:'<mfrac><mn>1</mn><mn>2</mn></mfrac><mo>=</mo><mfrac><mi>a</mi><mn>12</mn></mfrac>',
  aMultiply:'<mn>12</mn><mo>·</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>=</mo><mn>12</mn><mo>·</mo><mfrac><mi>a</mi><mn>12</mn></mfrac>',
  aEnd:'<mi>a</mi><mo>=</mo><mn>6</mn><mspace width=".2em"/><mi mathvariant="normal">cm</mi>'
 };
 const figures=[
  ['Börja med kvadratens två lika långa sidor.','Dra diagonalen. Den delar kvadraten i två rätvinkliga trianglar.','Den räta vinkeln är 90°. De andra två vinklarna är lika och summerar till 90°, alltså är de 45° vardera.'],
  ['Börja med kvadratens två lika långa sidor. De är 1.','Diagonalen delar kvadraten i två rätvinkliga trianglar. Sidan mitt emot den räta vinkeln är hypotenusan d.','De två kateterna är lika långa, så de spetsiga vinklarna är 45°. Använd Pythagoras på den rätvinkliga triangeln.','#pyth45','#dEnd'],
  ['Välj vinkeln 45°. Sidan mitt emot vinkeln är motstående katet.','Den andra kateten möter vinkeln och är närliggande. Hypotenusan ligger mitt emot den räta vinkeln.','Båda kateterna är 1. Vi delar samma längd med samma hypotenusa, så kvoterna är lika.','#ratio45','Förläng med roten ur två i både täljare och nämnare. Kvoten vi multiplicerar med är ett.','#one2','#extend2','Roten ur två gånger sig själv blir två.','@sqrt(2)/2'],
  ['Leta efter den liksidiga triangelns tre sidor. Alla är 2.','Höjden delar basen i två delar med längden 1. Deltrianglarna är rätvinkliga.','I den ena deltriangeln är 2 hypotenusan och h en katet. Använd Pythagoras och lös ut höjden.','#pyth30','#hEnd'],
  ['Välj vinkeln 30° och följ sidan mitt emot den. Den är 1.','Den närliggande kateten är roten ur tre. Dela motstående katet med hypotenusan för sinus och närliggande katet med hypotenusan för cosinus.','#trig30','Vid 60° byter kateterna roller. Hypotenusan är fortfarande 2.','#trig60'],
  ['Vid 30° är motstående katet 1 och närliggande katet roten ur tre.','Sinus och cosinus har samma hypotenusa i nämnaren. När vi delar dem förkortas hypotenusan bort.','#tanDerive','#tanSimplify','@((1/2)/(sqrt(3)/2))','@(1/2)*(2/sqrt(3))','@1/sqrt(3)','Förläng med roten ur tre för att få heltal i nämnaren.','#one3','#extend3','Roten ur tre gånger sig själv blir tre. Därför blir nämnaren ett heltal.','@sqrt(3)/3'],
  ['Vid 0° ligger radien längs den vågräta axeln. Den lodräta projektionen är 0.','Vid 90° ligger radien längs den lodräta axeln. Den vågräta projektionen är 0.','Tangens är sinus delat med cosinus. Vid 90° skulle vi dela med 0, så tangens är odefinierad.'],
  ['Titta på rotuttrycket i nämnaren. Vi vill skriva nämnaren som ett heltal.','Roten ur två är skild från noll, så kvoten av roten ur två och sig själv är 1. Att multiplicera med den kvoten ändrar inte bråkets värde.','#one2','#extend2','Produkten i nämnaren blir två eftersom kvadratroten ur två i kvadrat är två.','@sqrt(2)/2'],
  ['Markera vinkeln 30° och hypotenusan 12 cm.','Motstående katet är a och närliggande är b. Använd sinus för a och cosinus för b.','Multiplicera båda leden med 12 i respektive ekvation.','#aStart','#aMultiply','#aEnd','#cos','#bEnd'],
  []
 ];
 let local=null,previousHidden=true,localIndex=-1,generation=100000,holder=null;
 function close(restore=true){if(!local)return;local.remove();local=null;holder=null;$('actions').hidden=false;if(restore)$('result').hidden=previousHidden}
 document.addEventListener('click',e=>{if(local&&e.target.closest('button')&&['Hitta förklaring','Alla begrepp'].includes(e.target.closest('button').textContent.trim()))close()},true);
 document.addEventListener('keydown',e=>{if(local&&e.key==='Enter'&&e.target.id==='jafla-free-question')close()},true);
 window.addEventListener('message',e=>{
  if(e.source!==parent||e.origin!==origin)return;
  const d=e.data;
  if(d?.type==='jafla:guide-figures'&&local&&holder?.isConnected&&d.index===localIndex&&d.generation===generation){JaflaLessonBridge.render(holder,d.figures);return}
  if(d?.type==='jafla:context'&&local&&(d.index!==localIndex||d.reset))close(false);
  if(d?.type!=='jafla17:local'||d.index!==index||index<0||index>=10)return;
  const isFigure=d.kind==='figure',ls=isFigure?figures[index]:questions[index]?.[d.number];
  if(!ls?.length||!ls[0])return;
  close();localIndex=index;previousHidden=$('result').hidden;$('result').hidden=true;$('actions').hidden=true;
  local=document.createElement('section');local.className='result';local.id='j17-local';local.setAttribute('aria-label','Jafla – riktad hjälp');
  $('result').before(local);const h=document.createElement('h2');h.textContent=isFigure?'Förklara figuren':'Hjälp med frågan';local.append(h);
  const items=document.createElement('div'),nav=document.createElement('div');local.append(items,nav);
  function drawConstruction(step){
   if(!isFigure||![1,3].includes(index))return;
   const square=index===1,ns='http://www.w3.org/2000/svg';
   const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 240');svg.setAttribute('role','img');svg.setAttribute('aria-label',square?'Kvadratens konstruktion':'Liksidig triangel och höjd');svg.style.cssText='width:100%;max-width:380px;display:block;margin:auto';
   const add=(tag,attrs,txt)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(txt)n.textContent=txt;svg.append(n)};
   const path=(d,stroke='#17384b',width=3)=>add('path',{d,fill:'none',stroke,'stroke-width':width,'stroke-linecap':'round'});
   const label=(x,y,t)=>add('text',{x,y,fill:'#17384b','font-size':16,'text-anchor':'middle'},t);
   if(square){
    path('M70 20H260V210H70Z');label(165,232,'1');label(48,147,'1');
    if(step===1)path('M70 20V210H260','#a34a24',5);
    if(step>=2){path('M70 20L260 210',step===2?'#a34a24':'#08766b',4);label(185,100,'d')}
    if(step>=3){path('M70 191H89V210','#08766b');label(238,191,'45°');label(91,44,'45°')}
   }else{
    path('M50 205H270L160 14Z');label(68,145,'2');label(229,105,'2');
    if(step===1)path('M50 205H270L160 14Z','#a34a24',4);
    if(step<2)label(160,226,'2');
    if(step>=2){path('M160 14V205','#a34a24',4);path('M160 190H175V205');label(105,225,'1');label(215,225,'1');label(174,120,'h')}
    if(step>=3)label(179,49,'30°');
   }
   const target=square?(step===1?[70,110]:step===2?[165,115]:[80,200]):(step===1?[105,109]:step===2?[160,110]:[160,165]);
   if(step<=3)add('path',{d:'M0 '+target[1]+' H'+target[0],stroke:'#a34a24','stroke-width':2,'stroke-dasharray':'4 4',fill:'none','data-construction-mark':''});
   if(step<=3)add('circle',{cx:target[0],cy:target[1],r:6,fill:'none',stroke:'#a34a24','stroke-width':3});
   const avatar=document.createElement('span');avatar.className='j17-point';avatar.setAttribute('role','img');avatar.setAttribute('aria-label','Jafla pekar på den markerade delen');avatar.style.cssText='float:none;flex:none;width:60px;height:60px';
   holder.dataset.construction='';holder.style.cssText='display:flex;align-items:center;justify-content:center;gap:4px';
   svg.style.cssText='width:calc(100% - 64px);max-width:380px;display:block;margin:0';
   holder.replaceChildren(...(step<=3?[avatar,svg]:[svg]));
  }
  let shown=0;const next=button('Nästa steg',()=>reveal(shown+1));const back=button('Föregående steg',()=>reveal(shown-1));const again=button('Börja om',()=>reveal(1));function reveal(count){send('jafla18:course-shown',{index});shown=Math.max(1,Math.min(ls.length,count));items.replaceChildren();for(let i=0;i<shown;i++){const row=document.createElement('div');row.style.cssText='display:flex;gap:8px;align-items:center;margin:8px 0';const hand=document.createElement('span');hand.className='j17-point';hand.setAttribute('aria-label','Jafla pekar');const p=document.createElement('div');p.style.cssText='flex:1 1 0%;min-width:0;overflow-x:auto;padding-block:4px';const line=ls[i];if(line.startsWith('@'))p.innerHTML=J15.preview(line.slice(1));else if(line.startsWith('#')&&sym[line.slice(1)])p.innerHTML='<math display="block">'+sym[line.slice(1)]+'</math>';else p.textContent=line;if(i===shown-1&&!(isFigure&&[1,3].includes(index)&&shown<=3))row.append(hand);row.append(p);items.append(row)}drawConstruction(shown);if([2,5,7].includes(index)&&/förläng|nämnaren.*rot/i.test(ls[shown-1]))send('jafla18:shown',{index,code:'radical',step:Math.min(7,shown-1)});next.hidden=shown>=ls.length;back.hidden=shown<=1;again.hidden=shown<=1}
  holder=document.createElement('div');local.insertBefore(holder,items);
  nav.append(next,back,again,button('Tillbaka till Jafla',()=>close()));reveal(1);
  if(isFigure&&[1,3].includes(index))drawConstruction(shown);else send('jafla:guide-figure',{index,generation:++generation});
 });
})();
