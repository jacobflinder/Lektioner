// Fixed synthetic teacher fixture only. No student identity, persistent question storage,
// model-generated markup or client-owned values. Single operator, one live fixture.
import {randomBytes} from 'node:crypto';
import {validDialogueHistory} from './dialogue-context.mjs';
export function createFixtureQuestionContext({revision,boundFigure,now=Date.now}){
 if(!/^[a-f0-9]{40}$/.test(revision)||typeof boundFigure?.render!=='function'||typeof now!=='function')throw Error('Invalid fixed figure context');
 const binding=structuredClone(boundFigure.binding);
 if(binding.course!=='Fy1'||binding.kind!=='force')throw Error('Only fixed synthetic horizontal force supported');
 let entry=null,timer=null,closed=false;
 function clear(){if(timer!==null)clearTimeout(timer);timer=null;entry=null;}
 return Object.freeze({
  issue(result){
   clear();if(closed)return null;
   // Reuse the independent bound-calculation check. The response is server-owned.
   let states;try{states=[0,1,2].map(step=>boundFigure.render(result,step))}catch{return null;}
   const token=randomBytes(24).toString('hex');
   entry={token,states,expires:now()+300000,remaining:3,lastStep:-1,history:[],lease:null};
   timer=setTimeout(clear,300000);timer.unref?.();
   return token;
  },
  take(token,step){
   if(entry&&entry.expires<=now())clear();
   if(closed||!entry||typeof token!=='string'||token!==entry.token||!Number.isInteger(step)||step<0||step>2||step<entry.lastStep||entry.lease!==null||entry.remaining<=0)return null;
   const state=entry.states[step];
   const data={revision,figureId:state.figureId,course:binding.course,lesson:binding.lesson,slide:binding.slide,step,kind:'forces',
    givens:{rightForceN:binding.values.push,leftForceN:binding.values.friction,massKg:binding.values.mass,positiveDirection:'höger'},
    visibleExplanation:state.summary};
   if(step>=1)data.visibleResultantN=state.result.resultant.x;
   if(step===2)data.visibleAccelerationMps2=state.result.acceleration.signed;
   // No unshown calculation result, future state, SVG, MathML or credential.
   entry.remaining--;entry.lastStep=step;
   const lease=randomBytes(16).toString('hex');entry.lease=lease;
   return {visible:data,history:entry.history.length?structuredClone(entry.history):null,lease};
  },
  finish(token,lease,question,result){
   if(entry&&entry.expires<=now())clear();
   if(closed||!entry||entry.token!==token||entry.lease!==lease)return false;
   entry.lease=null;
   if(entry.remaining===0){clear();return false;}
   // Only the same verified figure's accepted, cited explanation may continue.
   // A previous explanation is not proof; a refusal/failure ends the context.
   if(result?.ok!==true||result.outcome!=='answer'||!result.citations?.length||result.mathCheck?.status!=='not-requested'||typeof question!=='string'||typeof result.answer!=='string'){clear();return false;}
   const next=[...entry.history,{question:question.trim(),answer:result.answer}];
   if(!validDialogueHistory(next)){clear();return false;}
   entry.history=structuredClone(next);return true;
  },
  clear,
  close(){closed=true;clear();}
 });
}
