import assert from "node:assert/strict";
import {checkEqualities} from "./equality-adapter.mjs";
import {createPilotGate} from "./pilot-gate.mjs";
import {createSimulatedPipeline} from "./simulated-pipeline.mjs";
let n=0;const check=(v,m)=>{assert.ok(v,m);n++};
const good=[{left:"(x+2)^2",right:"x^2+4*x+4"},{left:"(12-4)/4",right:"2"},{left:"0,1+0,2",right:"0,3"},{left:"2*a+3*a",right:"5*a"},{left:"x/3+x/3",right:"2*x/3"}];
const checked=await checkEqualities(good);
check(checked.status==="match"&&checked.rows.length===5&&checked.rows[0].includes("<msup>")&&checked.rows[1].includes("<mfrac>")&&checked.rows[2].includes("0,3"),"real exact SymPy and structured MathML");
check((await checkEqualities([{left:"(x+2)^2",right:"x^2+4"}])).status==="mismatch","wrong algebra");
check((await checkEqualities([{left:"x+1",right:"2"}])).status==="mismatch","not an identity");
for(const left of ["x/x","1/0","x^(-1)","(x^6)^6","1e4","sin(x)","__import__('os')","9^0","1/(x-x+1)","(99999999^6)^6"]){check((await checkEqualities([{left,right:"1"}])).status==="unavailable","reject "+left);}
const course="Ma3c",lesson="mato1c/kapitel-1/synthetic-equality/",slide="bild-1";
const card={id:"synthetic-equality",course,kind:"knowledge",blob:"a".repeat(40),url:lesson+"#"+slide,title:"Syntetisk källa",body:"Använd distributiva lagen i detta konstruerade test."};
const config={revision:"b".repeat(40),knowledge:[card],verifiedIds:[card.id],selectIds:()=>[card.id],maxRequests:10,budgetUnits:1000,reserveUnits:100,requireLesson:true};
const auth={teacher:true,syntheticOnly:true},body={course,lesson,slide,question:"Förenkla ett syntetiskt uttryck"};
let pair=good[0];
const run=createSimulatedPipeline({gate:createPilotGate(config),pedagogy:"Syntetiskt test, ingen kursattest.",structuredChat:true,provider:async()=>({output:{outcome:"answer",answer:"Använd distributiva lagen.",citations:[card.id],steps:[{title:"Utveckla",text:"Multiplicera varje term.",equations:[pair]},{title:"Kontroll",text:"Kontrollera tecknen."}],suggestions:[],figure:null},usageUnits:10})});
let r=await run(body,auth);
check(r.ok&&r.equationChecks.status==="match"&&r.equationChecks.steps[0].length===1&&r.equationChecks.steps[1].length===0&&r.mathCheck.status==="not-requested","specific rows checked, no blanket math verification");
pair={left:"x+1",right:"x+2"};r=await run(body,auth);check(!r.ok&&r.reason==="structured-equation-mismatch","incorrect proposed solution withheld");
pair={left:"x/x",right:"1"};r=await run(body,auth);check(!r.ok&&r.reason==="structured-equation-unavailable","domain-uncertain solution withheld");
const eq=(left,right)=>({left,right});
const equivalence=(before,after)=>({kind:"equivalent",variable:"x",before,after});
const roots=(equation,roots)=>({kind:"solutions",variable:"x",equation,roots});
const calc=(kind,expression,result)=>({kind,variable:"x",expression,result});
const integral=(lower,upper,result)=>({kind:"definite-integral",variable:"x",expression:"x^2",lower,upper,result});
const goodOps=[
 equivalence(eq("2*x+4","10"),eq("x","3")),
 equivalence(eq("x^2-4","0"),eq("(x-2)*(x+2)","0")),
 equivalence(eq("(x-1)^2","0"),eq("x","1")),
 equivalence(eq("x^2+1","0"),eq("1","0")),
 equivalence(eq("x","x"),eq("0","0")),
 roots(eq("x^2","4"),["-2","2"]),
 roots(eq("x^2+1","0"),[]),
 calc("derivative","3*x^4-2*x","12*x^3-2"),
 calc("primitive","2*x","x^2+C"),
 integral("0","2","8/3"),
 integral("2","0","-8/3")
];
const batch=await checkEqualities(goodOps);
check(batch.status==="match"&&batch.rows.length===goodOps.length&&batch.rows[0].includes("⇔")&&batch.rows[9].includes("<msubsup>"),"exact general polynomial operations, same displayed markup");
for(const op of [
 equivalence(eq("x^2","4"),eq("x","2")),
 equivalence(eq("x","x"),eq("x","0")),
 equivalence(eq("x","0"),eq("x^2","1")),
 roots(eq("x^2","4"),["2"]),
 roots(eq("x^2","4"),["2","2"]),
 roots(eq("x^2","4"),["2","3"]),
 calc("derivative","x^3","2*x"),
 calc("primitive","x","x^2"),
 integral("0","2","4")
])check((await checkEqualities([op])).status==="mismatch","wrong or incomplete mathematical claim "+op.kind);
for(const op of [
 equivalence(eq("x/x","1"),eq("x","x")),
 equivalence(eq("x^6*x","1"),eq("x","1")),
 roots(eq("x","x"),[]),
 roots(eq("x^2","2"),["sqrt(2)","-sqrt(2)"]),
 calc("derivative","x*t","t"),
 calc("primitive","x","x^2/2+a"),
 integral("0","x","1"),
 {...integral("0","2","8/3"),variable:"C"}
])check((await checkEqualities([op])).status==="unavailable","unsupported domain/shape "+op.kind);
pair=equivalence(eq("2*x+4","10"),eq("x","3"));r=await run(body,auth);
check(r.ok&&r.equationChecks.steps[0][0].includes("⇔"),"equivalent equation reaches actual tutoring pipeline");
pair=equivalence(eq("x^2","4"),eq("x","2"));r=await run(body,auth);
check(!r.ok&&r.reason==="structured-equation-mismatch","lost root blocks chat");
console.log("PASS",n,"general equality and polynomial solution controls, actual SymPy and tutoring integration");
