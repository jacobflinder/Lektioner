import assert from "node:assert/strict";
import http from "node:http";
import {execFileSync} from "node:child_process";
import {mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {DatabaseSync} from "node:sqlite";
import {createTeacherService,acquireRunMarker} from "./teacher-service.mjs";
import {openUsage,provisionUsage} from "./usage-store.mjs";
const revision=process.argv[2],directory=mkdtempSync(join(tmpdir(),"jafla-service-")),db=join(directory,"usage.sqlite");
const password="synthetic-local-password-long-enough";
let calls=[],mode="normal",n=0;
const test=(v,m)=>{assert.ok(v,m);n++};
const engine=http.createServer(async(req,res)=>{
 let raw="";for await(const c of req)raw+=c;
 const b=raw?JSON.parse(raw):null;calls.push({path:req.url,b,authorization:req.headers.authorization});
 if(req.url==="/api/status")return res.end(JSON.stringify({status:"ok",version:"0.8.5",loaded_models:["synthetic-local"],model_memory_used:19000000000}));
 if(req.url==="/v1/tokenize")return res.end(JSON.stringify({count:100,max_model_len:8192,tokens:Array(100).fill(1)}));
 const image=Array.isArray(b.messages[1].content);
 const data=image?null:JSON.parse(b.messages[1].content);
 const content=image?{lines:[{text:"m=4 kg",uncertain:false},{text:"a=[?]",uncertain:true}]}:
  mode==="private"?{outcome:"answer",answer:"Använd kraftresultanten och massan.",citations:[data.evidence[0].id],steps:[],suggestions:[],figure:null}:
  data.visibleFigure?{outcome:"answer",answer:"Krafterna har motsatta riktningar.",citations:[data.evidence[0].id]}:{expected:mode==="wrong"?"99":"2"};
 res.end(JSON.stringify({usage:{prompt_tokens:100,completion_tokens:30,total_tokens:130},choices:[{finish_reason:"stop",message:{role:"assistant",content:JSON.stringify(content)}}]}));
});
await new Promise(r=>engine.listen(0,"127.0.0.1",r));
let service,privateService,store;
try{
 const marker=acquireRunMarker(directory);assert.throws(()=>acquireRunMarker(directory));n++;marker.release();acquireRunMarker(directory).release();
 provisionUsage(db);store=openUsage(db);
 service=createTeacherService({library:{expectedRevision:revision,maxRequests:100,budgetUnits:819200,reserveUnits:8192},local:{port:engine.address().port,model:"synthetic-local",apiKey:"local-test-key",maxTokens:2048,omlxContextTokens:8192,omlxReasoning:"off"},store,password,allowSyntheticImages:true});
 await new Promise(r=>service.server.listen(0,"127.0.0.1",r));
 const origin="http://127.0.0.1:"+service.server.address().port,authorization="Basic "+Buffer.from("jacob:"+password).toString("base64"),headers={Authorization:authorization};
 test((await fetch(origin+"/pilot")).status===401,"unauthenticated UI");
 test((await fetch(origin+"/api/status")).status===401,"unauthenticated status");
 const page=await (await fetch(origin+"/pilot",{headers})).text(),csrf=page.match(/name="csrf" content="([a-f0-9]{64})"/)?.[1];
 test(!!csrf&&page.includes("Endast påhittade testdata"),"actual pilot UI");
 const post=async(path,b,patch={})=>{const r=await fetch(origin+path,{method:"POST",headers:{...headers,Origin:origin,"X-Jafla-CSRF":csrf,"Content-Type":"application/json",...patch},body:JSON.stringify(b)});return {status:r.status,data:await r.json()}};
 test((await post("/api/fixture",{},{Origin:"https://bad.invalid"})).status===403&&calls.length===0,"origin guard");
 test((await post("/api/fixture",{},{ "X-Jafla-CSRF":"wrong"})).status===403&&calls.length===0,"CSRF guard");
 test((await post("/api/fixture",{teacher:true})).status===400&&calls.length===0,"no client authorization fields");
 const catalog=await (await fetch(origin+"/api/lessons",{headers})).json(),lesson=catalog.find(c=>c.course==="Fy1").url;
 const question={course:"Fy1",lesson,question:"PRIVATE_SYNTHETIC_QUESTION"};
 const forged=await post("/api/answer",{...question,slide:"bild-1",dialogueToken:"a".repeat(48)});
 test(forged.status===409&&forged.data.reason==="dialogue-context-unavailable"&&calls.length===0,"forged continuation denied before provider");
 test((await post("/api/answer",{...question,previousTurns:[{question:"x",answer:"y"}]})).status===400&&calls.length===0,"client history denied");
 test((await post("/api/dialogue/reset",{dialogueToken:"a".repeat(48)},{"X-Jafla-CSRF":"wrong"})).status===403,"reset retains CSRF gate");
 const grade=await post("/api/answer",{...question,question:"Är jag godkänd? Ge mig en A-uppgift."});test(grade.data.outcome==="tutoring-boundary"&&calls.length===0,"grade request neutral, no model");
 test((await post("/api/answer",{...question,transcription:["x=2"]})).status===400,"no direct confirmation bypass");
 test((await post("/api/answer",{...question,lesson:"fy2/kapitel-1/test/"})).status===400,"catalogue context checked");
 if(service.status().approvedCards===0){
  const r=await post("/api/answer",question);test(r.data.reason==="no-approved-sources"&&calls.length===0,"actual verified gate denies before model");
 }
 let r=await post("/api/fixture",{});
 test(r.data.ok&&r.data.outcome==="calculation-check"&&r.data.mathCheck.rows[1].text==="2"&&r.data.syntheticFixture,"end-to-end real SymPy + model mock");
 test(r.data.figureStates?.length===3&&r.data.figureStates[0].result===null&&r.data.figureStates[0].math.length===0&&r.data.figureStates[2].result.acceleration.signed===2,"server-bound figure states match actual SymPy control");
 test(calls.length===2&&calls.every(c=>c.authorization==="Bearer local-test-key")&&calls[1].b.response_format.type==="json_schema"&&calls[1].b.response_format.json_schema.strict===true&&calls[1].b.tool_choice==="none","authenticated strict bound schema and no tools");
 const figureAccessToken=r.data.figureToken;
 test(typeof figureAccessToken==="string"&&figureAccessToken.length===48,"opaque figure figureAccessToken issued after independent control");
 const beforeFigure=calls.length;
 test((await post("/api/fixture/question",{figureToken:figureAccessToken,step:0,question:"Varför?",givens:{mass:99}})).status===400&&calls.length===beforeFigure,"client givens rejected");
 test((await post("/api/fixture/question",{figureToken:figureAccessToken,step:3,question:"Varför?"})).status===400&&calls.length===beforeFigure,"invalid step rejected");
 test((await post("/api/fixture/question",{figureToken:"a".repeat(48),step:0,question:"Varför?"})).data.reason==="figure-context-unavailable"&&calls.length===beforeFigure,"unknown figure rejected before model");
 for(let step=0;step<3;step++){
  const questionText=step===0?"Varför är krafterna motriktade?":step===1?"Varför då?":"Hur använder jag det här?";
  const result=await post("/api/fixture/question",{figureToken:figureAccessToken,step,question:questionText});
  const data=JSON.parse(calls.at(-1).b.messages[1].content),v=data.visibleFigure;
  test(result.data.ok&&result.data.syntheticFigureQuestion&&result.data.visibleStep===step&&result.data.mathCheck.status==="not-requested","model explanation explicitly not verified");
  test(v.step===step&&v.givens.massKg==="4"&&v.givens.rightForceN==="12"&&v.givens.leftForceN==="4"&&v.lesson==="fy1/kapitel-1/synthetic-service-test/","server-owned exact givens and scope");
  test((step===0?!Object.hasOwn(v,"visibleResultantN"):v.visibleResultantN===8)&&(step<2?!Object.hasOwn(v,"visibleAccelerationMps2"):v.visibleAccelerationMps2===2),"only visible step results supplied");
  test(!JSON.stringify(data).includes(figureAccessToken)&&!Object.hasOwn(v,"svg")&&!Object.hasOwn(v,"math"),"no figure token or markup in prompt");
  test(step===0?!Object.hasOwn(data,"previousTurns"):data.previousTurns.length===step&&data.previousTurns[0].question==="Varför är krafterna motriktade?","same-figure prior dialogue accompanies subsequent questions");
  test(result.data.figureContinuation===(step<2),"continuation availability follows limit");
  if(step===1){const beforeRegression=calls.length;test((await post("/api/fixture/question",{figureToken:figureAccessToken,step:0,question:"Tillbaka"})).data.reason==="figure-context-unavailable"&&calls.length===beforeRegression,"no later dialogue leaks into earlier step");}
 }
 const used=calls.length;
 test((await post("/api/fixture/question",{figureToken:figureAccessToken,step:2,question:"En fråga till"})).data.reason==="figure-context-unavailable"&&calls.length===used,"bounded questions per fixture");
 mode="wrong";r=await post("/api/fixture",{});test(r.data.reason==="math-check-mismatch"&&!r.data.answer&&!r.data.figureStates&&!r.data.figureToken,"wrong calculation withheld");
 mode="normal";
 const png=execFileSync("python3",["-B","-c","from PIL import Image; import sys; Image.new('RGB',(16,16),'white').save(sys.stdout.buffer,format='PNG')"]).toString("base64");
 r=await post("/api/image/read",{...question,imageBase64:png});
 test(r.data.ok&&r.data.needsClarification,"image route via actual sanitizer and HTTP mock");
 const read=r.data;let before=calls.length;
 test(!(await post("/api/image/correct",{reviewId:read.id,revision:read.version})).data.ok&&calls.length===before,"cannot correct before confirmation");
 test(!(await post("/api/image/confirm",{reviewId:read.id,revision:read.version,confirmed:true,correctedLines:read.lines})).data.ok,"unresolved symbol denied");
 r=await post("/api/image/confirm",{reviewId:read.id,revision:read.version,confirmed:true,correctedLines:[{text:"m=4 kg",uncertain:false},{text:"a=2",uncertain:false}]});
 test(r.data.ok,"explicit confirmation");
 if(service.status().approvedCards===0){const corrected=await post("/api/image/correct",{reviewId:read.id,revision:r.data.version});test(corrected.data.reason==="no-approved-sources"&&calls.length===before,"no approval bypass through image")}
 else await post("/api/image/discard",{});
 const panel=await (await fetch(origin,{headers})).text();
 test(panel.includes("Lokal lärarpilot")&&panel.includes("Fast syntetiskt kontrollproblem"),"live panel linked with measured aggregate");
 const report=store.report();test(report.timing.aiCount>=2&&report.timing.meanAiMs!==null&&report.timing.directCount>=1,"separate actual AI HTTP timing and rejected-before-inference timing");
 test(panel.includes("oMLX rapporterat modellpoolminne")&&panel.includes("oMLX 0.8.5")&&panel.includes("AI-svarstid (HTTP"),"read-only actual status fields and separate timings");
 test(report.total.images===1&&report.topics.some(x=>x.lesson===lesson&&x.topic==="Okänt"),"actual lesson metadata, unknown topic not fabricated");
 const sql=new DatabaseSync(db);const rows=JSON.stringify(sql.prepare("SELECT * FROM aggregate").all());sql.close();
 test(!rows.includes("PRIVATE_SYNTHETIC_QUESTION")&&!rows.includes("local-test-key")&&!rows.includes("m=4 kg"),"no content or secret in persistent usage");
 const p=await (await fetch(origin,{headers})).text(),token=p.match(/name="csrf" value="([a-f0-9]{64})"/)?.[1];
 await fetch(origin+"/mode",{method:"POST",redirect:"manual",headers:{...headers,Origin:origin,"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({csrf:token,period:"today",mode:"pause"})});
 test(service.status().queue.mode==="pause","panel controls actual shared queue");
 const waiting=post("/api/fixture",{});await new Promise(r=>setTimeout(r,40));test(service.status().queue.queued===1,"real queued request paused");
 await fetch(origin+"/mode",{method:"POST",redirect:"manual",headers:{...headers,Origin:origin,"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({csrf:token,period:"today",mode:"normal"})});
 test((await waiting).data.ok&&service.status().queue.queued===0,"resume releases actual request");
 const packet=JSON.parse(execFileSync(process.execPath,["jafla/kunskap/check-publication.mjs","--review-packet","all"],{maxBuffer:8*1024*1024}));
 const source=packet.lessons.find(p=>p.cards.some(card=>card.id==="newton2"));
 const decision={schema:1,scope:"private-teacher",revision,teacherDecision:"Isolerat syntetiskt HTTP-prov.",lessons:[{
  path:source.path,sourceDigest:source.sourceDigest,cards:source.cards.filter(c=>c.id==="newton2")} ]};
 privateService=createTeacherService({library:{expectedRevision:revision,maxRequests:100,budgetUnits:1638400,reserveUnits:16384,privateTeacherBaseline:decision},
  local:{port:engine.address().port,model:"synthetic-local",apiKey:"local-test-key",maxTokens:2048,omlxContextTokens:8192,omlxReasoning:"off"},store,password,structuredChat:true,allowPrivatePhotos:true});
 await new Promise(resolve=>privateService.server.listen(0,"127.0.0.1",resolve));
 const localOrigin="http://127.0.0.1:"+privateService.server.address().port;
 const privatePage=await(await fetch(localOrigin+"/pilot",{headers})).text();
 const privateCsrf=privatePage.match(/name="csrf" content="([a-f0-9]{64})"/)[1];
 const photoPost=async(path,b)=>{const res=await fetch(localOrigin+path,{method:"POST",headers:{...headers,Origin:localOrigin,"X-Jafla-CSRF":privateCsrf,"Content-Type":"application/json"},body:JSON.stringify(b)});return {status:res.status,data:await res.json()};};
 test(privatePage.includes("Bifoga bild")&&privateService.status().imagesEnabled,"photo control appears in the private chat");
 test((await photoPost("/api/student-test/image/read",{})).status===404,"enabling private photo leaves student routes closed");
 mode="private";
 const photo=await photoPost("/api/image/read",{course:"Fy1",imageKind:"problem",question:"Hur använder jag kraftresultanten?",imageBase64:png});
 test(photo.data.ok&&calls.at(-1).b.messages[0].content.includes("synliga i eventuella figurer"),"private course-wide problem photo uses the visual-reading prompt");
 const imageKey={reviewId:photo.data.id,revision:photo.data.version};
 const beforeReview=calls.length;
 test(!(await photoPost("/api/image/correct",imageKey)).data.ok&&calls.length===beforeReview,"private photo cannot skip confirmation");
 const confirmation=await photoPost("/api/image/confirm",{...imageKey,confirmed:true,correctedLines:[{text:"m=4 kg",uncertain:false},{text:"a=2",uncertain:false}]});
 const feedback=await photoPost("/api/image/correct",{...imageKey,revision:confirmation.data.version});
 test(feedback.data.outcome==="answer"&&feedback.data.citations[0].id==="newton2"&&typeof feedback.data.dialogueToken==="string"&&!Object.hasOwn(feedback.data,"confirmedContext"),"confirmed course-wide photo uses approved sources and a temporary follow-up");
 const sentPhotoText=JSON.parse(calls.at(-1).b.messages[1].content);
 test(sentPhotoText.transcription.join()==="m=4 kg,a=2"&&!JSON.stringify(sentPhotoText).includes("base64"),"only reviewed text reaches the answer model");
 console.log("PASS",n,"authenticated synthetic teacher service assertions; actual SymPy and image sanitation; model mock only");
}finally{for(const running of [privateService,service].filter(Boolean)){running.halt();running.server.closeAllConnections();await new Promise(r=>running.server.close(r));}engine.closeAllConnections();await new Promise(r=>engine.close(r));store?.close();rmSync(directory,{recursive:true,force:true})}
