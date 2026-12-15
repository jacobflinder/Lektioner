import assert from "node:assert/strict";
import http from "node:http";
import {createDriftProbe,parsePressure,parseSwap,parseEngineStatus} from "./drift-probe.mjs";
let n=0;const check=(v,m)=>{assert.ok(v,m);n++};
check(parsePressure("1\n")==="Normalt (1)"&&parsePressure("2")==="Varning (2)"&&parsePressure("4")==="Kritiskt (4)","pressure flags");
check(parsePressure("")===null&&parsePressure("0")===null&&parsePressure("bogus")===null,"unknown pressure");
check(parseSwap("total = 1024.00M  used = 0.00M  free = 1024.00M")===0,"observed zero swap");
check(parseSwap("total = 2.00G  used = 1.25G  free = 0.75G")===1342177280,"swap byte conversion");
check(parseSwap("unknown")===null,"unknown swap");
check(parseEngineStatus({status:"ok",version:"0.9",model_memory_used:10},"test").modelPoolBytes===null,"unknown engine version");
let mode="ok",calls=0;
const engine=http.createServer((req,res)=>{
 calls++;
 if(req.url!=="/api/status"||req.headers.authorization!=="Bearer synthetic-secret"){res.writeHead(401);res.end();return}
 if(mode==="redirect"){res.writeHead(302,{Location:"https://example.invalid"});res.end();return}
 res.end(JSON.stringify({status:"ok",version:"0.8.5",loaded_models:["test"],model_memory_used:19000000000,secret:"PRIVATE"}));
});
await new Promise(r=>engine.listen(0,"127.0.0.1",r));
try{
 const config={port:engine.address().port,apiKey:"synthetic-secret",model:"test"};
 const probe=createDriftProbe(config,{os:"darwin",command:async k=>k.includes("pressure")?"1":"total = 1G used = 0M free = 1G"});
 const [r,s]=await Promise.all([probe.sample(),probe.sample()]);
 check(r.modelLoaded&&r.modelPoolBytes===19000000000&&r.swapUsedBytes===0&&r.memoryPressure==="Normalt (1)"&&r.gpuUtilization===null,"bounded real local status and mock OS telemetry");
 check(calls===1&&JSON.stringify(r)===JSON.stringify(s)&&!JSON.stringify(r).includes("PRIVATE")&&!JSON.stringify(r).includes("synthetic-secret"),"single concurrent sample and no raw data");
 mode="redirect";const unavailable=await probe.sample();
 check(unavailable.engineStatus===null&&unavailable.modelPoolBytes===null&&calls===2,"no redirects or fake metrics");
 const linux=await createDriftProbe(config,{os:"linux",command:async()=>{throw Error("must not invoke")}}).sample();
 check(linux.memoryPressure===null&&linux.swapUsedBytes===null,"unsupported platform unknown");
}finally{engine.closeAllConnections();await new Promise(r=>engine.close(r))}
console.log("PASS",n,"read-only drift telemetry assertions; Mac OS commands simulated");
