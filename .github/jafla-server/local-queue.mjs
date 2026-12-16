// Bounded synthetic local workload scheduler. No monetary budget, daily quota,
// persistence of request bodies, or retry of uncertain model jobs.
export function createLocalQueue({maxParallel=4,maxPending=30,initialMode="normal",clock=()=>performance.now()}={}){
 if(!Number.isInteger(maxParallel)||maxParallel<1||maxParallel>8||!Number.isInteger(maxPending)||maxPending<1||maxPending>30||!["eco","normal","max","pause"].includes(initialMode))throw Error("Invalid queue configuration");
 const limits={eco:1,normal:Math.min(4,maxParallel),max:maxParallel,pause:0};
 let mode=initialMode,blocked=false,active=0,finished=0,failed=0,received=0;
 const pending=[];
 function status(){return {mode,blocked,active,queued:pending.length,parallelLimit:blocked?0:limits[mode],maxParallel,maxPending,received,finished,failed}}
 const detach=e=>e.signal?.removeEventListener("abort",e.onAbort);
 const wait=e=>Math.max(0,Math.round(clock()-e.arrived));
 function halt(){
  blocked=true;
  for(const entry of pending.splice(0)){detach(entry);finished++;failed++;entry.resolve({ok:false,reason:"queue-blocked",queueMs:wait(entry)})}
 }
 function pump(){
  while(!blocked&&active<limits[mode]&&pending.length){
   const entry=pending.shift(),queueMs=wait(entry);active++;
   Promise.resolve().then(()=>entry.signal?.aborted?{ok:false,reason:"session-revoked"}:entry.work({queueMs})).then(value=>{
    // A provider timeout/uncertain settlement may leave work running in the
    // model engine. Never launch another job automatically in that case.
    if(value?.uncertain===true)halt();
    detach(entry);const revoked=entry.signal?.aborted;
    if(value?.ok!==true||revoked)failed++;
    finished++;active--;entry.resolve(revoked?{ok:false,reason:"session-revoked",queueMs}:{ok:value?.ok===true,value,queueMs});pump();
   },()=>{
    detach(entry);halt();finished++;failed++;active--;entry.resolve({ok:false,reason:"worker-failed",queueMs});pump();
   });
  }
 }
 function submit(work,{signal}={}){
  if(typeof work!=="function"||signal!==undefined&&!(signal instanceof AbortSignal))throw Error("Trusted work function required");
  if(signal?.aborted)return Promise.resolve({ok:false,reason:"session-revoked"});
  if(blocked)return Promise.resolve({ok:false,reason:"queue-blocked"});
  if(pending.length>=maxPending)return Promise.resolve({ok:false,reason:"queue-full"});
  received++;
  return new Promise(resolve=>{
   const entry={work,resolve,arrived:clock(),signal,onAbort:null};
   entry.onAbort=()=>{const i=pending.indexOf(entry);if(i<0)return;pending.splice(i,1);detach(entry);finished++;failed++;entry.resolve({ok:false,reason:"session-revoked",queueMs:wait(entry)});};
   pending.push(entry);signal?.addEventListener("abort",entry.onAbort,{once:true});pump();
  });
 }
 function setMode(next){
  if(!Object.hasOwn(limits,next))throw Error("Unknown operating mode");
  if(blocked&&next!=="pause")throw Error("Uncertain model workload: restart only after operator reconciliation");
  mode=next;pump();return status();
 }
 // Called by trusted operator/runner on shutdown or unsafe model outcome.
 // Never cancels active work or silently retries it.
 return {submit,setMode,status,halt};
}
