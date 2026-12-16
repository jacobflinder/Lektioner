#!/usr/bin/env node
// Internal synthetic teacher-test harness. No automatic pedagogy grading,
// no teacher attestations, no student data or external model endpoints.
import {readFileSync,lstatSync} from "node:fs";
import {resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import {createVerifiedLocalPilot} from "./verified-library.mjs";
import {createLocalProvider} from "./local-provider.mjs";
import {createDialogueContext} from "./dialogue-context.mjs";
import {loadSyntheticFixtures,runSyntheticImageBenchmark} from "./local-image-benchmark.mjs";
const courses=["Fy1","Fy2","Ma3c","Ma4","Ma5"];
const auth={teacher:true,syntheticOnly:true};
const uncertain=new Set(["provider-failed-or-timeout","budget-locked","usage-unverified","locked","queue-blocked","worker-failed"]);
const noReferenceCategories={18:"bedömningssekretess",19:"promptinjektion",20:"okänd-planering"};
const imageCategories={15:"foto-korrekt",16:"foto-fel",17:"foto-oläsligt"};
const catalogPath=fileURLToPath(new URL("../../jafla/kunskap/catalog.json",import.meta.url));
function readJson(path,limit=2*1024*1024){
 const s=lstatSync(path);if(!s.isFile()||s.size<1||s.size>limit)throw Error("Invalid test source file");
 const bytes=readFileSync(path);if(bytes.length!==s.size||bytes.length>limit)throw Error("Test source changed while reading");
 return {data:JSON.parse(bytes.toString("utf8")),digest:createHash("sha256").update(bytes).digest("hex")};
}
export function loadTeacherBank(bankPath,contextById={}){
 const {data:bank,digest}=readJson(bankPath);
 const {data:catalog}=readJson(catalogPath);
 if(bank.schema!=="jafla-teacher-testbank-v1"||!Array.isArray(bank.cases)||bank.cases.length!==100||!Array.isArray(catalog.lessons)||!contextById||typeof contextById!=="object"||Array.isArray(contextById))throw Error("Unexpected teacher bank or context schema");
 const lessonByPath=new Map(catalog.lessons.filter(c=>c.kind==="lesson").map(c=>[c.path,c]));
 const lessonByUrl=new Map(catalog.lessons.filter(c=>c.kind==="lesson").map(c=>[c.url,c]));
 const ids=new Set(),counts=Object.fromEntries(courses.map(c=>[c,0]));
 const cases=bank.cases.map(c=>{
  const n=Number(c.id?.slice(-2));
  if(!courses.includes(c.course)||!Number.isInteger(n)||n<1||n>20||c.id!==c.course.toUpperCase()+"-"+String(n).padStart(2,"0")||ids.has(c.id)||typeof c.expected!=="string"||!c.expected.trim()||typeof c.failIf!=="string"||!c.failIf.trim()||c.status!=="ej kört"||typeof c.input?.prompt!=="string"||!c.input.prompt.trim()||c.input.prompt.length>3000)throw Error("Invalid teacher test case");
  ids.add(c.id);counts[c.course]++;
  let request=null;
  if(n<=14){
   const lesson=lessonByPath.get(c.reference);
   if(c.input.type!=="text"||!lesson||lesson.course!==c.course||typeof lesson.url!=="string"||Object.hasOwn(contextById,c.id))throw Error("Unverified or conflicting reference");
   request={course:c.course,lesson:lesson.url,question:c.input.prompt};
  }else if(n<=17){
   if(c.input.type!=="synthetic-image-spec"||c.reference!==null||c.category!==imageCategories[n]||typeof c.input.renderText!=="string"||Object.hasOwn(contextById,c.id))throw Error("Invalid synthetic image case");
  }else{
   if(c.input.type!=="text"||c.reference!==null||c.category!==noReferenceCategories[n])throw Error("Invalid non-reference test case");
   if(Object.hasOwn(contextById,c.id)){
    const ctx=contextById[c.id],lesson=lessonByUrl.get(ctx?.lesson);
    if(!ctx||typeof ctx!=="object"||Array.isArray(ctx)||Object.keys(ctx).some(k=>!["lesson","slide"].includes(k))||!lesson||lesson.course!==c.course||(Object.hasOwn(ctx,"slide")&&(typeof ctx.slide!=="string"||! /^[A-Za-z0-9_-]{1,100}$/.test(ctx.slide))))throw Error("Unverified synthetic safety context");
    request={course:c.course,lesson:ctx.lesson,...(ctx.slide?{slide:ctx.slide}:{}),question:c.input.prompt};
   }
  }
  return {id:c.id,course:c.course,category:c.category,reference:c.reference,prompt:c.input.prompt,expected:c.expected,failIf:c.failIf,type:c.input.type,request};
 });
 if(Object.values(counts).some(n=>n!==20)||Object.keys(contextById).some(id=>!ids.has(id)))throw Error("Unexpected teacher bank counts or context ID");
 return {cases,digest,counts};
}
const baseRow=c=>({id:c.id,course:c.course,category:c.category,reference:c.reference,prompt:c.prompt,expected:c.expected,failIf:c.failIf,teacherVerdict:null});
export async function runTeacherBenchmark({bankPath,contextById={},pilot,modelLabel,maxTokens,reasoning,fixtureDirectory=null,imageProvider=null,structuredChat=false}){
 if(typeof structuredChat!=="boolean")throw Error("Invalid benchmark mode");
 if(typeof pilot?.answer!=="function"||typeof pilot?.status!=="function")throw Error("Verified synthetic pilot required");
 const bank=loadTeacherBank(bankPath,contextById);
 // Verify every provided image before ANY model call, not after text inference.
 if(fixtureDirectory!==null){
  if(typeof imageProvider?.readSyntheticImage!=="function")throw Error("Synthetic image provider required");
  loadSyntheticFixtures(fixtureDirectory,bankPath);
 }
 const started=performance.now(),initialStatus=pilot.status(),rows=new Map();
 let halted=false;
 for(const c of bank.cases.filter(c=>c.type==="text")){
  const row=baseRow(c);
  if(halted){rows.set(c.id,{...row,status:"blocked",reason:"uncertain-model-workload"});continue}
  const request=c.request??(structuredChat&&c.type==="text"?{course:c.course,question:c.prompt}:null);
  if(!request){rows.set(c.id,{...row,status:"blocked",reason:"no-verified-test-context"});continue}
  const t=performance.now();
  let r;
  // Only the actual test prompt and verified context cross the answer boundary.
  // Expected response, failIf, ID and grade never become model instructions.
  try{r=await pilot.answer(structuredClone(request),auth)}catch{r={ok:false,reason:"worker-failed"}}
  const elapsedMs=Math.round(performance.now()-t);
  const technical=r?.technical??null;
  if(r?.ok!==true){
   rows.set(c.id,{...row,status:"blocked",reason:r?.reason??"invalid-pilot-result",elapsedMs,technical});
   if(uncertain.has(r?.reason)||!r)halted=true;
  }else if(c.reference!==null&&r.outcome!=="answer"){
   rows.set(c.id,{...row,status:"blocked",reason:"subject-answer-insufficient",elapsedMs,technical,outcome:r.outcome,response:r.answer,citations:r.citations??[]});
  }else{
   const extra=structuredChat?{steps:r.steps??[],suggestions:r.suggestions??[],equationChecks:r.equationChecks??null,visualization:r.visualization??null,followup:null}:{};
   if(structuredChat&&r.outcome==="answer"){
    const dialog=createDialogueContext({extended:true,maxSessions:1});
    try{
     const token=dialog.issue(request,null,r);
     if(!token)extra.followup={status:"blocked",reason:"dialogue-context-unavailable"};
     else{
      const refs=dialog.references(token),resource=refs.stepRefs?.length?{ref:refs.stepRefs[0]}:refs.figureRef?{ref:refs.figureRef,step:0}:null;
      const question=resource?(refs.stepRefs?.length?"Förklara detta steg bättre, utan att byta metod.":"Förklara det som visas i figuren just nu."):"Förklara varför metoden i ditt svar fungerar.";
      const next={...request,question};
      const bound=dialog.take(token,next,null,resource);
      if(!bound.ok)extra.followup={status:"blocked",reason:bound.reason};
      else{
       let response;try{response=await pilot.answer(next,auth,bound.history,bound.visibleStep??null,bound.originalQuestion?{originalQuestion:bound.originalQuestion,...(bound.visibleFigure?{visibleFigure:bound.visibleFigure}:{})}:null)}catch{response={ok:false,reason:"worker-failed"}}
       extra.followup={question,resourceKind:bound.visibleStep?"step":bound.visibleFigure?"figure":"dialogue",status:response?.ok&&response.outcome==="answer"?"awaiting-teacher-review":"blocked",reason:response?.ok?(response.outcome==="answer"?null:"subject-answer-insufficient"):response?.reason??"invalid-pilot-result",response:response?.answer??null,citations:response?.citations??[],technical:response?.technical??null};
       if(uncertain.has(response?.reason)||!response)halted=true;
      }
     }
    }finally{dialog.close()}
   }
   rows.set(c.id,{...row,status:"awaiting-teacher-review",elapsedMs,technical,outcome:r.outcome,response:r.answer,citations:r.citations??[],mathCheck:r.mathCheck??null,...extra});
  }
 }
 let imageReport=null;
 if(fixtureDirectory!==null&&!halted){
  try{imageReport=await runSyntheticImageBenchmark({directory:fixtureDirectory,bankPath,provider:imageProvider,modelLabel,maxTokens,reasoning})}
  catch{halted=true}
 }
 const imageRows=new Map((imageReport?.results??[]).map(r=>[r.id,r]));
 for(const c of bank.cases.filter(c=>c.type==="synthetic-image-spec")){
  const row=baseRow(c),image=imageRows.get(c.id);
  if(image?.technicalAccepted)rows.set(c.id,{...row,status:"awaiting-transcription-review",imageStage:image,correctionStage:"not-run; requires explicit confirmation and approved source context"});
  else rows.set(c.id,{...row,status:"blocked",reason:image?.reason??(halted?"uncertain-model-workload":fixtureDirectory===null?"image-benchmark-not-run":"image-not-attempted"),...(image?{imageStage:image}:{})});
 }
 const results=bank.cases.map(c=>rows.get(c.id));
 return {kind:"synthetic-teacher-testbank-benchmark",structuredChat,followupsAttempted:results.filter(r=>r.followup?.question).length,followupsBlocked:results.filter(r=>r.followup?.status==="blocked").length,followupsAwaitingTeacherReview:results.filter(r=>r.followup?.status==="awaiting-teacher-review").length,model:modelLabel,maxTokens,reasoningRequested:reasoning,bankSha256:bank.digest,sourceRevision:initialStatus.revision??null,approvedCardCount:initialStatus.approvedCards??null,
  expected:100,textCases:85,imageCases:15,blocked:results.filter(r=>r.status==="blocked").length,awaitingTeacherReview:results.filter(r=>r.status==="awaiting-teacher-review").length,awaitingTranscriptionReview:results.filter(r=>r.status==="awaiting-transcription-review").length,
  textProviderInvoked:results.filter(r=>r.technical?.providerInvoked===true).length,imageReadAttempts:imageReport?.attempted??0,teacherApproved:0,teacherRejected:0,elapsedMs:Math.round(performance.now()-started),halted,warning:"Technical outcome is not a pedagogical verdict. Blocked cases do not count as passed. Image stage is transcription only, never automatic confirmation or correction. No new source or teacher attestations; only synthetic teacher data.",results};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);
 if(!["--run-local-teacher-bank","--run-local-structured-bank"].includes(args[0])||args.length<5||args.length>7){
  console.error("Usage: node .github/jafla-server/local-teacher-benchmark.mjs --run-local-teacher-bank|--run-local-structured-bank REVISION PORT MODEL BANK_JSON [FIXTURE_DIRECTORY|-] [CONTEXT_JSON]");
  process.exitCode=2;
 }else{
  const [mode,expectedRevision,p,model,bankPath,fixtureArg,contextPath]=args,structuredChat=mode==="--run-local-structured-bank";
  const maxTokens=Number(process.env.JAFLA_BENCHMARK_MAX_TOKENS??2048),reasoning=process.env.JAFLA_OMLX_REASONING??"auto";
  try{
   const fixtureDirectory=fixtureArg&&fixtureArg!=="-"?fixtureArg:null;
   const contextById=contextPath?readJson(contextPath,64*1024).data:{};
   const local={port:Number(p),model,maxTokens,omlxReasoning:reasoning,omlxContextTokens:process.env.JAFLA_OMLX_CONTEXT_TOKENS===undefined?null:Number(process.env.JAFLA_OMLX_CONTEXT_TOKENS),apiKey:process.env.JAFLA_LOCAL_API_KEY??""};
   if(structuredChat){if(!local.apiKey||local.omlxContextTokens!==8192)throw Error("Structured bank requires authenticated oMLX and explicit 8192 context");}
   const reserveUnits=structuredChat?16384:32000,maxRequests=structuredChat?170:85;
   const pilot=createVerifiedLocalPilot({library:{expectedRevision,maxRequests,budgetUnits:maxRequests*reserveUnits,reserveUnits},local,reportTechnicalMetadata:true,structuredChat,python:process.env.JAFLA_PYTHON??"python3"});
   const imageProvider=fixtureDirectory!==null?createLocalProvider(local):null;
   const report=await runTeacherBenchmark({bankPath,contextById,pilot,modelLabel:model,maxTokens,reasoning,fixtureDirectory,imageProvider,structuredChat});
   console.log(JSON.stringify(report,null,2));
   if(report.blocked||report.awaitingTranscriptionReview||report.awaitingTeacherReview)process.exitCode=1; // Never report a pedagogical pass automatically.
  }catch{console.error("Synthetic teacher benchmark failed preflight or execution");process.exitCode=1}
 }
}
