// Single-host durable pilot budget. Use a private local persistent disk, not NFS
// or a disposable container filesystem. No user text, IDs, images or keys stored.
// Amounts are integer accounting units, not an actual provider price quotation.
import { DatabaseSync } from "node:sqlite";
import { openSync, closeSync, lstatSync } from "node:fs";
import { isAbsolute } from "node:path";
import { randomUUID } from "node:crypto";

const MAX=1_000_000_000_000;
const amount=n=>Number.isSafeInteger(n)&&n>=0&&n<=MAX;
const positive=n=>amount(n)&&n>0;
const limits=["dailyUnits","monthlyUnits","dailyRequests","monthlyRequests","reserveUnits","minuteRequests","maxInFlight"];
const dateFormat=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"});
const period=clock=>{
 const now=clock();if(!Number.isSafeInteger(now)||now<0)throw Error("Invalid server clock");
 const day=dateFormat.format(new Date(now));
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day))throw Error("Invalid server date");
 return {day,month:day.slice(0,7),now};
};
const validLimits=c=>c&&limits.every(k=>positive(c[k]))&&c.reserveUnits<=c.dailyUnits&&c.reserveUnits<=c.monthlyUnits;
function checkPath(path){
 if(typeof path!=="string"||!isAbsolute(path))throw Error("Budget database needs an absolute private path");
}
function connect(path){
 checkPath(path);
 const file=lstatSync(path);
 if(!file.isFile()||file.isSymbolicLink()||(file.mode&0o077)!==0)throw Error("Budget database must be a private regular file");
 const db=new DatabaseSync(path);
 db.exec("PRAGMA busy_timeout=5000; PRAGMA synchronous=FULL; PRAGMA foreign_keys=ON;");
 return db;
}
// Explicit one-time provisioning. Never automatically create a missing budget DB.
export function provisionBudget(path,config){
 checkPath(path);
 if(!validLimits(config))throw Error("Invalid budget limits");
 const fd=openSync(path,"wx",0o600);closeSync(fd);
 const db=connect(path);
 try{
  db.exec(`BEGIN IMMEDIATE;
  CREATE TABLE policy(id INTEGER PRIMARY KEY CHECK(id=1), version INTEGER NOT NULL CHECK(version=2),
   dailyUnits INTEGER NOT NULL, monthlyUnits INTEGER NOT NULL, dailyRequests INTEGER NOT NULL,
   monthlyRequests INTEGER NOT NULL, reserveUnits INTEGER NOT NULL, minuteRequests INTEGER NOT NULL, maxInFlight INTEGER NOT NULL, enabled INTEGER NOT NULL CHECK(enabled IN(0,1)),
   locked INTEGER NOT NULL CHECK(locked IN(0,1)), lastDay TEXT NOT NULL);
  CREATE TABLE reservations(id TEXT PRIMARY KEY, day TEXT NOT NULL, month TEXT NOT NULL, reservedAt INTEGER NOT NULL,
   reserved INTEGER NOT NULL CHECK(reserved>0), charged INTEGER NOT NULL CHECK(charged>=0),
   state TEXT NOT NULL CHECK(state IN('pending','settled','unknown','overrun')));
  CREATE INDEX reservation_day ON reservations(day);
  CREATE INDEX reservation_month ON reservations(month);
  CREATE INDEX reservation_state ON reservations(state);
  CREATE INDEX reservation_time ON reservations(reservedAt);
  `);
  db.prepare("INSERT INTO policy VALUES(1,2,?,?,?,?,?,?,?,0,0,'')").run(...limits.map(k=>config[k]));
  db.exec("COMMIT");
 }catch(e){try{db.exec("ROLLBACK")}catch{}throw e}finally{db.close()}
}
export function openBudget(path,{clock=()=>Date.now()}={}){
 const db=connect(path);
 const transact=fn=>{
  db.exec("BEGIN IMMEDIATE");
  try{const result=fn();db.exec("COMMIT");return result}
  catch(e){try{db.exec("ROLLBACK")}catch{}throw e}
 };
 const policy=()=>{
  const p=db.prepare("SELECT * FROM policy WHERE id=1").get();
  if(!p||p.version!==2||!validLimits(p))throw Error("Missing or invalid budget policy");
  return p;
 };
 try{policy()}catch(e){db.close();throw e}
 function current(){
  const p=policy(),t=period(clock);
  if(p.lastDay&&t.day<p.lastDay){
   db.prepare("UPDATE policy SET locked=1,enabled=0 WHERE id=1").run();
   return {...p,...t,locked:1,enabled:0};
  }
  if(t.day>p.lastDay)db.prepare("UPDATE policy SET lastDay=? WHERE id=1").run(t.day);
  return {...p,...t};
 }
 // Pending commitments from earlier periods continue to consume current limits
 // until settled. Unknown outcomes carry forward until operator reconciliation (not automated).
 function totals(p){
  const day=db.prepare("SELECT COALESCE(SUM(charged),0) units,COUNT(*) requests FROM reservations WHERE day=? OR state IN ('pending','unknown')").get(p.day);
  const month=db.prepare("SELECT COALESCE(SUM(charged),0) units,COUNT(*) requests FROM reservations WHERE month=? OR state IN ('pending','unknown')").get(p.month);
  const pending=db.prepare("SELECT COUNT(*) n FROM reservations WHERE state='pending'").get().n;
  const unknown=db.prepare("SELECT COUNT(*) n FROM reservations WHERE state='unknown'").get().n;
  const recent=db.prepare("SELECT COUNT(*) n FROM reservations WHERE reservedAt>?").get(p.now-60000).n;
  return {day,month,pending,unknown,recent,remaining:Math.max(0,Math.min(p.dailyUnits-day.units,p.monthlyUnits-month.units))};
 }
 function reserve(units){
  return transact(()=>{
   const p=current();
   if(p.locked)return {ok:false,reason:"locked"};
   if(!p.enabled)return {ok:false,reason:"disabled"};
   if(units!==p.reserveUnits)return {ok:false,reason:"invalid-reservation"};
   const t=totals(p);
   if(t.remaining<units||t.day.requests>=p.dailyRequests||t.month.requests>=p.monthlyRequests)return {ok:false,reason:"budget-exhausted"};
   if(t.pending+t.unknown>=p.maxInFlight)return {ok:false,reason:"concurrency-limit"};
   if(t.recent>=p.minuteRequests)return {ok:false,reason:"rate-limited"};
   const id=randomUUID();
   db.prepare("INSERT INTO reservations VALUES(?,?,?,?,?,?,'pending')").run(id,p.day,p.month,p.now,units,units);
   return {ok:true,id,units};
  });
 }
 function finish(id,actual){
  return transact(()=>{
   const p=current();
   const r=db.prepare("SELECT * FROM reservations WHERE id=?").get(id);
   if(!r||r.state!=="pending")throw Error("Unknown or closed reservation");
   const known=amount(actual);
   const charged=known?actual:r.reserved;
   const overrun=known&&actual>r.reserved;
   db.prepare("UPDATE reservations SET charged=?,state=? WHERE id=?").run(charged,overrun?"overrun":known?"settled":"unknown",id);
   if(overrun||(!known&&actual!==undefined)){
    db.prepare("UPDATE policy SET locked=1,enabled=0 WHERE id=1").run();
    return {charged,locked:true};
   }
   return {charged,locked:!!p.locked};
  });
 }
 function status(){
  return transact(()=>{
   const p=current(),t=totals(p);
   return {enabled:!!p.enabled,locked:!!p.locked,day:p.day,month:p.month,remaining:t.remaining,
    dailyCharged:t.day.units,monthlyCharged:t.month.units,accepted:t.day.requests,pending:t.pending,unknown:t.unknown,available:p.enabled&&!p.locked?t.remaining:0,
    dailyUnits:p.dailyUnits,monthlyUnits:p.monthlyUnits,dailyRequests:p.dailyRequests,monthlyRequests:p.monthlyRequests,reserveUnits:p.reserveUnits,minuteRequests:p.minuteRequests,maxInFlight:p.maxInFlight,recentRequests:t.recent};
  });
 }
 // Trusted local operator only. Lock after overrun or clock rollback is not reset here.
 function setEnabled(enabled){
  if(typeof enabled!=="boolean")throw Error("Invalid enabled flag");
  return transact(()=>{
   const p=current();if(enabled&&p.locked)throw Error("Budget locked; reconcile manually");
   db.prepare("UPDATE policy SET enabled=? WHERE id=1").run(enabled?1:0);
  });
 }
 function setLimits(config){
  if(!validLimits(config))throw Error("Invalid budget limits");
  return transact(()=>{
   const p=current();if(p.enabled||p.locked)throw Error("Disable and reconcile before changing limits");
   db.prepare("UPDATE policy SET dailyUnits=?,monthlyUnits=?,dailyRequests=?,monthlyRequests=?,reserveUnits=?,minuteRequests=?,maxInFlight=? WHERE id=1").run(...limits.map(k=>config[k]));
  });
 }
 return {reserve,finish,status,setEnabled,setLimits,close:()=>db.close()};
}
