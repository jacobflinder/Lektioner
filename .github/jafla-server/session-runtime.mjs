// Real session-to-tutor adapter for an explicitly enabled synthetic teacher test.
// No production deployment authority, persistent content or public listener.
import {createHash} from "node:crypto";
import {createStudentAccessPilot} from "./student-access-pilot.mjs";
import {createDialogueContext} from "./dialogue-context.mjs";
const hash=s=>createHash("sha256").update(s).digest("hex");
const exact=(v,k)=>v&&Object.getPrototypeOf(v)===Object.prototype&&Object.keys(v).sort().join(",")===k;
const denied=()=>({ok:false,reason:"access-denied"});
const valid=s=>typeof s==="string"&&/^[A-Za-z0-9_-]{43}$/.test(s);
export const sessionCookieName="jafla_test_session";
export function readSessionCookie(cookie){
 if(typeof cookie!=="string"||cookie.length>4096)return null;
 const matches=cookie.split(";").map(s=>s.trim()).filter(s=>s.startsWith(sessionCookieName+"="));
 if(matches.length!==1)return null;
 const value=matches[0].slice(sessionCookieName.length+1);return valid(value)?value:null;
}
export function sessionCookie(secret){
 if(secret!==null&&!valid(secret))throw Error("Invalid session cookie");
 return sessionCookieName+"="+(secret??"")+"; Path=/api/student-test/; HttpOnly; Secure; SameSite=Strict; Max-Age="+(secret===null?"0":"7200");
}
export function createSessionRuntime({answer,lessonAllowed,accessOptions={},imageFactory=null,measureImage=(_meta,work)=>work()}){
 if(typeof answer!=="function"||typeof lessonAllowed!=="function"||imageFactory!==null&&typeof imageFactory!=="function"||typeof measureImage!=="function")throw Error("Invalid trusted tutor configuration");
 const states=new Map();
 function clear(id){const s=states.get(id);if(!s)return;states.delete(id);s.controller?.abort();s.memory.close();s.images?.close();}
 const access=createStudentAccessPilot({...accessOptions,onInvalidated:clear});
 const stateFor=secret=>{
  const id=hash(secret);let s=states.get(id);
  if(!s){s={memory:createDialogueContext({extended:true,maxSessions:1}),token:null,scope:null,controller:null,images:null,imageMeta:null};states.set(id,s);}
  return s;
 };
 const sameScope=(s,b)=>s.scope===JSON.stringify([b.course,b.lesson??null,b.slide??null]);
 async function ask(secret,b){
  if(!b||Object.getPrototypeOf(b)!==Object.prototype||!Object.keys(b).every(k=>["question","lesson","slide","resource"].includes(k))||typeof b.question!=="string"||!b.question.trim()||b.question.length>3000)return denied();
  const current=access.service.inspect(secret);if(!current.ok||!current.course)return denied();
  if(Object.hasOwn(b,"lesson")&&(typeof b.lesson!=="string"||!lessonAllowed(current.course,b.lesson)))return denied();
  if(Object.hasOwn(b,"slide")&&(!Object.hasOwn(b,"lesson")||typeof b.slide!=="string"||!/^[A-Za-z0-9_-]{1,100}$/.test(b.slide)))return denied();
  if(Object.hasOwn(b,"resource")&&(!b.resource||Object.getPrototypeOf(b.resource)!==Object.prototype))return denied();
  const s=stateFor(secret);if(s.images&&(s.images.status().stage!=="none"||s.images.status().busy))return {ok:false,reason:"image-review-active"};if(s.controller)return {ok:false,reason:"session-busy"};
  const body={course:current.course,question:b.question,...(b.lesson?{lesson:b.lesson}:{}),...(b.slide?{slide:b.slide}:{})};
  if(!sameScope(s,body)){if(s.token)s.memory.discard(s.token);s.token=null;s.scope=JSON.stringify([body.course,body.lesson??null,body.slide??null]);}
  if(b.resource&&!s.token)return denied();
  const admitted=access.student.reserveQuestion(secret,b.question);if(!admitted.ok||admitted.course!==current.course)return denied();
  let history=null,visibleStep=null,anchors=[],resourceContext=null;
  if(s.token){
   const p=s.memory.take(s.token,body,null,b.resource??null);
   if(!p.ok){if(!b.resource)s.token=null;return {ok:false,reason:"dialogue-context-unavailable"};}
   s.token=null;history=p.history;visibleStep=p.visibleStep??null;anchors=p.anchors??[];
   if(p.originalQuestion)resourceContext={originalQuestion:p.originalQuestion,...(p.visibleFigure?{visibleFigure:p.visibleFigure}:{})};
  }
  const lease=access.service.bind(secret);if(!lease.ok)return denied();
  const controller=new AbortController();s.controller=controller;
  try{
   const r=await answer(body,history,visibleStep,resourceContext,{signal:controller.signal});
   if(controller.signal.aborted||!access.service.owns(secret,lease.handle)||states.get(hash(secret))!==s)return denied();
   if(r?.ok!==true)return {ok:false,reason:typeof r?.reason==="string"&&/^[a-z0-9-]{1,80}$/.test(r.reason)?r.reason:"answer-unavailable"};
   const next=s.memory.issue(body,history,r,null,anchors);s.token=next;
   // Whitelist the student payload; do not expose internal telemetry, credentials,
   // worker data, raw provider output, or another session's dialogue token.
   return publicAnswer(r,s,next);
  }catch{return {ok:false,reason:"answer-unavailable"};}
  finally{access.service.discard(secret,lease.handle);if(states.get(hash(secret))===s)s.controller=null;}
 }
 function publicAnswer(r,s,next){
  const fields=["ok","outcome","answer","steps","suggestions","visualization","equationChecks","citations","mathCheck","planningLinks"];
  return {...Object.fromEntries(fields.filter(k=>Object.hasOwn(r,k)).map(k=>[k,r[k]])),continuation:!!next,...(next?s.memory.references(next):{})};
 }
 const imageUnavailable=()=>({ok:false,reason:"synthetic-image-mode-disabled"});
 const imageFailure=r=>({ok:false,reason:typeof r?.reason==="string"&&/^[a-z0-9-]{1,80}$/.test(r.reason)?r.reason:"image-unavailable"});
 async function readImage(secret,b){
  if(!imageFactory)return imageUnavailable();
  const c=access.service.inspect(secret);if(!c.ok||!c.course)return denied();
  if(!b||Object.getPrototypeOf(b)!==Object.prototype||!["image,lesson,question","image,lesson,question,slide"].includes(Object.keys(b).sort().join(","))||typeof b.lesson!=="string"||!lessonAllowed(c.course,b.lesson)||typeof b.question!=="string"||!b.question.trim()||b.question.length>3000||Object.hasOwn(b,"slide")&&(typeof b.slide!=="string"||!/^[A-Za-z0-9_-]{1,100}$/.test(b.slide))||!Buffer.isBuffer(b.image)||b.image.length<1||b.image.length>4*1024*1024)return denied();
  const s=stateFor(secret);if(s.controller||s.images?.status().busy||s.images&&s.images.status().stage!=="none")return {ok:false,reason:"session-busy"};
  if(!access.student.reserveQuestion(secret,b.question).ok)return denied();
  // Photo starts a new dialogue. Prior text or image state never silently mixes.
  if(s.token)s.memory.discard(s.token);s.token=null;s.scope=null;s.imageMeta=null;
  s.images??=imageFactory(()=>{s.imageMeta=null});
  const request={...b,course:c.course};
  const lease=access.service.bind(secret);if(!lease.ok)return denied();
  const controller=new AbortController();s.controller=controller;
  try{
   const r=await measureImage({course:c.course,lesson:b.lesson,image:true},()=>s.images.start(request,{teacher:true,syntheticOnly:true}));
   if(controller.signal.aborted||states.get(hash(secret))!==s||!access.service.owns(secret,lease.handle))return denied();
   if(!r?.ok)return imageFailure(r);
   s.imageMeta={course:c.course,lesson:b.lesson,id:r.id,question:b.question};
   return {ok:true,id:r.id,version:r.version,lines:r.lines,needsClarification:r.needsClarification};
  }catch{return {ok:false,reason:"image-unavailable"}}
  finally{access.service.discard(secret,lease.handle);if(states.get(hash(secret))===s)s.controller=null}
 }
 function imageState(secret){
  const current=access.service.inspect(secret);if(!current.ok)return null;
  const s=states.get(hash(secret));return s?.images&&s.imageMeta?s:null;
 }
 function confirmImage(secret,b){
  if(!imageFactory)return imageUnavailable();
  const s=imageState(secret);
  if(!s||s.controller||!exact(b,"confirmed,correctedLines,reviewId,revision")||b.reviewId!==s.imageMeta.id)return denied();
  const r=s.images.confirm(b,{teacher:true,syntheticOnly:true});
  return r.ok?{ok:true,id:r.id,version:r.version}:imageFailure(r);
 }
 async function correctImage(secret,b){
  if(!imageFactory)return imageUnavailable();
  const s=imageState(secret);
  if(!s||s.controller||!exact(b,"reviewId,revision")||b.reviewId!==s.imageMeta.id)return denied();
  if(!access.student.reserveQuestion(secret,s.imageMeta.question).ok)return denied();
  const lease=access.service.bind(secret);if(!lease.ok)return denied();
  const controller=new AbortController();s.controller=controller;
  const meta=s.imageMeta;
  try{
   const r=await measureImage({course:meta.course,lesson:meta.lesson,image:false},()=>s.images.correct(b,{teacher:true,syntheticOnly:true}));
   if(controller.signal.aborted||states.get(hash(secret))!==s||!access.service.owns(secret,lease.handle))return denied();
   if(!r?.ok)return imageFailure(r);
   const context=r.confirmedContext;
   // Only the confirmed text can seed follow-ups; never the photo, review ID
   // or model's unconfirmed transcription. Do not silently truncate text.
   let next=null;
   if(context&&context.course===meta.course&&context.lesson===meta.lesson&&Array.isArray(context.transcription)){
    const question=context.question+"\nBekräftad avläsning:\n"+context.transcription.join("\n");
    if(question.length<=3000){const body={course:context.course,lesson:context.lesson,question,...(context.slide?{slide:context.slide}:{})};s.scope=JSON.stringify([body.course,body.lesson,body.slide??null]);next=s.memory.issue(body,null,r);s.token=next;}
   }
   return publicAnswer(r,s,next);
  }catch{return {ok:false,reason:"image-unavailable"}}
  finally{access.service.discard(secret,lease.handle);if(states.get(hash(secret))===s){s.controller=null;if(s.images.status().stage==="none")s.imageMeta=null}}
 }
 function discardImage(secret){
  if(!imageFactory)return imageUnavailable();
  const current=access.service.inspect(secret);if(!current.ok)return denied();
  const s=states.get(hash(secret));if(!s?.images)return {ok:true};
  if(s.controller)return {ok:false,reason:"session-busy"};
  const r=s.images.discard({teacher:true,syntheticOnly:true});if(r.ok)s.imageMeta=null;return r;
 }
 return Object.freeze({
  readImage,confirmImage,correctImage,discardImage,
  enter(body){if(!exact(body,"code"))return denied();return access.student.enter(body.code);},
  choose(secret,body){if(!exact(body,"course"))return denied();return access.student.selectCourse(secret,body.course);},
  ask,
  reset(secret){if(!access.service.inspect(secret).ok)return denied();clear(hash(secret));return {ok:true};},
  logout(secret){return access.student.logout(secret);},
  status(secret){const r=access.service.inspect(secret);return r.ok?{ok:true,course:r.course}:denied();},
  operator:access.operator
 });
}
