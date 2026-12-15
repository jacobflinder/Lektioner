"use strict";
const csrf=document.querySelector('meta[name="csrf"]').content,status=document.querySelector("#access-status"),code=document.querySelector("#new-code"),buttons=[...document.querySelectorAll("[data-action]")];
let busy=false;
async function call(action){
 const r=await fetch("/api/student-test/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Jafla-CSRF":csrf},body:JSON.stringify({action}),cache:"no-store"});
 return r.json();
}
async function run(action){
 if(busy)return;busy=true;buttons.forEach(b=>b.disabled=true);
 try{
  if(action!=="status")code.textContent="";
  const result=await call(action);
  if(!result.ok){status.textContent="Åtgärden avvisades. "+(result.reason==="no-active-code"?"Skapa en kod först.":"Kontrollera lokal åtkomst.");return;}
  if(action==="rotate")code.textContent=result.code;
  const s=action==="rotate"?await call("status"):result;
  if(!s.ok)throw Error("Status unavailable");
  status.textContent=(s.open?"Öppet":"Stängt")+" · Aktiva sessioner: "+s.activeSessions;
 }catch{code.textContent="";status.textContent="Lokal åtkomstkontroll misslyckades.";}
 finally{busy=false;buttons.forEach(b=>b.disabled=false);}
}
buttons.forEach(b=>b.onclick=()=>run(b.dataset.action));
document.querySelector("#hide-code").onclick=()=>{code.textContent=""};
window.addEventListener("pagehide",()=>{code.textContent=""});
run("status");
