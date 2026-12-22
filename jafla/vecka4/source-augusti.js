/* Source-bound, staged help for visible lesson content. */
(function(root){
  'use strict';
  function guideFor(lessonId,title,body){
    const route=String(lessonId||'').toLowerCase();
    const text=(title+' '+body).toLowerCase();
    if(/\b(?:laboration|mätning|mätserie|labbrapport|försök)\b/iu.test(text))return {
      kind:'lab',
      prompt:'Vad ska mätas eller jämföras på bilden? Skriv först en förutsägelse och markera vilken storhet som ska läsas av.',
      stages:[
        'Formulera en förutsägelse och skilj den oberoende storheten från den som mäts.',
        'Skriv mätvärden med enheter och ange vad som hölls konstant. Rita eller peka ut mätpunkterna i figuren.',
        'Beräkna eller jämför värden i en rad per steg. Redovisa hur mätosäkerheten påverkar resultatet.',
        'Jämför med förutsägelsen. Tolka avvikelsen och ange en konkret felkälla.'
      ],
      summary:'Börja med en förutsägelse. Håll isär det som ändras, det som mäts och det som hålls konstant.'
    };
    if(route.includes('mato1c')&&/\b(?:integral|integrera|primitiv|area|integrand)\b/iu.test(text))return {
      kind:'integral',
      prompt:'Vilket intervall och vilken storhet hör till integralen? Skriv innan du räknar om du söker tecknad integral eller geometrisk area.',
      stages:[
        'Markera integranden, integrationsgränserna och om frågan gäller tecknad integral eller geometrisk area.',
        'Välj en primitiv funktion F. Skriv gränserna tydligt och dela intervallet vid nollställen om geometrisk area söks.',
        'Beräkna F(b)−F(a) för varje delintervall. Visa insättning och subtraktion på separata rader.',
        'Tolka tecknet och enheten i sammanhanget. Kontrollera resultatet mot grafens area och riktning.'
      ],
      summary:'Håll isär tecknad integral och geometrisk area. Markera gränser och teckenbyten innan beräkningen.'
    };
    if(route.includes('mato1c')&&/\b(?:derivat|deriver|extrem|växande|avtagande|tangent|terrass|stationär|maximum|minimum)\b/iu.test(text))return {
      kind:'derivative',
      prompt:'Vilken förändring eller punkttyp ska avgöras? Markera intervallet och skriv vilken information om f′ eller f″ som behövs.',
      stages:[
        'Skriv funktionen, aktuellt intervall och vad som ska bestämmas. Markera ändpunkter och eventuella villkor.',
        'Beräkna relevant derivata och lös f′(x)=0 när stationära punkter behövs. Ta även med punkter där derivatan saknas.',
        'Gör en teckentabell eller använd andraderivatan. Visa testvärden och funktionsvärden i tydlig ordning.',
        'Översätt resultatet till grafens form eller problemets fråga. Kontrollera ändpunkter, tecken och rimlighet.'
      ],
      summary:'Använd f′ för lutning och växande/avtagande. Använd f″ för hur lutningen förändras, och jämför alla kandidater vid optimering.'
    };
    if(route.includes('live-ht-ma4-')||/\b(?:komplex|polär|de moivre|euler|argument|realdel|imaginärdel|faktorsats|polynomdivision)\b/iu.test(text))return {
      kind:'complex',
      prompt:'Vad ska bestämmas: belopp, argument, rötter eller en faktor? Skriv först talets form och villkoren för operationen.',
      stages:[
        'Skriv givna komplexa tal i en passande form. Markera belopp, argument, realdel, imaginärdel eller kända rötter.',
        'Välj regeln: multiplicera belopp och addera argument, använd de Moivre, eller ställ upp polynomdivision/faktorsats.',
        'Utför en algebraisk operation per rad. Ta med hela varv när argument eller samtliga rötter ska bestämmas.',
        'Skriv svaret i efterfrågad form och kontrollera genom insättning, belopp eller argument.'
      ],
      summary:'Håll isär belopp och argument i polär form. Kontrollera alltid om alla rötter eller argument modulo 2π efterfrågas.'
    };
    if(route.includes('fy1')&&/\b(?:kärn|nuklid|isotop|masstal|proton|neutron|foton|strålning|standardmodell)\b/iu.test(text))return {
      kind:'nuclear',
      prompt:'Vilka partiklar, tal eller energier är givna? Skriv kärnnotationen och markera vad som ska bevaras eller bestämmas.',
      stages:[
        'Skriv givna nuklider eller fotondata med symboler och enheter. Markera sökt partikel, masstal eller energi.',
        'Välj rätt modell: bevara nukleontal och laddningstal i en reaktion, eller använd E=hf för en foton.',
        'Ställ upp balansen eller energisambandet före insättning. Lös den okända storheten ett led i taget.',
        'Kontrollera laddning, nukleontal och enheter. Tolka slutsatsen med rätt partikel- eller strålningsbegrepp.'
      ],
      summary:'Skriv alltid kärnans protonantal och nukleontal tydligt. I strålningsuppgifter skiljer du frekvens från våglängd och fotonenergi.'
    };
    if(route.includes('fy2')&&/\b(?:våg|interferens|diffraktion|frekvens|våglängd|ljud)\b/iu.test(text))return {
      kind:'wave',
      prompt:'Vilken vågstorhet efterfrågas? Rita vågens läge eller läs av figuren och skriv vilka storheter som är kända.',
      stages:[
        'Markera våglängd, frekvens, period, amplitud eller fas i figuren. Skriv givna värden med enheter.',
        'Välj sambandet som passar frågan, till exempel v=fλ eller ett villkor för vägskillnad och fas.',
        'Sätt in värden med enheter och visa en beräkning per rad. Vid interferens, skilj mellan förstärkning och utsläckning.',
        'Kontrollera storleksordning, enhet och om resultatet stämmer med vågbilden.'
      ],
      summary:'Läs av vågens geometri innan du räknar. Skilj mellan förstärkning och utsläckning och kontrollera alltid enheterna.'
    };
    if(route.includes('fy1-potential')||/\b(?:elektrisk potential|potentialskillnad|potentialenergi)\b/iu.test(text))return {
      kind:'potential',
      prompt:'Vilka punkter jämförs och hur stor är laddningen? Rita fältets riktning och ange vad som händer med energi per laddning.',
      stages:[
        'Markera startpunkt, slutpunkt, laddning och potentialskillnad. Skriv givna storheter med enheter.',
        'Välj sambandet ΔE=qΔV eller U=W/q. Bestäm tecknet utifrån laddningens tecken och riktningen mellan punkterna.',
        'Sätt in värdena med enheter och visa produkten eller kvoten på separata rader.',
        'Kontrollera att energin anges i joule och potentialskillnaden i volt. Tolka tecknet som ökning eller minskning av potentiell energi.'
      ],
      summary:'Potential är energi per laddning. Håll isär potentialskillnad, laddning och ändring i energi samt deras tecken.'
    };
    if(/\b(?:fält|magnet|magnetfält|spole|solenoid|laddad partikel|laddade partiklar|lorentz|ström)\b/iu.test(text)) {
      const magnetic=/\b(?:magnet|spole|solenoid|lorentz|magnetfält|magnetisk)\b/iu.test(text);
      return {
        kind:magnetic?'magnetic-field':'electric-field',
        prompt:'Vilka riktningar och storheter behövs för att bestämma fältet eller kraften? Rita pilar innan du väljer samband.',
        stages:magnetic?[
          'Markera laddningens tecken, hastighet och magnetfältets riktning. Rita även kraftpilen i figuren.',
          'Använd F=qvB sin θ och högerhandsregeln för positiv laddning. Vänd kraftens riktning för negativ laddning.',
          'Sätt in q, v, B och vinkeln med SI-enheter. Visa beräkningen stegvis och håll belopp och riktning åtskilda.',
          'Kontrollera newton som enhet och att kraften står vinkelrätt mot hastighet och fält.'
        ]:[
          'Markera laddning, elektriskt fält och den kraft som söks. Ange fältets riktning och laddningens tecken.',
          'Använd E=F/q eller F=qE. Fältets riktning är kraftens riktning för en positiv testladdning.',
          'Sätt in värden med SI-enheter och visa beräkningen på separata rader.',
          'Kontrollera riktning, tecken och enhet. För en negativ laddning verkar kraften motsatt fältet.'
        ],
        summary:magnetic?'Rita riktningarna först. Magnetisk kraft kräver rörelse och är vinkelrät mot hastighet och fält.':
          'Rita riktningarna först. En positiv laddning påverkas i fältets riktning; en negativ påverkas motsatt.'
      };
    }
    if(route.includes('fy1')||route.includes('fy2'))return {
      kind:'physics',
      prompt:'Vilken storhet ska bestämmas? Skriv givna värden med enheter och markera dem i figuren innan du väljer formel.',
      stages:[
        'Skriv givna storheter, enheter och vad som söks. Rita eller läs av den relevanta situationen.',
        'Välj sambandet och skriv villkoren för att använda det. Lös ut den sökta storheten före insättning.',
        'Sätt in värden med enheter. Visa en räkneoperation per rad och avrunda först i slutsvaret.',
        'Kontrollera SI-enhet, tecken och rimlighet mot figuren och situationen.'
      ],
      summary:'Skriv givna storheter och enheter först. Välj sedan modell, lös ut innan insättning och kontrollera rimligheten.'
    };
    return {
      kind:'general',
      prompt:'Vilken storhet ska bestämmas på bilden? Markera givna värden och skriv ett eget första steg.',
      stages:[
        'Läs av bilden och skriv vad som är givet, vad som söks och vilka villkor som gäller.',
        'Välj definitionen eller sambandet som kopplar givna uppgifter till det sökta. Skriv villkoren för att använda det.',
        'Lös ut den sökta storheten innan du sätter in tal. Visa en operation per rad och behåll enheter.',
        'Räkna färdigt, runda först i slutsvaret och kontrollera tecken, enhet och rimlighet mot bilden.'
      ],
      summary:'Börja med vad som är givet och vad du söker. Välj sedan ett samband och kontrollera slutsvaret.'
    };
  }
  function row(source,index,lessonId){
    const title=String(source?.title||'').trim();
    const body=String(source?.body||'').replace(/\s+/g,' ').trim().slice(0,6000);
    const first=body.split(/(?<=[.!?])\s+/u)[0]?.slice(0,360)||'Utgå från texten och figuren på den här bilden.';
    const formulas=(Array.isArray(source?.formulas)?source.formulas:[])
      .map(value=>String(value||'').trim())
      .filter(value=>/^<math\b/i.test(value)&&!/<(?:script|iframe|object|embed)\b/i.test(value))
      .slice(0,6);
    const formulaMarkup=formulas.join('');
    const guide=guideFor(lessonId,title,body);
    const stages=guide.stages.map((text,i)=>({text,math:''}));
    formulas.forEach((formula,i)=>{
      const stageIndex=formulas.length>=4?i:Math.min(3,i+1);
      stages[stageIndex].math+=formula;
    });
    const steps=stages.map(stage=>stage.text);
    const question={label:'Eget försök före stöd',prompt:guide.prompt,steps,stages,requiresAttempt:true};
    return {
      index,title,model:'review',focus:first,protected:source?.protected===true,
      formulas,
      worked:{label:'Stegvis genomgång',prompt:guide.prompt,steps,stages,requiresAttempt:true},
      questions:[question],
      support:{
        topic:null,
        summary:guide.summary,
        explain:body||first,
        formula:formulaMarkup,
        prior:'Vilken definition eller vilket samband från en tidigare lektion hjälper här? Skriv det med egna ord innan du öppnar stöd.',
        challenge:'Ändra ett värde i en ny situation. Förutsäg först hur resultatet påverkas och kontrollera sedan med samma metod.',
        answer:'Jämför ditt eget försök med bilden. Kontrollera varje beräkningsrad, enheter, tecken och om figuren stöder slutsatsen.',
        stages
      }
    };
  }
  root.J15SourceLessonHelp=Object.freeze({row});
  root.J15AugustSourceHelp=root.J15SourceLessonHelp;
  if(typeof module!=='undefined'&&module.exports)module.exports=root.J15SourceLessonHelp;
})(globalThis);
