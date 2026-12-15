// Structured, teacher-only synthetic tutoring contract. The model supplies data,
// never executable tools, markup, authority or verified mathematical claims.
import {figure} from "../../jafla/figurer/engine.mjs";
import {gradeLikeFeedback} from "./grade-neutral.mjs";
import {validEquality} from "./equality-adapter.mjs";
const exact=(v,k)=>v&&Object.getPrototypeOf(v)===Object.prototype&&Object.keys(v).sort().join(",")===k;
const safe=(v,max)=>typeof v==="string"&&v.trim().length>0&&v.length<=max&&!/https?:\/\/|www\.|<\s*\/?\s*[a-z][a-z0-9-]*(?:\s+[^<>]*?)?\s*\/?>|[\u0000-\u0008\u000b-\u001f]/i.test(v)&&!gradeLikeFeedback(v);
export const structuredInstruction="Använd denna utökade svarstruktur i stället för det tidigare trefältsformatet. Exakt sex JSON-fält: outcome, answer, citations, steps, suggestions, figure. answer är kort text. steps är 0–6 objekt med title och text (sammanhängande metodsteg, inga HTML-taggar). Varje steg kan även ha equations, en lista av högst tre exakta likheter {left,right} med uttryck som strängar. Använd * för multiplikation och ^ för heltalspotenser; tillåtet: rationella tal, x,t,a,b,c,m,v,F,C, +,-,*, division med konstant och positiva heltalspotenser 1–6. Sammanlagt högst 12 likheter. Använd bara när båda leden är identiskt lika, inte för att lösa en ekvation som bara gäller för vissa x. Om det inte stöds, avstå från sådan struktur. Lägg själva likheten i equations och förklaringen i text. Ingen egen markup. Vid ledtråd: avslöja inte resten av lösningen. suggestions är 0–3 korta konkreta följdfrågor som eleven kan välja. figure är null eller ett validerbart dataobjekt till en av de tillåtna figurerna. Skapa figur när det hjälper, inte mekaniskt. Rita aldrig SVG/HTML själv. Alla givna värden ska komma från frågan eller ett tydligt nytt exempel. Be om förtydligande om värden saknas. Ingen självrapporterad SymPy-verifiering. Vid annat outcome än answer: answer tom sträng, citations, steps och suggestions tomma listor, figure null. Figurkontrakt version:1. graph: coefficients [konstant,x,x²], domain [min,max]. expression-graph: domain [min,max], curves [{expression:uttrycksträd}], valfri parameter {min,max,step som decimalsträngar,index som heltal}. Hela parameterintervallet måste vara giltigt, inklusive ändpunkter; undvik poler och ogiltiga logaritm-/rotvärden. Håll reglaget enkelt och pedagogiskt. Axlarna behåller sin skala över hela intervallet. Uttrycksträd {op:'x'},{op:'p'},{op:'number',value:'2.5'}, {op:'add'|'sub'|'mul'|'div',left:träd,right:träd}, {op:'pow',base:träd,exponent:1–8}, {op:'sqrt'|'ln'|'exp',arg:träd}. forces: mass, forces [{x,y},{x,y}] (två motriktade eller vinkelräta axelparallella krafter). right-triangle: legs [a,b]. integral: coefficients [c,b,a],domain [min,max],interval [a,b] (icke-negativt polynom). area-between: coefficients,lowerCoefficients,domain,interval (icke-korsande kvadratiska grafer). exponential-graph: domain,curves [{type:'base',C,a} eller {type:'natural',C,k}]. Varje figur har kind. Andra typer: figure null. Figurerna är modellens tolkning, inte bevis att indata matchar frågan.";
const allowed=new Set(["graph","expression-graph","forces","right-triangle","integral","area-between","exponential-graph"]);
const graphKinds=new Set(["graph","expression-graph","exponential-graph"]);
export function validateChatExtras(out){
 if(!exact(out,"answer,citations,figure,outcome,steps,suggestions")||!Array.isArray(out.steps)||out.steps.length>6||
 !out.steps.every(s=>validVisibleStep(s))||
 !Array.isArray(out.suggestions)||out.suggestions.length>3||!out.suggestions.every(s=>safe(s,180))||new Set(out.suggestions).size!==out.suggestions.length)throw Error("Invalid structured chat");
 if(out.outcome!=="answer"&&(out.steps.length||out.suggestions.length||out.figure!==null))throw Error("Invalid structured abstention");
 let visualization=null;
 if(out.figure!==null){
  if(!out.figure||!allowed.has(out.figure.kind)||JSON.stringify(out.figure).length>12000)throw Error("Invalid figure proposal");
  const spec=structuredClone(out.figure);
  const states=(graphKinds.has(spec.kind)?[0]:[0,1,2]).map(i=>figure(spec,i));
  visualization={kind:spec.kind,interpretation:spec,states:states.map(({kind,step,title,summary,svg,math})=>({kind,step,title,summary,svg,math})),
   scope:"Modellens tolkning av uppgiften. Kontrollera givna värden. Figuren och dess räkneled är motorberäknade, inte oberoende SymPy-verifierade."};
 }
 return {steps:structuredClone(out.steps),suggestions:[...out.suggestions],visualization};
}
export function validVisibleStep(step){
 return (exact(step,"text,title")||exact(step,"equations,text,title")&&Array.isArray(step.equations)&&step.equations.length<=3&&step.equations.every(validEquality))&&safe(step.title,100)&&safe(step.text,1800);
}
