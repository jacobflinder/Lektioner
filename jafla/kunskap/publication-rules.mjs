// Pure policy helpers; no network or access to protected materials.
import courseRegistry from "./course-registry.cjs";
export const lessonPattern=courseRegistry.registry.lessonPattern;
export const forbiddenPath=/(?:^|\/)[^/]*(?:prov|veckokoll|andra-chansen|tredje-chansen|facit|bedom|diagnos|lararstod|lararversion|np-uppgift)[^/]*\//i;
export const publicAsset=/\.(?:html?|js|mjs|cjs|css|json|svg|png|jpe?g|webp|gif|avif|mp4|webm|woff2?|wasm)$/i;
export function owner(file,lessons){return [...lessons].filter(p=>file.startsWith(p.slice(0,-"index.html".length))).sort((a,b)=>b.length-a.length)[0]||null;}
export function changedScope(files,before,after,registry=courseRegistry.registry){
 const all=[...new Set([...before,...after])];
 const changed=new Set(),unregistered=new Set(),shared=new Set();
 for(const file of files){
  if(forbiddenPath.test(file)||!publicAsset.test(file))continue;
  if(registry.lessonPattern.test(file)&&!all.includes(file)){unregistered.add(file);continue;}
  const lesson=owner(file,all);
  if(lesson){changed.add(lesson);continue}
  if(registry.lessonPattern.test(file)){unregistered.add(file);continue}
  if(registry.sharedPattern.test(file)&&!file.endsWith("/index.html"))shared.add(file);
 }
 return {changed:[...changed].sort(),unregistered:[...unregistered].sort(),shared:[...shared].sort()};
}
export function reviewErrors({before,after,scope,reviews,cards,digests,sharedDigests}){
 const errors=[],old=new Set(before),current=new Set(after),byId=new Map(cards.map(c=>[c.id,c]));
 const note=r=>typeof r?.note==="string"&&r.note.trim().length>=20;
 const sourceCards=lesson=>cards.filter(c=>owner(c.path,after)===lesson).map(c=>c.id).sort();
 function checkLesson(lesson,required){
  if(!current.has(lesson)){
   if(reviews.lessons[lesson])errors.push("Ta bort granskningspost för borttagen lektion: "+lesson);
   return;
  }
  const r=reviews.lessons[lesson];
  if(!r){if(required)errors.push("Saknar Jafla-granskningspost: "+lesson);return;}
  if(r.sourceDigest!==digests[lesson]||!note(r))errors.push("Inaktuell eller ofullständig granskning: "+lesson);
  if(!["content","technical-only"].includes(r.kind))errors.push("Okänd granskningstyp: "+lesson);
  if(!old.has(lesson)&&r.kind!=="content")errors.push("Ny lektion kräver innehållskort: "+lesson);
  const ids=sourceCards(lesson);
  if(!Array.isArray(r.cardIds)||JSON.stringify([...new Set(r.cardIds)].sort())!==JSON.stringify(ids))errors.push("Kortlistan matchar inte lektionen: "+lesson);
  if(r.kind==="content"&&(!ids.length||typeof r.coverage!=="string"||r.coverage.trim().length<20))errors.push("Innehållsgranskning kräver kort och täckningskarta: "+lesson);
 }
 for(const lesson of new Set([...scope.changed,...Object.keys(reviews.lessons)]))checkLesson(lesson,scope.changed.includes(lesson));
 for(const lesson of scope.unregistered){
  const r=reviews.exclusions[lesson];
  if(!r||r.kind!=="navigation-only"||r.sourceDigest!==digests[lesson]||!note(r))errors.push("Ny/ändrad kapiteladress måste registreras som lektion eller uttryckligen klassas som navigation: "+lesson);
 }
 for(const file of new Set([...scope.shared,...Object.keys(reviews.shared)])){
  const r=reviews.shared[file];
  if(!r||r.sourceDigest!==sharedDigests[file]||!note(r)||!["technical-only","content"].includes(r.kind)){errors.push("Saknar aktuell påverkansgranskning för delad resurs: "+file);continue;}
  if(r.kind==="content"){
   if(!Array.isArray(r.affectedLessons)||!r.affectedLessons.length)errors.push("Ange berörda lektioner för innehållsändrad delad resurs: "+file);
   else for(const lesson of r.affectedLessons){
    if(reviews.lessons[lesson]?.kind!=="content"||!current.has(lesson))errors.push("Berörd lektion saknar innehållsgranskning: "+lesson);
    else checkLesson(lesson,true);
   }
  }
 }
 for(const c of cards)if(forbiddenPath.test(c.path)||!owner(c.path,after))errors.push("Kort utan tillåten registrerad lektion: "+c.id);
 return [...new Set(errors)];
}
