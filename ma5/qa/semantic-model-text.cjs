'use strict';
// Preserve exact mathematical notation only for newly converted native MathML.
async function sourceText(locator){return locator.evaluate(el=>{
 const copy=el.cloneNode(true);
 for(const m of copy.querySelectorAll('math[data-del20-notation][aria-label],math[data-del21-notation][aria-label],math[data-ma5-model-math][aria-label]'))m.replaceWith(document.createTextNode(m.getAttribute('aria-label')));
 return copy.textContent.replace(/\s+/g,' ').trim();
})}
module.exports={sourceText};
