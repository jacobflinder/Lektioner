'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),{createHash}=require('node:crypto'),path=require('node:path');
const journal=require('../../granskning/fy2-v6-v8-sol-revision.json');
const hash=s=>createHash('sha256').update(s).digest('hex');
const revised=p=>Object.hasOwn(journal.files,p);
function check(p,prior,actual,strip){
 if(!revised(p)){assert.equal(strip(actual),strip(prior),p+' exact historical source');return strip(prior)}
 const base=execFileSync('git',['show',journal.base+':'+p],{encoding:'utf8',maxBuffer:32*1024*1024});
 // The K05 start bridge predates Sol, but postdates the original Del 22F2 ledger.
 if(p==='fy2/kapitel-4/raknestuga-v7-v8/index.html'){
  const start='<p class="question">Vilken av dina tidigare uppgifter behöver du förstå bättre innan veckokoll eller Andra chansen?</p>';
  const before=strip(prior),preSol=strip(base);
  const bridge=preSol.match(/<div data-start-question>[\s\S]*?<\/details><\/div>/);
  assert.ok(bridge&&bridge[0].includes(start)&&bridge[0].includes('Visa återblicken från Brytningslagen'));
  assert.equal(preSol.replace(bridge[0],start),before,p+' pre-Sol K05 addition only');
 }else assert.equal(strip(base),strip(prior),p+' historical source before Sol');
 assert.equal(hash(actual),journal.files[p].sha256,p+' exact Sol revision');
 return strip(actual);
}
function copyDependencies(p,dir){
 for(const f of ['refraction.js','pass.js']){
  const dep=path.posix.join(path.posix.dirname(p),f);
  if(fs.existsSync(dep))fs.copyFileSync(dep,path.join(dir,dep));
 }
}
module.exports={journal,revised,check,copyDependencies,hash};
