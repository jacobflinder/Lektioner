/* Newton's second law: source-aligned Jafla 1.5 module. No API or storage.
 * Lesson baseline: newtons-andra-lag.js, ea5ee47871142cd74cf82bffdff52b95b1d4ed80.
 * Positive direction before resultant; kg; parallelogram/Pythagoras;
 * whole cart system before cart alone; g=9.82 m/s². */
function createNewtonPractice(engine){
 const supported=[0,1,2,3,4,5,6,7];
 const fmt=n=>String(Number(n.toFixed(8))).replace('.',',').replace('-','−');
 const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const mn=x=>'<mn>'+esc(x)+'</mn>',mi=x=>'<mi>'+esc(x)+'</mi>',mo=x=>'<mo>'+esc(x)+'</mo>',row=(...x)=>'<mrow>'+x.join('')+'</mrow>',fr=(a,b)=>'<mfrac>'+row(a)+row(b)+'</mfrac>',sub=(a,b)=>'<msub>'+mi(a)+'<mtext>'+esc(b)+'</mtext></msub>',sq=a=>'<msup>'+row(a)+mn(2)+'</msup>',rt=a=>'<msqrt>'+row(a)+'</msqrt>',m=(...x)=>'<math display="block">'+row(...x)+'</math>',eq=mo('='),plus=mo('+'),minus=mo('−'),mul=mo('·'),ap=mo('≈'),u=x=>'<mspace width=".2em"/><mi mathvariant="normal">'+esc(x)+'</mi>';
 const F=sub('F','res'),A=mi('a'),M=mi('m'),Fs=sub('F','s'),m1=sub('m',1),m2=sub('m',2),g=mi('g'),unitA='m/s²';
 const step=(title,body,figure)=>({title,body:body.startsWith('<')?body:'<p>'+esc(body)+'</p>',figure});
 const error=(value,feedback)=>({value:String(value),feedback});
 const round=x=>Math.round(x*100)/100;
 function svg(body,label){return '<figure class="j15-force"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 242" role="img" aria-label="'+esc(label)+'"><g font-family="system-ui,sans-serif" font-size="14" fill="#18323c">'+body+'</g></svg><figcaption>'+esc(label)+'</figcaption></figure>'}
 function arrow(x,y,dx,dy,color,label,tx,ty){
  let len=Math.hypot(dx,dy);if(len<.01)return '';
  let ux=dx/len,uy=dy/len,X=x+dx,Y=y+dy,h=Math.min(9,len*.45);
  return '<path d="M'+x+' '+y+'L'+X+' '+Y+' M'+(X-h*ux+h*.5*uy)+' '+(Y-h*uy-h*.5*ux)+'L'+X+' '+Y+'L'+(X-h*ux-h*.5*uy)+' '+(Y-h*uy+h*.5*ux)+'" fill="none" stroke="'+color+'" stroke-width="2.6" stroke-linecap="round"/><text x="'+tx+'" y="'+ty+'" fill="'+color+'">'+esc(label)+'</text>';
 }
 function horizontal(f1,f2,mass,show=0,secondName='F₂',firstName='F₁',secondDir=-1){
  const res=f1+secondDir*f2,scale=108/Math.max(1,f1,f2,Math.abs(res)),x=180,y=110;
  let body='<path d="M25 151H335" stroke="#829aa3" stroke-width="1.5"/><rect x="150" y="82" width="60" height="69" rx="5" fill="#dbe9eb" stroke="#537581"/><text x="180" y="140" text-anchor="middle">'+esc(mass)+'</text><text x="265" y="33">+ åt höger</text>';
  body+=arrow(x,y-12,scale*f1,0,'#176778',firstName+' = '+fmt(f1)+' N',200,76);
  body+=arrow(x,y+12,secondDir*scale*f2,0,'#a4521a',secondName+' = '+fmt(f2)+' N',secondDir<0?15:200,secondDir<0?76:160);
  if(show){body+=res===0?'<text x="180" y="185" text-anchor="middle">Fᵣₑₛ = 0 N</text>':arrow(x,182,res*scale,0,'#314b88','Fᵣₑₛ = '+fmt(res)+' N',res<0?22:194,205)}
  return svg(body,show?'Kraftresultanten visas i den valda positiva riktningen.':'Horisontella krafter. De vertikala krafterna balanserar varandra.');
 }
 function perpendicular(f1,f2,mass,show){
  const x=85,y=175,k=102/Math.max(f1,f2),dx=k*f1,dy=-k*f2;
  let body='<circle cx="'+x+'" cy="'+y+'" r="13" fill="#dbe9eb" stroke="#537581"/><text x="10" y="224">m = '+esc(mass)+'</text>';
  body+=arrow(x,y,dx,0,'#176778','F₁ = '+fmt(f1)+' N',x+8,y+28);
  body+=arrow(x,y,0,dy,'#a4521a','F₂ = '+fmt(f2)+' N',x+10,Math.max(18,y+dy-12));
  if(show){body+='<path d="M'+(x+dx)+' '+y+'V'+(y+dy)+'H'+x+'" stroke="#829aa3" stroke-dasharray="4 4" fill="none"/>';body+=arrow(x,y,dx,dy,'#314b88','Fᵣₑₛ',x+dx/2+15,y+dy/2+10);}
  return svg(body,show?'Parallellogrammets diagonal är kraftresultanten.':'Två vinkelräta krafter med gemensam startpunkt.');
 }
 function cart(mA,mB,show){
  let body='<path d="M25 126H286V225" stroke="#829aa3" stroke-width="3" fill="none"/><rect x="52" y="80" width="99" height="37" rx="5" fill="#dbe9eb" stroke="#537581"/><circle cx="70" cy="121" r="6" fill="#18323c"/><circle cx="134" cy="121" r="6" fill="#18323c"/><path d="M151 94H284a15 15 0 0 1 15 15v55" fill="none" stroke="#18323c" stroke-width="2"/><circle cx="284" cy="109" r="15" fill="#dbe9eb" stroke="#537581"/><rect x="281" y="164" width="36" height="32" fill="#e9b183" stroke="#a4521a"/><text x="52" y="60">m₁ = '+fmt(mA)+' kg</text><text x="165" y="216">m₂ = '+fmt(mB)+' kg</text>';
  if(show===1){body+='<rect x="38" y="70" width="288" height="133" rx="10" stroke="#314b88" stroke-dasharray="6 4" fill="none"/><text x="36" y="25" fill="#314b88">System: båda massorna</text>';body+=arrow(299,180,0,35,'#a4521a','m₂g',320,222)}
  if(show===2){body+='<rect x="39" y="68" width="126" height="66" rx="9" stroke="#314b88" stroke-dasharray="6 4" fill="none"/><text x="36" y="25" fill="#314b88">System: vagnen ensam</text>';body+=arrow(151,94,58,0,'#314b88','Fₛ',181,81)}
  return svg(body,show===2?'Vagnens horisontella resultant är spännkraften.':show===1?'Hela systemet: trådkrafterna är interna och den hängande tyngden driver rörelsen.':'Friktionsfri vagn och hängande vikt. Tråd och trissa försummas i modellen.');
 }
 function make(i,serial=0,level=1){
  if(!supported.includes(i))return null;
  let j=serial%12,k=2+j%5,hard=level>=2;
  let q={expected:'',prompt:'',unit:'',exact:true,rational:false,tolerance:0,errors:[],steps:[],figure:'',hint:''};
  const set=(prompt,expected,unit,hint,steps,errors=[],extra={})=>Object.assign(q,{prompt,expected:String(expected),unit,hint,steps,errors,...extra});
  if(i===0){
   const f=10*(2+j);
   set('En låda står still på plant underlag. Du trycker åt höger med '+f+' N. Hur stort är vilofriktionens belopp?',f,'N','Lådans hastighet ändras inte. Krafterna i horisontalled balanserar varandra.',[step('Välj höger som positiv riktning','Tryckkraften är positiv, friktionen verkar åt vänster.'),step('Kraftresultanten är noll',m(F,eq,mn(f),minus,sub('F','fr'),eq,mn(0)),horizontal(f,f,'',0,'Friktion','Tryck')),step('Lös ut friktionen',m(sub('F','fr'),eq,mn(f),u('N')),horizontal(f,f,'',1,'Friktion','Tryck'))],[error(0,'Stilla innebär noll resultant, inte noll friktion.')],{figure:svg('<path d="M30 155H330" stroke="#829aa3"/><rect x="150" y="85" width="60" height="70" fill="#dbe9eb" stroke="#537581"/>'+arrow(180,110,110,0,'#176778','Tryck = '+f+' N',194,77),'Lådan är stilla. Rita den motriktade kraften själv.')});
  }else if(i===1||i===3||i===4){
   let mass=i===4?(40+10*k)/1000:10*(k+1),f1=i===4?3+j%5:10*(k+3),f2=i===4?2+(j+2)%5:10*(2+(j+2)%5),dir=i===4&&j%3===0?1:-1;
   let result=f1+dir*f2,acc=result/mass,askNet=i===1;
   if(i===1){mass=50;f1=[150,200,250][j%3];f2=100;result=f1-f2;acc=result/mass;dir=-1;}
   const massLabel=i===4?fmt(mass*1000)+' g':fmt(mass)+' kg',value=askNet?result:round(acc),sameDir=dir===1;
   const desc='Välj höger som positiv riktning. En kropp med massan '+massLabel+' påverkas av '+f1+' N åt höger och '+f2+' N åt '+(sameDir?'höger':'vänster')+'. '+(askNet?'Beräkna kraftresultanten med tecken.':'Bestäm accelerationen med tecken, avrundad till två decimaler.');
   const fig=horizontal(f1,f2,massLabel,0,i===4?'F₂':'Friktion',i===4?'F₁':'Tryck',dir),shown=horizontal(f1,f2,massLabel,1,i===4?'F₂':'Friktion',i===4?'F₁':'Tryck',dir);
   let steps=[step('Välj riktning','Höger är positivt. '+(sameDir?'Båda krafterna pekar i plusriktningen.':'Den andra kraften har motsatt riktning.')),step('Bestäm kraftresultanten',m(F,eq,mn(f1),sameDir?plus:minus,mn(f2),eq,mn(fmt(result)),u('N')),shown)];
   if(!askNet){if(i===4)steps.push(step('Omvandla massan',m(M,eq,mn(fmt(mass*1000)),u('g'),eq,mn(fmt(mass)),u('kg'))));steps.push(step('Kraftlagen',m(F,eq,M,A)+m(A,eq,fr(F,M))),step('Beräkna accelerationen',m(A,eq,fr(mn(fmt(result))+u('N'),mn(fmt(mass))+u('kg')),ap,mn(fmt(value)),u(unitA))+ '<p>'+esc(result===0?'Kraftresultanten är noll; accelerationen är noll.':result>0?'Accelerationen är riktad åt höger.':'Accelerationen är riktad åt vänster.')+'</p>'))}
   set(desc,value,askNet?'N':unitA,'Bestäm resultanten först. '+(askNet?'':'Dividera sedan med massan i kg.'),steps,[error(askNet?f1:f1/mass,'Du verkar ha bortsett från den andra kraften.'),error(askNet?f1+f2:(f1+f2)/mass,'Kontrollera krafternas riktningar och tecken.'),...(i===4?[error(acc/1000,'Massan ska sättas in i kilogram, inte gram.')]:[])],{figure:fig,exact:askNet,tolerance:askNet?0:.005000001});
  }else if(i===2){
   const mass=k+(hard?3:0),acc0=1+j%4,net=mass*acc0,ask=hard?'mass':j%3===0?'force':'acc';
   const pr=ask==='force'?'Massan är '+mass+' kg och accelerationen '+acc0+' m/s². Bestäm kraftresultantens belopp.':ask==='mass'?'Kraftresultanten är '+net+' N och accelerationen '+acc0+' m/s². Bestäm massan.':'Kraftresultanten är '+net+' N och massan '+mass+' kg. Bestäm accelerationen.';
   const expression=ask==='force'?m(F,eq,mn(mass),mul,mn(acc0),eq,mn(net),u('N')):ask==='mass'?m(M,eq,fr(F,A),eq,fr(mn(net),mn(acc0)),eq,mn(mass),u('kg')):m(A,eq,fr(F,M),eq,fr(mn(net),mn(mass)),eq,mn(acc0),u(unitA));
   set(pr,ask==='force'?net:ask==='mass'?mass:acc0,ask==='force'?'N':ask==='mass'?'kg':unitA,'Utgå från kraftlagen och lös ut den sökta storheten.',[step('Kraftlagen',m(F,eq,M,A)),step('Lös ut och sätt in',expression)],[]);
  }else if(i===5||i===6){
   const pairs=[[3,4],[5,12],[8,15],[7,24],[9,12],[6,8]],p=pairs[j%6],f1=i===6?k:p[0],f2=i===6?k:p[1],mass=(40+10*k)/1000,sumsq=f1*f1+f2*f2,net=Math.sqrt(sumsq),ans=round(net/mass);
   let netMath=m(sq(F),eq,sq(sub('F',1)),plus,sq(sub('F',2)))+m(F,eq,rt(sq(mn(f1))+plus+sq(mn(f2))),u('N'),eq,rt(mn(sumsq)),u('N'));
   if(i===6)netMath+=m(F,eq,mn(f1),rt(mn(2)),u('N'));
   else netMath+=m(F,eq,mn(net),u('N'));
   set('Två vinkelräta krafter på '+f1+' N och '+f2+' N verkar på en kropp med massan '+fmt(mass*1000)+' g. Bestäm accelerationens belopp, avrundat till två decimaler.',fmt(ans),unitA,'Rita parallellogrammet och använd Pythagoras för resultanten innan du använder kraftlagen.',[step('Rita parallellogrammet','Resultanten följer diagonalen från krafternas gemensamma startpunkt.',perpendicular(f1,f2,fmt(mass*1000)+' g',true)),step('Pythagoras',netMath),step('Massan i kilogram',m(M,eq,mn(fmt(mass*1000)),u('g'),eq,mn(fmt(mass)),u('kg'))),step('Kraftlagen',m(A,eq,fr(F,M),eq,fr(rt(mn(sumsq))+u('N'),mn(fmt(mass))+u('kg')),ap,mn(fmt(ans)),u(unitA))+'<p>Behåll den oavrundade resultanten fram till slutsvaret. Accelerationen pekar längs diagonalen.</p>')],[error((f1+f2)/mass,'Krafterna är vinkelräta. Addera inte beloppen direkt; använd Pythagoras.'),error(net,'Du har beräknat kraftresultanten. Dividera med massan i kg.')],{figure:perpendicular(f1,f2,fmt(mass*1000)+' g',false),exact:false,tolerance:.005000001});
  }else if(i===7){
   const ma=(200+50*k)/1000,mb=(50+25*(j%4))/1000,total=ma+mb,net=mb*9.82,acc=net/total,tension=ma*acc,askT=hard||j%2===1,ans=round(askT?tension:acc);
   let steps=[step('Välj hela systemet','Den hängande viktens tyngdkraft driver rörelsen. Trådkrafterna är interna.',cart(ma,mb,1)),step('Kraftresultant och total massa',m(F,eq,m2,g,eq,mn(fmt(mb)),mul,mn('9,82'),eq,mn(fmt(net)),u('N'))+m(M,eq,m1,plus,m2,eq,mn(fmt(total)),u('kg'))),step('Kraftlagen',m(A,eq,fr(F,M),eq,fr(mn(fmt(net)),mn(fmt(total))),ap,mn(fmt(round(acc))),u(unitA))+'<p>Behåll det oavrundade värdet om du ska beräkna spännkraften.</p>')];
   if(askT)steps.push(step('Byt system till vagnen ensam',m(Fs,eq,m1,A,eq,mn(fmt(ma)),mul,fr(mn(fmt(net)),mn(fmt(total))),ap,mn(fmt(ans)),u('N')),cart(ma,mb,2)));
   set('En friktionsfri vagn har massan '+fmt(ma)+' kg och den hängande vikten '+fmt(mb)+' kg. Försumma tråd och trissa; g = 9,82 m/s². Bestäm '+(askT?'trådens spännkraft i N':'accelerationen i m/s²')+', avrundad till två decimaler.',fmt(ans),askT?'N':unitA,'Börja med hela systemet. Båda massorna accelereras. '+(askT?'Byt därefter till vagnen ensam.':''),steps,[error(9.82,'Båda massorna accelereras, inte bara den hängande vikten.'),error(askT?net:net/ma,'Använd summan av massorna för att bestämma accelerationen. Spännkraften beräknas för vagnen ensam.')],{figure:cart(ma,mb,0),exact:false,tolerance:.005000001});
  }
  if(i===2){const mass=k+(hard?3:0),acc0=1+j%4,net=mass*acc0,ask=hard?'mass':j%3===0?'force':'acc';const vals=ask==='force'?[[mass/acc0,'Multiplicera massan med accelerationen för att få kraftresultanten.']]:ask==='mass'?[[net*acc0,'Lös ut massan genom division med accelerationen.']]:[[net*mass,'Lös ut accelerationen genom division med massan.']];for(const [v,t] of vals)q.errors.push(error(v,t));}
  engine.parse(q.expected);return q;
 }
 return {supported,make};
}
