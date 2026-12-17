"use strict";
const CDN="https://cdn.jsdelivr.net/pyodide/v0.29.4/full/";
let runtime, initializing;
async function initialize(){
 if(runtime)return;
 if(!initializing)initializing=(async()=>{
  postMessage({type:"phase",message:"Laddar Python …"});
  importScripts(CDN+"pyodide.js");
  const p=await loadPyodide({indexURL:CDN});
  postMessage({type:"phase",message:"Laddar SymPy …"});
  await p.loadPackage("sympy");
  const res=await fetch(new URL("symbolic.py",self.location.href));
  if(!res.ok)throw Error("Beräkningsmodulen saknas");
  await p.runPythonAsync(await res.text());runtime=p;
 })();
 return initializing;
}
self.onmessage=async({data})=>{
 const start=performance.now(),cold=!runtime;
 try{
  await initialize();
  const ready=performance.now();
  postMessage({type:"ready",id:data.id,loadMs:cold?ready-start:0});
  runtime.globals.set("_request_json",JSON.stringify(data.job));
  let response;
  try{response=JSON.parse(runtime.runPython("run_json(_request_json)"));}
  finally{runtime.globals.delete("_request_json");}
  postMessage({type:"result",id:data.id,response,loadMs:cold?ready-start:0,calcMs:performance.now()-ready,totalMs:performance.now()-start,cold,wasmMiB:runtime._module?.HEAPU8?.buffer?.byteLength/1048576||null});
 }catch(e){postMessage({type:"fatal",id:data.id,error:String(e.message||e)});}
};
