const el=id=>document.getElementById(id);
async function start(){
 try{const r=await fetch("/api/status");if(!r.ok)throw Error();const status=await r.json();el("status").textContent=status.mode==="mock"?"Simuleringsläge · inga betalda AI-anrop":"Privat live-lärarpilot · endast egna syntetiska frågor";el("token").hidden=el("token-label").hidden=!status.authenticationRequired;el("submit").disabled=false;}catch{el("status").textContent="Servern kunde inte nås.";}
}
el("form").addEventListener("submit",async e=>{
 e.preventDefault();el("submit").disabled=true;el("answer").textContent="Kontrollerar…";el("sources").replaceChildren();
 try{
  const headers={"Content-Type":"application/json"};if(el("token").value)headers.Authorization="Bearer "+el("token").value;
  const response=await fetch("/api/ask",{method:"POST",headers,body:JSON.stringify({course:el("course").value,question:el("question").value,synthetic:el("synthetic").checked})});
  const data=await response.json();el("answer").textContent=response.ok?data.text:data.error||"Tekniskt fel.";
  for(const s of data.sources||[]){const li=document.createElement("li");li.textContent=s.title;if(typeof s.source==="string"&&s.source.startsWith("https://jacobflinder.github.io/Lektioner/")){const a=document.createElement("a");a.href=s.source;a.textContent="Öppna lektionen";a.target="_blank";a.rel="noopener noreferrer";li.append(" – ",a);}el("sources").append(li);}
  for(const s of data.candidates||[]){const li=document.createElement("li");li.textContent="Sökkandidat (inte godkänd): "+s.title;el("sources").append(li);}
 }catch{el("answer").textContent="Tekniskt fel. Ingen automatisk omkörning.";}finally{el("submit").disabled=false;}
});start();
