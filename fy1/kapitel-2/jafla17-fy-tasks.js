/* Lesson-specific tasks and intermediate checkpoints for the two Fy1 pilots. */
const Jafla17FyTasks=(()=>{
 const fmt=x=>String(Number(x.toFixed(9))).replace('.',',');
 const choice=(prompt,choices,correct,explain)=>({type:'choice',prompt,choices,correct,explain,foundation:explain,stepIndex:null});
 const num=(prompt,expected,unit,explain)=>({type:'number',prompt,expected:String(expected),unit,explain,foundation:explain,stepIndex:null,tolerance:1e-9});
 function powerOfTen(e){
  const value=10**e, expanded=e>0?Array(e).fill('10').join(' · '):'1 / ('+Array(-e).fill('10').join(' · ')+')';
  const why='10^'+e+' = '+expanded+' = '+fmt(value)+'. '+(e>0?'Exponentens värde anger antalet faktorer 10.':'Minustecknet i exponenten betyder att vi tar inversen av den positiva tiopotensen.');
  const candidates=e>0?[[10**(e-1),'Det är 10^'+(e-1)+'. I 10^'+e+' finns '+e+' faktorer 10: '+expanded+'.'],[10**(e+1),'Det är 10^'+(e+1)+'. Räkna antalet faktorer 10 i '+expanded+'.'],[10*e,'Exponentens värde anger antalet faktorer 10. Beräkna '+expanded+'.']]:[[10**(e+1),'Du har dividerat med 10 en gång för lite. Beräkna '+expanded+'.'],[10**(e-1),'Du har dividerat med 10 en gång för mycket. Beräkna '+expanded+'.'],[-value,'En negativ exponent gör inte talet negativt. Ta inversen: '+expanded+'.'],[10**(-e),'En negativ exponent ger inversen av 10^'+(-e)+'. Beräkna '+expanded+'.']];
  const wrong=candidates.filter(([v],i)=>v!==value&&candidates.findIndex(([w])=>w===v)===i);
  return {q:'Vad är 10^'+e+' som decimaltal?',v:value,u:'utan enhet',wrong,why,exponent:e,checks:[choice(e>0?'Vad betyder exponenten?':'Vad betyder minustecknet i exponenten?',e>0?['Antalet faktorer 10','10 multiplicerat med exponenten']:['Ta inversen av den positiva tiopotensen','Gör talet negativt'],0,e>0?'10^'+e+' betyder '+expanded+'.':'10^'+e+' = '+expanded+'.')]};
 }
 function make(si,i,round,level,legacy){
  const k=round%12+1, harder=level===2, rho=[2.7,(!si&&[3,5].includes(i)?1.5:1),7.8,2.4,8.9,1.2][round%6],V=(harder?10:2)+k,m=Number((rho*V).toFixed(6));
  const spec=(q,v,u,wrong,why,checks,form)=>({q,v,u,wrong:wrong.filter(([w])=>Math.abs(w-v)>1e-12*Math.max(Math.abs(v),Math.abs(w),Number.MIN_VALUE)),why,checks,form});
  if(!si&&i===4){
   const x=[2.7,1,7.8,0.8,8.9,1.2][round%6],to=harder?'kg/m³':'kg/dm³',v=harder?1000*x:x;
   return spec('Ett ämne har densiteten '+fmt(x)+' g/cm³. Omvandla till '+to+'.',v,to,[[harder?x:1000*x,harder?'En m³ innehåller 1 000 dm³. Multiplicera densiteten i kg/dm³ med 1 000 för att få kg/m³.':'Både massa och volym måste omvandlas.']],fmt(x)+' g/cm³ = '+fmt(1000*x)+' g/dm³ = '+fmt(x)+' kg/dm³'+(harder?' = '+fmt(v)+' kg/m³':'')+'.',
    [num('Hur många cm³ går det på 1 dm³?',1000,'cm³','Tre kanter, 10 · 10 · 10.'),num('Hur många g är 1 kg?',1000,'g','Kilo betyder tusen.')]);
  }
  if((si&&i===5)||(!si&&i===2)){
   if(harder){
    const cases=[['0,005198',.0052,'0,00520','Nästa siffra är 8. Avrundningen gör 519 till 520. Behåll sista nollan.'],['0,003405',.00341,'0,00341','Nästa siffra är 5. Höj den sista behållna siffran.'],['0,007105',.00711,'0,00711','Nästa siffra är 5. Höj den sista behållna siffran.']];
    const [q,v,shown,why]=cases[round%cases.length];
    const form=raw=>{const m=String(raw).trim().match(/^([0-9]+(?:[.,][0-9]+)?)(?:[eE][+-]?\d+|\s*[·×*]\s*10\^\(?[+−-]?\d+\)?)?$/);return !!m&&m[1].replace(/[.,]/g,'').replace(/^0+/,'').length===3};
    return spec('Avrunda '+q+' g till tre värdesiffror.',v,'g',[],why+' Skriv '+shown+' g.',[choice('Vilken siffra avgör avrundningen?',['Den första som tas bort','Den sista i talet som behålls'],0,'Titta på siffran direkt efter tredje värdesiffran.')],form);
   }
   const raw=['0,00520','0,00340','0,00710','0,00245','0,00186','0,00653'][round%6];
   return spec('Hur många värdesiffror har '+raw+'?',3,'utan enhet',[[2,raw.endsWith('0')?'En nolla sist efter decimaltecknet visar precision och räknas.':'Börja på första siffran som inte är noll. Räkna alla tre siffrorna därefter, även den första.'],[5,'Nollor före första siffran som inte är noll anger platsvärde.']],raw+' har tre värdesiffror. Börja vid första siffran som inte är noll.',[choice('Vilka nollor anger bara storleksordning?',['De före första siffran som inte är noll','Alla nollor'],0,'Inledande nollor räknas inte.')]);
  }
  if(!si&&i===1){const x=18+18*k;return spec('Omvandla '+x+' km/h till m/s.',x/3.6,'m/s',[[x*3.6,'Från km/h till m/s dividerar du med 3,6.']],x+' km/h = '+fmt(x*1000)+' m / 3600 s = '+fmt(x/3.6)+' m/s.',[num('Hur många sekunder är en timme?',3600,'s','60 · 60 = 3 600.'),num('Hur många meter är en kilometer?',1000,'m','Kilo betyder 1 000.')]);}
  if(!si&&i===3&&(round>=3||harder)){
   return spec('Ett homogent material har densiteten '+fmt(rho)+' g/cm³. Vad är massan vid '+V+' cm³?',m,'g',[[rho/V,'Du kan ha delat densiteten med volymen. Densiteten anger hur många gram varje cm³ bidrar med. Multiplicera densiteten med antalet cm³.'],[V/rho,'När massan söks multiplicerar du densitet och volym.'],[rho+V,'Storheterna har olika enheter. De kan inte adderas.']],'m = ρ · V = '+fmt(rho)+' g/cm³ · '+V+' cm³ = '+fmt(m)+' g.',densityChecks('mass'));
  }
  if(!si&&i===5&&(round>=3||harder))return spec('En bit har massan '+fmt(m)+' g och densiteten '+fmt(rho)+' g/cm³. Bestäm volymen.',V,'cm³',[[m*rho,'Du söker antalet kubikcentimeter. Dela hela massan med massan per kubikcentimeter, alltså densiteten.']],'V = m/ρ = '+fmt(m)+' g / ('+fmt(rho)+' g/cm³) = '+V+' cm³.',densityChecks('volume'));
  if(!si&&i===7&&(round>=3||harder))return spec('Volymen ökar med '+V+' cm³ och massan med '+fmt(m)+' g. Bestäm grafens lutning.',rho,'g/cm³',[[m*V,'Lutning är ändring i y-led delad med ändring i x-led.']],'ρ = Δm/ΔV = '+fmt(m)+' g / '+V+' cm³ = '+fmt(rho)+' g/cm³.',densityChecks('slope'));
  if(si&&(round>=3||harder)){
   if(i===0){const e=(harder?-1:1)*(k%6+1);return powerOfTen(e);}
   if(i===1||i===3){const t=k+2,v=harder?4.5:4,dist=v*t;return i===1?spec('En kropp rör sig '+fmt(dist)+' m på '+t+' s. Bestäm medelfarten.',v,'m/s',[[dist*t,'Dela sträckan med tiden.']],'v = s/t = '+fmt(dist)+' m / '+t+' s = '+fmt(v)+' m/s.',[]):spec('En kropp rör sig '+t+' s med '+fmt(v)+' m/s. Bestäm sträckan.',dist,'m',[[v/t,'Multiplicera hastigheten med tiden.']],'s = v · t = '+fmt(v)+' m/s · '+t+' s = '+fmt(dist)+' m.',[]);}
   if(i===2)return spec('Omvandla '+k+' km till meter.',k*1000,'m',[[k*10,'Kilo betyder tusen.']],k+' km = '+k*1000+' m.',[]);
   if(i===6)return spec('Omvandla '+fmt(k/10000)+' g till mg.',k/10,'mg',[[k/1e7,'Milligram är mindre än gram. Antalet blir större.']],fmt(k/10000)+' g = '+fmt(k/10)+' mg.',[]);
   if(i===7)return spec('Omvandla '+k+' dm³ till cm³.',k*1000,'cm³',[[k*10,'En kant har faktorn tio.'],[k*100,'En area har faktorn hundra. Volym har tre riktningar.']],k+' · (10 cm)³ = '+k*1000+' cm³.',[]);
  }
  return legacy;
 }
 function densityChecks(kind){
  return [choice('Vilken storhet söker du?',['Massa','Volym','Densitet'],kind==='mass'?0:kind==='volume'?1:2,'Läs frågan och skilj massa från volym och densitet.'),
   ...(kind==='slope'?[choice('Vilken kvot är grafens lutning?',['Δm/ΔV','ΔV/Δm'],0,'Massan är på y-axeln och volymen på x-axeln.')]:[choice('Vad gör du med båda leden i ρ = m/V för att ta bort nämnaren?',['Multiplicerar med V','Dividerar med V'],0,'ρV = m eftersom V/V = 1 när V > 0.'),...(kind==='volume'?[choice('I ρV = m, hur får du V ensam?',['Dividerar båda leden med ρ','Multiplicerar båda leden med ρ'],0,'V = m/ρ.')]:[])]),
   choice('Vilken enhet hör till den sökta storheten?',['g','cm³','g/cm³'],kind==='mass'?0:kind==='volume'?1:2,'Massan mäts i g, volymen i cm³ och densiteten i g/cm³.')];
 }
 function checks(si,i,s){
  if(s.checks?.length)return s.checks;
  if(!si&&[3,5,7].includes(i))return densityChecks(i===3?'mass':i===5?'volume':'slope');
  if(si&&i===7)return [num('Hur många cm är 1 dm?',10,'cm','En decimeter är tio centimeter.'),num('Hur många gånger större blir mätetalet när samma volym anges i cm³ i stället för dm³?',1000,'','Tio i tre riktningar: 10 · 10 · 10.')];
  if(si&&i===0)return [choice('Vad innebär minustecknet i en negativ exponent?',['Ta inversen','Gör talet negativt'],0,'10⁻³ = 1/10³.')];
  if(si&&i===1)return [choice('Vilket samband ger medelfarten?', ['v = s/t','v = s · t'],0,'Medelfart är sträcka delad med tid. Meter delat med sekunder ger m/s.')];
  if(si&&i===3)return [choice('Vilket samband ger sträckan vid konstant fart?', ['s = v · t','s = v/t'],0,'Sträckan är hastigheten gånger tiden. Sekunderna förkortas bort.')];
  if(si&&i===2)return [num('Hur många meter är 1 km?',1000,'m','Kilo betyder tusen: 1 km = 1000 m.')];
  if(si&&i===6)return [num('Hur många milligram är 1 g?',1000,'mg','Milli betyder en tusendel. Tusen milligram är ett gram.')];
  return [choice('Vilket steg börjar du med?',['Identifiera given och sökt storhet','Skriv av ett tal utan enhet'],0,'Utgå från frågan och kontrollera enheterna.')];
 }
 return {make,checks,powerOfTen};
})();
