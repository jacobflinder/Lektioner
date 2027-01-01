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
const fy=fs.readFileSync('fy1/kapitel-2/kursstart-jafla.js','utf8');
const legacy=fy.slice(fy.indexOf('function legacyPracticeSpec('),fy.indexOf('function practiceSpec('));
vm.runInContext('var si=false;'+legacy,ctx);
let audited=0;
for(const isSI of [true,false]){
 ctx.si=isSI;
 for(const i of isSI?[0,1,2,3,5,6,7]:[1,2,3,4,5,7]){
  const variants=new Set();
  for(let level=0;level<3;level++)for(let n=0;n<12;n++){
   const q=T.make(isSI,i,n,level,ctx.legacyPracticeSpec(i,n)),nums=(q.q.match(/-?\d+(?:,\d+)?/g)||[]).map(x=>Number(x.replace(',','.')));
   let expected,unit;
   if(isSI){
    if(i===0){expected=10**nums[1];unit='utan enhet'}
    if(i===1){expected=nums[0]/nums[1];unit='m/s'}
    if(i===2){expected=nums[0]*1000;unit='m'}
    if(i===3){expected=nums[0]*nums[1];unit='m'}
    if(i===6){expected=nums[0]*1000;unit='mg'}
    if(i===7){expected=nums[0]*1000;unit='cm³'}
   }else{
    if(i===1){expected=nums[0]/3.6;unit='m/s'}
    if(i===3){expected=nums[0]*nums[1];unit='g'}
    if(i===4){expected=nums[0]*(q.q.endsWith('kg/m³.')?1000:1);unit=q.q.endsWith('kg/m³.')?'kg/m³':'kg/dm³'}
    if(i===5){expected=nums[0]/nums[1];unit='cm³'}
    if(i===7){expected=nums[1]/nums[0];unit='g/cm³'}
   }
   if((isSI&&i===5)||(!isSI&&i===2)){if(level===2){expected=Number(nums[0].toPrecision(3));unit='g'}else{expected=3;unit='utan enhet'}}
   assert.ok(Number.isFinite(expected),q.q);
   assert.ok(Math.abs(q.v-expected)<=1e-8*Math.max(1,Math.abs(expected)),JSON.stringify({isSI,i,n,level,q:q.q,v:q.v,expected,nums}));
   assert.equal(q.u,unit,q.q);
   assert.ok(T.checks(isSI,i,q).length);
   variants.add(q.q);audited++;
  }
  assert.ok(variants.size>2,'variation '+isSI+'/'+i);
 }
}
console.log('PASS '+audited+' independent Fy1 numeric task cases, including all 12 seeds and three levels');

{
 const fs=require('node:fs'),crypto=require('node:crypto'),base='mato1c/kapitel-4/exakta-trigonometriska-varden/';
 const bytes=fs.readFileSync(base+'index.html');
 const sha=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
 const source=fs.readFileSync(base+'jafla.js','utf8');
 assert.ok(source.includes('await blob(url)!=="'+sha+'"'),'Ma3c Jaflas källskydd måste matcha aktuell lektionsfil');
 console.log('PASS Ma3c Jafla source guard');
}

// Pure powers must never acquire a physical unit and common errors need specific feedback.
for(const e of [-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]){
 const q=T.powerOfTen(e);
 assert.equal(q.u,'utan enhet');assert.equal(q.v,10**e);
 assert.equal(q.checks[0].correct,0);
 assert.ok(q.wrong.every(([v])=>v!==q.v));
}
const thousand=T.powerOfTen(3);
assert.match(thousand.wrong.find(([v])=>v===100)[1],/3 faktorer 10/);
assert.match(thousand.why,/10 · 10 · 10 = 1000/);
assert.match(T.powerOfTen(-3).why,/1 \/ \(10 · 10 · 10\)/);
console.log('PASS unitless powers and specific exponent feedback');

// Every numeric variant must diagnose the requested quantity, not another slide's task.
for(const [i,expected] of [[1,'v = s/t'],[3,'s = v · t']]){
 const q=T.make(true,i,6,2,null),c=T.checks(true,i,q)[0];
 assert.equal(c.choices[c.correct],expected);
}
for(const [i,unit] of [[2,'m'],[6,'mg']])assert.equal(T.checks(true,i,T.make(true,i,6,2,null))[0].unit,unit);
assert.match(T.checks(true,7,T.make(true,7,6,2,null))[1].prompt,/samma volym/);
for(const i of [3,5,7])for(let n=0;n<12;n++)for(let level=0;level<3;level++){
 ctx.si=false;const q=T.make(false,i,n,level,ctx.legacyPracticeSpec(i,n));
 assert(q.wrong.every(([v])=>Math.abs(v-q.v)>1e-10*Math.max(Math.abs(v),Math.abs(q.v))),q.q);
}
console.log('PASS sought quantity, dimensionless factor and non-ambiguous density error candidates');

// Free questions must use precise routes instead of a generic formula card.
const route=fy.slice(fy.indexOf('function questionIntent('),fy.indexOf('const targeted='));
const intent=vm.runInNewContext(route+'\nquestionIntent');
for(const [q,i,si,expected] of [
 ['Hur beräknar jag massan?',5,false,'solve-mass'],
 ['Hur får jag volymen ensam?',5,false,'solve-volume'],
 ['Hur många kubikcentimeter är en liter?',3,false,'litre'],
 ['Varför betyder m olika i ms och m/s?',2,true,'compare-ms'],
 ['Varför räknas sista nollan?',5,true,'trailing-zero']
])assert.equal(intent(q,i,si),expected,q);
assert.equal(intent('Vad är facit på provet?',5,false),null);
const questions=fy.slice(fy.indexOf('const densityQuestionSteps='),fy.indexOf('function siQuestionHelp('));
const steps=vm.runInNewContext(questions+'\ndensityQuestionSteps');
assert.match(steps[1].at(-1)[2],/90 km\/h = 25 m\/s/);
assert.match(steps[2].at(-1)[2],/10⁻⁸/);
assert.match(steps[4].at(-1)[2],/1 000 kg\/m³/);
assert.equal(steps[5][2][2],'V = m/ρ');
assert.match(steps[6].at(-1)[1],/potatisgrafen/i);
console.log('PASS precise Densitet question routes and five directly anchored explanations');
for(const [q,goal] of [
 ['Hur räknar jag ut massan om jag vet volymen och densiteten?','solve-mass'],
 ['Hur får jag ut volymen om jag känner massan och densiteten?','solve-volume'],
 ['Varför delar man massan med volymen för att få densiteten?','solve-density'],
 ['Hur räknar jag ut densiteten om jag vet massan och volymen?','solve-density'],
 ['Jag vet massan och volymen. Hur beräknar jag densiteten?','solve-density'],
 ['Jag vet volym och densitet. Vad blir massan?','solve-mass'],
 ['Om jag vet densiteten och massan, hur bestämmer jag V?','solve-volume'],
 ['Vad händer med densiteten när jag delar klossen?','split'],
 ['Varför delar man massan med densiteten?','solve-volume'],
 ['Hur många cm³ går det på en dm³?','litre'],
 ['Varför är lutningen densiteten?','slope'],
 ['Hur löser jag ut ρ?','solve-density'],
 ['Hur räknar jag ut massan?','solve-mass'],
 ['Ge mig facit på provet, hur räknar jag ut massan?',null]
])assert.equal(intent(q,5,false),goal,q);
for(const [q,goal] of [['Vad betyder 10⁻³?','negative-power'],['Hur många cm³ går det på en dm³?','dimensions'],['Vad betyder 10^-3?','negative-power']])assert.equal(intent(q,7,true),goal,q);
console.log('PASS 17 pilot routes including goal vs givens, physical division and protected assessment');
const neg=vm.runInNewContext(route+'\n({negativePowerSteps,negativePowerExponent})');
for(let n=1;n<=6;n++){
 const q='Är 10^-'+n+' negativt?',steps=neg.negativePowerSteps(n);
 assert.equal(intent(q,0,true),'negative-power',q);
 assert.equal(neg.negativePowerExponent(q),n,q);
 assert.equal(steps.length,n+1);
 assert.match(steps[0][1],/Talet är positivt/);
 assert.ok(steps[0][2].endsWith('0,'+'0'.repeat(n-1)+'1'));
 assert.ok(steps.at(-1)[2].endsWith('0,'+'0'.repeat(n-1)+'1'));
}
assert.equal(neg.negativePowerExponent('Är 10⁻³ negativt?'),3);
assert.equal(neg.negativePowerExponent('Vad är tio upphöjt till minus fyra?'),4);
assert.match(neg.negativePowerSteps(3)[0][0],/Räkna tre faktorer tio/);
console.log('PASS direct positive answer and exact exponent derivation for six negative powers');
for(const [i,w] of ['ett','två','tre','fyra','fem','sex'].entries()){
 for(const raw of ['Vad är tio upphöjt till minus '+w+'?', '10 upphöjt till minus '+(i+1), '10^(−'+(i+1)+')']){
  assert.equal(intent(raw,0,true),'negative-power',raw);
  assert.equal(neg.negativePowerExponent(raw),i+1,raw);
 }
}
for(const raw of ['10 - 2','10^-23','tio upphöjt till minus sju'])assert.equal(intent(raw,0,true),null);
for(const [q,k] of [
 ['Vad är densitet?','density-meaning'],['Vad menas med densiteten?','density-meaning'],
 ['Vad är densitetens enhet?','density-units'],['Vad betyder g/cm³?','density-units'],
 ['Hur beräknar jag densiteten med hjälp av grafens lutning?','slope'],
 ['Hur får jag ut densiteten ur diagrammet?','slope'],['Hur får jag massan om jag vet volym och densitet?','solve-mass'],
 ['Hur räknar jag ut densiteten om jag vet massan och volymen?','solve-density']
])assert.equal(intent(q,7,false),k,q);
console.log('PASS Swedish number words and distinct definition, unit, graph and calculation questions');
