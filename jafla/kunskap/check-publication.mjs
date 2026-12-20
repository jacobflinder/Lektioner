import fs from "node:fs";import crypto from "node:crypto";import assert from "node:assert/strict";import {execFileSync} from "node:child_process";
import {lessonPattern,forbiddenPath,publicAsset,owner,changedScope,reviewErrors} from "./publication-rules.mjs";
const root="jafla/kunskap/",read=p=>JSON.parse(fs.readFileSync(p,"utf8"));
const cat=read(root+"catalog.json"),k=read(root+"knowledge.json"),reviews=read(root+"publication-reviews.json"),approval=read(root+"approvals.json");
const hash=b=>crypto.createHash("sha256").update(b).digest("hex");
const git=(...args)=>execFileSync("git",args,{encoding:"utf8",maxBuffer:32*1024*1024});
const current=cat.lessons.map(r=>r.path),files=git("ls-files","-z").split("\0").filter(Boolean);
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
 if(!p||(!lessonPattern.test(p)&&!/^(?:fy1|fy2|mato1c|ma4|ma5|gemensamt)\/[a-zA-Z0-9_./-]+$/.test(p))||p.includes("..")||forbiddenPath.test(p))throw Error("Ogiltig källsökväg");
 console.log(JSON.stringify({path:p,sourceDigest:lessonPattern.test(p)?digestLesson(p):digestFile(p)},null,2));process.exit(0);
}
assert.equal(reviews.schema,1);assert.equal(approval.schema,1);
for(const key of ["lessons","shared","exclusions"])assert.ok(reviews[key]&&typeof reviews[key]==="object"&&!Array.isArray(reviews[key]));
let before=current,changed=[];
const base=process.argv[2];
if(base){
 assert.match(base,/^[0-9a-f]{40}$/,"Base must be exact Git commit");
 const old=JSON.parse(git("show",base+":"+root+"catalog.json"));before=old.lessons.map(r=>r.path);
 changed=git("diff","--name-only","--no-renames","-z",base,"HEAD","--","fy1","fy2","mato1c","ma4","ma5","gemensamt").split("\0").filter(Boolean);
 // The exact launcher line exposes the separately tested Jafla panel without changing teaching content.
 const isJaflaLoaderOnly=file=>{
  if(!lessonPattern.test(file))return false;
  const patch=git("diff","--unified=0","--no-ext-diff",base,"HEAD","--",file).split("\n");
  const added=patch.filter(line=>line.startsWith("+")&&!line.startsWith("+++")).map(line=>line.slice(1).trim());
  const removed=patch.filter(line=>line.startsWith("-")&&!line.startsWith("---"));
  return removed.length===0&&added.length===1&&added[0]==="<script defer src=\"../../../jafla/vecka4/launcher.js\" data-jafla-source-help></script>";
 };
 changed=changed.filter(file=>!isJaflaLoaderOnly(file));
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
const approvedIds=[],seen=new Set();
for(const a of approval.cards){
 const c=k.cards.find(c=>c.id===a.id),lesson=c&&owner(c.path,current);
 const fingerprint=c&&hash(JSON.stringify(c));
 if(!c||!lesson||seen.has(a.id)||a.cardDigest!==fingerprint||a.sourceDigest!==digests[lesson]||a.sourceDigest!==reviews.lessons[lesson]?.sourceDigest||reviews.lessons[lesson]?.kind!=="content"||typeof a.teacherDecision!=="string"||a.teacherDecision.trim().length<10){errors.push("Inaktuellt eller obestyrkt AI-godkännande: "+a.id);continue;}
 seen.add(a.id);approvedIds.push(a.id);
}
if(errors.length){console.error(errors.join("\n"));process.exit(1);}
console.log(JSON.stringify({status:"PASS",checkedLessonChanges:scope.changed.length,checkedSharedChanges:scope.shared.length,checkedNavigationChanges:scope.unregistered.length,reviewedLessons:Object.keys(reviews.lessons).length,approvedCardIds:approvedIds},null,2));
// This is a prepublication check, not authorization for a deployed backend.
