// Explicit, reviewed course roots. Discovery detects unknown roots; never enrolls them.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const forbiddenPath=/(?:^|\/)[^/]*(?:prov|veckokoll|andra-chansen|tredje-chansen|facit|bedom|diagnos|lararstod|lararversion|np-uppgift)[^/]*\//i;
const anyLessonPattern=/^([a-z0-9][a-z0-9-]*)\/kapitel-\d+\/(?:[a-z0-9][a-z0-9-]*\/)+index\.html$/;
const anyPlanPattern=/^([a-z0-9][a-z0-9-]*)\/planering\/index\.html$/;
function createRegistry(config){
 assert.equal(config?.schema,1);assert.ok(Array.isArray(config.courses)&&config.courses.length>0&&config.courses.length<=30);
 const ids=new Set(),folders=new Set(),courses=[];
 for(const c of config.courses){
  assert.ok(c&&Object.keys(c).sort().join(',')==='folder,id,planningFormat','Invalid course entry');
  assert.match(c.id,/^[A-Za-z][A-Za-z0-9-]{0,39}$/);assert.notEqual(c.id.toLowerCase(),'alla');
  assert.match(c.folder,/^[a-z0-9][a-z0-9-]{0,59}$/);
  assert.ok(!['gemensamt','jafla','granskning','assets'].includes(c.folder)&&!forbiddenPath.test(c.folder+'/'),'Reserved course root');
  assert.ok(['articles','weeks'].includes(c.planningFormat),'Unsupported plan format');
  assert.ok(!ids.has(c.id.toLowerCase())&&!folders.has(c.folder),'Duplicate course identity');
  ids.add(c.id.toLowerCase());folders.add(c.folder);courses.push(Object.freeze({...c}));
 }
 const byFolder=Object.fromEntries(courses.map(c=>[c.folder,c.id]));
 const planFormats=Object.fromEntries(courses.map(c=>[c.folder,c.planningFormat]));
 const rootPattern=new RegExp('^(?:'+courses.map(c=>c.folder).join('|')+')/');
 const lessonPattern=new RegExp('^(?:'+courses.map(c=>c.folder).join('|')+')/kapitel-\\d+/(?:[a-z0-9][a-z0-9-]*/)+index\\.html$');
 const sharedPattern=new RegExp('^(?:'+courses.map(c=>c.folder).join('|')+')/(?:kapitel-\\d+/|assets/)|^gemensamt/');
 const publicRoot=p=>typeof p==='string'&&(rootPattern.test(p)||p.startsWith('gemensamt/'));
 const unknownRoots=paths=>[...new Set(paths.filter(p=>typeof p==='string'&&!forbiddenPath.test(p)).map(p=>p.match(anyLessonPattern)?.[1]||p.match(anyPlanPattern)?.[1]).filter(f=>f&&!folders.has(f)))].sort();
 return Object.freeze({courses:Object.freeze(courses),byFolder:Object.freeze(byFolder),planFormats:Object.freeze(planFormats),rootPattern,lessonPattern,sharedPattern,publicRoot,unknownRoots,planningPaths:courses.map(c=>c.folder+'/planering/index.html')});
}
const registry=createRegistry(JSON.parse(fs.readFileSync(path.join(__dirname,'courses.json'),'utf8')));
module.exports={registry,createRegistry,forbiddenPath,anyLessonPattern};
