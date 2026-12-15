// Trusted, explicitly scoped synthetic check-only problems. This registry is
// supplied by the operator/teacher test, never inferred from model or HTTP data.
// Exact problem identity and input strings deliberately require no guesswork.
import {validClaim} from "./sympy-adapter.mjs";
const key=(course,question,lesson,slide)=>JSON.stringify([course,question,lesson??null,slide??null]);
export function createCalculationBindings(bindings=[]){
 if(!Array.isArray(bindings)||bindings.length>100)throw Error("Invalid trusted calculation bindings");
 const map=new Map(),ids=new Set();
 for(const b of bindings){
  if(!b||typeof b!=="object"||Array.isArray(b)||Object.keys(b).some(k=>!["id","course","question","lesson","slide","kind","values"].includes(k))||typeof b.id!=="string"||! /^[A-Za-z0-9_-]{1,100}$/.test(b.id)||ids.has(b.id)||typeof b.question!=="string"||b.question!==b.question.trim()||!b.question||b.question.length>3000||!validClaim(b.course,{kind:b.kind,values:b.values,expected:"0"}))throw Error("Invalid trusted calculation problem");
  if(Object.hasOwn(b,"lesson")&&(typeof b.lesson!=="string"||!b.lesson||b.lesson.length>240))throw Error("Invalid trusted calculation lesson");
  if(Object.hasOwn(b,"slide")&&(!b.lesson||typeof b.slide!=="string"||! /^[A-Za-z0-9_-]{1,100}$/.test(b.slide)))throw Error("Invalid trusted calculation position");
  const k=key(b.course,b.question,b.lesson,b.slide);
  if(map.has(k))throw Error("Ambiguous trusted calculation problem");
  ids.add(b.id);map.set(k,structuredClone(b));
 }
 return {find(request){
  if(request.transcription)return null; // No automatic binding of free/photo text.
  const b=map.get(key(request.course,request.question,request.lesson,request.slide));
  return b?structuredClone(b):null;
 }};
}
export function claimMatchesBinding(binding,claim){
 if(!binding||!validClaim(binding.course,claim)||claim.kind!==binding.kind)return false;
 const a=Object.keys(binding.values).sort(),b=Object.keys(claim.values).sort();
 return JSON.stringify(a)===JSON.stringify(b)&&a.every(k=>binding.values[k]===claim.values[k]);
}
