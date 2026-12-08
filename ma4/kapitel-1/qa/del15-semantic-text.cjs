// Preserve every prior assertion: only reconstruct source typography of new MathML.
module.exports=async locator=>locator.evaluate(el=>{
const clone=el.cloneNode(true);
for(const math of clone.querySelectorAll('math.del15-inline[aria-label]'))math.replaceWith(document.createTextNode(math.getAttribute('aria-label')));
const temp=document.createElement('div');temp.style.position='absolute';temp.style.left='-10000px';temp.style.top='0';temp.append(clone);document.body.append(temp);
try{return clone.innerText}finally{temp.remove()}
});
