"use strict";
const $=id=>document.getElementById(id);
const csrf=document.querySelector('meta[name="csrf"]').content;
let lessons=[],review=null,busy=false,dialogueToken=null;
let selectedStep=null,selectedResource=null,chatGeneration=0;
const tutorView=document.body.classList.contains("tutor-v2"),sessionView=document.body.classList.contains("session-test");
const privatePhotoView=!!$("photo-kind");
let sessionReady=false,sessionContinuation=false;
// Presentation state from the real server queue, never model-generated.
let avatarAvailability="offline",avatarPose=0,avatarWorking=false;
function syncAvatar(){
 if(!tutorView)return;
 const state=avatarAvailability!=="ready"?avatarAvailability:avatarWorking?"working":"ready";
 document.body.dataset.avatarState=state;
 const labels={ready:"Redo",working:"Arbetar med din fråga",paused:"Pausad av läraren",blocked:"Tillfälligt spärrad",offline:"Ingen anslutning"};
 const label=$("avatar-status");if(label.textContent!==labels[state])label.textContent=labels[state];
 const pose=state==="ready"?avatarPose:state==="working"?1:0;
 for(const img of document.querySelectorAll("[data-avatar-pose]"))img.hidden=Number(img.dataset.avatarPose)!==pose;
 for(const badge of document.querySelectorAll(".avatar-pause"))badge.hidden=state!=="paused";
 for(const id of ["ask","fixture","read","confirm","figure-ask"]){const el=$(id);if(!el)continue;el.disabled=busy||avatarAvailability!=="ready"||sessionView&&(!sessionReady||!$("course").value)||id==="ask"&&(sessionView||privatePhotoView)&&!!review||id==="read"&&privatePhotoView&&!!review||id==="figure-ask"&&!figureToken;}
}
function acceptAvailability(s){avatarAvailability=["ready","paused","blocked"].includes(s?.availability)?s.availability:"offline";syncAvatar();}
function permitModel(){if(!tutorView||avatarAvailability==="ready")return true;$("result").textContent=avatarAvailability==="paused"?"Jafla är pausad av läraren. Du kan läsa tidigare lösningar och skriva din fråga under tiden.":"Jafla är tillfälligt otillgänglig. Ingen ny fråga skickades.";return false;}
const sessionApi=(action,body={})=>api("/api/student-test/"+action,body);
function sessionVisibility(active,message=""){
 sessionReady=active;sessionContinuation=false;
 $("session-entry").hidden=active;$("session-work").hidden=!active;$("session-logout").hidden=!active;$("new-dialogue").hidden=!active;
 $("session-message").textContent=message;
 if(!active){avatarAvailability="offline";$("session-code").value="";$("question").value="";$("course").value="";fill();clearLocalDialogue();clearReview();}syncAvatar();
}
function clearLocalDialogue(){
 dialogueToken=null;sessionContinuation=false;selectedStep=null;selectedResource=null;chatGeneration++;avatarPose=0;
 $("chat-history").replaceChildren();$("chat-tools").replaceChildren();
 if(tutorView){$("welcome").hidden=false;$("result").textContent="";if($("technical"))$("technical").textContent="";}syncAvatar();
}
const continuationAvailable=()=>sessionView?sessionContinuation:!!dialogueToken;
const reasons={
 "access-denied":"Testsessionen saknas, är stängd eller har återkallats.",
 "figure-result-mismatch":"Den oberoende kontrollen av figurens resultat stämde inte. Svaret visas inte.",
 "figure-result-unavailable":"Den oberoende kontrollen av figurens resultat kunde inte utföras. Svaret visas inte.",
 "session-busy":"En fråga eller bildgranskning pågår redan i denna session.",
 "image-review-active":"Slutför eller kassera den pågående bildgranskningen först.",
 "image-batch-limit":"Den lokala bildtestgränsen har nåtts.",
 "no-active-image-review":"Bildgranskningens tidsgräns har nåtts.",
 "image-rejected":"Bilden kunde inte avkodas säkert.",
 "image-provider-failed":"Den lokala bildavläsningen avbröts. Bilden kunde inte läsas.",
 "invalid-transcription":"Jafla fick ingen läsbar avläsning. Prova att fotografera uppgiften närmare.",
 "image-resource-unverified":"Bildavläsningen överskred modellens tillgängliga utrymme.",
 "dialogue-context-unavailable":"Den tidigare dialogen har avslutats eller gäller en annan bild. Börja en ny dialog; ingen fråga skickades till modellen.",
 "no-approved-sources":"Det finns ännu inga lärargodkända källkort i denna revision. Ingen ämnesfråga skickades till modellen.",
 "no-approved-matching-source":"Inget godkänt kort för denna fråga i vald kurs eller lektion. Jafla avstår.",
 "missing-comparison-source":"Jag hittar inte tillräckligt underlag för båda kurserna i den här jämförelsen. Ange gärna vilket moment du vill jämföra.",
 "invalid-visible-resource":"Det tidigare steget eller figurläget är inte längre tillgängligt.",
 "invalid-visible-resource-answer":"Förklaringen höll sig inte till det valda steget. Den visades inte.",
 "no-approved-slide-context":"Inget godkänt kort vid den angivna lektionsbilden.",
 "local-context-insufficient":"Frågan, metodunderlaget och det reserverade svaret ryms inte i kontexten. Ingen generering genomfördes.",
 "invalid-tool-request":"Jafla begärde ett verktyg som inte stöds. Inget svar visas.",
 "tool-followup-budget":"Den reserverade beräkningskapaciteten räckte inte till nästa steg.",
 "tool-followup-context-insufficient":"Beräkningsresultatet och metodunderlaget ryms inte i den återstående kontexten. Inget slutsvar genererades.",
 "tool-computation-unavailable":"Beräkningen kunde inte utföras säkert med tillgängliga verktyg.",
 "tool-figure-unavailable":"Figurens data kunde inte beräknas säkert.",
 "figure-unavailable":"Jafla kunde inte bygga figuren för den här frågan. Prova att ange vilket samband figuren ska visa.",
 "invalid-provider-output":"Jafla fick ett ofullständigt svar. Du kan ställa frågan igen.",
 "tool-figure-data-changed":"Figurens data ändrades efter kontrollen. Svaret visas inte.",
 "math-check-contract-invalid":"Modellen följde inte det avgränsade beräkningsformatet. Ingen oberoende kontroll kunde genomföras.",
 "grade-like-feedback":"Jafla höll tillbaka ett betygsliknande svar. Be i stället om konkret hjälp med ett steg i lösningen.",
 "math-check-mismatch":"Den oberoende kontrollen stämmer inte. Modellsvar har hållits tillbaka.",
 "structured-equation-mismatch":"Minst en föreslagen likhet är inte korrekt. Lösningen visas inte.",
 "structured-equation-unavailable":"En föreslagen likhet kunde inte kontrolleras säkert. Lösningen visas inte.",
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
 figureStates=null;figureStep=0;figureToken=null;if(!$("figure-pilot"))return;$("figure-question-area").hidden=true;$("figure-question").value="";$("figure-answer").textContent="";$("figure-pilot").hidden=true;$("fixture-figure").replaceChildren();$("fixture-math").replaceChildren();$("figure-next").disabled=true;
}
function importTrustedMarkup(markup,namespace,tag){
 // Only fixed renderer output from the authenticated synthetic fixture; never model text.
 const doc=new DOMParser().parseFromString(markup,"application/xml"),root=doc.documentElement;
 if(root.localName!==tag||root.namespaceURI!==namespace||doc.querySelector("parsererror"))throw Error("Invalid renderer output");
 return document.importNode(root,true);
}
// Render a bounded subset of model math as DOM nodes. Unrecognized
// notation stays visible as text. Display never confers a calculation check.
function renderTutorFormula(expression){
 if(expression.length>768)return null;
 const superscript="⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻",subscript="₀₁₂₃₄₅₆₇₈₉₊₋";
 const scriptValue=(text,alphabet)=>Array.from(text,c=>"0123456789+−"[alphabet.indexOf(c)]).join("");
 const source=expression
  .replace(/\\(?:dfrac|tfrac)\b/g,"\\frac")
  .replace(/\\(?:displaystyle|textstyle|limits)\b/g,"")
  .replace(/\\(?:quad|qquad|thinspace)\b|\\:/g,"\\;")
  .replace(/\\(?:operatorname|mathit|mathbf)\{/g,"\\mathrm{")
  .replace(/\\%/g,"%").replace(/\{,\}/g,",")
  .replace(/\^\{?\\circ\}?/g,"°")
  .replace(/\\(?:left|right)(?=[()[\]|])/g,"")
  .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g,text=>"^{"+scriptValue(text,superscript)+"}")
  .replace(/[₀₁₂₃₄₅₆₇₈₉₊₋]+/g,text=>"_{"+scriptValue(text,subscript)+"}");
 const tokens=source.match(/\\text\{[\p{L}\d +−°.,/·-]{1,48}\}|\\[A-Za-z]+|\\[,;! ]|\d+(?:[.,]\d+)?|\s+|./gsu)??[];
 const parts=tokens.filter(token=>!/^\s+$/.test(token)&&token!=="\\!");
 const signs={leq:"≤",geq:"≥",ne:"≠",equiv:"≡",propto:"∝",rightarrow:"→",Rightarrow:"⇒",Leftrightarrow:"⇔",mp:"∓",partial:"∂",angle:"∠",perp:"⊥",parallel:"∥",in:"∈",ldots:"…",cdots:"⋯",cdot:"·",times:"×",div:"÷",pm:"±",approx:"≈",le:"≤",ge:"≥",neq:"≠",prime:"′",int:"∫",sum:"∑",prod:"∏",to:"→"};
 const letters={gamma:"γ",delta:"δ",epsilon:"ε",varepsilon:"ϵ",eta:"η",kappa:"κ",mu:"μ",nu:"ν",xi:"ξ",rho:"ρ",sigma:"σ",tau:"τ",phi:"ϕ",varphi:"φ",chi:"χ",psi:"ψ",omega:"ω",Gamma:"Γ",Phi:"Φ",Sigma:"Σ",Theta:"Θ",Psi:"Ψ",pi:"π",theta:"θ",alpha:"α",beta:"β",Delta:"Δ",lambda:"λ",Omega:"Ω",infty:"∞"};
 const uprightNames=new Set(["sin","cos","tan","ln","log","exp","lim","arcsin","arccos","arctan","max","min","cot"]);
 const node=(name,...children)=>{
  const element=document.createElementNS("http://www.w3.org/1998/Math/MathML",name);
  element.append(...children);
  return element;
 };
 let position=0;
 function sequence(end,depth){
  if(depth>12)throw new SyntaxError();
  const output=[];
  while(position<parts.length&&parts[position]!==end){
   const base=atom(depth+1);
   let lower=null,upper=null;
   while(parts[position]==="_"||parts[position]==="^"){
    const marker=parts[position++];
    if(marker==="_"){
     if(lower)throw new SyntaxError();
     lower=atom(depth+1);
    }else{
     if(upper)throw new SyntaxError();
     upper=atom(depth+1);
    }
   }
   output.push(lower&&upper?node("msubsup",base,lower,upper):lower?node("msub",base,lower):upper?node("msup",base,upper):base);
  }
  if(end&&parts[position++]!==end)throw new SyntaxError();
  if(!output.length)throw new SyntaxError();
  return node("mrow",...output);
 }
 function atom(depth){
  if(depth>12||position===parts.length)throw new SyntaxError();
  const token=parts[position++];
  if(token==="{")return sequence("}",depth);
  if(token==="("||token==="["){
   const end=token==="("?")":"]";
   return node("mrow",node("mo",token),sequence(end,depth),node("mo",end));
  }
  if(["\\vec","\\bar","\\overline","\\hat","\\dot","\\ddot"].includes(token)){
   const mark={"\\vec":"→","\\hat":"^","\\dot":"˙","\\ddot":"¨"}[token]??"¯";
   return node("mover",atom(depth+1),node("mo",mark));
  }
  if(token==="\\sqrt"&&parts[position]==="["){
   position++;const index=sequence("]",depth+1);
   return node("mroot",atom(depth+1),index);
  }
  if(token==="\\sqrt"||token==="\\frac"){
   if(parts[position++]!=="{")throw new SyntaxError();
   const first=sequence("}",depth);
   if(token==="\\sqrt")return node("msqrt",first);
   if(parts[position++]!=="{")throw new SyntaxError();
   return node("mfrac",first,sequence("}",depth));
  }
  if(token==="\\mathrm"){
   if(parts[position++]!=="{")throw new SyntaxError();
   const start=position;let name="";
   while(/^\p{L}$/u.test(parts[position]??""))name+=parts[position++];
   if(name&&parts[position]==="}"){
    position++;const identifier=node("mi",name);identifier.setAttribute("mathvariant","normal");return identifier;
   }
   position=start;
   const group=sequence("}",depth);
   for(const identifier of group.querySelectorAll("mi"))identifier.setAttribute("mathvariant","normal");
   return group;
  }
  if(token.startsWith("\\text{"))return node("mtext",token.slice(6,-1));
  if(/^\\[,; ]$/.test(token)){
   const space=node("mspace");space.setAttribute("width",token==="\\,"?"thinmathspace":"mediummathspace");return space;
  }
  if(token.startsWith("\\")&&uprightNames.has(token.slice(1)))return node("mi",token.slice(1));
  if(Object.hasOwn(signs,token.slice(1))&&token.startsWith("\\"))return node("mo",signs[token.slice(1)]);
  if(Object.hasOwn(letters,token.slice(1))&&token.startsWith("\\"))return node("mi",letters[token.slice(1)]);
  if(/^\d/.test(token))return node("mn",token);
  if(/^[\p{L}∞]$/u.test(token))return node("mi",token);
  if(token==="'")return node("mo","′");
  if(/^[+\-−·×÷*/=≈<>≤≥±|,!′″:°%∞∝⇒⇔∈∠∂≠∓…∫∑∏→]$/.test(token))return node("mo",token==="-"?"−":token==="*"?"·":token);
  throw new SyntaxError();
 }
 try{
  // Preserve the model's grouping. Promote only simple, unambiguous quotients.
  const row=sequence(null,0);
  const items=Array.from(row.children);
  const slash=items.findIndex(el=>el.localName==="mo"&&el.textContent==="/");
  const simple=el=>el&&["mi","mn","msub","msup","mrow"].includes(el.localName)&&!el.querySelector('[mathvariant="normal"]')&&!el.hasAttribute("mathvariant");
  if(expression!=="m/s"&&expression!=="m/s^2"&&simple(items[slash-1])&&simple(items[slash+1])&&
     (slash===1||items[slash-2]?.textContent==="=")&&slash===items.length-2){
   items[slash].replaceWith(node("mfrac",items[slash-1],items[slash+1]));
  }
  return node("math",row);
 }catch(e){if(e instanceof SyntaxError)return null;throw e;}
}
const delimitedTutorFormula=/\$\$([^$]+)\$\$|\$([^$\n]+)\$|\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/;
// Older model replies omit math delimiters. Require both integral bounds and
// a differential before treating ordinary text as a formula.
const legacyTutorIntegral=/∫(?:[_^](?:\{[^{}\n]{1,24}\}|[\p{L}\d∞])){2}[ \t]*[A-Za-z0-9π()+*\/.^_{} \t−·×²³-]{1,80}?\bd[a-z](?!\p{L})(?:[ \t]*=[ \t]*[A-Za-z]\([\da-z]+\)[ \t]*[−-][ \t]*[A-Za-z]\([\da-z]+\))?/u;
// Bare school notation from older replies and user questions. Keep prose outside.
const bareTutorAtom=/(?:\d+(?:[.,]\d+)?[a-zA-Zα-ωΑ-Ω]?|[a-zA-Zα-ωΑ-Ω](?:_[a-zA-Zåäö0-9]{1,6})?)/u;
const bareTutorMath=new RegExp(
 "(?<![\\p{L}\\d_])"+String.raw`(?:[a-zA-Zα-ωΑ-Ω](?:_[a-zA-Zåäö0-9]{1,6})?(?:['′]?\([a-zA-Z]\))?[ \t]*=[ \t]*)?`+
 bareTutorAtom.source+String.raw`(?:\^(?:\{[-+\d\p{L}]+\}|-?\d+)|[ \t]*(?:[·*/+−-]|\\cdot\b)[ \t]*`+
 bareTutorAtom.source+"){1,12}(?![\\p{L}\\d_^²³])","u");
const standaloneTutorMath=/(?<![\p{L}\d_])(?:m\/s(?:²|\^2)|[\p{L}][⁰¹²³⁴⁵⁶⁷⁸⁹]+|\p{L}_[\p{L}\d]{1,8})(?![\p{L}\d_])/u;
function showTutorText(element,text){
 const formulas=new RegExp(delimitedTutorFormula.source+"|("+legacyTutorIntegral.source+")|("+bareTutorMath.source+"|"+standaloneTutorMath.source+")|\\*\\*([^*\\n]{1,240})\\*\\*","gu");
 let offset=0;
 for(const match of text.matchAll(formulas)){
  if(match[7]!==undefined){
   element.append(text.slice(offset,match.index));
   const emphasis=document.createElement("strong");showTutorText(emphasis,match[7]);element.append(emphasis);
   offset=match.index+match[0].length;continue;
  }
  const expression=match[1]??match[2]??match[3]??match[4]??match[5]??match[6];
  if(match[6]&&/^[0-9., /-]+$/.test(expression))continue;
  if(match[6]&&expression==="m/s"){element.append(text.slice(offset,match.index),renderTutorFormula("\\mathrm{m}/\\mathrm{s}"));offset=match.index+match[0].length;continue;}
  const math=renderTutorFormula(/^m\/s(?:²|\^2)$/.test(match[6])?"\\mathrm{m}/\\mathrm{s}^2":
   match[6]?.includes("_")?expression.replace(/_([\p{L}\d]+)/gu,"_{$1}"):expression);
  if(!math)continue;
  element.append(text.slice(offset,match.index));
  if(match[1]!==undefined||match[4]!==undefined){
   const wrapper=document.createElement("span");wrapper.className="math-scroll tutor-display-math";
   math.setAttribute("display","block");wrapper.append(math);element.append(wrapper);
  }else element.append(math);
  offset=match.index+match[0].length;
 }
 if(offset<text.length)element.append(text.slice(offset));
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
if($("figure-next"))$("figure-next").onclick=()=>{if(!figureStates||figureStep>=2)return;try{figureStep++;showFigureStep()}catch{clearFigure();$("result").textContent="Figurkontrollen kunde inte visas. Inget nytt försök gjordes."}};
function show(v){
 clearFigure();
 if($("technical")&&typeof v==="string")$("technical").textContent="";
 else if($("technical")) {const {figureStates:_figureStates,dialogueToken:_dialogueToken,figureToken:_figureToken,stepRefs:_stepRefs,figureRef:_figureRef,...diagnostics}=v;$("technical").textContent=JSON.stringify(diagnostics,null,2);}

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
if($("figure-ask"))$("figure-ask").onclick=async()=>{
 if(busy||!figureToken||!figureStates||!permitModel())return;
 const question=$("figure-question").value.trim();
 if(!question){$("figure-answer").textContent="Skriv en fråga.";return;}
 busy=true;avatarWorking=true;syncAvatar();const buttons=["ask","fixture","read","confirm","discard","refresh","new-dialogue","course","lesson","slide","question","figure-ask","figure-next","figure-question"];
 const disabled=buttons.map(id=>[id,$(id)?.disabled]);for(const [id] of disabled)if($(id))$(id).disabled=true;
 $("figure-answer").textContent="Lokalt syntetiskt test pågår…";
 try{
  const r=await api("/api/fixture/question",{figureToken,step:figureStep,question});
  $("figure-answer").textContent=r.ok&&typeof r.answer==="string"?r.answer+"\n\nModellförklaring – inte en oberoende verifierad beräkning.":r.reason==="figure-context-unavailable"?"Figurkontexten är avslutad. Kör ett nytt syntetiskt kontrollproblem.":reasons[r.reason]??"Figurfrågan blockerades.";
  if(r.reason==="figure-context-unavailable"||r.figureContinuation===false)figureToken=null;
  if(r.ok&&r.outcome==="answer")$("figure-question").value="";
  await refresh();
 }catch{$("figure-answer").textContent="Testet misslyckades. Inget automatiskt nytt försök."}
 finally{busy=false;avatarWorking=false;for(const [id,value] of disabled)if($(id))$(id).disabled=value;$("figure-ask").disabled=!figureToken;syncAvatar();}
};
async function refresh(){
 if(sessionView)return;
 const s=await api("/api/status");acceptAvailability(s);
 $("status").textContent="Modell: "+s.model+" (konfigurerad)\nResonemang: "+s.reasoning+" · Kontext: "+s.context+" · Reserverat svar: "+s.maxTokens+"\nLärargodkända kurskort: "+s.approvedCards+"\nKö: "+s.queue.queued+" · Aktiva jobb: "+s.queue.active+" · Driftläge: "+(s.queue.blocked?"spärrat":s.queue.mode)+"\nSyntetiska testanrop: "+s.session.attempts+" / "+s.session.maxBatch+(s.telemetryFault?" · Statistikfel":"");
 if($("imageArea"))$("imageArea").hidden=!s.imagesEnabled;
 if(privatePhotoView)$("discard").hidden=s.imageState?.stage==="none"&&!review;
}
function fill(){
 const options=lessons.filter(l=>l.course===$("course").value).map(l=>{const o=document.createElement("option");o.value=l.url;o.textContent=l.title;return o});
 if(tutorView){const o=document.createElement("option");o.value="";o.textContent="Hela kursen – fri fråga";options.unshift(o);}
 $("lesson").replaceChildren(...options);
 if(tutorView){$("slide").value="";document.querySelector(".position").hidden=!$("lesson").value;}
}
function context(){const lesson=$("lesson").value,slide=$("slide").value.trim();return {course:$("course").value,...(lesson||!tutorView?{lesson}:{}),question:$("question").value,...(slide&&lesson?{slide}:{})}}
async function clearDialogue(){
 const old=dialogueToken,hasPhoto=privatePhotoView&&review;clearLocalDialogue();
 if(sessionView||hasPhoto)clearReview();
 $("dialogue-status").textContent=tutorView?"Ny dialog. Välj kurs och ställ en fråga.":"Ny dialog. Ange exakt lektionsbild för följdfrågor. Endast syntetiska testdata.";
 if(sessionView)return sessionReady?sessionApi("reset").then(r=>{if(!r.ok)sessionVisibility(false,reasons[r.reason]??"Sessionen upphörde.");return r}):Promise.resolve({ok:true});
 if(hasPhoto&&!(await imageApi("discard",{})).ok)throw Error("photo-discard-failed");
 return old?api("/api/dialogue/reset",{dialogueToken:old}).then(r=>{if(!r.ok)throw Error("dialogue-reset-failed");return r}):Promise.resolve({ok:true});
}
function clearReview(){review=null;if($("review")){$("review").hidden=true;$("lines").replaceChildren();$("confirmCheck").checked=false;$("file").value="";}
 if(privatePhotoView){$("photo-preview").hidden=true;$("photo-preview").removeAttribute("src");$("photo-status").textContent="";$("discard").hidden=true;}}
const imageApi=(action,body)=>sessionView?sessionApi("image/"+action,body):api("/api/image/"+action,body);
function task(fn,modelRequest=false){return async()=>{
 if(busy||modelRequest&&!permitModel())return;busy=true;avatarWorking=modelRequest;syncAvatar();
 const buttons=["ask","fixture","read","confirm","discard","refresh","new-dialogue","course","lesson","slide","question","session-enter","session-code","session-logout","file","photo-kind","add-photo-line"];
 buttons.forEach(id=>{if($(id))$(id).disabled=true});
 clearFigure();$("result").textContent="Lokalt testanrop pågår…";if($("technical"))$("technical").textContent="";
 try{await fn();await refresh()}catch{$("result").textContent="Lokalt testanrop misslyckades. Kontrollera panelen; inget automatiskt nytt försök."}finally{busy=false;avatarWorking=false;buttons.forEach(id=>{if($(id))$(id).disabled=false});if($("figure-ask"))$("figure-ask").disabled=!figureToken;if(sessionView)$("ask").disabled=!sessionReady||!$("course").value||!!review;syncAvatar();}
}}
function changedContext(){
 if(tutorView)$("question").value="";
 if(sessionView){if(busy)return;busy=true;const controls=["course","lesson","slide","ask","read","confirm","discard","new-dialogue","session-logout"];controls.forEach(id=>{if($(id))$(id).disabled=true});
  clearDialogue().catch(()=>sessionVisibility(false,"Det gick inte att återställa dialogen. Öppna en ny session.")).finally(()=>{busy=false;controls.forEach(id=>{if($(id))$(id).disabled=false});$("ask").disabled=!sessionReady||!$("course").value;syncAvatar();});
 }else clearDialogue().catch(()=>{$("dialogue-status").textContent="Tidigare dialog upphör lokalt; serverns korta tidsgräns gäller.";});
}
$("course").onchange=()=>{fill();if(sessionView){clearLocalDialogue();clearReview();$("question").value="";$("ask").disabled=true;const c=$("course").value;if(!c)return;busy=true;$("course").disabled=true;sessionApi("course",{course:c}).then(r=>{if(!r.ok)sessionVisibility(false,reasons[r.reason]??"Kursvalet avvisades.");}).catch(()=>sessionVisibility(false,"Kursvalet misslyckades.")).finally(()=>{busy=false;$("course").disabled=false;$("ask").disabled=!sessionReady||!$("course").value;syncAvatar();});}else changedContext()};
$("lesson").onchange=()=>{if(tutorView){$("slide").value="";document.querySelector(".position").hidden=!$("lesson").value;}changedContext()};
if(sessionView)$("slide").onchange=changedContext;else $("slide").oninput=changedContext;
$("new-dialogue").onclick=task(async()=>{await clearDialogue();$("question").value="";show("Ny dialog. Skriv en ny syntetisk fråga.");});
if($("refresh"))$("refresh").onclick=async()=>{try{await refresh()}catch{show("Driftstatus inte tillgänglig.")}};
$("ask").onclick=task(async()=>{
 const body=context(),old=dialogueToken,stepIndex=selectedStep,resource=selectedResource;dialogueToken=null;selectedStep=null;selectedResource=null;
 if(!body.question.trim()){$("result").textContent="Skriv en fråga först.";dialogueToken=old;selectedStep=stepIndex;selectedResource=resource;return;}
 $("dialogue-status").textContent="Ingen aktiv följdfrågekontext.";
 if(sessionView&&(!sessionReady||!body.course)){$("result").textContent="Välj kurs först.";return;}
 const {course,...questionBody}=body;
 const r=sessionView?await sessionApi("ask",{...questionBody,...(resource?{resource}:{})}):await api("/api/answer",{...body,...(old?{dialogueToken:old,...(resource?{resource}:stepIndex===null?{}:{stepIndex})}:{})});
 if(r.outcome==="course-switch")dialogueToken=old;
 if(sessionView){sessionContinuation=r.continuation===true;if(!r.ok&&r.reason==="access-denied"){const status=await sessionApi("status");if(!status.ok){sessionVisibility(false,reasons[r.reason]);return;}}if(sessionContinuation)$("dialogue-status").textContent="Ställ en följdfråga eller klicka på ett lösningssteg.";}
 if(typeof r.dialogueToken==="string"&&/^[a-f0-9]{48}$/.test(r.dialogueToken)){
  dialogueToken=r.dialogueToken;$("dialogue-status").textContent=tutorView?"Ställ en följdfråga eller klicka på ett lösningssteg. Tidigare dialog är inte en godkänd källa.":"Du kan ställa en följdfråga inom samma bild. Tidigare dialog är inte en godkänd källa.";
  $("question").value="";
 }else if(!sessionContinuation&&r.ok&&r.outcome==="answer")$("dialogue-status").textContent=tutorView?"Dialogens minnesgräns har nåtts. Börja en ny dialog vid behov.":"Ingen sparad följdfrågekontext. Ange bild eller börja en ny dialog.";
 show(r);appendChat(body.question,r,stepIndex,resource);
 if(tutorView){$("result").textContent="";$("question").value="";}
},true);
function appendLegacyChat(question,r,stepIndex=null){
 const history=$("chat-history"),tools=$("chat-tools");
 const target=stepIndex===null?null:tools.querySelector('[data-solution-step="'+stepIndex+'"]');
 if(!target){tools.replaceChildren();chatGeneration++;}const generation=chatGeneration;
 const turn=document.createElement("article"),q=document.createElement("h3"),a=document.createElement("p");q.textContent="Du: "+question;a.textContent=r.ok&&typeof r.answer==="string"?"Jafla: "+r.answer:reasons[r.reason]??"Jafla avstod från att svara.";turn.append(q,a);history.append(turn);while(history.children.length>3)history.firstElementChild.remove();
 if(target){const p=document.createElement("p");p.className="step-explanation";p.textContent=r.ok&&r.outcome==="answer"?r.answer:reasons[r.reason]??"Förklaringen kunde inte hämtas.";target.append(p);return;}
 if(!r.ok||r.outcome!=="answer")return;
 const steps=Array.isArray(r.steps)?r.steps:[],suggestions=Array.isArray(r.suggestions)?r.suggestions:[];
 function button(label,fn){const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=()=>{if(!busy&&generation===chatGeneration)fn()};return b}
 function propose(text,index=null){selectedStep=index;$("question").value=text;$("question").focus();$("dialogue-status").textContent=index===null?"Redigera frågan eller skicka den.":"Frågan gäller steg "+(index+1)+". Redigera eller skicka."}
 if(steps.length){let i=0;const section=document.createElement("section"),h=document.createElement("h3");h.textContent="Lösningssteg";section.append(h);const next=button("Visa nästa steg",()=>reveal());function reveal(){if(i>=steps.length)return;const index=i++,s=steps[index],block=document.createElement("article"),title=document.createElement("h4"),p=document.createElement("p");title.textContent="Steg "+(index+1)+": "+s.title;p.textContent=s.text;block.dataset.solutionStep=String(index);const explain=button("Förklara detta steg bättre",()=>{if(dialogueToken){propose("Kan du förklara detta steg bättre?",index);$("ask").click();}else $("dialogue-status").textContent="Dialogens tids-/steggräns har nåtts. Börja en ny dialog."});block.append(title,p);for(const m of r.equationChecks?.steps?.[index]??[]){const math=document.createElement("div");math.className="math-scroll";math.append(importTrustedMarkup(m,"http://www.w3.org/1998/Math/MathML","math"));block.append(math)}block.append(explain);section.insertBefore(block,next);next.disabled=i>=steps.length;next.textContent=next.disabled?"Alla steg visas":"Visa nästa steg";}if(r.equationChecks?.status==="match"){const note=document.createElement("p");note.textContent=r.equationChecks.scope;section.append(note)}section.append(next);tools.append(section);reveal();}
 if(r.visualization&&Array.isArray(r.visualization.states)&&r.visualization.states.length){try{const v=r.visualization,section=document.createElement("section"),note=document.createElement("p"),fig=document.createElement("figure"),math=document.createElement("div");math.className="math-scroll";note.textContent=v.scope;section.append(note,fig,math);let index=0,prior=0;const next=button("Visa nästa figursteg",()=>{index++;render()});function render(){const s=v.states[index];fig.replaceChildren(importTrustedMarkup(s.svg,"http://www.w3.org/2000/svg","svg"));const cap=document.createElement("figcaption");showTutorText(cap,s.summary);fig.append(cap);for(const m of s.math.slice(prior))math.append(importTrustedMarkup(m,"http://www.w3.org/1998/Math/MathML","math"));prior=s.math.length;next.hidden=index>=v.states.length-1;}section.append(next);render();tools.append(section)}catch{const p=document.createElement("p");p.textContent="Figuren kunde inte visas.";tools.append(p)}}
 if(suggestions.length){const section=document.createElement("section"),h=document.createElement("h3");h.textContent="Förslag på följdfrågor";section.append(h);for(const s of suggestions)section.append(button(s,()=>propose(s)));tools.append(section)}
}
function appendChat(question,r,stepIndex=null,resource=null){
 if(!tutorView)return appendLegacyChat(question,r,stepIndex);
 const hasSolution=Boolean(r.steps?.length||r.visualization||r.visualizations?.length);
 avatarPose=r.ok&&r.outcome==="answer"?(hasSolution?2:3):0;
 syncAvatar();
 const history=$("chat-history"),tools=$("chat-tools");
 $("welcome").hidden=true;
 const target=resource&&/^[a-f0-9]{32}$/.test(resource.ref)?document.querySelector('[data-resource-ref="'+resource.ref+'"]'):stepIndex===null?null:tools.querySelector('[data-solution-step="'+stepIndex+'"]');
 if(target){
  const p=document.createElement("p");p.className="step-explanation";
  showTutorText(p,r.ok&&r.outcome==="answer"?r.answer:reasons[r.reason]??"Förklaringen kunde inte hämtas.");
  target.append(p);return;
 }
 // Archive the previous rendered solution in its own turn, preserving every
 // visible equation and graphic. Only the current server token can deepen steps.
 const last=history.lastElementChild;
 if(last&&tools.childNodes.length){
  const archived=document.createElement("div");archived.className="turn-tools past-tools";
  archived.append(...tools.childNodes);last.append(archived);
  for(const b of archived.querySelectorAll("button,input"))if(!b.classList.contains("resource-explain"))b.disabled=true;
 }
 tools.replaceChildren();chatGeneration++;const generation=chatGeneration;
 const turn=document.createElement("article");turn.className="turn";
 const user=document.createElement("div");user.className="user-message";
 const uq=document.createElement("h3"),up=document.createElement("p");uq.textContent="Du";showTutorText(up,question);user.append(uq,up);
 const assistant=document.createElement("div");assistant.className="assistant-message";
 const ah=document.createElement("h3"),ap=document.createElement("p");ah.textContent="Jafla";showTutorText(ap,r.ok&&typeof r.answer==="string"?r.answer:reasons[r.reason]??"Jafla avstod från att svara.");assistant.append(ah,ap);turn.append(user,assistant);history.append(turn);
 // Same short, RAM-only display limit as the existing synthetic dialogue.
 while(history.children.length>8)history.firstElementChild.remove();
 if(r.ok&&r.outcome==="course-switch"&&!sessionView){
  const actions=document.createElement("div");actions.className="suggestions";
  for(const candidate of r.courseOptions??[]){
   const option=[...$("course").options].find(o=>o.value===candidate&&candidate!==$("course").value);
   if(!option)continue;
   const change=document.createElement("button");change.type="button";change.textContent="Byt till "+option.textContent;
   change.onclick=()=>{
    if(busy||generation!==chatGeneration)return;
    $("course").value=option.value;$("course").dispatchEvent(new Event("change"));
    $("question").value=question;$("question").focus();
    $("dialogue-status").textContent="Kursen är bytt. Frågan ligger kvar och kan skickas.";
   };
   actions.append(change);
  }
  if(actions.childNodes.length)assistant.append(actions);
  return;
 }
 if(r.ok&&r.outcome==="planning"){
  const references=document.createElement("ul");
  for(const entry of r.planningLinks??[]){
   if(typeof entry.label!=="string"||typeof entry.url!=="string"||!/^https:\/\/jacobflinder\.github\.io\/Lektioner\/[a-z0-9]+\/planering\/(?:#[\w-]+)?$/.test(entry.url))continue;
   const item=document.createElement("li"),link=document.createElement("a");
   link.textContent=entry.label;link.href=entry.url;link.target="_blank";link.rel="noopener noreferrer";
   item.append(link);references.append(item);
  }
  if(references.childNodes.length)assistant.append(references);
  return;
 }
 if(!r.ok||r.outcome!=="answer")return;
 const steps=Array.isArray(r.steps)?r.steps:[],suggestions=Array.isArray(r.suggestions)?r.suggestions:[];
 const visuals=(r.visualizations??(r.visualization?[r.visualization]:[])).filter(v=>v&&Array.isArray(v.states)&&v.states.length);
 const work=document.createElement("div");work.className="response-work"+(steps.length&&visuals.length===1?"":" single");
 function button(label,fn,cls=""){const b=document.createElement("button");b.type="button";showTutorText(b,label);b.className=cls;b.onclick=()=>{if(!busy&&generation===chatGeneration)fn()};return b;}
 function propose(text,index=null){selectedResource=null;selectedStep=index;$("question").value=text;$("question").focus();$("dialogue-status").textContent=index===null?"Redigera frågan eller skicka den.":"Frågan gäller steg "+(index+1)+".";}
 function askResource(text,resource,submit=true){if(busy)return;if(!continuationAvailable()){$("dialogue-status").textContent="Dialogens tids-/steggräns har nåtts. Börja en ny dialog.";return;}selectedStep=null;selectedResource=resource;$("question").value=text;$("question").focus();$("dialogue-status").textContent="Frågan gäller den valda tidigare resursen.";if(submit)$("ask").click();}
 if(steps.length){
  const section=document.createElement("section");section.className="solution-panel";
  const h=document.createElement("h3");h.textContent="Lösningen, steg för steg";section.append(h);
  if(r.equationChecks?.status==="match"){const note=document.createElement("p");note.className="verification-note";note.textContent=r.equationChecks.scope;section.append(note);}
  let i=0;
  const next=button("Visa nästa steg",()=>reveal());
  function reveal(){
   if(i>=steps.length)return;
   const index=i++,s=steps[index],block=document.createElement("article"),title=document.createElement("h4"),p=document.createElement("p");
   block.dataset.solutionStep=String(index);title.append((index+1)+". ");showTutorText(title,s.title);showTutorText(p,s.text);block.append(title,p);
   for(const m of r.equationChecks?.steps?.[index]??[]){const math=document.createElement("div");math.className="math-scroll";math.append(importTrustedMarkup(m,"http://www.w3.org/1998/Math/MathML","math"));block.append(math);}
   const ref=r.stepRefs?.[index];
   if(typeof ref==="string"&&/^[a-f0-9]{32}$/.test(ref)){
    block.dataset.resourceRef=ref;
    const explain=document.createElement("button");explain.type="button";explain.className="explain-button resource-explain";explain.textContent="Förklara detta steg bättre";explain.onclick=()=>askResource("Kan du förklara detta steg bättre?",{ref});block.append(explain);
   }else block.append(button("Förklara detta steg bättre",()=>{if(dialogueToken){propose("Kan du förklara detta steg bättre?",index);$("ask").click();}else $("dialogue-status").textContent="Dialogens tids-/steggräns har nåtts. Börja en ny dialog.";},"explain-button"));
   section.insertBefore(block,next);next.disabled=i>=steps.length;next.textContent=next.disabled?"Alla steg visas":"Visa nästa steg";
  }
  section.append(next);work.append(section);reveal();
 }
 for(const [visualIndex,v] of visuals.entries()){
  const section=document.createElement("section");section.className="visual-panel";
  const h=document.createElement("h3"),note=document.createElement("p"),fig=document.createElement("figure"),math=document.createElement("div");
  showTutorText(h,v.title??v.states[0].title??"Figur");note.className="verification-note";note.textContent=v.scope;math.className="math-scroll";section.append(h,fig,math,note);
  let index=0,prior=0;
  const next=button("Visa nästa figursteg",()=>{index++;render();});
  function render(){
   const s=v.states[index];fig.replaceChildren(importTrustedMarkup(s.svg,"http://www.w3.org/2000/svg","svg"));
   const cap=document.createElement("figcaption");showTutorText(cap,s.summary);fig.append(cap);
   for(const m of s.math.slice(prior))math.append(importTrustedMarkup(m,"http://www.w3.org/1998/Math/MathML","math"));
   prior=s.math.length;next.hidden=index>=v.states.length-1;
  }
  section.append(next);
  const ref=r.figureRefs?.[visualIndex]??r.figureRef;
  if(typeof ref==="string"&&/^[a-f0-9]{32}$/.test(ref)){
   section.dataset.resourceRef=ref;
   const b=document.createElement("button");b.type="button";b.className="resource-explain";b.textContent="Fråga om figuren";b.onclick=()=>{const p=section.querySelector(".graph-control input[type=range]");askResource("Kan du förklara den här figuren bättre?",{ref,step:index,...(p?{parameterIndex:Number(p.value)}:{})},false)};section.append(b);
  }
  try{
   render();work.append(section);
   if(v.kind==="expression-graph"&&v.interpretation?.parameter)attachGraphSlider(section,fig,math,v.interpretation,generation);
  }catch{const p=document.createElement("p");p.textContent="Figuren kunde inte visas.";work.append(p);}
 }
 if(work.childNodes.length)tools.append(work);
 if(suggestions.length){const section=document.createElement("section");section.className="suggestions";const h=document.createElement("h3");h.textContent="Du kan också fråga";section.append(h);for(const s of suggestions)section.append(button(s,()=>propose(s)));tools.append(section);}
}
// Same validated deterministic engine as the server. No fetch per slider movement.
async function attachGraphSlider(section,fig,math,spec,generation){
 const control=document.createElement("div");control.className="graph-control";
 const status=document.createElement("p");status.className="verification-note";status.textContent="Förbereder reglage…";control.append(status);section.append(control);
 try{
  const [{figure},{decimalGrid}]=await Promise.all([import("/tutor-graph/engine.mjs"),import("/tutor-graph/expression.mjs")]);
  if(generation!==chatGeneration||!control.isConnected)return;
  const {min,max,step,index}=spec.parameter,grid=decimalGrid({min,max,step});
  const label=document.createElement("label"),range=document.createElement("input"),value=document.createElement("output"),bounds=document.createElement("div"),reset=document.createElement("button");
  const id="graph-parameter-"+generation;range.id=id;range.type="range";range.min="0";range.max=String(grid.count);range.step="1";range.value=String(index);label.htmlFor=id;label.textContent="Ändra p";value.htmlFor=id;value.className="graph-value";bounds.className="graph-bounds";bounds.textContent="Från "+grid.at(0).text+" till "+grid.at(grid.count).text+" · steg "+step.replace(".",",");
  reset.type="button";reset.textContent="Återställ";
  const update=()=>{
   if(generation!==chatGeneration||!control.isConnected)return;
   try{
    const i=Number(range.value),n=grid.at(i),s=figure({...spec,parameter:{...spec.parameter,index:i}},0);
    // Construct all output before replacing the current graph. No stale math on failure.
    const svg=importTrustedMarkup(s.svg,"http://www.w3.org/2000/svg","svg"),rows=s.math.map(m=>importTrustedMarkup(m,"http://www.w3.org/1998/Math/MathML","math")),cap=document.createElement("figcaption");showTutorText(cap,s.summary);
    fig.replaceChildren(svg,cap);math.replaceChildren(...rows);value.textContent="p = "+n.text;status.textContent="Samma axelskala. Grafen räknas om lokalt.";reset.disabled=i===index;
   }catch{range.disabled=true;reset.disabled=true;status.textContent="Reglaget kunde inte beräknas säkert. Senaste giltiga graf visas.";}
  };
  range.addEventListener("input",update);reset.addEventListener("click",()=>{range.value=String(index);update()});
  control.replaceChildren(label,value,range,bounds,reset,status);update();
 }catch{status.textContent="Det interaktiva reglaget kunde inte laddas. Den ursprungliga grafen visas.";}
}
if(tutorView){
 for(const b of document.querySelectorAll("[data-starter]"))b.addEventListener("click",()=>{if(!busy){selectedStep=null;selectedResource=null;$("question").value=b.dataset.starter;$("question").focus();}});
 $("question").addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter"&&!busy){e.preventDefault();$("ask").click();}});
}
if($("fixture"))$("fixture").onclick=task(async()=>{await clearDialogue();show(await api("/api/fixture",{}));},true);
async function preparePhoto(file){
 const src=await new Promise((resolve,reject)=>{
  const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);
 });
 const image=new Image();image.src=src;await image.decode();
 const scale=Math.min(1,1280/Math.max(image.naturalWidth,image.naturalHeight));
 const canvas=document.createElement("canvas");
 canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
 const ctx=canvas.getContext("2d",{alpha:false});ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);
 return canvas.toDataURL("image/jpeg",.9);
}
function addReviewLine({text="",uncertain=false}={}){
 const label=document.createElement("label"),a=document.createElement("textarea");
 a.rows=2;a.maxLength=500;a.value=text;label.textContent=uncertain?"Osäker rad – kontrollera":"Kontrollera rad";label.append(a);$("lines").append(label);return a;
}
if(privatePhotoView){
 $("discard").hidden=true;
 $("add-photo-line").onclick=()=>{if(!busy&&$("lines").children.length<80)addReviewLine().focus();};
}
if($("read"))$("read").onclick=task(async()=>{
 if(sessionView&&(!sessionReady||!$("course").value)){show("Välj kurs först.");return;}
 if(tutorView&&!privatePhotoView&&!$("lesson").value){show("Välj lektion för syntetisk bildgranskning.");return;}
 const f=$("file").files[0];
 if(!f||f.size>(privatePhotoView?12:4)*1024*1024){
  if(privatePhotoView){$("photo-status").textContent="Välj en bild under 12 MiB.";$("result").textContent="";}
  else show("Välj en syntetisk PNG/JPEG under 4 MiB.");
  return;
 }
 let preview=null,imageBase64;
 const ctx=context(),{course,...scope}=ctx;
 let payload=sessionView?scope:ctx;
 if(privatePhotoView){
  $("photo-status").textContent="Jafla läser av bilden…";$("result").textContent="";
  try{preview=await preparePhoto(f);}catch{$("photo-status").textContent="Bilden kunde inte öppnas. Prova JPEG eller PNG.";return;}
  imageBase64=preview.split(",",2)[1];
  const imageKind=$("photo-kind").value;
  const question=ctx.question.trim()||(imageKind==="problem"?"Hur börjar jag med den fotade uppgiften?":"Kan du gå igenom min lösning?");
  payload={...ctx,imageKind,question};
 }else{
  const bytes=new Uint8Array(await f.arrayBuffer());let binary="";
  for(let i=0;i<bytes.length;i+=32768)binary+=String.fromCharCode(...bytes.subarray(i,i+32768));
  imageBase64=btoa(binary);
 }
 const r=await imageApi("read",{...payload,imageBase64});$("file").value="";
 if(sessionView&&r.ok){clearLocalDialogue();sessionContinuation=false;}
 if(privatePhotoView){
  $("photo-status").textContent=r.ok?(r.needsClarification?"Kontrollera de osäkra raderna särskilt.":"Jämför avläsningen med bilden."):reasons[r.reason]??"Bilden kunde inte läsas.";
  if(r.ok){
   const old=dialogueToken;dialogueToken=null;selectedStep=null;selectedResource=null;
   if(old)await api("/api/dialogue/reset",{dialogueToken:old}).catch(()=>{});
   $("photo-preview").src=preview;$("photo-preview").hidden=false;
  }
 }else show(r);
 if(!r.ok){if(sessionView&&r.reason==="access-denied"&&!(await sessionApi("status")).ok)sessionVisibility(false,reasons[r.reason]);return;}
 review={...r,question:payload.question};$("lines").replaceChildren();
 for(const l of r.lines)addReviewLine(l);
 $("confirmCheck").checked=false;$("review").hidden=false;avatarPose=1;
},true);
if($("confirm"))$("confirm").onclick=task(async()=>{
 if(!review||!$("confirmCheck").checked){show("Bekräfta först alla rader.");return}
 const correctedLines=[...$("lines").querySelectorAll("textarea")].flatMap(a=>privatePhotoView&&!a.value.trim()?[]:[{text:a.value,uncertain:a.value.includes("[?]")}]);
 const question=review.question??$("question").value;
 const r=await imageApi("confirm",{reviewId:review.id,revision:review.version,correctedLines,confirmed:true});
 if(privatePhotoView){$("result").textContent="";$("photo-status").textContent=r.ok?"Jafla arbetar med din bekräftade avläsning…":reasons[r.reason]??"Avläsningen kunde inte bekräftas.";}
 else show(r);
 if(!r.ok){if(sessionView&&r.reason==="access-denied"&&!(await sessionApi("status")).ok)sessionVisibility(false,reasons[r.reason]);return;}
 const answer=await imageApi("correct",{reviewId:review.id,revision:r.version});if(!privatePhotoView)show(answer);clearReview();
 if(sessionView){
  if(!answer.ok&&answer.reason==="access-denied"&&!(await sessionApi("status")).ok){sessionVisibility(false,reasons[answer.reason]);return;}
  sessionContinuation=answer.continuation===true;appendChat(question,answer);$("question").value="";
  if(answer.ok)$("result").textContent="";
 }
 if(privatePhotoView){
  if(typeof answer.dialogueToken==="string"&&/^[a-f0-9]{48}$/.test(answer.dialogueToken)){
   dialogueToken=answer.dialogueToken;$("dialogue-status").textContent="Ställ en följdfråga om bilden eller svaret.";
  }
  appendChat(question,answer);$("question").value="";$("result").textContent="";$("imageArea").open=false;
 }
},true);
if($("discard"))$("discard").onclick=task(async()=>{const r=await imageApi("discard",{});if(privatePhotoView){$("result").textContent="";if(!r.ok)$("photo-status").textContent=reasons[r.reason]??"Bilden kunde inte rensas.";}else show(r);if(r.ok)clearReview();else if(sessionView&&r.reason==="access-denied"&&!(await sessionApi("status")).ok)sessionVisibility(false,reasons[r.reason])});
if(sessionView){
 $("session-enter").onclick=async()=>{
  if(busy)return;busy=true;$("session-enter").disabled=true;
  const code=$("session-code").value.trim();$("session-code").value="";
  try{const r=await sessionApi("enter",{code});if(!r.ok){sessionVisibility(false,"Ogiltig kod eller stängt test.");return;}
   const s=await sessionApi("status");if(!s.ok){sessionVisibility(false,"Säker sessionscookie kunde inte etableras.");return;}
   sessionVisibility(true);$("course").value=s.course??"";fill();acceptAvailability(s);$("course").focus();
  }catch{sessionVisibility(false,"Testanslutningen misslyckades.");}finally{busy=false;$("session-enter").disabled=false;syncAvatar();}
 };
 $("session-code").addEventListener("keydown",e=>{if(e.key==="Enter")$("session-enter").click()});
 $("session-logout").onclick=async()=>{if(busy)return;busy=true;try{const r=await sessionApi("logout");sessionVisibility(false,r.ok?"Du är utloggad.":"Lokal vy rensad; serverns tidsgräns gäller.");}catch{sessionVisibility(false,"Lokal vy rensad; utloggning kunde inte bekräftas.");}finally{busy=false;}};
 // Status inspection never extends the session idle timeout.
 window.addEventListener("pagehide",()=>{clearLocalDialogue();clearReview();$("question").value="";$("session-code").value="";});
 window.addEventListener("pageshow",e=>{if(e.persisted)sessionVisibility(false,"Öppna en ny testsession.");});
}
(async()=>{try{lessons=await api("/api/lessons");fill();if(sessionView){const s=await sessionApi("status");if(s.ok&&(await sessionApi("reset")).ok){sessionVisibility(true);$("course").value=s.course??"";fill();acceptAvailability(s);}else sessionVisibility(false);}else await refresh()}catch{if(sessionView)sessionVisibility(false,"Lokal testvy ej tillgänglig.");else show("Lokal pilot ej tillgänglig.")}finally{if(sessionView)$("session-enter").disabled=false}})();

if(tutorView){
 let checkingStatus=false;
 // Check real pause/blocked mode even while an already submitted request waits.
 // Revoked sessions are cleared after pending UI work settles.
 const pollAvailability=async()=>{
  if(checkingStatus||sessionView&&!sessionReady)return;checkingStatus=true;
  try{
   if(sessionView){const s=await sessionApi("status");
    if(!s.ok){acceptAvailability(null);if(!busy&&sessionReady)sessionVisibility(false,"Testsessionen har avslutats.");}
    else if(sessionReady)acceptAvailability(s);
   }else{const s=await api("/api/status");acceptAvailability(s);}
  }catch{acceptAvailability(null);if(sessionView&&!busy&&sessionReady)sessionVisibility(false,"Testanslutningen är inte tillgänglig.");}
  finally{checkingStatus=false;}
 };
 setInterval(pollAvailability,5000);
}
