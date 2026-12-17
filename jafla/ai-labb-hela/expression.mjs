// Bounded structured expression and exact decimal grid. Technical pilot; no user code.
export function decimalGrid(spec) {
  const fail=()=>{throw new TypeError("Ogiltigt decimalreglage");};
  if(!spec||Object.getPrototypeOf(spec)!==Object.prototype||Object.keys(spec).length!==3||!["min","max","step"].every(k=>Object.hasOwn(spec,k)))fail();
  const values=[spec.min,spec.max,spec.step];
  if(values.some(v=>typeof v!=="string"||!(/^-?(?:0|[1-9]\d{0,5})(?:\.\d{1,6})?$/).test(v)))fail();
  const places=Math.max(...values.map(v=>v.split(".")[1]?.length||0)),scale=10**places;
  const integer=v=>{const [w,f=""]=v.replace(/^-/,"").split(".");return (v.startsWith("-")?-1:1)*(Number(w)*scale+Number(f.padEnd(places,"0")));};
  const [lo,hi,step]=values.map(integer);
  if(![lo,hi,step].every(Number.isSafeInteger)||step<=0||hi<=lo||(hi-lo)%step!==0||(hi-lo)/step>2000)fail();
  const count=(hi-lo)/step;
  return {count,at(index){if(!Number.isInteger(index)||index<0||index>count)fail();const n=lo+step*index,a=Math.abs(n),w=Math.floor(a/scale),f=places?","+String(a%scale).padStart(places,"0"):"";return {value:n/scale,text:(n<0?"−":"")+w+f};}};
}

export function compileExpression(root,domain,p=undefined,parameterRange=undefined,variable="x") {
  const fail=()=>{throw new TypeError("Uttrycket eller definitionsintervallet stöds inte");};
  const shape=(obj,keys)=>{if(!obj||Object.getPrototypeOf(obj)!==Object.prototype||Object.keys(obj).length!==keys.length||keys.some(k=>!Object.hasOwn(obj,k)))fail();};
  const bounded=v=>Number.isFinite(v)&&Math.abs(v)<=1e9;
  if(typeof variable!=="string"||!/^\p{L}$/u.test(variable)||!Array.isArray(domain)||domain.length!==2||!domain.every(bounded)||domain[0]>=domain[1]||(p!==undefined&&!bounded(p)))fail();
  if(parameterRange!==undefined&&(!Array.isArray(parameterRange)||parameterRange.length!==2||!parameterRange.every(bounded)||parameterRange[0]>parameterRange[1]||p===undefined||p<parameterRange[0]||p>parameterRange[1]))fail();
  let nodes=0;
  const wrap=s=>`<mrow><mo>(</mo>${s}<mo>)</mo></mrow>`;
  const tag=(s,a)=>`<${s}>${a}</${s}>`;
  const num=n=>n<0?`<mrow><mo>−</mo><mn>${String(-n).replace(".",",")}</mn></mrow>`:tag("mn",String(n).replace(".",","));
  const span=(lo,hi,evaluate,math)=>{if(!bounded(lo)||!bounded(hi)||lo>hi)fail();return {lo,hi,evaluate,math};};
  const interval=(arr,evaluate,math)=>span(Math.min(...arr),Math.max(...arr),evaluate,math);
  // Group only where flattening changes the reading of the expression.
  const sum=n=>n.op==="add"||n.op==="sub";
  const negative=n=>n.op==="number"&&Number(n.value)<0;
  const atomic=n=>["x","p","constant","number"].includes(n.op)&&!negative(n);
  const rec=(n,depth)=>{
    if(!n||typeof n!=="object"||++nodes>80||depth>12)fail();
    switch(n.op){
      case "x":shape(n,["op"]);return span(...domain,x=>x,tag("mi",variable));
      case "p":shape(n,["op"]);if(p===undefined)fail();return span(parameterRange?.[0]??p,parameterRange?.[1]??p,()=>p,"<mi>p</mi>");
      case "number":shape(n,["op","value"]);if(typeof n.value!=="string"||!(/^-?(?:0|[1-9]\d{0,5})(?:\.\d{1,6})?$/).test(n.value))fail();{const v=Number(n.value);return span(v,v,()=>v,num(v));}
      case "add":case "sub":case "mul":case "div":{
        shape(n,["op","left","right"]);const a=rec(n.left,depth+1),b=rec(n.right,depth+1),f=a.evaluate,g=b.evaluate;
        const pairs=(fn)=>[fn(a.lo,b.lo),fn(a.lo,b.hi),fn(a.hi,b.lo),fn(a.hi,b.hi)];
        const infix=s=>{
          const left=n.op==="mul"&&sum(n.left)?wrap(a.math):a.math;
          const right=(n.op!=="add"&&sum(n.right))||negative(n.right)?wrap(b.math):b.math;
          const coefficient=n.op==="mul"&&n.left.op==="number"&&
            (n.right.op==="x"||n.right.op==="pow"&&n.right.base.op==="x");
          return tag("mrow",left+(coefficient?"":tag("mo",s))+right);
        };
        if(n.op==="add")return span(a.lo+b.lo,a.hi+b.hi,x=>f(x)+g(x),infix("+"));
        if(n.op==="sub")return span(a.lo-b.hi,a.hi-b.lo,x=>f(x)-g(x),infix("−"));
        if(n.op==="mul")return interval(pairs((v,w)=>v*w),x=>f(x)*g(x),infix("⋅"));
        // Reject intervals that may contain a pole; a false refusal is preferable to joining across one.
        if(b.lo<=1e-12&&b.hi>=-1e-12)fail();
        return interval(pairs((v,w)=>v/w),x=>f(x)/g(x),`<mfrac>${a.math}${b.math}</mfrac>`);
      }
      case "pow": {
        shape(n,["op","base","exponent"]);const a=rec(n.base,depth+1),k=n.exponent;
        if(!Number.isInteger(k)||k<1||k>8)fail();
        return interval([a.lo**k,a.hi**k,...(a.lo<=0&&a.hi>=0?[0]:[])],x=>a.evaluate(x)**k,`<msup>${atomic(n.base)?a.math:wrap(a.math)}${num(k)}</msup>`);
      }
      case "constant":{
        shape(n,["op","name"]);if(!["pi","e"].includes(n.name))fail();
        const value=n.name==="pi"?Math.PI:Math.E;return span(value,value,()=>value,tag("mi",n.name==="pi"?"π":"e"));
      }
      case "sin":case "cos":case "tan":{
        shape(n,["op","arg"]);const a=rec(n.arg,depth+1),f=n.op==="sin"?Math.sin:n.op==="cos"?Math.cos:Math.tan;
        const math="<mrow><mi mathvariant=\"normal\">"+n.op+"</mi>"+wrap(a.math)+"</mrow>";
        if(n.op!=="tan")return span(-1,1,x=>f(a.evaluate(x)),math);
        if(Math.floor((a.lo+Math.PI/2)/Math.PI)!==Math.floor((a.hi+Math.PI/2)/Math.PI)||Math.abs(Math.cos(a.lo))<1e-10||Math.abs(Math.cos(a.hi))<1e-10)fail();
        return span(f(a.lo),f(a.hi),x=>f(a.evaluate(x)),math);
      }
      case "sqrt":case "ln":case "exp":{
        shape(n,["op","arg"]);const a=rec(n.arg,depth+1);
        if(n.op==="sqrt"&&a.lo<0||n.op==="ln"&&a.lo<=1e-12)fail();
        const fn=n.op==="sqrt"?Math.sqrt:n.op==="ln"?Math.log:Math.exp;
        const math=n.op==="sqrt"?tag("msqrt",a.math):n.op==="exp"?`<msup><mi>e</mi>${a.math}</msup>`:`<mrow><mi mathvariant="normal">ln</mi>${wrap(a.math)}</mrow>`;
        return span(fn(a.lo),fn(a.hi),x=>fn(a.evaluate(x)),math);
      }
      default:fail();
    }
  };
  const out=rec(root,0);
  return {range:[out.lo,out.hi],math:out.math,evaluate(x){if(typeof x!=="number"||!Number.isFinite(x)||x<domain[0]||x>domain[1])fail();const y=out.evaluate(x);if(!bounded(y))fail();return y;}};
}
