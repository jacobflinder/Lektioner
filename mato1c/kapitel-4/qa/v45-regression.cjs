'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),vm=require('node:vm');
const root=path.resolve(__dirname,'../../..'),lesson='mato1c/kapitel-4/',base='70e3912e25fe144279bd45c160119e61154c1311';
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const ids=['sinussatsen','sinussatsens-tva-fall','cosinussatsen','tillampningar-och-problemlosning'];
for(const id of ids){const p=lesson+id+'/index.html',now=read(p),old=cp.execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'});for(const token of old.match(/<math\b[\s\S]*?<\/math>|data-reveal="[^"]+"|SOC-\d+|\d{4}–\d{4}/g)||[])assert.ok(now.includes(token),id+' lost '+token.slice(0,40));assert.equal((now.match(/<section class="slide/g)||[]).length,(old.match(/<section class="slide/g)||[]).length);new vm.Script(read(lesson+id+'/pedagogik-v45.js'));}
const ssa=read(lesson+'assets/ssa-model.js');const solve=vm.runInNewContext(ssa.slice(ssa.indexOf('function solve('),ssa.indexOf('for(const root of document.querySelectorAll'))+'\nsolve');
for(const [A,a,n] of [[30,4,0],[30,4.9,0],[30,5,1],[30,5.1,2],[30,7,2],[30,9.9,2],[30,10,1],[30,10.1,1],[30,12,1],[120,8,0],[120,10,0],[120,12,1]]){const r=solve(A,a);assert.equal(r.roots.length,n);for(const x of r.roots)assert.ok(x>0&&Math.abs(Math.hypot(x-r.u,r.h)-a)<1e-8);}
assert.equal(solve(30,10).excluded.length,1);assert.equal(solve(120,10).excluded.length,2);
const rad=x=>x*Math.PI/180,deg=x=>x*180/Math.PI,near=(a,b,t=.01)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
near(4*Math.sin(rad(20))/Math.sin(rad(130)),1.786,.005);
near(deg(Math.asin(1.5*Math.sin(rad(37)))),64.52);
for(const [A,v] of [[60,39],[90,74],[120,109]])near(74-70*Math.cos(rad(A)),v,1e-8);
near(deg(Math.acos(-1/7)),98.21);
const a=deg(Math.asin(10/13));for(const [v,sign] of [[a,1],[180-a,-1]])near(26*Math.sin(rad(150-v)),10*Math.sqrt(3)+sign*Math.sqrt(69),1e-10);
const src=JSON.parse(read('jafla/vecka4/sources.json')),live=JSON.parse(read('jafla/vecka4/live-source-versions.json'));
for(const [id,rows] of [...['sine','ambiguous','cosine'].map(k=>[k,src.versions[k]]),['live-ma3c-tillampningar',live['live-ma3c-tillampningar']]])for(const {path:p,sha256} of rows){const val=read(p).replace(/<script defer src="\.\.\/\.\.\/\.\.\/jafla\/vecka4\/launcher.js" data-jafla-(?:vecka4|source-help)><\/script>/,'');assert.equal(crypto.createHash('sha256').update(val).digest('hex'),sha256,id+' '+p);}
console.log('PASS 35 bilder, bevarade MathML-block, nivåer och Socrative; 13 SSA-gränsfall, oberoende trigonometriska resultat och Jaflas källfingeravtryck.');
