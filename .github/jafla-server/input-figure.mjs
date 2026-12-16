// Explicit numeric prompts can go straight to the same validated figure motor
// used for model proposals. Ambiguous prompts stay in the tutoring pipeline.
const angle = "[+-]?(?:\\d*π(?:/\\d+)?|\\d+(?:[.,]\\d+)?)";
const interval = new RegExp(
  "(?:från\\s+("+angle+")\\s+till\\s+("+angle+")|\\[\\s*("+angle+")\\s*[,;]\\s*("+angle+")\\s*\\])$", "iu");
const graphStart = /^(?:kan du )?(?:rita|visa|skissa|plotta) (?:grafen|kurvan) (?:för|av) /iu;
const functionForm = /^(?:(?:f\(x\)|y)\s*=\s*)?([+-]?(?:\d+(?:[.,]\d+)?)?)\s*(sin|cos|tan)\(\s*([+-]?(?:\d+(?:[.,]\d+)?)?)\s*x\s*\)\s*([+-]\s*\d+(?:[.,]\d+)?)?\s*(?:i ma\s*[345]c?)?\s*,?\s*(?:(?:på|över) (?:intervallet )?)?$/iu;
const angleMode = /\.\s*(?:använd|ange|i) (grader|radianer)$/iu;
const number = text => Number(text.replace(",",".").replace(/\s+/gu,""));
const coefficient = text => text === "-" ? -1 : !text || text === "+" ? 1 : number(text);

function trigGraph(question) {
  if (!graphStart.test(question)) return null;
  const mode = question.match(angleMode);
  const text = question.replace(angleMode,"").replace(graphStart,"");
  const bounds = text.match(interval);
  if (!bounds) return null;
  const form = text.slice(0,bounds.index).match(functionForm);
  if (!form) return null;
  const [,amplitude,type,frequency,offset] = form;
  const endpoints = [bounds[1]??bounds[3],bounds[2]??bounds[4]];
  const degrees = mode?.[1].toLowerCase() === "grader";
  if (degrees && endpoints.some(x=>x.includes("π"))) return null;
  const domain = endpoints.map(endpoint=>{
    if(degrees)return number(endpoint);
    if(!endpoint.includes("π"))return number(endpoint)/Math.PI;
    const [numerator,denominator] = endpoint.split("π");
    return coefficient(numerator)/(denominator?number(denominator.slice(1)):1);
  });
  if (!domain.every(Number.isFinite)) return null;
  return {version:1,kind:"trig-graph",unit:degrees?"deg":"pi",domain,
    curves:[{type:type.toLowerCase(),A:coefficient(amplitude),k:coefficient(frequency),v:0,B:offset?number(offset):0}]};
}

const direction = {höger:[1,0],vänster:[-1,0],uppåt:[0,1],nedåt:[0,-1]};
function forceDiagram(question) {
  if(!/^(?:kan du )?(?:rita|visa|skissa) (?:ett )?kraftdiagram\b/iu.test(question))return null;
  if(/\bpositiv riktning\b/iu.test(question)&&!/\bpositiv riktning(?: är)? (?:åt )?(?:höger|uppåt)\b/iu.test(question))return null;
  const masses=[...question.matchAll(/(?<![\d.,+-])(\d+(?:[.,]\d+)?)\s*kg\b/giu)];
  const values=[...question.matchAll(/(?<![\d.,+-])(\d+)\s*N\s+(?:åt\s+)?(höger|vänster|uppåt|nedåt)\b/gu)];
  if (masses.length!==1||values.length!==2||[...question.matchAll(/\bN\b/g)].length!==2) return null;
  const forces=values.map(([,value,axis])=>{
    const [x,y]=direction[axis];
    const force=number(value);
    return {x:x?x*force:0,y:y?y*force:0};
  });
  return {version:1,kind:"forces",mass:number(masses[0][1]),forces};
}

export function readInputFigure(question) {
  const text=question.normalize("NFKC").replace(/−/gu,"-").trim().replace(/[?.!]+$/u,"");
  return trigGraph(text)??forceDiagram(text);
}
