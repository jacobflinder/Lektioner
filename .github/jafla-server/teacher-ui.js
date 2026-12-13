"use strict";
const $=id=>document.getElementById(id);
const csrf=document.querySelector('meta[name="csrf"]').content;
let lessons=[],review=null,busy=false;
async function api(path,body){
 const res=await fetch(path,body===undefined?{cache:"no-store"}:{method:"POST",headers:{"Content-Type":"application/json","X-Jafla-CSRF":csrf},body:JSON.stringify(body),cache:"no-store"});
 return res.json();
}
function show(v){$("result").textContent=JSON.stringify(v,null,2)}
async function refresh(){const s=await api("/api/status");$("status").textContent=JSON.stringify(s,null,2);$("imageArea").hidden=!s.imagesEnabled}
function fill(){
 $("lesson").replaceChildren(...lessons.filter(l=>l.course===$("course").value).map(l=>{const o=document.createElement("option");o.value=l.url;o.textContent=l.title;return o}));
}
function context(){const slide=$("slide").value.trim();return {course:$("course").value,lesson:$("lesson").value,question:$("question").value,...(slide?{slide}:{})}}
function clearReview(){review=null;$("review").hidden=true;$("lines").replaceChildren();$("confirmCheck").checked=false}
function task(fn){return async()=>{if(busy)return;busy=true;try{await fn();await refresh()}catch{$("result").textContent="Lokalt testanrop misslyckades. Kontrollera panelen; inget automatiskt nytt försök."}finally{busy=false}}}
$("course").onchange=fill;
$("ask").onclick=task(async()=>show(await api("/api/answer",context())));
$("fixture").onclick=task(async()=>show(await api("/api/fixture",{})));
$("read").onclick=task(async()=>{
 const f=$("file").files[0];if(!f||f.size>4*1024*1024){show("Välj en syntetisk PNG/JPEG under 4 MiB.");return}
 const bytes=new Uint8Array(await f.arrayBuffer());let binary="";
 for(let i=0;i<bytes.length;i+=32768)binary+=String.fromCharCode(...bytes.subarray(i,i+32768));
 const r=await api("/api/image/read",{...context(),imageBase64:btoa(binary)});$("file").value="";show(r);
 if(!r.ok)return;review=r;$("lines").replaceChildren();
 for(const l of r.lines){const label=document.createElement("label"),a=document.createElement("textarea");a.rows=2;a.maxLength=500;a.value=l.text;label.textContent=l.uncertain?"Osäker rad – kontrollera":"Kontrollera rad";label.append(a);$("lines").append(label)}
 $("confirmCheck").checked=false;$("review").hidden=false;
});
$("confirm").onclick=task(async()=>{
 if(!review||!$("confirmCheck").checked){show("Bekräfta först alla rader.");return}
 const correctedLines=[...$("lines").querySelectorAll("textarea")].map(a=>({text:a.value,uncertain:a.value.includes("[?]")}));
 const r=await api("/api/image/confirm",{reviewId:review.id,revision:review.version,correctedLines,confirmed:true});show(r);
 if(!r.ok)return;
 const answer=await api("/api/image/correct",{reviewId:review.id,revision:r.version});show(answer);clearReview();
});
$("discard").onclick=task(async()=>{const r=await api("/api/image/discard",{});show(r);if(r.ok)clearReview()});
(async()=>{try{lessons=await api("/api/lessons");fill();await refresh()}catch{show("Lokal pilot ej tillgänglig.")}})();
