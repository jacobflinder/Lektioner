'use strict';
// Exact deployed bytes for the 33 existing Ma5 pages in del 19–21 and their local styles/scripts.
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {createHash}=require('node:crypto');
const path=require('node:path');
const base=new URL(process.env.MA5_LIVE_BASE||'https://jacobflinder.github.io/Lektioner/');
const hash=b=>createHash('sha256').update(b).digest('hex');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const output='ma5-live-evidence';
const journals=[19,20,21].map(n=>require('../../granskning/mathml-del-'+n+'-andringar.json'));
const wanted=['gemensamt/fokuslage.js','gemensamt/fokuslage.css','ma5/assets/model-math.js'];
function attr(tag,name){const m=tag.match(new RegExp('\\b'+name+'\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27|([^\\s>]+))','i'));return m&&(m[1]??m[2]??m[3]);}
async function manifest(){
  assert.deepEqual(journals.map(j=>j.length),[10,13,10]);
  const pages=journals.flatMap(j=>j.map(e=>e.path));
  assert.equal(new Set(pages).size,33);
  for(const p of pages)assert.match(p,/^ma5\/kapitel-[1-4]\/.+\/index\.html$/);
  const files=new Set([...pages,...wanted]);
  const localBase=new URL('https://local.invalid/Lektioner/');
  for(const p of pages){
    const html=await fs.readFile(p,'utf8');
    for(const tag of html.match(/<(?:script|link)\b[^>]*>/gi)||[]){
      const ref=/^<script/i.test(tag)?attr(tag,'src'):attr(tag,'rel')?.toLowerCase()==='stylesheet'?attr(tag,'href'):null;
      if(!ref)continue;
      const u=new URL(ref,new URL(p,localBase));
      if(u.origin!==localBase.origin)continue;
      assert.ok(u.pathname.startsWith(localBase.pathname),p+' local dependency outside repo: '+ref);
      const file=decodeURIComponent(u.pathname.slice(localBase.pathname.length));
      assert.ok(file&&!file.startsWith('/')&&!file.split('/').includes('..'),p+' invalid dependency path');
      files.add(file);
    }
  }
  const expected={};
  for(const p of [...files].sort()){
    assert.equal(path.posix.normalize(p),p);
    expected[p]=hash(await fs.readFile(p));
  }
  return {pages,expected};
}
(async()=>{
  const {pages,expected}=await manifest();
  const files=Object.keys(expected);
  await fs.mkdir(output,{recursive:true});
  await fs.writeFile(output+'/manifest.json',JSON.stringify({commit:process.env.GITHUB_SHA,pages,expected},null,2));
  console.log('Ma5 exact live manifest:',pages.length,'lesson pages,',files.length,'files');
  if(process.argv.includes('--manifest-only'))return;
  const deadline=Date.now()+8*60*1000;
  let attempt=0,results=[];
  do{
    attempt++;
    results=[];
    for(let i=0;i<files.length;i+=8){
      results.push(...await Promise.all(files.slice(i,i+8).map(async p=>{
        try{
          const u=new URL(p,base);
          u.searchParams.set('ma5-live',String(process.env.GITHUB_SHA||'verify')+'-'+attempt);
          const res=await fetch(u,{cache:'no-store',signal:AbortSignal.timeout(20000)});
          assert.ok(res.ok,'HTTP '+res.status);
          const actual=hash(Buffer.from(await res.arrayBuffer()));
          assert.equal(actual,expected[p],'deployed file differs');
          return {path:p,passed:true,sha256:actual};
        }catch(e){return {path:p,passed:false,error:String(e.message||e)}}
      })));
    }
    console.log('Ma5 live attempt',attempt,results.filter(x=>x.passed).length+'/'+files.length);
    await fs.writeFile(output+'/results.json',JSON.stringify({commit:process.env.GITHUB_SHA,attempt,results},null,2));
    if(results.every(x=>x.passed))break;
    console.log(JSON.stringify(results.filter(x=>!x.passed)));
    if(Date.now()<deadline)await wait(15000);
  }while(Date.now()<deadline);
  assert.ok(results.length===files.length&&results.every(x=>x.passed),'All published Ma5 pages and local dependencies must match the exact tested source');
})().catch(e=>{console.error(e);process.exitCode=1});
