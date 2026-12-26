const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),sources=JSON.parse(fs.readFileSync(path.join(__dirname,'sources.json'))),map=JSON.parse(fs.readFileSync(path.join(__dirname,'support-map.json')));
let count=0;
for(const [id,rows] of Object.entries(map)){
 assert(rows.length>0&&rows.every((r,i)=>r.index===i&&r.title&&r.focus&&r.model));
 assert(rows.at(-1).protected,'Final self-check remains protected: '+id);
 const file=rows[0].sourcePath+'index.html';
 const current=fs.readFileSync(path.join(root,file),'utf8');
 const before=cp.execFileSync('git',['show',sources.base+':'+file],{cwd:root,encoding:'utf8'});
 const tag=/<script defer src="\.\.\/\.\.\/\.\.\/jafla\/vecka3\/launcher\.js" data-jafla15-vecka3><\/script>/g;
 assert.equal([...current.matchAll(tag)].length,1);
 if(id==='induktion'){
  const extract=s=>{const start=s.indexOf('const pages=')+12;let end=start,depth=0,quoted=false,escaped=false;for(;end<s.length;end++){const c=s[end];if(quoted){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c==='"')quoted=false}else if(c==='"')quoted=true;else if(c==='[')depth++;else if(c===']'&&!--depth){end++;break}}return {pages:JSON.parse(s.slice(start,end)),rest:s.slice(0,start)+s.slice(end)}};
  let merged=current.replace(tag,'');
  const extra='<script src="fordjupning-v23.js" defer></script>';
  assert.equal(merged.split(extra).length,2,'Reviewed additive v2–v3 support');
  merged=merged.replace(extra,'');
  for(const local of ["<link rel=\"stylesheet\" href=\"jafla.css\">","<script src=\"jafla.js\" defer></script>\n"]){
   assert.equal(merged.split(local).length,2,'Exact additional local practice asset');
   merged=merged.replace(local,'');
  }
  const now=extract(merged),old=extract(before),reviewed=JSON.parse(fs.readFileSync(path.join(__dirname,'reviewed-induction-start.json')));
  assert.deepEqual(now.pages.slice(0,2),reviewed.pages,'Teacher-selected conventional-current method from PR571');
  assert.deepEqual(now.pages.slice(2),old.pages.slice(2),'Other 22 induction slides preserved');
  assert.equal(require('node:crypto').createHash('sha256').update(now.rest).digest('hex'),'fb989be7245071d2b2afd5a09a0a5ee03b07cb7a8ac75b195f38ac64006b39e5','Reviewed induction engine with classroom route');
 }else assert.equal(current.replace(tag,'').replace(['trig','area'].includes(id)?'<script defer src="vidareutveckling.js"></script>':'__not_a_source_tag__',''),before,'Existing lesson HTML unchanged except reviewed local support and launcher: '+file);
 count+=rows.length;
}
assert.equal(count,87);console.log('PASS 87 explicit mappings and source preservation checked, with two explicitly reviewed induction method corrections');
