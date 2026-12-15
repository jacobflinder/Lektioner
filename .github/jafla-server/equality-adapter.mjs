// Independent SymPy subprocess for exact polynomial identities / arithmetic.
import {spawn} from "node:child_process";
import {fileURLToPath} from "node:url";
const script=fileURLToPath(new URL("./equality-check.py",import.meta.url));
const shape=(v,k)=>v&&Object.getPrototypeOf(v)===Object.prototype&&Object.keys(v).sort().join(",")===k;
const expression=x=>typeof x==="string"&&x.trim().length>0&&x.length<=120&&/^[A-Za-z0-9+*/(). ,×·−^ \-]+$/.test(x);
const pair=v=>shape(v,"left,right")&&expression(v.left)&&expression(v.right);
export function validEquality(v){
 if(pair(v))return true;
 if(!v||!["x","t"].includes(v.variable))return false;
 if(v.kind==="equivalent")return shape(v,"after,before,kind,variable")&&pair(v.before)&&pair(v.after);
 if(v.kind==="solutions")return shape(v,"equation,kind,roots,variable")&&pair(v.equation)&&Array.isArray(v.roots)&&v.roots.length<=6&&v.roots.every(expression);
 if(v.kind==="derivative"||v.kind==="primitive")return shape(v,"expression,kind,result,variable")&&expression(v.expression)&&expression(v.result);
 if(v.kind==="definite-integral")return shape(v,"expression,kind,lower,result,upper,variable")&&[v.expression,v.lower,v.upper,v.result].every(expression);
 return false;
}
export function validComputation(v){
 if(!v)return false;
 if(v.kind==="evaluate"||v.kind==="expand")return shape(v,"expression,kind")&&expression(v.expression);
 if(!["x","t"].includes(v.variable))return false;
 if(v.kind==="differentiate"||v.kind==="antiderivative")return shape(v,"expression,kind,variable")&&expression(v.expression);
 if(v.kind==="integrate")return shape(v,"expression,kind,lower,upper,variable")&&[v.expression,v.lower,v.upper].every(expression);
 if(v.kind==="solve-real")return shape(v,"equation,kind,variable")&&pair(v.equation);
 return false;
}
const unavailable=()=>({status:"unavailable"});
function runPython(payload,decode,{python="python3",timeoutMs=5000,signal}={}){
 if(!Number.isInteger(timeoutMs)||timeoutMs<100||timeoutMs>10000||signal?.aborted)return Promise.resolve(unavailable());
 return new Promise(resolve=>{
  let child,timer,done=false,stdout="";
  const finish=v=>{if(done)return;done=true;clearTimeout(timer);signal?.removeEventListener("abort",stop);resolve(v)};
  const stop=()=>{if(child&&!child.killed)child.kill("SIGKILL");finish({status:"unavailable"})};
  try{
   child=spawn(python,["-B",script],{stdio:["pipe","pipe","ignore"],shell:false,env:{PATH:process.env.PATH??"/usr/bin:/bin",PYTHONNOUSERSITE:"1",PYTHONDONTWRITEBYTECODE:"1"}});
   timer=setTimeout(stop,timeoutMs);signal?.addEventListener("abort",stop,{once:true});
   child.on("error",stop);child.stdin.on("error",stop);
   child.stdout.on("data",c=>{stdout+=c.toString("utf8");if(Buffer.byteLength(stdout)>48000)stop()});
   child.on("close",code=>{
    if(code!==0)return finish({status:"unavailable"});
    try{
     finish(decode(JSON.parse(stdout)));
    }catch{finish({status:"unavailable"})}
   });
   child.stdin.end(JSON.stringify(payload));
  }catch{stop()}
 });
}

export function checkEqualities(pairs,options={}){
 if(!Array.isArray(pairs)||!pairs.length||pairs.length>12||!pairs.every(validEquality))return Promise.resolve(unavailable());
 return runPython(pairs,r=>{
  if(r.status==="mismatch")return {status:"mismatch"};
  if(r.status!=="match"||!Array.isArray(r.rows)||r.rows.length!==pairs.length||r.rows.some(s=>typeof s!=="string"||!s.startsWith("<math ")||s.length>4000)||typeof r.sympy!=="string")return unavailable();
  return {status:"match",rows:r.rows,sympy:r.sympy};
 },options);
}
export function computePolynomial(requests,options={}){
 if(!Array.isArray(requests)||!requests.length||requests.length>3||!requests.every(validComputation))return Promise.resolve(unavailable());
 return runPython({mode:"compute",requests},r=>{
  if(r.status!=="computed"||typeof r.sympy!=="string"||!Array.isArray(r.results)||r.results.length!==requests.length)return unavailable();
  for(let i=0;i<requests.length;i++){
   const v=r.results[i];
   if(v?.kind!==requests[i].kind)return unavailable();
   if(v.kind==="solve-real"){
    if(!shape(v,"allReals,kind,roots")||typeof v.allReals!=="boolean"||!Array.isArray(v.roots)||v.roots.length>6||v.roots.some(x=>typeof x!=="string"||x.length>300)||v.allReals&&v.roots.length)return unavailable();
   }else if(!shape(v,"exact,kind")||typeof v.exact!=="string"||!v.exact||v.exact.length>1000)return unavailable();
  }
  return {status:"computed",results:r.results,sympy:r.sympy};
 },options);
}
