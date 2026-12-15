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
export function checkEqualities(pairs,{python="python3",timeoutMs=5000}={}){
 if(!Array.isArray(pairs)||!pairs.length||pairs.length>12||!pairs.every(validEquality)||!Number.isInteger(timeoutMs)||timeoutMs<100||timeoutMs>10000)return Promise.resolve({status:"unavailable"});
 return new Promise(resolve=>{
  let child,timer,done=false,stdout="";
  const finish=v=>{if(done)return;done=true;clearTimeout(timer);resolve(v)};
  const stop=()=>{if(child&&!child.killed)child.kill("SIGKILL");finish({status:"unavailable"})};
  try{
   child=spawn(python,["-B",script],{stdio:["pipe","pipe","ignore"],shell:false,env:{PATH:process.env.PATH??"/usr/bin:/bin",PYTHONNOUSERSITE:"1",PYTHONDONTWRITEBYTECODE:"1"}});
   timer=setTimeout(stop,timeoutMs);
   child.on("error",stop);child.stdin.on("error",stop);
   child.stdout.on("data",c=>{stdout+=c.toString("utf8");if(Buffer.byteLength(stdout)>48000)stop()});
   child.on("close",code=>{
    if(code!==0)return finish({status:"unavailable"});
    try{
     const r=JSON.parse(stdout);
     if(r.status==="mismatch")return finish({status:"mismatch"});
     if(r.status!=="match"||!Array.isArray(r.rows)||r.rows.length!==pairs.length||r.rows.some(s=>typeof s!=="string"||!s.startsWith("<math ")||s.length>4000)||typeof r.sympy!=="string")return finish({status:"unavailable"});
     finish({status:"match",rows:r.rows,sympy:r.sympy});
    }catch{finish({status:"unavailable"})}
   });
   child.stdin.end(JSON.stringify(pairs));
  }catch{stop()}
 });
}
