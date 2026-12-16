import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const AREAS=["graph-create","graph-manipulate-interpret","figure-create","figure-manipulate-interpret","calculation-proof","image-interpret","pedagogical-dialogue","interaction-presentation","knowledge-maintenance"];
const gates=['sourceMapped','engineTested','dialogueIntegrated','realModelTested','visualInteractiveTested','teacherApproved'];
export function assess(catalog,registry){
 assert.equal(registry.schema,1);
 assert.deepEqual(registry.areas,AREAS);
 assert.ok(Array.isArray(catalog.lessons)&&Array.isArray(registry.lessonReviews));
 const keys=new Set(),paths=new Set(catalog.lessons.map(l=>l.path));
 const byKey=new Map();
 for(const r of registry.lessonReviews){
  assert.ok(paths.has(r.path)&&AREAS.includes(r.area),'Unknown or removed lesson/area');
  const key=r.path+'|'+r.area;assert.ok(!keys.has(key),'Duplicate review');keys.add(key);
  assert.match(r.sourceRevision,/^[a-f0-9]{40}$/);
  assert.ok(typeof r.sourceMap==='string'&&r.sourceMap.trim().length>=20);
  assert.ok(['applicable','not-applicable'].includes(r.applicability));
  assert.ok(Array.isArray(r.requirements));
  if(r.applicability==='not-applicable'){
   assert.equal(r.requirements.length,0);
   assert.ok(typeof r.reason==='string'&&r.reason.trim().length>=20);
   assert.ok(typeof r.teacherDecision==='string'&&r.teacherDecision.trim().length>=10);
  }else{
   assert.ok(r.requirements.length>0);
   const ids=new Set();
   for(const q of r.requirements){
    assert.ok(typeof q.id==='string'&&q.id.length>0&&!ids.has(q.id));ids.add(q.id);
    assert.ok(typeof q.description==='string'&&q.description.trim().length>=10);
    for(const g of gates)if(q[g]!==undefined)assert.ok(typeof q[g]==='string'&&q[g].trim().length>=10,'Evidence must be explicit, not a boolean');
   }
  }
  byKey.set(key,r);
 }
 const rows=[],open=[];
 for(const l of catalog.lessons){
  for(const area of AREAS){
   const r=byKey.get(l.path+'|'+area);
   const state=!r?'not-inventoried':r.applicability==='not-applicable'?'recorded-exclusion':r.requirements.every(q=>gates.every(g=>q[g]))?'recorded-evidence':'incomplete';
   rows.push({course:l.course,path:l.path,area,state});
   if(state!=='recorded-evidence'&&state!=='recorded-exclusion')open.push({course:l.course,path:l.path,area,state});
  }
 }
 const courses=[...new Set(catalog.lessons.map(l=>l.course))].map(course=>({course,lessons:catalog.lessons.filter(l=>l.course===course).length,open:open.filter(r=>r.course===course).length,total:rows.filter(r=>r.course===course).length}));
 // This inventory validates structure only. It cannot authenticate evidence,
 // attestations, source revisions, current deployment or actual model quality.
 // No automatic ready outcome even when all evidence fields are populated.
 return {lessons:catalog.lessons.length,areas:AREAS.length,total:rows.length,open:open.length,courses,rows,ready:false,reason:open.length?'Unfinished inventory or verification':'Independent exact-revision evidence and teacher/deployment validation required'};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const read=p=>JSON.parse(fs.readFileSync(new URL(p,import.meta.url),'utf8'));
 const r=assess(read('../kunskap/catalog.json'),read('./reviews.json'));
 console.log(JSON.stringify({...r,rows:undefined},null,2));
 if(process.argv.includes('--require-complete')){console.error(r.reason);process.exitCode=1;}
}
