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
