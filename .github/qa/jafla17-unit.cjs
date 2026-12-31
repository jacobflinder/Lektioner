const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({console});
vm.runInContext(fs.readFileSync('jafla/pedagogik/jafla17-runtime.generated.js','utf8')+'\nvar J=createJafla15();',ctx);
vm.runInContext(fs.readFileSync('fy1/kapitel-2/jafla17-fy-tasks.js','utf8')+'\nvar T=Jafla17FyTasks;',ctx);
const J=ctx.J,T=ctx.T;
for(const [s,v] of [['1 000',1000],['1\u00a0000',1000],['1\u202f000',1000],['1 000 + 2',1002],['2,7 × 5',13.5],['10^(-3)',.001],['10^(-9)',1e-9],['√(4)',2],['sqrt(4)',2],['1/2',.5]]){assert.equal(J.val(J.parse(s)),v,s);assert.match(J.preview(s),/<math/)}
for(const s of ['1 00','1 000 00','2/0','(2','1e99','window.alert(1)'])assert.throws(()=>J.parse(s),s);
const q=J.make('exact',2,0,1);
for(const [s,status] of [['sqrt(2)/2','correct'],['1/sqrt(2)','form'],['0,7071','form'],['1/2','wrong']])assert.equal(J.assess(q,s).status,status);
assert.match(J.assess(q,'1/2').text,/30°/);
const seen=new Set();for(let n=0;n<12;n++){const q=T.make(false,4,n,1,null);seen.add(q.q);assert.equal(q.v,J.val(J.parse(String(q.v))));assert.equal(q.u,'kg/dm³');assert(q.checks.length)}
assert(seen.size>3);assert.equal(T.make(false,4,0,2,null).v,2700);
const p=ctx.createJafla17Progress();assert.equal(p.level,1);p.result(true,false,1);p.result(true,false,1);assert.equal(p.level,2);p.lower();assert.equal(p.level,1);
for(const i of [3,5,7])for(let n=3;n<15;n++){const q=T.make(false,i,n,2,null);assert(q.v>0);assert(T.checks(false,i,q).length>=3)}
console.log('PASS J17 parser, preview, exact forms, variant generation, progression and checkpoints');
for(const [s,status,isolated] of [['ρ=m/V','correct',false],['ρV=m','correct',true],['m=ρ/V','wrong',undefined],['ρ*V=(m/V)*V','correct',false],['m=Vρ','correct',true],['m=ρ/VV','unsupported',undefined]]){const r=ctx.Jafla17DensityEquation(s);assert.equal(r.status,status,s);if(isolated!==undefined)assert.equal(r.isolated,isolated,s)}
assert.equal(ctx.Jafla17DensitySteps('ρ=m/V\nm=ρ/V').line,2);
assert.equal(ctx.Jafla17DensitySteps('ρ=m/V\nρV=m\nV=m/ρ','V').isolated,true);
console.log('PASS restricted density equation transitions');

const rounding=T.make(true,5,0,2,null);
assert.equal(rounding.v,.0052);assert.equal(rounding.form('0,00520'),true);assert.equal(rounding.form('0,0052'),false);assert.equal(rounding.form('5,20*10^(-3)'),true);
for(const [raw,value,unit] of [['1 000 cm^3','1 000','cm³'],['2,7 g/cm³','2,7','g/cm³'],['2/3','2/3',''],['3m/s','3','m/s']]){const r=ctx.Jafla17SplitUnit(raw);assert.equal(r.value,value);assert.equal(r.unit,unit)}
console.log('PASS significant figure precision and typed units');
