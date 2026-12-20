import {guideNames,sides,trianglePlan} from "./guide.mjs?v=20261218-nomatch";
const shown=el=>!!el&&el.getClientRects().length>0&&!el.closest("[hidden],[aria-hidden=true]")&&el.ownerDocument.defaultView.getComputedStyle(el).visibility!=="hidden";
const fmt=v=>String(Number(v.toPrecision(8))).replace(".",",");
const elem=(d,tag,t)=>{const e=d.createElement(tag);if(t!==undefined)e.textContent=t;return e};
const btn=(d,t,fn)=>{const b=elem(d,"button",t);b.type="button";b.className="btn";b.addEventListener("click",fn);return b};
export function clearGuideVisual(doc){if(!doc)return;doc.querySelectorAll("[data-guide-adapted]").forEach(n=>n.remove());doc.querySelectorAll("[data-guide-mark]").forEach(n=>{n.style.outline=n.dataset.guideMark;n.style.outlineOffset=n.dataset.guideOffset;delete n.dataset.guideMark;delete n.dataset.guideOffset;});}
function scroll(el){el.scrollIntoView({block:"nearest",behavior:"instant"});}
function mark(slide){
 const math=[...slide.querySelectorAll("math")].find(shown);
 if(!math)throw Error("Ingen synlig formel på bilden ännu. Visa ett lektionssteg först.");
 const n=math.closest(".math-line,.math-block,.card")||math;
 n.dataset.guideMark=n.style.outline;n.dataset.guideOffset=n.style.outlineOffset;n.style.outline="3px solid #ca8a04";n.style.outlineOffset="3px";scroll(n);
}
function revealStep(doc,slide,lesson){
 if(lesson==="fy1"){
  if(!slide.querySelector(".step:not(.open)"))throw Error("Inga fler lösningssteg på den här bilden.");
  doc.defaultView.Fy1Lesson.step();return;
 }
 const current=[...slide.querySelectorAll("[data-trig-next]")].find(x=>shown(x)&&!x.disabled);
 if(current){current.click();scroll(current);return;}
 const opener=[...slide.querySelectorAll("button[data-reveal]")].find(b=>shown(b)&&b.getAttribute("aria-expanded")==="false");
 if(opener){opener.click();scroll(opener);return;}
 const detail=[...slide.querySelectorAll("details")].find(d=>shown(d)&&!d.open);
 if(detail){detail.open=true;scroll(detail);return;}
 throw Error("Inga fler steg att öppna på den här bilden.");
}
function openPractice(doc){
 const launch=doc.getElementById("jafla-launch");
 if(!shown(launch))throw Error("Den befintliga Jafla-panelen är inte tillgänglig på bilden.");
 if(launch.getAttribute("aria-expanded")!=="true")launch.click();
 scroll(launch);
}
function clickControl(slide,selector){
 const b=slide.querySelector(selector);if(!b)throw Error("Lektionens kontroll saknas.");
 b.click();scroll(b);
}
function nuclearElectron(slide,p){const details=slide.querySelector("[data-nuclear-electrons]");if(!details)throw Error("Elektronmodellen saknas.");details.open=true;clickControl(slide,'[data-nuclear-mode="'+({"el-":"minus","el+":"plus","el-capture":"capture"}[p.a])+'"]');}
function scale(slide,k){
 const range=slide.querySelector("#trig-scale-k"),details=slide.querySelector("[data-start-question] details");
 if(!range||!details)throw Error("Skalmodellen saknas.");
 details.open=true;range.value=String(k);
 // The source toggle resets only when closed; wait for its own event, use native input handler.
 range.dispatchEvent(new slide.ownerDocument.defaultView.Event("input",{bubbles:true}));scroll(range);
}
function adaptedTriangle(doc,slide,p){
 const root=slide.querySelector("[data-right-triangle]");if(!root||!root.querySelector("svg"))throw Error("Källfiguren saknas.");
 // Keep original figure/solution intact. Use its existing SVG geometry and visual conventions,
 // cloned and updated by a fixed renderer (no generated code or HTML).
 const panel=elem(doc,"section");panel.dataset.guideAdapted="";panel.setAttribute("data-focus-exclude","");panel.style.cssText="margin:12px 0;padding:12px;border:2px solid #087080;border-radius:10px;background:#f3f9fa;overflow-wrap:anywhere";
 panel.append(elem(doc,"h3","Dina värden – anpassad övningsfigur"),elem(doc,"p",fmt(p.v)+"°, "+sides[p.k]+": "+fmt(p.l)+" "+p.u+". Sökt: "+sides[p.x]+"."));
 const fig=root.cloneNode(true),svg=fig.querySelector("svg"),paths=svg.querySelectorAll("path"),labels=svg.querySelectorAll("text");
 if(paths.length!==3||labels.length!==4)throw Error("Källfigurens form har ändrats; ingen anpassning gjord.");
 // Drop only the cloned, source-generated label overlays; lesson MathML enhancer
 // will recreate them for the new labels and positions. The original remains intact.
 svg.querySelectorAll("[data-del14-label]").forEach(n=>n.remove());for(const t of labels){t.style.removeProperty("opacity");t.removeAttribute("aria-hidden");}
 fig.removeAttribute("data-right-triangle");fig.removeAttribute("data-angle");fig.querySelector("figcaption").textContent="Samma sidroller som i definitionerna. Sök x; välj själv rätt kvot innan nästa steg.";
 const rad=p.v*Math.PI/180,baseline=290,w=Math.min(355,235/Math.tan(rad)),ax=Math.max(58,(520-w)/2-25),bx=ax+w,top=baseline-w*Math.tan(rad),r=Math.min(43,w*.65),sq=Math.min(20,w*.3,(baseline-top)*.3);
 paths[0].setAttribute("d","M "+ax+" "+baseline+" L "+bx+" "+baseline+" L "+bx+" "+top+" Z");
 paths[1].setAttribute("d","M "+(bx-sq)+" "+baseline+" V "+(baseline-sq)+" H "+bx);
 paths[2].setAttribute("d","M "+(ax+r)+" "+baseline+" A "+r+" "+r+" 0 0 0 "+(ax+r*Math.cos(rad))+" "+(baseline-r*Math.sin(rad)));
 const positions=[[ax+r+8,baseline-11],[Math.max(4,(ax+bx)/2-25),baseline+25],[Math.min(450,bx+9),(baseline+top)/2],[Math.max(3,(ax+bx)/2-63),(baseline+top)/2-20]];
 const roleLabel=k=>k===p.k?fmt(p.l)+" "+p.u:k===p.x?"x":k;
 [fmt(p.v)+"°",roleLabel("b"),roleLabel("a"),roleLabel("c")].forEach((t,i)=>{labels[i].textContent=t;labels[i].setAttribute("x",String(positions[i][0]));labels[i].setAttribute("y",String(positions[i][1]));});
 svg.setAttribute("aria-label","Rätvinklig triangel, vinkel "+fmt(p.v)+" grader; "+sides[p.k]+" "+fmt(p.l)+" "+p.u+"; sökt "+sides[p.x]+".");
 const plan=trianglePlan(p),decide=elem(doc,"p","Vilket av sambanden sinus, cosinus eller tangens innehåller den kända och den sökta sidan?");
 const output=elem(doc,"div");output.setAttribute("data-guide-calculation","");output.setAttribute("aria-live","polite");let step=0;
 const next=btn(doc,"Visa nästa steg",()=>{step++;const ns="http://www.w3.org/1998/Math/MathML";const m=(tag,t)=>{const e=doc.createElementNS(ns,tag);if(t!==undefined)e.textContent=t;return e};const math=m("math");math.setAttribute("display","block");const row=m("mrow"),f=m("mfrac");const operand=k=>k===p.k?m("mn",fmt(p.l)):m("mi","x");
 if(step===1){const generic=m("mfrac");generic.append(m("mi",plan.top),m("mi",plan.bottom));row.append(m("mi",plan.fn),m("mi","v"),m("mo","="),generic);}
 if(step===2){f.append(operand(plan.top),operand(plan.bottom));row.append(m("mi",plan.fn),m("mn",fmt(p.v)+"°"),m("mo","="),f);}
 if(step===3&&plan.bottom===p.x){row.append(m("mi","x"),m("mo","·"),m("mi",plan.fn),m("mn",fmt(p.v)+"°"),m("mo","="),m("mn",fmt(p.l)));}
 if((step===3&&plan.top===p.x)||(step===4&&plan.bottom===p.x)){
  if(plan.top===p.x)row.append(m("mi","x"),m("mo","="),m("mn",fmt(p.l)),m("mo","·"),m("mi",plan.fn),m("mn",fmt(p.v)+"°"));
  else{const denominator=m("mrow");denominator.append(m("mi",plan.fn),m("mn",fmt(p.v)+"°"));f.append(m("mn",fmt(p.l)),denominator);row.append(m("mi","x"),m("mo","="),f);}
 }
 if(step===(plan.bottom===p.x?5:4)){row.append(m("mi","x"),m("mo","≈"),m("mn",fmt(Number(plan.value.toPrecision(3)))),m("mtext"," "+p.u));next.disabled=true;next.textContent="Alla steg visas";}
 math.append(row);output.append(math);});
 const reset=btn(doc,"Stäng egna värden",()=>panel.remove());
 panel.append(fig,decide,next,reset,output);root.closest(".illustrated-solution").before(panel);scroll(panel);
}
export function runGuideAction({doc,slide,lesson,proposal:p,action=p.a}){
 if(!slide?.classList.contains("active"))throw Error("Lektionsbilden är inte aktiv.");
 if(action==="open")return;
 if(action==="practice")return openPractice(doc);
 if(action==="step")return revealStep(doc,slide,lesson);
 if(action==="mark")return mark(slide);
 if(action==="beta-"||action==="beta+")return clickControl(slide,'[data-beta="'+(action==="beta+"?"plus":"minus")+'"]');
 if(action.startsWith("el-")||action==="el+")return nuclearElectron(slide,p);
 if(action==="scale")return scale(slide,p.k);
 if(action==="tri"){clearGuideVisual(doc);return adaptedTriangle(doc,slide,p);}
 throw Error("Okänd guidefunktion.");
}
