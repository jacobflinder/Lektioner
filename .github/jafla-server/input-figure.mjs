// Explicit numeric prompts can go straight to the same validated figure motor
// used for model proposals. Ambiguous prompts stay in the tutoring pipeline.
const angle = "[+-]?(?:\\d*π(?:/\\d+)?|\\d+(?:[.,]\\d+)?)";
const interval = new RegExp(
  "(?:från\\s+("+angle+")\\s+till\\s+("+angle+")|\\[\\s*("+angle+")\\s*[,;]\\s*("+angle+")\\s*\\])$", "iu");
const graphStart = /^(?:kan du )?(?:rita|visa|skissa|plotta) (?:grafen|kurvan|en graf|en kurva) (?:för|av) /iu;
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

// Parse only a bounded school-math expression into the existing graph data
// format. Every token must be consumed. Rendering validates the whole domain.
function graphExpression(source, variable) {
  if(source.length>140)return null;
  const tokens=source.replace(/\s+/gu,"").match(/\d+(?:[.,]\d+)?|[\p{L}]+|./gu)??[];
  const operators={"+":[1,"add"],"-":[1,"sub"],"*":[2,"mul"],"·":[2,"mul"],"⋅":[2,"mul"],"×":[2,"mul"],"/":[2,"div"],"^":[4,"pow"]};
  const functions=new Set(["sqrt","ln","exp","sin","cos","tan"]);
  const numeric=token=>/^\d+(?:[.,]\d+)?$/u.test(token??"");
  const startsFactor=token=>token===variable||token==="("||token==="π"||token==="pi"||token==="e"||functions.has(token);
  let at=0;
  const fail=()=>{throw new SyntaxError("Uttrycket stöds inte");};
  function expression(min,depth) {
    if(depth>12)fail();
    const token=tokens[at++];
    let left;
    if(token==="("||functions.has(token)){
      if(token!=="("&&tokens[at++]!=="(")fail();
      const arg=expression(1,depth+1);
      if(tokens[at++]!==")")fail();
      left=token==="("?arg:{op:token,arg};
    }else if(token==="+"||token==="-"){
      const arg=expression(3,depth+1);
      left=token==="+"?arg:{op:"sub",left:{op:"number",value:"0"},right:arg};
    }else if(numeric(token))left={op:"number",value:token.replace(",",".")};
    else if(token===variable)left={op:"x"};
    else if(["π","pi","e"].includes(token))left={op:"constant",name:token==="π"?"pi":token};
    else fail();
    while(at<tokens.length){
      const next=tokens[at],implicit=startsFactor(next);
      const operator=implicit?[2,"mul"]:Object.hasOwn(operators,next)?operators[next]:null;
      if(!operator||operator[0]<min)break;
      const [precedence,op]=operator;
      if(!implicit)at++;
      if(op==="pow"){
        const exponent=tokens[at++];
        if(!/^[1-8]$/u.test(exponent??"")||tokens[at]==="^")fail();
        left={op,base:left,exponent:Number(exponent)};
      }else left={op,left,right:expression(precedence+1,depth+1)};
    }
    return left;
  }
  try{
    const root=expression(1,0);
    return at===tokens.length?root:null;
  }catch(error){if(error instanceof SyntaxError)return null;throw error;}
}

function expressionGraph(question) {
  if(!graphStart.test(question)||angleMode.test(question))return null;
  const text=question.replace(graphStart,"");
  const bounds=text.match(interval);
  if(!bounds)return null;
  const domain=[bounds[1]??bounds[3],bounds[2]??bounds[4]].map(number);
  if(!domain.every(Number.isFinite)||domain[0]>=domain[1])return null;
  const source=text.slice(0,bounds.index).replace(/\s*(?:i ma\s*[345]c?)?\s*,?\s*(?:(?:på|över) (?:intervallet )?)?$/iu,"").trim();
  const [,y="y",x="x",formula=source]=source.match(/^(?:([\p{L}])(?:\(([\p{L}])\))?)\s*=\s*(.+)$/u)??[];
  const expression=graphExpression(formula,x);
  if(!expression)return null;
  return {version:1,kind:"expression-graph",domain,curves:[{expression}],...(x==="x"&&y==="y"?{}:{axes:{x:{symbol:x,unit:""},y:{symbol:y,unit:""}}})};
}

export function readInputFigure(question) {
  const text=question.replace(/[¹²³⁴⁵⁶⁷⁸]/gu,digit=>"^"+digit.normalize("NFKC")).normalize("NFKC").replace(/−/gu,"-").trim().replace(/[?.!]+$/u,"");
  const graph=text.replace(/(?:,? och|\.?) förklara (?:den|grafen|kurvan)(?: kort)?$/iu,"");
  return trigGraph(graph)??expressionGraph(graph)??forceDiagram(text);
}
