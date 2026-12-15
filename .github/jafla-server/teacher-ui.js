"use strict";
const $=id=>document.getElementById(id);
const csrf=document.querySelector('meta[name="csrf"]').content;
let lessons=[],review=null,busy=false,dialogueToken=null;
const reasons={
 "dialogue-context-unavailable":"Den tidigare dialogen har avslutats eller gäller en annan bild. Börja en ny dialog; ingen fråga skickades till modellen.",
 "no-approved-sources":"Det finns ännu inga lärargodkända källkort i denna revision. Ingen ämnesfråga skickades till modellen.",
 "no-approved-matching-source":"Inget godkänt kort för denna fråga i vald lektion. Jafla avstår.",
 "no-approved-slide-context":"Inget godkänt kort vid den angivna lektionsbilden.",
 "local-context-insufficient":"Frågan, metodunderlaget och det reserverade svaret ryms inte i kontexten. Ingen generering genomfördes.",
 "math-check-contract-invalid":"Modellen följde inte det avgränsade beräkningsformatet. Ingen oberoende kontroll kunde genomföras.",
 "grade-like-feedback":"Jafla höll tillbaka ett betygsliknande svar. Be i stället om konkret hjälp med ett steg i lösningen.",
 "math-check-mismatch":"Den oberoende kontrollen stämmer inte. Modellsvar har hållits tillbaka.",
 "invalid-stage-or-version":"Bildgranskningens aktuella version måste bekräftas.",
 "unresolved-transcription":"Minst en rad behöver fortfarande förtydligas.",
 "queue-blocked":"Kön är spärrad. Kontrollera motorn; inget automatiskt nytt försök.",
 "queue-full":"Den lokala kön är full.",
 "provider-failed-or-timeout":"Modellanropet misslyckades eller tog för lång tid. Kontrollera motorn innan nytt försök.",
 "synthetic-session-limit":"Den syntetiska testomgångens resursgräns har nåtts."
};
async function api(path,body){
 const res=await fetch(path,body===undefined?{cache:"no-store"}:{method:"POST",headers:{"Content-Type":"application/json","X-Jafla-CSRF":csrf},body:JSON.stringify(body),cache:"no-store"});
 return res.json();
}
let figureStates=null,figureStep=0,figureToken=null;
function clearFigure(){
 figureStates=null;figureStep=0;figureToken=null;$("figure-question-area").hidden=true;$("figure-question").value="";$("figure-answer").textContent="";$("figure-pilot").hidden=true;$("fixture-figure").replaceChildren();$("fixture-math").replaceChildren();$("figure-next").disabled=true;
}
function importTrustedMarkup(markup,namespace,tag){
 // Only fixed renderer output from the authenticated synthetic fixture; never model text.
 const doc=new DOMParser().parseFromString(markup,"application/xml"),root=doc.documentElement;
 if(root.localName!==tag||root.namespaceURI!==namespace||doc.querySelector("parsererror"))throw Error("Invalid renderer output");
 return document.importNode(root,true);
}
function showFigureStep(){
 const state=figureStates[figureStep],before=figureStep===0?0:figureStates[figureStep-1].math.length;
 const svg=importTrustedMarkup(state.svg,"http://www.w3.org/2000/svg","svg");
 const caption=document.createElement("figcaption");caption.textContent=state.summary;
 $("fixture-figure").replaceChildren(svg,caption);
 if(figureStep>0){
  const block=document.createElement("article"),title=document.createElement("h3");title.textContent="Steg "+figureStep;block.append(title);
  for(const math of state.math.slice(before))block.append(importTrustedMarkup(math,"http://www.w3.org/1998/Math/MathML","math"));
  $("fixture-math").append(block);
 }
 $("figure-question-context").textContent=figureStep===0?"Givna värden – ingen lösning öppnad.":"Frågan gäller visat steg "+figureStep+" av 2.";
 $("figure-answer").textContent="";
 $("figure-next").disabled=figureStep>=2;
 if(figureStep===2)$("figure-next").textContent="Hela lösningen visas";
}
$("figure-next").onclick=()=>{if(!figureStates||figureStep>=2)return;try{figureStep++;showFigureStep()}catch{clearFigure();$("result").textContent="Figurkontrollen kunde inte visas. Inget nytt försök gjordes."}};
function show(v){
 clearFigure();
 if(typeof v==="string")$("technical").textContent="";
 else {const {figureStates:_figureStates,dialogueToken:_dialogueToken,figureToken:_figureToken,...diagnostics}=v;$("technical").textContent=JSON.stringify(diagnostics,null,2);}

 if(typeof v==="string"){$("result").textContent=v;return}
 if(!v.ok){$("result").textContent=reasons[v.reason]??("Testet blockerades: "+(v.reason??"okänd orsak"));return}
 if(Array.isArray(v.lines)){$("result").textContent="Bild avläst. Kontrollera alla rader innan rättning. "+(v.needsClarification?"Minst en rad är osäker.":"Även läsbara rader måste bekräftas.");return}
 if(v.outcome==="calculation-check"){
  const rows=v.mathCheck?.rows??[];
  if(v.syntheticFixture===true&&Array.isArray(v.figureStates)&&v.figureStates.length===3&&v.figureStates.every((s,i)=>s.step===i&&s.kind==="forces"&&s.figureId===v.figureStates[0].figureId&&Array.isArray(s.math))){
   try{
    figureStates=v.figureStates;figureToken=typeof v.figureToken==="string"&&/^[a-f0-9]{48}$/.test(v.figureToken)?v.figureToken:null;$("figure-next").textContent="Visa nästa figursteg";showFigureStep();$("figure-pilot").hidden=false;$("figure-question-area").hidden=!figureToken;$("figure-ask").disabled=busy||!figureToken;
    $("result").textContent="Syntetisk oberoende beräkningskontroll stämmer. Öppna figurstegen nedan. Inte en fullständig ämnesgranskning eller lärarattest.";
    return;
   }catch{clearFigure();$("result").textContent="Figurkontrollen kunde inte visas.";return}
  }
  $("result").textContent="Syntetisk oberoende beräkningskontroll\n\n"+rows.map(r=>r.label+" = "+r.text).join("\n")+"\n\n"+(v.mathCheck?.scope??"")+"\n\nInte en fullständig lösning eller lärarattest.";return
 }
 if(typeof v.answer==="string"){
  $("result").textContent=v.answer+"\n\n"+(v.citations?.length?"Källunderlag:\n"+v.citations.map(c=>c.title+" – "+c.url).join("\n")+"\n\n":"")+"Tekniskt testsvar – inte pedagogiskt godkänt.";return
 }
 $("result").textContent="Teststeget genomfört.";
}
$("figure-ask").onclick=async()=>{
 if(busy||!figureToken||!figureStates)return;
 const question=$("figure-question").value.trim();
 if(!question){$("figure-answer").textContent="Skriv en fråga.";return;}
 busy=true;const buttons=["ask","fixture","read","confirm","discard","refresh","new-dialogue","course","lesson","slide","question","figure-ask","figure-next","figure-question"];
 const disabled=buttons.map(id=>[id,$(id)?.disabled]);for(const [id] of disabled)if($(id))$(id).disabled=true;
 $("figure-answer").textContent="Lokalt syntetiskt test pågår…";
 try{
  const r=await api("/api/fixture/question",{figureToken,step:figureStep,question});
  $("figure-answer").textContent=r.ok&&typeof r.answer==="string"?r.answer+"\n\nModellförklaring – inte en oberoende verifierad beräkning.":r.reason==="figure-context-unavailable"?"Figurkontexten är avslutad. Kör ett nytt syntetiskt kontrollproblem.":reasons[r.reason]??"Figurfrågan blockerades.";
  if(r.reason==="figure-context-unavailable"||r.figureContinuation===false)figureToken=null;
  if(r.ok&&r.outcome==="answer")$("figure-question").value="";
  await refresh();
 }catch{$("figure-answer").textContent="Testet misslyckades. Inget automatiskt nytt försök."}
 finally{busy=false;for(const [id,value] of disabled)if($(id))$(id).disabled=value;$("figure-ask").disabled=!figureToken;}
};
async function refresh(){
 const s=await api("/api/status");
 $("status").textContent="Modell: "+s.model+" (konfigurerad)\nResonemang: "+s.reasoning+" · Kontext: "+s.context+" · Reserverat svar: "+s.maxTokens+"\nLärargodkända kurskort: "+s.approvedCards+"\nKö: "+s.queue.queued+" · Aktiva jobb: "+s.queue.active+" · Driftläge: "+(s.queue.blocked?"spärrat":s.queue.mode)+"\nSyntetiska testanrop: "+s.session.attempts+" / "+s.session.maxBatch+(s.telemetryFault?" · Statistikfel":"");
 if($("imageArea"))$("imageArea").hidden=!s.imagesEnabled;
}
function fill(){
 $("lesson").replaceChildren(...lessons.filter(l=>l.course===$("course").value).map(l=>{const o=document.createElement("option");o.value=l.url;o.textContent=l.title;return o}));
}
function context(){const slide=$("slide").value.trim();return {course:$("course").value,lesson:$("lesson").value,question:$("question").value,...(slide?{slide}:{})}}
function clearDialogue(){
 const old=dialogueToken;dialogueToken=null;
 $("dialogue-status").textContent="Ny dialog. Ange exakt lektionsbild för följdfrågor. Endast syntetiska testdata.";
 return old?api("/api/dialogue/reset",{dialogueToken:old}).then(r=>{if(!r.ok)throw Error("dialogue-reset-failed");return r}):Promise.resolve({ok:true});
}
function clearReview(){review=null;$("review").hidden=true;$("lines").replaceChildren();$("confirmCheck").checked=false}
function task(fn){return async()=>{
 if(busy)return;busy=true;
 const buttons=["ask","fixture","read","confirm","discard","refresh","new-dialogue","course","lesson","slide","question"];
 buttons.forEach(id=>{if($(id))$(id).disabled=true});
 clearFigure();$("result").textContent="Lokalt testanrop pågår…";$("technical").textContent="";
 try{await fn();await refresh()}catch{$("result").textContent="Lokalt testanrop misslyckades. Kontrollera panelen; inget automatiskt nytt försök."}finally{busy=false;buttons.forEach(id=>{if($(id))$(id).disabled=false});$("figure-ask").disabled=!figureToken;}
}}
function changedContext(){clearDialogue().catch(()=>{$("dialogue-status").textContent="Tidigare dialog upphör lokalt; serverns korta tidsgräns gäller."});}
$("course").onchange=()=>{fill();changedContext()};
$("lesson").onchange=changedContext;
$("slide").oninput=changedContext;
$("new-dialogue").onclick=task(async()=>{await clearDialogue();$("question").value="";show("Ny dialog. Skriv en ny syntetisk fråga.");});
$("refresh").onclick=async()=>{try{await refresh()}catch{show("Driftstatus inte tillgänglig.")}};
$("ask").onclick=task(async()=>{
 const body=context(),old=dialogueToken;dialogueToken=null;
 $("dialogue-status").textContent="Ingen aktiv följdfrågekontext.";
 const r=await api("/api/answer",{...body,...(old?{dialogueToken:old}:{})});
 if(typeof r.dialogueToken==="string"&&/^[a-f0-9]{48}$/.test(r.dialogueToken)){
  dialogueToken=r.dialogueToken;$("dialogue-status").textContent="Du kan ställa en följdfråga inom samma bild. Tidigare dialog är inte en godkänd källa.";
  $("question").value="";
 }else if(r.ok&&r.outcome==="answer")$("dialogue-status").textContent="Ingen sparad följdfrågekontext. Ange bild eller börja en ny dialog.";
 show(r);
});
$("fixture").onclick=task(async()=>{await clearDialogue();show(await api("/api/fixture",{}));});
if($("read"))$("read").onclick=task(async()=>{
 const f=$("file").files[0];if(!f||f.size>4*1024*1024){show("Välj en syntetisk PNG/JPEG under 4 MiB.");return}
 const bytes=new Uint8Array(await f.arrayBuffer());let binary="";
 for(let i=0;i<bytes.length;i+=32768)binary+=String.fromCharCode(...bytes.subarray(i,i+32768));
 const r=await api("/api/image/read",{...context(),imageBase64:btoa(binary)});$("file").value="";show(r);
 if(!r.ok)return;review=r;$("lines").replaceChildren();
 for(const l of r.lines){const label=document.createElement("label"),a=document.createElement("textarea");a.rows=2;a.maxLength=500;a.value=l.text;label.textContent=l.uncertain?"Osäker rad – kontrollera":"Kontrollera rad";label.append(a);$("lines").append(label)}
 $("confirmCheck").checked=false;$("review").hidden=false;
});
if($("confirm"))$("confirm").onclick=task(async()=>{
 if(!review||!$("confirmCheck").checked){show("Bekräfta först alla rader.");return}
 const correctedLines=[...$("lines").querySelectorAll("textarea")].map(a=>({text:a.value,uncertain:a.value.includes("[?]")}));
 const r=await api("/api/image/confirm",{reviewId:review.id,revision:review.version,correctedLines,confirmed:true});show(r);
 if(!r.ok)return;
 const answer=await api("/api/image/correct",{reviewId:review.id,revision:r.version});show(answer);clearReview();
});
if($("discard"))$("discard").onclick=task(async()=>{const r=await api("/api/image/discard",{});show(r);if(r.ok)clearReview()});
(async()=>{try{lessons=await api("/api/lessons");fill();await refresh()}catch{show("Lokal pilot ej tillgänglig.")}})();
