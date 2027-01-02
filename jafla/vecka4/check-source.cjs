const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../..'),manifest=JSON.parse(fs.readFileSync(__dirname+'/sources.json')),map=JSON.parse(fs.readFileSync(__dirname+'/support-map.json')),tag='<script defer src="../../../jafla/vecka4/launcher.js" data-jafla-vecka4></script>',versionedTag='<script defer src="../../../jafla/vecka4/launcher.js?v=20261227-gammakamera" data-jafla-vecka4></script>';
// Fy1:s ändrade lektionsdata är bundna till sina granskade källrevisioner.
const revisions={
 'fy1/kapitel-9/fusion-och-fission/lektion.js':'9f8fa4de0e6b91122777d53146058941ebae1d3e',
 'fy1/kapitel-9/medicinska-metoder/lektion.js':'2e0c2bd74f1f62b0ebeb012dfc0821a9f8da2ccf'
};
let files=0,slides=0;for(const [id,versions]of Object.entries(manifest.versions)){
 for(const source of versions){const current=fs.readFileSync(path.join(root,source.path),'utf8'),extension=manifest.reviewedExtensions?.[id],reviewed=extension?.paths.includes(source.path);
 const actual=current.replace(tag,'').replace(versionedTag,'');
 if(reviewed){
  assert.ok(fs.existsSync(path.join(root,extension.protocol)),'Missing extension protocol');
  if(source.path.endsWith('/index.html')){
   const original=cp.execFileSync('git',['show',extension.base+':'+source.path],{cwd:root,encoding:'utf8'});
   for(const math of original.match(/<math\b[\s\S]*?<\/math>/g)||[])assert.ok(current.includes(math),'Lost original MathML '+source.path);
   for(const target of original.match(/data-reveal="[^"]+"/g)||[])assert.ok(current.includes(target),'Lost original reveal '+source.path);
   assert.equal((current.match(/<section class="slide/g)||[]).length,(original.match(/<section class="slide/g)||[]).length);
  }
  assert.equal(crypto.createHash('sha256').update(actual).digest('hex'),source.sha256,'Reviewed extension source version '+source.path);
 }else{
  let original=cp.execFileSync('git',['show',(revisions[source.path]||manifest.base)+':'+source.path],{cwd:root,encoding:'utf8'});
  const spacing=require('../../.github/qa/fy1-unit-spacing.cjs');
  if(spacing.sources.has(source.path))original=spacing.expectedSpacing(original,true);
  if(revisions[source.path])original=require('../../.github/qa/fy1-classroom-wording.cjs').applyWording(original,source.path);
  assert.equal(actual,original,'Original teaching preserved: '+source.path);
  assert.equal(crypto.createHash('sha256').update(original).digest('hex'),source.sha256);
 }if(source.path.endsWith('/index.html'))assert.equal(current.split(tag).length+current.split(versionedTag).length,3);files++}
 assert(map[id].every((r,i)=>r.index===i&&r.focus&&r.title&&r.sourcePath));assert(map[id].at(-1).protected);slides+=map[id].length;
}assert.equal(slides,98);console.log('PASS',files,'source files verified (untouched originals and explicitly reviewed extensions);',slides,'explicit slide mappings; exact source fingerprints');

const launcher=fs.readFileSync(__dirname+'/launcher.js','utf8');assert(launcher.includes(fs.readFileSync(__dirname+'/source-hash.js','utf8')),'Inline source-hash implementation in sync');assert.deepEqual(JSON.parse(launcher.match(/const versions=(\{[^\n]+\});/)[1]),manifest.versions,'Runtime fingerprints in sync');
