// Offline, bounded subprocess adapter for the existing Python engine.
// No shell, no network, no arbitrary Python code. A deployed service still requires
// OS isolation, memory/CPU caps, pinned dependencies and durable request limits.
import {spawn} from "node:child_process";
import {fileURLToPath} from "node:url";
const script=fileURLToPath(new URL("./sympy-check.py",import.meta.url));
const fields={primitive:["f","F"],integral:["f","a","b"],complex:["a","b"],ode:["a","y","initial"],force:["push","friction","mass"],circle:["v","r"],choose:["n","k"]};
const kinds={Fy1:["force"],Fy2:["circle"],Ma3c:["primitive","integral"],Ma4:["complex"],Ma5:["ode","choose"]};
const unavailable=reason=>({status:"unavailable",reason});
export function validClaim(course,claim){
 if(!claim||typeof claim!=="object"||Array.isArray(claim)||Object.keys(claim).sort().join(",")!=="expected,kind,values")return false;
 if(typeof claim.kind!=="string"||!Object.hasOwn(kinds,course)||!kinds[course].includes(claim.kind))return false;
 const v=claim.values;
 if(!v||typeof v!=="object"||Array.isArray(v)||Object.keys(v).sort().join(",")!==[...fields[claim.kind]].sort().join(","))return false;
 const expression=s=>typeof s==="string"&&s.length>=1&&s.length<=120;
 return Object.values(v).every(expression)&&expression(claim.expected)&&(!["ode","primitive"].includes(claim.kind)||claim.expected==="0");
}
export function checkCalculation(course,claim,{python="python3",timeoutMs=5000}={}){
 if(!validClaim(course,claim))return Promise.resolve(unavailable("invalid-claim"));
 if(!Number.isSafeInteger(timeoutMs)||timeoutMs<100||timeoutMs>15000)return Promise.resolve(unavailable("invalid-time-limit"));
 const data=JSON.stringify({course,kind:claim.kind,values:claim.values,expected:claim.expected});
 return new Promise(resolve=>{
  let child,timer,done=false,stdout="";
  const finish=value=>{if(done)return;done=true;clearTimeout(timer);resolve(value)};
  const stop=reason=>{if(child&&!child.killed)child.kill("SIGKILL");finish(unavailable(reason))};
  try{
   child=spawn(python,["-B",script],{stdio:["pipe","pipe","ignore"],shell:false,env:{PATH:process.env.PATH??"/usr/bin:/bin",PYTHONNOUSERSITE:"1",PYTHONDONTWRITEBYTECODE:"1"}});
   timer=setTimeout(()=>stop("timeout"),timeoutMs);
   child.on("error",()=>stop("engine-unavailable"));
   child.stdin.on("error",()=>stop("engine-input-failed"));
   child.stdout.on("data",chunk=>{if(done)return;stdout+=chunk.toString("utf8");if(Buffer.byteLength(stdout)>16384)stop("output-limit")});
   child.on("close",code=>{
    if(done)return;
    if(code!==0)return finish(unavailable("engine-failed"));
    try{
     const r=JSON.parse(stdout);
     if(r.status==="unavailable")return finish(unavailable("invalid-or-unsupported-calculation"));
     if(!["match","mismatch"].includes(r.status)||r.course!==course||r.kind!==claim.kind||typeof r.primary!=="string"||typeof r.scope!=="string"||typeof r.sympy!=="string"||!Array.isArray(r.residuals)||!r.residuals.every(s=>typeof s==="string"))return finish(unavailable("invalid-engine-response"));
     finish({status:r.status,kind:r.kind,primary:r.primary,residuals:r.residuals,scope:r.scope,sympy:r.sympy});
    }catch{finish(unavailable("invalid-engine-response"))}
   });
   child.stdin.end(data);
  }catch{stop("engine-unavailable")}
 });
}
