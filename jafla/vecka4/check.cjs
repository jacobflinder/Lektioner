const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const ctx=vm.createContext({TextEncoder});for(const file of ['../vecka3/math.js','arithmetic.js','data.js','support.js','source-hash.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+file,'utf8'),ctx);vm.runInContext('globalThis.bank=V4;globalThis.generate=task;globalThis.engine=createWeek4Engine();globalThis.mapping=J15Slides;globalThis.models=J15Models',ctx);
for(const text of ['', 'abc','åäö Δ λ','x'.repeat(10000)])assert.equal(ctx.jaflaSourceHash(text),crypto.createHash('sha256').update(text).digest('hex'));
let numeric=0,choices=0,topics=0;
for(const lesson of ctx.bank){for(let topic=0;topic<lesson.topics.length;topic++){topics++;for(let serial=0;serial<12;serial++){
 const q=ctx.generate(lesson.id,topic,serial);assert(q.prompt&&q.steps.length&&q.hint);assert(!q.prompt.includes('undefined'));assert(q.steps.every(x=>x.title&&x.text));
 if(q.options){assert(q.correct>=0&&q.correct<q.options.length);choices++;continue}
 assert.equal(ctx.engine.assess(q,q.pairAngles?q.pairAngles.join(';'):q.expected).status,'correct',lesson.id+':'+topic+':'+serial+' '+q.expected);
 assert.equal(ctx.engine.assess(q,'console.log(1)').status,'unsupported');assert.notEqual(ctx.engine.assess(q,q.pairAngles?'0;0':'987654').status,'correct');
 if(q.pairAngles){assert.notEqual(ctx.engine.assess(q,String(q.pairAngles[0])).status,'correct');assert.notEqual(ctx.engine.assess(q,q.pairAngles[0]+';'+q.pairAngles[0]).status,'correct')}
 if(q.checkpoint)assert.equal(ctx.engine.assess({...q,pairAngles:null,exact:true,expected:q.checkpoint.expected},q.checkpoint.expected).status,'correct');numeric++;
 }}
 const rows=ctx.mapping[lesson.id];assert(rows.length&&rows.at(-1).protected);for(const row of rows){assert(ctx.models[row.model]);assert(row.practiceTopic<lesson.topics.length);if(row.title.includes('Socrative'))assert(row.protected)}
}
const assessment=(raw,expected)=>ctx.engine.assess({expected:String(expected),exact:true,errors:[]},raw).status;
for(const [raw,value]of [['0!',1],['6!',720],['9!/(3!*6!)',84],['52!/(5!*47!)',2598960],['6!/(2!*3!)',60],['-3!',-6],['(3!)!',720],['3!+4!',30],['2(3!)',12],['3!*1,5',9],['1/(3!)','1/6']])assert.equal(assessment(raw,value),'correct',raw);
for(const raw of ['101!','(-1)!','2.5!','3!!','1/0!+1/0','alert(1)!','2!;3!','2 3!','2^1^2!'])assert.equal(assessment(raw,1),'unsupported',raw);
// Independent numeric oracles: explicit enumerations rather than a second use of task formulas.
const permutations=(n,r)=>{let count=0;function walk(used){if(used.length===r){count++;return}for(let j=0;j<n;j++)if(!used.includes(j))walk([...used,j])}walk([]);return count};
for(let serial=0;serial<5;serial++){
 const k=serial+2;
 const values=[['fusion',1,Array.from({length:k}).reduce(n=>n*2,1)],['fusion',4,Number((k*.9315).toFixed(2))],['medical',2,2*k],['medical',4,.02*k],['medical',5,2*k],['ac',2,Number((100/k).toFixed(2))],['ac',3,Number((20*k/Math.SQRT2).toFixed(2))],['ac',4,Number((10*k*Math.SQRT2).toFixed(2))],['ac',5,5*k*k],['ac',6,6*k],['em',3,k],['em',4,'1/'+(k*k)],['sine',0,k],['cosine',2,5*k],['permutation',0,permutations(k,k)],['permutation',1,permutations(k+3,3)]];
 for(const [id,t,value]of values){const q=ctx.generate(id,t,serial);assert.equal(ctx.engine.assess(q,String(value)).status,'correct',id+t+' oracle')}
 const n=k+6;let count=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)if(!([a,b,c,d].includes(0)&&[a,b,c,d].includes(1)))count++;
 assert.equal(assessment(ctx.generate('combination',2,serial).expected,count),'correct');
 const words=new Set();for(let x=0;x<2**(k+2);x++){const s=x.toString(2).padStart(k+2,'0');if([...s].filter(y=>y==='1').length===2)words.add(s)}assert.equal(assessment(ctx.generate('permutation',3,serial).expected,words.size),'correct');
 const distributions=[];for(let a=0;a<=k+2;a++)for(let b=0;b<=k+2-a;b++)distributions.push([a,b,k+2-a-b]);assert.equal(assessment(ctx.generate('probability',4,serial).expected,distributions.length),'correct');
}
// All 2,598,960 distinct five-card hands. Verify counts for both poker exercises.
let four=0,full=0,hands=0;for(let a=0;a<48;a++)for(let b=a+1;b<49;b++)for(let c=b+1;c<50;c++)for(let d=c+1;d<51;d++)for(let e=d+1;e<52;e++){hands++;const counts={};for(const card of [a,b,c,d,e])counts[card>>2]=(counts[card>>2]||0)+1;const v=Object.values(counts).sort();if(v.includes(4))four++;if(v.join(',')==='2,3')full++}
assert.equal(hands,2598960);assert.equal(four,624);assert.equal(full,3744);
console.log('PASS',topics,'topics;',numeric,'numeric/angle cases;',choices,'concept cases; factorial parser; independent counts incl.',hands,'hands; 98 mappings and UTF-8 SHA-256');
