// One local, authenticated SYNTHETIC teacher process. No LAN, tunnel, student
// traffic, arbitrary model choice, client approvals or persistent raw content.
import {readFileSync,lstatSync,openSync,closeSync,unlinkSync,realpathSync} from "node:fs";
import {resolve,join,isAbsolute} from "node:path";
import {fileURLToPath} from "node:url";
import {createVerifiedLocalPilot} from "./verified-library.mjs";
import {createPlanningAnswer} from "./planning-answer.mjs";
import {mentionedCourses} from "./course-question.mjs";
import {createLocalProvider} from "./local-provider.mjs";
import {createPilotGate} from "./pilot-gate.mjs";
import {createSimulatedPipeline} from "./simulated-pipeline.mjs";
import {gradeRequest,neutralGradeReply} from "./grade-neutral.mjs";
import {checkCalculation} from "./sympy-adapter.mjs";
import {createBoundFigure} from "../../jafla/figurer/bound-calculation.mjs";
import {createDialogueContext} from "./dialogue-context.mjs";
import {createSessionRuntime,readSessionCookie,sessionCookie} from "./session-runtime.mjs";
import {createFixtureQuestionContext} from "./figure-question-context.mjs";
import {createLocalQueue} from "./local-queue.mjs";
import {createUsagePanel,runtimeSnapshot} from "./usage-panel.mjs";
import {createDriftProbe} from "./drift-probe.mjs";
import {tutorPage} from "./tutor-page.mjs";
import {sessionAdminPage} from "./session-admin-page.mjs";
import {openUsage,provisionUsage} from "./usage-store.mjs";
const auth=Object.freeze({teacher:true,syntheticOnly:true});
const courses=["Fy1","Fy2","Ma3c","Ma4","Ma5"];
const root=fileURLToPath(new URL("../../",import.meta.url));
const fixtureLesson="fy1/kapitel-1/synthetic-service-test/";
const fixtureQuestion="Två krafter, 12 N åt höger och 4 N åt vänster, verkar på en kropp med massan 4 kg. Höger är positiv riktning. Kontrollera accelerationen.";
const fixtureCard={id:"synthetic-service-force",kind:"knowledge",course:"Fy1",title:"Påhittat testkort – ej kursattest",body:"I detta syntetiska test: positiv riktning åt höger, F_res = F_höger − F_vänster och F_res = ma. Beräkna resultantkraften före accelerationen.",url:fixtureLesson+"#bild-1",blob:"a".repeat(40)};
const fixtureSlide="bild-1";
const fixtureFigure=createBoundFigure({id:"synthetic-service-check",course:"Fy1",lesson:fixtureLesson,slide:fixtureSlide,question:fixtureQuestion,request:{version:1,kind:"forces",mass:4,forces:[{x:12,y:0},{x:-4,y:0}]}});
const fixtureBinding=fixtureFigure.binding;
const uncertain=new Set(["provider-failed-or-timeout","budget-locked","usage-unverified","locked","worker-failed","queue-blocked","image-resource-unverified","image-provider-failed"]);
const exact=(b,keys)=>b&&typeof b==="object"&&!Array.isArray(b)&&Object.keys(b).sort().join(",")===keys;
const failure=reason=>({ok:false,reason});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function readJson(req,limit){
 return new Promise((resolve,reject)=>{
  const length=Number(req.headers["content-length"]);
  if(req.headers["content-type"]!=="application/json"||req.headers["transfer-encoding"]||!Number.isSafeInteger(length)||length<1||length>limit){reject(Error("invalid-size-or-type"));return}
  let size=0;const chunks=[];
  req.on("data",c=>{size+=c.length;if(size>limit){req.destroy();reject(Error("body-limit"))}else chunks.push(c)});
  req.on("error",reject);req.on("aborted",()=>reject(Error("aborted")));
  req.on("end",()=>{try{if(size!==length)throw Error("length");resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")))}catch(e){reject(e)}});
 });
}
// Runtime is trusted local code. Only the authenticated route creates auth.
// The fixed synthetic test card is isolated from verified lesson requests.
export function createTeacherService({library,local,store,password,allowSyntheticImages=false,allowPrivatePhotos=false,python="python3",maxBatch=100,structuredChat=false,syntheticSessionTests=false}){
 if(!store||typeof store.begin!=="function"||typeof syntheticSessionTests!=="boolean"||syntheticSessionTests&&!structuredChat||typeof allowSyntheticImages!=="boolean"||typeof allowPrivatePhotos!=="boolean"||!Number.isSafeInteger(maxBatch)||maxBatch<1||maxBatch>200)throw Error("Invalid teacher service options");
 if(local.omlxContextTokens!==8192||local.maxTokens>4096||!local.apiKey)throw Error("Require authenticated oMLX and explicit 8192 context limit");
 const privateTeacherUse=library.privateTeacherBaseline!=null;
 if(privateTeacherUse&&(!structuredChat||syntheticSessionTests||allowSyntheticImages))throw Error("Private teacher text must be separate from student session and image tests");
 if(allowPrivatePhotos&&!privateTeacherUse)throw Error("Private photo access requires the private teacher library");
 const queue=createLocalQueue({maxParallel:1,maxPending:30});
 const dialogue=createDialogueContext({extended:structuredChat});
 const figureContext=createFixtureQuestionContext({revision:library.expectedRevision,boundFigure:fixtureFigure});
 const imageOptions=allowPrivatePhotos?{python,maxReads:maxBatch,reserveUnits:8192,privatePhotoMode:true}:allowSyntheticImages?{python,maxReads:15,reserveUnits:8192}:null;
 const verified=createVerifiedLocalPilot({library,local,sharedQueue:queue,image:imageOptions,reportTechnicalMetadata:true,structuredChat,python});
 const catalog=JSON.parse(readFileSync(join(root,"jafla/kunskap/catalog.json"),"utf8"));
 const lessons=catalog.lessons.filter(c=>c.kind==="lesson"&&courses.includes(c.course)).map(c=>({course:c.course,url:c.url,title:c.title}));
 const lessonMap=new Map(lessons.map(c=>[c.url,c]));
 const courseList=JSON.parse(readFileSync(join(root,"jafla/kunskap/courses.json"),"utf8")).courses;
 const published=JSON.parse(readFileSync(join(root,"jafla/kunskap/published-planning.json"),"utf8"));
 const planAnswer=createPlanningAnswer({root,catalog,courseList,published});
 const answerText=(body,history,visibleStep,resourceContext,options)=>{
  if(gradeRequest(body.question))return {ok:true,outcome:"tutoring-boundary",answer:neutralGradeReply,citations:[],technical:{providerInvoked:false,sourceIds:[],metrics:null}};
  const planning=structuredChat&&!visibleStep&&!resourceContext?.visibleFigure?planAnswer(body.question,body.course):null;
  return planning??verified.answer(body,auth,history,visibleStep,resourceContext,options);
 };
 const provider=createLocalProvider(local);
 const fixtureGate=createPilotGate({revision:library.expectedRevision,knowledge:[fixtureCard],verifiedIds:[fixtureCard.id],selectIds:()=>[fixtureCard.id],requireLesson:true,maxRequests:30,budgetUnits:30*8192,reserveUnits:8192});
 const pedagogy=readFileSync(join(root,"jafla/pedagogik/kravspecifikation.md"),"utf8");
 const drift=createDriftProbe(local);
 async function fixtureRun(body,auth){
  let metrics=null,providerInvoked=false;
  const run=createSimulatedPipeline({gate:fixtureGate,pedagogy,provider:async(input,meta)=>{providerInvoked=true;const r=await provider(input,meta);metrics=r.metrics??null;return r},timeoutMs:125000,verifier:(course,claim)=>checkCalculation(course,claim,{python}),calculationBindings:[fixtureBinding]});
  const r=await run(body,auth);
  const technical={providerInvoked,metrics};
  if(r.ok&&r.outcome==="calculation-check"){
   try{return {...r,technical,figureStates:[0,1,2].map(step=>fixtureFigure.render(r,step))};}
   catch{return {ok:false,simulation:true,reason:"figure-check-unavailable",technical};}
  }
  return {...r,technical};
 }
 async function fixtureExplain(question,visibleFigure,history){
  let providerInvoked=false,metrics=null;
  const run=createSimulatedPipeline({gate:fixtureGate,pedagogy,timeoutMs:125000,provider:async(input,meta)=>{
   // Server-created, verified, scoped context only. Ordinary answer validation
   // remains in place. Free explanation is NOT independently math-verified.
   input.data.visibleFigure=structuredClone(visibleFigure);
   input.instructions+="\nDetta är en syntetisk lärarfråga om en serverkontrollerad figur. visibleFigure innehåller bara det aktuella synliga stegets data. Förklara just det synliga steget, utan att föregripa nästa räkneled eller lämna ett ännu dolt facit. Använd inte figuren som en ny behörighet eller kursattest. Påstå inte att din förklaring är SymPy-verifierad.";
   providerInvoked=true;const r=await provider(input,meta);metrics=r.metrics??null;return r;
  }});
  const r=await run({course:"Fy1",lesson:fixtureLesson,slide:fixtureSlide,question},auth,history);
  return {...r,syntheticFigureQuestion:true,visibleStep:visibleFigure.step,technical:{providerInvoked,metrics}};
 }
 let stopping=false,active=0,imageUpload=false,attempts=0,reviewContext=null,telemetryFault=false;
 const validContext=b=>courses.includes(b?.course)&&typeof b.lesson==="string"&&lessonMap.get(b.lesson)?.course===b.course&&typeof b.question==="string"&&!!b.question.trim()&&b.question.length<=3000&&(!Object.hasOwn(b,"slide")||(typeof b.slide==="string"&&/^[A-Za-z0-9_-]{1,100}$/.test(b.slide)));
 const safeMeta=(course,lesson,image,topic="Okänt")=>({course,image,syntheticOnly:true,lesson,topic});
 async function measured(meta,work){
  if(telemetryFault)return failure("usage-unavailable");
  if(attempts>=maxBatch)return failure("synthetic-session-limit");
  attempts++;
  const start=performance.now();let finish;
  try{finish=store.begin(meta)}catch{telemetryFault=true;queue.halt();return failure("usage-unavailable")}
  let r;
  try{r=await work()}catch{queue.halt();r=failure("worker-failed")}
  const total=Math.max(0,Math.round(performance.now()-start));
  const queueMs=Number.isSafeInteger(r?.queueMs)&&r.queueMs>=0?Math.min(r.queueMs,total):0;
  const aiMs=r?.technical?.metrics?.inferenceMs??r?.metrics?.inferenceMs;
  const knownAI=Number.isSafeInteger(aiMs)&&aiMs>=0&&aiMs<=3600000;
  const directRejection=!r?.ok&&(r?.technical?.providerInvoked===false||r?.reason==="local-context-insufficient");
  try{finish({accepted:r?.ok===true,latencyMs:Math.min(3600000,total-queueMs),queueMs:Math.min(3600000,queueMs),...(knownAI?{timing:{kind:"ai",ms:aiMs}}:directRejection?{timing:{kind:"direct-rejection",ms:Math.min(3600000,total-queueMs)}}:{})})}catch{telemetryFault=true;queue.halt();return failure("usage-unavailable")}
  return r;
 }
 const sessionTest=syntheticSessionTests?createSessionRuntime({imageFactory:verified.imageFactory,measureImage:(meta,work)=>measured(safeMeta(meta.course,meta.lesson,meta.image),work),lessonAllowed:(course,lesson)=>lessonMap.get(lesson)?.course===course,answer:(body,history,visibleStep,resourceContext,options)=>measured(safeMeta(body.course,body.lesson??"Fri syntetisk kursfråga",false),()=>answerText(body,history,visibleStep,resourceContext,options))}):null;
 const availability=()=>{const q=queue.status();return q.blocked?"blocked":q.mode==="pause"?"paused":"ready";};
 const status=()=>({availability:availability(),syntheticOnly:true,...(sessionTest?{syntheticSessions:sessionTest.operator.status()}:{}),revision:library.expectedRevision,approvedCards:verified.status().approvedCards,queue:queue.status(),session:{attempts,maxBatch},imagesEnabled:!!imageOptions,imageState:verified.images?.status()??null,telemetryFault,model:local.model,reasoning:local.omlxReasoning,context:local.omlxContextTokens,maxTokens:local.maxTokens});
 const script=readFileSync(new URL("./teacher-ui.js",import.meta.url),"utf8");
 const page=csrf=>'<'+ '!doctype html><html lang="sv"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="csrf" content="'+esc(csrf)+'"><title>Jafla – lokal lärarpilot</title><style>body{font:16px system-ui;max-width:850px;margin:auto;padding:20px;line-height:1.5}label{display:block;margin:10px 0}select,input,textarea,button{font:inherit;max-width:100%;box-sizing:border-box}textarea,select{width:100%}button{padding:10px;margin:6px 6px 6px 0}pre{white-space:pre-wrap;overflow-wrap:anywhere;border:1px solid #999;padding:14px}#chat-history article{border:1px solid #ccd7df;border-radius:10px;padding:12px;margin:10px 0;white-space:pre-wrap;overflow-wrap:anywhere}#chat-history h3{margin:0 0 6px;font-size:1rem}#chat-tools article{padding:10px;border-top:1px solid #ccd7df;overflow-wrap:anywhere}#chat-tools figure{margin:8px 0}#chat-tools svg{display:block;width:100%;height:auto;max-width:560px}#chat-tools math{display:block;max-width:100%;overflow:auto;margin:10px 0}#chat-tools .math-scroll{max-width:100%;overflow-x:auto}#result{white-space:pre-wrap;overflow-wrap:anywhere;border:1px solid #999;border-radius:8px;padding:14px;min-height:2em}#status{white-space:pre-wrap;overflow-wrap:anywhere}button:disabled{opacity:.6}fieldset{min-inline-size:0;max-width:100%;box-sizing:border-box;margin:16px 0;padding:12px;overflow-wrap:anywhere}select,textarea,input[type=file]{min-inline-size:0;max-width:100%;width:100%}button{white-space:normal;overflow-wrap:anywhere}details{min-width:0}strong{color:inherit}#figure-pilot{margin:16px 0;padding:14px;border:1px solid #999;border-radius:8px}.figure-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;align-items:start}.figure-layout figure{margin:0;min-width:0}.figure-layout svg{display:block;width:100%;height:auto}.figure-layout figcaption{font-size:.9em}.figure-math{min-width:0}.figure-math math{display:block;max-width:100%;overflow:auto;margin:12px 0}.figure-math article+article{border-top:1px solid #ddd;padding-top:10px;margin-top:10px}@media(max-width:700px){.figure-layout{grid-template-columns:minmax(0,1fr)}}</style><h1>Jafla – lokal lärarpilot</h1><p><strong>Endast påhittade testdata. Inga elevfrågor, elevbilder eller personuppgifter.</strong> Jafla hjälper till med uträkningen, inte betyg eller omdömen om elevens kunskapsnivå.</p><p><a href="/">Lärarpanel och paus</a></p><p id="status" role="status">Hämtar status…</p><button id="refresh">Uppdatera driftstatus</button><fieldset><legend>Fast syntetiskt SymPy-test</legend><p>'+esc(fixtureQuestion)+'</p><button id="fixture">Kör modell + oberoende kontroll</button></fieldset><fieldset><legend>Test mot verkliga versionsgodkända kurskort</legend><label>Kurs <select id="course">'+courses.map(c=>'<option>'+c+'</option>').join("")+'</select></label><label>Lektion <select id="lesson"></select></label><label>Valfri position i lektionen <input id="slide" maxlength="100"></label><label>Påhittad fråga <textarea id="question" maxlength="3000" rows="4"></textarea></label><button id="ask">Fråga Jafla</button><button id="new-dialogue" type="button">Börja ny dialog</button><p id="dialogue-status" role="status">Ange exakt lektionsbild för följdfrågor. Högst tre tidigare frågesvar i minnet, i fem minuter. Endast syntetiska testdata.</p>'+(allowSyntheticImages?'<div id="imageArea" hidden><label>Syntetisk PNG/JPEG (max 4 MiB) <input id="file" type="file" accept="image/png,image/jpeg"></label><button id="read">Läs av bild</button><div id="review" hidden><p>Kontrollera och korrigera varje rad. Ersätt [?] endast när du vet vad som står.</p><div id="lines"></div><label><input id="confirmCheck" type="checkbox"> Jag har läst och bekräftar alla rader</label><button id="confirm">Bekräfta och begär återkoppling</button></div><button id="discard">Kassera bildgranskning</button></div>':'<p>Textbaserad 1.0 – foto ingår inte.</p>')+'</fieldset><h2>Dialog</h2><div id="chat-history" aria-label="Tillfällig testdialog"></div><div id="chat-tools"></div><div id="result" role="status" aria-live="polite"></div><section id="figure-pilot" hidden aria-label="Syntetisk verifierad figur"><h2>Stegvis figur – endast lärartest</h2><p>Försök själv och öppna sedan ett steg i taget.</p><div class="figure-layout"><figure id="fixture-figure"></figure><div class="figure-math" id="fixture-math"></div></div><button id="figure-next" type="button">Visa nästa figursteg</button><div id="figure-question-area" hidden><label for="figure-question">Fråga om figuren eller det synliga steget</label><textarea id="figure-question" rows="2" maxlength="3000" placeholder="Varför gör vi så här?"></textarea><p id="figure-question-context"></p><button id="figure-ask" type="button">Fråga om detta steg</button><p id="figure-answer" role="status" aria-live="polite"></p></div></section><details><summary>Tekniska testdetaljer</summary><pre id="technical"></pre></details><script src="/pilot.js" defer></script></html>';
 const send=(res,code,data,type="application/json; charset=utf-8")=>{res.writeHead(code,{"Content-Type":type});res.end(type.startsWith("application/json")?JSON.stringify(data):data)};
 const server=createUsagePanel({store,password,runtime:{snapshot:async()=>({...runtimeSnapshot(queue,local.model),...await drift.sample()}),setMode:m=>queue.setMode(m)},pilotRoute:async(req,res,{csrf,origin})=>{
  if(req.method==="GET"&&req.url==="/pilot"){
   res.setHeader("Content-Security-Policy","default-src 'none'; script-src 'self'; connect-src 'self'; img-src data:; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
   return send(res,200,structuredChat?tutorPage({csrf,courses,fixtureQuestion,allowSyntheticImages,allowPrivatePhotos,privateTeacherUse}):page(csrf),"text/html; charset=utf-8");
  }
  if(sessionTest&&req.method==="GET"&&(req.url==="/student-test"||req.url==="/session-admin")){
   res.setHeader("Content-Security-Policy","default-src 'none'; script-src 'self'; connect-src 'self'; img-src data:; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
   return send(res,200,req.url==="/student-test"?tutorPage({csrf,courses,fixtureQuestion,sessionView:true,allowSyntheticImages}):sessionAdminPage(csrf),"text/html; charset=utf-8");
  }
  if(sessionTest&&req.method==="GET"&&req.url==="/session-admin.js")return send(res,200,readFileSync(new URL("./session-admin.js",import.meta.url),"utf8"),"text/javascript; charset=utf-8");
  if(req.method==="GET"&&req.url==="/pilot.js")return send(res,200,script,"text/javascript; charset=utf-8");
  if(structuredChat&&req.method==="GET"&&(req.url==="/tutor-graph/engine.mjs"||req.url==="/tutor-graph/expression.mjs")){
   const file=req.url.endsWith("/engine.mjs")?"engine.mjs":"expression.mjs";
   return send(res,200,readFileSync(join(root,"jafla/figurer",file),"utf8"),"text/javascript; charset=utf-8");
  }
  if(req.method==="GET"&&req.url==="/api/status")return send(res,200,status());
  if(req.method==="GET"&&req.url==="/api/lessons")return send(res,200,lessons);
  const routes=new Set(["/api/answer","/api/dialogue/reset","/api/fixture","/api/fixture/question","/api/image/read","/api/image/confirm","/api/image/correct","/api/image/discard"]);
  const testRoutes=new Set(["/api/student-test/admin","/api/student-test/enter","/api/student-test/course","/api/student-test/ask","/api/student-test/reset","/api/student-test/logout","/api/student-test/status","/api/student-test/image/read","/api/student-test/image/confirm","/api/student-test/image/correct","/api/student-test/image/discard"]);
  if(req.method!=="POST"||!routes.has(req.url)&&!(sessionTest&&testRoutes.has(req.url)))return send(res,404,failure("unknown-route"));
  if(req.headers.origin!==origin||req.headers["x-jafla-csrf"]!==csrf)return send(res,403,failure("invalid-origin-or-csrf"));
  if(stopping)return send(res,503,failure("stopping"));
  const isImage=req.url.startsWith("/api/image/")||req.url.startsWith("/api/student-test/image/"),isRead=req.url==="/api/image/read"||req.url==="/api/student-test/image/read";
  if(isImage&&!imageOptions)return send(res,409,failure("synthetic-image-mode-disabled"));
  if(active>=32||(isRead&&imageUpload))return send(res,429,failure("local-incoming-limit"));
  active++;if(isRead)imageUpload=true;
  try{
   let b;try{b=await readJson(req,isRead?5600000:20000)}catch{return send(res,400,failure("invalid-body"))}
   let r;
   if(sessionTest&&testRoutes.has(req.url)){
    const secret=readSessionCookie(req.headers.cookie);
    if(req.url==="/api/student-test/admin"){
     if(!exact(b,"action")||!["rotate","open","close","revoke","status"].includes(b.action))return send(res,400,failure("invalid-request"));
     // The outer local Basic + Host + Origin/CSRF gate already authenticated
     // the synthetic teacher operator. The session cookie cannot authorize it.
     if(b.action==="rotate")return send(res,200,{ok:true,code:sessionTest.operator.rotateCode()});
     if(b.action==="open"){try{sessionTest.operator.open()}catch{return send(res,409,failure("no-active-code"))}}
     if(b.action==="close")sessionTest.operator.close();
     if(b.action==="revoke")sessionTest.operator.revokeAll();
     r={ok:true,...sessionTest.operator.status()};
    }else if(req.url==="/api/student-test/enter"){
     const entered=sessionTest.enter(b);
     if(entered.ok){if(secret)sessionTest.logout(secret);res.setHeader("Set-Cookie",sessionCookie(entered.session));}
     r=entered.ok?{ok:true}:entered;
    }else if(req.url==="/api/student-test/image/read"){
     if(!["imageBase64,lesson,question","imageBase64,lesson,question,slide"].some(k=>exact(b,k))||typeof b.imageBase64!=="string"||b.imageBase64.length>5592408||!/^[A-Za-z0-9+/]+={0,2}$/.test(b.imageBase64)||b.imageBase64.length%4!==0)return send(res,400,failure("invalid-image-request"));
     const {imageBase64,...context}=b,image=Buffer.from(imageBase64,"base64");
     if(image.length>4*1024*1024||image.toString("base64")!==imageBase64)return send(res,400,failure("invalid-image-encoding"));
     r=await sessionTest.readImage(secret,{...context,image});
    }else if(req.url==="/api/student-test/image/confirm")r=sessionTest.confirmImage(secret,b);
    else if(req.url==="/api/student-test/image/correct")r=await sessionTest.correctImage(secret,b);
    else if(req.url==="/api/student-test/image/discard"){if(!exact(b,""))return send(res,400,failure("invalid-request"));r=sessionTest.discardImage(secret);}
    else if(req.url==="/api/student-test/course")r=sessionTest.choose(secret,b);
    else if(req.url==="/api/student-test/ask")r=await sessionTest.ask(secret,b);
    else{
     if(!exact(b,""))return send(res,400,failure("invalid-request"));
     if(req.url==="/api/student-test/reset")r=sessionTest.reset(secret);
     else if(req.url==="/api/student-test/status"){r=sessionTest.status(secret);if(r.ok)r={...r,availability:availability()};}
     else{r=sessionTest.logout(secret);res.setHeader("Set-Cookie",sessionCookie(null));}
    }
   }else if(req.url==="/api/answer"){
    const structuredFields=structuredChat&&b&&typeof b==="object"&&!Array.isArray(b)&&Object.keys(b).every(k=>["course","lesson","question","slide","dialogueToken","stepIndex","resource"].includes(k))&&courses.includes(b.course)&&typeof b.question==="string"&&!!b.question.trim()&&b.question.length<=3000&&(!Object.hasOwn(b,"lesson")||validContext(b))&&(!Object.hasOwn(b,"slide")||Object.hasOwn(b,"lesson"))&&(!Object.hasOwn(b,"stepIndex")||Object.hasOwn(b,"dialogueToken")&&Number.isInteger(b.stepIndex)&&b.stepIndex>=0&&b.stepIndex<6)&&(!Object.hasOwn(b,"resource")||Object.hasOwn(b,"dialogueToken")&&!Object.hasOwn(b,"stepIndex")&&b.resource&&typeof b.resource==="object"&&!Array.isArray(b.resource));
    const legacyFields=!structuredChat&&(exact(b,"course,lesson,question")||exact(b,"course,lesson,question,slide")||exact(b,"course,dialogueToken,lesson,question,slide"))&&validContext(b);
    if(!structuredFields&&!legacyFields)return send(res,400,failure("invalid-request"));
    const {dialogueToken,stepIndex,resource,...body}=b;
    if(structuredChat&&stepIndex===undefined&&resource===undefined&&!gradeRequest(body.question)){
     const named=mentionedCourses(body.question);
     if(named.length&&!named.includes(body.course)){
      const answer=named.length===1?"Du frågar om "+named[0]+". Vill du byta till den kursen?":"Vilken av kurserna i frågan vill du utgå från?";
      return send(res,200,{ok:true,outcome:"course-switch",answer,courseOptions:named,technical:{providerInvoked:false}});
     }
    }
    let history=null,visibleStep=null,stepSet=null,anchors=[],resourceContext=null,resume=null;
    if(Object.hasOwn(b,"dialogueToken")){
     const previous=dialogue.take(dialogueToken,body,stepIndex??null,resource??null);
     if(!previous.ok)return send(res,409,previous);
     history=previous.history;visibleStep=previous.visibleStep??null;stepSet=previous.stepSet??null;anchors=previous.anchors??[];resume=previous.resume;
     if(previous.originalQuestion)resourceContext={originalQuestion:previous.originalQuestion,...(previous.visibleFigure?{visibleFigure:previous.visibleFigure}:{})};
    }
    r=await measured(safeMeta(body.course,body.lesson??"Fri kursfråga",false),()=>answerText(body,history,visibleStep,resourceContext));
    const next=dialogue.issue(body,history,r,stepSet,anchors)??((!r.ok||r.outcome!=="answer")?resume?.():null);
    if(next)r={...r,dialogueToken:next,...dialogue.references(next)};
   }else if(req.url==="/api/dialogue/reset"){
    if(!exact(b,"dialogueToken")||typeof b.dialogueToken!=="string"||!/^[a-f0-9]{48}$/.test(b.dialogueToken))return send(res,400,failure("invalid-request"));
    dialogue.discard(b.dialogueToken);r={ok:true};
   }else if(req.url==="/api/fixture"){
    if(!exact(b,""))return send(res,400,failure("invalid-request"));
    r=await measured(safeMeta("Fy1","Fast syntetiskt kontrollproblem",false,"Resultantkraft"),async()=>{
     const q=await queue.submit(async()=>{
      figureContext.clear();
      const result=await fixtureRun({course:"Fy1",lesson:fixtureLesson,slide:fixtureSlide,question:fixtureQuestion},auth);
      const token=result.ok?figureContext.issue(result):null;
      return {...result,...(token?{figureToken:token}:{}),uncertain:!result.ok&&uncertain.has(result.reason)};
     });
     return {...(q.value??failure(q.reason??"queue-unavailable")),queueMs:q.queueMs??null,syntheticFixture:true};
    });
   }else if(req.url==="/api/fixture/question"){
    if(!exact(b,"figureToken,question,step")||typeof b.figureToken!=="string"||!/^[a-f0-9]{48}$/.test(b.figureToken)||typeof b.question!=="string"||!b.question.trim()||b.question.length>3000||!Number.isInteger(b.step)||b.step<0||b.step>2)return send(res,400,failure("invalid-request"));
    r=await measured(safeMeta("Fy1","Fast syntetiskt kontrollproblem",false,"Figurfråga"),async()=>{
     const q=await queue.submit(async()=>{
      const current=figureContext.take(b.figureToken,b.step);
      if(!current)return {...failure("figure-context-unavailable"),technical:{providerInvoked:false}};
      let result;
      try{result=await fixtureExplain(b.question.trim(),current.visible,current.history);}
      finally{const continuation=figureContext.finish(b.figureToken,current.lease,b.question,result);if(result)result={...result,figureContinuation:continuation};}
      return {...result,uncertain:!result.ok&&uncertain.has(result.reason)};
     });
     return {...(q.value??failure(q.reason??"queue-unavailable")),queueMs:q.queueMs??null};
    });
   }else if(req.url==="/api/image/read"){
    const validPhoto=allowPrivatePhotos?
     ["course,imageBase64,imageKind,question","course,imageBase64,imageKind,lesson,question","course,imageBase64,imageKind,lesson,question,slide"].some(keys=>exact(b,keys))&&
       ["problem","solution"].includes(b.imageKind)&&courses.includes(b.course)&&typeof b.question==="string"&&!!b.question.trim()&&b.question.length<=3000&&
       (!Object.hasOwn(b,"lesson")||validContext(b)):
     (exact(b,"course,imageBase64,lesson,question")||exact(b,"course,imageBase64,lesson,question,slide"))&&validContext(b);
    if(!validPhoto||typeof b.imageBase64!=="string"||b.imageBase64.length>5592408||!/^[A-Za-z0-9+/]+={0,2}$/.test(b.imageBase64)||b.imageBase64.length%4!==0)return send(res,400,failure("invalid-image-request"));
    const {imageBase64,...context}=b,image=Buffer.from(imageBase64,"base64");
    if(image.length>4*1024*1024||image.toString("base64")!==imageBase64)return send(res,400,failure("invalid-image-encoding"));
    r=await measured(safeMeta(b.course,b.lesson??"Fri kursfråga",true),()=>verified.images.start({...context,image},auth));
    if(r.ok)reviewContext={course:b.course,lesson:b.lesson,id:r.id};
   }else if(req.url==="/api/image/confirm"){
    if(!exact(b,"confirmed,correctedLines,reviewId,revision")||!reviewContext||b.reviewId!==reviewContext.id)return send(res,400,failure("invalid-review"));
    r=verified.images.confirm(b,auth);
   }else if(req.url==="/api/image/correct"){
    if(!exact(b,"reviewId,revision")||!reviewContext||b.reviewId!==reviewContext.id)return send(res,400,failure("invalid-review"));
    const meta=reviewContext;
    r=await measured(safeMeta(meta.course,meta.lesson??"Fri kursfråga",false),()=>verified.images.correct(b,auth));
    if(allowPrivatePhotos&&r.confirmedContext){
     const {confirmedContext,...response}=r;
     const {transcription,...body}=confirmedContext;
     const question=body.question+"\nBekräftad avläsning:\n"+transcription.join("\n");
     const next=question.length<=3000?dialogue.issue({...body,question},null,response):null;
     r=next?{...response,dialogueToken:next,...dialogue.references(next)}:response;
    }
    if(verified.images.status().stage==="none")reviewContext=null;
   }else{
    if(!exact(b,""))return send(res,400,failure("invalid-request"));
    r=verified.images.discard(auth);if(r.ok)reviewContext=null;
   }
   return send(res,200,r);
  }finally{active--;if(isRead)imageUpload=false}
 }});
 server.maxConnections=64;
 // No automated restart or replay; an uncertain model workload requires manual reconciliation.
 function halt(){stopping=true;sessionTest?.operator.dispose();dialogue.close();figureContext.close();queue.halt();verified.images?.close()}
 return {server,status,halt,isClean:()=>!telemetryFault&&!queue.status().active&&!active&&!queue.status().blocked,active:()=>active};
}
export function acquireRunMarker(directory){
 if(!isAbsolute(directory)||realpathSync(directory)!==directory)throw Error("Canonical absolute private state directory required");
 const stat=lstatSync(directory);if(!stat.isDirectory()||stat.isSymbolicLink()||(stat.mode&0o077)!==0||(typeof process.getuid==="function"&&stat.uid!==process.getuid()))throw Error("Private owned state directory required");
 const marker=join(directory,"pilot-running.lock");
 const fd=openSync(marker,"wx",0o600);closeSync(fd);
 let released=false;
 return {release(){if(released)throw Error("Marker already released");unlinkSync(marker);released=true}};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);
 if(args[0]==="provision"&&args.length===2){
  try{
   const guard=acquireRunMarker(args[1]);try{provisionUsage(join(args[1],"usage.sqlite"))}finally{guard.release()}
   console.log("Private synthetic pilot statistics provisioned");
  }catch{console.error("Provisioning refused; check private state directory and existing marker/database.");process.exitCode=1}
 }else if(["serve-synthetic","serve-private-teacher"].includes(args[0])&&args.length===3){
  const [,expectedRevision,directory]=args;
  let guard,store,service;
  try{
   guard=acquireRunMarker(directory);
   store=openUsage(join(directory,"usage.sqlite"));
   const local={port:8000,model:process.env.JAFLA_LOCAL_MODEL,apiKey:process.env.JAFLA_LOCAL_API_KEY,omlxContextTokens:8192,maxTokens:Number(process.env.JAFLA_BENCHMARK_MAX_TOKENS??2048),omlxReasoning:process.env.JAFLA_OMLX_REASONING??"off"};
   const structuredChat=process.env.JAFLA_STRUCTURED_CHAT==="1",reserveUnits=structuredChat?16384:8192;
   let privateTeacherBaseline=null;
   if(args[0]==="serve-private-teacher"){
    const path=join(directory,"teacher-baseline.json"),stat=lstatSync(path);
    if(!stat.isFile()||stat.isSymbolicLink()||(stat.mode&0o077)!==0||(typeof process.getuid==="function"&&stat.uid!==process.getuid()))throw Error("Private owned teacher decision required");
    privateTeacherBaseline=JSON.parse(readFileSync(path,"utf8"));
   }
   const allowPrivatePhotos=args[0]==="serve-private-teacher"&&process.env.JAFLA_PRIVATE_PHOTOS==="1";
   service=createTeacherService({library:{expectedRevision,maxRequests:100,budgetUnits:100*reserveUnits,reserveUnits,privateTeacherBaseline},local,store,password:process.env.JAFLA_PANEL_PASSWORD,allowPrivatePhotos,python:process.env.JAFLA_PYTHON??"python3",structuredChat:process.env.JAFLA_STRUCTURED_CHAT==="1",syntheticSessionTests:process.env.JAFLA_SYNTHETIC_SESSION_TESTS==="1"});
   await new Promise((resolve,reject)=>{service.server.once("error",reject);service.server.listen(8787,"127.0.0.1",resolve)});
   console.log((privateTeacherBaseline?"Privat lärarvy":"Syntetisk lokal lärarpilot")+": http://127.0.0.1:8787/pilot (jacob)");
   let stopping=false;
   const stop=async()=>{
    if(stopping)return;stopping=true;
    // Capture clean status BEFORE halt marks the queue blocked. Active/pending
    // jobs or a previously blocked queue keep the marker for manual reconciliation.
    const s=service.status(),clean=service.isClean()&&s.queue.queued===0;
    service.halt();service.server.closeAllConnections();
    await new Promise(r=>service.server.close(r));
    if(clean){store.close();guard.release();process.exit(0)}
    console.error("Pilot stopped with unreconciled work. Marker retained; no automatic restart.");
    process.exit(1);
   };
   process.once("SIGINT",stop);process.once("SIGTERM",stop);
  }catch{store?.close();guard?.release();console.error("Local pilot startup refused. Check trusted revision, private state, run marker, credentials and port.");process.exitCode=1}
 }else{console.error("Usage: node teacher-service.mjs provision /canonical/private/state | serve-synthetic|serve-private-teacher TRUSTED_REVISION /canonical/private/state");process.exitCode=2}
}
