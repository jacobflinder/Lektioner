import assert from "node:assert/strict";
import {networkInterfaces} from "node:os";
import {mkdtempSync,readFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {execFileSync} from "node:child_process";
import {randomBytes} from "node:crypto";
import http from "node:http";
import https from "node:https";
import {checkServerIdentity as httpsCheck} from "node:tls";
import {checkLAN,createLANDemo} from "./lan-demo.mjs";
const fake={en0:[{family:"IPv4",internal:false,address:"192.168.3.2",netmask:"255.255.255.0"}]};
let count=0;const check=(v,m)=>{assert.ok(v,m);count++;};
check(checkLAN("192.168.3.2","192.168.3.8",fake),"same subnet");
for(const [a,b] of [["0.0.0.0","192.168.3.8"],["192.168.3.2","8.8.8.8"],["192.168.3.2","192.168.4.8"],["127.0.0.1","127.0.0.1"],["192.168.3.9","192.168.3.8"]])check(!checkLAN(a,b,fake),"deny invalid interface or peer");
const ip=Object.values(networkInterfaces()).flat().find(i=>i?.family==="IPv4"&&!i.internal&&checkLAN(i.address,i.address))?.address;
if(!ip)throw Error("No private IPv4 interface for actual HTTPS integration test");
const dir=mkdtempSync(join(tmpdir(),"jafla-lan-"));
let backend,demo;
try{
 const cert=join(dir,"cert.pem"),key=join(dir,"key.pem");
 execFileSync("openssl",["req","-x509","-newkey","rsa:2048","-nodes","-days","1","-subj","/CN="+ip,"-addext","subjectAltName=IP:"+ip,"-keyout",key,"-out",cert],{stdio:"ignore"});
 const pem=readFileSync(cert),secret=randomBytes(32).toString("base64url"),password=randomBytes(32).toString("base64url"),auth="Basic "+Buffer.from("demo:"+secret).toString("base64"),csrf="a".repeat(64),calls=[];
 backend=http.createServer(async(req,res)=>{
  let body="";for await(const c of req)body+=c;
  calls.push({url:req.url,headers:req.headers,body});
  res.setHeader("Content-Type","application/json");res.setHeader("Set-Cookie","private-backend=never");
  res.end(JSON.stringify({ok:true}));
 });
 await new Promise(ok=>backend.listen(0,"127.0.0.1",ok));
 // Use a dedicated test port; fail closed if occupied.
 const port=18443,origin="https://"+ip+":"+port;
 demo=createLANDemo({bind:ip,peer:ip,port,cert:pem,key:readFileSync(key),demoPassword:secret,teacherPassword:password,backendPort:backend.address().port});
 await demo.start();
 const request=(path,{method="GET",headers={},body=""}={})=>new Promise((ok,fail)=>{
  const r=https.request({hostname:ip,port,path,method,ca:pem,checkServerIdentity:(_host,cert)=>httpsCheck(ip,cert),headers:{Authorization:auth,...headers,...(body?{"Content-Length":Buffer.byteLength(body)}:{})},agent:false},res=>{res.resume();res.on("end",()=>ok({code:res.statusCode,headers:res.headers}));});
  r.on("error",fail);r.end(body);
 });
 check((await request("/pilot",{headers:{Authorization:"wrong"}})).code===401,"authentication");
 check((await request("/pilot",{headers:{Host:"bad.example"}})).code===403,"exact Host");
 for(const path of ["/mode","/?period=today","/api/image/read","/api/admin","/v1/chat/completions","/api/answer?other=1","//evil.example","/api/%61nswer"])check((await request(path)).code===404,"denied "+path);
 check(calls.length===0,"denied calls never reach backend");
 const response=await request("/api/status");check(response.code===200&&!response.headers["set-cookie"],"allowed read without upstream cookie");
 check(calls[0].headers.authorization==="Basic "+Buffer.from("jacob:"+password).toString("base64"),"separate backend credential");
 const h={Origin:origin,"Content-Type":"application/json","X-Jafla-CSRF":csrf};
 check((await request("/api/fixture",{method:"POST",headers:{...h,Origin:"https://bad.example"},body:"{}"})).code===403,"Origin");
 check((await request("/api/fixture",{method:"POST",headers:{...h,"X-Jafla-CSRF":"bad"},body:"{}"})).code===403,"csrf format");
 check((await request("/api/image/read",{method:"POST",headers:h,body:"{}"})).code===404,"image disabled");
 check((await request("/mode",{method:"POST",headers:h,body:"{}"})).code===404,"admin change denied");
 check((await request("/api/fixture",{method:"POST",headers:h,body:"{}"})).code===200,"real HTTPS transport");
 check(calls.at(-1).headers.origin==="http://127.0.0.1:"+backend.address().port&&calls.at(-1).headers["x-jafla-csrf"]===csrf&&calls.at(-1).body==="{}","verified translation to unchanged loopback guard");
 check((await request("/api/answer",{method:"POST",headers:h,body:"x".repeat(20001)})).code===413,"body cap");
 check(calls.length===2,"only two allowed upstream calls");
 for(const path of ["/tutor-graph/engine.mjs","/tutor-graph/expression.mjs"])check((await request(path)).code===200,"exact renderer module path");
 check((await request("/tutor-graph/../teacher-service.mjs")).code===404&&calls.length===4,"no arbitrary module access");
 console.log("PASS",count,"private LAN policy and actual HTTPS mock-transport assertions");
}finally{if(demo)await demo.stop();if(backend)await new Promise(ok=>backend.close(ok));rmSync(dir,{recursive:true,force:true});}
