// Synthetic-only aggregate telemetry. No request records, identities, IPs,
// prompts, images or response text. Production storage requires separate approval.
import {DatabaseSync} from "node:sqlite";
import {openSync,closeSync,lstatSync} from "node:fs";
import {isAbsolute} from "node:path";
const courses=["Fy1","Fy2","Ma3c","Ma4","Ma5"];
export const syntheticTopics=Object.freeze({
 Fy1:"Resultantkraft",Fy2:"Centripetalacceleration",Ma3c:"Primitiv funktion",Ma4:"Komplext tal",Ma5:"Kombinationer"
});
const dateFormat=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23"});
const stamp=t=>{
 if(!Number.isSafeInteger(t)||t<0)throw Error("Invalid clock");
 const parts=Object.fromEntries(dateFormat.formatToParts(new Date(t)).map(x=>[x.type,x.value]));
 return {day:parts.year+"-"+parts.month+"-"+parts.day,hour:Number(parts.hour)};
};
const shift=(day,n)=>new Date(Date.parse(day+"T00:00:00Z")+n*86400000).toISOString().slice(0,10);
function connect(path){
 if(typeof path!=="string"||!isAbsolute(path))throw Error("Absolute private database path required");
 const f=lstatSync(path);if(!f.isFile()||f.isSymbolicLink()||(f.mode&0o077)!==0)throw Error("Private regular database required");
 const db=new DatabaseSync(path);db.exec("PRAGMA busy_timeout=5000; PRAGMA synchronous=FULL;");return db;
}
export function provisionUsage(path){
 if(typeof path!=="string"||!isAbsolute(path))throw Error("Absolute private database path required");
 closeSync(openSync(path,"wx",0o600));const db=connect(path);
 try{db.exec(`BEGIN IMMEDIATE;
 CREATE TABLE meta(version INTEGER PRIMARY KEY CHECK(version=1),mode TEXT NOT NULL CHECK(mode='synthetic'));
 INSERT INTO meta VALUES(1,'synthetic');
 CREATE TABLE aggregate(day TEXT NOT NULL, dimension TEXT NOT NULL CHECK(dimension IN ('hour','course','topic')), category TEXT NOT NULL,
 received INTEGER NOT NULL DEFAULT 0, finished INTEGER NOT NULL DEFAULT 0, accepted INTEGER NOT NULL DEFAULT 0, rejected INTEGER NOT NULL DEFAULT 0,
 images INTEGER NOT NULL DEFAULT 0, latencyMs INTEGER NOT NULL DEFAULT 0, queueMs INTEGER NOT NULL DEFAULT 0,
 PRIMARY KEY(day,dimension,category));
 COMMIT;`)}finally{db.close()}
}
export function openUsage(path,{clock=()=>Date.now()}={}){
 const db=connect(path);
 try{const m=db.prepare("SELECT version,mode FROM meta").get();if(m?.version!==1||m.mode!=="synthetic")throw Error("Not a synthetic usage database")}catch(e){db.close();throw e}
 // Backwards-compatible aggregate-only extension. Historical rows have no
 // AI timing and remain unmeasured, not retroactively estimated.
 db.exec("CREATE TABLE IF NOT EXISTS timing(day TEXT PRIMARY KEY, aiCount INTEGER NOT NULL, aiMs INTEGER NOT NULL, directCount INTEGER NOT NULL, directMs INTEGER NOT NULL)");
 const timeUpsert=db.prepare("INSERT INTO timing VALUES(?,?,?,?,?) ON CONFLICT(day) DO UPDATE SET aiCount=aiCount+excluded.aiCount,aiMs=aiMs+excluded.aiMs,directCount=directCount+excluded.directCount,directMs=directMs+excluded.directMs");
 const upsert=db.prepare(`INSERT INTO aggregate VALUES(?,?,?,?,?,?,?,?,?,?)
 ON CONFLICT(day,dimension,category) DO UPDATE SET
 received=received+excluded.received,finished=finished+excluded.finished,accepted=accepted+excluded.accepted,rejected=rejected+excluded.rejected,images=images+excluded.images,latencyMs=latencyMs+excluded.latencyMs,queueMs=queueMs+excluded.queueMs`);
 const write=(when,course,values,category=course,timing=null)=>{
  db.exec("BEGIN IMMEDIATE");
  try{
   for(const [dim,key] of [["hour",String(when.hour).padStart(2,"0")],["course",course],["topic",category]])upsert.run(when.day,dim,key,...values);
   if(timing)timeUpsert.run(when.day,...(timing.kind==="ai"?[1,timing.ms,0,0]:[0,0,1,timing.ms]));
   db.exec("COMMIT");
  }catch(e){try{db.exec("ROLLBACK")}catch{}throw e}
 };
 function begin(meta){
  // The trusted synthetic runner passes these fields only, never raw request data.
  if(!meta||!["course,image,syntheticOnly","course,image,lesson,syntheticOnly,topic"].includes(Object.keys(meta).sort().join(","))||meta.syntheticOnly!==true||!courses.includes(meta.course)||typeof meta.image!=="boolean")throw Error("Invalid synthetic metadata");
  const {course,image}=meta,when=stamp(clock());
  const mapped=Object.hasOwn(meta,"lesson");
  if(mapped&&(typeof meta.lesson!=="string"||!meta.lesson||meta.lesson.length>240||typeof meta.topic!=="string"||!meta.topic||meta.topic.length>100||/[\u0000-\u001f\u007f]/u.test(meta.lesson+meta.topic)))throw Error("Invalid trusted aggregate category");
  const category=mapped?JSON.stringify([course,meta.lesson,meta.topic]):course;
  write(when,course,[1,0,0,0,Number(image),0,0],category);
  let closed=false;
  return result=>{
   if(closed)throw Error("Usage attempt already closed");
   const time=n=>Number.isSafeInteger(n)&&n>=0&&n<=3600000;
   if(!result||!["accepted,latencyMs,queueMs","accepted,latencyMs,queueMs,timing"].includes(Object.keys(result).sort().join(","))||typeof result.accepted!=="boolean"||!time(result.latencyMs)||!time(result.queueMs))throw Error("Invalid aggregate result");
   const timing=result.timing??null;
   if(timing!==null&&(!timing||Object.keys(timing).sort().join(",")!=="kind,ms"||!["ai","direct-rejection"].includes(timing.kind)||!time(timing.ms)||(timing.kind==="direct-rejection"&&result.accepted)))throw Error("Invalid measured timing");
   // Attribute the terminal result to the original arrival bucket, even after midnight.
   write(when,course,[0,1,Number(result.accepted),Number(!result.accepted),0,result.latencyMs,result.queueMs],category,timing);closed=true;
  };
 }
 function report(period="today"){
  const {day}=stamp(clock());
  const schoolYear=(Number(day.slice(5,7))>=8?day.slice(0,4):String(Number(day.slice(0,4))-1))+"-08-01";
  const starts={today:day,week:shift(day,-6),month:shift(day,-29),schoolyear:schoolYear};
  if(!Object.hasOwn(starts,period))throw Error("Invalid period");
  const start=starts[period];
  const rows=db.prepare(`SELECT dimension,category,SUM(received) received,SUM(finished) finished,SUM(accepted) accepted,SUM(rejected) rejected,SUM(images) images,SUM(latencyMs) latencyMs,SUM(queueMs) queueMs
   FROM aggregate WHERE day BETWEEN ? AND ? GROUP BY dimension,category ORDER BY category`).all(start,day);
  const fields=["received","finished","accepted","rejected","images","latencyMs","queueMs"];
  const empty=()=>Object.fromEntries(fields.map(k=>[k,0]));
  const total=empty();
  for(const r of rows.filter(r=>r.dimension==="hour"))for(const f of fields)total[f]+=r[f];
  const summarize=r=>({...Object.fromEntries(fields.slice(0,5).map(k=>[k,r[k]])),unreported:r.received-r.finished,meanLatencyMs:r.finished?Math.round(r.latencyMs/r.finished):null,meanQueueMs:r.finished?Math.round(r.queueMs/r.finished):null});
  const get=(dimension,category)=>rows.find(r=>r.dimension===dimension&&r.category===category)||empty();
  const measured=db.prepare("SELECT COALESCE(SUM(aiCount),0) aiCount,COALESCE(SUM(aiMs),0) aiMs,COALESCE(SUM(directCount),0) directCount,COALESCE(SUM(directMs),0) directMs FROM timing WHERE day BETWEEN ? AND ?").get(start,day);
  return {mode:"synthetic",period,start,end:day,timing:{aiCount:measured.aiCount,meanAiMs:measured.aiCount?Math.round(measured.aiMs/measured.aiCount):null,directCount:measured.directCount,meanDirectMs:measured.directCount?Math.round(measured.directMs/measured.directCount):null,unclassified:Math.max(0,total.finished-measured.aiCount-measured.directCount)},total:summarize(total),
   courses:courses.map(course=>({course,...summarize(get("course",course))})),
   hours:Array.from({length:24},(_,h)=>({hour:h,...summarize(get("hour",String(h).padStart(2,"0")))})),
   topics:[...courses.map(course=>({course,lesson:"Syntetisk testlektion",topic:syntheticTopics[course],...summarize(get("topic",course))})),...rows.filter(r=>r.dimension==="topic"&&!courses.includes(r.category)).map(r=>{const [course,lesson,topic]=JSON.parse(r.category);return {course,lesson,topic,...summarize(r)}})]};
 }
 return {begin,report,close:()=>db.close()};
}
