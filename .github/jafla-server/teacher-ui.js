"use strict";
const $=id=>document.getElementById(id);
const csrf=document.querySelector('meta[name="csrf"]').content;
let lessons=[],review=null,busy=false;
const reasons={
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
function show(v){
 $("technical").textContent=typeof v==="string"?"":JSON.stringify(v,null,2);
 if(typeof v==="string"){$("result").textContent=v;return}
 if(!v.ok){$("result").textContent=reasons[v.reason]??("Testet blockerades: "+(v.reason??"okänd orsak"));return}
 if(Array.isArray(v.lines)){$("result").textContent="Bild avläst. Kontrollera alla rader innan rättning. "+(v.needsClarification?"Minst en rad är osäker.":"Även läsbara rader måste bekräftas.");return}
 if(v.outcome==="calculation-check"){
  const rows=v.mathCheck?.rows??[];
  $("result").textContent="Syntetisk oberoende beräkningskontroll\n\n"+rows.map(r=>r.label+" = "+r.text).join("\n")+"\n\n"+(v.mathCheck?.scope??"")+"\n\nInte en fullständig lösning eller lärarattest.";return
 }
 if(typeof v.answer==="string"){
  $("result").textContent=v.answer+"\n\n"+(v.citations?.length?"Källunderlag:\n"+v.citations.map(c=>c.title+" – "+c.url).join("\n")+"\n\n":"")+"Tekniskt testsvar – inte pedagogiskt godkänt.";return
 }
 $("result").textContent="Teststeget genomfört.";
}
async function refresh(){
 const s=await api("/api/status");
 $("status").textContent="Modell: "+s.model+" (konfigurerad)\nResonemang: "+s.reasoning+" · Kontext: "+s.context+" · Reserverat svar: "+s.maxTokens+"\nLärargodkända kurskort: "+s.approvedCards+"\nKö: "+s.queue.queued+" · Aktiva jobb: "+s.queue.active+" · Driftläge: "+(s.queue.blocked?"spärrat":s.queue.mode)+"\nSyntetiska testanrop: "+s.session.attempts+" / "+s.session.maxBatch+(s.telemetryFault?" · Statistikfel":"");
 if($("imageArea"))$("imageArea").hidden=!s.imagesEnabled;
}
function fill(){
 $("lesson").replaceChildren(...lessons.filter(l=>l.course===$("course").value).map(l=>{const o=document.createElement("option");o.value=l.url;o.textContent=l.title;return o}));
}
function context(){const slide=$("slide").value.trim();return {course:$("course").value,lesson:$("lesson").value,question:$("question").value,...(slide?{slide}:{})}}
function clearReview(){review=null;$("review").hidden=true;$("lines").replaceChildren();$("confirmCheck").checked=false}
function task(fn){return async()=>{
 if(busy)return;busy=true;
 const buttons=["ask","fixture","read","confirm","discard","refresh"];
 buttons.forEach(id=>{if($(id))$(id).disabled=true});
 $("result").textContent="Lokalt testanrop pågår…";$("technical").textContent="";
 try{await fn();await refresh()}catch{$("result").textContent="Lokalt testanrop misslyckades. Kontrollera panelen; inget automatiskt nytt försök."}finally{busy=false;buttons.forEach(id=>{if($(id))$(id).disabled=false})}
}}
$("course").onchange=fill;
$("refresh").onclick=async()=>{try{await refresh()}catch{show("Driftstatus inte tillgänglig.")}};
$("ask").onclick=task(async()=>show(await api("/api/answer",context())));
$("fixture").onclick=task(async()=>show(await api("/api/fixture",{})));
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
