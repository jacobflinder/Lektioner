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
  const localGuide=fs.readFileSync(path.join(root,rows[0].sourcePath,'jafla.js'),'utf8');
  const pinSource=current.replace(tag,'').replace('<link rel="stylesheet" href="jafla.css">','').replace('<script src="jafla.js" defer></script>\n','');
  const bytes=Buffer.from(pinSource),sourceSha=require('node:crypto').createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  assert.ok(localGuide.includes('sha!=="'+sourceSha+'"'),'Local Jafla source pin must match the lesson');
  const now=extract(merged),old=extract(before),reviewed=JSON.parse(fs.readFileSync(path.join(__dirname,'reviewed-induction-start.json')));
  assert.deepEqual(now.pages.slice(0,2),reviewed.pages,'Teacher-selected conventional-current method from PR571');
  // Scalar q is the positive charge magnitude in Jacob's notation.
  // Permit only this exact notation correction in the otherwise preserved slides.
  const scalarQ=s=>s.replaceAll('<mo>|</mo><mi>q</mi><mo>|</mo>','<mi>q</mi>').replaceAll('|q|','q').replaceAll('Här är q elektronens <b>positiva laddningsbelopp</b> och v fartens belopp. Vi förkortar q.','Här betecknar q elektronens <b>positiva laddningsbelopp</b> och v fartens belopp. Vi förkortar q.');
  assert.deepEqual(now.pages.slice(2),old.pages.slice(2).map(([title,html])=>[title,scalarQ(html)]),'Other 22 induction slides preserved with scalar q notation');
  assert.equal(require('node:crypto').createHash('sha256').update(now.rest).digest('hex'),'defc6c294143f7b7b52d484233176a8dfa936a8bc2576560e241b4f996c27669','Reviewed induction engine with classroom route');
 }else if(['intro','lada','val'].includes(id)){
  // Ma5 v3 changes the activities. Pin the reviewed HTML and the slide sequence.
  const source=sources.sources.find(entry=>entry.path===file);
  const bytes=Buffer.from(current);
  const blob=require('node:crypto').createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  assert.equal(blob,source.blob,'Ma5 v3 source differs from the reviewed version: '+file);
  const slides=html=>[...html.matchAll(/<section class="slide"[^>]* id="([^"]+)"/g)].map(match=>match[1]);
  assert.deepEqual(slides(current),slides(before));
  assert.deepEqual(slides(current),rows.map(row=>row.sourceSlide));
 }else assert.equal(current.replace(tag,'').replace(['trig','area'].includes(id)?'<script defer src="vidareutveckling.js"></script>':'__not_a_source_tag__',''),before,'Existing lesson HTML unchanged except reviewed local support and launcher: '+file);
 count+=rows.length;
}
assert.equal(count,87);console.log('PASS 87 explicit mappings and source preservation checked, with reviewed induction method and scalar-charge notation corrections');
