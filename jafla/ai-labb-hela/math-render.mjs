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

export {showTutorText,renderTutorFormula};
