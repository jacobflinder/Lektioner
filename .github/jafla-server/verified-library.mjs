// Startup-only server adapter. The checkout must be immutable and deployed from a
// trusted commit; this is not an authentication service or a public HTTP endpoint.
import { readFileSync, realpathSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { createPilotGate, testPilotGate } from "./pilot-gate.mjs";
import { createLocalProvider } from "./local-provider.mjs";
import { createToolLoop } from "./tool-loop.mjs";
import { createSimulatedPipeline } from "./simulated-pipeline.mjs";
import { createLocalQueue } from "./local-queue.mjs";
import { createSyntheticImagePilot } from "./image-pilot.mjs";
import { searchLibrary } from "../../jafla/kunskap/search.mjs";
import { baselineApprovedIds } from "./private-teacher-baseline.mjs";
import { comparisonCourse } from "./course-question.mjs";
import { courseNotation } from "./course-notation.mjs";

// Receives ONLY the server-filtered approval set, never raw request data.
export function selectApprovedLessonIds(approvedKnowledge,question,course,lesson) {
  const scoped=approvedKnowledge.cards.filter(c=>c.course===course&&c.url.split("#",1)[0]===lesson);
  return searchLibrary({lessons:[],planning:[]},{cards:scoped},question,course,20).map(c=>c.id);
}

// Search only the verified approval set. Other courses supply at most one
// supplementary card; the request gate independently enforces this priority.
export function selectApprovedCourseIds(approvedKnowledge,question,course,lesson=null){
 const empty={lessons:[],planning:[]};
 const primary=approvedKnowledge.cards.filter(c=>c.course===course&&(!lesson||c.url.split("#",1)[0]===lesson));
 const firstQuestion=question.split("\n",1)[0].toLocaleLowerCase("sv-SE");
 const overview=lesson&&/\b(?:(?:denna|den här|den) lektion(?:en)?|lektionens innehåll)\b/u.test(firstQuestion)&&
   /\b(?:förklara|fattar|förstår|handlar|sammanfatta|hjälp|gå igenom|visa)\b/u.test(firstQuestion);
 if(overview){
  const content=primary.filter(card=>!/^bokarbete\b/iu.test(card.title));
  const examples=content.filter(card=>courseNotation([card],course).length>0);
  return [...new Set([examples[0],...content,...primary].filter(Boolean).map(card=>card.id))];
 }
 const a=searchLibrary(empty,{cards:primary},question,course,20);
 if(!a.length)return [];
 const compared=comparisonCourse(question,course);
 const b=searchLibrary(empty,{cards:approvedKnowledge.cards.filter(c=>compared?c.course===compared:c.course!==course)},question,compared??"alla",3);
 return [...a.map(c=>c.id),...b.map(c=>c.id)];
}
function loadVerifiedContext({expectedRevision, maxRequests, budgetUnits, reserveUnits, budgetLedger=null,courseWide=false,privateTeacherBaseline=null}) {
  if (!/^[0-9a-f]{40}$/.test(expectedRevision)) throw Error("Expected an exact trusted revision");
  const root = realpathSync(fileURLToPath(new URL("../../", import.meta.url)));
  const git = (...args) => execFileSync("git", args, {cwd:root,encoding:"utf8",timeout:30000,maxBuffer:8*1024*1024}).trim();
  const assertCheckout = () => {
    if (realpathSync(git("rev-parse","--show-toplevel")) !== root ||
        git("rev-parse","HEAD") !== expectedRevision ||
        git("status","--porcelain","--untracked-files=no") !== "" || git("ls-files","-v","-z").split("\0").some(s=>s&&(/^[a-z]/.test(s)||s.startsWith("S ")))) throw Error("Untrusted or modified tracked checkout");
  };
  assertCheckout();
  // Existing publication checker independently validates card/source digests and
  // explicit version-bound teacher decisions. Never accept approval IDs from HTTP.
  const raw = execFileSync(process.execPath, ["jafla/kunskap/check-publication.mjs"],
    {cwd:root,encoding:"utf8",timeout:120000,maxBuffer:8*1024*1024});
  const result = JSON.parse(raw);
  if (result.status !== "PASS" || !Array.isArray(result.approvedCardIds)) throw Error("Publication verification failed");
  const data = JSON.parse(readFileSync(resolve(root,"jafla/kunskap/knowledge.json"),"utf8"));
  const pedagogy=readFileSync(resolve(root,"jafla/pedagogik/kravspecifikation.md"),"utf8");
  const allowed = new Set(result.approvedCardIds);
  if (privateTeacherBaseline !== null) {
    if (!/^[0-9a-f]{40}$/.test(privateTeacherBaseline.revision ?? "")) throw Error("Invalid private teacher baseline revision");
    git("merge-base", "--is-ancestor", privateTeacherBaseline.revision, expectedRevision);
    // Reuse publication's exact lesson digests and validate all primary and
    // supplementary source blobs before using the private decision.
    execFileSync(process.execPath, ["jafla/kunskap/build-catalog.mjs"],
      {cwd:root,timeout:120000,maxBuffer:8*1024*1024});
    const packet=JSON.parse(execFileSync(process.execPath, ["jafla/kunskap/check-publication.mjs", "--review-packet", "all"],
      {cwd:root,encoding:"utf8",timeout:120000,maxBuffer:8*1024*1024}));
    for (const id of baselineApprovedIds(privateTeacherBaseline, packet)) allowed.add(id);
  }
  assertCheckout();
  const approvedKnowledge = {cards:data.cards.filter(c=>allowed.has(c.id))};
  // Search only approved cards; metadata/other lesson text cannot become evidence.
  const selectIds = (question,course,lesson) => (courseWide?selectApprovedCourseIds:selectApprovedLessonIds)(approvedKnowledge,question,course,lesson);
  const gate=createPilotGate({revision:expectedRevision,knowledge:data.cards,verifiedIds:[...allowed],
    selectIds,maxRequests,budgetUnits,reserveUnits,budgetLedger,requireLesson:!courseWide,courseWide});
  return {gate,pedagogy};
}

export function loadVerifiedPilot(config){return loadVerifiedContext(config).gate;}

// Same gated answer chain as the benchmark, but with actual version-verified
// approvals and pedagogy. Explicitly still a teacher-only synthetic pilot.
// No HTTP listener, no operator auth from user input, no automatic public access.
// Existing batch reservation is measured in local tokens, not economic quotas.
export function createVerifiedLocalPilot({library,local,timeoutMs=125000,image=null,reportTechnicalMetadata=false,sharedQueue=null,structuredChat=false,python="python3"}){
  if(typeof reportTechnicalMetadata!=="boolean")throw Error("Invalid synthetic report option");
  if(library.privateTeacherBaseline&&(!structuredChat||image!==null&&image.privatePhotoMode!==true)||
     image?.privatePhotoMode===true&&!library.privateTeacherBaseline)throw Error("Private photos require the private structured teacher runtime");
  const {gate,pedagogy}=loadVerifiedContext({...library,courseWide:structuredChat});
  const fitEvidence=Boolean(library.privateTeacherBaseline);
  const provider=createLocalProvider(fitEvidence?{...local,minOutputTokens:Math.min(768,local.maxTokens??768),maxPromptBytes:80000}:local);
  const tutorProvider=structuredChat?createToolLoop(provider,{python}):provider;
  const standardAnswer=createSimulatedPipeline({gate,pedagogy,provider:tutorProvider,timeoutMs,structuredChat,python,fitEvidence});
  // Only for the explicit internal synthetic benchmark. Report the exact source
  // IDs actually sent to the provider, not a model's citation claims.
  const rawAnswer=reportTechnicalMetadata?async(body,auth,history=null,visibleStep=null,resourceContext=null)=>{
    let providerInvoked=false,sourceIds=[],metrics=null;
    const run=createSimulatedPipeline({gate,pedagogy,timeoutMs,structuredChat,python,fitEvidence,provider:async(input,meta)=>{
      providerInvoked=true;sourceIds=input.data.evidence.map(c=>c.id);
      const response=await tutorProvider(input,meta);metrics=response.metrics??null;return response;
    }});
    const result=await run(body,auth,history,visibleStep,resourceContext);
    return {...result,technical:{providerInvoked,sourceIds,metrics}};
  }:standardAnswer;
  if(image===null&&sharedQueue===null)return Object.freeze({answer:rawAnswer,status:gate.status});
  // Explicit synthetic image mode uses ONE serial queue for both inference stages
  // and ordinary text. No automatic retry of uncertain work.
  const queue=sharedQueue??createLocalQueue({maxParallel:1,maxPending:30});
  const enqueue=async (work,options)=>{const r=await queue.submit(work,options);return {...(r.value??{ok:false,reason:r.reason??"queue-unavailable"}),queueMs:r.queueMs??null}};
  const answer=(body,auth,history=null,visibleStep=null,resourceContext=null,options)=>{
    if(auth?.teacher!==true||auth?.syntheticOnly!==true)return Promise.resolve({ok:false,reason:"teacher-pilot-only"});
    return enqueue(async()=>{const r=await rawAnswer(body,auth,history,visibleStep,resourceContext);return {...r,uncertain:!r.ok&&["provider-failed-or-timeout","budget-locked","usage-unverified","locked"].includes(r.reason)}},options);
  };
  // One bounded image-read budget across all synthetic teacher/session readers.
  let imageReads=0;const imageLimit=image?.maxReads??15;
  const claimRead=()=>{if(imageReads>=imageLimit)return false;imageReads++;return true};
  const imageFactory=image===null?null:onReviewCleared=>createSyntheticImagePilot({...image,provider,answer,enqueue,claimRead,returnConfirmedContext:true,onReviewCleared});
  const images=image===null?null:createSyntheticImagePilot({...image,provider,answer,enqueue,claimRead,returnConfirmedContext:image.privatePhotoMode===true});
  return Object.freeze({answer,images,imageFactory,status:gate.status,queueStatus:queue.status,imageBudget:()=>({reads:imageReads,maxReads:imageLimit})});
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify({policyTests:testPilotGate()}));
  const revision = process.argv[2];
  const library={expectedRevision:revision,maxRequests:2,budgetUnits:100,reserveUnits:40};
  const gate = loadVerifiedPilot(library);
  const status = gate.status();
  if (status.approvedCards === 0) {
    const attempt=gate.begin({course:"Fy1",question:"Vad är densitet?"},{teacher:true,syntheticOnly:true});
    if (attempt.ok || attempt.reason !== "no-approved-sources" || gate.status().remaining !== 100) throw Error("Empty approval gate regression");
    const pilot=createVerifiedLocalPilot({library,local:{port:1,model:"synthetic-no-call",timeoutMs:100}});
    const answer=await pilot.answer({course:"Fy1",lesson:"fy1/kapitel-2/densitet/",question:"Vad är densitet?"},{teacher:true,syntheticOnly:true});
    if(answer.ok||answer.reason!=="no-approved-sources"||pilot.status().remaining!==100)throw Error("Verified local bridge empty-approval regression");
  }
  console.log(JSON.stringify({status:"PASS",revision,approvedCards:status.approvedCards,networkCalls:0}));
}
