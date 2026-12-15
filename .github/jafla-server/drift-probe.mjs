// Read-only bounded local telemetry, no sudo, no network other than configured
// oMLX loopback. Missing/invalid values remain null. No logging of raw payload.
import http from "node:http";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
import {platform} from "node:os";
const run=promisify(execFile);
const nat=n=>Number.isSafeInteger(n)&&n>=0;
export function parsePressure(raw){
 // Public sysctl returns notification flags (1 normal, 2 warning, 4 critical),
 // not the internal VM pressure enum. Unknown values never imply healthy.
 return ({"1":"Normalt (1)","2":"Varning (2)","4":"Kritiskt (4)"})[String(raw).trim()]??null;
}
export function parseSwap(raw){
 const m=String(raw).match(/\bused\s*=\s*(\d+(?:\.\d+)?)\s*([KMGTP])\b/i);
 if(!m)return null;
 const n=Number(m[1])*1024**("KMGTP".indexOf(m[2].toUpperCase())+1);
 return Number.isFinite(n)&&n>=0&&n<=Number.MAX_SAFE_INTEGER?Math.round(n):null;
}
export function parseEngineStatus(raw,model){
 const unknown={engineStatus:null,modelLoaded:null,modelPoolBytes:null};
 if(!raw||raw.status!=="ok"||raw.version!=="0.8.5")return unknown;
 return {engineStatus:"oMLX 0.8.5 – svarar",modelLoaded:Array.isArray(raw.loaded_models)&&raw.loaded_models.every(x=>typeof x==="string")?raw.loaded_models.includes(model):null,modelPoolBytes:nat(raw.model_memory_used)?raw.model_memory_used:null};
}
function engineRequest({port,apiKey}){
 return new Promise(resolve=>{
  let done=false,timer,req;
  const finish=v=>{if(done)return;done=true;clearTimeout(timer);resolve(v)};
  try{
   req=http.request({hostname:"127.0.0.1",port,path:"/api/status",method:"GET",agent:false,headers:{Authorization:"Bearer "+apiKey}},res=>{
    if(res.statusCode!==200){res.destroy();return finish(null)}
    let n=0;const chunks=[];res.on("data",c=>{n+=c.length;if(n>128000){res.destroy();finish(null)}else chunks.push(c)});
    res.on("error",()=>finish(null));res.on("aborted",()=>finish(null));
    res.on("end",()=>{try{finish(JSON.parse(Buffer.concat(chunks).toString("utf8")))}catch{finish(null)}});
   });
   req.on("error",()=>finish(null));timer=setTimeout(()=>{req.destroy();finish(null)},1500);req.end();
  }catch{finish(null)}
 });
}
async function sysctl(key){
 try{const r=await run("/usr/sbin/sysctl",["-n",key],{timeout:1000,maxBuffer:4096,encoding:"utf8",env:{LC_ALL:"C",PATH:"/usr/bin:/bin:/usr/sbin:/sbin"}});return r.stdout}catch{return ""}
}
export function createDriftProbe(local,{os=platform(),command=sysctl,readEngine=engineRequest}={}){
 if(!Number.isInteger(local.port)||local.port<1||local.port>65535||typeof local.apiKey!=="string"||!local.apiKey||/[\r\n]/.test(local.apiKey)||typeof local.model!=="string")throw Error("Invalid drift probe configuration");
 let pending=null;
 async function read(){
  const [engine,pressure,swap]=await Promise.all([
   Promise.resolve().then(()=>readEngine(local)).catch(()=>null),
   os==="darwin"?Promise.resolve().then(()=>command("kern.memorystatus_vm_pressure_level")).catch(()=>""):"",
   os==="darwin"?Promise.resolve().then(()=>command("vm.swapusage")).catch(()=>""):""
  ]);
  return {...parseEngineStatus(engine,local.model),memoryPressure:parsePressure(pressure),swapUsedBytes:parseSwap(swap),gpuUtilization:null};
 }
 // Concurrent page refreshes share one sample; no persistent cache.
 return {sample(){if(!pending)pending=read().finally(()=>{pending=null});return pending}};
}
