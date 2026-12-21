/* Source-bound, stepwise help for visible fall and August lesson content. */
(function(root){
  'use strict';
  function row(source,index){
    const title=String(source?.title||'').trim();
    const body=String(source?.body||'').replace(/\s+/g,' ').trim().slice(0,6000);
    const first=body.split(/(?<=[.!?])\s+/u)[0]?.slice(0,360)||'Utgå från texten och figuren på den här bilden.';
    const formulas=(Array.isArray(source?.formulas)?source.formulas:[])
      .map(value=>String(value||'').trim())
      .filter(value=>/^<math\b/i.test(value)&&!/<(?:script|iframe|object|embed)\b/i.test(value))
      .slice(0,6);
    const formulaMarkup=formulas.join('');
    const lab=/\b(?:laboration|mätning|mätserie|labbrapport|försök)\b/iu.test(title+' '+body);
    const prompt=lab
      ?'Vad ska du mäta eller jämföra på bilden? Skriv en förutsägelse och ange vilken storhet du behöver läsa av.'
      :'Vilken storhet ska bestämmas på bilden? Markera givna värden i figuren och skriv ett eget första steg.';
    const calculation=[
      'Läs av figuren och skriv de givna storheterna med enheter. Markera tydligt vad som ska bestämmas.',
      'Välj definitionen eller sambandet som kopplar de givna storheterna till den sökta. Skriv villkoren för att använda det.',
      'Lös ut den sökta storheten innan du sätter in tal. Sätt sedan in värdena med enheter och visa en räkneoperation per rad.',
      'Räkna färdigt, runda först i slutsvaret och kontrollera enhet, tecken och rimlighet mot figuren.'
    ];
    const investigation=[
      'Skriv en förutsägelse innan du använder reglaget eller börjar mäta.',
      'Läs av samma storhet före och efter ändringen. Anteckna värden, enheter och vad som hölls konstant.',
      'Visa beräkningen eller jämförelsen i separata steg. Använd sambandet som står på lektionsbilden.',
      'Jämför resultatet med figuren och förutsägelsen. Beskriv en möjlig mätosäkerhet eller avvikelse.'
    ];
    const steps=lab?investigation:calculation;
    const firstFormulaStage=formulas.length>=4?0:formulas.length===3?1:formulas.length===2?2:formulas.length===1?1:-1;
    const stages=steps.map((text,i)=>({text,math:firstFormulaStage>=0&&i>=firstFormulaStage&&i<firstFormulaStage+formulas.length?formulas[i-firstFormulaStage]:''}));
    for(let i=4;i<formulas.length;i++)stages.push({text:'Fortsätt med nästa beräkningsrad från lektionsbilden.',math:formulas[i]});
    const question={label:'Eget försök före stöd',prompt,steps,stages,requiresAttempt:true};
    return {
      index,title,model:'review',focus:first,protected:source?.protected===true,
      formulas,
      worked:{label:'Stegvis genomgång',prompt,steps,stages,requiresAttempt:true},
      questions:[question],
      support:{
        topic:null,
        summary:'Börja med figuren och huvudidén. Säg vad som är givet och vad du söker innan du öppnar nästa steg.',
        explain:body||first,
        formula:formulaMarkup,
        prior:'Vilken definition eller vilket samband från tidigare lektioner hjälper här? Skriv det med egna ord innan du öppnar stöd.',
        challenge:'Skapa en ny situation där samma samband kan användas. Ändra ett värde och förutsäg först hur resultatet påverkas.',
        answer:'Jämför ditt eget försök med lektionsbilden. Kontrollera varje beräkningsrad, enheterna och om figuren stöder slutsatsen.',
        stages
      }
    };
  }
  root.J15SourceLessonHelp=Object.freeze({row});
  root.J15AugustSourceHelp=root.J15SourceLessonHelp;
  if(typeof module!=='undefined'&&module.exports)module.exports=root.J15SourceLessonHelp;
})(globalThis);
