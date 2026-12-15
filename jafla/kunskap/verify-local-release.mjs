// Read-only preflight for a trusted, separately prepared local checkout.
// No fetch, no checkout switch, no model call, no automatic approval.
import {readFileSync,realpathSync,statSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
import {resolve,join} from "node:path";
import {fileURLToPath} from "node:url";
const sha=/^[0-9a-f]{40}$/;
const fixed=["jafla/kunskap/catalog.json","jafla/kunskap/knowledge.json","jafla/kunskap/approvals.json","jafla/kunskap/publication-reviews.json","jafla/kunskap/courses.json","jafla/kunskap/course-registry.cjs","jafla/kunskap/build-catalog.mjs","jafla/kunskap/check-publication.mjs","jafla/kunskap/publication-rules.mjs","jafla/pedagogik/kravspecifikation.md"];
export function verifyLocalRelease({root,expectedRevision,previousRevision=null}){
 if(!sha.test(expectedRevision??"")||(previousRevision!==null&&!sha.test(previousRevision)))throw Error("Exact trusted commit SHA required");
 const dir=realpathSync(root);
 const git=(...args)=>execFileSync("git",args,{cwd:dir,encoding:"utf8",timeout:30000,maxBuffer:32*1024*1024,stdio:["ignore","pipe","pipe"]});
 const clean=()=>{
  if(realpathSync(git("rev-parse","--show-toplevel").trim())!==dir||git("rev-parse","HEAD").trim()!==expectedRevision||git("status","--porcelain","--untracked-files=no").trim()!=="")throw Error("Checkout revision mismatch or tracked files modified");
  // A clean status is not sufficient with skip-worktree/assume-unchanged.
  if(git("ls-files","-v","-z").split("\0").some(s=>s&&(/^[a-z]/.test(s)||s.startsWith("S "))))throw Error("Hidden tracked file changes are not allowed");
 };
 clean();
 if(previousRevision!==null){git("merge-base","--is-ancestor",previousRevision,expectedRevision);}
 const tracked=new Set(git("ls-files","-z").split("\0").filter(Boolean));
 const bytes=p=>{
  if(typeof p!=="string"||!p||p.includes("\\")||p.split("/").some(v=>!v||v==="."||v==="..")||!tracked.has(p))throw Error("Untracked or invalid library source: "+p);
  const local=join(dir,p);
  if(realpathSync(local)!==local||!statSync(local).isFile())throw Error("Non-regular or redirected library source: "+p);
  return readFileSync(local);
 };
 const json=p=>JSON.parse(bytes(p).toString("utf8"));
 for(const p of fixed)bytes(p);
 const catalog=json(fixed[0]),knowledge=json(fixed[1]),approval=json(fixed[2]),reviews=json(fixed[3]),courses=json(fixed[4]);
 if(!Array.isArray(catalog.lessons)||!Array.isArray(knowledge.cards)||!Array.isArray(approval.cards)||!Array.isArray(courses.courses))throw Error("Invalid library schema");
 const sourcePaths=new Set([...fixed,...Object.keys(catalog.sources??{}),...catalog.lessons.map(l=>l.path),...knowledge.cards.flatMap(c=>[c.path,...(c.supplementarySources??[]).map(s=>s.path)]),...Object.keys(reviews.shared??{})]);
 const fingerprint=()=>{
  const h=createHash("sha256");
  for(const p of [...sourcePaths].sort()){const b=bytes(p);h.update(JSON.stringify([p,b.length]));h.update(b);}
  return h.digest("hex");
 };
 const before=fingerprint();
 const run=(file,args=[])=>execFileSync(process.execPath,[file,...args],{cwd:dir,encoding:"utf8",timeout:120000,maxBuffer:16*1024*1024,stdio:["ignore","pipe","pipe"]});
 // Never use --write. Reuse the canonical exact source/MathML and approval gates.
 run("jafla/kunskap/build-catalog.mjs");
 const result=JSON.parse(run("jafla/kunskap/check-publication.mjs",previousRevision?[previousRevision]:[]));
 if(result.status!=="PASS"||!Array.isArray(result.approvedCardIds))throw Error("Publication verification failed");
 const ids=new Set(result.approvedCardIds);
 if(ids.size!==result.approvedCardIds.length||[...ids].some(id=>!knowledge.cards.some(c=>c.id===id)||!approval.cards.some(a=>a.id===id)))throw Error("Invalid verified approval set");
 clean();
 if(before!==fingerprint())throw Error("Library changed during preflight");
 return {status:"PASS",revision:expectedRevision,previousRevision,fingerprint:before,lessons:catalog.lessons.length,cards:knowledge.cards.length,approvedCards:ids.size,courses:courses.courses.map(c=>c.id)};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  if(process.argv.length<3||process.argv.length>4)throw Error("Usage: node jafla/kunskap/verify-local-release.mjs EXPECTED_SHA [PREVIOUS_SHA]");
  const root=fileURLToPath(new URL("../../",import.meta.url));
  console.log(JSON.stringify(verifyLocalRelease({root,expectedRevision:process.argv[2],previousRevision:process.argv[3]??null}),null,2));
 }catch(e){console.error("Local release rejected: "+e.message);process.exitCode=1;}
}
