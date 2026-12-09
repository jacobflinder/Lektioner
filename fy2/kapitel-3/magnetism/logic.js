(() => {
"use strict";
const $=id=>document.getElementById(id);
const slides=[...document.querySelectorAll(".slide")];
let current=0,remaining=1200,timerMinutes=20,timerId=null,deadline=0,magnetFlipped=false,compassPoint="top",domainApplied=false;
const fmt=(x,d=2)=>Number(x).toLocaleString("sv-SE",{minimumFractionDigits:d,maximumFractionDigits:d});
function syncCompassReveal(){
 const slide=$("magnet-svg")?.closest(".slide");
 const revealed=!!slide?.querySelector(".answer.shown");
 $("magnet-svg").classList.toggle("compass-predicting",!revealed);
 $("compass-needle").setAttribute("aria-hidden",String(!revealed));
}
function syncCorrectionLayout(){
 const answers=slides[7].querySelectorAll(".two .panel .answer");
 const slot=$("s8-first-correction-slot");
 if(slot&&answers.length>=2){
   slot.hidden=!(answers[0].classList.contains("shown")&&!answers[1].classList.contains("shown"));
 }
}
function render(){
 slides.forEach((s,i)=>s.classList.toggle("active",i===current));
 syncCorrectionLayout();
 $("counter").textContent=(current+1)+" / "+slides.length;
 $("prev").disabled=current===0;$("next").disabled=current===slides.length-1;
 const more=slides[current].querySelector(".answer:not(.shown)");
 $("next-reveal").textContent=more?"Visa nästa steg":current<slides.length-1?"Nästa bild":"Allt visat";
 $("next-reveal").disabled=!more&&current===slides.length-1;
}
function go(i){current=Math.max(0,Math.min(slides.length-1,i));render();window.scrollTo(0,0)}
function revealNext(){
 const el=slides[current].querySelector(".answer:not(.shown)");
 if(el){el.classList.add("shown");syncCompassReveal();render()}else if(current<slides.length-1){go(current+1)}
}
$("prev").addEventListener("click",()=>go(current-1));
$("next").addEventListener("click",()=>go(current+1));
$("next-reveal").addEventListener("click",revealNext);
function resetCurrent(){
 slides[current].querySelectorAll(".answer.shown").forEach(el=>el.classList.remove("shown"));
 slides[current].querySelectorAll("textarea").forEach(el=>el.value="");
 slides[current].dispatchEvent(new CustomEvent("lesson:reset",{bubbles:false}));
 if(current===1){magnetFlipped=false;compassPoint="top";drawCompass();}
 if(current===3){domainStage=0;drawDomains();}
 if(current===4){fluxShown=false;$("field-strength").value="0.4";$("flux-area-slider").value="24";updateFlux();}
 if(current===6){pauseTimer();remaining=timerMinutes*60;timerText();}
 syncCompassReveal();render();
}
$("reset-slide").addEventListener("click",resetCurrent);
document.querySelectorAll("[data-reveal]").forEach(button=>{
 button.addEventListener("click",()=>{
  const next=button.dataset.target?$(button.dataset.target):button.nextElementSibling;
  if(next?.classList.contains("answer")){next.classList.toggle("shown");syncCompassReveal();render()}
 })
});
function setMode(repetition){
 document.body.classList.toggle("repetition",repetition);
 $("class-mode").classList.toggle("selected",!repetition);
 $("repeat-mode").classList.toggle("selected",repetition);
 $("class-mode").setAttribute("aria-pressed",String(!repetition));
 $("repeat-mode").setAttribute("aria-pressed",String(repetition));
}
$("class-mode").addEventListener("click",()=>setMode(false));
$("repeat-mode").addEventListener("click",()=>setMode(true));
document.addEventListener("keydown",e=>{
 if(e.target.matches("button,input,textarea,summary")||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==="ArrowRight"||e.key===" "){e.preventDefault();revealNext()}
 if(e.key==="ArrowLeft"){e.preventDefault();go(current-1)}
});
const points={top:{x:300,y:81},left:{x:94,y:192},right:{x:515,y:192}};
function drawCompass(){
 const poleL=$("left-pole"),poleR=$("right-pole");
 poleL.textContent=magnetFlipped?"S":"N";poleR.textContent=magnetFlipped?"N":"S";
 const poleRects=$("magnet-svg").querySelectorAll("rect");
 poleRects[0].setAttribute("fill",magnetFlipped?"#0c7c91":"#bc6d56");
 poleRects[1].setAttribute("fill",magnetFlipped?"#bc6d56":"#0c7c91");
 const startL=magnetFlipped?420:180,endR=magnetFlipped?180:420;
 const c1=magnetFlipped?440:160,c2=magnetFlipped?160:440;
 $("loop-up").setAttribute("d","M"+startL+" 150 C"+c1+" 12 "+c2+" 12 "+endR+" 150");
 $("loop-down").setAttribute("d","M"+startL+" 230 C"+c1+" 365 "+c2+" 365 "+endR+" 230");
 $("loop-inside").setAttribute("d",magnetFlipped?"M201 217H400":"M400 217H201");
 const p=points[compassPoint],dx=(compassPoint==="top"?1:-1)*(magnetFlipped?-1:1);
 $("compass-needle").setAttribute("transform","translate("+p.x+" "+p.y+") rotate("+(dx>0?0:180)+")");
 $("compass-question").setAttribute("x",p.x);
 $("compass-question").setAttribute("y",p.y+8);
 $("compass-needle").setAttribute("aria-label","Kompass: röd nordände pekar "+(dx>0?"åt höger":"åt vänster")+", vit sydände åt motsatt håll");
 $("needle-caption").setAttribute("x",p.x-35);
 $("needle-caption").setAttribute("y",p.y-37);
 $("needle-caption").textContent="Röd = N · vit = S";
 document.querySelectorAll("[data-point]").forEach(b=>b.classList.toggle("selected",b.dataset.point===compassPoint));
}
document.querySelectorAll("[data-point]").forEach(b=>b.addEventListener("click",()=>{compassPoint=b.dataset.point;drawCompass()}));
$("flip-magnet").addEventListener("click",()=>{magnetFlipped=!magnetFlipped;drawCompass()});
const domainDirections=["↗","←","↓","↑","↙","→"];
let domainStage=0;
function drawDomains(){
 $("domain-applied-field").hidden=domainStage!==1;
 const grid=$("domain-grid");
 grid.replaceChildren();
 const directions=domainStage===0?domainDirections:domainStage===1?Array(6).fill("→"):["→","→","↗","→","→","↙"];
 directions.forEach((arrow,i)=>{
  const domain=document.createElement("span");
  domain.textContent=arrow+" "+arrow;
  domain.setAttribute("aria-label","Domän "+(i+1)+": två parallella magnetiseringspilar "+arrow);
  grid.appendChild(domain);
 });
 const explanations=[
  "Före magnetisering: magnetiseringen är samordnad inom varje domän, men olika domäner har olika riktningar. Nettomagnetiseringen kan vara liten.",
  "Med yttre fält åt höger: magnetiseringen gynnas i fältets riktning. Illustration av stor nettomagnetisering, inte faktisk domändynamik.",
  "Efter att fältet tagits bort: i ett hårdmagnetiskt material kan viss magnetisering finnas kvar (remanens). Detta är ett exempel, inte ett universellt restvärde."
 ];
 $("domain-state").textContent=explanations[domainStage];
 $("domain-field").textContent=["Lägg på yttre fält →","Ta bort yttre fält","Lägg på fältet igen →"][domainStage];
}
$("domain-field").addEventListener("click",()=>{
 domainStage=domainStage===0?1:domainStage===1?2:1;
 drawDomains();
});
$("domain-reset").addEventListener("click",()=>{domainStage=0;drawDomains()});
// A magnetic field is not a collection of little rings. Each single, fixed-size
// dot stands for field directed OUT of the page. Density is only a qualitative
// field-strength convention; it is not a count of physical field lines.
function fieldDot(group,x,y,r=3.7){
 const dot=document.createElementNS("http://www.w3.org/2000/svg","circle");
 dot.setAttribute("cx",x.toFixed(3));
 dot.setAttribute("cy",y.toFixed(3));
 dot.setAttribute("r",r);
 dot.setAttribute("fill","#08788e");
 dot.setAttribute("data-field-direction","out");
 group.appendChild(dot);
}
// Homogeneous field through the plane: evenly spaced simple dots over the
// entire fixed background. When B changes, recompute BOTH number and spacing.
// The 240-unit repeating tile ensures equal areas 240 units apart are identical.
let previousDotB=null;
function drawFluxDots(B){
 if(B===previousDotB)return;
 previousDotB=B;
 const group=$("flux-dots");group.replaceChildren();
 const factor=Math.sqrt(Math.max(0,B)/.8);
 const nx=B<=0?0:Math.max(1,Math.round(8*factor)),ny=B<=0?0:Math.max(1,Math.round(7*factor));
 for(let tile=0;tile<3;tile++)for(let col=0;col<nx;col++)for(let row=0;row<ny;row++){
  const x=60+240*tile+(col+.5)*240/nx,y=40+(row+.5)*216/ny;
  if(x>566)continue;
  fieldDot(group,x,y);
  const dot=group.lastElementChild;
  dot.setAttribute("data-field-tile",tile);
  dot.setAttribute("data-field-col",col);
  dot.setAttribute("data-field-row",row);
 }
}
for(let row=0;row<3;row++)for(let col=0;col<5;col++)fieldDot($("example-dots"),155+col*67,106+row*59,4);
let fluxShown=false;
const mathInline=body=>'<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline">'+body+'</math>';
const quantity=(value,unit)=>'<mn>'+value+'</mn><mspace width="0.22em"/>'+ (unit==="cm²"?'<msup><mi mathvariant="normal">cm</mi><mn>2</mn></msup>':'<mi mathvariant="normal">'+unit+'</mi>');
const fluxLabel=(value,reference)=>mathInline((reference?'<msub><mi>Φ</mi><mn>0</mn></msub>':'<mi>Φ</mi>')+'<mo>=</mo>'+quantity(fmt(value*1000,2),"mWb"));
function updateFlux(){
 const B=Number($("field-strength").value),A=Number($("flux-area-slider").value);
 const phi=B*A*1e-4;
 const phiReference=B*24*1e-4;
 const figResults=$("flux-figure-results");
 figResults.style.display=fluxShown?"":"none";
 figResults.setAttribute("aria-hidden",String(!fluxShown));
 $("flux-reference-value").firstElementChild.innerHTML=fluxLabel(phiReference,true);
 $("flux-area-value").firstElementChild.innerHTML=fluxLabel(phi,false);
 $("flux-mobile-reference").innerHTML=fluxLabel(phiReference,true);
 $("flux-mobile-current").innerHTML=fluxLabel(phi,false);
 $("flux-mobile-labels").hidden=!fluxShown;
 $("flux-svg").setAttribute("aria-label","Samma homogena magnetfält "+fmt(B,2)+" tesla ut ur bilden, med enbart små prickar. Fler prickar i hela fältet när B ökar; samma prickar när bara arean ändras. Fast referensyta 24 kvadratcentimeter och justerbar jämförelseyta "+fmt(A,0)+" kvadratcentimeter."+(fluxShown?" Flödena genom var sin yta är "+fmt(phiReference*1000,2)+" respektive "+fmt(phi*1000,2)+" milliweber.":" Beräknat flöde är dolt tills eleven visar sambandet."));
 $("field-value").innerHTML=mathInline(quantity(fmt(B,2),"T"));
 $("area-value").innerHTML=mathInline(quantity(fmt(A,0),"cm²"));
 $("flux-result").innerHTML=fluxShown?
 '<div style="font-size:.59em;font-family:system-ui;font-weight:650;margin-bottom:5px">Lag → insättning → svar</div>'+
 '<math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><mi>Φ</mi><mo>=</mo><mi>B</mi><mi>A</mi></math>'+
 '<math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><mi>Φ</mi><mo>=</mo><mn>'+fmt(B,2)+'</mn><mspace width="0.25em"/><mtext>T</mtext><mo>·</mo><mn>'+fmt(A/10000,4)+'</mn><mspace width="0.25em"/><msup><mi mathvariant="normal">m</mi><mn>2</mn></msup></math>'+
 '<math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><mi>Φ</mi><mo>=</mo><mn>'+fmt(phi*1000,2)+'</mn><mspace width="0.25em"/><mtext>mWb</mtext></math>'+
 '<div style="font-size:.58em;font-family:system-ui;font-weight:650;margin:6px 0 2px">Jämför ytorna:</div>'+ 
 '<math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><mfrac><mi>Φ</mi><msub><mi>Φ</mi><mn>0</mn></msub></mfrac><mo>=</mo><mfrac><mi>A</mi><msub><mi>A</mi><mn>0</mn></msub></mfrac><mo>=</mo><mn>'+fmt(A/24,2)+'</mn></math>'+
 '<p style="font-size:.55em;font-family:system-ui;font-weight:500"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mi>A</mi><mo>=</mo><mn>'+fmt(A,0)+'</mn><mspace width="0.25em"/><msup><mi mathvariant="normal">cm</mi><mn>2</mn></msup><mo>=</mo><mn>'+fmt(A/10000,4)+'</mn><mspace width="0.25em"/><msup><mi mathvariant="normal">m</mi><mn>2</mn></msup></math>.</p>'
 :'<span style="font-family:system-ui;font-size:.64em;font-weight:600">Förutsäg först: ändrar '+mathInline('<mi>B</mi>')+' och '+mathInline('<mi>A</mi>')+' flödet på samma sätt?</span>';
 $("flux-show").textContent=fluxShown?"Dölj beräkningen":"Visa sambandet och beräkningen";
 $("flux-area").setAttribute("width",120*A/24);
 $("flux-area").setAttribute("aria-label","Justerbar yta "+fmt(A,0)+" cm² i samma homogena B-fält som referensytan 24 cm²");
 // B sets the field-symbol density everywhere, never the dot radius/opacity.
 // A only changes which existing dots are enclosed by the selected surface.
 drawFluxDots(B);
}
for(const id of ["field-strength","flux-area-slider"])$(id).addEventListener("input",()=>{updateFlux()});
$("flux-show").addEventListener("click",()=>{fluxShown=!fluxShown;updateFlux()});
$("flux-reset").addEventListener("click",()=>{fluxShown=false;$("field-strength").value="0.4";$("flux-area-slider").value="24";updateFlux()});
function timerText(){
 const t=Math.max(0,Math.ceil(remaining));
 $("timer").textContent=String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");
}
function pauseTimer(){
 if(timerId!==null){clearInterval(timerId);timerId=null}
 $("timer-toggle").textContent="Starta";
}
document.querySelectorAll("[data-minutes]").forEach(b=>b.addEventListener("click",()=>{pauseTimer();timerMinutes=Number(b.dataset.minutes);remaining=timerMinutes*60;timerText()}));
$("timer-toggle").addEventListener("click",()=>{
 if(timerId!==null){remaining=Math.max(0,(deadline-Date.now())/1000);pauseTimer();return;}
 deadline=Date.now()+remaining*1000;$("timer-toggle").textContent="Pausa";
 timerId=setInterval(()=>{
  remaining=Math.max(0,(deadline-Date.now())/1000);timerText();
  if(remaining===0)pauseTimer();
 },200);
});
$("timer-reset").addEventListener("click",()=>{pauseTimer();remaining=timerMinutes*60;timerText()});
function refs(){
 const book=$("tasks-setting").value.trim()||"Ej angivna";
 const read=$("reading-setting").value.trim()||"Ej angivna";
 const next=$("next-setting").value.trim()||"ännu inte verifierade";
 document.querySelectorAll(".task-ref").forEach(n=>n.textContent=book);
 document.querySelectorAll(".reading-ref").forEach(n=>n.textContent=read);
 document.querySelectorAll(".next-ref").forEach(n=>n.textContent=next);
}
$("settings-toggle").addEventListener("click",()=>{$("editor").hidden=!$("editor").hidden});
$("apply-settings").addEventListener("click",()=>{refs();$("editor").hidden=true});
$("download").addEventListener("click",async()=>{
 refs();
 for(const id of ["tasks-setting","reading-setting","next-setting"])$(id).setAttribute("value",$(id).value);
 try{
  const clone=document.documentElement.cloneNode(true);window.PedagogicalFocus?.stripExport(clone);
  clone.querySelectorAll(".review").forEach(el=>el.remove());
  // The standalone document must recreate SVG marks and domain tiles exactly once.
  clone.querySelectorAll("#domain-grid,#flux-dots,#example-dots").forEach(el=>el.replaceChildren());
  clone.querySelector("#editor").hidden=true;
  clone.querySelector("body").classList.remove("repetition");
  clone.querySelector("#class-mode").classList.add("selected");
  clone.querySelector("#repeat-mode").classList.remove("selected");
  clone.querySelector("#class-mode").setAttribute("aria-pressed","true");
  clone.querySelector("#repeat-mode").setAttribute("aria-pressed","false");
  clone.querySelectorAll(".answer.shown").forEach(el=>el.classList.remove("shown"));
  clone.querySelectorAll(".slide").forEach((el,i)=>el.classList.toggle("active",i===0));
  clone.querySelectorAll("textarea").forEach(el=>{el.value="";el.textContent=""});
  let page="<!doctype html>\n"+clone.outerHTML;
  for(const name of ["logic.js","practice.js"]){
   const r=await fetch("./"+name);if(!r.ok)throw new Error(name);
   const src=(await r.text()).replaceAll("</"+"script>","<\\/script>");
   const anchor='<script src="./'+name+'"></'+'script>';
   if(!page.includes(anchor))throw new Error("Saknar "+anchor);
   page=page.replace(anchor,'<script>'+src+'</'+'script>');
  }
  const blob=new Blob([page],{type:"text/html;charset=utf-8"}),url=URL.createObjectURL(blob);
  const a=document.createElement("a");a.href=url;a.download="Fy2_Magnetism_interaktiv.html";document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
 }catch(e){alert("Kunde inte skapa den fristående filen. Försök från den publicerade sidan.")}
});
drawCompass();drawDomains();updateFlux();timerText();refs();setMode(false);syncCompassReveal();render();
})();