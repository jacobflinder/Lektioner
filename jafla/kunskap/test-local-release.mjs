import assert from "node:assert/strict";
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join,dirname} from "node:path";
import {execFileSync} from "node:child_process";
import {verifyLocalRelease} from "./verify-local-release.mjs";
const dir=mkdtempSync(join(tmpdir(),"jafla-release-"));
const git=(...args)=>execFileSync("git",args,{cwd:dir,encoding:"utf8",stdio:["ignore","pipe","pipe"]}).trim();
const put=(p,s)=>{mkdirSync(dirname(join(dir,p)),{recursive:true});writeFileSync(join(dir,p),typeof s==="string"?s:JSON.stringify(s));};
let n=0;const check=(v,m)=>{assert.ok(v,m);n++;};
try{
 git("init","-q");git("config","user.name","Synthetic QA");git("config","user.email","synthetic@example.invalid");
 const lesson="synthetic/kapitel-1/lesson/index.html",folder="jafla/kunskap/";
 put(lesson,"synthetic");
 put(folder+"catalog.json",{lessons:[{path:lesson}],sources:{}});
 put(folder+"knowledge.json",{cards:[{id:"synthetic",path:lesson}]});
 put(folder+"approvals.json",{cards:[]});
 put(folder+"publication-reviews.json",{shared:{}});
 put(folder+"courses.json",{courses:[{id:"Synthetic"}]});
 put(folder+"course-registry.cjs","module.exports={};");
 put(folder+"publication-rules.mjs","export {};");
 put("jafla/pedagogik/kravspecifikation.md","Synthetic");
 // These are deliberate stub checkers for lifecycle tests; CI also runs the
 // preflight with the actual complete repository and real checkers.
 put(folder+"build-catalog.mjs","if(process.argv.includes('--write'))process.exit(1);");
 put(folder+"check-publication.mjs",'console.log(JSON.stringify({status:"PASS",approvedCardIds:[]}));');
 git("add",".");git("commit","-qm","fixture");
 const first=git("rev-parse","HEAD");
 const verify=(r=first,p=null)=>verifyLocalRelease({root:dir,expectedRevision:r,previousRevision:p});
 const one=verify();check(one.status==="PASS"&&one.cards===1&&one.approvedCards===0,"clean release");
 check(verify().fingerprint===one.fingerprint,"deterministic fingerprint");
 assert.throws(()=>verify("bad"));n++;
 assert.throws(()=>verify("a".repeat(40)));n++;
 put(lesson,"dirty");assert.throws(()=>verify(),/modified/);n++;git("checkout","--",lesson);
 git("update-index","--assume-unchanged",lesson);assert.throws(()=>verify(),/Hidden tracked/);n++;git("update-index","--no-assume-unchanged",lesson);
 put(lesson,"changed version");git("add",".");git("commit","-qm","update");
 const second=git("rev-parse","HEAD");check(verify(second,first).fingerprint!==one.fingerprint,"new version new fingerprint");
 assert.throws(()=>verify(first));n++;
 put(folder+"check-publication.mjs",'console.log(JSON.stringify({status:"PASS",approvedCardIds:["synthetic"]}));');
 git("add",".");git("commit","-qm","unauthorized approval fixture");const third=git("rev-parse","HEAD");
 assert.throws(()=>verify(third,second),/Invalid verified approval/);n++;
 put(folder+"knowledge.json",{cards:[{id:"synthetic",path:"untracked.html"}]});put("untracked.html","not tracked");
 git("add",folder+"knowledge.json");git("commit","-qm","untracked source");const fourth=git("rev-parse","HEAD");
 assert.throws(()=>verify(fourth,third),/Untracked/);n++;
 console.log("PASS "+n+" local release lifecycle assertions (stub gates; actual full-library gates also tested separately)");
}finally{rmSync(dir,{recursive:true,force:true});}
