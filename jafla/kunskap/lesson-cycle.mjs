// Read-only per-lesson pre/post teaching report. Never creates an approval.
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {resolve} from "node:path";
import {owner} from "./publication-rules.mjs";
const hash=x=>createHash("sha256").update(JSON.stringify(x)).digest("hex");
const sha=x=>typeof x==="string"&&/^[a-f0-9]{40}$/.test(x);
export function compareLesson({packet,previous=null}){
 if(packet?.kind!=="jafla-review-packet-v1"||!sha(packet.revision)||packet.readOnly!==true||packet.lessons?.length!==1)throw Error("Exact single-lesson review packet required");
 const lesson=packet.lessons[0];
 if(packet.selection!==lesson.path||!Array.isArray(lesson.cards)||!lesson.cards.every(c=>c.content&&hash(c.content)===c.cardDigest))throw Error("Full single-lesson card contents required");
 if(previous!==null&&(!sha(previous.revision)||previous.path!==lesson.path||!Array.isArray(previous.cards)))throw Error("Previous revision must identify the same lesson");
 const before=new Map((previous?.cards??[]).map(c=>[c.id,c]));
 const sourceChanged=previous===null?null:previous.sourceDigest!==lesson.sourceDigest;
 const cards=lesson.cards.map(c=>{
  const old=before.get(c.id);
  return {id:c.id,title:c.title,change:previous===null?"preparation":!old?"added":old.cardDigest===c.cardDigest?"unchanged":"changed",previousApproved:old?.approved??null,currentApproved:c.approved===true,cardDigest:c.cardDigest,
   requiresDecision:c.approved!==true,sourceChanged};
 });
 const ids=new Set(cards.map(c=>c.id));
 const removed=previous===null?[]:previous.cards.filter(c=>!ids.has(c.id)).map(c=>({id:c.id,title:c.title,previousApproved:c.approved}));
 return {kind:"jafla-lesson-cycle-v1",readOnly:true,phase:previous===null?"preparation":"after-teaching",revision:packet.revision,previousRevision:previous?.revision??null,lesson:lesson.path,sourceDigest:lesson.sourceDigest,sourceChanged,cards,removed,
  decisionTargets:cards.filter(c=>c.requiresDecision).map(c=>({id:c.id,cardDigest:c.cardDigest,sourceDigest:lesson.sourceDigest})),
  openChecks:lesson.openChecks,readyForStudentOperation:false,
  note:"Granskningsunderlag, inte lärarattest eller driftsgodkännande. Bevara giltiga oförändrade attester. Nya versioner kräver uttryckligt lärarbeslut. Synkronisera verifierad revision separat.",reviewPacket:packet};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const [path,prior,...rest]=process.argv.slice(2);
  if(!path||rest.length||(prior!==undefined&&!sha(prior)))throw Error("Usage: node jafla/kunskap/lesson-cycle.mjs LESSON_PATH [PREPARATION_SHA]");
  const root=fileURLToPath(new URL("../../",import.meta.url));
  const run=(cmd,args)=>execFileSync(cmd,args,{cwd:root,encoding:"utf8",timeout:120000,maxBuffer:32*1024*1024,env:{...process.env,GITHUB_STEP_SUMMARY:""},stdio:["ignore","pipe","pipe"]});
  const git=(...args)=>run("git",args).trim();
  const packet=JSON.parse(run(process.execPath,["jafla/kunskap/check-publication.mjs","--review-packet",path]));
  let previous=null;
  if(prior){
   git("merge-base","--is-ancestor",prior,packet.revision);
   const get=f=>JSON.parse(git("show",prior+":jafla/kunskap/"+f));
   const cat=get("catalog.json"),k=get("knowledge.json"),reviews=get("publication-reviews.json"),approval=get("approvals.json");
   const paths=cat.lessons.map(l=>l.path);
   if(!paths.includes(path))throw Error("Lesson did not exist in preparation revision");
   const sourceDigest=reviews.lessons[path]?.sourceDigest??null;
   const cards=k.cards.filter(c=>owner(c.path,paths)===path).map(c=>{
    const cardDigest=hash(c);
    return {id:c.id,title:c.title,cardDigest,approved:sourceDigest!==null&&reviews.lessons[path]?.kind==="content"&&approval.cards.some(a=>a.id===c.id&&a.cardDigest===cardDigest&&a.sourceDigest===sourceDigest)};
   });
   previous={revision:prior,path,sourceDigest,cards};
  }
  console.log(JSON.stringify(compareLesson({packet,previous}),null,2));
 }catch(e){console.error("Lektionsunderlag avvisat: "+e.message);process.exitCode=1}
}
