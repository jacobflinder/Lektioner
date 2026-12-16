import {figure} from './engine.mjs';
function checks(figure){
  let count=0;const check=(v,m)=>{if(!v)throw Error(m);count++};
  const reject=r=>{let ok=false;try{figure(r)}catch(e){ok=e instanceof TypeError}check(ok,"invalid request must reject")};
  const F=(x,y,X,Y,m=2)=>({version:1,kind:"forces",mass:m,forces:[{x,y},{x:X,y:Y}]});
  for(const [x,y,X,Y] of [[3,0,0,4],[-3,0,0,-4],[4,0,-4,0],[2,0,-6,0],[0,9,0,-3]]){
    const req=F(x,y,X,Y),a=figure(req,0),b=figure(req,1),c=figure(req,2);
    check(a.result===null&&a.math.length===0,"initial result hidden");
    check(b.result.resultant.x===x+X&&b.result.resultant.y===y+Y,"component sum");
    check(Math.abs(c.result.acceleration.magnitude-Math.hypot(x+X,y+Y)/2)<1e-12,"acceleration");
    check(b.math.every((v,i)=>c.math[i]===v),"cumulative mathematics");
    check(!a.svg.includes("NaN")&&!c.svg.includes("NaN"),"finite svg");
  }
  check(figure(F(2,0,-6,0),2).result.acceleration.signed===-2,"signed horizontal acceleration");
  check(figure(F(0,2,0,-6),2).result.acceleration.signed===-2,"signed vertical acceleration");
  check(figure(F(4,0,-4,0),2).result.acceleration.signed===0,"zero signed acceleration");
  check(figure(F(3,0,0,4),2).result.acceleration.signed===null,"perpendicular acceleration magnitude");
  check(figure(F(999,0,0,998),1).math.some(m=>m.includes("<mn>1994005</mn>")),"exact large radicand is not rounded");
  check(figure(F(4,0,-4,0),1).summary.includes("Kraftresultanten är noll"),"zero resultant summary does not invent an arrow");
  const graph={version:1,kind:"graph",coefficients:[0,0,1],domain:[-2,2]};
  check(figure(graph).math.length===1,"graph function definition");
  const I={...graph,kind:"integral",interval:[0,2]};
  const a=figure(I,0),b=figure(I,1),c=figure(I,2);
  check(a.result===null&&b.result===null,"integral result hidden");
  check(c.result.integral.numerator===8&&c.result.integral.denominator===3,"exact integral");
  check(b.math.every((v,i)=>c.math[i]===v),"integral steps kept");
  check(figure({...I,coefficients:[2,0,0]} ,2).result.integral.numerator===4,"constant integral");
  check(figure({...I,coefficients:[0,0,0]} ,2).result.integral.numerator===0,"zero integral");
  const T={version:1,kind:"right-triangle",legs:[3,4]};
  check(figure(T,2).result.hypotenuse===5,"triangle 3-4-5");
  check(figure({...T,legs:[1,1]},2).result.hypotenuse===Math.SQRT2,"triangle sqrt2");
  check(figure(T,0).result===null,"triangle solution hidden");
  for(const r of [null,{},F(0,0,0,4),F(1,1,0,3),F(1,0,2,0),F(1,0,0,3,0),F(1,0,0,3,Infinity),{...F(3,0,0,4),html:"<script>"},{...graph,coefficients:["alert(1)",0,1]},{...graph,domain:[2,-2]},{...I,interval:[-3,1]},{...I,coefficients:[-1,0,1]},{...I,coefficients:[1,-3,1],interval:[0,2]},{...T,legs:[0,2]},{...T,version:2},{version:1,kind:"circuit"}])reject(r);
  return count;
}
console.log('PASS '+checks(figure)+' figure assertions');

let count=0;const check=(v,m)=>{if(!v)throw Error(m);count++};
const near=(a,b)=>Math.abs(a-b)<1e-10;
const trig=(unit,type="sin",A=1,k=1,v=0,B=0)=>({version:1,kind:"trig-graph",unit,domain:unit==="deg"?[-180,360]:[-1,2],curves:[{type,A,k,v,B}]});
for(const type of ["sin","cos","tan"]){
 for(const [A,k,v,B] of [[1,1,0,0],[-2,1.5,30,2],[2,.5,-60,-2],[1,2,0,0]]){
  const d=figure(trig("deg",type,A,k,v,B)),r=figure(trig("pi",type,A,k,v/180,B)),a=d.result.curves[0],b=r.result.curves[0];
  check(near(a.period*Math.PI/180,b.period),"degree and radian period");
  check(a.samples.every((s,i)=>s.y===null?b.samples[i].y===null:near(s.y,b.samples[i].y)),"same physical angles");
  check(!/NaN|Infinity/.test(d.svg+r.svg),"finite geometry");
  check(d.svg.includes("grader")&&r.svg.includes("rad"),"unit explicit");
  check(a.asymptotes.length===b.asymptotes.length&&a.asymptotes.every((x,i)=>near(x*Math.PI/180,b.asymptotes[i])),"asymptote equivalence");
  if(type==="tan")check(a.amplitude===null&&a.asymptotes.every(x=>Math.abs(Math.cos(k*(x+v)*Math.PI/180))<1e-10),"only true tangent poles");
  else check(a.amplitude===Math.abs(A)&&a.midline===B,"amplitude and midline");
 }
}
const tan=figure({...trig("deg","tan"),domain:[-180,180]});
check(tan.result.curves[0].asymptotes.join(",")==="-90,90","exact degree asymptotes");
const paths=[...tan.svg.matchAll(/<polyline data-curve="f" points="([^"]+)"/g)];
check(paths.length===3,"three separate tangent branches");
for(const p of paths){const xs=p[1].split(" ").map(v=>Number(v.split(",")[0]));check(![137.5,312.5].some(x=>Math.min(...xs)<x&&Math.max(...xs)>x),"no polyline crosses pole");}
const rad=figure({...trig("pi","cos"),domain:[0,2],curves:[{type:"cos",A:1,k:1,v:-.25,B:0},{type:"constant",B:{numerator:1,denominator:2,radicand:2}}]});
check(rad.result.curves.length===2&&rad.svg.includes("π/2"),"comparison line and exact pi ticks");
check(rad.math.some(m=>m.includes("<mi>π</mi>")&&m.includes("<mfrac>")),"pi fraction math");
check(rad.math.some(m=>m.includes("<msqrt><mn>2</mn></msqrt>"))&&near(rad.result.curves[1].value,Math.SQRT1_2),"exact radical comparison line");
const exact=figure(trig("pi","sin",1,1.3));check(exact.math.some(m=>m.includes("<mn>20</mn><mi>π</mi>")&&m.includes("<mn>13</mn>")),"exact period for decimal factor");
for(const request of [{...trig("deg"),unit:"auto"},{...trig("pi"),domain:[0,0]},{...trig("deg"),domain:[0,2161]},{...trig("deg"),curves:[{type:"sin",A:0,k:1,v:0,B:0}]},{...trig("deg"),curves:[{type:"sin",A:1,k:0,v:0,B:0}]},{...trig("deg"),curves:[{type:"sin",A:1,k:1,v:0,B:0,html:"<script>"}]},{...trig("deg"),curves:[{type:"alert(1)",A:1,k:1,v:0,B:0}]}]){
 let rejected=false;try{figure(request)}catch(e){rejected=e instanceof TypeError}check(rejected,"unsupported trig data rejected");
}
console.log("PASS "+count+" trigonometric figure assertions: angle units, period, transformations, tangent discontinuities, comparison");

const axisPair=[figure({...trig("deg"),domain:[0,360]}),figure({...trig("pi"),domain:[0,2]})];check(axisPair[1].svg.includes("π/2")&&axisPair[1].svg.includes("3π/2"),"standard quarter-turn radian axis");
console.log("PASS quarter-turn radian axis regression");

let areaTests=0;const areaCheck=(v,m)=>{if(!v)throw Error(m);areaTests++};
const areaRequest=(n)=>({version:1,kind:"area-between",coefficients:[2,n+1,-1],lowerCoefficients:[2,1,0],domain:[0,n+1],interval:[0,n]});
for(let n=1;n<=8;n++){
 const request=areaRequest(n),s0=figure(request,0),s1=figure(request,1),s2=figure(request,2);
 areaCheck(s0.result===null&&s1.result===null,"area hidden until step 2");
 areaCheck(s0.math.length===4&&s0.math.every((v,i)=>s1.math[i]===v)&&s1.math.every((v,i)=>s2.math[i]===v),"cumulative full math");
 areaCheck(s2.result.integral.numerator*6===n**3*s2.result.integral.denominator,"exact area n^3/6");
 areaCheck(s0.svg.includes('data-curve="f"')&&s0.svg.includes('data-curve="g"')&&s0.svg.includes('data-area="true"'),"two curves and region");
 const polygon=s0.svg.match(/data-area="true" points="([^"]+)"/)[1].split(' ');
 const upper=s0.svg.match(/data-curve="f" points="([^"]+)"/)[1].split(' ');
 const lower=s0.svg.match(/data-curve="g" points="([^"]+)"/)[1].split(' ');
 areaCheck(polygon[0]===upper[0]&&polygon.at(-1)===lower[0],"both area boundaries share exact rendered endpoint coordinates");
 areaCheck(s1.math.some(m=>m.includes("<msubsup>")&&m.includes("<mi>F</mi>")&&m.includes("<mo>−</mo>")),"fundamental theorem with upper minus lower bounds");
 areaCheck(!/NaN|Infinity/.test(s2.svg),"finite geometry");
}
const zero={...areaRequest(2),coefficients:[2,1,0]};
areaCheck(figure(zero,2).result.integral.numerator===0,"coincident curves zero area");
const below={...areaRequest(2),coefficients:[-4,3,-1],lowerCoefficients:[-4,1,0]};
areaCheck(figure(below,2).result.integral.numerator===4&&figure(below,2).result.integral.denominator===3,"difference unchanged by common vertical translation below axis");
const touching={...areaRequest(2),coefficients:[3,-1,1],lowerCoefficients:[2,1,0]};
areaCheck(figure(touching,2).result.integral.numerator===2&&figure(touching,2).result.integral.denominator===3,"exact nonnegative vertex touching zero");
for(const r of [{...areaRequest(2),coefficients:[2,1,-1]},{...areaRequest(2),interval:[0,3]},{...areaRequest(2),lowerCoefficients:[2,1,"0"]},{...areaRequest(2),html:"<script>"},{...areaRequest(2),coefficients:[2,-1,1],lowerCoefficients:[2,1,0]}]){
 let rejected=false;try{figure(r)}catch(e){rejected=e instanceof TypeError}areaCheck(rejected,"invalid area data or crossing rejected");
}
console.log("PASS "+areaTests+" two-curve area assertions");

let expTests=0;const expCheck=(v,m)=>{if(!v)throw Error(m);expTests++};
const expRequest={version:1,kind:"exponential-graph",domain:[-2,4],curves:[{type:"base",C:5,a:2},{type:"natural",C:-3,k:.5}]};
const ex=figure(expRequest);
expCheck(ex.result.curves[0].samples[0].y===1.25&&ex.result.curves[0].samples[2].y===80,"exact powers");
expCheck(ex.result.curves[1].samples[3].y===-3,"negative initial value");
expCheck(ex.svg.includes('data-curve="f"')&&ex.svg.includes('data-curve="g"'),"comparison");
const dec={version:1,kind:"decay-graph",initial:3200,halfLife:12,timeUnit:"min",time:24,periods:4};
const close=(a,b)=>Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(a),Math.abs(b));
for(const [timeUnit,seconds] of [["s",1],["min",60],["h",3600],["d",86400],["yr",365.25*86400]]){
 for(const T of [.5,12,100]){
  const request={...dec,timeUnit,halfLife:T,time:2*T,...(timeUnit==="yr"?{yearDays:365.25}:{})},a=figure(request,0),b=figure(request,1),c=figure(request,2),v=c.result;
  expCheck(a.result===null&&b.result===null,"results hidden");
  expCheck(a.math.every((m,i)=>m===b.math[i])&&b.math.every((m,i)=>m===c.math[i]),"prior math remains");
  expCheck(v.remaining===800&&v.samples.map(s=>s.remaining).join(",")==="3200,1600,800,400","half-life sequence");
  expCheck(close(v.lambda,Math.LN2/T)&&close(v.lambdaSeconds,Math.LN2/(T*seconds)),"unit conversion");
  expCheck(close(v.activity,800*Math.LN2/(T*seconds))&&close(v.activity/v.initialActivity,.25),"A equals lambda N");
  expCheck(!/NaN|Infinity/.test(c.svg+c.math.join("")),"finite geometry and math");
  expCheck(c.svg.includes('data-curve="N"')&&c.svg.includes('data-curve="A"'),"two separate graphs");
 }
}
for(const t of [0,6,12,48]){const r=figure({...dec,time:t},2).result;expCheck(close(r.remaining,3200*Math.exp(-Math.LN2*t/12)),"half-life and exp forms equivalent");}
for(const request of [{...expRequest,curves:[{type:"base",C:2,a:0}]},{...expRequest,curves:[{type:"natural",C:1000,k:5}],domain:[0,10]},{...expRequest,domain:[4,4]},{...dec,initial:1.2},{...dec,time:-1},{...dec,time:49},{...dec,halfLife:0},{...dec,timeUnit:"yr"},{...dec,timeUnit:"yr",yearDays:366},{...dec,timeUnit:"constructor"},{...dec,html:"<script>"}]){
 let rejected=false;try{figure(request)}catch(e){rejected=e instanceof TypeError}expCheck(rejected,"unsupported data rejected");
}
console.log("PASS "+expTests+" exponential and decay assertions, linked graphs and SI activity");

// Generic expressions use the same graph renderer; no lesson-specific calculation template.
const variable={op:"x"},param={op:"p"},square={op:"pow",base:variable,exponent:2},constant={op:"number",value:"1"};
const rational={op:"div",left:{op:"mul",left:param,right:variable},right:{op:"add",left:constant,right:square}};
const genericRequest={version:1,kind:"expression-graph",domain:[-2,2],parameter:{min:"-2",max:"2",step:"0.1",index:12},curves:[{expression:square},{expression:rational}]};
const generic=figure(genericRequest);expCheck(generic.result.parameter.text==="−0,8","decimal grid avoids float artefacts");expCheck(generic.result.curves[0].samples[0].y===4,"square");expCheck(close(generic.result.curves[1].samples[2].y,-.32),"composable expression");expCheck(generic.svg.includes('data-curve="f"')&&generic.svg.includes('data-curve="g"'),"common renderer");
for(const r of [{...genericRequest,curves:[{expression:{op:"div",left:constant,right:variable}}]},{...genericRequest,parameter:{...genericRequest.parameter,step:"0.3"}},{...genericRequest,curves:[{expression:{op:"number",value:"<script>"}}]},{...genericRequest,curves:[{expression:{op:"sqrt",arg:variable}}]}]){let rejected=false;try{figure(r)}catch(e){rejected=e instanceof TypeError}expCheck(rejected,"reject unsafe or uncertain expression");}
console.log("PASS generic expression graph and decimal parameter regression");

const gridEnds=[0,12,20,40].map(index=>figure({...genericRequest,parameter:{...genericRequest.parameter,index}}));
expCheck(gridEnds.every(f=>JSON.stringify(f.result.yDomain)===JSON.stringify(gridEnds[0].result.yDomain)),"fixed axes across all parameter values");
expCheck(gridEnds[0].svg!==gridEnds[3].svg,"parameter changes graph");
expCheck(gridEnds[0].svg.match(/<polyline data-curve="f"[^>]+>/)?.[0]===gridEnds[3].svg.match(/<polyline data-curve="f"[^>]+>/)?.[0],"unchanged comparison curve stays in place");
const pole={...genericRequest,curves:[{expression:{op:"div",left:constant,right:param}}]};
expCheck((()=>{try{figure(pole);return false}catch(e){return e instanceof TypeError}})(),"reject entire parameter interval containing a pole, even at valid initial value");
console.log("PASS parameter range and fixed axes regression");

const resistor=ohms=>({type:"resistor",ohms}),series=(...children)=>({type:"series",children}),parallel=(...children)=>({type:"parallel",children});
const circuitSpec=(network,voltage="12")=>({version:1,kind:"resistor-network",voltage,network});
let circuitTests=0;const cc=(v,m)=>{if(!v)throw Error(m);circuitTests++};
const ser=circuitSpec(series(resistor(100),resistor(200)));
const par=circuitSpec(parallel(resistor(100),resistor(200)));
const mixed=circuitSpec(series(resistor(60),parallel(resistor(120),resistor(240))),"14");
for(const [spec,resistance,current] of [[ser,"300","1/25"],[par,"200/3","9/50"],[mixed,"140","1/10"]]){
 const [a,b,c]=[0,1,2].map(i=>figure(spec,i));
 cc(a.result===null&&b.result===null&&a.math.length===0,"no hidden answer in initial view");
 cc(c.result.exact.resistance===resistance&&c.result.exact.current===current,"exact equivalent resistance and source current");
 cc(b.math.length>0&&b.math.every((m,i)=>m===c.math[i]),"cumulative exact rows");
 cc(!/NaN|Infinity|undefined/.test(c.svg+c.math.join(""))&&c.svg.includes("transform="),"finite circuit geometry");
 function verify(n){
  cc(close(n.voltage,n.current*n.resistance),"Ohm's law");
  if(n.children){
   if(n.type==="series")cc(close(n.voltage,n.children.reduce((s,c)=>s+c.voltage,0))&&n.children.every(c=>close(c.current,n.current)),"series KVL");
   else cc(close(n.current,n.children.reduce((s,c)=>s+c.current,0))&&n.children.every(c=>close(c.voltage,n.voltage)),"parallel KCL");
   n.children.forEach(verify);
  }
 }verify(c.result);
}
const mix=figure(mixed,2).result;cc(mix.children[1].exact.voltage==="8"&&mix.children[1].children.map(c=>c.exact.current).join(",")==="1/15,1/30","source support topology with exact branch currents");
const variants=[parallel(series(resistor(7),resistor(11)),resistor(13)),series(parallel(resistor(9),resistor(6)),parallel(resistor(10),resistor(15))),parallel(resistor(7),resistor(19),resistor(31),resistor(43))];
for(const network of variants){const r=figure(circuitSpec(network,"3.125"),2).result;cc(close(r.voltage,3.125)&&r.resistance>0&&r.current>0,"new composed network");}
for(const spec of [circuitSpec(resistor(5)),circuitSpec(series(resistor(0),resistor(5))),circuitSpec(parallel(resistor(-3),resistor(4))),circuitSpec(series(resistor(5),resistor(6)),"0"),circuitSpec(series(resistor(5),resistor(6)),"12e2"),circuitSpec(series(...Array(5).fill(resistor(5)))),circuitSpec(series(resistor(3),{type:"wire"})),{...mixed,svg:"<script>"}]){
 let rejected=false;try{figure(spec,2)}catch(e){rejected=e instanceof TypeError}cc(rejected,"reject invalid circuit");
}
console.log("PASS "+circuitTests+" compositional resistor-network assertions");

const largeCircuit=circuitSpec(parallel(resistor(999983),resistor(999979),resistor(999961),resistor(999959)),"99.999");
const largeResult=figure(largeCircuit,2);
const [largeN,largeD]=largeResult.result.exact.resistance.split("/");
cc(largeN.length>16&&largeResult.math.some(m=>m.includes("<mn>"+largeN+"</mn>"))&&largeResult.math.some(m=>m.includes("<mn>"+largeD+"</mn>")),"exact large rational in displayed MathML, no Number rounding");

const sineSpec={version:1,kind:"expression-graph",domain:[-4,4],curves:[{expression:{op:"sin",arg:{op:"x"}}}]};
const sine=figure(sineSpec,0);
expCheck(sine.svg.includes('data-curve="f"')&&sine.math.join("").includes("sin"),"shared AST trigonometry");
const tanSpec={...sineSpec,domain:[-1,1],curves:[{expression:{op:"tan",arg:{op:"x"}}}]};
expCheck(figure(tanSpec,0).svg.includes('data-curve="f"'),"tangent within one branch");
expCheck((()=>{try{figure({...tanSpec,domain:[-2,2]},0);return false}catch(e){return e instanceof TypeError}})(),"reject interval spanning tangent pole");

const cp=(operation,more)=>({version:1,kind:"complex-plane",operation,...more});
const pr=(c,d=1,k=1,a=0,b=1)=>({radius:{coefficient:[c,d],radicand:k},angle:[a,b]});
let complexTests=0;const cxCheck=(v,m)=>{if(!v)throw Error(m);complexTests++};
for(const [a,b] of [[2,1],[-2,1],[-2,-1],[2,-1],[0,3],[3,0],[0,0]]){
 const q=cp("rotate-i",{rect:[a,b]}),f=[0,1,2].map(i=>figure(q,i));
 cxCheck(f[0].result===null&&f[1].result.rotatedCCW.x===-b&&f[1].result.rotatedCCW.y===a&&f[2].result.rotatedCW.x===b&&f[2].result.rotatedCW.y===-a,"i rotation coordinates");
 cxCheck(f[0].math.every((m,i)=>m===f[1].math[i])&&f[1].math.every((m,i)=>m===f[2].math[i]),"cumulative exact rows");
 cxCheck(!/NaN|Infinity|undefined/.test(f[2].svg+f[2].math.join("")),"finite geometry");
 if(a===0&&b===0)cxCheck(f[2].summary.includes("inget argument")&&!f[2].math.join("").includes("<mi>v</mi>"),"zero has no argument");
}
const polarCases=[
 [cp("multiply",{unit:"pi",base:pr(2,1,1,1,6),other:pr(3,1,1,1,3)}),6,"1/2",0,6],
 [cp("divide",{unit:"pi",base:pr(2,1,1,1,6),other:pr(3,1,1,1,3)}),2/3,"-1/6",Math.sqrt(3)/3,-1/3],
 [cp("power",{unit:"deg",base:pr(2,1,1,150),exponent:5}),32,"30",16*Math.sqrt(3),16],
 [cp("power",{unit:"pi",base:pr(3,1,1,5,6),exponent:4}),81,"4/3",-81/2,-81*Math.sqrt(3)/2],
 [cp("power",{unit:"pi",base:pr(1,1,2,1,4),exponent:3}),2*Math.sqrt(2),"3/4",-2,2],
 [cp("power",{unit:"pi",base:pr(1,2,1,1,2),exponent:3}),1/8,"3/2",0,-1/8],
 [cp("power",{unit:"deg",base:pr(1,1,2,45),exponent:-2}),1/2,"-90",0,-.5],
 [cp("power",{unit:"deg",base:pr(2,1,1,-45),exponent:0}),1,"0",1,0]
];
for(const [q,r,a,x,y] of polarCases){
 const f=[0,1,2].map(i=>figure(q,i)),v=f[2].result.result;
 cxCheck(f[0].result===null&&!Object.hasOwn(f[1].result,"result"),"rotation withheld until final");
 cxCheck(Math.abs(v.radius-r)<1e-9&&v.angleExact===a&&Math.abs(v.x-x)<1e-9&&Math.abs(v.y-y)<1e-9,"exact source polar operation");
 cxCheck(f[0].math.every((m,i)=>m===f[1].math[i])&&f[1].math.every((m,i)=>m===f[2].math[i]),"cumulative polar method");
 cxCheck(f[2].result.exactRect!==null&&!/NaN|Infinity|undefined/.test(f[2].svg+f[2].math.join("")),"exact special angle conversion");
 // The same original vector pixels at every step: no rescaling during reveal.
 cxCheck(f.every(s=>s.svg.match(/<g data-vector="0">.*?<\/g>/)?.[0]===f[0].svg.match(/<g data-vector="0">.*?<\/g>/)?.[0]),"fixed geometric scale");
}
const unknown=figure(cp("power",{unit:"deg",base:pr(2,1,1,17),exponent:3}),2);
cxCheck(unknown.result.exactRect===null&&unknown.result.result.angleExact==="51","unsupported special angle stays exact polar");
for(const q of [cp("power",{unit:"rad",base:pr(2),exponent:2}),cp("power",{unit:"pi",base:pr(0),exponent:0}),cp("divide",{unit:"deg",base:pr(2),other:pr(0)}),cp("power",{unit:"deg",base:pr(2),exponent:9}),cp("rotate-i",{rect:[1.2,3]}),cp("rotate-i",{rect:[2,3],markup:"<script>"})]){
 let rejected=false;try{figure(q)}catch(e){rejected=e instanceof TypeError}cxCheck(rejected,"invalid complex data denied");
}
console.log("PASS",complexTests,"general exact polar operations and rotation geometry");

const compactDiagram=figure({kind:"diagram",version:1,layout:"compare",nodes:["Balanserade krafter","Obalanserade krafter"],links:[{from:0,to:0,label:"Accelerationen är noll"},{from:1,to:1,label:"Hastigheten förändras"}]});
expCheck(compactDiagram.svg.includes('viewBox="0 0 440 180"'),"no empty rows beneath two comparisons");
const correlated=figure({...sineSpec,domain:[0,100],curves:[{expression:{op:"add",left:{op:"sub",left:{op:"x"},right:{op:"x"}},right:{op:"number",value:"1"}}}]});
const firstY=Number(correlated.svg.match(/data-curve="f"[^>]*points="[^,]+,([^ ]+)/)[1]);
expCheck(firstY>42&&firstY<65,"correlated variables do not compress a constant curve to the middle");
const variableNode={op:"x"};
const numberNode=value=>({op:"number",value:String(value)});
const mathFor=expression=>figure({...sineSpec,curves:[{expression}]}).math.join("");
const simpleProduct=mathFor({op:"mul",left:numberNode(2),right:variableNode});
expCheck(simpleProduct.includes("<mn>2</mn><mi>x</mi>")&&!simpleProduct.includes("<mo>(</mo>"),"conventional coefficient notation");
const difference={op:"sub",left:variableNode,right:numberNode(1)};
for(const expression of [{op:"pow",base:difference,exponent:2},{op:"pow",base:numberNode(-2),exponent:2},{op:"sub",left:variableNode,right:difference},{op:"mul",left:difference,right:variableNode}]){
  expCheck(mathFor(expression).includes("<mo>(</mo>"),"preserve necessary grouping");
}
