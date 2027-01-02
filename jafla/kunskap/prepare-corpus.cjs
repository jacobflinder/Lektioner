// Read-only corpus preparation for teacher review. No AI, no remote page requests.
const {chromium}=require("playwright");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const root=process.cwd(),catalog=JSON.parse(fs.readFileSync("jafla/kunskap/catalog.json","utf8")),course=process.env.COURSE;
const lessonPattern=/^(fy1|fy2|mato1c|ma4|ma5)\/kapitel-\d+\/(?:[a-z0-9][a-z0-9-]*\/)+index\.html$/;
const forbiddenPath=/prov|veckokoll|andra-chansen|tredje-chansen|facit|bedom|diagnos|lararstod|lararversion|np-uppgift/i;
const lessonPaths=catalog.lessons.filter(r=>r.course===course);
assert.ok(lessonPaths.length,"Unknown course");
const hash=b=>crypto.createHash("sha256").update(b).digest("hex");
const mime={".html":"text/html; charset=utf-8",".js":"application/javascript; charset=utf-8",".mjs":"application/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".woff2":"font/woff2"};
const server=http.createServer((req,res)=>{
 try{
 const u=new URL(req.url,"http://localhost"),p=path.resolve(root,"."+decodeURIComponent(u.pathname));
 if(!p.startsWith(root+path.sep)||!/^\/(?:fy1|fy2|mato1c|ma4|ma5|gemensamt)\//.test(u.pathname)||!mime[path.extname(p)]||forbiddenPath.test(u.pathname)){res.writeHead(403);return res.end();}
 if(!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404);return res.end();}
 res.setHeader("Content-Type",mime[path.extname(p)]);res.end(fs.readFileSync(p));
 }catch{res.writeHead(400);res.end()}
});
const review=async()=>{
 await new Promise(r=>server.listen(0,"127.0.0.1",r));const origin="http://127.0.0.1:"+server.address().port;
 const browser=await chromium.launch();
 const records=[],summary=[];
 try{
 for(const lesson of lessonPaths){
  assert.ok(lessonPattern.test(lesson.path)&&!forbiddenPath.test(lesson.path),"Forbidden source "+lesson.path);
  const page=await browser.newPage({viewport:{width:1280,height:850}});
  const sources=new Set([lesson.path]),errors=[],missing=new Set();
  await page.route("**/*",route=>{
   const url=route.request().url();
   if(!url.startsWith(origin+"/"))return route.abort();
   const p=new URL(url).pathname.slice(1);
   // Extraction intentionally excludes /jafla/ and its support material. The
   // course-local SI/density guide bootstrap depends on that excluded module.
   // Keep the entire optional support UI out of this read-only extraction,
   // rather than execute one half and report a misleading render exception.
   // The live lesson's guide is exercised separately by the lesson browser QA.
   if(p==="fy1/kapitel-2/kursstart-jafla.js"&&route.request().resourceType()==="script")return route.abort();
   if(forbiddenPath.test(p)||!/^((fy1|fy2|mato1c|ma4|ma5|gemensamt)\/)/.test(p))return route.abort();
   if(!["document","script","stylesheet","image","font","other","fetch","xhr"].includes(route.request().resourceType()))return route.abort();
   return route.continue();
  });
  page.on("response",r=>{if(r.url().startsWith(origin+"/")){const p=new URL(r.url()).pathname.slice(1);if(r.ok()&&fs.existsSync(p)&&fs.statSync(p).isFile()&&/\.(?:html|js|mjs|css|json|svg)$/.test(p))sources.add(p);else if(r.status()>=400&&/\.(?:html|js|mjs|css|json)$/.test(p))missing.add(p)}});
  page.on("pageerror",e=>errors.push(String(e).slice(0,200)));
  try{
   await page.goto(origin+"/"+lesson.path,{waitUntil:"load",timeout:18000});
   const layout=lesson.path==="ma4/kapitel-4/enhetscirkeln/index.html"?"unit-circle":lesson.path==="fy2/kapitel-2/grundton-overtoner-klang/index.html"?"harmonics":"slides";
   const selector=layout==="unit-circle"?".u-step":layout==="harmonics"?"body > details":"section.slide,main .slide,#slides .slide";
   await page.locator(selector).first().waitFor({state:"attached",timeout:5000});
   const extracted=await page.evaluate((layout)=>{
    const clean=s=>String(s||"").replace(/\s+/g," ").trim();
    const assessment=/\b(?:prov(?:et|frågor?|uppgift(?:er)?|facit)?|veckokoll(?:et)?|terminskoll|parprov|andra chansen|tredje chansen|socrative|bedömnings(?:uppgift|stöd|matris)|diagnos|utcheckning|slutkontroll|kontrollera vad du kan|stäm av (?:lektions)?målen|individuell avstämning|slutfråga|avslutande kontroll|målcheck|exit(?: ticket)?|individuell kontroll|självtest|kunskapskoll|lärarstöd|lärarnotering|lärarversion|facit till (?:boken|provet)|nationella prov)\b/i;
    const hiddenAssessmentId=/^(?:exit|utcheckning|avslutning|mal|mål|socrative|quiz|test|kontroll|slutkontroll)(?:$|[-_])/i;
    const teacherSelector=".teacher-note,.teacher-notes,.teacher-only,.teacher-panel,.teacher,.lararnotering,.lararstod,[data-teacher-only],[data-teacher-note],#teacher-notes,.source-note,.quiz,.feedback-box,.socrative,.self-test,.sjalvtest,[data-quiz],[data-socrative],[data-assessment],.assessment,.test-questions,script,style,template,iframe,object,embed,form,input,button,select,textarea,nav,a[href*='lararstod'],a[href*='socrative'],[contenteditable]";
    const mathTags=new Set("math mrow mi mn mo mtext mfrac msqrt mroot msup msub msubsup munder mover munderover mspace mfenced mtable mtr mtd mpadded mphantom menclose mstyle semantics annotation mmultiscripts mprescripts none".split(" "));
    const safeMath=(node)=>{function rec(n){if(n.nodeType===3)return n.textContent.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");if(n.nodeType!==1)return "";if(!mathTags.has(n.localName))throw Error("unsupported math element: "+n.localName);const attrs=["display","mathvariant","stretchy","width","height","depth","open","close","separators","accent","accentunder","displaystyle","scriptlevel","notation","linethickness","fence","separator","form","lspace","rspace","minsize","maxsize","largeop","movablelimits","encoding","rowalign","columnalign","rowspan","columnspan","columnspacing","rowspacing","bevelled"].filter(a=>n.hasAttribute(a)).map(a=>" "+a+'="'+n.getAttribute(a).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")+'"').join("");return "<"+n.localName+attrs+">"+Array.from(n.childNodes).map(rec).join("")+"</"+n.localName+">"}return rec(node)};
    const slides=layout==="unit-circle"?Array.from(document.querySelectorAll("#foundation-panel .u-step,#study-panel .study-block")):layout==="harmonics"?Array.from(document.querySelectorAll("body > main,body > details")):Array.from(document.querySelectorAll("section.slide,main .slide,#slides .slide")).filter(s=>!s.parentElement.closest(".slide"));
    return slides.map((slide,i)=>{
     const title=clean(slide.getAttribute("data-title")||slide.querySelector("h1,h2,h3,.page-title,summary")?.textContent||slide.getAttribute("aria-label")||"Bild "+(i+1));
     const id=slide.id||null;
     // Unit-circle workshop: only instructional steps and explanatory panel, not the practice/quick-check bank.
     if(layout==="unit-circle"&&["4","5"].includes(slide.getAttribute("data-u-step")))return {number:i+1,id,title,status:"excluded-practice-transfer"};
     const key=title+" "+(id||"")+" "+clean(slide.querySelector(".eyebrow,.page-head .eyebrow")?.textContent);
     // No teacher attributes or raw JSON/script data ever exported.
     if(assessment.test(key)||hiddenAssessmentId.test(id||""))return {number:i+1,id,title,status:"excluded-assessment-or-activity"};
     const originalText=clean(slide.textContent);
     // A numbered exercise in a worked-example label or an explicitly reproduced
     // exercise/table may be textbook-derived. Keep its locator only until reviewed.
     if(/(?:genomarbetat exempel|räkneexempel)\s*[·:–-]\s*uppgift\s+\d{2,5}|\b(?:ta fram|lös|räkna)\s+uppgift\s+\d{2,5}|\btal i uppgift\s+\d{2,5}/i.test(key+" "+originalText))return {number:i+1,id,title,status:"excluded-textbook-exercise"};
     const clone=slide.cloneNode(true);
     clone.querySelectorAll(teacherSelector).forEach(n=>n.remove());
     if(layout==="unit-circle")clone.querySelectorAll("#u-radian-challenge,#u-final,.u-options,.u-feedback,.feedback,.hint-panel").forEach(n=>n.remove());
     // Conservative block-level screening, including mixed bookwork/exit pages.
     for(const n of Array.from(clone.querySelectorAll("section,article,aside,details,div,ol,ul,p,table,h1,h2,h3,h4")).reverse()){
      const heading=clean(n.matches("h1,h2,h3,h4")?n.textContent:n.querySelector(":scope > h1,:scope > h2,:scope > h3,:scope > h4,:scope > summary,:scope > strong")?.textContent);
      const short=clean(n.textContent);
      if(assessment.test(heading)||(/^(?:p|li|h1|h2|h3|h4)$/i.test(n.tagName)&&assessment.test(short)))n.remove();
     }
     // If any assessment wording remains, quarantine whole slide rather than risk copying mixed material.
     if(assessment.test(clean(clone.textContent)))return {number:i+1,id,title,status:"excluded-mixed-content"};
     const blocks=[],figures=[],mathIssues=[];
     function visit(n){
      if(n.nodeType===3){const t=clean(n.textContent);if(t)blocks.push({type:"text",text:t});return;}
      if(n.nodeType!==1)return;
      if(n.localName==="math"){
       try{
        const arity={mfrac:2,msup:2,msub:2,msubsup:3,mroot:2,mover:2,munder:2,munderover:3};
        for(const m of n.querySelectorAll("*")){
         if(arity[m.localName]!==undefined&&m.children.length!==arity[m.localName])throw Error("invalid "+m.localName);
         if(m.localName==="mmultiscripts"){const children=Array.from(m.children),i=children.findIndex(x=>x.localName==="mprescripts");if(!children.length||(i<0?(children.length-1)%2:(i-1)%2||(children.length-i-1)%2))throw Error("invalid mmultiscripts");}
        }
        if(!clean(n.textContent))throw Error("empty math");
        const value=safeMath(n);
        const parsed=new DOMParser().parseFromString(value,"application/xml");
        if(parsed.querySelector("parsererror")||parsed.documentElement.textContent!==n.textContent)throw Error("math content changed in sanitation");
        // Preserve the difference between a fraction and a binomial coefficient.
        const originalFractions=Array.from(n.querySelectorAll("mfrac")).map(x=>x.getAttribute("linethickness"));
        const copiedFractions=Array.from(parsed.querySelectorAll("mfrac")).map(x=>x.getAttribute("linethickness"));
        if(JSON.stringify(originalFractions)!==JSON.stringify(copiedFractions))throw Error("fraction semantics changed");
        blocks.push({type:"mathml",value});
       }catch(e){mathIssues.push(String(e.message));}
       return;
      }
      if(["svg","img","video","canvas"].includes(n.localName)){
       const label=clean(n.getAttribute("aria-label")||n.getAttribute("alt")||n.querySelector("title")?.textContent||"");
       figures.push({type:n.localName,label,source:clean(n.getAttribute("src")||"")||null});return;
      }
      if(n.matches("[data-formula],[data-formula-inline],[data-integral],[data-fundamental-theorem],[data-bracket]")&&!n.querySelector("math")){
       for(const a of ["data-formula","data-formula-inline","data-integral","data-fundamental-theorem","data-bracket"])if(n.hasAttribute(a))blocks.push({type:"source-formula",name:a,value:n.getAttribute(a)});
       return;
      }
      for(const child of n.childNodes)visit(child);
     }
     visit(clone);
     if(mathIssues.length)return {number:i+1,id,title,status:"quarantined-math",issues:[...new Set(mathIssues)]};
     const size=blocks.reduce((a,b)=>a+(b.text||b.value||"").length,0);
     if(!size)return {number:i+1,id,title,status:"empty"};
     return {number:i+1,id,title,status:"candidate",blocks,figures};
    });
   },layout);
   const candidates=extracted.filter(s=>s.status==="candidate");
   const fingerprints=[...sources].sort().map(p=>({path:p,sha256:hash(fs.readFileSync(p))}));
   if(errors.length||missing.size)console.log("JAFLA_RENDER_DIAGNOSTIC",lesson.path,JSON.stringify({errors,missing:[...missing]}));
   const status=candidates.length?(errors.length||missing.size?"partial-render":"candidate"):"no-candidate";
   records.push({course,lesson:lesson.path,url:lesson.url,title:lesson.title,status,sourceFingerprints:fingerprints,slides:extracted});
   summary.push({path:lesson.path,status,slides:extracted.length,candidates:candidates.length,excluded:extracted.length-candidates.length,math:candidates.reduce((n,s)=>n+s.blocks.filter(b=>b.type==="mathml"||b.type==="source-formula").length,0),figures:candidates.reduce((n,s)=>n+s.figures.length,0),pageErrors:errors.length,missingResources:missing.size,quarantinedMath:extracted.filter(s=>s.status==="quarantined-math").length,excludedTextbook:extracted.filter(s=>s.status==="excluded-textbook-exercise").length,excludedAssessment:extracted.filter(s=>s.status.startsWith("excluded-assessment")||s.status==="excluded-mixed-content"||s.status==="excluded-practice-transfer").length});
  }catch(e){summary.push({path:lesson.path,status:"render-failed",slides:0,candidates:0,excluded:0,math:0,figures:0,pageErrors:errors.length,missingResources:missing.size,reason:String(e.message).split("\n")[0].slice(0,200)});}
  finally{await page.close();}
 }
 }finally{await browser.close();server.close();}
 const counts={lessons:summary.length,withCandidate:summary.filter(r=>r.candidates>0).length,slides:summary.reduce((n,r)=>n+r.slides,0),candidateSlides:summary.reduce((n,r)=>n+r.candidates,0),excludedSlides:summary.reduce((n,r)=>n+r.excluded,0),math:summary.reduce((n,r)=>n+r.math,0),figures:summary.reduce((n,r)=>n+r.figures,0),partialOrFailed:summary.filter(r=>r.status!=="candidate").length,quarantinedMath:summary.reduce((n,r)=>n+(r.quarantinedMath||0),0),excludedTextbook:summary.reduce((n,r)=>n+(r.excludedTextbook||0),0),excludedAssessment:summary.reduce((n,r)=>n+(r.excludedAssessment||0),0)};
 assert.equal(summary.length,lessonPaths.length);
 const out="jafla-corpus-review";fs.mkdirSync(out,{recursive:true});
 // Review artifact ONLY, not published Pages material or an approved AI corpus.
 fs.writeFileSync(out+"/summary.json",JSON.stringify({course,counts,lessons:summary},null,2));
 fs.writeFileSync(out+"/candidates.json",JSON.stringify({schema:1,course,sourceRevision:process.env.GITHUB_SHA||null,review:"unreviewed; never send to model; subject, rights and confidentiality checks pending",records},null,2));
 console.log("JAFLA_CORPUS_SUMMARY "+JSON.stringify({course,...counts}));
 console.log("JAFLA_MATH_REVIEW "+JSON.stringify(records.flatMap(r=>r.slides.filter(s=>s.status==="quarantined-math").map(s=>({path:r.lesson,slide:s.number,title:s.title,issues:s.issues})))));
 console.log("JAFLA_GAPS "+JSON.stringify(summary.filter(r=>r.status!=="candidate").map(r=>[r.path,r.status,r.candidates,r.reason||""])));
 assert.equal(counts.withCandidate,counts.lessons,"At least one registered lesson has no extracted candidate");
 assert.equal(counts.partialOrFailed,0,"Incomplete lesson rendering requires review");
};
review().catch(e=>{console.error(e);process.exit(1)});
