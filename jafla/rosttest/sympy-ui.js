"use strict";
const cases=[{"id":"primitive","course":"Ma3c","title":"Kontrollera en primitiv funktion","question":"Är F(x) en primitiv funktion till f(x)?","fields":[["f","f(x)","x^2"],["F","F(x)","x^3/2+C"]],"hint":"Derivera F(x). Jämför med f(x).","expected":"3*x**2/2"},{"id":"integral","course":"Ma3c","title":"Bestämd integral","question":"Beräkna förändringen när N′(t) = 6 + 2t från 0 till 3 år.","fields":[["f","f(t)","6+2*t"],["a","Undre gräns","0"],["b","Övre gräns","3"]],"hint":"Bestäm F(t), använd [F(t)] från a till b och subtrahera.","expected":"27"},{"id":"complex","course":"Ma4","title":"Komplexa tal","question":"Bestäm konjugatet och absolutbeloppet.","fields":[["a","Realdel","3"],["b","Imaginärdel","4"]],"hint":"Byt tecken på imaginärdelen. Använd Pythagoras för absolutbeloppet.","expected":"5"},{"id":"ode","course":"Ma5","title":"Verifiera en differentialekvation","question":"Kontrollera y′ + ay = 0 och begynnelsevillkoret y(0)=5.","fields":[["a","a","-2"],["y","y(x)","5*exp(2*x)"],["initial","y(0)","5"]],"hint":"Derivera lösningsförslaget och sätt in det i vänsterledet. Kontrollera även begynnelsevillkoret.","expected":"0"},{"id":"force","course":"Fy1","title":"Newtons andra lag","question":"Två motriktade horisontella krafter verkar på en låda. Bestäm accelerationen.","fields":[["push","Kraft åt höger (N)","150"],["friction","Kraft åt vänster (N)","100"],["mass","Massa (kg)","50"]],"hint":"Bestäm resultanten först. Använd F_res = ma. Positiv riktning åt höger.","expected":"1"},{"id":"circle","course":"Fy2","title":"Centripetalacceleration","question":"Beräkna centripetalaccelerationens belopp vid likformig cirkelrörelse.","fields":[["v","Fart (m/s)","6"],["r","Radie (m)","3"]],"hint":"Använd a_c = v²/r. Accelerationen är riktad in mot centrum.","expected":"12"},{"id":"choose","course":"Ma5","title":"Kombinationer","question":"På hur många sätt kan k objekt väljas ur n olika objekt utan hänsyn till ordning?","fields":[["n","n","10"],["k","k","3"]],"hint":"Använd binomialkoefficienten. Kontrollera att 0 ≤ k ≤ n.","expected":"120"}];
const $=id=>document.getElementById(id);
let worker=null,request=null,seq=0,busy=false,loadTime=0,logs=[];
const status=(msg,err=false)=>{$("status").textContent=msg;$("status").classList.toggle("error",err)};
function log(obj){logs.push(obj);if(logs.length>30)logs.shift();$("log").textContent=JSON.stringify(logs,null,2)}
function setBusy(v){busy=v;for(const e of [$("case"),$("run"),$("suite"),...$("fields").querySelectorAll("input")])e.disabled=v;$("stop").disabled=!v;}
function terminate(reason){if(worker){worker.terminate();worker=null;}if(request){clearTimeout(request.timer);const rej=request.reject;request=null;rej(new Error(reason));}}
function arm(ms,reason){clearTimeout(request.timer);request.timer=setTimeout(()=>terminate(reason),ms);}
function run(job){return new Promise((resolve,reject)=>{
 if(request){reject(Error("En beräkning pågår."));return;}
 if(!worker){try{worker=new Worker("sympy-worker.js");}catch(e){reject(e);return;}
 worker.onmessage=({data})=>{
  if(!request)return;
  if(data.type==="phase"){status(data.message);return;}
  if(data.id!==request.id)return;
  if(data.type==="ready"){loadTime=data.loadMs;status("SymPy räknar …");arm(15000,"Beräkningen tog för lång tid och avbröts.");return;}
  if(data.type==="fatal"){terminate("Motorfel: "+data.error);return;}
  if(data.type==="result"){clearTimeout(request.timer);const done=request.resolve;request=null;done(data);}
 };
 worker.onerror=e=>terminate("Motorn kunde inte starta. Kontrollera nätverket och att webbläsaren stöder Web Workers.");
 }
 const id=++seq;request={id,resolve,reject,timer:null};arm(120000,"Laddningen tog för lång tid och avbröts.");worker.postMessage({id,job});
});}
function fill(){const c=cases.find(c=>c.id===$("case").value);$("question").textContent=c.question;$("hint").textContent=c.hint;$("fields").replaceChildren();for(const [id,label,value] of c.fields){const l=document.createElement("label");l.htmlFor="field-"+id;l.textContent=label;const i=document.createElement("input");i.id="field-"+id;i.value=value;i.maxLength=120;i.required=true;i.autocomplete="off";i.spellcheck=false;$("fields").append(l,i)}$("result").hidden=true;$("metrics").hidden=true;}
function job(c,defaults=false){return{kind:c.id,values:Object.fromEntries(c.fields.map(([id,label,value])=>[id,defaults?value:$("field-"+id).value]))}}
function format(ms){return Number.isFinite(ms)?(ms/1000).toLocaleString("sv-SE",{maximumFractionDigits:3})+" s":"–"}
function renderMath(row,el){
 const doc=new DOMParser().parseFromString('<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+row.mathml+'</math>',"application/xml");
 const tags=new Set(["math","mrow","mi","mn","mo","msup","msub","msubsup","mfrac","msqrt","mroot","mfenced","mtext","mover","munder","munderover","mtable","mtr","mtd"]);
 if(doc.querySelector("parsererror")||Array.from(doc.querySelectorAll("*")).some(n=>!tags.has(n.localName)||Array.from(n.attributes).some(a=>!/^(xmlns|display|stretchy|open|close|separators|mathvariant|accent|accentunder)$/.test(a.name)))){const code=document.createElement("code");code.textContent=row.text;el.append(code);return;}
 el.append(document.importNode(doc.documentElement,true));
}
function report(data){const r=data.response;$("metrics").hidden=false;$("load").textContent=format(data.loadMs);$("calc").textContent=format(data.calcMs);$("total").textContent=format(data.totalMs);$("mem").textContent=Number.isFinite(data.wasmMiB)?data.wasmMiB.toFixed(1)+" MiB":"Ej tillgängligt";$("result").hidden=!r.ok;$("rows").replaceChildren();if(!r.ok){status(r.error,true);return;}
 $("verdict").textContent=r.verdict;for(const row of r.rows){const el=document.createElement("div");el.className="result";const b=document.createElement("b");b.textContent=row.label;el.append(b);renderMath(row,el);$("rows").append(el)}status("Kontroll utförd med SymPy "+r.sympy+" · "+(data.cold?"första laddningen":"motorn återanvändes")+".");
}
function record(c,data){log({test:c.id,ok:data.response.ok,sympy:data.response.sympy||null,loadMs:Math.round(data.loadMs),calcMs:Math.round(data.calcMs),totalMs:Math.round(data.totalMs),wasmMiB:data.wasmMiB,cold:data.cold});}
for(const c of cases){const o=document.createElement("option");o.value=c.id;o.textContent=c.course+" · "+c.title;$("case").append(o)}
$("case").onchange=fill;fill();
$("form").onsubmit=async e=>{e.preventDefault();if(busy)return;setBusy(true);$("result").hidden=true;$("metrics").hidden=true;try{const c=cases.find(c=>c.id===$("case").value);const data=await run(job(c));record(c,data);report(data);}catch(e){status(e.message,true);log({error:e.message});}finally{setBusy(false)}};
$("stop").onclick=()=>terminate("Avbrutet.");
$("reset").onclick=()=>{terminate("Motorn startades om.");$("result").hidden=true;$("metrics").hidden=true;status("Motorn är avstängd. Nästa beräkning laddar om den.");};
$("suite").onclick=async()=>{if(busy)return;setBusy(true);$("suiteResults").replaceChildren();$("result").hidden=true;$("metrics").hidden=true;let passed=0;try{for(const c of cases){const data=await run(job(c,true));record(c,data);const ok=data.response.ok&&data.response.primary===c.expected;const p=document.createElement("p");p.className=ok?"pass":"error";p.textContent=(ok?"✓ ":"✗ ")+c.course+" · "+c.title+" — "+(data.response.primary??data.response.error)+" · "+format(data.calcMs);$("suiteResults").append(p);if(ok)passed++;}status(passed+" av "+cases.length+" standardtester godkända.");}catch(e){status(e.message,true);}finally{setBusy(false)}};
$("copy").onclick=async()=>{const text=JSON.stringify({userAgent:navigator.userAgent,measurements:logs},null,2);try{await navigator.clipboard.writeText(text);$("copy").textContent="Testlogg kopierad";}catch(e){$("log").textContent=text;$("copy").textContent="Kopiera texten manuellt";}};
