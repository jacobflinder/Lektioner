// Short, verbatim notation excerpts from the cards actually sent to the model.
// Formula syntax and variable names are kept in the source spelling.
export function courseNotation(evidence, course) {
 const references=[];
 for(const card of evidence){
  if(card.course!==course)continue;
  const lines=card.body.split(/(?<=[.!?;])\s+(?=[\p{Lu}\p{Ll}])|\n/u);
  const formulae=(card.sourceFormulae??[]).map(entry=>entry.value);
  const snippets=[...formulae,...lines.filter(line=>/[=≈≠≤≥]/u.test(line))]
    .map(line=>line.trim()).filter(line=>line.length>0&&line.length<=240);
  for(const excerpt of [...new Set(snippets)].slice(0,4))references.push({id:card.id,excerpt});
 }
 return references;
}

// Keep distinct, indexed variants when an answer collapses a course's parallel
// formulas into a generic product. Only use equalities explicitly present in
// one approved card, with the same index on both sides.
export function restoreParallelNotation(text, references) {
 const groups=new Map();
 const relation=/(?<![\p{L}\d_])(\p{L})_([\p{L}\d]+)\s*=\s*(\p{L})_\2(?:\s*[·⋅×]\s*|\s+)(\p{L})(?![\p{L}\d_])/gu;
 for(const {id,excerpt} of references){
  for(const [,left,index,right,factor] of excerpt.matchAll(relation)){
   const key=id+":"+left+right+factor;
   if(!groups.has(key))groups.set(key,{left,right,factor,indices:new Set()});
   groups.get(key).indices.add(index);
  }
 }
 const applied=new Map();
 const revised=text.replace(/\$\$([^$]+)\$\$|\$([^$\n]+)\$/gu,(match,display,inline)=>{
  const formula=(display??inline).replace(/\\cdot|[·⋅×*]|\s/gu,"");
  for(const {left,right,factor,indices} of groups.values()){
   if(indices.size<2||indices.size>4||formula!==left+"="+right+factor)continue;
   const delimiter=display?"$$":"$";
   const names=[...indices].map(index=>right+"_{"+index+"}");
   applied.set(right,names);
   return [...indices].map((index,i)=>delimiter+left+"_{"+index+"}="+names[i]+"\\cdot "+factor+delimiter).join(display?"\n":" och ");
  }
  return match;
 });
 return revised.replace(/\$(\p{L})\$/gu,(match,name)=>applied.has(name)?applied.get(name).map(symbol=>"$"+symbol+"$").join(" respektive "):match);
}
