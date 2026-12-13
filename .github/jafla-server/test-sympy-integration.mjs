import assert from "node:assert/strict";
import {createPilotGate} from "./pilot-gate.mjs";
import {createSimulatedPipeline} from "./simulated-pipeline.mjs";
import {checkCalculation,validClaim} from "./sympy-adapter.mjs";
const examples=[
 ["Fy1",{kind:"force",values:{push:"12",friction:"4",mass:"4"},expected:"2"},"4"],
 ["Fy2",{kind:"circle",values:{v:"6",r:"2"},expected:"18"},"3"],
 ["Ma3c",{kind:"primitive",values:{f:"3*x^2",F:"x^3+C"},expected:"0"},null],
 ["Ma3c",{kind:"integral",values:{f:"2*t",a:"0",b:"3"},expected:"9"},"6"],
 ["Ma4",{kind:"complex",values:{a:"-1",b:"1"},expected:"sqrt(2)"},"2"],
 ["Ma5",{kind:"ode",values:{a:"1",y:"2*exp(-x)",initial:"2"},expected:"0"},null],
 ["Ma5",{kind:"choose",values:{n:"8",k:"3"},expected:"56"},"24"]
];
let count=0;
const test=(condition,name)=>{assert.ok(condition,name);count++};
for(const [course,claim,wrong] of examples){
 const r=await checkCalculation(course,claim);
 test(r.status==="match"&&r.scope.includes("inte verifierade")&&typeof r.sympy==="string",course+" "+claim.kind+" exact check");
 if(wrong!==null)test((await checkCalculation(course,{...claim,expected:wrong})).status==="mismatch",claim.kind+" wrong result");
}
test((await checkCalculation("Ma3c",{kind:"primitive",values:{f:"3*x^2",F:"x^2+C"},expected:"0"})).status==="mismatch","wrong primitive");
test((await checkCalculation("Ma5",{kind:"ode",values:{a:"1",y:"2*exp(x)",initial:"2"},expected:"0"})).status==="mismatch","wrong ODE derivative");
test((await checkCalculation("Ma5",{kind:"ode",values:{a:"1",y:"2*exp(-x)",initial:"3"},expected:"0"})).status==="mismatch","wrong initial value");
test((await checkCalculation("Fy1",{...examples[0][1],values:{push:"12",friction:"4",mass:"0"}})).status==="unavailable","zero mass");
test((await checkCalculation("Fy2",{...examples[1][1],values:{v:"6",r:"0"}})).status==="unavailable","zero radius");
test((await checkCalculation("Ma3c",{kind:"integral",values:{f:"1/t",a:"-1",b:"1"},expected:"0"})).status==="unavailable","singularity");
test((await checkCalculation("Ma5",{kind:"choose",values:{n:"2",k:"3"},expected:"0"})).status==="unavailable","invalid combinatorics");
test((await checkCalculation("Ma3c",{kind:"integral",values:{f:"t/t",a:"-1",b:"1"},expected:"2"})).status==="unavailable","hole hidden by cancellation");
test((await checkCalculation("Ma3c",{kind:"integral",values:{f:"sin(t)",a:"0",b:"pi"},expected:"2"})).status==="match","continuous sine integral");
test((await checkCalculation("Ma3c",{kind:"integral",values:{f:"t/2",a:"0",b:"4"},expected:"4"})).status==="match","constant denominator");
test((await checkCalculation("Ma4",{...examples[4][1],expected:"__import__('os')"})).status==="unavailable","no arbitrary code");
test(!validClaim("Fy2",examples[0][1]),"wrong course");
test(!validClaim("Fy1",{...examples[0][1],extra:"x"}),"extra fields");
test(!validClaim("Fy1",{...examples[0][1],expected:"x".repeat(121)}),"oversize");
test((await checkCalculation("Fy1",examples[0][1],{python:"/nonexistent-jafla-python"})).status==="unavailable","missing interpreter");
const claim=examples[0][1], auth={teacher:true,syntheticOnly:true}, req={course:"Fy1",question:"Syntetisk kraftfråga"};
const c={id:"synthetic-force",kind:"knowledge",course:"Fy1",blob:"a".repeat(40),title:"Test",body:"Test",url:"fy1/kapitel-4/test/"};
const valid={output:{outcome:"answer",answer:"Resultantkraften är 8 N; accelerationen är 2 m/s².",citations:[c.id]},usageUnits:1};
const make=(response,verifier=checkCalculation)=>{
 const gate=createPilotGate({revision:"a".repeat(40),knowledge:[c],verifiedIds:[c.id],selectIds:()=>[c.id],maxRequests:2,budgetUnits:20,reserveUnits:10});
 return {gate,run:createSimulatedPipeline({gate,pedagogy:"Syntetiskt test.",provider:async()=>response,verifier})};
};
let p=make({...valid,calculation:claim});let r=await p.run(req,auth);
test(r.ok&&r.mathCheck.status==="match"&&r.mathCheck.scope.includes("svarstexten är inte verifierad"),"pipeline scope, actual SymPy");
p=make({...valid,calculation:{...claim,expected:"4"}});r=await p.run(req,auth);
test(!r.ok&&r.reason==="math-check-mismatch"&&!Object.hasOwn(r,"answer")&&p.gate.status().pending===0,"mismatch withheld");
p=make({...valid,calculation:{...claim,expected:"?"}});r=await p.run(req,auth);
test(!r.ok&&r.reason==="math-check-unavailable"&&!Object.hasOwn(r,"answer"),"failed check withheld");
p=make(valid);r=await p.run(req,auth);
test(r.ok&&r.mathCheck.status==="not-requested","no false check");
p=make({...valid,calculation:claim},null);r=await p.run(req,auth);
test(!r.ok&&r.reason==="math-check-unavailable","no configured engine");
p=make({...valid,calculation:claim},async()=>{throw Error("private detail")});r=await p.run(req,auth);
test(!r.ok&&r.reason==="math-check-unavailable"&&!JSON.stringify(r).includes("private detail"),"engine failure sanitized");
p=make({...valid,output:{...valid.output,answer:"Accelerationen är 99 m/s²."},calculation:claim});r=await p.run(req,auth);
test(r.ok&&r.mathCheck.status==="match"&&r.mathCheck.scope.includes("svarstexten är inte verifierad"),"unrelated claim never whole-answer attestation (known limitation)");
console.log("PASS",count,"SymPy adapter and pipeline assertions; no API calls");
