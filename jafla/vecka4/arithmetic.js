'use strict';
// Extend the frozen numeric engine with bounded, exact factorial arithmetic.
// Expressions containing ! use a rational BigInt parser; no code evaluation.
function createWeek4Engine(){
 const base=createJafla15();
 function factorialTree(raw){
  const s=String(raw).replace(/−/g,'-').replace(/[,]/g,'.').replace(/[×·]/g,'*');
  if(!s||s.length>120)throw Error('syntax');
  const ts=s.match(/\d+(?:\.\d+)?(?:e[+-]?\d+)?|[()+*/^!\-]/gi)||[];
  if(ts.join('')!==s.replace(/\s/g,'')||ts.length>80)throw Error('syntax');
  let i=0,depth=0;
  function atom(){if(++depth>16)throw Error('range');let a;const t=ts[i++];if(t==='('){a=expr();if(ts[i++]!==')')throw Error('syntax');a=['group',a]}else if(/^\d/.test(t||'')){a=['num',t]}else throw Error('syntax');while(ts[i]==='!'){if(a[0]==='fact')throw Error('syntax');i++;a=['fact',a]}depth--;return a}
  function power(){let a=atom();if(ts[i]==='^'){i++;const b=unary();if(b[0]==='pow'||b[0]==='unary'&&b[2]?.[0]==='pow')throw Error('syntax');a=['pow',a,b]}return a}
  function unary(){if(ts[i]==='-'||ts[i]==='+'){const sign=ts[i++];return ['unary',sign,unary()]}return power()}
  function product(){let a=unary();while(i<ts.length){const t=ts[i];if(t==='*'||t==='/'){i++;a=[t,a,unary()]}else if(t==='(')a=['*',a,unary()];else break}return a}
  function expr(){let a=product();while(ts[i]==='+'||ts[i]==='-'){const op=ts[i++];a=[op,a,product()]}return a}
  const tree=expr();if(i!==ts.length)throw Error('syntax');return tree;
 }
 const gcd=(a,b)=>{a=a<0n?-a:a;while(b){[a,b]=[b,a%b]}return a};
 function rat(n,d=1n){if(!d)throw Error('zero');if(d<0n){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;if(n.toString(2).length>4096||d.toString(2).length>4096)throw Error('range');return {n,d}}
 function evaluate(t){
  const [op,a,b]=t;
  if(op==='num'){const [mant,exp='0']=a.toLowerCase().split('e'),e=Number(exp);if(Math.abs(e)>12||mant.length>30)throw Error('range');const digits=mant.replace('.',''),places=(mant.split('.')[1]||'').length;return e>=places?rat(BigInt(digits)*10n**BigInt(e-places)):rat(BigInt(digits),10n**BigInt(places-e))}
  if(op==='group')return evaluate(a);
  if(op==='unary'){const v=evaluate(b);return rat(a==='-'?-v.n:v.n,v.d)}
  const x=evaluate(a);
  if(op==='fact'){if(x.d!==1n||x.n<0n||x.n>100n)throw Error('range');let n=1n;for(let j=2n;j<=x.n;j++)n*=j;return rat(n)}
  const y=evaluate(b);
  if(op==='+')return rat(x.n*y.d+y.n*x.d,x.d*y.d);
  if(op==='-')return rat(x.n*y.d-y.n*x.d,x.d*y.d);
  if(op==='*')return rat(x.n*y.n,x.d*y.d);
  if(op==='/')return rat(x.n*y.d,x.d*y.n);
  if(op==='pow'){if(y.d!==1n||y.n< -6n||y.n>6n||!x.n&&y.n<=0n)throw Error('range');return y.n<0n?rat(x.d**(-y.n),x.n**(-y.n)):rat(x.n**y.n,x.d**y.n)}
  throw Error('syntax');
 }
 function markup(t){const [op,a,b]=t;
  if(op==='num'){const [value,exponent]=a.toLowerCase().split('e');const number='<mn>'+value.replace('.',',')+'</mn>';return exponent===undefined?number:'<mrow>'+number+'<mo>·</mo><msup><mn>10</mn><mn>'+Number(exponent)+'</mn></msup></mrow>'}
  if(op==='group')return '<mrow><mo>(</mo>'+markup(a)+'<mo>)</mo></mrow>';
  if(op==='unary')return '<mrow><mo>'+a+'</mo>'+markup(b)+'</mrow>';
  if(op==='fact')return '<mrow>'+markup(a)+'<mo>!</mo></mrow>';
  if(op==='/')return '<mfrac><mrow>'+markup(a)+'</mrow><mrow>'+markup(b)+'</mrow></mfrac>';
  if(op==='pow')return '<msup><mrow>'+markup(a)+'</mrow><mrow>'+markup(b)+'</mrow></msup>';
  return '<mrow>'+markup(a)+'<mo>'+(op==='*'?'·':op)+'</mo>'+markup(b)+'</mrow>';
 }
 function normal(raw){if(!String(raw).includes('!'))return raw;const x=evaluate(factorialTree(raw));return x.n.toString()+'/'+x.d.toString()}
 const preview=raw=>String(raw).includes('!')?'<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+markup(factorialTree(raw))+'</math>':base.preview(raw);
 return {...base,parse:raw=>base.parse(normal(raw)),preview,previewAnswer:(q,raw)=>String(raw).includes('!')&&!q.pairAngles?preview(raw):base.previewAnswer(q,raw),assess:(q,raw)=>{try{return base.assess(q,normal(raw))}catch{return {status:'unsupported',text:'Jag kan inte tolka uttrycket säkert. Använd tal, bråk och fakulteter av heltal mellan 0 och 100.'}}},factorialTree,evaluateFactorial:raw=>evaluate(factorialTree(raw))};
}

