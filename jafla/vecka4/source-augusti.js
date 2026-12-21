/* Deterministic, source-bound open-question support for August lessons. */
(function(root){
'use strict';
function row(source,index){
 const title=String(source?.title||'').trim();
 const body=String(source?.body||'').replace(/\s+/g,' ').trim().slice(0,6000);
 const first=body.split(/(?<=[.!?])\s+/u)[0]?.slice(0,360)||'Utgå från texten och figuren på den här bilden.';
 const prompt='Vad i “'+title+'” vill du kunna förklara utan att titta? Skriv ett första försök med ord, räkning eller en skiss.';
 const steps=[
  'Peka ut exakt vilken text, formel, figur eller modell på bilden du menar.',
  'Skriv vad som är givet, vad som ska bestämmas och vilka villkor eller enheter som gäller.',
  'Knyt nästa steg till ett samband på bilden. Kontrollera att beteckningar, figur och slutsats stämmer överens.'
 ];
 const question={label:'Öppen fråga till bilden',prompt,steps,requiresAttempt:true};
 return {index,title,model:'review',focus:first,protected:source?.protected===true,worked:{label:'Eget resonemang',prompt,steps,requiresAttempt:true},questions:[question],support:{topic:null,summary:'Utgå från den synliga förklaringen och figuren. Försök först återge huvudidén med egna ord.',explain:body||first,prior:'Vilken definition, regel eller modell från tidigare bilder hjälper dig här? Skriv vad du minns innan du öppnar nästa stöd.',challenge:'Skapa ett eget exempel som använder samma idé. Skriv vad som är givet och vad du vill ta reda på.',answer:'Jämför ditt eget försök med den synliga lektionsbilden och kontrollera att varje mellanled följer av det föregående.',stages:steps}};
}
root.J15AugustSourceHelp=Object.freeze({row});
if(typeof module!=='undefined'&&module.exports)module.exports=root.J15AugustSourceHelp;
})(globalThis);
