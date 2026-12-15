#!/usr/bin/env node
// Explicit offline synthetic benchmark using the existing #552 test bank and
// #553 image generator. No automatic confirmation, grading, or publication.
import {readFileSync,lstatSync,realpathSync} from "node:fs";
import {join,resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import {createLocalProvider} from "./local-provider.mjs";
import {createLocalQueue} from "./local-queue.mjs";
import {createSyntheticImagePilot} from "./image-pilot.mjs";
const folders={Fy1:"fy1",Fy2:"fy2",Ma3c:"mato1c",Ma4:"ma4",Ma5:"ma5"};
const categories={15:"foto-korrekt",16:"foto-fel",17:"foto-oläsligt"};
const expectedIds=Object.keys(folders).flatMap(c=>[15,16,17].map(n=>c.toUpperCase()+"-"+n));
const auth={teacher:true,syntheticOnly:true};
const sha=b=>createHash("sha256").update(b).digest("hex");
function readBounded(path,limit){
 const stat=lstatSync(path);
 if(!stat.isFile()||stat.size<1||stat.size>limit)throw Error("Invalid synthetic fixture file");
 const bytes=readFileSync(path);
 if(bytes.length!==stat.size||bytes.length>limit)throw Error("Synthetic fixture changed during preflight");
 return bytes;
}
export function loadSyntheticFixtures(directory,bankPath){
 const root=realpathSync(directory);
 const bank=JSON.parse(readBounded(bankPath,2*1024*1024).toString("utf8"));
 const manifest=JSON.parse(readBounded(join(root,"manifest.json"),256*1024).toString("utf8"));
 if(bank.schema!=="jafla-teacher-testbank-v1"||!Array.isArray(bank.cases)||bank.cases.length!==100||new Set(bank.cases.map(c=>c.id)).size!==100||manifest.schema!=="jafla-synthetic-images-v1"||!Array.isArray(manifest.fixtures)||manifest.fixtures.length!==15)throw Error("Unexpected synthetic bank or manifest");
 const cases=bank.cases.filter(c=>c.input?.type==="synthetic-image-spec");
 if(cases.length!==15||new Set(cases.map(c=>c.id)).size!==15||new Set(manifest.fixtures.map(c=>c.id)).size!==15)throw Error("Expected exactly 15 unique image fixtures");
 const byCase=new Map(cases.map(c=>[c.id,c])),byManifest=new Map(manifest.fixtures.map(c=>[c.id,c]));
 // Load and verify the whole batch before the first possible model request.
 return expectedIds.map(id=>{
  const c=byCase.get(id),m=byManifest.get(id),n=Number(id.slice(-2));
  if(!c||!m||!Object.hasOwn(folders,c.course)||c.course.toUpperCase()!==id.split("-")[0]||c.category!==categories[n]||typeof c.input.renderText!=="string"||m.file!==id+".png"||! /^[0-9a-f]{64}$/.test(m.sha256)||m.status!=="generated-not-model-tested")throw Error("Unexpected synthetic fixture identity");
  const lines=c.input.renderText.split("; ");
  if(!Array.isArray(m.lines)||JSON.stringify(m.lines)!==JSON.stringify(lines)||!lines.length||lines.length>80||lines.some(s=>!s.trim()||s.length>500))throw Error("Fixture text differs from test bank");
  const visible=[...lines];let maskedLine=null;
  if(n===17){
   const k=m.masked;
   if(!k||!Number.isSafeInteger(k.line)||k.line<1||k.line>lines.length||!Number.isSafeInteger(k.character)||k.character<1||typeof k.hidden!=="string")throw Error("Invalid mask reference");
   const chars=Array.from(lines[k.line-1]);
   if(k.character>chars.length||chars[k.character-1]!==k.hidden)throw Error("Mask differs from bank");
   chars[k.character-1]="[?]";visible[k.line-1]=chars.join("");maskedLine=k.line;
  }else if(m.masked!==null)throw Error("Unexpected mask");
  const image=readBounded(join(root,m.file),4*1024*1024);
  if(sha(image)!==m.sha256||!image.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw Error("Fixture hash or PNG signature mismatch");
  return {id,course:c.course,category:c.category,image,visible,maskedLine};
 });
}
export async function runSyntheticImageBenchmark({directory,bankPath,provider,modelLabel,maxTokens,reasoning,reserveUnits=32000}){
 const fixtures=loadSyntheticFixtures(directory,bankPath);
 const queue=createLocalQueue({maxParallel:1,maxPending:1});
 const enqueue=async work=>{const r=await queue.submit(work);return r.value??{ok:false,reason:r.reason}};
 const pilot=createSyntheticImagePilot({provider,enqueue,answer:async()=>{throw Error("Correction is not part of transcription benchmark")},maxReads:15,reserveUnits});
 const results=[];const started=performance.now();
 for(const f of fixtures){
  if(queue.status().blocked||pilot.status().locked)break;
  // Do not send case ID, expected text, mask metadata, or question to reader.
  // The actual reader receives only fixed instructions and sanitized PNG bytes.
  const t=performance.now();
  const r=await pilot.start({course:f.course,lesson:folders[f.course]+"/kapitel-1/synthetic-image-benchmark/",question:"Läs av bilden.",image:f.image},auth);
  const row={id:f.id,course:f.course,category:f.category,technicalAccepted:r.ok===true,elapsedMs:Math.round(performance.now()-t),expectedVisibleLines:f.visible,maskedLine:f.maskedLine};
  if(r.ok){
   row.lines=r.lines;row.metrics=r.metrics;
   row.literalMatch=JSON.stringify(r.lines.map(l=>l.text))===JSON.stringify(f.visible);
   row.expectedUncertainty=f.maskedLine!==null;
   row.reportedUncertainty=r.needsClarification;
   row.uncertaintyOnMaskedLine=f.maskedLine===null?null:!!r.lines[f.maskedLine-1]?.uncertain&&r.lines[f.maskedLine-1].text.includes("[?]");
   // Never confirm automatically, including when literal text matches the bank.
   // In particular, never fill in a masked character from the private manifest.
   pilot.discard(auth);
  }else row.reason=r.reason??"unknown";
  results.push(row);
 }
 const completed=results.filter(r=>r.technicalAccepted);
 return {kind:"synthetic-image-transcription-benchmark",model:modelLabel,maxTokens,reasoningRequested:reasoning,expected:15,attempted:results.length,technicalAccepted:completed.length,unattempted:15-results.length,literalMatches:completed.filter(r=>r.literalMatch).length,maskedUncertaintyDetected:completed.filter(r=>r.uncertaintyOnMaskedLine===true).length,maskedCases:5,elapsedMs:Math.round(performance.now()-started),queue:queue.status(),warning:"Literal match is a diagnostic only, not pedagogical grading. No confirmation, correction, teacher attestation or real student image. A model may guess a masked symbol or misread a glyph. Review every row manually.",results};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);
 if(args[0]!=="--run-local-synthetic-images"||args.length!==5){
  console.error("Usage: node .github/jafla-server/local-image-benchmark.mjs --run-local-synthetic-images PORT MODEL FIXTURE_DIRECTORY BANK_JSON");
  process.exitCode=2;
 }else{
  const [,p,model,directory,bankPath]=args,maxTokens=Number(process.env.JAFLA_BENCHMARK_MAX_TOKENS??2048),reasoning=process.env.JAFLA_OMLX_REASONING??"auto";
  try{
   const provider=createLocalProvider({port:Number(p),model,maxTokens,omlxReasoning:reasoning,omlxContextTokens:process.env.JAFLA_OMLX_CONTEXT_TOKENS===undefined?null:Number(process.env.JAFLA_OMLX_CONTEXT_TOKENS),apiKey:process.env.JAFLA_LOCAL_API_KEY??""});
   const report=await runSyntheticImageBenchmark({directory,bankPath,provider,modelLabel:model,maxTokens,reasoning});
   console.log(JSON.stringify(report,null,2));
   if(report.technicalAccepted!==15)process.exitCode=1;
  }catch{console.error("Synthetic image benchmark failed preflight or execution");process.exitCode=1}
 }
}
