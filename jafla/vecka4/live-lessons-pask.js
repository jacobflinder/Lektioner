'use strict';
/* Fixed, slide-specific Jafla questions for the Easter review package. */
globalThis.J15PaskRegister=(lessonId,definitions)=>{
 if(!lessonId.startsWith('live-')||!Array.isArray(definitions)||!definitions.length)throw new Error('Ogiltigt Jafla-påskpaket: '+lessonId);
 const slides=definitions.map(([title,prompt,steps,gate=false,work=null],index)=>{
  if(typeof title!=='string'||typeof prompt!=='string'||!Array.isArray(steps)||steps.length!==3||steps.some(step=>typeof step!=='string'||!step.trim()))throw new Error('Ofullständig Jafla-fråga: '+lessonId+' bild '+index);
  const question={label:prompt.length>74?prompt.slice(0,71)+'…':prompt,prompt,steps,requiresAttempt:gate===true};
  const worked=work?{label:'Stegvis exempel med egna tal',prompt:work[0],steps:work[1],requiresAttempt:false}:question;
  if(work&&(!Array.isArray(work[1])||work[1].length!==3))throw new Error('Ogiltigt Jafla-exempel: '+lessonId+' bild '+index);
  return {index,title,model:'review',focus:prompt,protected:gate===true,workLabel:work?'Särskilt stöd för '+(work[2]||'eget arbete'):null,worked,questions:work?[question,{label:'Lös ett eget exempel',prompt:work[0],steps:work[1],requiresAttempt:false}]:[question],support:{topic:null,summary:prompt,explain:steps.join(' '),prior:prompt,challenge:prompt,answer:steps.join(' '),stages:steps}};
 });
 const old=globalThis.J15LiveSlides[lessonId];if(old)throw new Error('Dubbel Jafla-registrering: '+lessonId);
 globalThis.J15LiveSlides[lessonId]=slides;
};
