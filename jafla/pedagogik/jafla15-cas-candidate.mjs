/* Experimental CortexJS adapter for the bounded Jafla arithmetic language.
 * Not enabled in published lessons. No parsing of free LaTeX or arbitrary source,
 * no numerical sampling, no variable identities, no assignment or compile().
 * An uncertain comparison never becomes a correct answer.
 */
import {ComputeEngine} from '@cortex-js/compute-engine';

export function createCasCandidate(){
 const ce=new ComputeEngine();
 const heads=new Set(['Rational','Sqrt','Root','Power','Add','Subtract','Multiply','Divide','Negate']);
 function exactJSON(j,depth=0){
  if(depth>32)return false;
  if(typeof j==='number')return Number.isSafeInteger(j);
  if(j&&typeof j==='object'&&!Array.isArray(j))return Object.keys(j).length===1&&typeof j.num==='string'&&/^-?\d{1,100}$/.test(j.num);
  if(Array.isArray(j))return heads.has(j[0])&&j.slice(1).every(x=>exactJSON(x,depth+1));
  return false;
 }
 function safeValue(json){
  if(!exactJSON(json))return null;
  const expr=ce.expr(json);
  if(!expr.isValid)return null;
  const out=expr.evaluate();
  if(!out.isValid||!exactJSON(out.json))return null;
  // Only accept exact arithmetic expressions; complex/undefined/infinite values
  // are excluded by the output grammar. Avoid approximate equality methods.
  if(!out.type.matches('real'))return null;
  return out;
 }
 function validated(tree,toJSON){
  // Validate every subtree before canonicalization so e.g. 0*(1/0)
  // cannot hide an undefined operation.
  if(!Array.isArray(tree))return null;
  const [op,a,b]=tree;
  if(op!=='num'){
   const av=validated(a,toJSON);if(!av)return null;
   if(op==='sqrt'&&av.isLess(ce.number(0))===true)return null;
   if(op==='pow'&&b<=0&&av.isSame(ce.number(0)))return null;
   if(['add','sub','mul','implicit','div'].includes(op)){
    const bv=validated(b,toJSON);if(!bv)return null;
    if(op==='div'&&bv.isSame(ce.number(0)))return null;
   }
  }
  return safeValue(toJSON(tree));
 }
 function compare(left,right,toJSON){
  try{
   const a=validated(left,toJSON),b=validated(right,toJSON);
   if(!a||!b)return 'unsupported';
   if(a.isSame(b))return 'equal';
   const diff=ce.expr(['Subtract',a.json,b.json]).simplify().evaluate();
   if(!diff.isValid||!exactJSON(diff.json)||!diff.type.matches('real'))return 'unsupported';
   if(diff.isSame(ce.number(0)))return 'equal';
   // If the exact result cannot be shown equal, do not guess that it is wrong.
   return 'inconclusive';
  }catch{return 'unsupported'}
 }
 return {compare};
}
