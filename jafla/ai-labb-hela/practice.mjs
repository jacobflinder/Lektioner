// The exercise bank is the existing Jafla 1.0/1.5 source. No model or new
// exercise generation. Group numbers are not grade levels.
import {appendGuideSource} from "./guide-answer.mjs?v=20261218-training";
export function trainingPlan(pack,slide,mode="train"){
 const groups=pack?.support?.[slide-1]?.problems;
 if(!groups||groups.length!==3||groups.some(g=>g.length<4))return [];
 // Baseline and final test use different examples of the same group.
 // Reserve a fourth variant for delayed retrieval (teacher initiates).
 const layout=mode==="repeat"?[[1,3,"repeat"]]:[[1,0,"before"],[0,0,"guided"],[1,1,"faded"],[1,2,"after"]];
 return layout.map(([g,v,stage])=>({id:"E"+slide+"-"+(g+1)+"-"+(v+1),stage,problem:groups[g][v]}));
}
export function shuffledIndices(n,random=Math.random){
 const a=Array.from({length:n},(_,i)=>i);
 for(let i=n-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
 return a;
}
const stages={before:["Pröva först","Gör ett eget försök i häftet, utan stöd. Ingen återkoppling innan nästa steg."],guided:["Träna med stöd","Försök själv först. Du kan be om en ledtråd och se lösningen stegvis."],faded:["Träna med mindre stöd","Försök utan hjälp. En ledtråd finns om du kör fast."],after:["Pröva själv på nytt","Ny övning utan ledtrådar, AI eller lektionsvisning. Gör hela ditt försök i häftet."],repeat:["Repetera utan stöd","Pröva en annan variant utan lektionsvisning eller AI. Gör ett eget försök i häftet."]};
export function openTraining(dialog,pack,slide,mode="train"){
 const plan=trainingPlan(pack,slide,mode);if(!plan.length||dialog.open)return;
 const doc=dialog.ownerDocument,host=dialog.querySelector("#training-body"),records=[];
 let index=0,ended=false,completed=false,ready=false,selected=false,hints=0,steps=0,order=[];
 const elem=(tag,text,cls)=>{const e=doc.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e;};
 const btn=(label,fn,cls)=>{const e=elem("button",label,cls);e.type="button";e.addEventListener("click",fn);return e;};
 const source=(html,cls)=>{const e=elem("div",null,cls);appendGuideSource(e,html??"",{exercise:true});return e;};
 const protocol=()=>({experiment:"jafla-training",lesson:pack.lesson.id,slide,mode,completed,records:records.map(r=>({...r}))});
 const save=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(protocol(),null,2)],{type:"application/json"})),a=doc.createElement("a");a.href=url;a.download="jafla-traning-"+Date.now()+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);};
 const outcome=r=>r?.outcome==="correct"?"Rätt alternativ":r?.outcome==="incorrect"?"Fel alternativ":"Inget svar";
 function finish(done=true){ended=true;completed=done;host.replaceChildren(elem("h3",done?"Avslutad självprövning":"Avbruten självprövning"));
  for(const r of records)host.append(elem("p",stages[r.stage][0]+": "+outcome(r)+(r.hints||r.steps?" · "+r.hints+" ledtråd, "+r.steps+" visade steg":" · inget visat stöd")));
  host.append(elem("p","Resultatet visar valda alternativ och vilket stöd som öppnades, inte en granskning av elevens resonemang. Varianterna är inte kalibrerade. Inget betyg eller bevis på lärande." ,"muted"),btn("Spara lokalt träningsprotokoll",save),btn("Tillbaka till lektionen",()=>dialog.close(),"primary"));
 }
 function go(){index++;if(index===plan.length)finish();else render();}
 function render(){
  ready=selected=false;hints=steps=0;
  const {problem:p,stage,id}=plan[index];order=shuffledIndices(p.options.length);
  const supported=stage==="guided"||stage==="faded";
  host.replaceChildren(elem("p","Övning "+(index+1)+" av "+plan.length+" · "+id,"muted"),elem("h3",stages[stage][0]),elem("p",stages[stage][1]));
  host.append(source(p.prompt,"training-prompt"),source(p.figure,"training-figure"));
  const interaction=elem("div"),help=elem("div","", "training-help"),feedback=elem("div","", "training-feedback");
  host.append(interaction,help,feedback);
  const record=()=>{const r=records.at(-1);if(r?.id===id){r.hints=hints;r.steps=steps;}};
  function showOptions(){
   if(ready)return;ready=true;interaction.replaceChildren(elem("p","Jämför nu ditt eget svar med alternativen."));
   for(const i of order){const el=btn("",()=>choose(i),"training-option");el.setAttribute("data-option",String(i));el.append(source(p.options[i].text));interaction.append(el);}
   interaction.append(btn("Jag vet inte ännu",()=>choose(null)));
   if(supported&&p.hint){const b=btn("Visa en ledtråd",()=>{if(hints)return;hints=1;record();b.disabled=true;help.append(source(p.hint));});help.append(b);}
   if(stage==="guided"&&p.steps?.length){
    const b=btn("Visa nästa lösningssteg",()=>{const step=p.steps[steps++];help.append(elem("h4",step.title),source(step.body));record();b.disabled=steps>=p.steps.length;});
    help.append(b);
   }
  }
  function choose(i){
   if(selected)return;selected=true;
   records.push({id,stage,outcome:i===null?"unknown":p.options[i].correct?"correct":"incorrect",hints,steps});
   for(const b of interaction.querySelectorAll("button"))b.disabled=true;
   if(supported||stage==="after"||stage==="repeat"){
    feedback.append(elem("strong",outcome(records.at(-1))));
    const correct=p.options.find(o=>o.correct);
    if(i!==null&&p.options[i].feedback)feedback.append(source(p.options[i].feedback));
    if(i===null||!p.options[i].correct){feedback.append(elem("p","Rätt svar: "),source(correct.text));}
    if(stage==="after"||stage==="repeat"||stage==="faded")help.querySelectorAll("button").forEach(b=>b.disabled=true);
   }else feedback.append(elem("p","Ditt val är registrerat. Nu tränar vi på en annan variant."));
   feedback.append(btn(index+1===plan.length?"Visa sammanställning":"Nästa övning",go,"primary"));
  }
  interaction.append(btn("Jag har gjort ett eget försök",showOptions,"primary"));
  if(!supported)interaction.append(btn("Jag kan inte ännu",()=>{ready=true;choose(null);}));
 }
 dialog.querySelector("#training-title").textContent=pack.support[slide-1].title;
 dialog.querySelector("#training-exit").onclick=()=>{if(!ended){if(!confirm("Avsluta övningen? Testet blir ofullständigt."))return;const {id,stage}=plan[index];if(!selected)records.push({id,stage,outcome:"unknown",hints,steps,interrupted:true});finish(false);return;}dialog.close();};
 dialog.oncancel=e=>{if(!ended){e.preventDefault();dialog.querySelector("#training-exit").click();}};
 render();dialog.showModal();
}
