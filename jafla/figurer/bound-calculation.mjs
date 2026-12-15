// Synthetic teacher test bridge to #554's trusted calculation-binding contract.
// Never call with a client/model supplied binding or verification object.
import {figure} from './engine.mjs';
const fail=()=>{throw new TypeError('Figure calculation cannot be bound safely');};
const same=(a,b)=>a&&b&&Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&a[k]===b[k]);
const integer=s=>typeof s==='string'&&/^-?\d{1,12}$/.test(s);
function equalsRational(s,n,d=1){
 if(typeof s!=='string'||s.length>26)return false;
 const parts=s.split('/');
 if(parts.length>2||!integer(parts[0])||(parts.length===2&&!/^[1-9]\d{0,11}$/.test(parts[1])))return false;
 return BigInt(parts[0])*BigInt(d)===BigInt(n)*BigInt(parts[1]??'1');
}
const boundedId=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(s);
// Trusted operator creates the binding BEFORE the provider request.
// Exactly one validated dataset owns the equation, figure and expected result.
export function createBoundFigure({id,course,question,lesson,slide,request}){
 if(!boundedId(id)||typeof question!=='string'||!question||question!==question.trim()||question.length>3000||typeof lesson!=='string'||!lesson||lesson.length>240||!boundedId(slide))fail();
 const spec=structuredClone(request),last=figure(spec,2);
 let kind,values,checkResult;
 if(course==='Fy1'&&spec.kind==='forces'){
  const [u,v]=spec.forces;
  // #554 defines push/friction as nonnegative magnitudes, right positive.
  // This subset intentionally does not bind perpendicular or vertical forces.
  if(u.x<=0||v.x>=0||u.y!==0||v.y!==0)fail();
  const mass10=Math.round(spec.mass*10),net=u.x+v.x;
  kind='force';values={push:String(u.x),friction:String(-v.x),mass:String(spec.mass)};
  checkResult=c=>last.result.resultant.x===net&&Math.abs(last.result.acceleration.signed-net/spec.mass)<1e-12&&
   equalsRational(c.primary,10*net,mass10)&&c.rows?.length===2&&
   c.rows[0]?.label==='F_res (N)'&&equalsRational(c.rows[0].text,net)&&
   c.rows[1]?.label==='a (m/s²)'&&equalsRational(c.rows[1].text,10*net,mass10);
 }else if(course==='Ma3c'&&spec.kind==='integral'){
  const [c,b,a]=spec.coefficients,[lo,hi]=spec.interval;
  const pn=t=>2*a*t**3+3*b*t*t+6*c*t;
  const {numerator,denominator}=last.result.integral;
  kind='integral';values={f:`(${c})+(${b})*t+(${a})*t**2`,a:String(lo),b:String(hi)};
  checkResult=q=>equalsRational(q.primary,numerator,denominator)&&q.rows?.length===4&&
   q.rows[0]?.label==='F(t)'&&q.rows[1]?.label==='F(b)'&&equalsRational(q.rows[1].text,pn(hi),6)&&
   q.rows[2]?.label==='F(a)'&&equalsRational(q.rows[2].text,pn(lo),6)&&
   q.rows[3]?.label==='F(b) − F(a)'&&equalsRational(q.rows[3].text,numerator,denominator);
 }else fail();
 const binding={id,course,question,lesson,slide,kind,values};
 return {
  // A copy for #554's existing registry; mutation cannot change this closure.
  binding:structuredClone(binding),
  render(response,step=0){
   const c=response?.mathCheck,p=c?.problem;
   if(response?.ok!==true||response?.simulation!==true||response?.outcome!=='calculation-check'||
      c?.status!=='match'||c.kind!==kind||!p||p.id!==id||p.course!==course||p.question!==question||
      p.lesson!==lesson||p.slide!==slide||!same(p.values,values)||!checkResult(c))fail();
   // Only renderer-owned SVG/MathML; no provider HTML/prose or unchecked rows.
   return {figureId:'synthetic:'+id+':v1',...figure(spec,step)};
  }
 };
}
