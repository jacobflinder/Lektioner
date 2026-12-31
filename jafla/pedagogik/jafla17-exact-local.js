/* Local entry points on the exact-value lesson. One contextual panel, no answer data from parent. */
(()=>{
 const questions=[
  [['Båda spetsvinklarna är 45°.','Lika stora vinklar står mot lika långa sidor. De två kateterna är därför lika långa.']],
  [['Kateterna är 1 och 1. Sök hypotenusan.','Använd Pythagoras: kvadrera båda kateterna och addera.','@1^2+1^2','Summan är 2. Ta den positiva kvadratroten, eftersom hypotenusan är en längd.','@sqrt(2)']],
  [['Vid 45° är båda kateterna 1. Hypotenusan är roten ur två.','Sinus är motstående katet delad med hypotenusan. Cosinus är närliggande katet delad med hypotenusan. Här blir båda kvoterna lika.','@1/sqrt(2)','Förläng täljare och nämnare med roten ur två.','@((1*sqrt(2))/(sqrt(2)*sqrt(2)))','Produkten i nämnaren blir 2.','@sqrt(2)/2']],
  [['Hypotenusan är 2 och korta kateten 1.','Pythagoras ger höjdens kvadrat som hypotenusans kvadrat minus katetens kvadrat.','@2^2-1^2','Det ger 3 för höjdens kvadrat. Ta den positiva kvadratroten.','@sqrt(3)']],
  [['Utgå från referensvinkeln 30°. Den korta kateten är motstående och den långa är närliggande.','Sinus är en halv. Cosinus är roten ur tre delad med två.','Byt till 60°. Sidrollerna byter plats medan hypotenusan fortfarande är 2. Därmed byter också kvoterna plats.'],['Vid 30° är den korta kateten motstående.','Vid 60° är samma katet närliggande. Båda kvoterna är samma sida delad med samma hypotenusa.','@1/2']],
  [['Sinus 30° är en halv och cosinus 30° är roten ur tre delad med två.','@((1/2)/(sqrt(3)/2))','Division med ett bråk är multiplikation med dess invers. Då förkortas tvåorna bort.','@1/sqrt(3)','Förläng med roten ur tre.','@sqrt(3)/3']],
  [],
  [['Multiplicera täljare och nämnare med samma rot. Då ändras inte bråkets värde.','@((1*sqrt(2))/(sqrt(2)*sqrt(2)))','Roten ur två gånger sig själv blir två.','@sqrt(2)/2'],['Förläng täljare och nämnare med roten ur tre.','@((1*sqrt(3))/(sqrt(3)*sqrt(3)))','Nämnaren blir 3.','@sqrt(3)/3']],
  [['Utgå från referensvinkeln 30°. Hypotenusan är 12 cm.','Sinus är motstående katet delad med hypotenusan. Cosinus är närliggande katet delad med hypotenusan. Täljaren är den sökta sidan och nämnaren är 12.','#sin','Sinus 30° är en halv, cosinus 30° är roten ur tre delad med två.','#cos','Multiplicera båda leden med 12 i varje ekvation. Beräkna kateternas längder.','#aEnd','#bEnd'],['Titta på ekvationen för sinus. Du söker a och vill få a ensam.','#aStart','Tolv finns i nämnaren. Multiplicera båda leden med 12 så att tolvorna förkortas på höger sida.','#aMultiply','Kvar blir den motstående katetens längd.','#aEnd']],
  [],
  []
 ];
 const sym={
  sin:'<mrow><mi>sin</mi><mo>⁡</mo><mn>30°</mn><mo>=</mo><mfrac><mi>a</mi><mn>12</mn></mfrac></mrow>',
  cos:'<mrow><mi>cos</mi><mo>⁡</mo><mn>30°</mn><mo>=</mo><mfrac><mi>b</mi><mn>12</mn></mfrac></mrow>',
  bEnd:'<mrow><mi>b</mi><mo>=</mo><mn>12</mn><mo>·</mo><mfrac><msqrt><mn>3</mn></msqrt><mn>2</mn></mfrac><mo>=</mo><mn>6</mn><msqrt><mn>3</mn></msqrt><mspace width=".2em"/><mi mathvariant="normal">cm</mi></mrow>',
  aStart:'<mfrac><mn>1</mn><mn>2</mn></mfrac><mo>=</mo><mfrac><mi>a</mi><mn>12</mn></mfrac>',
  aMultiply:'<mn>12</mn><mo>·</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>=</mo><mn>12</mn><mo>·</mo><mfrac><mi>a</mi><mn>12</mn></mfrac>',
  aEnd:'<mi>a</mi><mo>=</mo><mn>6</mn><mspace width=".2em"/><mi mathvariant="normal">cm</mi>'
 };
 const figures=['Leta efter den räta vinkeln och jämför kateterna.','Diagonalen ligger mitt emot den räta vinkeln. De båda kateterna är lika långa.','Markera vinkeln 45°. Båda sidrollerna har längden 1.','Höjden delar basen och toppvinkeln i två. Den ursprungliga sidan 2 är hypotenusa.','Byt referensvinkel mellan 30° och 60°. Samma sida byter roll från motstående till närliggande.','Jämför de två kateterna. Hypotenusan förkortas i kvoten sinus genom cosinus.','Vid 0° ligger radien längs x-axeln. Vid 90° ligger den längs y-axeln. Tangens vid 90° saknar värde eftersom cosinus är noll.','Förläng med samma rot i täljare och nämnare.','Markera vinkeln, sedan den sökta sidan. Läs hypotenusan 12 cm.',''];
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
  const isFigure=d.kind==='figure',ls=isFigure?[figures[index]]:questions[index]?.[d.number];
  if(!ls?.length||!ls[0])return;
  close();localIndex=index;previousHidden=$('result').hidden;$('result').hidden=true;$('actions').hidden=true;
  local=document.createElement('section');local.className='result';local.id='j17-local';local.setAttribute('aria-label','Jafla – riktad hjälp');
  $('result').before(local);const h=document.createElement('h2');h.textContent=isFigure?'Förklara figuren':'Hjälp med frågan';local.append(h);
  const items=document.createElement('div'),nav=document.createElement('div');local.append(items,nav);
  let shown=0;const next=button('Nästa steg',()=>reveal(shown+1));const back=button('Föregående steg',()=>reveal(shown-1));const again=button('Börja om',()=>reveal(1));function reveal(count){shown=Math.max(1,Math.min(ls.length,count));items.replaceChildren();for(let i=0;i<shown;i++){const row=document.createElement('div');row.style.cssText='display:flex;gap:8px;align-items:center;margin:8px 0';const hand=document.createElement('span');hand.className='j17-point';hand.setAttribute('aria-label','Jafla pekar');const p=document.createElement('div');p.style.minWidth='0';const line=ls[i];if(line.startsWith('@'))p.innerHTML=J15.preview(line.slice(1));else if(line.startsWith('#')&&sym[line.slice(1)])p.innerHTML='<math display="block">'+sym[line.slice(1)]+'</math>';else p.textContent=line;if(i===shown-1)row.append(hand);row.append(p);items.append(row)}next.hidden=shown>=ls.length;back.hidden=shown<=1;again.hidden=shown<=1}
  nav.append(next,back,again,button('Tillbaka till Jafla',()=>close()));reveal(1);
  holder=document.createElement('div');local.insertBefore(holder,items);send('jafla:guide-figure',{index,generation:++generation});
 });
})();
