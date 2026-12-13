import {spawn} from "node:child_process";import {fileURLToPath} from "node:url";import {PilotError} from "./core.mjs";
const runner=fileURLToPath(new URL("./sympy-check.py",import.meta.url));
export const operations={primitive:{course:"Ma3c",fields:["f","F"]},integral:{course:"Ma3c",fields:["f","a","b"]},complex:{course:"Ma4",fields:["a","b"]},ode:{course:"Ma5",fields:["a","y","initial"]},force:{course:"Fy1",fields:["push","friction","mass"]},circle:{course:"Fy2",fields:["v","r"]},choose:{course:"Ma5",fields:["n","k"]}};
export function validateCheck(raw){
 if(!raw||typeof raw!=="object"||Object.keys(raw).some(k=>!["course","kind","values","synthetic"].includes(k))||raw.synthetic!==true||typeof raw.kind!=="string"||!Object.hasOwn(operations,raw.kind))throw new PilotError(400,"Välj en tillåten syntetisk kontroll.");
 const op=operations[raw.kind],v=raw.values;
 if(raw.course!==op.course||!v||typeof v!=="object"||Array.isArray(v)||Object.keys(v).length!==op.fields.length||op.fields.some(k=>!Object.hasOwn(v,k)||typeof v[k]!=="string"||!v[k].trim()||v[k].length>120))throw new PilotError(400,"Fel kurs eller ogiltiga värden.");
 return {kind:raw.kind,values:Object.fromEntries(op.fields.map(k=>[k,v[k]]))};
}
export function localCheck(raw,{python="python3",timeout=12000}={}){
 const job=validateCheck(raw);
 return new Promise((resolve,reject)=>{
  const child=spawn(python,["-I","-B",runner],{stdio:["pipe","pipe","ignore"],shell:false});
  let done=false,bytes=0;const chunks=[];
  const fail=()=>{if(done)return;done=true;clearTimeout(timer);child.kill("SIGKILL");reject(new PilotError(502,"SymPy-kontrollen misslyckades eller tog för lång tid. Inget resultat verifierat."));};
  const timer=setTimeout(fail,timeout);
  child.on("error",fail);child.stdin.on("error",fail);
  child.stdout.on("data",chunk=>{bytes+=chunk.length;if(bytes>65536)fail();else chunks.push(chunk);});
  child.on("close",code=>{
   if(done)return;done=true;clearTimeout(timer);
   try{if(code!==0)throw Error();const result=JSON.parse(Buffer.concat(chunks).toString("utf8"));if(result.ok!==true)throw new PilotError(422,typeof result.error==="string"?result.error:"Ingen verifierad beräkning.");if(!Array.isArray(result.rows)||typeof result.verdict!=="string")throw Error();
    resolve({status:"local-check",rows:result.rows,primary:result.primary,verdict:result.verdict,sympy:result.sympy,notice:"Oberoende symbolisk/numerisk kontroll. Ingen AI har svarat; detta är inte ett bevis eller en fullständig fysikmodell."});
   }catch(e){reject(e instanceof PilotError?e:new PilotError(502,"SymPy gav inget kontrollerbart resultat."));}
  });
  child.stdin.end(JSON.stringify(job));
 });
}
