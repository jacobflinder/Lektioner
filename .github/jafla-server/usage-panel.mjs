// Read-only local synthetic teacher dashboard. No public listener or pupil routes.
import http from "node:http";
import {timingSafeEqual} from "node:crypto";
import {pathToFileURL} from "node:url";
import {openUsage,provisionUsage} from "./usage-store.mjs";
const periods={today:"Idag",week:"Senaste 7 dagarna",month:"Senaste 30 dagarna",schoolyear:"Läsåret"};
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const time=x=>x===null?"–":(x/1000).toLocaleString("sv-SE",{maximumFractionDigits:2})+" s";
export function renderUsage(r){
 const t=r.total;
 const cards=[["Inkomna testfrågor",t.received],["Bildfrågor",t.images],["Tekniskt accepterade",t.accepted],["Avvisade",t.rejected],["Ej slutrapporterade",t.unreported],["Genomsnittlig bearbetningstid",time(t.meanLatencyMs)],["Genomsnittlig kötid",time(t.meanQueueMs)]];
 const table=(headers,rows)=>'<div class="scroll"><table><thead><tr>'+headers.map(x=>'<th scope="col">'+esc(x)+'</th>').join("")+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,i)=>i===0?'<th scope="row">'+esc(x)+'</th>':'<td>'+esc(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
 const max=Math.max(1,...r.hours.map(x=>x.received));
 return '<!doctype html><html lang="sv"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jafla – lokal lärarpanel</title><style>'+
 ':root{color-scheme:light dark;font:16px system-ui}body{max-width:1050px;margin:auto;padding:20px;background:light-dark(#f5f7fa,#161b24);color:light-dark(#172435,#eee)}h1{font-size:clamp(1.5rem,4vw,2.1rem);margin-bottom:4px}h2{font-size:1.15rem;margin-top:28px}.muted{opacity:.8}.warning{border-left:4px solid #c88b21;padding:8px 12px}nav{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0}nav a{padding:9px 13px;border:1px solid #8392a5;border-radius:8px;color:inherit;text-decoration:none}nav a[aria-current]{background:#215c9b;color:white}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px}.card{padding:16px;border:1px solid #8392a5;border-radius:10px;background:light-dark(white,#202936)}.card strong{display:block;font-size:1.9rem;margin-top:6px}.scroll{overflow:auto}table{border-collapse:collapse;width:100%;text-align:left}td,th{padding:10px;border-bottom:1px solid #8392a5}td{font-variant-numeric:tabular-nums}.bars{display:grid;grid-template-columns:repeat(24,minmax(18px,1fr));gap:3px;min-width:500px;align-items:end}.bar{height:110px;display:flex;flex-direction:column;justify-content:end;align-items:center;font-size:.7rem}.bar i{display:block;width:75%;background:#4289c6;border-radius:3px 3px 0 0}.scroll:focus-visible,a:focus-visible{outline:3px solid #d99020}footer{margin-top:24px;font-size:.85rem}'+
 '</style><body><main><h1>Jafla – lärarens kontrollpanel</h1><p class="muted">Lokal statistik · '+esc(r.start)+' – '+esc(r.end)+' · Stockholmstid</p><p class="warning"><strong>Syntetiskt testläge.</strong> Inga riktiga elevdata. Tekniskt accepterade svar är inte ämnesgodkända.</p><nav aria-label="Period">'+Object.entries(periods).map(([k,v])=>'<a href="/?period='+k+'"'+(r.period===k?' aria-current="page"':'')+'>'+v+'</a>').join("")+'<a href="/?period='+esc(r.period)+'">Uppdatera</a></nav><section class="cards" aria-label="Nyckeltal">'+cards.map(([k,v])=>'<div class="card">'+esc(k)+'<strong>'+esc(v)+'</strong></div>').join("")+'</section>'+
 '<h2>Användning per kurs</h2>'+table(["Kurs","Frågor","Bilder","Accepterade","Avvisade"],r.courses.map(x=>[x.course,x.received,x.images,x.accepted,x.rejected]))+
 '<h2>Frågor per timme</h2><p class="muted">Summerat över vald period. Upprepade timmar vid vintertid slås samman.</p><div class="scroll" tabindex="0"><div class="bars" aria-label="Frågor per timme">'+r.hours.map(x=>'<div class="bar" title="'+x.hour+':00 – '+x.received+' frågor"><span>'+x.received+'</span><i style="height:'+Math.round(x.received/max*80)+'px"></i><span>'+String(x.hour).padStart(2,"0")+'</span></div>').join("")+'</div></div>'+
 '<h2>Ämnesområden i testfallen</h2>'+table(["Kurs","Lektion","Ämne","Frågor"],r.topics.map(x=>[x.course,x.lesson,x.topic,x.received]))+
 '<h2>Drift</h2><div class="card">Aktuell AI-modell, GPU, minnestryck, aktiva jobb, livekö och anslutning: <strong>Ej anslutna</strong>Kontrollpanelens första version läser sparad användning. Inga fabricerade mätvärden. Ingen driftstyrning i denna version.</div><footer>Endast lokal, lösenordsskyddad läsvy. Ingen extern telemetri. Statistikens perioder omfattar hela kalenderdagar; läsåret börjar 1 augusti i denna testversion. Ej slutrapporterade försök kan bero på pågående test eller avbrott.</footer></main></body></html>';
}
export function createUsagePanel({store,password}){
 if(!store||typeof store.report!=="function"||typeof password!=="string"||password.length<24||password.length>256||/[\r\n]/.test(password))throw Error("Strong local panel password required");
 const expected=Buffer.from("Basic "+Buffer.from("jacob:"+password).toString("base64"));
 const server=http.createServer((req,res)=>{
  res.setHeader("Cache-Control","no-store");res.setHeader("X-Content-Type-Options","nosniff");
  res.setHeader("Content-Security-Policy","default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
  res.setHeader("Referrer-Policy","no-referrer");
  const deny=(status,body)=>{res.writeHead(status,{"Content-Type":"text/plain; charset=utf-8"});res.end(body)};
  if(req.headers.host!=="127.0.0.1:"+server.address()?.port||req.socket.remoteAddress!=="127.0.0.1")return deny(403,"Lokal åtkomst krävs");
  const token=Buffer.from(req.headers.authorization||"");
  if(token.length!==expected.length||!timingSafeEqual(token,expected)){res.setHeader("WWW-Authenticate",'Basic realm="Jafla local teacher panel", charset="UTF-8"');return deny(401,"Lärarinloggning krävs")}
  if(req.method!=="GET")return deny(405,"Endast läsning");
  if(!/^\/(?:\?period=(today|week|month|schoolyear))?$/.test(req.url))return deny(404,"Okänd sida");
  try{const p=req.url.split("=")[1]||"today";const html=renderUsage(store.report(p));res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});res.end(html)}catch{return deny(503,"Statistik ej tillgänglig")}
 });
 return server;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [cmd,path]=process.argv.slice(2);
 if(cmd==="provision"&&process.argv.length===4){provisionUsage(path);console.log("Synthetic usage database provisioned")}
 else if(cmd==="serve"&&process.argv.length===4){
  const store=openUsage(path),server=createUsagePanel({store,password:process.env.JAFLA_PANEL_PASSWORD});
  server.listen(8787,"127.0.0.1",()=>console.log("Lokal syntetisk lärarpanel: http://127.0.0.1:8787/ (användare jacob)"));
  const stop=()=>{server.close(()=>{store.close();process.exit(0)});server.closeAllConnections()};
  process.once("SIGINT",stop);process.once("SIGTERM",stop);
 }else{console.error("Usage: node usage-panel.mjs provision|serve /absolute/private/path.sqlite");process.exitCode=2}
}
