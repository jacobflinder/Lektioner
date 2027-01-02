/* Unit + browser regression for Jafla 1.5, week 2. Run with local HTTP server. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('jafla/pedagogik/jafla15-runtime.js','utf8');
const E=vm.runInNewContext(source+'\ncreateJafla15()');
async function verifyPrompt(frame,q){
 const explain=frame.locator('#explain'),text=await explain.textContent();
 const fraction=/^Skriv (\d+)\/√([23]) exakt med heltal i nämnaren[.]$/.exec(q.prompt);
 if(!fraction){assert.ok(text.includes(q.prompt),q.prompt+' / '+text);return}
 assert.equal(await explain.locator('math mfrac msqrt').count(),1);
 assert.equal(await explain.locator('math mfrac > :first-child').textContent(),fraction[1]);
 assert.equal(await explain.locator('math msqrt').textContent(),fraction[2]);
 assert.match(text,/exakt med heltal i nämnaren[.]/);
}
const lessons=[
 ['fy1/kapitel-9/karnreaktioner','nuclear','jafla-panel.html'],
 ['mato1c/kapitel-4/ratvinkliga-trianglar','triangle','jafla-panel.html'],
 ['mato1c/kapitel-4/exakta-trigonometriska-varden','exact','jafla-v2-veckostart-utkast.html'],
 ['mato1c/kapitel-4/enhetscirkeln','circle','jafla-v2-veckostart-utkast.html'],
 ['fy1/kapitel-9/aktivitet-och-halveringstid','decay','jafla-v2-veckostart-utkast.html'],
 ['fy2/kapitel-3/induktion','flux','jafla-v2-veckostart-utkast.html']
];
const status=(q,a,s)=>assert.equal(E.assess(q,a).status,s);
for(const [a,b] of [['1/√2','√2/2'],['2(3+4)','14'],['-0,8/-0,6','4/3'],['sqrt(8)','2sqrt(2)'],['2e-3','0,002'],['-2^2','-4'],['(-2)^2','4'],['2×10^(-3)','0,002'],['√(1/2)','√2/2'],['2³','8'],['2^−3','1/8'],['(2)(3)','6'],['1/(2√2)','√2/4']])assert.ok(E.same(E.parse(a),E.parse(b)),a);
for(const a of ['1/0','sqrt(-1)','alert(1)','x+1','1+sqrt(2)','2^100','','1 2','1/2√2','2**3','0^(-1)','0^0','1,2,3','2^2^3'])assert.throws(()=>E.parse(a));
assert.match(E.preview('2×10^(-3)'),/<msup>/);
assert.match(E.preview('√2/2'),/<mfrac>.*<msqrt>/);
assert.throws(()=>E.preview('<img onerror=alert(1)>'));
assert.equal(JSON.stringify(E.mathJSON(E.parseTree('√2/2'))),JSON.stringify(['Divide',['Sqrt',{num:'2'}],{num:'2'}]));
// Reported regression: a correct value is still correct with the displayed unit.
const mass=E.make('nuclear',7,0,1);
for(const a of ['0,002','0,002u','0,002 u','2e-3 u','2−1,998 u'])status(mass,a,'correct');
for(const a of ['0,002 kg','0,002 U','0,002 uu','0,002 u kg','0,002u+1','0,002 <img>'])status(mass,a,'unsupported');
status(mass,'0,003u','wrong');
assert.match(E.previewAnswer(mass,'0,002u'),/>0,002<.*>u</);
assert.throws(()=>E.previewAnswer(mass,'0,002 kg'));
const exact=E.make('exact',2,0,1);
status(exact,'√2/2','correct');status(exact,'1/√2','form');status(exact,'0,707','form');status(exact,'√2','wrong');status(exact,'x','unsupported');
status(E.make('nuclear',0,0,1),'6','correct');
status(E.make('nuclear',2,0,1),'234','correct');
status(E.make('triangle',3,0,1),'6,93','correct');
status(E.make('triangle',5,0,1),'10','correct');
status(E.make('triangle',7,0,1),'36,87','correct');
status(E.make('exact',1,0,1),'2√2','correct');
status(E.make('circle',2,0,1),'1','correct');
status(E.make('decay',3,0,1),'160','correct');
status(E.make('flux',18,0,1),'-2','correct');
const nonzeroFlux=E.make('flux',18,2,1);
assert.notEqual(E.val(E.parse(nonzeroFlux.expected)),0,'distractors must not coincide with the correct flux');
status(nonzeroFlux,nonzeroFlux.expected,'correct');
assert.equal(E.assess(exact,'√2/2').text,'Rätt!');
assert.equal(E.assess(E.make('circle',9,2,1),'23,58; 156,42').text,'Rätt! Båda vinklarna ligger i intervallet.');
assert.ok(E.assess(exact,'1/√2').text.length>6,'form-specific feedback remains');

const sinPair=E.make('circle',9,2,1),cosPair=E.make('circle',10,0,1),periodPair=E.make('circle',13,0,1);
for(let j=0;j<12;j++)for(const level of [0,1,2]){
 const body=E.make('circle',10,j,level).steps[2].body;
 assert.equal((body.match(/<math display="block">/g)||[]).length,2,'long cosine solution must have two complete mathematical lines');
 assert.match(body,/>arccos</);
}
status(sinPair,'23,58; 156,42','correct');
status(sinPair,'156,42; 23,58','correct');
status(sinPair,'156,42°; 23,58 °','correct');
status(sinPair,'156,42 rad; 23,58°','unsupported');
status(sinPair,'23,58','wrong');assert.equal(E.assess(sinPair,'23,58').known,true);
status(sinPair,'23,58; 23,58','wrong');
status(sinPair,'23,58; 336,42','wrong');
status(sinPair,'23,58; 156,42; 516,42','wrong');
status(sinPair,'23,58; x','unsupported');
status(cosPair,'101,54; 258,46','correct');
status(cosPair,'101,54; -101,54','wrong');
status(periodPair,'390; 510','correct');
status(periodPair,'30; 150','wrong');
assert.match(E.previewAnswer(sinPair,'23,58; 156,42'),/Vinkel 2/);
assert.throws(()=>E.previewAnswer(sinPair,'23,58; <img onerror=alert(1)>'));
for(const i of [9,10,13])for(let j=0;j<12;j++)for(const level of [0,1,2]){
 const q=E.make('circle',i,j,level),a=q.expected.split(';');
 status(q,a.reverse().join(';'),'correct');
 status(q,a[0],'wrong');status(q,a[0]+';'+a[0],'wrong');
 assert.ok(q.pairAngles.every(x=>x>q.pairLow&&x<q.pairHigh));
 if(i!==13){
  const value=Number(q.prompt.match(/= ([−\d,]+)/)[1].replace('−','-').replace(',','.'));
  for(const angle of q.pairAngles)assert.ok(Math.abs((i===9?Math.sin:Math.cos)(angle*Math.PI/180)-value)<1e-10);
 }
}

// Independent method-specific oracles: confirm the given side pair, not just the generator's own answer.
for(let j=0;j<12;j++)for(const level of [0,1,2]){
 const k=2+j%5,h=8+2*k+(level>=2?4:0),angle=[30,35,40,45,50,55][j%6],rad=angle*Math.PI/180;
 const op=E.make('triangle',3,j,level),adj=E.make('triangle',4,j,level),hyp=E.make('triangle',5,j,level),v=E.make('triangle',7,j,level);
 const [a,b,c]=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41],[12,35,37]][j%6];
 status(op,(h*Math.tan(rad)).toFixed(2),'correct');assert.match(op.prompt,/närliggande katet/);assert.match(op.steps[0].body,/>tan</);assert.equal(E.diagnose(op,'triangle',3,j,level)[0].correct,2);
 status(adj,(h*Math.cos(rad)).toFixed(2),'correct');
 status(hyp,((3+k)/Math.sin(rad)).toFixed(2),'correct');assert.equal(hyp.steps.length,4);
 status(v,(Math.acos(b/c)*180/Math.PI).toFixed(2),'correct');assert.match(v.steps[1].body,/>arccos</);assert.ok(!/>[\d.]+°<\/text>/.test(v.figure));assert.equal(E.diagnose(v,'triangle',7,j,level)[0].correct,1);
}
// Exakta värden: både geometrin och referensvinkeln måste svara mot frågan.
for(const i of [4,5])for(let j=0;j<12;j++)for(const level of [0,1,2]){
 const q=E.make('exact',i,j,level),angle=Number(q.prompt.match(/\d+(?=°)/)[0]),rad=angle*Math.PI/180;
 const val=q.prompt.includes(' sin ')?Math.sin(rad):q.prompt.includes(' cos ')?Math.cos(rad):Math.tan(rad);
 assert.ok(Math.abs(E.val(E.parse(q.expected))-val)<1e-10);
 assert.ok(q.figure.includes('>'+angle+'°</text>'),'Wrong marked reference angle: '+q.prompt);
}
// The generated example follows the original rationalisation, including the expansion factor.
for(let j=0;j<12;j++)for(const level of [0,1,2]){
 const q=E.make('exact',2,j,level);
 assert.match(q.steps[1].body,/<mo>·<\/mo>/);
 assert.match(q.steps[1].body,/<msqrt>/);
 for(const i of [18,19,20,21]){
  const f=E.make('flux',i,j,level);
  const d=Number(f.prompt.match(/med ([−\d,]+) mWb/)[1].replace('−','-').replace(',','.'));
  const dt=Number(f.prompt.match(/på ([\d,]+) s/)[1].replace(',','.'));
  assert.ok(f.figure.includes('(Φ − Φ₀) / mWb'));
  assert.ok(f.figure.includes('M48 111L'+(48+270*dt/.8)+' '+(111-10.5*d)));
  assert.ok(f.steps[0].figure.includes('(Φ − Φ₀) / mWb'));
 }
}
// The sandbox must never need allow-forms. Check click, Enter, and disabled guards
// independently of the real browser tests below.
{
 const listeners=()=>{const events={};return {events,addEventListener:(name,fn)=>events[name]=fn}};
 const form=listeners(),input=listeners(),button=listeners();let calls=0;
 vm.runInNewContext(source+'\nbindJ15Answer(form,input,button,check)',{form,input,button,check:()=>calls++});
 assert.equal(button.type,'button');
 button.events.click();assert.equal(calls,1);
 let stopped=false;input.events.keydown({key:'Enter',isComposing:false,preventDefault:()=>stopped=true});
 assert.ok(stopped);assert.equal(calls,2);
 input.events.keydown({key:'Enter',isComposing:true,preventDefault:()=>{throw Error('IME intercepted')}});
 button.disabled=true;button.events.click();assert.equal(calls,2);
}

let cases=0;

let checkpointCount=0,diagnosticCases=0;
let roundedWrongCount=0,roundedHandledCount=0,ambiguousCount=0;
function verifyDiagnosis(kind,i,j,level,q){
 // A coinciding correct answer takes priority over any authored error.
 assert.equal(E.assess(q,q.expected).status,'correct');
 if(q.unit){
  const suffixed=q.expected.split(';').map(x=>x.trim()+' '+q.unit).join('; ');
  assert.equal(E.assess(q,suffixed).status,'correct',kind+'/'+i+' optional unit');
  assert.match(E.previewAnswer(q,suffixed),/<math/);
  assert.equal(E.assess(q,q.expected+' xyz').status,'unsupported');
  if(q.unit.includes('²'))assert.equal(E.assess(q,q.expected+' '+q.unit.replace('²','^2')).status,'correct');
  if(q.unit.includes('⁻¹'))assert.equal(E.assess(q,q.expected+' '+q.unit.replace('⁻¹','^-1')).status,'correct');
 }
 for(const e of q.errors){
  const actual=E.assess(q,e.value);
  if(actual.status==='correct'||actual.status==='form')continue;
  assert.equal(actual.status,'wrong');
  assert.ok(actual.known||actual.ambiguous,kind+'/'+i+' authored error');
  if(actual.ambiguous){assert.equal(actual.known,false);ambiguousCount++;}
  if(!q.exact){
   const value=E.val(E.parse(e.value)),rounded=value.toFixed(q.tolerance<.001?4:2);
   const result=E.assess(q,rounded);
   if(result.status==='wrong'){roundedWrongCount++;assert.ok(result.known||result.ambiguous,kind+'/'+i+' rounded error');roundedHandledCount++;}
  }
 }
 const checks=E.diagnose(q,kind,i,j,level);
 assert.ok(checks.length>=2,kind+'/'+i);
 const unusual='987654321';
 const result=E.assess(q,unusual);assert.equal(result.status,'wrong');assert.equal(result.known,false);
 for(const cp of checks){
  assert.ok(cp.prompt&&cp.explain&&cp.foundation);
  if(cp.type==='choice'){
   assert.equal(E.checkCheckpoint(cp,cp.correct),'correct');
   assert.equal(E.checkCheckpoint(cp,(cp.correct+1)%cp.choices.length),'wrong');
  }else{
   assert.equal(E.checkCheckpoint(cp,cp.expected),'correct');
   if(cp.unit){assert.equal(E.checkCheckpoint(cp,cp.expected+' '+cp.unit),'correct');assert.equal(E.checkCheckpoint(cp,cp.expected+' xyz'),'unsupported');}
   assert.equal(E.checkCheckpoint(cp,unusual),'wrong');
   assert.equal(E.checkCheckpoint(cp,'x'),'unsupported');
  }
  if(cp.stepIndex!==null)assert.ok(cp.stepIndex>=0&&cp.stepIndex<q.steps.length);
  checkpointCount++;
 }
 diagnosticCases++;
}

for(const [dir,kind,file] of lessons){
 const html=fs.readFileSync(dir+'/'+file,'utf8');
 const runtime=kind==='exact'?fs.readFileSync('jafla/pedagogik/jafla17-runtime.generated.js','utf8'):source;
 assert.ok(html.includes(runtime),'runtime copy differs: '+kind);
 assert.ok(html.includes('const J15Kind="'+kind+'";'));
 new vm.Script(html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>')));
 for(const i of Object.keys(E.map[kind]))for(let j=0;j<12;j++)for(const level of [0,1,2]){
  const q=E.make(kind,+i,j,level);status(q,q.expected,'correct');assert.ok(q.steps.length>0&&q.hint&&q.prompt);verifyDiagnosis(kind,+i,j,level,q);cases++;
 }
}

const newtonDir='fy1/kapitel-4/newtons-andra-lag';
const newtonSource=fs.readFileSync('jafla/pedagogik/jafla15-newton.js','utf8');
const N=vm.runInNewContext(newtonSource+'\ncreateNewtonPractice')(E);
const newtonHTML=fs.readFileSync(newtonDir+'/jafla-panel.html','utf8');
assert.ok(newtonHTML.includes(source)&&newtonHTML.includes(newtonSource));
new vm.Script(newtonHTML.slice(newtonHTML.indexOf('<script>')+8,newtonHTML.lastIndexOf('</script>')));
for(const i of N.supported)for(let j=0;j<12;j++)for(const level of [0,1,2]){
 const q=N.make(i,j,level);status(q,q.expected,'correct');assert.ok(q.steps.length>0&&q.hint&&q.prompt);verifyDiagnosis('newton',i,j,level,q);cases++;
}
status(N.make(0,0,1),'20','correct');status(N.make(0,0,1),'0','wrong');
status(N.make(1,0,1),'50','correct');
status(N.make(2,0,1),'2','correct');
status(N.make(3,0,1),'1/3','correct');
status(N.make(4,0,1),'116,67','correct');
status(N.make(5,0,1),'83,33','correct');
status(N.make(6,0,1),'47,14','correct');
status(N.make(7,0,1),'1,4','correct');
status(N.make(7,1,2),'0,61','correct');

console.log('PASS local parser, fixed arithmetic cases, '+cases+' generated answer round trips');

function expectCheck(kind,i,j,level,index,answer){
 const q=kind==='newton'?N.make(i,j,level):E.make(kind,i,j,level);
 assert.equal(E.checkCheckpoint(E.diagnose(q,kind,i,j,level)[index],answer),'correct');
}
expectCheck('newton',3,0,1,1,'10');
expectCheck('newton',4,0,1,2,'0,060');
expectCheck('newton',5,0,1,1,'25');
expectCheck('newton',7,0,1,1,'0,35');
expectCheck('nuclear',0,1,1,1,'11');
expectCheck('triangle',7,0,1,1,'4/5');
expectCheck('exact',1,0,1,1,'8');
expectCheck('circle',2,0,1,0,'0,36');
expectCheck('decay',5,1,1,1,'200');
expectCheck('flux',18,0,1,0,'0,004');

assert.equal(diagnosticCases,1584);assert.equal(checkpointCount,4688);
assert.ok(roundedWrongCount>0);assert.equal(roundedWrongCount,roundedHandledCount);
assert.ok(ambiguousCount>0);
assert.equal(E.assess(E.make('triangle',3,0,1),'20,78').known,true);
assert.equal(E.assess(nonzeroFlux,'0').status,'wrong');
console.log('PASS '+roundedHandledCount+' rounded wrong answers and '+ambiguousCount+' ambiguous authored matches');
console.log('PASS '+diagnosticCases+' diagnostic cases and '+checkpointCount+' checkpoint evaluations');

 // Four newer panels retain their original worked example and now have a real
 // easier/example/practice/challenge bank. Administrative slides are not padded.
 const baseExpected={exact:[11,10,3,44],circle:[15,13,3,57],decay:[14,11,6,53],flux:[24,23,18,111]};
 const legacyBanks={};
 for(const [dir,kind,file] of lessons){
  if(!baseExpected[kind])continue;
  const html=fs.readFileSync(dir+'/'+file,'utf8');
  const bank=JSON.parse(html.match(/const data=(\[[^\n]*\]);/)[1]);
  legacyBanks[kind]=bank;
  let expanded=0,independent=0,count=0;
  for(let i=0;i<bank.length;i++){
   const slide=bank[i],all=slide.problems.flat();
   assert.equal(new Set(all.map(q=>q.prompt)).size,all.length,kind+' duplicate prompt '+i);
   if(slide.problems[0].length){
    expanded++;assert.equal(slide.problems[0].length,1);assert.equal(slide.problems[2].length,1);
    assert.ok(slide.problems[1].length>=2);
    if(!E.map[kind]?.[i]){independent++;assert.ok(slide.problems[1].length>=3);}
   }else assert.deepEqual(slide.problems.map(x=>x.length),[0,1,0]);
   for(const q of all){
    assert.ok(q.prompt&&q.hint&&q.steps.length);
    assert.equal(q.options.filter(a=>a.correct).length,1);
    assert.equal(new Set(q.options.map(a=>a.text)).size,q.options.length);
    for(const s of q.steps)assert.ok(s.title&&s.body);
    count++;
   }
  }
  assert.deepEqual([bank.length,expanded,independent,count],baseExpected[kind]);
 }
 for(const q of legacyBanks.decay[10].problems.flat())assert.match(q.prompt,/10,9 %/,'Standalone potassium-argon question must supply branching share');
 const correctLegacy=(kind,i,l,j)=>legacyBanks[kind][i].problems[l][j].options.find(a=>a.correct).text;
 // Independent worked-example checkpoints, not a proof of all authored arithmetic.
 assert.equal(correctLegacy('exact',3,1,2),'4√3 cm');
 assert.equal(correctLegacy('circle',0,1,2),String(Math.sqrt(5*5+12*12)));
 assert.equal(correctLegacy('decay',8,1,2),String(Math.round(-Math.log(16/64)/(Math.log(2)/5)))+' h');
 assert.equal(correctLegacy('decay',10,1,2),String(Math.round(545/.109)));
 assert.equal(correctLegacy('flux',8,1,2),'0,50 V');
 assert.equal(correctLegacy('flux',22,1,2),'−3,0 V');
 console.log('PASS 265 legacy tasks on 64 slides; 57 expanded banks, 30 non-generator independent paths (structural checks)');

// Older pilot banks must also provide meaningful non-duplicated variants.
for(const [dir,kind,file] of lessons.filter(x=>['nuclear','triangle'].includes(x[1]))){
 const html=fs.readFileSync(dir+'/'+file,'utf8'),bank=JSON.parse(html.match(/const data=(\[[^\n]*\]);/)[1]);
 for(const slide of bank)for(const level of slide.problems){
  assert.equal(new Set(level.map(q=>q.prompt+'\0'+q.figure)).size,level.length,kind+' repeated question and figure');
  for(const q of level){assert.equal(q.options.filter(o=>o.correct).length,1);assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length);}
 }
}
// Recalculate the older Newton examples independently from the numbers in the visible prompt.
const oldProblem=vm.runInNewContext(newtonHTML.slice(newtonHTML.indexOf('const esc=s=>'),newtonHTML.indexOf('function figureText'))+'\nproblem');
const numbers=t=>(t.replace(/m\/s²/g,'m/s').match(/[-−]?\d+(?:,\d+)?/g)||[]).map(x=>Number(x.replace('−','-').replace(',','.')));
let oldNewtonCount=0;
for(let i=0;i<9;i++)for(const key of ['easier','example','quiz','challenge'])for(let k=1;k<=12;k++){
 const q=oldProblem(i,key,k),p=q.prompt,a=q.correct.text,n=numbers(p),v=numbers(a);
 let exp=null,ok=false;
 if(p.startsWith('En låda står still'))exp=[0];
 else if(p.startsWith('Du trycker först'))ok=a.includes('fördubblas')&&a.includes('noll')&&n[1]===2*n[0];
 else if(p.startsWith('Massan är'))exp=[(n[1]+(p.includes('och '+n[2]+' N åt höger')?n[2]:-n[2]))/(p.includes(' g.')?n[0]/1000:n[0])];
 else if(p.startsWith('En kropp med massan'))exp=[n[1]/n[0]];
 else if(p.startsWith('Vagn A'))ok=n[1]===2*n[0]&&a.includes('hälften');
 else if(p.includes('Vilket tryck krävs för att fördubbla'))exp=[2*(n[1]-n[2])+n[2]];
 else if(p.includes('Vilket nytt tryck krävs'))exp=[(n[0]+n[3])*(n[1]-n[2])/n[0]+n[4]];
 else if(p.includes('Jämför accelerationerna'))ok=(n[2]-n[3])===2*(n[1]-n[3])&&a.includes('fördubblas');
 else if(p.startsWith('En kula'))exp=[n[1]-(n[0]/1000)*n[2]];
 else if(p.startsWith('Två vinkelräta'))exp=[Math.hypot(n[0],n[1])/n[2]];
 else if(p.startsWith('En vagn'))exp=[n[1]*9.82/(n[0]+n[1])*(p.includes('spännkraft')?n[0]:1)];
 else if(p.includes('Trycket tas sedan bort'))exp=[(n[1]-n[2])/n[0],n[2]/n[0]];
 if(exp)ok=exp.length===v.length&&exp.every((x,j)=>Math.abs(x-v[j])<.005000001);
 assert.ok(ok,'old Newton arithmetic: '+p+' => '+a);
 const opts=[q.correct,...q.wrongs].filter(Boolean).map(x=>x.text);assert.equal(new Set(opts).size,opts.length);
 assert.ok(q.steps.every(s=>s.math.every(m=>!/(NaN|Infinity|undefined)/.test(m))));
 oldNewtonCount++;
}
assert.equal(oldNewtonCount,432);
// On each old Newton quiz path a different problem exists within the five-variant cycle.
for(let i=0;i<9;i++)for(const key of ['quiz','challenge']){
 const variants=Array.from({length:5},(_,k)=>oldProblem(i,key,k+1).prompt);
 assert.ok(new Set(variants).size>1);
}
console.log('PASS 432 old Newton generator cases and unique variants in older pilot banks');

if(process.argv.includes('--static'))process.exit(0);
const {chromium,webkit}=require('playwright');

async function verifyDialogue(frame,input,checks){
 const box=frame.locator('.j15-diagnosis'),unusual='987654321';
 await input.fill(unusual);
 await frame.getByRole('button',{name:'Kontrollera',exact:true}).click();
 await box.waitFor({state:'visible'});
 assert.equal(await input.inputValue(),unusual);
 assert.equal(await frame.locator('.solution-step').count(),0);
 await box.getByRole('button',{name:'Pausa kontrollfrågorna',exact:true}).click();
 assert.equal(await box.isVisible(),false);assert.equal(await input.inputValue(),unusual);
 await frame.getByRole('button',{name:'Undersök mina mellanled',exact:true}).click();
 assert.ok((await box.textContent()).includes(checks[0].prompt));
 for(const cp of checks){
  assert.ok((await box.textContent()).includes(cp.prompt));
  await box.getByRole('button',{name:'Backa till förkunskapen',exact:true}).click();
  assert.ok((await box.textContent()).includes(cp.foundation));
  if(cp.type==='choice'){
   const wrong=cp.choices[(cp.correct+1)%cp.choices.length];
   await box.getByRole('button',{name:wrong,exact:true}).click();
   assert.match(await box.locator('[role=status]').textContent(),/behöver vi titta närmare/);
   assert.ok((await box.textContent()).includes(cp.explain));
   await box.getByRole('button',{name:cp.choices[cp.correct],exact:true}).click();
  }else{
   const intermediate=box.locator('input');
   await intermediate.fill('x');
   await box.getByRole('button',{name:'Kontrollera mellanled',exact:true}).click();
   assert.match(await box.locator('[role=status]').textContent(),/bedöms inte som fel/);
   await intermediate.fill(unusual);
   await box.getByRole('button',{name:'Kontrollera mellanled',exact:true}).click();
   assert.match(await box.locator('[role=status]').textContent(),/behöver vi titta närmare/);
   assert.ok((await box.textContent()).includes(cp.explain));
   await intermediate.fill(cp.expected);
   await box.getByRole('button',{name:'Kontrollera mellanled',exact:true}).click();
  }
  assert.match(await box.locator('[role=status]').textContent(),/Rätt med stöd/);
  await box.getByRole('button',{name:'Nästa kontrollfråga',exact:true}).click();
 }
 assert.match(await box.textContent(),/Gå tillbaka till ursprungsuppgiften/);
 await box.getByRole('button',{name:'Tillbaka till mitt svar',exact:true}).click();
 assert.equal(await box.isVisible(),false);assert.equal(await input.inputValue(),unusual);
 await frame.getByRole('button',{name:'Undersök mina mellanled',exact:true}).click();
 await box.getByRole('button',{name:'Jag vet inte – visa hjälp',exact:true}).click();
 assert.ok((await box.textContent()).includes(checks[0].explain));
 await box.getByRole('button',{name:'Gå vidare med stöd',exact:true}).click();
 assert.match(await box.textContent(),/Inte kontrollerat självständigt/);
 assert.equal(await input.inputValue(),unusual);
}


async function verifySupportOrder(frame){
 const result=frame.locator('#result'),menu=frame.locator('#actions');
 assert.equal(await result.evaluate(e=>e.nextElementSibling?.id),'actions','activity above support menu');
 const switcher=frame.getByRole('button',{name:'Byt stöd',exact:true});assert.ok(await switcher.isVisible());
 const before=await result.innerHTML();await switcher.click();
 assert.equal(await result.innerHTML(),before,'switching to support menu does not reset the activity');
 assert.ok(await menu.locator('button').first().evaluate(e=>e===document.activeElement),'keyboard focus goes to support choices');
}

async function verifySharedFocus(page,frame,kind,width){
 const html=frame.locator('html'), panel=page.locator('#pf-panel');
 const openFocus=async()=>{if(!await panel.isVisible())await page.locator('#pf-handle').click();};
 const until=async(fn,label)=>{
  for(let i=0;i<100;i++){if(await fn())return;await page.waitForTimeout(30);}
  throw Error(kind+': '+label);
 };
 await openFocus();
 if(await page.locator('#pf-toggle').getAttribute('aria-pressed')==='true'){
  await page.locator('#pf-toggle').click();
  await until(async()=>await html.getAttribute('data-pf-enabled')!=='true','disable inherited focus');
 }
 await page.locator('#pf-toggle').click();
 await until(async()=>await html.getAttribute('data-pf-enabled')==='true','focus state did not reach iframe');
 assert.equal(await frame.locator('#pf-ui').isVisible(),false,'duplicate focus control');
 const first=frame.locator('.solution-step[data-pf-block]').first();
 await first.waitFor({state:'visible'});
 assert.equal(await first.getAttribute('data-pf-active'),'false');
 assert.ok(await first.locator('[data-pf-math-ink]').count()>0||await first.locator('[data-pf-ink]').count()>0,'step missing focus ink');
 // Close settings before interacting with the content; never force through an overlay.
 await page.locator('#pf-close').click();
 assert.equal(await panel.isVisible(),false);
 await first.click();
 await until(async()=>await first.getAttribute('data-pf-active')==='true','click did not activate solution step');
 await first.click();
 await until(async()=>await first.getAttribute('data-pf-active')==='false','second click did not deactivate solution step');
 await openFocus();
 await page.locator('#pf-default').click();
 await until(async()=>await html.evaluate(el=>el.style.getPropertyValue('--pf-factor'))==='0.2','20% not propagated');
 await page.locator('#pf-range').evaluate(el=>{el.value='35';el.dispatchEvent(new Event('input',{bubbles:true}));});
 await until(async()=>await html.evaluate(el=>el.style.getPropertyValue('--pf-factor'))==='0.35','slider not propagated');
 await page.locator('#pf-all').click();
 await until(async()=>await first.getAttribute('data-pf-active')==='true','show-all not propagated');
 await page.locator('#pf-none').click();
 await until(async()=>await first.getAttribute('data-pf-active')==='false','dim-all not propagated');
 await page.locator('#pf-default').click();
 await page.locator('#pf-close').click();
 await page.locator('#jafla-drawer').screenshot({path:'jafla15-qa/'+kind+'-focus-'+width+'.png'});
 await openFocus();
 await page.locator('#pf-toggle').click();
 await until(async()=>await html.getAttribute('data-pf-enabled')!=='true','focus not removed');
 assert.equal(await frame.locator('[data-pf-block]').count(),0,'disabled focus left block attributes');
 await page.locator('#pf-close').click();
}

(async()=>{
 const engine=process.env.ENGINE==='webkit'?webkit:chromium,width=Number(process.env.WIDTH||390);
 const browser=await engine.launch({headless:true}),page=await browser.newPage({viewport:{width,height:900}});
 const errors=[],outside=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.route('**/*',r=>{if(!r.request().url().startsWith('http://127.0.0.1:8123/')&&!r.request().url().startsWith('data:')){outside.push(r.request().url());return r.abort()}return r.continue()});
 fs.mkdirSync('jafla15-qa',{recursive:true});
 for(const [dir,kind,file] of lessons){
  await page.goto('http://127.0.0.1:8123/'+dir+'/');
  await page.locator('#jafla-launch').waitFor();
  await page.locator('#jafla-launch').click();
  const frame=page.frameLocator('#jafla-drawer iframe');
  assert.equal(await page.locator('#jafla-drawer iframe').getAttribute('sandbox'),'allow-scripts');

  if(baseExpected[kind]){
   // Exercise all older support paths on the first non-generator teaching slide.
   await page.locator('#jump').selectOption('0');
   await frame.locator('#context').filter({hasText:'Bild 1 av '}).waitFor();
   const action=name=>frame.locator('#actions').getByRole('button',{name,exact:true});
   const prompt=()=>frame.locator('#explain > p').first().textContent();
   const revealLegacy=async()=>{
    assert.equal(await frame.locator('.solution-step').count(),0);
    let previous=[];
    for(let n=0;n<12;n++){
     const next=frame.locator('#nav').getByRole('button',{name:'Visa nästa steg',exact:true});
     if(!await next.count())break;
     await next.click();
     const after=await frame.locator('.solution-step').evaluateAll(a=>a.map(e=>{const c=e.cloneNode(true);c.querySelectorAll('.j17-point,.fy1-point').forEach(p=>p.remove());return c.innerHTML}));
     assert.equal(after.length,n+1);
     if(kind==='exact')assert.equal(await frame.locator('.solution-step').last().locator('.j17-point').count(),1,'Jafla follows the newly shown step');
    if(['nuclear','decay','newton'].includes(kind)){assert.equal(await frame.locator('.solution-step').last().locator('.fy1-point').count(),1,'Fy1 pointer follows the newest step');assert.equal(await frame.locator('.solution-step .fy1-point').count(),1,'Only one active pointer');}
     assert.deepEqual(after.slice(0,-1),previous);previous=after;
    }
    assert.ok(await frame.locator('#nav').getByRole('button',{name:'Hela lösningen visas',exact:true}).isDisabled());
   };
   await action('Visa ett exempel steg för steg').click();
   const worked=await prompt();await revealLegacy();
   await frame.locator('#follow').getByRole('button',{name:'Visa ett enklare exempel',exact:true}).click();
   const easy=await prompt();assert.notEqual(easy,worked);await revealLegacy();
   await action('Ge mig en uppgift').click();
   const first=await prompt();assert.notEqual(first,worked);assert.notEqual(first,easy);
   const options=frame.locator('#choices > button');assert.equal(await options.count(),2);
   const feedback=[];for(let i=0;i<2;i++){await options.nth(i).click();feedback.push(await frame.locator('#feedback').textContent());}
   assert.ok(feedback.some(t=>t.startsWith('Rätt.')));assert.ok(feedback.some(t=>t.startsWith('Kontrollera igen.')));
   await action('Testa om jag förstått').click();
   const second=await prompt();assert.notEqual(second,first);assert.notEqual(second,worked);assert.notEqual(second,easy);
   await frame.locator('#nav').getByRole('button',{name:'Försök igen med samma fråga',exact:true}).click();
   assert.equal(await prompt(),second);assert.match(await frame.locator('#explain').textContent(),/redan sett/);await revealLegacy();
   await action('Utmana mig mer').click();assert.notEqual(await prompt(),second);await revealLegacy();
   await page.locator('#jafla-drawer').screenshot({path:'jafla15-qa/'+kind+'-base-'+width+'.png'});
  }

  for(const key of Object.keys(E.map[kind])){
   const i=+key,q=E.make(kind,i,0,1);
   await page.locator('#jump').selectOption(String(i));
   await frame.locator('#context').filter({hasText:'Bild '+(i+1)+' av '}).waitFor();
   await frame.getByRole('button',{name:'Träna med eget svar',exact:true}).click();
   await verifyPrompt(frame,q);
   const input=frame.locator('#choices > form input');
   const preview=frame.locator('.j15-preview');
   const formatHelp=frame.locator('.j15-input-help');
   assert.equal(await formatHelp.count(),1);
   assert.equal(await formatHelp.evaluate(e=>e.open),false);
   await formatHelp.locator('summary').click();
   assert.equal(await formatHelp.evaluate(e=>e.open),true);
   await formatHelp.locator('summary').click();
   assert.equal(await formatHelp.evaluate(e=>e.open),false);
   assert.equal(await frame.locator('.j15-keyboard button').count(),q.pairAngles?9:8);
   await frame.getByRole('button',{name:'Infoga kvadratrot',exact:true}).click();
   assert.equal(await input.inputValue(),'√()');
   const pose=async()=>frame.locator('#face').evaluate(async img=>{await img.decode();return img.naturalWidth>0?poses.indexOf(img.src):-1});
   assert.equal(await pose(),5,'Uppmuntran när eleven försöker');
   await input.fill('√2/2');
   await preview.locator('math mfrac msqrt').waitFor();
   assert.equal(await frame.locator('.solution-step').count(),0);
   assert.equal(await frame.locator('#feedback').isVisible(),false);
   await input.fill('1/2√2');
   assert.match(await preview.textContent(),/inte fullständigt eller entydigt/);
   await input.fill('');
   assert.equal(await preview.isVisible(),false);
   await input.fill('x');await input.press('Enter');
   await frame.locator('#feedback').waitFor({state:'visible'});
   assert.match(await frame.locator('#feedback').textContent(),/kan inte tolka/);
   assert.equal(await frame.locator('.j15-diagnosis').isVisible(),false);
   await verifyDialogue(frame,input,E.diagnose(q,kind,i,0,1));
   if(q.pairAngles){
    await input.fill(q.expected.split(';')[0]);await frame.getByRole('button',{name:'Skilj vinklarna åt',exact:true}).click();
    assert.match(await input.inputValue(),/;\s*$/);
    await input.fill(q.expected.split(';').reverse().join(';'));
    await preview.locator('[aria-label="Vinkel 2"] math').waitFor();
   }else if(q.unit){
    await input.fill(q.expected+q.unit);
    await preview.locator('math mi[mathvariant="normal"]').first().waitFor();
   }else await input.fill(q.expected);
   await frame.getByRole('button',{name:'Kontrollera',exact:true}).click();
   assert.ok([3,4,6].includes(await pose()),'Positiv gest vid rätt svar');
   assert.match(await frame.locator('#feedback').textContent(),/^Rätt!/);
   for(let j=0;j<q.steps.length;j++){
    const before=await frame.locator('.solution-step').evaluateAll(a=>a.map(e=>{const c=e.cloneNode(true);c.querySelectorAll('.j17-point,.fy1-point').forEach(p=>p.remove());return c.innerHTML}));
    await frame.getByRole('button',{name:'Visa nästa steg',exact:true}).click();
    const after=await frame.locator('.solution-step').evaluateAll(a=>a.map(e=>{const c=e.cloneNode(true);c.querySelectorAll('.j17-point,.fy1-point').forEach(p=>p.remove());return c.innerHTML}));
    assert.deepEqual(after.slice(0,-1),before);assert.equal(after.length,j+1);
    if(kind==='exact')assert.equal(await frame.locator('.solution-step').last().locator('.j17-point').count(),1,'Jafla follows the newly shown step');
    if(['nuclear','decay','newton'].includes(kind)){assert.equal(await frame.locator('.solution-step').last().locator('.fy1-point').count(),1,'Fy1 pointer follows the newest step');assert.equal(await frame.locator('.solution-step .fy1-point').count(),1,'Only one active pointer');}
   }
   assert.ok(await frame.getByRole('button',{name:'Hela lösningen visas',exact:true}).isDisabled());
   if(i===Number(Object.keys(E.map[kind])[0])){await verifySupportOrder(frame);await verifySharedFocus(page,frame,kind,width);}
   // A scrollable MathML container alone is not evidence that the whole expression is visible.
   if(kind==='circle'&&i===10){
    const lines=frame.locator('.solution-step').nth(2).locator('math[display="block"]');
    assert.equal(await lines.count(),2,'mobile-safe full arccos chain');
    for(const line of await lines.all())assert.ok(await line.evaluate(e=>{const b=e.getBoundingClientRect(),r=e.firstElementChild.getBoundingClientRect();return b.width>0&&r.left>=b.left-2&&r.right<=b.right+2&&e.scrollWidth<=e.clientWidth+2;}),'arccos equation clipped at '+width+'px');
   }
   await page.locator('#jafla-drawer').screenshot({path:'jafla15-qa/'+kind+'-'+(i+1)+'-'+width+'.png'});
   await frame.getByRole('button',{name:'Ny uppgift',exact:true}).click();
   assert.equal(await frame.locator('.solution-step').count(),0);
   assert.equal(await input.inputValue(),'');
  }

  // Every model is exercised inside the same restricted iframe as the student's work.
  if(kind==='decay'){
   await page.locator('#jump').selectOption('1');
   await frame.getByRole('button',{name:'Gör ett tärningsförsök',exact:true}).click();
   await frame.getByRole('button',{name:'Ja, exakt hälften',exact:true}).click();
   assert.match(await frame.locator('#figure [role=status]').textContent(),/sannolikheten/);
   await frame.getByRole('button',{name:'Nej, i genomsnitt hälften',exact:true}).click();
   for(let round=0;round<3;round++){
    const roll=frame.getByRole('button',{name:'Kasta kvarvarande tärningar',exact:true});
    if(!await roll.count())break;
    const before=Number(await frame.locator('#figure [data-observed]').last().getAttribute('data-observed'));
    await roll.click();
    const vals=await frame.locator('#figure [aria-label^="Tärning "]').allTextContents();
    assert.equal(vals.length,before);
    const after=Number(await frame.locator('#figure [data-observed]').last().getAttribute('data-observed'));
    assert.equal(after,vals.filter(v=>Number(v)%2===1).length);
    assert.ok(after<=before);
   }
   await page.locator('#jafla-drawer').screenshot({path:'jafla15-qa/dice-'+width+'.png'});
   await frame.locator('#figure select').selectOption('100');
   assert.equal(await frame.locator('#figure [data-observed]').count(),1);
   assert.equal(await frame.locator('#figure [data-observed]').getAttribute('data-observed'),'100');
  }
  if(kind==='flux'){
   await page.locator('#jump').selectOption('0');
   await frame.getByRole('button',{name:'Undersök elektronens kraft',exact:true}).click();
   for(const motion of [1,-1])for(const field of [1,-1]){
    await frame.locator('#figure select').nth(0).selectOption(String(motion));
    await frame.locator('#figure select').nth(1).selectOption(String(field));
    const graph=frame.locator('#figure svg');
    assert.ok(!(await graph.getAttribute('aria-label')).includes('magnetkraft'));
    await frame.locator('#figure').getByRole('button',{name:motion===1?'Åt höger':'Åt vänster',exact:true}).click();
    assert.match(await frame.locator('#figure [role=status]').textContent(),/motsatt/);
    await frame.locator('#figure').getByRole('button',{name:motion===1?'Åt vänster':'Åt höger',exact:true}).click();
    const up=-motion*field===1;
    await frame.locator('#figure').getByRole('button',{name:up?'Nedåt':'Uppåt',exact:true}).click();
    assert.match(await frame.locator('#figure [role=status]').textContent(),/Vänd inte/);
    await frame.locator('#figure').getByRole('button',{name:up?'Uppåt':'Nedåt',exact:true}).click();
    assert.match(await graph.getAttribute('aria-label'),new RegExp('magnetkraft '+(up?'uppåt':'nedåt')));
    await page.locator('#jafla-drawer').screenshot({path:'jafla15-qa/electron-'+motion+'-'+field+'-'+width+'.png'});
   }
   await page.locator('#jump').selectOption('20');
   await frame.getByRole('button',{name:'Undersök sambandet',exact:true}).click();
   for(const delta of [-4,0,4]){
    await frame.locator('#figure input[type=range]').first().fill(String(delta));
    assert.equal(await frame.locator('[data-flux-voltage]').count(),0);
    await frame.locator('#figure').getByRole('button',{name:delta===0?'Noll':delta<0?'Positiv':'Negativ',exact:true}).click();
    const actual=Number((await frame.locator('[data-flux-voltage]').getAttribute('data-flux-voltage')).replace('−','-').replace(',','.'));
    assert.ok(Math.abs(actual-(-200*delta*.001/.4))<.001);
    await page.locator('#jafla-drawer').screenshot({path:'jafla15-qa/flux-'+delta+'-'+width+'.png'});
   }
  }

  await page.locator('.jafla-close').click();
 }

 await page.goto('http://127.0.0.1:8123/'+newtonDir+'/');
 await page.locator('#jafla-launch').waitFor();
 await page.locator('#jafla-launch').click();
 const nf=page.frameLocator('#jafla-drawer iframe');
 assert.equal(await page.locator('#jafla-drawer iframe').getAttribute('sandbox'),'allow-scripts');
 for(const i of N.supported){
  const q=N.make(i,0,1);
  await page.locator('#jump').selectOption(String(i));
  await nf.locator('#jafla-context').filter({hasText:'Bild '+(i+1)+' av '}).waitFor();
  await nf.getByRole('button',{name:'Träna med eget svar',exact:true}).click();
  await verifyPrompt(nf,q);
  const input=nf.locator('.j15-form input'),feedback=nf.locator('#choices .feedback');
  // Wait for the input preview and its asynchronously resized iframe before a
  // single real pointer click; do not retry an activation that is lost.
  // A learner may focus the new answer field before the next animation frame.
  // Trigger a fresh support choice and focus in the same event-loop turn,
  // then prove deferred scrolling cannot steal that focus.
  if(i===N.supported[0]){
   await nf.getByRole('button',{name:'Träna med eget svar',exact:true}).evaluate(b=>{b.click();document.querySelector('.j15-form input').focus();});
   await input.evaluate(e=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   assert.equal(await input.evaluate(e=>document.activeElement===e),true,'delayed support navigation stole answer focus');
  }
  const checkButton=nf.getByRole('button',{name:'Kontrollera',exact:true});
  await checkButton.evaluate(b=>{
   const trace=[];
   const target=e=>({type:e.type,target:e.target?.tagName,role:e.target?.getAttribute('role'),onCheck:e.composedPath().includes(b),x:e.clientX,y:e.clientY});
   for(const type of ['pointerdown','pointerup','click'])document.addEventListener(type,e=>{if(trace.length<24)trace.push(target(e));},{capture:true,once:true});
   b.__qaPointerTrace=trace;
  });
  // The actual answer must not be evaluated before activation.
  assert.equal(await feedback.isVisible(),false);
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  try{
   await input.fill('x');
   await nf.locator('.j15-preview').waitFor({state:'visible',timeout:8000});
   assert.equal(await input.inputValue(),'x');
   await checkButton.click();
   await feedback.waitFor({state:'visible',timeout:8000});
   assert.match(await feedback.textContent(),/kan inte tolka/);
   assert.equal(await input.inputValue(),'x');
   assert.equal(await nf.locator('.j15-diagnosis').isVisible(),false);
  }catch(error){
   console.error('NEWTON_INVALID_ANSWER_DIAGNOSTIC',JSON.stringify({slide:i+1,width,engine:process.env.ENGINE,feedback:await feedback.textContent().catch(()=>null),input:await input.inputValue().catch(()=>null),button:await checkButton.evaluate(b=>({trace:b.__qaPointerTrace,rect:b.getBoundingClientRect().toJSON(),active:document.activeElement?.tagName,disabled:b.disabled,innerHeight})).catch(()=>null),frame:await page.locator('#jafla-drawer iframe').boundingBox().catch(()=>null)}));
   await page.screenshot({path:'jafla15-qa/newton-invalid-failure-'+(i+1)+'-'+width+'.png',fullPage:true}).catch(()=>{});
   throw error;
  }
  await verifyDialogue(nf,input,E.diagnose(q,'newton',i,0,1));
  await input.fill(q.expected+' '+q.unit);await nf.locator('.j15-preview math mi[mathvariant="normal"]').first().waitFor();await nf.getByRole('button',{name:'Kontrollera',exact:true}).click();
  assert.match(await feedback.textContent(),/^Rätt!/);
  for(let j=0;j<q.steps.length;j++){
   const before=await nf.locator('#math .solution-step').evaluateAll(a=>a.map(e=>{const c=e.cloneNode(true);c.querySelectorAll('.fy1-point').forEach(p=>p.remove());return c.innerHTML}));
   await nf.getByRole('button',{name:'Visa nästa steg',exact:true}).click();
   const after=await nf.locator('#math .solution-step').evaluateAll(a=>a.map(e=>{const c=e.cloneNode(true);c.querySelectorAll('.fy1-point').forEach(p=>p.remove());return c.innerHTML}));
   assert.deepEqual(after.slice(0,-1),before);assert.equal(after.length,j+1);
   assert.equal(await nf.locator('#math .solution-step .fy1-point').count(),1);assert.equal(await nf.locator('#math .solution-step').last().locator('.fy1-point').count(),1);
  }
  assert.ok(await nf.getByRole('button',{name:'Hela lösningen visas',exact:true}).isDisabled());
  if(i===N.supported[0]){await verifySupportOrder(nf);await verifySharedFocus(page,nf,'newton',width);}
  await page.locator('#jafla-drawer').screenshot({path:'jafla15-qa/newton-'+(i+1)+'-'+width+'.png'});
  await nf.getByRole('button',{name:'Ny uppgift',exact:true}).click();
  assert.equal(await input.inputValue(),'');
 }
 await page.locator('#jump').selectOption('9');
 await nf.locator('#jafla-context').filter({hasText:'Bild 10 av '}).waitFor();
 assert.equal(await nf.getByRole('button',{name:'Träna med eget svar',exact:true}).isVisible(),false);
 await page.locator('.jafla-close').click();

 assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);
 await browser.close();console.log('PASS all seven integrated lesson panels',process.env.ENGINE,width);
})().catch(e=>{console.error(e);process.exit(1)});
