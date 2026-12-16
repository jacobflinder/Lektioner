// Local pilot state machine. Model transcription and pedagogical correction are
// separate steps; no model, HTTP, storage or real student image access here.
// State must be created by a trusted server in eventual integration.
import {createHash,randomUUID} from "node:crypto";
const MAX_LINES=80,MAX_LINE=500,MAX_TOTAL=6000;
const allowed=new Set(["Fy1","Fy2","Ma3c","Ma4","Ma5"]);
const digest=b=>createHash("sha256").update(b).digest("hex");
function validLines(lines){
 if(!Array.isArray(lines)||lines.length<1||lines.length>MAX_LINES)return false;
 let size=0;
 for(const l of lines){
  if(!l||typeof l!=="object"||Object.keys(l).sort().join(",")!=="text,uncertain"||typeof l.text!=="string"||!l.text.trim()||l.text.length>MAX_LINE||typeof l.uncertain!=="boolean"||(l.text.includes("[?]")&&!l.uncertain)||/[\u0000-\u001f\u007f]/u.test(l.text))return false;
  size+=l.text.length;
 }
 return size<=MAX_TOTAL;
}
export function createImageReview({course,cleanPng,teacherOnly,syntheticOnly,privateTeacherPhoto=false}){
 if(teacherOnly!==true||typeof privateTeacherPhoto!=="boolean"||(syntheticOnly===true)===privateTeacherPhoto||!allowed.has(course)||!Buffer.isBuffer(cleanPng)||cleanPng.length<8||cleanPng.length>4*1024*1024||!cleanPng.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw Error("Invalid offline pilot input");
 // The caller must pass bytes from the trusted sanitizer; this signature check is
 // not a decoder or a claim that the image contains no personal information.
 const id=randomUUID(),imageDigest=digest(cleanPng);
 let stage="awaiting-transcription",lines=null,version=0;
 const unavailable=()=>({ok:false,reason:"invalid-stage-or-version"});
 const copy=ls=>ls.map(l=>({text:l.text,uncertain:l.uncertain}));
 function acceptTranscription(value){
  if(stage!=="awaiting-transcription")return unavailable();
  if(!validLines(value))return {ok:false,reason:"invalid-transcription"};
  lines=copy(value);version++;stage="awaiting-confirmation";
  return {ok:true,id,version,lines:copy(lines),needsClarification:lines.some(l=>l.uncertain)};
 }
 function confirm({reviewId,revision,correctedLines,confirmed}={}){
  if(stage!=="awaiting-confirmation"||reviewId!==id||revision!==version||confirmed!==true)return unavailable();
  const next=correctedLines===undefined?lines:correctedLines;
  if(!validLines(next)||next.some(l=>l.uncertain))return {ok:false,reason:"unresolved-transcription"};
  // Explicit confirmation is required even if every symbol was initially readable.
  lines=copy(next);version++;stage="confirmed";
  return {ok:true,id,version};
 }
 function takeForCorrection(){
  if(stage!=="confirmed")return unavailable();
  stage="consumed";
  const result={ok:true,course,transcription:lines.map(l=>l.text),source:"user-confirmed-transcription",imageDigest};
  lines=null;
  return result;
 }
 function discard(){lines=null;stage="discarded"}
 return {acceptTranscription,confirm,takeForCorrection,discard,status:()=>({id,course,stage,version})};
}
