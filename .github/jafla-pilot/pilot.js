const el=id=>document.getElementById(id);
async function start(){
 try{const r=await fetch("/api/status");if(!r.ok)throw Error();const status=await r.json();el("status").textContent=status.mode==="mock"?"Simuleringsläge · inga betalda AI-anrop":"Privat live-lärarpilot · endast egna syntetiska frågor";el("token").hidden=el("token-label").hidden=!status.authenticationRequired;el("submit").disabled=false;el("math-submit").disabled=!status.localMath;}catch{el("status").textContent="Servern kunde inte nås.";}
}
el("form").addEventListener("submit",async e=>{
 e.preventDefault();el("submit").disabled=true;el("answer").textContent="Kontrollerar…";el("sources").replaceChildren();
 try{
  const headers={"Content-Type":"application/json"};if(el("token").value)headers.Authorization="Bearer "+el("token").value;
  const response=await fetch("/api/ask",{method:"POST",headers,body:JSON.stringify({course:el("course").value,question:el("question").value,synthetic:el("synthetic").checked})});
  const data=await response.json();el("answer").textContent=response.ok?data.text:data.error||"Tekniskt fel.";
  if(response.ok&&Array.isArray(data.sections)&&data.sections.length){el("answer").replaceChildren();const notice=document.createElement("p");notice.textContent="Modellsvar · ännu inte lärargranskat";notice.className="answer-notice";el("answer").append(notice);for(const section of data.sections){const block=document.createElement("div");block.className="answer-block";if(section.kind==="math")renderMath(section,block);else block.textContent=section.text;el("answer").append(block);}}
  for(const s of data.sources||[]){const li=document.createElement("li");li.textContent=s.title;if(typeof s.source==="string"&&s.source.startsWith("https://jacobflinder.github.io/Lektioner/")){const a=document.createElement("a");a.href=s.source;a.textContent="Öppna lektionen";a.target="_blank";a.rel="noopener noreferrer";li.append(" – ",a);}el("sources").append(li);}
  for(const s of data.candidates||[]){const li=document.createElement("li");li.textContent="Sökkandidat (inte godkänd): "+s.title;el("sources").append(li);}
 }catch{el("answer").textContent="Tekniskt fel. Ingen automatisk omkörning.";}finally{el("submit").disabled=false;}
});


const operations=[
 ["primitive","Ma3c","Primitiv funktion",[["f","f(x)","x^2"],["F","F(x)","x^3/3+C"]]],
 ["integral","Ma3c","Bestämd integral",[["f","f(t)","6+2*t"],["a","Undre gräns","0"],["b","Övre gräns","3"]]],
 ["complex","Ma4","Komplext tal",[["a","Realdel","3"],["b","Imaginärdel","4"]]],
 ["ode","Ma5","Verifiera y′+ay=0",[["a","a","-2"],["y","y(x)","5*exp(2*x)"],["initial","y(0)","5"]]],
 ["force","Fy1","Motriktade krafter",[["push","Kraft åt höger (N)","10"],["friction","Kraft åt vänster (N)","4"],["mass","Massa (kg)","2"]]],
 ["circle","Fy2","Centripetalacceleration",[["v","Fart (m/s)","6"],["r","Radie (m)","3"]]],
 ["choose","Ma5","Kombinationer utan repetition",[["n","n","10"],["k","k","3"]]]
];
for(const [id,course,title] of operations){const o=document.createElement("option");o.value=id;o.textContent=course+" · "+title;el("operation").append(o);}
function fillMath(){
 const op=operations.find(o=>o[0]===el("operation").value);el("math-fields").replaceChildren();el("math-results").replaceChildren();el("math-status").textContent="Ingen kontroll utförd.";
 for(const [id,label,initial] of op[3]){const l=document.createElement("label");l.htmlFor="math-"+id;l.textContent=label;const i=document.createElement("input");i.id=l.htmlFor;i.value=initial;i.required=true;i.maxLength=120;i.autocomplete="off";i.spellcheck=false;el("math-fields").append(l,i);}
}
const mathTags=new Set(["math","mrow","mi","mn","mo","msup","msub","msubsup","mfrac","msqrt","mroot","mfenced","mtext","mover","munder","munderover","mtable","mtr","mtd"]);
const mathAttrs=new Set(["xmlns","display","stretchy","open","close","separators","mathvariant","accent","accentunder"]);
function renderMath(row,parent){
 const ns="http://www.w3.org/1998/Math/MathML";let doc;
 if(typeof row.mathml==="string"&&row.mathml.length<=16000&&!/<!|<\?/i.test(row.mathml))doc=new DOMParser().parseFromString('<math xmlns="'+ns+'" display="block">'+row.mathml+'</math>',"application/xml");
 if(!doc||doc.querySelector("parsererror")||Array.from(doc.querySelectorAll("*")).some(n=>n.namespaceURI!==ns||!mathTags.has(n.localName)||Array.from(n.attributes).some(a=>!mathAttrs.has(a.name)))){const fallback=document.createElement("p");fallback.textContent=String(row.text||"");parent.append(fallback);return;}
 parent.append(document.importNode(doc.documentElement,true));
}
el("operation").addEventListener("change",fillMath);fillMath();
el("math-form").addEventListener("submit",async e=>{
 e.preventDefault();el("math-submit").disabled=true;el("math-results").replaceChildren();el("math-status").textContent="SymPy kontrollerar…";
 try{
  const [kind,course,,fields]=operations.find(o=>o[0]===el("operation").value);
  const headers={"Content-Type":"application/json"};if(el("token").value)headers.Authorization="Bearer "+el("token").value;
  const r=await fetch("/api/check",{method:"POST",headers,body:JSON.stringify({kind,course,synthetic:el("math-synthetic").checked,values:Object.fromEntries(fields.map(([id])=>[id,el("math-"+id).value]))})});
  const data=await r.json();if(!r.ok){el("math-status").textContent=data.error||"Ingen kontroll utförd.";return;}
  el("math-status").textContent=data.notice+" "+data.verdict;
  for(const row of data.rows||[]){const block=document.createElement("div");block.className="math-row";const label=document.createElement("p");label.textContent=row.label;block.append(label);renderMath(row,block);el("math-results").append(block);}
 }catch{el("math-status").textContent="Kontrollen misslyckades. Inget resultat verifierat.";}finally{el("math-submit").disabled=false;}
});start();
