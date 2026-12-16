// Opt-in single-operator synthetic LAN demonstration. No public ingress, no student traffic.
// The real teacher pilot and oMLX remain on loopback; never forward administrator routes.
import https from "node:https";
import http from "node:http";
import {networkInterfaces} from "node:os";
import {isIPv4} from "node:net";
import {timingSafeEqual} from "node:crypto";
import {readFileSync,lstatSync} from "node:fs";
import {resolve} from "node:path";
import {fileURLToPath} from "node:url";
const privateIP=ip=>typeof ip==="string"&&isIPv4(ip)&&(ip.startsWith("10.")||ip.startsWith("192.168.")||(/^172\.(1[6-9]|2\d|3[01])\./).test(ip));
const ipNum=ip=>ip.split(".").reduce((n,v)=>(n*256+Number(v))>>>0,0);
export function checkLAN(bind,peer,interfaces=networkInterfaces()){
 if(!privateIP(bind)||!privateIP(peer))return false;
 return Object.values(interfaces).flat().some(i=>i&&i.family==="IPv4"&&!i.internal&&i.address===bind&&isIPv4(i.netmask)&&i.netmask!=="0.0.0.0"&&(ipNum(bind)&ipNum(i.netmask))===(ipNum(peer)&ipNum(i.netmask)));
}
const getPaths=new Set(["/pilot","/pilot.js","/api/status","/api/lessons","/tutor-graph/engine.mjs","/tutor-graph/expression.mjs"]);
const postPaths=new Set(["/api/answer","/api/dialogue/reset","/api/fixture","/api/fixture/question"]);
const strong=s=>typeof s==="string"&&s.length>=24&&s.length<=256&&!/[\r\n]/.test(s);
const authorization=(user,password)=>Buffer.from("Basic "+Buffer.from(user+":"+password).toString("base64"));
export function createLANDemo({bind,peer,port=8443,key,cert,demoPassword,teacherPassword,backendPort=8787}){
 if(!checkLAN(bind,peer)||!Number.isInteger(port)||port<1||port>65535||!Number.isInteger(backendPort)||backendPort<1||backendPort>65535||
 !strong(teacherPassword)||typeof demoPassword!=="string"||!(/^[A-Za-z0-9_-]{43}$/).test(demoPassword)||demoPassword===teacherPassword)throw Error("Invalid private LAN demonstration configuration");
 const expected=authorization("demo",demoPassword),localAuth=authorization("jacob",teacherPassword).toString();
 let active=false,stopped=false,failures=[],upstream=null;
 const server=https.createServer({key,cert,minVersion:"TLSv1.2",handshakeTimeout:5000},async(req,res)=>{
  const reply=(status,message)=>{if(!res.headersSent){res.writeHead(status,{"Content-Type":"text/plain; charset=utf-8"});res.end(message)}else res.destroy();};
  res.setHeader("Cache-Control","no-store");res.setHeader("X-Content-Type-Options","nosniff");
  res.setHeader("Referrer-Policy","same-origin");res.setHeader("X-Frame-Options","DENY");
  res.setHeader("Content-Security-Policy","default-src 'none'; script-src 'self'; connect-src 'self'; img-src data:; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
  const actualPort=server.address()?.port,host=bind+":"+actualPort,origin="https://"+host;
  if(stopped||!checkLAN(bind,peer)||req.socket.remoteAddress!==peer||req.headers.host!==host)return reply(403,"Privat testanslutning krävs.");
  const now=Date.now();failures=failures.filter(t=>t>now-60000);
  if(failures.length>=10)return reply(429,"Tillfällig spärr. Försök igen senare.");
  const credential=Buffer.from(req.headers.authorization||"");
  if(credential.length!==expected.length||!timingSafeEqual(credential,expected)){
   failures.push(now);res.setHeader("WWW-Authenticate",'Basic realm="Jafla synthetic LAN demo", charset="UTF-8"');return reply(401,"Testinloggning krävs.");
  }
  if(req.method==="GET"&&req.url==="/"){res.writeHead(303,{Location:"/pilot"});res.end();return;}
  const post=req.method==="POST";
  if(!(req.method==="GET"&&getPaths.has(req.url))&&!(post&&postPaths.has(req.url)))return reply(404,"Funktionen är inte tillgänglig i nätverkstestet.");
  if(req.headers["transfer-encoding"]||(!post&&req.headers["content-length"]&&req.headers["content-length"]!=="0"))return reply(400,"Otillåtet innehåll.");
  if(post&&(req.headers.origin!==origin||req.headers["content-type"]!=="application/json"||!(/^[a-f0-9]{64}$/).test(req.headers["x-jafla-csrf"]||"")))return reply(403,"Otillåtet testanrop.");
  const size=post?Number(req.headers["content-length"]):0;
  if(!Number.isSafeInteger(size)||size<0||size>20000||(post&&size===0))return reply(413,"Ogiltig storlek.");
  if(post&&active)return reply(429,"Ett testanrop pågår redan.");
  if(post)active=true;
  try{
   let body=Buffer.alloc(0);
   if(post){
    const chunks=[];let received=0;
    for await(const chunk of req){received+=chunk.length;if(received>size||received>20000){req.destroy();return;}chunks.push(chunk);}
    if(received!==size)return reply(400,"Ofullständigt testanrop.");
    body=Buffer.concat(chunks);
   }
   if(stopped)return reply(503,"Testet är stängt.");
   const result=await new Promise((ok,fail)=>{
    const headers={Authorization:localAuth,Host:"127.0.0.1:"+backendPort,...(post?{Origin:"http://127.0.0.1:"+backendPort,"Content-Type":"application/json","Content-Length":body.length,"X-Jafla-CSRF":req.headers["x-jafla-csrf"]}:{})};
    const r=http.request({hostname:"127.0.0.1",port:backendPort,path:req.url,method:req.method,headers,agent:false,timeout:150000},response=>{
     const chunks=[];let received=0;
     response.on("data",chunk=>{received+=chunk.length;if(received>2*1024*1024){r.destroy(Error("response-limit"));return;}chunks.push(chunk);});
     response.on("error",fail);response.on("end",()=>ok({status:response.statusCode,type:response.headers["content-type"],body:Buffer.concat(chunks)}));
    });
    if(post)upstream=r;
    r.on("timeout",()=>r.destroy(Error("upstream-timeout")));r.on("error",fail);
    res.on("close",()=>{if(!res.writableEnded)r.destroy(Error("client-disconnected"));});
    r.end(body);
   });
   if(stopped||res.destroyed)return;
   const type=result.type||"text/plain; charset=utf-8";
   if(!/^(?:text\/(?:html|javascript|plain)|application\/json)(?:;|$)/i.test(type)||![200,400,401,403,404,409,413,429,503].includes(result.status))return reply(502,"Ogiltigt svar från lokal pilot.");
   // No internal headers, cookies, credentials, redirects or auth challenges are forwarded.
   const output=req.url==="/pilot"&&result.status===200?Buffer.from(result.body.toString("utf8").replace('<p><a href="/">Lärarpanel och paus</a></p>','<p>Lokalt nätverkstest · Administration och paus endast på Macen.</p>')):result.body;
   res.writeHead(result.status===401?503:result.status,{"Content-Type":type});res.end(output);
  }catch{if(!res.destroyed)reply(503,"Den lokala piloten är inte tillgänglig.");}
  finally{if(post){active=false;upstream=null;}}
 });
 server.maxConnections=12;server.requestTimeout=10000;server.headersTimeout=5000;server.keepAliveTimeout=2000;
 server.on("upgrade",(_req,socket)=>socket.destroy());
 return {server,start:()=>new Promise((ok,fail)=>{server.once("error",fail);server.listen(port,bind,ok)}),
 stop(){stopped=true;upstream?.destroy();server.closeAllConnections();return new Promise(ok=>server.close(ok));}};
}
function privateKey(path){
 const s=lstatSync(path);if(!s.isFile()||s.isSymbolicLink()||(s.mode&0o077)!==0||(typeof process.getuid==="function"&&s.uid!==process.getuid()))throw Error("Private owned TLS key required");
 return readFileSync(path);
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);
 if(args.length!==5||args[0]!=="serve-synthetic-lan"){console.error("Usage: node lan-demo.mjs serve-synthetic-lan MAC_PRIVATE_IP TEST_DEVICE_IP TLS_CERT PRIVATE_TLS_KEY");process.exitCode=2;}
 else try{
  const [,bind,peer,cert,key]=args;
  const demo=createLANDemo({bind,peer,cert:readFileSync(cert),key:privateKey(key),demoPassword:process.env.JAFLA_LAN_DEMO_PASSWORD,teacherPassword:process.env.JAFLA_PANEL_PASSWORD});
  await demo.start();console.log("Synthetic private LAN test: https://"+bind+":8443/pilot (user demo). Administration stays on Mac.");
  for(const signal of ["SIGINT","SIGTERM"])process.once(signal,async()=>{await demo.stop();process.exit(0)});
 }catch{console.error("LAN test refused. Check private interface, peer IP, trusted TLS certificate, private key and distinct credentials.");process.exitCode=1;}
}
