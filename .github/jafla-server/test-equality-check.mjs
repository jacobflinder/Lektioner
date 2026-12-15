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

const N=v=>({op:"number",value:String(v)}),S=name=>({op:"symbol",name}),K=name=>({op:"constant",name}),X={op:"x"};
const B=(op,left,right)=>({op,left,right}),A=(op,arg)=>({op,arg}),P=(base,exponent)=>({op:"pow",base,exponent});
const plus=(a,b)=>B("add",a,b),mul=(a,b)=>B("mul",a,b),sub=(a,b)=>B("sub",a,b),div=(a,b)=>B("div",a,b);
const general=(operation,fields,domain="real")=>({kind:"symbolic",operation,domain,...fields});
const trig=A("cos",mul(N(3),X)),primitive=div(A("sin",mul(N(3),X)),N(3));
const candidate=plus(plus(mul(S("C"),A("exp",mul(N(2),X))),mul(S("D"),A("exp",mul(N(-3),X)))),N(4));
const ode={variable:"x",coefficients:[N(-6),N(1),N(1)],rhs:N(-24),candidate,conditions:[]};
const algebraicRoot=A("sqrt",N(3));
const identity=(left,right,domain="real")=>general("identity",{left,right},domain);
const g=[
 identity(P(K("i"),2),N(-1),"complex"),
 identity(mul(K("i"),plus(N(3),mul(N(2),K("i")))),plus(N(-2),mul(N(3),K("i"))),"complex"),
 identity(div(plus(N(3),mul(N(2),K("i"))),K("i")),sub(N(2),mul(N(3),K("i"))),"complex"),
 identity(plus(P(A("sin",X),2),P(A("cos",X),2)),N(1)),
 identity(A("ln",A("exp",X)),X),
 identity(P(N(10),-19),div(N(1),P(N(10),19))),
 general("primitive",{variable:"x",expression:trig,result:plus(primitive,S("C"))}),
 general("derivative",{variable:"x",expression:A("exp",mul(N(2),X)),result:mul(N(2),A("exp",mul(N(2),X)))}),
 general("integral",{variable:"x",expression:A("cos",X),lower:N(0),upper:div(K("pi"),N(2)),result:N(1)}),
 general("roots",{variable:"x",left:P(X,2),right:N(3),roots:[algebraicRoot,mul(N(-1),algebraicRoot)]}),
 general("roots",{variable:"x",left:plus(P(X,2),N(1)),right:N(0),roots:[K("i"),mul(N(-1),K("i"))]},"complex"),
 general("ode",ode)
];
for(let i=0;i<g.length;i+=4){const r=await checkEqualities(g.slice(i,i+4));check(r.status==="match"&&r.rows.length===4,"symbolic batch "+i);}
for(const claim of [
 identity(mul(K("i"),K("i")),N(1),"complex"),
 general("roots",{variable:"x",left:P(X,2),right:N(3),roots:[algebraicRoot]}),
 general("roots",{variable:"x",left:plus(P(X,2),N(1)),right:N(0),roots:[K("i"),K("i")]},"complex"),
 general("ode",{...ode,candidate:sub(candidate,N(1))}),
 general("ode",{variable:"x",coefficients:[N(-2),N(1)],rhs:N(0),candidate:mul(N(3),A("exp",mul(N(2),X))),conditions:[{order:0,at:N(0),value:N(2)}]}),
 general("primitive",{variable:"x",expression:trig,result:A("sin",mul(N(3),X))})
])check((await checkEqualities([claim])).status==="mismatch","general wrong mathematical claim "+claim.operation);
for(const claim of [identity(div(X,X),N(1)),identity(A("ln",X),X),identity(A("sqrt",P(X,2)),X),identity(A("tan",X),X),identity(K("i"),N(0)),identity({op:"call",name:"__import__"},N(0)),identity(P(N(0),0),N(1))])
 check((await checkEqualities([claim])).status==="unavailable","reject unsupported domain or grammar");
const iv=general("ode",{variable:"x",coefficients:[N(-2),N(1)],rhs:N(0),candidate:mul(N(3),A("exp",mul(N(2),X))),conditions:[{order:0,at:N(0),value:N(3)}]});
const ivr=await checkEqualities([iv]);check(ivr.status==="match"&&ivr.rows[0].includes("<mtable>"),"initial condition checked exactly");
console.log("PASS",n,"exact symbolic and polynomial controls with actual SymPy");

const Q=(v,units=[])=>({op:"quantity",value:typeof v==="object"?v:N(v),units:units.map(([unit,power=1])=>({unit,power}))});
const quantity=(left,right)=>general("quantity-equality",{left,right});
const qgood=[
 quantity(Q(72,[["km"],["h",-1]]),Q(20,[["m"],["s",-1]])),
 quantity(mul(Q(4,[["kg"]]),Q(3,[["m"],["s",-2]])),Q(12,[["N"]])),
 quantity(div(Q(12,[["V"]]),Q(3000,[["Ω"]])),Q(4,[["mA"]])),
 quantity(Q(1,[["cm",3]]),Q(1,[["mL"]])),
 quantity(Q(1,[["eV"]]),Q(mul(N("1.602176634".slice(0,10)),P(N(10),-19)),[["J"]])),
 quantity(Q(3,[["kJ"]]),Q(3000,[["N"],["m"]])),
 quantity(A("sqrt",Q(9,[["m",2],["s",-2]])),Q(3,[["m"],["s",-1]])),
 quantity(plus(Q(1,[["m"]]),Q(25,[["cm"]])),Q("1.25",[["m"]]))
];
// Exact eV coefficient has nine decimals; express it with allowed integer AST.
qgood[4]=quantity(Q(1,[["eV"]]),Q(mul(plus(N(16021766),div(N(34),N(100))),P(N(10),-26)),[["J"]]));
for(let i=0;i<qgood.length;i+=4){const qr=await checkEqualities(qgood.slice(i,i+4));check(qr.status==="match"&&qr.rows.length===4,"exact SI scaling and dimensional equality "+i);}
for(const c of [quantity(Q(12,[["N"]]),Q(12,[["J"]])),quantity(Q(1,[["m"]]),Q(1,[["cm"]])),quantity(Q(0,[["kg"]]),Q(0,[["s"]]))])check((await checkEqualities([c])).status==="mismatch","wrong dimension or scale blocks equality");
for(const c of [quantity(Q(1,[["degC"]]),Q(1,[["K"]])),quantity(plus(Q(2,[["m"]]),Q(2,[["s"]])),Q(4,[["m"]])),quantity(Q(X,[["m"]]),Q(1,[["m"]])),quantity(A("sqrt",Q(4,[["m"]])),Q(2,[["m"]])),quantity(Q(1,[["m"],["m"]]),Q(1,[["m",2]]))])check((await checkEqualities([c])).status==="unavailable","reject unsupported unit or operation");
pair=quantity(Q(12,[["V"]]),Q(12,[["A"]]));r=await run(body,auth);check(!r.ok&&r.reason==="structured-equation-mismatch","wrong physical dimension withheld by actual pipeline");
console.log("PASS",n,"exact symbolic and unit controls");
