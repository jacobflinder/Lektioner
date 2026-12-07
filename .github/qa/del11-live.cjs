'use strict';
const fs=require('node:fs/promises');
const {createHash}=require('node:crypto');
const assert=require('node:assert/strict');
const ledger=require('../../granskning/mathml-del-11-andringar.json');
const files=[...ledger.map(x=>x.path).filter(p=>!p.endsWith('/qa.cjs')),'mato1c/kapitel-1/index.html','mato1c/kapitel-1/lektion.js','gemensamt/fokuslage.js','gemensamt/fokuslage.css'];
const base='https://jacobflinder.github.io/Lektioner/';
const hash=b=>createHash('sha256').update(b).digest('hex');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const expected=Object.fromEntries(await Promise.all(files.map(async p=>[p,hash(await fs.readFile(p))])));
 const deadline=Date.now()+8*60*1000;let checks=[],attempt=0;
 do{
  attempt++;
  checks=await Promise.all(files.map(async p=>{
   try{
    const u=new URL(p,base);u.searchParams.set('del11-qa',process.env.GITHUB_SHA+'-'+attempt);
    const res=await fetch(u,{cache:'no-store',signal:AbortSignal.timeout(20000)});
    assert.ok(res.ok,'HTTP '+res.status);
    const actual=hash(Buffer.from(await res.arrayBuffer()));
    assert.equal(actual,expected[p],'deployed file differs');
    return {path:p,passed:true,sha256:actual};
   }catch(e){return {path:p,passed:false,error:String(e.message||e)}}
  }));
  console.log('DEL11 LIVE BYTE CHECK',JSON.stringify({attempt,checks}));
  if(checks.every(c=>c.passed))break;
  if(Date.now()<deadline)await wait(15000);
 }while(Date.now()<deadline);
 const out='mato1c-qa-screenshots/del11/live';await fs.mkdir(out,{recursive:true});
 await fs.writeFile(out+'/live-bytes.json',JSON.stringify({commit:process.env.GITHUB_SHA,checks},null,2));
 assert.ok(checks.every(c=>c.passed),'Published del11 files must match exact tested sources');
})().catch(e=>{console.error(e);process.exitCode=1});
