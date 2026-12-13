import fs from "node:fs";import path from "node:path";import http from "node:http";import crypto from "node:crypto";import {execFileSync} from "node:child_process";import {fileURLToPath} from "node:url";
import {answer,PilotError,createBudget,createProvider} from "./core.mjs";
import {localCheck} from "./sympy.mjs";
const dir=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(dir,"../..");
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),"utf8"));
const git=(...args)=>execFileSync("git",args,{cwd:root,encoding:"utf8",maxBuffer:32*1024*1024}).trim();
const mode=process.env.JAFLA_MODE||"mock",port=Number(process.env.JAFLA_PORT||8787),host="127.0.0.1";
if(!["mock","live"].includes(mode)||!Number.isInteger(port)||port<1024||port>65535)throw Error("Ogiltigt läge eller port.");
const origin="http://"+host+":"+port,catalog=read("jafla/kunskap/catalog.json"),knowledge=read("jafla/kunskap/knowledge.json");
let approvedIds=[],invoke,budget,secret=process.env.JAFLA_PILOT_TOKEN||"";
if(mode==="live"){
 if(process.env.JAFLA_ENABLE_LIVE!=="yes"||process.env.JAFLA_PRIVACY_REVIEW!=="approved-synthetic-teacher-pilot"||secret.length<32)throw Error("Live är spärrat: lärarpilot, dataskyddsbeslut och privat åtkomst krävs.");
 const revision=git("rev-parse","HEAD");
 if(process.env.JAFLA_VERIFIED_REVISION!==revision||git("status","--porcelain","--untracked-files=no"))throw Error("Kör endast en ren, uttryckligen verifierad revision.");
 const report=JSON.parse(execFileSync(process.execPath,["jafla/kunskap/check-publication.mjs"],{cwd:root,encoding:"utf8",maxBuffer:32*1024*1024}));
 if(report.status!=="PASS"||!Array.isArray(report.approvedCardIds)||!report.approvedCardIds.length)throw Error("Inga versionsverifierade lärargodkända kort. Live stoppat.");
 approvedIds=report.approvedCardIds;
 const env=n=>Number(process.env[n]);
 if(!process.env.JAFLA_BUDGET_FILE||!path.isAbsolute(process.env.JAFLA_BUDGET_FILE)||path.resolve(process.env.JAFLA_BUDGET_FILE).startsWith(root+path.sep))throw Error("Ange en absolut privat budgetfil utanför repot.");
 invoke=createProvider({key:process.env.OPENAI_API_KEY,model:process.env.JAFLA_MODEL,outputTokens:env("JAFLA_MAX_OUTPUT_TOKENS"),instructions:fs.readFileSync(path.join(root,"jafla/pedagogik/kravspecifikation.md"),"utf8")});
 budget=createBudget({file:process.env.JAFLA_BUDGET_FILE,monthlyMicros:env("JAFLA_MONTHLY_MICROUSD"),dailyCalls:env("JAFLA_DAILY_CALLS"),contextTokens:env("JAFLA_MODEL_CONTEXT_TOKENS"),outputTokens:env("JAFLA_MAX_OUTPUT_TOKENS"),inputRateMicrosPerMillion:env("JAFLA_INPUT_RATE_MICROUSD_PER_MILLION"),outputRateMicrosPerMillion:env("JAFLA_OUTPUT_RATE_MICROUSD_PER_MILLION")});
}
const auth=req=>{if(!secret)return mode==="mock";const a=Buffer.from(req.headers.authorization||""),b=Buffer.from("Bearer "+secret);return a.length===b.length&&crypto.timingSafeEqual(a,b);};
const headers={"Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Content-Security-Policy":"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"};
function respond(res,status,body,type="application/json; charset=utf-8"){res.writeHead(status,{...headers,"Content-Type":type});res.end(type.startsWith("application/json")?JSON.stringify(body):body);}
let busy=false;
const server=http.createServer(async(req,res)=>{
 try{
  if(req.headers.host!==host+":"+port)return respond(res,403,{error:"Otillåten värd."});
  if(req.method==="GET"&&["/","/pilot.js","/photo.js","/pilot.css"].includes(req.url)){
   const asset=req.url==="/"?"index.html":req.url.slice(1);
   return respond(res,200,fs.readFileSync(path.join(dir,asset)),asset.endsWith(".html")?"text/html; charset=utf-8":asset.endsWith(".css")?"text/css; charset=utf-8":"text/javascript; charset=utf-8");
  }
  if(req.method==="GET"&&req.url==="/api/status")return respond(res,200,{mode,approvedCards:approvedIds.length,authenticationRequired:!!secret,images:false,localMath:true});
  if(req.method!=="POST"||!["/api/ask","/api/check"].includes(req.url))return respond(res,404,{error:"Sidan finns inte."});
  if(req.headers.origin!==origin||!auth(req))return respond(res,403,{error:"Privat lärarpilot: åtkomst nekad."});
  if(!/^application\/json(?:;|$)/i.test(req.headers["content-type"]||""))return respond(res,415,{error:"Endast JSON-text."});
  if(busy)return respond(res,429,{error:"Ett lärartest pågår redan."});
  busy=true;
  try{
   let size=0;const chunks=[];for await(const chunk of req){size+=chunk.length;if(size>8192)throw new PilotError(413,"För stor fråga.");chunks.push(chunk);}
   let raw;try{raw=JSON.parse(Buffer.concat(chunks).toString("utf8"));}catch{throw new PilotError(400,"Ogiltig JSON.");}
   const result=req.url==="/api/check"?await localCheck(raw):await answer({raw,catalog,knowledge,approvedIds,mode,invoke,reserve:budget?.reserve,settle:budget?.settle});
   return respond(res,200,result);
  }finally{busy=false;}
 }catch(e){if(!res.headersSent&&!res.destroyed)respond(res,e instanceof PilotError?e.status:500,{error:e instanceof PilotError?e.message:"Tekniskt fel. Ingen automatisk omkörning."});}
});
server.requestTimeout=15000;server.headersTimeout=10000;
server.on("error",()=>{budget?.close();process.exitCode=1;});
server.listen(port,host,()=>console.log("Jafla lokal lärarpilot ("+mode+"): "+origin+" – endast syntetiska testfrågor."));
for(const sig of ["SIGINT","SIGTERM"])process.once(sig,()=>server.close(()=>{budget?.close();process.exit(0);}));
