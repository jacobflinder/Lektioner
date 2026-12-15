import fs from "node:fs";import crypto from "node:crypto";import assert from "node:assert/strict";import {execFileSync} from "node:child_process";
import {lessonPattern,forbiddenPath,publicAsset,owner,changedScope,reviewErrors} from "./publication-rules.mjs";
import courseRegistry from "./course-registry.cjs";
const {registry}=courseRegistry;
const root="jafla/kunskap/",read=p=>JSON.parse(fs.readFileSync(p,"utf8"));
const cat=read(root+"catalog.json"),k=read(root+"knowledge.json"),reviews=read(root+"publication-reviews.json"),approval=read(root+"approvals.json");
const hash=b=>crypto.createHash("sha256").update(b).digest("hex");
const git=(...args)=>execFileSync("git",args,{encoding:"utf8",maxBuffer:32*1024*1024});
const current=cat.lessons.map(r=>r.path),files=git("ls-files","-z").split("\0").filter(Boolean);
const unknown=registry.unknownRoots(files);
if(unknown.length){console.error("Oregistrerade kursmappar: "+unknown.join(", ")+". Registrera dem uttryckligen i courses.json före publicering; ingen automatisk AI-anslutning.");process.exit(1);}
for(const r of cat.lessons)assert.ok(registry.lessonPattern.test(r.path)&&registry.byFolder[r.path.split("/")[0]]===r.course,"Course identity mismatch "+r.path);
const digestFile=p=>fs.existsSync(p)&&fs.statSync(p).isFile()?hash(fs.readFileSync(p)):null;
function digestLesson(lesson){
 if(!lessonPattern.test(lesson)||forbiddenPath.test(lesson)||!fs.existsSync(lesson))return null;
 const folder=lesson.slice(0,-"index.html".length);
 const matched=files.filter(p=>p.startsWith(folder)&&publicAsset.test(p)&&!forbiddenPath.test(p)&&(owner(p,current)===lesson||(!owner(p,current)&&!current.includes(lesson)))&&fs.existsSync(p)).sort();
 if(!matched.includes(lesson))matched.push(lesson);
 const dependencies=Object.entries(reviews.shared).filter(([,r])=>r.kind==="content"&&r.affectedLessons?.includes(lesson)).map(([p])=>p);
 return hash(JSON.stringify([...new Set([...matched,...dependencies])].sort().map(p=>[p,digestFile(p)])));
}
if(process.argv[2]==="--inspect"){
 const p=process.argv[3];
 if(!p||(!lessonPattern.test(p)&&!(registry.publicRoot(p)&&/^[a-zA-Z0-9_./-]+$/.test(p)))||p.includes("..")||forbiddenPath.test(p))throw Error("Ogiltig källsökväg");
 console.log(JSON.stringify({path:p,sourceDigest:lessonPattern.test(p)?digestLesson(p):digestFile(p)},null,2));process.exit(0);
}
assert.equal(reviews.schema,1);assert.equal(approval.schema,1);
for(const key of ["lessons","shared","exclusions"])assert.ok(reviews[key]&&typeof reviews[key]==="object"&&!Array.isArray(reviews[key]));
let before=current,changed=[];
const base=process.argv[2];
if(base){
 assert.match(base,/^[0-9a-f]{40}$/,"Base must be exact Git commit");
 const old=JSON.parse(git("show",base+":"+root+"catalog.json"));before=old.lessons.map(r=>r.path);
 changed=git("diff","--name-only","--no-renames","-z",base,"HEAD","--",...registry.courses.map(c=>c.folder),"gemensamt").split("\0").filter(Boolean);
}
const scope=changedScope(changed,before,current);
// A newly registered lesson must be reviewed even if its underlying page was unchanged in this PR.
for(const p of current)if(!before.includes(p)&&!scope.changed.includes(p))scope.changed.push(p);
for(const p of before)if(!current.includes(p)&&!scope.changed.includes(p))scope.changed.push(p);
// Deleted navigation-only pages no longer need a classification.
scope.unregistered=scope.unregistered.filter(p=>fs.existsSync(p));
const digests=Object.fromEntries([...new Set([...scope.changed,...scope.unregistered,...Object.keys(reviews.lessons),...k.cards.map(c=>owner(c.path,current)).filter(Boolean)])].map(p=>[p,digestLesson(p)]));
const sharedDigests=Object.fromEntries([...new Set([...scope.shared,...Object.keys(reviews.shared)])].map(p=>[p,digestFile(p)]));
const errors=reviewErrors({before,after:current,scope,reviews,cards:k.cards,digests,sharedDigests});
for(const c of k.cards)if(registry.byFolder[c.path.split("/")[0]]!==c.course)errors.push("Kortets kurs matchar inte källans kurs: "+c.id);
const approvedIds=[],seen=new Set();
for(const a of approval.cards){
 const c=k.cards.find(c=>c.id===a.id),lesson=c&&owner(c.path,current);
 const fingerprint=c&&hash(JSON.stringify(c));
 if(!c||!lesson||seen.has(a.id)||a.cardDigest!==fingerprint||a.sourceDigest!==digests[lesson]||a.sourceDigest!==reviews.lessons[lesson]?.sourceDigest||reviews.lessons[lesson]?.kind!=="content"||typeof a.teacherDecision!=="string"||a.teacherDecision.trim().length<10){errors.push("Inaktuellt eller obestyrkt AI-godkännande: "+a.id);continue;}
 seen.add(a.id);approvedIds.push(a.id);
}
const report={courses:registry.courses.map(c=>({course:c.id,registered:cat.lessons.filter(l=>l.course===c.id).length,withCards:new Set(k.cards.filter(x=>x.course===c.id).map(x=>owner(x.path,current)).filter(Boolean)).size,approvedCards:k.cards.filter(x=>x.course===c.id&&approvedIds.includes(x.id)).length})),added:current.filter(p=>!before.includes(p)),removed:before.filter(p=>!current.includes(p)),changed:scope.changed,errors:errors.length};
if(process.env.GITHUB_STEP_SUMMARY){fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,"## Jafla – kunskapssynk\n\n| Kurs | Registrerade lektioner | Med kort | Versionsgodkända kort |\n|---|---:|---:|---:|\n"+report.courses.map(c=>`| ${c.course} | ${c.registered} | ${c.withCards} | ${c.approvedCards} |`).join("\n")+"\n\nNya: "+report.added.length+" · Borttagna: "+report.removed.length+" · Ändrade: "+report.changed.length+" · Granskningsfel: "+report.errors+"\n");}
if(errors.length){console.error(errors.join("\n"));process.exit(1);}
console.log(JSON.stringify({status:"PASS",checkedLessonChanges:scope.changed.length,checkedSharedChanges:scope.shared.length,checkedNavigationChanges:scope.unregistered.length,reviewedLessons:Object.keys(reviews.lessons).length,approvedCardIds:approvedIds},null,2));
// This is a prepublication check, not authorization for a deployed backend.
