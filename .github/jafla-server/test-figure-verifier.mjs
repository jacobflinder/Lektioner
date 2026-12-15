import assert from "node:assert/strict";
import {figure} from "../../jafla/figurer/engine.mjs";
import {checkFigureResult} from "./equality-adapter.mjs";
import {verifyFigure} from "./figure-verifier.mjs";
const p=(n,d=1,k=1,a=0,b=1)=>({radius:{coefficient:[n,d],radicand:k},angle:[a,b]});
const polar=(operation,extra)=>({version:1,kind:"complex-plane",operation,unit:"pi",base:p(2,1,1,1,6),...extra});
const r=ohms=>({type:"resistor",ohms});
const samples=[
 {version:1,kind:"integral",coefficients:[0,0,1],domain:[0,3],interval:[0,2]},
 {version:1,kind:"area-between",coefficients:[2,0,1],lowerCoefficients:[1,0,0],domain:[0,3],interval:[0,2]},
 {version:1,kind:"resistor-network",voltage:"14",network:{type:"series",children:[r(5),{type:"parallel",children:[r(6),r(8)]}]}},
 {version:1,kind:"complex-plane",operation:"rotate-i",rect:[-3,4]},
 {version:1,kind:"complex-plane",operation:"rotate-i",rect:[0,0]},
 polar("multiply",{other:p(3,1,1,1,3)}),
 polar("divide",{other:p(3,1,1,1,3)}),
 polar("power",{exponent:-3}),
 polar("power",{exponent:0}),
 polar("power",{base:p(1,2,2,1,4),exponent:3}),
 polar("multiply",{unit:"deg",base:p(2,1,1,150),other:p(3,1,1,270)}),
 polar("power",{unit:"deg",base:p(2,1,1,17),exponent:3})
];
for(const spec of samples){
 const result=figure(spec,2).result;
 assert.equal((await verifyFigure(spec)).status,"match",JSON.stringify(spec));
 const corrupted=structuredClone(result);
 if(spec.kind==="integral"||spec.kind==="area-between")corrupted.integral.numerator+=1;
 else if(spec.kind==="resistor-network")corrupted.children[1].children[0].exact.current="999";
 else if(spec.operation==="rotate-i")corrupted.rotatedCCW.x+=1;
 else corrupted.rawAngle="999";
 assert.equal((await checkFigureResult(spec,corrupted)).status,"mismatch",JSON.stringify(spec));
}
assert.equal((await verifyFigure({kind:"graph"})).status,"not-supported");
assert.equal((await checkFigureResult(samples[0],{})).status,"unavailable");
assert.equal((await verifyFigure(samples[0],{python:"/no-such-python"})).status,"unavailable");
const bad=structuredClone(figure(samples[5],2).result);bad.exactRect=null;
assert.equal((await checkFigureResult(samples[5],bad)).status,"mismatch");
console.log("PASS independent figure checks: 12 correct, 12 corrupted, 4 unsupported/unavailable/coverage controls");
