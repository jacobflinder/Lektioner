// Real process lifecycle on a CI host, using a local mock engine, not macOS
// launchd, sleep/wake or an actual model. No automatic replay or restart.
import assert from "node:assert/strict";
import http from "node:http";
import {spawn} from "node:child_process";
import {mkdtempSync,realpathSync,existsSync,unlinkSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
const revision=process.argv[2],directory=realpathSync(mkdtempSync(join(tmpdir(),"jafla-cli-"))),marker=join(directory,"pilot-running.lock");
const script=fileURLToPath(new URL("./teacher-service.mjs",import.meta.url));
const password="synthetic-cli-test-password-long",key="synthetic-cli-api-key";
const origin="http://127.0.0.1:8787",headers={Authorization:"Basic "+Buffer.from("jacob:"+password).toString("base64")};
const env={...process.env,JAFLA_LOCAL_MODEL:"synthetic-cli-model",JAFLA_LOCAL_API_KEY:key,JAFLA_PANEL_PASSWORD:password,JAFLA_OMLX_REASONING:"off",JAFLA_BENCHMARK_MAX_TOKENS:"2048",JAFLA_EXPERIMENTAL_SYNTHETIC_IMAGES:"1"};
let children=new Set(),calls=0,hold=false,arrived;
const engine=http.createServer(async(req,res)=>{
 let raw="";for await(const c of req)raw+=c;
 const b=JSON.parse(raw);calls++;
 if(req.url==="/v1/tokenize")return res.end(JSON.stringify({count:100,max_model_len:8192,tokens:Array(100).fill(1)}));
 if(hold){arrived?.();return}
 const data=JSON.parse(b.messages[1].content);
 res.end(JSON.stringify({usage:{prompt_tokens:100,completion_tokens:30,total_tokens:130},choices:[{finish_reason:"stop",message:{role:"assistant",content:JSON.stringify({expected:"2"})}}]}));
});
let n=0;const check=(v,m)=>{assert.ok(v,m);n++};
const bounded=(p,ms=12000)=>new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error("CLI test timeout")),ms);p.then(v=>{clearTimeout(t);resolve(v)},e=>{clearTimeout(t);reject(e)})});
function launch(args,patch={}){
 const child=spawn(process.execPath,[script,...args],{env:{...env,...patch},stdio:["ignore","pipe","pipe"]});
 children.add(child);let stdout="",stderr="",readyResolve;
 const ready=new Promise(r=>readyResolve=r);
 child.stdout.on("data",c=>{stdout+=c.toString("utf8");if(stdout.includes("Syntetisk lokal lärarpilot:"))readyResolve(true)});
 child.stderr.on("data",c=>stderr+=c.toString("utf8"));
 const exited=new Promise((resolve,reject)=>{child.once("error",reject);child.once("close",(code,signal)=>{children.delete(child);readyResolve(false);resolve({code,signal,stdout,stderr})})});
 return {child,ready,exited};
}
async function start(){
 const p=launch(["serve-synthetic",revision,directory]);
 const ready=await bounded(p.ready);
 if(!ready){const e=await p.exited;throw Error("Pilot did not start: "+e.code+" "+e.stderr.slice(-300))}
 return p;
}
async function stop(p,signal="SIGTERM"){p.child.kill(signal);return bounded(p.exited)}
try{
 await new Promise((resolve,reject)=>{engine.once("error",reject);engine.listen(8000,"127.0.0.1",resolve)});
 let result=await bounded(launch(["provision",directory]).exited);
 check(result.code===0&&existsSync(join(directory,"usage.sqlite"))&&!existsSync(marker),"real CLI provisions private state once");
 result=await bounded(launch(["provision",directory]).exited);
 check(result.code===1&&!existsSync(marker),"duplicate provisioning refused and marker released");
 result=await bounded(launch(["serve-synthetic","0".repeat(40),directory]).exited);
 check(result.code===1&&!existsSync(marker)&&calls===0,"wrong trusted revision refused, no inference");
 let p=await start();
 check(existsSync(marker),"actual server creates run marker");
 let res=await fetch(origin+"/api/status",{headers});const status=await res.json();
 check(res.status===200&&status.syntheticOnly&&status.imagesEnabled===false&&status.revision===revision,"actual CLI stays text-only even with former env flag");
 const textPage=await (await fetch(origin+"/pilot",{headers})).text();check(!textPage.includes('type="file"')&&textPage.includes("Textbaserad 1.0"),"photo controls absent from actual CLI UI");
 const csrfText=textPage.match(/name="csrf" content="([a-f0-9]{64})"/)?.[1];
 const noPhoto=await fetch(origin+"/api/image/read",{method:"POST",headers:{...headers,Origin:origin,"X-Jafla-CSRF":csrfText,"Content-Type":"application/json"},body:"{}"});
 check(noPhoto.status===409&&calls===0,"old photo endpoint disabled before inference even with env flag");
 result=await bounded(launch(["serve-synthetic",revision,directory]).exited);
 check(result.code===1&&existsSync(marker),"duplicate process refuses without deleting active marker");
 res=await fetch(origin+"/api/status",{headers});check(res.status===200,"original process survives duplicate attempt");
 result=await stop(p);
 check(result.code===0&&!existsSync(marker),"idle graceful shutdown releases marker");
 check(!result.stdout.includes(key)&&!result.stderr.includes(password),"no secret in CLI logs");
 p=await start();
 result=await stop(p,"SIGKILL");
 check(result.signal==="SIGKILL"&&existsSync(marker),"crash keeps marker");
 result=await bounded(launch(["serve-synthetic",revision,directory]).exited);
 check(result.code===1&&existsSync(marker)&&calls===0,"stale marker blocks restart and replay");
 // Trusted test operator has reconciled the mock engine, which has done no work.
 unlinkSync(marker);p=await start();
 const html=await (await fetch(origin+"/pilot",{headers})).text(),csrf=html.match(/name="csrf" content="([a-f0-9]{64})"/)?.[1];
 hold=true;
 const started=new Promise(r=>arrived=r);
 const pending=fetch(origin+"/api/fixture",{method:"POST",headers:{...headers,Origin:origin,"X-Jafla-CSRF":csrf,"Content-Type":"application/json"},body:"{}"}).then(()=>null,()=>null);
 await bounded(started);
 check(calls===2,"real child has one active model request");
 result=await stop(p);await bounded(pending);
 check(result.code===1&&existsSync(marker),"shutdown with uncertain active inference retains marker");
 result=await bounded(launch(["serve-synthetic",revision,directory]).exited);
 check(result.code===1&&calls===2,"no automatic replay after interrupted inference");
 console.log("PASS",n,"local CLI lifecycle assertions; real subprocess and loopback mock; not macOS recovery");
}finally{
 for(const child of children)child.kill("SIGKILL");
 engine.closeAllConnections();if(engine.listening)await new Promise(r=>engine.close(r));
 rmSync(directory,{recursive:true,force:true});
}
