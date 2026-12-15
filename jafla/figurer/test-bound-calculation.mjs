import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createBoundFigure} from './bound-calculation.mjs';
// CI checks out the existing server PR at a pinned revision, not a duplicate.
const reference=process.argv[2];
if(!reference)throw Error('Pass the pinned #554 server directory');
const from=name=>import(pathToFileURL(resolve(reference,name)).href);
const {createPilotGate}=await from('pilot-gate.mjs');
const {createSimulatedPipeline}=await from('simulated-pipeline.mjs');
const {checkCalculation}=await from('sympy-adapter.mjs');
const F=(p,f,m)=>({version:1,kind:'forces',forces:[{x:p,y:0},{x:-f,y:0}],mass:m});
const I=(coefficients,interval)=>({version:1,kind:'integral',coefficients,domain:interval,interval});
const cases=[
 ['Fy1',F(12,4,4),'2'],
 ['Fy1',F(4,12,4),'-2'],
 ['Fy1',F(4,4,4),'0'],
 ['Fy1',F(4,3,3),'1/3'],
 ['Fy1',F(3,2,0.3),'10/3'],
 ['Ma3c',I([0,0,1],[0,2]),'8/3'],
 ['Ma3c',I([2,1,1],[-1,2]),'21/2'],
 ['Ma3c',I([0,0,0],[-1,2]),'0']
];
let n=0;
const auth={teacher:true,syntheticOnly:true};
for(const [i,[course,request,expected]] of cases.entries()){
 const lesson=(course==='Fy1'?'fy1':'mato1c')+'/kapitel-1/synthetic-figure-test/';
 const context={course,lesson,slide:'bild-1',question:'Syntetisk verifierad figur '+i};
 const {binding,render}=createBoundFigure({...context,id:'fig-'+i,request});
 const card={id:'synthetic-fig-'+i,kind:'knowledge',course,blob:'a'.repeat(40),title:'Syntetiskt test – ingen kursattest',body:'Konstruerade testdata, inte produktionskunskap.',url:lesson+'#bild-1'};
 let expectedOutput=expected,providerCalls=0,prose=false;
 const gate=createPilotGate({revision:'b'.repeat(40),knowledge:[card],verifiedIds:[card.id],selectIds:()=>[card.id],maxRequests:8,budgetUnits:80,reserveUnits:10,requireLesson:true});
 const run=createSimulatedPipeline({gate,pedagogy:'Syntetisk beräkningskontroll.',calculationBindings:[binding],
  provider:async(input)=>{providerCalls++;assert.equal(input.outputContract,'jafla-bound-calculation-v3');assert.deepEqual(input.data.calculationProblem.values,binding.values);return prose?{output:{answer:'Felaktig text'},usageUnits:1}:{check:{expected:expectedOutput},usageUnits:1};},
  verifier:(course,claim)=>checkCalculation(course,claim,{timeoutMs:10000}),timeoutMs:1000});
 const result=await run(context,auth);
 assert.equal(result.ok,true,JSON.stringify(result));assert.equal(result.mathCheck.status,'match');n+=2;
 const a=render(result,0),b=render(result,1),c=render(result,2);
 assert.equal(a.result,null);assert(c.result);assert(b.math.every((v,k)=>v===c.math[k]));assert.equal(a.figureId,c.figureId);n+=4;
 for(const modify of [
  r=>{r.mathCheck.problem.id='wrong'},
  r=>{r.mathCheck.problem.course='Ma5'},
  r=>{r.mathCheck.problem.slide='bild-2'},
  r=>{r.mathCheck.problem.question+=' ändrad'},
  r=>{r.mathCheck.problem.lesson+='annan/'},
  r=>{r.mathCheck.problem.values.extra='1'},
  r=>{r.mathCheck.status='mismatch'},
  r=>{r.mathCheck.primary='9999'},
  r=>{r.mathCheck.rows.at(-1).text='9999'},
  r=>{r.mathCheck.rows[1].label='wrong'},
  r=>{r.ok=false},
  r=>{r.outcome='answer'}
 ]){const tampered=structuredClone(result);modify(tampered);assert.throws(()=>render(tampered,2),TypeError);n++;}
 expectedOutput='9999';const mismatch=await run(context,auth);assert.equal(mismatch.reason,'math-check-mismatch');assert.throws(()=>render(mismatch,2),TypeError);n+=2;
 prose=true;const invalid=await run(context,auth);assert.equal(invalid.reason,'math-check-free-text-not-allowed');assert.throws(()=>render(invalid,2),TypeError);n+=2;
 const denied=await run(context,{teacher:false});assert.equal(denied.reason,'teacher-pilot-only');assert.equal(providerCalls,3);n+=2;
}
const ctx={id:'bad',course:'Fy1',lesson:'fy1/kapitel-1/synthetic/',slide:'bild-1',question:'Syntetisk'};
assert.throws(()=>createBoundFigure({...ctx,request:{version:1,kind:'forces',mass:2,forces:[{x:3,y:0},{x:0,y:4}]}}),TypeError);
assert.throws(()=>createBoundFigure({...ctx,request:F(3,0,2)}),TypeError);
assert.throws(()=>createBoundFigure({...ctx,course:'Ma4',request:F(3,2,2)}),TypeError);
assert.throws(()=>createBoundFigure({...ctx,course:'Ma3c',request:I([-1,0,1],[0,2])}),TypeError);
console.log('PASS '+(n+4)+' bound-figure assertions with pinned real SymPy adapter and mock provider');
