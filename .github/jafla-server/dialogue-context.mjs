// In-memory, single-operator synthetic teacher dialogue only. No student sessions.
import {randomBytes} from 'node:crypto';
import {validVisibleStep,validFigureProposal} from './structured-chat.mjs';
import {figure} from '../../jafla/figurer/engine.mjs';
const LIMIT=3,MAX_CHARS=12000,TTL=5*60*1000;
const exact=(v,k)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===k;
const referenceValid=t=>typeof t==='string'&&/^[a-f0-9]{32}$/.test(t);
const tokenValid=t=>typeof t==='string'&&/^[a-f0-9]{48}$/.test(t);
const scope=(b,extended=false)=>b&&typeof b.course==='string'&&
 (extended?(!Object.hasOwn(b,'lesson')||typeof b.lesson==='string'&&!!b.lesson)&&(!Object.hasOwn(b,'slide')||typeof b.lesson==='string'&&typeof b.slide==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(b.slide)):typeof b.lesson==='string'&&typeof b.slide==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(b.slide))
 ?JSON.stringify([b.course,b.lesson??null,b.slide??null]):null;
export function validDialogueHistory(turns,limit=LIMIT){
 return Array.isArray(turns)&&turns.length>=1&&turns.length<=limit&&turns.every(t=>exact(t,'answer,question')&&typeof t.question==='string'&&!!t.question.trim()&&t.question.length<=3000&&typeof t.answer==='string'&&!!t.answer.trim()&&t.answer.length<=12000)&&turns.reduce((n,t)=>n+t.question.length+t.answer.length,0)<=MAX_CHARS;
}
export function createDialogueContext({now=Date.now,ttlMs=TTL,maxSessions=16,extended=false}={}){
 if(typeof now!=='function'||!Number.isSafeInteger(ttlMs)||ttlMs<1||ttlMs>TTL||!Number.isSafeInteger(maxSessions)||maxSessions<1||maxSessions>16)throw Error('Invalid synthetic dialogue limits');
 if(typeof extended!=='boolean')throw Error('Invalid dialogue mode');
 const limit=extended?8:LIMIT,scopeOf=b=>scope(b,extended);
 const entries=new Map();let closed=false;
 const remove=token=>{const e=entries.get(token);if(!e)return;clearTimeout(e.timer);entries.delete(token);};
 function sweep(){for(const [token,e] of entries)if(e.expires<=now())remove(token)}
 return Object.freeze({
  take(token,body,stepIndex=null,resource=null){
   sweep();const e=tokenValid(token)?entries.get(token):null;
   if(closed||!e||!scopeOf(body)||scopeOf(body)!==e.scope)return {ok:false,reason:'dialogue-context-unavailable'};
   if(stepIndex!==null&&(!Number.isInteger(stepIndex)||stepIndex<0||stepIndex>=e.steps.length))return {ok:false,reason:'invalid-visible-step'};
   let selected={};
   if(resource!==null){
    if(!extended||stepIndex!==null||!resource||!referenceValid(resource.ref))return {ok:false,reason:'invalid-visible-resource'};
    const a=e.anchors.find(x=>x.ref===resource.ref);
    if(!a)return {ok:false,reason:'invalid-visible-resource'};
    if(a.kind==='step'){
     if(!exact(resource,'ref'))return {ok:false,reason:'invalid-visible-resource'};
     selected={visibleStep:structuredClone(a.step),originalQuestion:a.question};
    }else{
     if(![ 'ref,step','parameterIndex,ref,step'].includes(Object.keys(resource).sort().join(','))||!Number.isInteger(resource.step)||resource.step<0||resource.step>=a.stateCount)return {ok:false,reason:'invalid-visible-resource'};
     let spec=structuredClone(a.spec);
     if(Object.hasOwn(resource,'parameterIndex')){
      if(spec.kind!=='expression-graph'||!spec.parameter||!Number.isSafeInteger(resource.parameterIndex))return {ok:false,reason:'invalid-visible-resource'};
      spec.parameter.index=resource.parameterIndex;
     }
     try{
      const s=figure(spec,resource.step);
      const visibleFigure={kind:s.kind,step:s.step,summary:s.summary,givens:spec,visibleValues:s.result};
      if(JSON.stringify(visibleFigure).length>16000)throw Error('Visible state too large');
      selected={visibleFigure,originalQuestion:a.question};
     }catch{return {ok:false,reason:'invalid-visible-resource'}}
    }
   }else if(stepIndex!==null)selected={visibleStep:structuredClone(e.steps[stepIndex]),stepSet:structuredClone(e.steps)};
   remove(token); // Single use: parallel/replayed requests cannot reuse history.
   let resumed=false;
   const resume=()=>{
    const remaining=e.expires-now();
    if(resumed||closed||remaining<=0||entries.size>=maxSessions)return null;
    resumed=true;
    const next=randomBytes(24).toString('hex'),timer=setTimeout(()=>remove(next),remaining);timer.unref?.();
    entries.set(next,{...e,timer});return next;
   };
   return {ok:true,history:structuredClone(e.history),resume,...selected,...(extended?{anchors:structuredClone(e.anchors)}:{})};
  },
  issue(body,history,result,retainSteps=null,retainedAnchors=[]){
   sweep();if(closed||!scopeOf(body)||entries.size>=maxSessions||result?.ok!==true||result.outcome!=='answer'||!Array.isArray(result.citations)||!result.citations.length||result.mathCheck?.status!=='not-requested')return null;
   if(history!==null&&!validDialogueHistory(history,limit))return null;
   if(typeof body.question!=='string'||typeof result.answer!=='string')return null;
   const next=[...(history??[]),{question:body.question.trim(),answer:result.answer}];
   // Never silently truncate a question or answer. A fresh dialogue is needed at the limit.
   if(!validDialogueHistory(next,limit))return null;
   const token=randomBytes(24).toString('hex'),timer=setTimeout(()=>remove(token),ttlMs);timer.unref?.();
   const candidate=retainSteps??result.steps;
   const steps=Array.isArray(candidate)&&candidate.length<=6&&candidate.every(validVisibleStep)?structuredClone(candidate):[];
   const anchors=extended?structuredClone(retainedAnchors):[],newRefs={stepRefs:[]};
   if(extended&&retainSteps===null){
    for(const s of steps){const ref=randomBytes(16).toString('hex');anchors.push({kind:'step',ref,step:s,question:body.question});newRefs.stepRefs.push(ref);}
    const visuals=result.visualizations??(result.visualization?[result.visualization]:[]);
    if(visuals.length<=3)for(const v of visuals){
     if(!v||!validFigureProposal(v.interpretation)||!Array.isArray(v.states)||v.states.length<1||v.states.length>3)continue;
     const ref=randomBytes(16).toString('hex');anchors.push({kind:'figure',ref,spec:structuredClone(v.interpretation),stateCount:v.states.length,question:body.question});
     if(result.visualizations)(newRefs.figureRefs??=[]).push(ref);else newRefs.figureRef=ref;
    }
   }
   if(anchors.length>56||JSON.stringify(anchors).length>48000){clearTimeout(timer);return null;}
   entries.set(token,{scope:scopeOf(body),history:structuredClone(next),steps,anchors,newRefs,expires:now()+ttlMs,timer});
   return token;
  },
  references(token){sweep();const e=tokenValid(token)?entries.get(token):null;return extended&&e?structuredClone(e.newRefs):{};},
  discard(token){if(tokenValid(token))remove(token)},
  close(){closed=true;for(const token of entries.keys())remove(token)},
  size(){sweep();return entries.size}
 });
}
