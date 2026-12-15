// Independent SymPy subprocess for exact polynomial identities / arithmetic.
import {spawn} from "node:child_process";
import {fileURLToPath} from "node:url";
const script=fileURLToPath(new URL("./equality-check.py",import.meta.url));
const shape=(v,k)=>v&&Object.getPrototypeOf(v)===Object.prototype&&Object.keys(v).sort().join(",")===k;
const expression=x=>typeof x==="string"&&x.trim().length>0&&x.length<=120&&/^[A-Za-z0-9+*/(). ,×·−^ \-]+$/.test(x);
const pair=v=>shape(v,"left,right")&&expression(v.left)&&expression(v.right);
export function validSymbolicExpression(root){
 let nodes=0;
 function rec(n,d){
  if(!n||++nodes>80||d>12)return false;
  if(n.op==="x"||n.op==="p")return shape(n,"op");
  if(n.op==="symbol")return shape(n,"name,op")&&["x","t","a","b","c","m","v","F","C","D","r","p","y"].includes(n.name);
  if(n.op==="constant")return shape(n,"name,op")&&["pi","e","i"].includes(n.name);
  if(n.op==="number")return shape(n,"op,value")&&typeof n.value==="string"&&/^-?(?:0|[1-9]\d{0,7})(?:\.\d{1,8})?$/.test(n.value);
  if(["add","sub","mul","div"].includes(n.op))return shape(n,"left,op,right")&&rec(n.left,d+1)&&rec(n.right,d+1);
  if(n.op==="pow")return shape(n,"base,exponent,op")&&Number.isInteger(n.exponent)&&n.exponent>=-40&&n.exponent<=40&&rec(n.base,d+1);
  return ["sqrt","ln","exp","sin","cos","tan","conjugate","abs"].includes(n.op)&&shape(n,"arg,op")&&rec(n.arg,d+1);
 }
 return rec(root,0);
}
const ast=validSymbolicExpression;
// All values remain exact data; the independent Python engine validates
// unit symbols, SI scaling and dimension vectors before rendering.
const units=u=>Array.isArray(u)&&u.length<=6&&u.every(x=>shape(x,"power,unit")&&typeof x.unit==="string"&&/^[A-Za-zµΩ]{1,4}$/.test(x.unit)&&Number.isInteger(x.power)&&x.power!==0&&Math.abs(x.power)<=6)&&new Set(u.map(x=>x.unit)).size===u.length;
function quantityExpression(root){
 let nodes=0;
 function rec(n,d){
  if(!n||++nodes>32||d>8)return false;
  if(n.op==="quantity")return shape(n,"op,units,value")&&ast(n.value)&&units(n.units);
  if(["add","sub","mul","div"].includes(n.op))return shape(n,"left,op,right")&&rec(n.left,d+1)&&rec(n.right,d+1);
  if(n.op==="pow")return shape(n,"base,exponent,op")&&Number.isInteger(n.exponent)&&Math.abs(n.exponent)<=6&&rec(n.base,d+1);
  return n.op==="sqrt"&&shape(n,"arg,op")&&rec(n.arg,d+1);
 }
 return rec(root,0);
}
const symbolicDomain=v=>v&&["real","complex"].includes(v.domain);
const symbolicVariable=v=>["x","t","r"].includes(v.variable);
const ode=v=>Array.isArray(v.coefficients)&&[2,3].includes(v.coefficients.length)&&v.coefficients.every(ast)&&ast(v.rhs)&&ast(v.candidate);
function symbolicCheck(v){
 if(!symbolicDomain(v))return false;
 if(v.operation==="quantity-equality")return v.domain==="real"&&shape(v,"domain,kind,left,operation,right")&&quantityExpression(v.left)&&quantityExpression(v.right);
 if(v.operation==="identity")return shape(v,"domain,kind,left,operation,right")&&ast(v.left)&&ast(v.right);
 if(!symbolicVariable(v))return false;
 if(v.operation==="roots")return shape(v,"domain,kind,left,operation,right,roots,variable")&&ast(v.left)&&ast(v.right)&&Array.isArray(v.roots)&&v.roots.length<=6&&v.roots.every(ast);
 if(v.domain!=="real")return false;
 if(v.operation==="derivative"||v.operation==="primitive")return shape(v,"domain,expression,kind,operation,result,variable")&&ast(v.expression)&&ast(v.result);
 if(v.operation==="integral")return shape(v,"domain,expression,kind,lower,operation,result,upper,variable")&&[v.expression,v.lower,v.upper,v.result].every(ast);
 if(v.operation==="ode")return shape(v,"candidate,coefficients,conditions,domain,kind,operation,rhs,variable")&&ode(v)&&Array.isArray(v.conditions)&&v.conditions.length<=2&&v.conditions.every(c=>shape(c,"at,order,value")&&Number.isInteger(c.order)&&c.order>=0&&c.order<v.coefficients.length-1&&ast(c.at)&&ast(c.value));
 return false;
}
function symbolicCompute(v){
 if(!symbolicDomain(v))return false;
 if(v.operation==="quantity-convert")return v.domain==="real"&&shape(v,"domain,expression,kind,operation,units")&&quantityExpression(v.expression)&&units(v.units);
 if(v.operation==="evaluate")return shape(v,"domain,expression,kind,operation")&&ast(v.expression);
 if(v.domain!=="real"||!symbolicVariable(v))return false;
 if(v.operation==="ode-residual")return shape(v,"candidate,coefficients,domain,kind,operation,rhs,variable")&&ode(v);
 if(v.operation==="differentiate"||v.operation==="antiderivative")return shape(v,"domain,expression,kind,operation,variable")&&ast(v.expression);
 if(v.operation==="integrate")return shape(v,"domain,expression,kind,lower,operation,upper,variable")&&[v.expression,v.lower,v.upper].every(ast);
 return false;
}
export function validEquality(v){
 if(v?.kind==="symbolic")return symbolicCheck(v);
 if(pair(v))return true;
 if(!v||!["x","t"].includes(v.variable))return false;
 if(v.kind==="equivalent")return shape(v,"after,before,kind,variable")&&pair(v.before)&&pair(v.after);
 if(v.kind==="solutions")return shape(v,"equation,kind,roots,variable")&&pair(v.equation)&&Array.isArray(v.roots)&&v.roots.length<=6&&v.roots.every(expression);
 if(v.kind==="derivative"||v.kind==="primitive")return shape(v,"expression,kind,result,variable")&&expression(v.expression)&&expression(v.result);
 if(v.kind==="definite-integral")return shape(v,"expression,kind,lower,result,upper,variable")&&[v.expression,v.lower,v.upper,v.result].every(expression);
 return false;
}
export function validComputation(v){
 if(v?.kind==="symbolic-compute")return symbolicCompute(v);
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
 if(!Array.isArray(pairs)||!pairs.length||pairs.length>12||!pairs.every(validEquality)||Buffer.byteLength(JSON.stringify(pairs))>8192)return Promise.resolve(unavailable());
 return runPython(pairs,r=>{
  if(r.status==="mismatch")return {status:"mismatch"};
  if(r.status!=="match"||!Array.isArray(r.rows)||r.rows.length!==pairs.length||r.rows.some(s=>typeof s!=="string"||!s.startsWith("<math ")||s.length>4000)||typeof r.sympy!=="string")return unavailable();
  return {status:"match",rows:r.rows,sympy:r.sympy};
 },options);
}
export function computePolynomial(requests,options={}){
 if(!Array.isArray(requests)||!requests.length||requests.length>3||!requests.every(validComputation)||Buffer.byteLength(JSON.stringify({mode:"compute",requests}))>8192)return Promise.resolve(unavailable());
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

export function checkFigureResult(spec,result,options={}){
 const payload={mode:"figure",spec,result};
 if(!spec||!result||!["integral","area-between","resistor-network","complex-plane"].includes(spec.kind)||Buffer.byteLength(JSON.stringify(payload))>8192)return Promise.resolve(unavailable());
 return runPython(payload,r=>r.status==="match"&&typeof r.sympy==="string"?{status:"match",sympy:r.sympy}:r.status==="mismatch"?{status:"mismatch"}:unavailable(),options);
}
