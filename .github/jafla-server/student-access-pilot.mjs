// Offline synthetic access core. No HTTP, model access, persistent storage or real student traffic.
// Only the trusted host receives the operator capability. Never serialize it to a client.
import {createHash,randomBytes,timingSafeEqual} from "node:crypto";
import {performance} from "node:perf_hooks";
const token=()=>randomBytes(32).toString("base64url");
const validToken=t=>typeof t==="string"&&/^[A-Za-z0-9_-]{43}$/.test(t);
const digest=t=>createHash("sha256").update(t).digest();
const key=t=>digest(t).toString("hex");
const bounded=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
export function createStudentAccessPilot({
 courses=["Fy1","Fy2","Ma3c","Ma4","Ma5"],clock=()=>performance.now(),
 idleMs=15*60*1000,absoluteMs=2*60*60*1000,maxSessions=60,
 attemptsPerMinute=90,questionsPerMinute=12,globalQuestionsPerMinute=120,maxQuestionChars=3000,onInvalidated=()=>{}
}={}){
 if(!Array.isArray(courses)||courses.length<1||courses.length>50||new Set(courses).size!==courses.length||
 !courses.every(c=>typeof c==="string"&&/^[A-Za-z0-9_-]{1,40}$/.test(c))||
 typeof clock!=="function"||typeof onInvalidated!=="function"||!bounded(idleMs,1000,30*60*1000)||!bounded(absoluteMs,idleMs,8*60*60*1000)||
 !bounded(maxSessions,1,300)||!bounded(attemptsPerMinute,1,600)||!bounded(questionsPerMinute,1,60)||
 !bounded(globalQuestionsPerMinute,1,600)||!bounded(maxQuestionChars,1,3000))throw Error("Invalid pilot access policy");
 const allowedCourses=new Set(courses),sessions=new Map();
 let opened=false,disposed=false,codeHash=null,attempts=[],questions=[];
 const denied=()=>({ok:false,reason:"access-denied"});
 function remove(id){if(sessions.delete(id))onInvalidated(id);}
 function clear(){for(const id of [...sessions.keys()])remove(id);}
 function sweep(t=clock()){
  for(const [id,s] of sessions)if(t>=s.expires||t>=s.last+idleMs)remove(id);
 }
 const timer=setInterval(()=>sweep(),Math.min(idleMs,10000));timer.unref?.();
 function checkWindow(list,t,cap){
  while(list.length&&list[0]<=t-60000)list.shift();
  if(list.length>=cap)return false;
  list.push(t);return true;
 }
 function lookup(secret,t=clock()){
  sweep(t);
  if(disposed||!opened||!validToken(secret))return null;
  return sessions.get(key(secret))??null;
 }
 function touch(s,t){s.last=t;}
 const student=Object.freeze({
  enter(code){
   const t=clock();sweep(t);
   if(disposed||!opened||!codeHash||!checkWindow(attempts,t,attemptsPerMinute)||!validToken(code)||
     !timingSafeEqual(digest(code),codeHash)||sessions.size>=maxSessions)return denied();
   const secret=token();
   // Only the hash of the bearer secret is retained; no name, IP, code or question.
   sessions.set(key(secret),{course:null,expires:t+absoluteMs,last:t,questions:[],resources:new Set()});
   return {ok:true,session:secret};
  },
  selectCourse(secret,course){
   const t=clock(),s=lookup(secret,t);if(!s||!allowedCourses.has(course))return denied();
   if(s.course!==course){s.resources.clear();onInvalidated(key(secret));s.course=course;}
   touch(s,t);return {ok:true,course};
  },
  reserveQuestion(secret,question){
   const t=clock(),s=lookup(secret,t);
   if(!s||!s.course||typeof question!=="string"||!question.trim()||question.length>maxQuestionChars)return denied();
   if(!checkWindow(s.questions,t,questionsPerMinute)||!checkWindow(questions,t,globalQuestionsPerMinute))return denied();
   touch(s,t);return {ok:true,course:s.course};
  },
  logout(secret){if(validToken(secret))remove(key(secret));return {ok:true};}
 });
 // Separate trusted service interface; a resource handle is not an authorization credential.
 // These methods bind future queue/dialogue/figure handles to the verified session.
 const service=Object.freeze({
  inspect(secret){const s=lookup(secret);return s?{ok:true,course:s.course}:denied();},
  bind(secret){
   const t=clock(),s=lookup(secret,t);
   if(!s||!s.course||s.resources.size>=16)return denied();
   const handle=token();s.resources.add(key(handle));return {ok:true,handle};
  },
  owns(secret,handle){
   const s=lookup(secret);return !!(s&&validToken(handle)&&s.resources.has(key(handle)));
  },
  discard(secret,handle){
   const s=lookup(secret);return !!(s&&validToken(handle)&&s.resources.delete(key(handle)));
  }
 });
 const operator=Object.freeze({
  rotateCode(){
   if(disposed)throw Error("Disposed access pilot");
   const code=token();codeHash=digest(code);clear();return code;
  },
  open(){if(disposed||!codeHash)throw Error("No active access code");opened=true;},
  close(){opened=false;clear();},
  revokeAll(){clear();},
  status(){sweep();return {open:opened&&!disposed,activeSessions:sessions.size};},
  dispose(){opened=false;disposed=true;clear();codeHash=null;attempts=[];questions=[];clearInterval(timer);}
 });
 return Object.freeze({student,service,operator});
}
