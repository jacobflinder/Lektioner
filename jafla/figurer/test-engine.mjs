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
