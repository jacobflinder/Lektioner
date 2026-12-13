import fs from "node:fs";import crypto from "node:crypto";import assert from "node:assert/strict";
const courses={"fy1":"Fy1","fy2":"Fy2","mato1c":"Ma3c","ma4":"Ma4","ma5":"Ma5"};
const paths=["granskning/fokuslage-register.md","fy1/planering/index.html","fy2/planering/index.html","mato1c/planering/index.html","ma4/planering/index.html","ma5/planering/index.html"];
function buildCatalog(docs,courses,commit){
 const decode=s=>s.replace(/<[^>]*>/g," ").replace(/&shy;/g,"").replace(/&(?:nbsp|#160);/g," ").replace(/&amp;/g,"&").replace(/&ndash;/g,"–").replace(/&mdash;/g,"—").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g," ").trim();
 const attr=(s,k)=>s.match(new RegExp("\\b"+k+'=["\\\']([^"\\\']+)["\\\']',"i"))?.[1]||"";
 const reg="granskning/fokuslage-register.md";
 const pathPattern=/^(fy1|fy2|mato1c|ma4|ma5)\/kapitel-\d+\/(?:[a-z0-9][a-z0-9-]*\/)+index\.html$/;
 const sensitivePath=/(?:^|\/)[^/]*(?:prov|veckokoll|andra-chansen|tredje-chansen|facit|bedom|diagnos|lararstod|lararversion|np-uppgift)[^/]*\//i;
 const sensitiveTitle=/provfråg|provfacit|bedömningsmatris|diagnosfacit|lärarstöd|lärarversion|skyddad|hemlig/i;
 const records=new Map(),events=[],excluded=new Set();
 const registerPaths=new Set([...docs[reg].html.matchAll(/^\|[^|\n]*\|\s*\[([^\]]+)\]\(\.\.\/([^)\s]+)\)/gm)].map(m=>m[2]).filter(p=>pathPattern.test(p)));
 for(const p of registerPaths){if(sensitivePath.test(p)){excluded.add(p);continue;}let name=p.replace(/\/index\.html$/,"").split("/").slice(2).join(" · ").replace(/-/g," ");records.set(p,{kind:"lesson",course:courses[p.split("/")[0]],title:name[0].toUpperCase()+name.slice(1),titleStatus:"filnamn/sökord",path:p,url:p.replace(/index\.html$/,""),source:reg});}
 function normalized(h,p){
  if(!h||/^[a-z]+:|^\/|\\|[?%]/i.test(h))return null;
  let raw=h.split("#")[0];if(!raw)return null;const arr=p.split("/").slice(0,-1);
  for(const s of raw.split("/")){if(s===".."){if(!arr.length)return null;arr.pop();}else if(s&&s!==".")arr.push(s)}
  let dest=arr.join("/");if(!dest.endsWith(".html"))dest+="/index.html";return dest;
 }
 function addTitle(p,title,source){
  if(!records.has(p)||!title||title.length>150||sensitiveTitle.test(title)||/^(öppna|visa|läs mer|gå till)/i.test(title))return;
  const r=records.get(p);r.title=title;r.titleStatus="planering";r.source=source;
 }
 function links(html,p,title){
  for(const a of html.matchAll(/<a\b([^>]*?)>([\s\S]*?)<\/a>/gi)){let name=decode(a[2]);if(/^(öppna|visa|läs mer|gå till)/i.test(name)||!name)name=title;addTitle(normalized(attr(a[1],"href"),p),name,p);}
 }
 for(const [p,{html}] of Object.entries(docs)){
  if(p===reg)continue;const c=p.split("/")[0];
  const base=p.replace(/index\.html$/,"");
  if(c!=="ma4"){
   for(const m of html.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/gi)){
    const title=decode(m[2].match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i)?.[1]||"");
    const id=attr(m[1],"id"),d=attr(m[1],"data-date")||m[2].match(/<time\b[^>]*datetime="(\d{4}-\d\d-\d\d)"/)?.[1]||"";
    const date=/^\d{4}-\d\d-\d\d$/.test(d)?d:null,week=id.match(/^pass-(\d{4})-(\d{1,2})-/);
    if(!title||title.length>150||sensitiveTitle.test(title))continue;
    const assessment=/^(?:\d+[.:]?\s*)?(?:prov\b|veckokoll\b|andra chansen\b|tredje chansen\b|terminskoll\b|parprov\b)/i.test(title);
    if(date||week)events.push({kind:"plan",course:courses[c],title,date,week:week?`${week[1]}-W${week[2].padStart(2,"0")}`:null,assessment,url:base+(week?"#"+id:""),source:p});
    if(!assessment)for(const block of m[2].matchAll(/<div\b[^>]*class="[^"]*\blinks\b[^"]*"[^>]*>([\s\S]*?)<\/div>/g))links(block[1],p,title);
   }
  }else{
   for(const w of html.matchAll(/<section\b([^>]*class="[^"]*\bweek\b[^"]*"[^>]*)>([\s\S]*?)<\/section>/g)){
    const wid=attr(w[1],"aria-labelledby");if(!/^v\d{1,2}$/.test(wid))continue;
    for(const m of w[2].matchAll(/<li\b([^>]*)>\s*<span class="day">([\s\S]*?)<\/span>\s*<div class="topic">\s*<strong>([\s\S]*?)<\/strong>/g)){
     const title=decode(m[3]);if(!title||title.length>150||sensitiveTitle.test(title))continue;
     const date=m[2].match(/datetime="(\d{4}-\d\d-\d\d)"/)?.[1]||null;
     const day=decode(m[2]);const assessment=/^(?:prov\b|veckokoll\b|terminskoll\b|andra chansen\b|parprov\b)/i.test(title);
     events.push({kind:"plan",course:courses[c],title,date,week:wid.slice(1),day,assessment,url:base+"#"+wid,source:p});
     if(!assessment)links(m[3],p,title);
    }
   }
  }
 }
 return {schema:1,sourceCommit:commit,scope:"Navigation metadata from technical register and five plans; no lesson or assessment bodies.",sources:Object.fromEntries(Object.entries(docs).map(([p,d])=>[p,d.sha])),registerCount:registerPaths.size,excludedAssessmentPaths:excluded.size,lessons:[...records.values()].sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0),planning:events};
}
const docs=Object.fromEntries(paths.map(p=>{const bytes=fs.readFileSync(p);return [p,{html:bytes.toString("utf8"),sha:crypto.createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex")}]}));
const baseline=JSON.parse(fs.readFileSync("jafla/kunskap/catalog.json","utf8"));
const current=buildCatalog(docs,courses,baseline.sourceCommit);
if(process.argv.includes("--write")){fs.writeFileSync("jafla/kunskap/catalog.json",JSON.stringify(current,null,2)+"\n");console.log("Catalog regenerated; review metadata changes and update source revision before commit.");}
else{assert.deepEqual(current,baseline,"Catalog stale: regenerate and review. Do not silently use changed sources.");}
for(const r of current.lessons){assert.ok(fs.existsSync(r.path),"Missing lesson "+r.path)}
const knowledge=JSON.parse(fs.readFileSync("jafla/kunskap/knowledge.json","utf8"));
for(const c of knowledge.cards){const bytes=fs.readFileSync(c.path);const sha=crypto.createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");assert.equal(sha,c.blob,"Reviewed content changed: re-review "+c.id);if(c.anchor)assert.ok(fs.readFileSync(c.path,"utf8").includes('id="'+c.anchor+'"'),"Missing source anchor "+c.id);}
console.log("PASS catalog "+current.lessons.length+" lessons, "+current.planning.length+" planning headings, "+knowledge.cards.length+" source-pinned cards");

// Verify exact MathML fragments and explicit slide coverage against unchanged public source.
// Some Fy2 lessons serialize HTML slides as a JSON array in JS. Verify the exact
// decoded fragment against the pinned source page, never flattened text or eval.
const jsonSlideSources=new Set([
 "fy2/kapitel-3/spolar-och-solenoider/content.js",
 "fy2/kapitel-3/laddade-partiklar/index.html",
 "fy2/kapitel-3/jordens-magnetfalt/index.html",
 "fy2/kapitel-3/induktion/index.html"
]);
const decodedSlideCache=new Map();
function readJsonSlides(path,raw){
 if(!jsonSlideSources.has(path))return [];
 if(decodedSlideCache.has(path))return decodedSlideCache.get(path);
 const marker="const pages=";
 const start=raw.indexOf(marker)+marker.length;
 assert.ok(start>=marker.length&&raw[start]==="[","Missing JSON slide source "+path);
 let depth=0,quoted=false,escaped=false,end=-1;
 for(let i=start;i<raw.length;i++){
  const c=raw[i];
  if(quoted){
   if(escaped)escaped=false;
   else if(c==="\\")escaped=true;
   else if(c==='"')quoted=false;
  }else if(c==='"')quoted=true;
  else if(c==="[")depth++;
  else if(c==="]"&&--depth===0){end=i+1;break;}
 }
 assert.ok(end>start,"Unterminated JSON slide array "+path);
 const pages=JSON.parse(raw.slice(start,end));
 assert.ok(Array.isArray(pages)&&pages.every(p=>Array.isArray(p)&&p.length===2&&p.every(v=>typeof v==="string")),"Unexpected JSON slide format "+path);
 const html=pages.map(p=>p[1]);decodedSlideCache.set(path,html);return html;
}
function exactSourceMath(path,raw,m){
 if(raw.includes(m))return true;
 return readJsonSlides(path,raw).some(html=>html.includes(m));
}
for(const c of knowledge.cards){const raw=fs.readFileSync(c.path,"utf8");for(const m of [...(c.theoremMath?[c.theoremMath]:[]),...(c.motivationMath||[]),...(c.workedMath||[])])assert.ok(exactSourceMath(c.path,raw,m),"Non-exact math source "+c.id);}
// Negative regression: a modified fragment must not pass even for decoded pages.
for(const c of knowledge.cards.filter(c=>jsonSlideSources.has(c.path)&&c.workedMath?.length)){
 const raw=fs.readFileSync(c.path,"utf8"),m=c.workedMath[0];
 assert.ok(!exactSourceMath(c.path,raw,m.replace("</math>","<mi>JAFLA_INVALID_TEST</mi></math>")),"Non-exact decoded math accepted "+c.id);
}
assert.equal(knowledge.coverage.sections.length,12);for(const section of knowledge.coverage.sections)assert.ok(section.cardIds.length,"Missing pilot slide "+section.title);

if(knowledge.integralBackfill){
 const ids=new Set(knowledge.cards.map(c=>c.id));assert.equal(ids.size,knowledge.cards.length,"Duplicate card id");
 for(const lesson of knowledge.integralBackfill.lessons){
  const raw=fs.readFileSync(lesson.path,"utf8");
  const actual=[...raw.matchAll(/<section\b((?:"[^"]*"|'[^']*'|[^'">])*)>([\s\S]*?)<\/section>/g)].filter(m=>/\bclass="[^"]*\bslide\b/.test(m[1])).map(m=>m[1].match(/\bdata-title="([^"]+)"/)?.[1]||m[1].match(/\bid="([^"]+)"/)?.[1]);
  assert.deepEqual(lesson.sections.map(s=>s.slide),actual,"Slide map stale "+lesson.path);
  for(const s of lesson.sections)for(const id of s.cardIds)assert.ok(ids.has(id),"Unknown card "+id);
 }
 for(const c of knowledge.cards)for(const form of c.sourceFormulae||[]){
  assert.match(form.type,/^(formula(?:-inline)?|integral|fundamental-theorem|bracket)$/);
  assert.ok(fs.readFileSync(c.path,"utf8").includes('data-'+form.type+'="'+form.value+'"'),"Non-exact dynamic formula "+c.id);
 }
 console.log("PASS integral backfill source formulas and slide map");
}

if(knowledge.fy1Chapter3Backfill){for(const l of knowledge.fy1Chapter3Backfill.lessons){const raw=fs.readFileSync(l.path,"utf8");for(const m of l.locations){assert.ok(raw.includes(m.title),"Missing motion source location "+m.title);for(const id of m.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped motion card "+id);}}console.log("PASS motion source locations");}

if(knowledge.fy1Chapter4Backfill){for(const l of knowledge.fy1Chapter4Backfill.lessons){const raw=fs.readFileSync(l.path,"utf8");for(const m of l.locations){assert.ok(raw.includes(m.title),"Missing force source location "+m.title);for(const id of m.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped force card "+id);}}console.log("PASS force source locations");}

if(knowledge.fy1Chapter4Backfill){
 const expected=current.lessons.filter(l=>l.path.startsWith("fy1/kapitel-4/")).map(l=>l.path);
 const actual=knowledge.fy1Chapter4Backfill.lessons.map(l=>l.path.replace(/[^/]+\.js$/,"index.html"));
 assert.deepEqual([...actual].sort(),[...expected].sort(),"Force chapter source map does not match registered lessons");
 for(const l of knowledge.fy1Chapter4Backfill.lessons)for(const id of l.bookCards||[])assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped force book card "+id);
}

if(knowledge.fy1Chapter5Backfill){for(const l of knowledge.fy1Chapter5Backfill.lessons){assert.ok(current.lessons.some(p=>p.path===l.path.replace(/[^/]+\.js$/,"index.html")),"Unregistered energy lesson "+l.path);const raw=fs.readFileSync(l.path,"utf8");for(const m of l.locations){assert.ok(raw.includes(m.title),"Missing energy source location "+m.title);for(const id of m.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped energy card "+id);}for(const id of l.bookCards||[])assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped energy book card "+id);}}

if(knowledge.fy1Chapter5Backfill){assert.deepEqual(knowledge.fy1Chapter5Backfill.lessons.map(l=>l.path.replace(/[^/]+\.js$/,"index.html")).sort(),current.lessons.filter(l=>l.path.startsWith("fy1/kapitel-5/")).map(l=>l.path).sort());for(const issue of knowledge.fy1Chapter5Backfill.sourceIssues)assert.ok(knowledge.fy1Chapter5Backfill.lessons.some(l=>l.path===issue.path&&l.blob===issue.blob),"Unmapped source issue");}

for(const ch of [6,7]){const backfill=knowledge["fy1Chapter"+ch+"Backfill"];if(!backfill)continue;
 assert.deepEqual(backfill.lessons.map(l=>l.path.replace(/[^/]+\.js$/,"index.html")).sort(),current.lessons.filter(l=>l.path.startsWith("fy1/kapitel-"+ch+"/")).map(l=>l.path).sort());
 for(const l of backfill.lessons){const raw=fs.readFileSync(l.path,"utf8");for(const m of l.locations){assert.ok(raw.includes(m.title),"Missing thermal source location "+m.title);for(const id of m.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped thermal card "+id);}for(const id of l.bookCards||[])assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped thermal book card "+id);}
}


for(const ch of [8,9]){
 const b=knowledge["fy1Chapter"+ch+"Backfill"];if(!b)continue;
 const lessonPath=p=>p.replace(/[^/]+\.js$/,"index.html");
 assert.deepEqual(b.lessons.map(l=>lessonPath(l.path)).sort(),current.lessons.filter(l=>l.path.startsWith("fy1/kapitel-"+ch+"/")).map(l=>l.path).sort());
 for(const l of [...b.lessons,...(b.supplements||[])]){
  const raw=fs.readFileSync(l.path,"utf8");
  const bytes=fs.readFileSync(l.path);
  assert.equal(crypto.createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),l.blob);
  for(const m of l.locations){assert.ok(raw.includes(m.title),"Missing source location "+m.title);for(const id of m.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped card "+id);}
  if(ch===8){const data=JSON.parse(raw.match(/<script[^>]*id="lesson-data"[^>]*>([\s\S]*?)<\/script>/)[1]);assert.deepEqual(l.locations.map(m=>m.title),data.pages.map(page=>page.title),"Electric lesson page map stale "+l.path);}
 }
}


if(knowledge.fy2Backfill){
 for(const l of knowledge.fy2Backfill.lessons){
  const bytes=fs.readFileSync(l.path),raw=bytes.toString("utf8");assert.equal(crypto.createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),l.blob);
  for(const m of l.locations){assert.ok(raw.includes(m.title),"Missing Fy2 location "+m.title);for(const id of m.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped Fy2 card "+id);}
 }
 assert.ok(current.lessons.filter(l=>l.course==="Fy2").every(l=>knowledge.cards.some(c=>c.course==="Fy2"&&c.path.startsWith(l.path.replace(/index\.html$/,"")))),"Missing registered Fy2 lesson");
}

for(const ch of [1,2,3,4]){
 const b=knowledge["ma3cChapter"+ch+"Backfill"];if(!b)continue;
 const existingIntegralPaths=new Set([...((knowledge.integralBackfill?.lessons)||[]).map(l=>l.path),...knowledge.cards.filter(c=>c.course==="Ma3c"&&!c.id.startsWith("ma3c-extrema-")&&c.path.startsWith("mato1c/kapitel-3/")).map(c=>c.path)]);
 assert.deepEqual(b.lessons.map(l=>l.path).sort(),current.lessons.filter(l=>l.path.startsWith("mato1c/kapitel-"+ch+"/")&&(ch!==3||!existingIntegralPaths.has(l.path))).map(l=>l.path).sort());
 for(const l of b.lessons){const raw=fs.readFileSync(l.path,"utf8");const plain=raw.replace(/<[^>]+>/g," ").replace(/\s+/g," ");for(const m of l.locations){assert.ok(raw.includes(m.title)||plain.includes(m.title),"Missing Ma3c source location "+m.title);for(const id of m.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped Ma3c card "+id);}}
 console.log("PASS Ma3c chapter "+ch+" source locations and address coverage");
}

if(knowledge.ma3cChapter4Backfill){assert.ok(current.lessons.filter(l=>l.course==="Ma3c").every(l=>knowledge.cards.some(c=>c.course==="Ma3c"&&c.path.startsWith(l.path.replace(/index\.html$/,"")))),"Missing registered Ma3c lesson");}

if(knowledge.ma4Chapter1Backfill){
 const b=knowledge.ma4Chapter1Backfill;
 assert.deepEqual(b.lessons.map(l=>l.path).sort(),current.lessons.filter(l=>l.path.startsWith("ma4/kapitel-1/")).map(l=>l.path).sort());
 for(const l of b.lessons){const raw=fs.readFileSync(l.path,"utf8");const plain=raw.replace(/<[^>]+>/g," ").replace(/\s+/g," ");for(const m of l.locations){assert.ok(raw.includes(m.title)||plain.includes(m.title),"Missing Ma4 source location "+m.title);for(const id of m.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped Ma4 card "+id);}}
 console.log("PASS Ma4 chapter 1 source locations and address coverage");
}

if(knowledge.ma4Chapter2Backfill){
 const b=knowledge.ma4Chapter2Backfill;
 assert.deepEqual(b.lessons.map(l=>l.path).sort(),current.lessons.filter(l=>l.path.startsWith("ma4/kapitel-2/")).map(l=>l.path).sort());
 for(const l of b.lessons){
  const raw=fs.readFileSync(l.path,"utf8"),plain=raw.replace(/<[^>]+>/g," ").replace(/\s+/g," ");
  assert.equal(crypto.createHash("sha1").update("blob "+Buffer.byteLength(raw)+"\0").update(raw).digest("hex"),l.blob);
  for(const m of l.locations){assert.ok(raw.includes(m.title)||plain.includes(m.title),"Missing Ma4 source location "+m.title);for(const id of m.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped Ma4 card "+id);}
  for(const m of l.exclusions){assert.ok(raw.includes(m.title)||plain.includes(m.title),"Missing excluded source location "+m.title);}
  const slides=[...raw.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/g)].filter(m=>/\bclass="[^"]*\bslide\b/.test(m[1]));
  assert.equal(l.locations.length+l.exclusions.length,slides.length,"Incomplete slide disposition "+l.path);
  assert.ok(l.exclusions.every(m=>/Individuell övning eller målåterkoppling/.test(m.reason)));
 }
 console.log("PASS Ma4 chapter 2 source locations, address coverage and excluded individual exercises");
}

if(knowledge.ma4Chapter3Backfill){
 const b=knowledge.ma4Chapter3Backfill;
 assert.deepEqual(b.lessons.map(l=>l.path).sort(),current.lessons.filter(l=>l.path.startsWith("ma4/kapitel-3/")).map(l=>l.path).sort());
 for(const l of b.lessons){
  const raw=fs.readFileSync(l.path,"utf8"),plain=raw.replace(/<[^>]+>/g," ").replace(/\s+/g," ");
  assert.equal(crypto.createHash("sha1").update("blob "+Buffer.byteLength(raw)+"\0").update(raw).digest("hex"),l.blob);
  for(const m of l.locations){assert.ok(raw.includes(m.title)||plain.includes(m.title),"Missing Ma4 source location "+m.title);for(const id of m.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped Ma4 card "+id);}
  for(const m of l.exclusions){assert.ok(raw.includes(m.title)||plain.includes(m.title),"Missing excluded source location "+m.title);}
  const slides=[...raw.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/g)].filter(m=>/\bclass="[^"]*\bslide\b/.test(m[1]));
  assert.equal(l.locations.length+l.exclusions.length,slides.length,"Incomplete slide disposition "+l.path);
 }
 console.log("PASS Ma4 chapter 3 source locations and address coverage");
}

if(knowledge.ma4Chapter4Backfill){
 const b=knowledge.ma4Chapter4Backfill;
 for(const l of b.lessons){const raw=fs.readFileSync(l.path,"utf8"),plain=raw.replace(/<[^>]+>/g," ").replace(/\s+/g," ");assert.equal(crypto.createHash("sha1").update("blob "+Buffer.byteLength(raw)+"\0").update(raw).digest("hex"),l.blob);for(const m of [...l.locations,...l.exclusions])assert.ok(raw.includes(m.title)||plain.includes(m.title),"Missing Ma4 complex source location "+m.title);for(const m of l.locations)for(const id of m.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped card "+id);assert.equal(l.locations.length+l.exclusions.length,[...raw.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/g)].filter(m=>/\bclass="[^"]*\bslide\b/.test(m[1])).length);}
 assert.ok(current.lessons.filter(l=>l.course==="Ma4").every(l=>knowledge.cards.some(c=>c.course==="Ma4"&&c.path.startsWith(l.path.replace(/index\.html$/,"")))),"Missing registered Ma4 lesson");
 console.log("PASS Ma4 chapter 4 source locations and complete Ma4 address coverage");
}

for(const key of ["ma5Chapter1Backfill","ma5Chapter2Backfill","ma5Chapter34Backfill"]){const b=knowledge[key];if(!b)continue;for(const l of b.lessons){const raw=fs.readFileSync(l.path,"utf8");assert.equal(crypto.createHash("sha1").update("blob "+Buffer.byteLength(raw)+"\0").update(raw).digest("hex"),l.blob);const slides=[...raw.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/g)].filter(m=>/\bclass="[^"]*\bslide\b/.test(m[1]));assert.equal(l.locations.length+l.exclusions.length,slides.length);for(const m of [...l.locations,...l.exclusions]){assert.ok(slides[m.slide-1][1].includes('id="'+m.anchor+'"'),"Stale slide "+l.path+"#"+m.anchor);}for(const m of l.locations)for(const id of m.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),"Unmapped card "+id);}}
if(knowledge.ma5Chapter34Backfill){assert.ok(current.lessons.every(l=>knowledge.cards.some(c=>c.course===l.course&&c.path.startsWith(l.path.replace(/index\.html$/,"")))),"Missing registered lesson");assert.equal(new Set(knowledge.cards.map(c=>c.id)).size,knowledge.cards.length);console.log("PASS complete five-course address coverage, unique cards and Ma5 source maps");}

for(const l of knowledge.ma4Chapter4Backfill?.lessons||[]){
 for(const src of l.supplementarySources||[]){
  const raw=fs.readFileSync(src.path,"utf8");
  assert.equal(crypto.createHash("sha1").update("blob "+Buffer.byteLength(raw)+"\0").update(raw).digest("hex"),src.blob,"Changed Ma4 supplementary solution source");
  for(const loc of src.locations)assert.ok(raw.includes(loc),"Missing supplementary source location "+loc);
  for(const id of src.cardIds)assert.ok(knowledge.cards.some(c=>c.id===id&&c.path===l.path),"Unmapped supplementary card "+id);
 }
}


// Version-bind supplementary sources used by earlier pilot cards.
for(const c of knowledge.cards){
 for(const src of c.supplementarySources||[]){
  assert.equal(src.path.slice(0,src.path.lastIndexOf("/")+1),c.path.slice(0,c.path.lastIndexOf("/")+1),"Supplementary source outside lesson "+c.id);
  const bytes=fs.readFileSync(src.path),raw=bytes.toString("utf8");
  assert.equal(crypto.createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),src.blob,"Changed supplementary pilot source "+c.id);
  for(const loc of src.locations)assert.ok(raw.includes(loc),"Missing supplementary pilot source location "+loc);
 }
}
