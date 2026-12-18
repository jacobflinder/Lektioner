// Display existing teaching material, not model-generated subject claims.
// Route selection remains a model decision; only audited source fields / fixed
// source-slide selectors produce answer content. Never copy exercises or solutions.
const mathNS="http://www.w3.org/1998/Math/MathML";
const mathTags=new Set("math mrow mi mn mo mtext mfrac msup msub msubsup mmultiscripts mprescripts none msqrt mroot mspace mtable mtr mtd mover munder munderover".split(" "));
const htmlTags=new Set("p b strong i em sup sub br div span ul ol li".split(" "));
const mathAttrs=new Set("display mathvariant stretchy linethickness accent accentunder width height depth lspace rspace".split(" "));
const svgNS="http://www.w3.org/2000/svg";
const svgTags=new Set("svg g text path foreignObject".split(" "));
const svgAttrs=new Set("viewBox role aria-label fill font-family font-size x y d stroke stroke-width width height".split(" "));
const exerciseTags=new Set(["figure","figcaption"]);
const exerciseClasses=new Set(["scheme","scheme-body","datum","arrow"]);
function safeNode(doc,node,exercise=false){
 if(node.nodeType===3)return doc.createTextNode(node.nodeValue??"");
 if(node.nodeType!==1)return null;
 const math=node.namespaceURI===mathNS,svg=node.namespaceURI===svgNS,name=node.localName;
 if(!(math?mathTags.has(name):svg?exercise&&svgTags.has(name):htmlTags.has(name)||exercise&&exerciseTags.has(name)))return null;
 const out=math?doc.createElementNS(mathNS,name):svg?doc.createElementNS(svgNS,name):doc.createElement(name);
 if(exercise&&svg)for(const attr of node.attributes)if(svgAttrs.has(attr.name)&&!/(?:url\s*\(|javascript:)/iu.test(attr.value))out.setAttribute(attr.name,attr.value);
 if(exercise&&!math&&!svg){for(const c of node.classList)if(exerciseClasses.has(c))out.classList.add(c);if(node.parentElement?.localName==="foreignObject")out.classList.add("training-svg-label");}
 if(exercise&&node.getAttribute("aria-hidden")==="true")out.setAttribute("aria-hidden","true");
 if(math)for(const attr of node.attributes)if(mathAttrs.has(attr.name)||exercise&&["columnalign","rowspacing"].includes(attr.name))out.setAttribute(attr.name,attr.value);
 for(const child of node.childNodes){const safe=safeNode(doc,child,exercise);if(safe)out.append(safe);}
 return out;
}
export function appendGuideSource(host,html,{exercise=false}={}){
 const doc=host.ownerDocument,parsed=new doc.defaultView.DOMParser().parseFromString(html,"text/html");
 for(const node of parsed.body.childNodes){const safe=safeNode(doc,node,exercise);if(safe)host.append(safe);}
 // Scroll the containing block, not the MathML box itself: overflow on math
 // caused vertical clipping in real user screenshots.
 for(const math of host.querySelectorAll('math[display="block"]')){
  if(math.closest("svg")||math.parentElement?.classList.contains("guide-math-scroll"))continue;
  const wrap=doc.createElement("div");wrap.className="guide-math-scroll";math.replaceWith(wrap);wrap.append(math);
 }
}
const hasContent=html=>typeof html==="string"&&html.replace(/<[^>]*>/g,"").trim().length>0;
const contains=(question,pattern)=>pattern.test(question.toLocaleLowerCase("sv"));
// Specific direct statements supplement the existing 1.0/1.5 support paragraphs
// wherever those paragraphs are method reminders rather than the direct answer.
// Select only normal theory on the approved lesson image, never .step or .answer.
function sourceStatements(lesson,n,question,doc){
 if(lesson!=="fy1")return [];
 const slide=doc?.getElementById("bild-"+n);if(!slide)return [];
 const body=slide.querySelector(".body-copy");if(!body)return [];
 let selectors=[];
 if(n===1&&contains(question,/uran|bly|sönderfall|energi/iu))selectors=[".focus-line"];
 if(n===2&&contains(question,/moderkärn|dotterkärn|nuklidkarta/iu))selectors=[":scope > p:first-of-type"];
 if(n===2&&contains(question,/halveringstid/iu))selectors=["p.small-context"];
 if(n===4&&contains(question,/elektron|positron|partikel|antineutrino|neutrino/iu))selectors=[":scope > p:first-of-type"];
 if(n===8)selectors=[":scope > p:first-of-type",":scope > .math-block",":scope > p:nth-of-type(2)"];
 if(n===12)selectors=[":scope > p:first-of-type",":scope > .math-block"];
 if(n===13&&contains(question,/bok|uppgift|läxa|sida/iu))selectors=[".book-note"];
 const selected=new Set(selectors.flatMap(sel=>[...body.querySelectorAll(sel)]));
 // Preserve the actual lektionsordning, including equations between paragraphs.
 return [...body.children].filter(el=>selected.has(el)&&!el.closest(".step,.answer,details,[hidden],.question,.teacher-note,.lesson-action")).map(el=>({slide:n,origin:"webblektion",field:selectors.find(sel=>el.matches(sel.replace(/^:scope > /,"")))??"body-copy",html:el.outerHTML}));
}
// Existing source fields are authored explanations, not generated answers.
// Primary: clear explanation + why. Secondary: concise summary.
// If the source has no explanation field (e.g. reflection), use its summary.
export function guideExcerpts({pack,proposal,question,doc}){
 const result=[],lesson=pack.lesson.id;
 for(const [i,n] of proposal.s.entries()){
  const source=pack.support[n-1];if(!source)continue;
  const fragments=sourceStatements(lesson,n,question,doc);
  let fields=i===0?["basic","why"]:["summary"];
  if(lesson==="fy1"&&(n===8&&fragments.length>=4||n===2&&contains(question,/halveringstid/iu)&&fragments.length)){result.push(...fragments);continue;}
  if(i===0&&contains(question,/enklare|annat sätt|förstår inte|fattar inte/iu)&&hasContent(source.alt))fields=["basic","alt"];
  if(!fields.some(k=>hasContent(source[k])))fields=["summary"];
  for(const key of fields)if(hasContent(source[key]))fragments.push({slide:n,origin:"Jafla 1.0/1.5",field:key,html:source[key]});
  result.push(...fragments);
 }
 return result;
}
