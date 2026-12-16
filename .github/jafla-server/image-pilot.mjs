// Internal, synthetic teacher-only image pilot. No HTTP endpoint or persistence.
// The existing sanitizer, local provider and review state machine are reused.
import {spawn} from "node:child_process";
import {fileURLToPath} from "node:url";
import {createImageReview} from "./transcription-review.mjs";
const script=fileURLToPath(new URL("./image-sanitize.py",import.meta.url));
const courses=new Set(["Fy1","Fy2","Ma3c","Ma4","Ma5"]);
const folders={Fy1:"fy1",Fy2:"fy2",Ma3c:"mato1c",Ma4:"ma4",Ma5:"ma5"};
const authOK=a=>a?.teacher===true&&a?.syntheticOnly===true;
const fail=reason=>({ok:false,reason});
const pngSignature=Buffer.from([137,80,78,71,13,10,26,10]);
function sanitize(image,python,timeoutMs,signal,privatePhotoMode){
 return new Promise(resolve=>{
  let child,timer,done=false,size=0;const chunks=[];
  const finish=value=>{if(done)return;done=true;clearTimeout(timer);signal?.removeEventListener("abort",stop);resolve(value)};
  const stop=()=>{child?.kill("SIGKILL");finish(null)};
  if(signal?.aborted)return finish(null);
  signal?.addEventListener("abort",stop,{once:true});
  try{
   child=spawn(python,["-B",script,...(privatePhotoMode?["--private-photo"]:[])],{stdio:["pipe","pipe","ignore"],shell:false,env:{PATH:process.env.PATH??"/usr/bin:/bin",PYTHONNOUSERSITE:"1",PYTHONDONTWRITEBYTECODE:"1"}});
   timer=setTimeout(stop,timeoutMs);
   child.on("error",stop);child.stdin.on("error",stop);
   child.stdout.on("data",c=>{if(done)return;size+=c.length;if(size>4*1024*1024)stop();else chunks.push(c)});
   child.on("close",code=>{
    if(done)return;
    const out=Buffer.concat(chunks);
    finish(code===0&&out.length>=8&&out.subarray(0,8).equals(pngSignature)?out:null);
   });
   child.stdin.end(image);
  }catch{stop()}
 });
}
export function createSyntheticImagePilot({provider,answer,enqueue,python="python3",sanitizeTimeoutMs=10000,reviewTtlMs=600000,maxReads=15,reserveUnits=32000,claimRead=()=>true,returnConfirmedContext=false,onReviewCleared=()=>{},privatePhotoMode=false}={}){
 if(typeof claimRead!=="function"||typeof onReviewCleared!=="function"||typeof returnConfirmedContext!=="boolean"||typeof privatePhotoMode!=="boolean")throw Error("Invalid image budget configuration");
 const read=privatePhotoMode?provider?.readPrivatePhoto:provider?.readSyntheticImage;
 if(typeof read!=="function"||typeof answer!=="function"||typeof enqueue!=="function"||typeof python!=="string"||!python||!Number.isSafeInteger(sanitizeTimeoutMs)||sanitizeTimeoutMs<100||sanitizeTimeoutMs>30000||!Number.isSafeInteger(reviewTtlMs)||reviewTtlMs<20||reviewTtlMs>900000||!Number.isSafeInteger(maxReads)||maxReads<1||maxReads>(privatePhotoMode?200:30)||!Number.isSafeInteger(reserveUnits)||reserveUnits<1||reserveUnits>100000)throw Error("Invalid image pilot configuration");
 let busy=false,locked=false,reads=0,review=null,context=null,timer=null,closed=false;
 const lifetime=new AbortController();
 const clear=()=>{clearTimeout(timer);timer=null;review?.discard();review=null;context=null;onReviewCleared()};
 const shapes=privatePhotoMode?["course,image,imageKind,question","course,image,imageKind,lesson,question","course,image,imageKind,lesson,question,slide"]:["course,image,lesson,question","course,image,lesson,question,slide"];
 const checkBody=b=>b&&typeof b==="object"&&!Array.isArray(b)&&shapes.includes(Object.keys(b).sort().join(","))&&courses.has(b.course)&&
  (!privatePhotoMode||["problem","solution"].includes(b.imageKind))&&
  (!Object.hasOwn(b,"lesson")||typeof b.lesson==="string"&&b.lesson.length<=240&&new RegExp("^"+folders[b.course]+"/kapitel-[0-9]+/(?:[a-z0-9_-]+/)+$").test(b.lesson))&&
  (!Object.hasOwn(b,"slide")||typeof b.slide==="string"&&/^[A-Za-z0-9_-]{1,100}$/.test(b.slide))&&typeof b.question==="string"&&!!b.question.trim()&&b.question.length<=3000&&Buffer.isBuffer(b.image)&&b.image.length>0&&b.image.length<=12*1024*1024;
 async function start(body,auth){
  if(!authOK(auth))return fail("teacher-pilot-only");
  if(closed)return fail("session-revoked");
  if(locked)return fail("image-pilot-locked");
  if(busy||review)return fail("image-review-active");
  if(reads>=maxReads)return fail("image-batch-limit");
  if(!checkBody(body))return fail("invalid-image-request");
  busy=true;
  const {course,lesson,question}=body,slide=body.slide;
  const bytes=Buffer.from(body.image);
  try{
   const cleanPng=await sanitize(bytes,python,sanitizeTimeoutMs,lifetime.signal,privatePhotoMode);
   if(closed)return fail("session-revoked");
   if(!cleanPng)return fail("image-rejected");
   const next=createImageReview({course,cleanPng,teacherOnly:true,syntheticOnly:!privatePhotoMode,privateTeacherPhoto:privatePhotoMode});
   const received=await enqueue(async()=>{
    if(closed)return fail("session-revoked");
    if(!claimRead())return fail("image-batch-limit");
    reads++;
    try{
     const mode=privatePhotoMode?{privateTeacherPhoto:true,imageKind:body.imageKind}:{syntheticOnly:true};
     const r=await read({cleanPng,teacherOnly:true,...mode},{reservationUnits:reserveUnits,signal:lifetime.signal});
     if(!Number.isSafeInteger(r?.usageUnits)||r.usageUnits<1||r.usageUnits>reserveUnits){
      locked=true;return {...fail("image-resource-unverified"),uncertain:true};
     }
     return {ok:true,lines:r.lines,metrics:r.metrics};
    }catch{locked=true;return {...fail("image-provider-failed"),uncertain:true}}
   },{signal:lifetime.signal});
   if(closed){next.discard();return fail("session-revoked")}
   if(!received?.ok){next.discard();return {...fail(received?.reason??"image-read-unavailable"),queueMs:received?.queueMs??null}}
   const initial=next.acceptTranscription(received.lines);
   if(!initial.ok){next.discard();return {...initial,queueMs:received.queueMs??null}}
   review=next;context={course,...(lesson?{lesson}:{}),question,...(slide?{slide}:{}),...(privatePhotoMode?{imageKind:body.imageKind}:{})};
   timer=setTimeout(clear,reviewTtlMs);timer.unref?.();
   return {...initial,metrics:received.metrics,queueMs:received.queueMs??null};
  }finally{busy=false}
 }
 function confirm(body,auth){
  if(!authOK(auth))return fail("teacher-pilot-only");
  if(closed)return fail("session-revoked");
  return review?review.confirm(body):fail("no-active-image-review");
 }
 async function correct(body,auth){
  if(!authOK(auth))return fail("teacher-pilot-only");
  if(closed)return fail("session-revoked");
  if(busy||!review||!context||body?.reviewId!==review.status().id||body?.revision!==review.status().version)return fail("invalid-stage-or-version");
  const taken=review.takeForCorrection();
  if(!taken.ok)return taken;
  const {imageKind,...scope}=context;
  const request={...scope,transcription:taken.transcription};
  clear();busy=true;
  try{
   const r=await answer(request,{teacher:true,syntheticOnly:true,imageConfirmed:true,...(imageKind?{imageKind}:{})},null,null,null,{signal:lifetime.signal});
   if(closed)return fail("session-revoked");
   return returnConfirmedContext&&r?.ok?{...r,confirmedContext:request}:r;
  }
  finally{busy=false}
 }
 function discard(auth){if(!authOK(auth))return fail("teacher-pilot-only");if(busy)return fail("image-review-active");clear();return {ok:true}}
 function close(){closed=true;lifetime.abort();clear();}
 return {start,confirm,correct,discard,close,status:()=>({busy,locked,reads,maxReads,stage:review?.status().stage??"none"})};
}
