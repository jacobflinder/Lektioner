/* Additive classroom support. Keeps the 24 original slides and Jafla indices. */
(() => {
 'use strict';
 const slides=[...document.querySelectorAll('#slides > .slide')], by=n=>slides[n-1], $=id=>document.getElementById(id);
 const math=s=>'<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+s+'</math>';
 const m=(s)=>math(s), mi=s=>'<mi>'+s+'</mi>', mo=s=>'<mo>'+s+'</mo>', eq=mo('=');
 const frac=(a,b)=>'<mfrac><mrow>'+a+'</mrow><mrow>'+b+'</mrow></mfrac>';
 const dphi=mo('Δ')+mi('Φ'), dt=mo('Δ')+mi('t');
 function details(n,id,title,body,kind='motivation'){
   const el=document.createElement('details');el.id=id;el.className='panel';el.dataset.reasoning=kind;
   el.innerHTML='<summary>'+title+'</summary>'+body;by(n).append(el);
   by(n).addEventListener('lesson:reset',()=>{el.open=false;el.querySelectorAll('details').forEach(x=>x.open=false)});
   return el;
 }
 const button=(host,label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);host.append(b);return b};
 const go=n=>window.Fy2Nav.go(n-1);
 // Direct continuation, with the original sequence available in full for revision.
 if(location.hash==='#fortsattning')go(16);
 const angles=by(12).querySelector('.controls');
 if(angles)button(angles,'60°',()=>{$('flux-theta').value=60;$('flux-theta').dispatchEvent(new Event('input',{bubbles:true}))});
 details(12,'flode-cos','Visa härledningen av flödesformeln',
 '<p>För en plan yta i ett homogent fält bidrar bara komponenten längs den valda normalen.</p>'+
 m('<msub><mi>B</mi><mo>⊥</mo></msub>'+eq+mi('B')+'<mi mathvariant="normal">cos</mi>'+mi('θ'))+
 m(mi('Φ')+eq+'<msub><mi>B</mi><mo>⊥</mo></msub>'+mi('A'))+
 m(mi('Φ')+eq+mi('B')+mi('A')+'<mi mathvariant="normal">cos</mi>'+mi('θ'))+
 '<p>Vid 90° blir normalkomponenten noll trots att magnetfältet finns kvar.</p>','derivation');
 details(15,'ind-tva-satt','Jämför de två sätten att bestämma stavens spänning',
 '<p>För den öppna staven ger laddningsseparationen kraftjämvikt. För samma stav på skenor ökar slingans area. I båda modellerna är fält, stav och rörelse parvis vinkelräta.</p><div class="grid"><div><h2>Kraftjämvikt</h2>'+
 m('<msub><mi>F</mi><mi>m</mi></msub>'+eq+'<msub><mi>F</mi><mi>e</mi></msub>')+
 m(mo('|')+mi('q')+mo('|')+mi('v')+mi('B')+eq+mo('|')+mi('q')+mo('|')+frac(mi('U'),mi('L')))+
 m(mi('v')+mi('B')+eq+frac(mi('U'),mi('L')))+m(mi('U')+eq+mi('B')+mi('L')+mi('v'))+
 '</div><div><h2>Flödesändring</h2>'+m(mo('Δ')+mi('A')+eq+mi('L')+mi('v')+dt)+
 m(dphi+eq+mi('B')+mo('Δ')+mi('A')+eq+mi('B')+mi('L')+mi('v')+dt)+
 m(mo('|')+mi('U')+mo('|')+eq+frac(mo('|')+dphi+mo('|'),dt)+eq+frac(mi('B')+mi('L')+mi('v')+dt,dt))+
 m(mo('|')+mi('U')+mo('|')+eq+mi('B')+mi('L')+mi('v'))+
 '</div></div><p>Här jämför vi spänningsbeloppen för ett varv. Faradays allmänna lag är en naturlag. Polariteten beror på orienteringen.</p>','derivation');
 const end=details(15,'avstamning-v2','Stäm av innan vi fortsätter',
 '<ol><li>Förklara varför laddningarna i staven slutar förskjutas.</li><li>Vad händer med flödet om arean fördubblas vid konstant fält och vinkel?</li><li>Varför blir den inducerade spänningen noll när staven stannar?</li></ol><details><summary>Visa återkoppling</summary><ol><li>Den elektriska kraften blir lika stor och motriktad magnetkraften.</li><li>Flödet fördubblas.</li><li>Arean och flödet slutar ändras.</li></ol></details><p>Komplettera din mindmap över induktion. Arbeta med uppgift 358–366.</p>');
 button(end,'Fortsätt till Lenz lag',()=>go(16));
 const start=document.createElement('details');start.className='panel';start.id='aterblick-v3';start.innerHTML='<summary>Start vecka 3 · återkalla induktionslagen</summary><p>Skissa en slinga i ett magnetfält. Förklara för en kamrat vad som händer med spänningen när flödet är konstant respektive förändras.</p><details><summary>Visa återblicken</summary>'+m(mi('U')+eq+mo('−')+mi('N')+frac(dphi,dt))+'<p>Konstant flöde ger noll spänning. Nu undersöker vi riktning, energi och spänning från grafer.</p></details><p><strong>Mål:</strong> Bestäm strömriktning med Lenz lag, förklara bromskraft och energi, beräkna spänning från flödesändring och graflutning.</p>';by(16).querySelector('h1').after(start);
 by(16).addEventListener('lesson:reset',()=>start.open=false);
 const lenz=details(16,'lenz-jamforelse','Pröva riktningen i fyra fall','<p>Välj fält och förändring. Rita först det inducerade fältet och strömmen.</p><div class="controls"><label>Yttre fält <select id="lenz-ext"><option value="in">In i bilden</option><option value="ut">Ut ur bilden</option></select></label><label>Flödets belopp <select id="lenz-change"><option value="up">Ökar</option><option value="down">Minskar</option><option value="same">Konstant</option></select></label></div><div id="lenz-v23-fig" class="diagram"></div><div id="lenz-v23-out" aria-live="polite"></div>');
 const lf=$('lenz-ext'),lc=$('lenz-change'),lo=$('lenz-v23-out'),pic=$('lenz-v23-fig');let stage=0;
 const next=button(lenz,'Visa inducerat fält',()=>{stage=stage===2?0:stage+1;draw()});
 function draw(){
  const ext=lf.value, same=lc.value==='same',ind=lc.value==='up'?(ext==='in'?'ut':'in'):ext;
  const symbol=ext==='in'?'⊗':'⊙',inner=ind==='in'?'⊗':'⊙',cw=ind==='in';
  pic.innerHTML='<svg role="img" aria-label="Yttre fält '+ext+(stage&&!same?', inducerat fält '+ind:'')+'" viewBox="0 0 340 215" width="100%" font-family="system-ui"><rect width="340" height="215" rx="8" fill="#eef7f9"/><g fill="#558899" font-size="24">'+[45,295].map(x=>[55,105,155].map(y=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+symbol+'</text>').join('')).join('')+'</g><circle cx="170" cy="106" r="67" fill="none" stroke="#99603a" stroke-width="4"/>'+(stage&&!same?'<text x="170" y="125" fill="#6543a2" font-size="52" text-anchor="middle">'+inner+'</text>':'')+(stage===2&&!same?'<path d="M142 39 L198 39" stroke="#6543a2" stroke-width="4"/><path d="'+(cw?'M198 39l-10 -6v12z':'M142 39l10 -6v12z')+'" fill="#6543a2"/>':'')+'<text x="170" y="200" fill="#173e4a" text-anchor="middle" font-size="15">Yttre fält '+ext+' · '+lc.options[lc.selectedIndex].text+'</text></svg>';
  lo.textContent=stage===0?'Förutsäg innan du visar.':same?'Konstant flöde ger ingen inducerad spänning.':'';
  if(stage&&!same)lo.textContent='Det inducerade fältet pekar '+(ind==='ut'?'ut ur':'in i')+' bilden.'+(stage===2?' Strömmen går '+(cw?'medurs.':'moturs.'):'');
  next.textContent=stage===0?'Visa inducerat fält':stage===1?'Visa strömriktning':'Börja om';
 }
 lf.onchange=lc.onchange=()=>{stage=0;draw()};by(16).addEventListener('lesson:reset',()=>{stage=0;lf.value='in';lc.value='up';draw()});draw();
 details(16,'lenz-energi','Visa motiveringen med energiprincipen','<p>När staven dras med konstant fart mot magnetkraften utförs arbete. I den resistiva kretsen blir elektrisk energi värme. Om magnetkraften i stället förstärkte rörelsen skulle både rörelseenergi och värme kunna öka utan motsvarande tillförsel. Lenz lag ger den riktning som motverkar förändringen.</p>');
 details(18,'ringen-energi','Återknyt till svetsen och Lenzhoppet','<p>Utgå från det ni verkligen observerade. När strömmen i spolen förändras ändras flödet genom den ledande ringen. Inducerad ström ger ett magnetfält som motverkar ändringen. Vid Lenzhoppet kommer energin från strömkällan. I ett ledande material kan inducerade strömmar också omvandla elektrisk energi till värme.</p>');
 details(21,'graf-fel','Hitta felet i resonemanget','<p>”Flödet är som störst mellan 0,3 s och 0,6 s. Då måste även spänningen vara som störst.” Vad är fel?</p><details><summary>Visa återkoppling</summary><p>Flödet är konstant där. Lutningen är noll och därför är spänningen noll. Jämför ändringen per sekund i de andra intervallen.</p></details>');
 const tangent=details(23,'tangent-jamforelse','Jämför flödes- och spänningsgrafen','<p>Välj tidpunkt. Förutsäg tecknet innan du visar spänningsgrafen.</p><div class="controls" id="tangent-quick"></div><div id="tangent-voltage" class="diagram"></div>');
 for(const [t,label] of [[0,'0 s'],[.5,'0,5 s'],[1,'1 s']])button($('tangent-quick'),label,()=>{$('ind-tangent-time').value=t;$('ind-tangent-time').dispatchEvent(new Event('input',{bubbles:true}))});
 function tangentPlot(){
  const t=+$('ind-tangent-time').value,shown=$('ind-tangent-show').textContent.includes('Dölj');
  const x=v=>52+260*v,y=v=>85-30*v, u=v=>-0.6*Math.PI*Math.cos(Math.PI*v);
  $('tangent-voltage').innerHTML=shown?'<svg role="img" aria-label="Momentan spänning vid vald tid" viewBox="0 0 340 170" width="100%" font-family="system-ui"><rect width="340" height="170" rx="8" fill="#eef7f9"/><path d="M52 15V145M52 85H322" fill="none" stroke="#496470"/><g fill="#173e4a" font-size="13"><text x="8" y="20">U (V)</text><text x="26" y="29">2</text><text x="26" y="89">0</text><text x="20" y="149">−2</text><text x="52" y="162">0</text><text x="175" y="162">0,5</text><text x="300" y="162">1 s</text></g><path d="'+Array.from({length:101},(_,i)=>(i?'L':'M')+x(i/100)+' '+y(u(i/100))).join(' ')+'" fill="none" stroke="#6543a2" stroke-width="3"/><path d="M'+x(t)+' 15V145" stroke="#a3401c" stroke-dasharray="4 4"/><circle cx="'+x(t)+'" cy="'+y(u(t))+'" r="5" fill="#a3401c"/></svg>':'<p>Tryck på ”Visa tangentens spänning” när du har förutsagt tecknet.</p>';
 }
 new MutationObserver(tangentPlot).observe($('ind-tangent-result'),{childList:true,subtree:true});tangentPlot();
 details(23,'momentan-harledning','Visa härledningen från medelspänning till momentan spänning',
 '<p>När tidsintervallet minskar närmar sig sekantens lutning tangentens lutning vid tidpunkten.</p>'+m(mi('U')+mo('(')+mi('t')+mo(')')+eq+'<munder><mi>lim</mi><mrow>'+dt+mo('→')+'<mn>0</mn></mrow></munder>'+mo('(')+mo('−')+mi('N')+frac(dphi,dt)+mo(')'))+m(mi('U')+mo('(')+mi('t')+mo(')')+eq+mo('−')+mi('N')+frac(mi('d')+mi('Φ'),mi('d')+mi('t'))),'derivation');
 const exit=details(24,'ind-slutkontroll','Stäm av beräkning och riktning','<p>Återvänd till dina egna försök och kontrollera att du kan motivera varje steg.</p>');
 button(exit,'Öva rörelseinduktion',()=>go(8));button(exit,'Öva strömriktning och energi',()=>go(16));button(exit,'Öva spänning från graf',()=>go(21));
 by(23).querySelector('.panel p').innerHTML=by(23).querySelector('.panel p').innerHTML.replace('Här används ett eget räkneexempel: ','');
})();
