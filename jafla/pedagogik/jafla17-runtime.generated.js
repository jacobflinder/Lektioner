/* Jafla 1.5: bounded, local mathematics practice. No eval, network, storage or learner records.
 * Original implementation; no third-party parser code incorporated.
 * Supports a single rational radical, not a general CAS. Unsupported forms are not marked wrong.
 */
function createJafla15(){
'use strict';
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a||1n};
function norm(n,d=1n,r=1,denRoot=false){
 if(!d||!Number.isInteger(r)||r<1||r>1000000)throw Error('range');
 if(d<0n){n=-n;d=-d}if(!n)return {n:0n,d:1n,r:1,denRoot};
 for(let k=2;k*k<=r;k++)while(r%(k*k)===0){r/=k*k;n*=BigInt(k)}
 const g=gcd(n,d);n/=g;d/=g;if(n.toString().length>40||d.toString().length>40)throw Error('range');
 return {n,d,r,denRoot};
}
// Separate the restricted input syntax, exact arithmetic and presentation.
// A tree contains only whitelisted number literals and arithmetic operators.
function parseTree(raw){
 let s=String(raw).trim().replace(/(?<![\d.,])\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?!\d|[ \u00a0\u202f]+\d)/g,v=>v.replace(/[ \u00a0\u202f]/g,'')).replace(/[−–]/g,'-').replace(/,/g,'.').replace(/[·×]/g,'*').replace(/÷/g,'/').replace(/√\s*(\d+)/g,'sqrt($1)').replace(/√\s*\(/g,'sqrt(').replace(/²/g,'^2').replace(/³/g,'^3');
 if(!s||s.length>120)throw Error('syntax');
 const ts=[];const re=/\s*(sqrt|(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?|[()+*/^-])/gy;
 let pos=0;while(pos<s.length){re.lastIndex=pos;const m=re.exec(s);if(!m){if(!s.slice(pos).trim())break;throw Error('syntax')}ts.push(m[1]);pos=re.lastIndex;if(ts.length>80)throw Error('range')}
 let i=0,depth=0;
 const number=t=>t&&/^(?:\d|\.)/.test(t);
 function atom(){
 if(++depth>16)throw Error('depth');let t=ts[i++],a;
 if(t==='('){a=['group',expr()];if(ts[i++]!==')')throw Error('syntax')}
 else if(t==='sqrt'){if(ts[i++]!=='(')throw Error('syntax');a=['sqrt',expr()];if(ts[i++]!==')')throw Error('syntax')}
 else if(number(t)){const [mant,exp='0']=t.toLowerCase().split('e');if(mant.length>30||!Number.isInteger(Number(exp))||Math.abs(Number(exp))>32)throw Error('range');a=['num',t]}
 else throw Error('syntax');
 depth--;return a;
 }
 function power(){let a=atom();if(ts[i]==='^'){i++;let grouped=ts[i]==='(';if(grouped)i++;let sign=1;if(ts[i]==='-'||ts[i]==='+')sign=ts[i++]==='-'?-1:1;let t=ts[i++];if(!/^\d{1,2}$/.test(t||'')||Number(t)>32)throw Error('range');if(grouped&&ts[i++]!==')')throw Error('syntax');a=['pow',a,sign*Number(t)]}return a}
 function unary(){let sign=1;while(ts[i]==='+'||ts[i]==='-')if(ts[i++]==='-')sign=-sign;let a=power();return sign===-1?['neg',a]:a}
 function term(){let a=unary(),division=false;
 while(i<ts.length){let t=ts[i];if(t==='*'||t==='/'){i++;let b=unary();a=[t==='*'?'mul':'div',a,b];if(t==='/')division=true}
 else if(t==='sqrt'||t==='('){if(division)throw Error('ambiguous multiplication after division');a=['implicit',a,power()]}
 else break}return a}
 function expr(){let a=term();while(ts[i]==='+'||ts[i]==='-'){let op=ts[i++];a=[op==='+'?'add':'sub',a,term()]}return a}
 const a=expr();if(i!==ts.length)throw Error('syntax');return a;
}
function exactTree(tree){
 const num=t=>{let [m,e='0']=t.toLowerCase().split('e'),k=Number(e);let [w,f='']=m.split('.');let n=BigInt((w||'0')+f),d=10n**BigInt(f.length);if(k>=0)n*=10n**BigInt(k);else d*=10n**BigInt(-k);return norm(n,d)};
 const times=(a,b)=>norm(a.n*b.n,a.d*b.d,a.r*b.r,a.denRoot||b.denRoot);
 const div=(a,b)=>{if(!b.n)throw Error('zero');return norm(a.n*b.d,a.d*b.n*BigInt(b.r),a.r*b.r,a.denRoot||b.denRoot||b.r!==1)};
 function ev(t){
 const [op,l,r]=t;if(op==='num')return num(l);const a=ev(l);
 if(op==='group')return a;
 if(op==='neg')return norm(-a.n,a.d,a.r,a.denRoot);
 if(op==='sqrt'){if(a.r!==1||a.n<0n||a.n*a.d>1000000n)throw Error('range');return a.n===0n?norm(0n):norm(1n,a.d,Number(a.n*a.d),a.denRoot)}
 if(op==='pow'){if(!a.n&&r<=0)throw Error('zero');let b=norm(1n);for(let j=0;j<Math.abs(r);j++)b=times(b,a);return r<0?div(norm(1n),b):b}
 const b=ev(r);
 if(op==='mul'||op==='implicit')return times(a,b);
 if(op==='div')return div(a,b);
 if(op==='add'||op==='sub'){if(a.r!==b.r&&a.n&&b.n)throw Error('mixed roots');return norm(a.n*b.d+(op==='add'?1n:-1n)*b.n*a.d,a.d*b.d,a.n?a.r:b.r,a.denRoot||b.denRoot)}
 throw Error('syntax');
 }
 return ev(tree);
}
function parse(raw){return exactTree(parseTree(raw))}
// A unit is optional because the question already specifies it. Only the exact
// expected suffix (or an explicit spelling of its exponent) may be removed.
// Keep the bounded arithmetic grammar and all value/rounding checks unchanged.
function answerTree(raw,expectedUnit=''){
 const s=String(raw).trim();
 if(s.length>120)throw Error('range');
 try{return {tree:parseTree(s),writtenUnit:''}}catch(error){
  if(!expectedUnit)throw error;
  const aliases=new Set([expectedUnit,expectedUnit.replace(/²/g,'^2').replace(/³/g,'^3').replace(/⁻¹/g,'^-1'),expectedUnit.replace(/²/g,'^2').replace(/³/g,'^3').replace(/⁻¹/g,'^−1')]);
  for(const suffix of aliases){
   if(s.endsWith(suffix)){
    const numeric=s.slice(0,-suffix.length).trim();
    try{return {tree:parseTree(numeric),writtenUnit:expectedUnit}}catch{}
   }
  }
  throw error;
 }
}
function parseAnswer(raw,expectedUnit){return exactTree(answerTree(raw,expectedUnit).tree)}
function mathJSON(t){
 const [op,a,b]=t;
 if(op==='num'){const v=exactTree(t);return v.d===1n?{num:String(v.n)}:['Rational',{num:String(v.n)},{num:String(v.d)}]}
 if(op==='group')return mathJSON(a);
 if(op==='sqrt')return ['Sqrt',mathJSON(a)];
 if(op==='neg')return ['Negate',mathJSON(a)];
 if(op==='pow')return ['Power',mathJSON(a),b];
 const heads={add:'Add',sub:'Subtract',mul:'Multiply',implicit:'Multiply',div:'Divide'};
 if(!heads[op])throw Error('syntax');return [heads[op],mathJSON(a),mathJSON(b)];
}
function preview(raw,expectedUnit=''){
 function draw(t){const [op,a,b]=t;
 if(op==='num'){const [mant,e]=a.toLowerCase().split('e');return e===undefined?mn(mant.replace('.',',')):mn(mant.replace('.',','))+mo('·')+sup(mn(10),mn(e.replace('-','−')))}
 if(op==='group')return row(mo('('),draw(a),mo(')'));
 if(op==='sqrt')return '<msqrt>'+row(draw(a))+'</msqrt>';
 if(op==='neg')return row(mo('−'),draw(a));
 if(op==='pow')return sup(draw(a),mn(String(b).replace('-','−')));
 if(op==='div')return fr(draw(a),draw(b));
 if(op==='implicit')return row(draw(a),mo('⁢'),draw(b));
 return row(draw(a),mo({add:'+',sub:'−',mul:'·'}[op]),draw(b));
 }
 const {tree,writtenUnit}=answerTree(raw,expectedUnit);
 return m(draw(tree),...(writtenUnit?[unit(writtenUnit)]:[]));
}
const val=a=>Number(a.n)/Number(a.d)*Math.sqrt(a.r);
const same=(a,b)=>a.n===b.n&&a.d===b.d&&a.r===b.r;
const fmt=n=>String(Number(n.toFixed(8))).replace('.',',').replace('-','−');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const mn=x=>'<mn>'+esc(x)+'</mn>',mi=x=>'<mi>'+esc(x)+'</mi>',mo=x=>'<mo>'+esc(x)+'</mo>',row=(...x)=>'<mrow>'+x.join('')+'</mrow>',fr=(a,b)=>'<mfrac>'+row(a)+row(b)+'</mfrac>',root=x=>'<msqrt>'+mn(x)+'</msqrt>',sup=(a,b)=>'<msup>'+row(a)+row(b)+'</msup>',sub=(a,b)=>'<msub>'+mi(a)+mn(b)+'</msub>',m=(...x)=>'<math display="block">'+row(...x)+'</math>',eq=mo('='),mul=mo('·'),minus=mo('−'),unit=x=>'<mspace width=".2em"/>'+unitExpression(x),fn=(f,v)=>mi(f)+mo('⁡')+mn(v)+mo('°');
// Unit symbols are upright, with structural powers and quotients.
function unitExpression(text){
 const exponents={'²':'2','³':'3','⁻¹':'−1'};
 const part=s=>{
  const match=s.match(/^(.*?)(²|³|⁻¹)$/),base='<mi mathvariant="normal">'+esc(match?match[1]:s)+'</mi>';
  if(!match)return base;
  const exponent=exponents[match[2]],sign=exponent.startsWith('−');
  return '<msup><mrow>'+base+'</mrow><mrow>'+(sign?mo('−')+mn(exponent.slice(1)):mn(exponent))+'</mrow></msup>';
 };
 const parts=String(text).split('/'),product=s=>s.split('·').map(part).join(mo('·'));
 return parts.length===2?fr(product(parts[0]),product(parts[1])):product(String(text));
}
const p=x=>'<p>'+esc(x)+'</p>';
const step=(title,body,figure)=>({title,body:body.startsWith('<')?body:p(body),figure});
const figure=(svg,label)=>'<figure class="scheme"><svg viewBox="0 0 360 245" role="img" aria-label="'+esc(label)+'" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;max-width:480px;display:block;margin:auto"><g font-family="system-ui,sans-serif" font-size="15" fill="#18323c">'+svg+'</g></svg><figcaption>'+esc(label)+'</figcaption></figure>';
function triangle(v,hyp,op,adj,mark=''){
 const a=v*Math.PI/180,scale=Math.min(242/Math.cos(a),154/Math.sin(a)),x=44+scale*Math.cos(a),y=202-scale*Math.sin(a);
 return figure('<path d="M44 202H'+x+'V'+y+'Z" fill="#e1f3f0" stroke="#176778" stroke-width="2"/><path d="M'+(x-12)+' 202v-12h12" fill="none" stroke="#176778"/><path d="M64 202 A20 20 0 0 0 '+(44+20*Math.cos(a))+' '+(202-20*Math.sin(a))+'" fill="none" stroke="#ae591b" stroke-width="2"/><text x="70" y="194">'+v+'°</text><text x="'+((44+x)/2-18)+'" y="225">'+esc(adj)+'</text><text x="'+(x+6)+'" y="'+((y+202)/2)+'">'+esc(op)+'</text><text x="'+((44+x)/2-22)+'" y="'+((y+202)/2-13)+'">'+esc(hyp)+'</text>',mark||'Utgå från den markerade vinkeln.');
}
function circle(v,proj=true){
 const a=v*Math.PI/180,x=180+80*Math.cos(a),y=120-80*Math.sin(a);
 return figure('<path d="M64 120H302 M180 15V230" fill="none" stroke="#8098a1"/><circle cx="180" cy="120" r="80" fill="none" stroke="#176778" stroke-width="2"/>'+(proj?'<path d="M'+x+' '+y+'V120" stroke="#137c96" stroke-dasharray="4 4"/><path d="M'+x+' '+y+'H180" stroke="#b65d18" stroke-dasharray="4 4"/><path d="M180 120H'+x+'" stroke="#137c96" stroke-width="3"/><path d="M180 120V'+y+'" stroke="#b65d18" stroke-width="3"/>':'')+'<path d="M180 120L'+x+' '+y+'" stroke="#18323c" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="#18323c"/><text x="'+(x+(x<180?-20:8))+'" y="'+(y-8)+'">P</text><text x="306" y="116">x</text><text x="186" y="20">y</text><text x="266" y="137">1</text><text x="88" y="137">−1</text><text x="185" y="42">1</text><text x="185" y="203">−1</text>', 'Punkt P på enhetscirkeln.');
}
function graphDecay(N,k,show){
 const x=t=>48+68*t,y=n=>199-166*n/N,rem=N/2**k;
 let body='<path d="M48 22V199H330" stroke="#8098a1" fill="none"/><text x="12" y="18">N</text><text x="295" y="239">t / T½</text>';
 for(let i=0;i<=4;i++)body+='<text x="'+(x(i)-4)+'" y="218">'+i+'</text>';
 body+='<text x="8" y="37">'+N+'</text><path d="'+Array.from({length:81},(_,i)=>(i?'L':'M')+x(i/20)+' '+y(N*2**(-i/20))).join(' ')+'" stroke="#176778" stroke-width="2.5" fill="none"/><path d="M'+x(k)+' 199V'+y(rem)+'" stroke="#b65d18" stroke-dasharray="4 4"/>';
 if(show)body+='<path d="M48 '+y(rem)+'H'+x(k)+'" stroke="#b65d18" stroke-dasharray="4 4"/><circle cx="'+x(k)+'" cy="'+y(rem)+'" r="4" fill="#b65d18"/><text x="8" y="'+(y(rem)-4)+'">'+rem+'</text>';
 return figure(body,'Förväntad sönderfallskurva, vald tid '+k+' halveringstider.');
}
function graphFlux(d,dt,show,N){
 const x=48+270*dt/.8,y=v=>111-10.5*v;
 let body='<path d="M48 23V199 M48 111H333" fill="none" stroke="#8098a1"/><text x="6" y="17">(Φ − Φ₀) / mWb</text><text x="302" y="238">t / s</text>';
 for(let i=0;i<=4;i++){let t=i*.2;body+='<text x="'+(48+270*t/.8-7)+'" y="218">'+fmt(t)+'</text>'}
 for(let i=-8;i<=8;i+=4)body+='<text x="39" y="'+(y(i)+4)+'" text-anchor="end">'+fmt(i)+'</text><path d="M43 '+y(i)+'H48" stroke="#8098a1"/>';
 body+='<path d="M48 '+y(0)+'L'+x+' '+y(d)+'" fill="none" stroke="#176778" stroke-width="3"/>';
 if(show&&d!==0)body+='<path d="M48 '+y(0)+'H'+x+'V'+y(d)+'" stroke="#b65d18" fill="none" stroke-dasharray="4 4"/>';
 return figure(body,'Flödesändringen är '+fmt(d)+' mWb på '+fmt(dt)+' s. Spolen har '+N+' varv.');
}

// Two-angle tasks use a bounded, unordered pair of numeric answers, not symbolic equation solving.
// Original lesson method: arcsin then 180°−v; ±arccos then +360°;
// both solution families receive n·360°. Only the two-root cases taught on these slides.
function circleEquationData(id,j,hard){
 const cos=id==='cosEq';
 if(id==='periodPair'){
  const pairs=[[30,150],[45,135],[60,120],[120,240],[135,225],[150,210],[30,150],[45,135],[60,120],[120,240],[135,225],[150,210]];
  const base=pairs[j],turns=(hard?2:1)+(j%2);
  return {base,turns,angles:base.map(a=>a+360*turns),low:360*turns,high:360*(turns+1),f:j%6<3?'sin':'cos',exact:true};
 }
 const value=(cos?-1:1)*([.2,.3,.4,.5,.6,.7,.8,.25,.35,.45,.65,.75][j]);
 const first=(cos?Math.acos(value):Math.asin(value))*180/Math.PI;
 return {value,first,second:(cos?360:180)-first,angles:[first,(cos?360:180)-first],f:cos?'cos':'sin',low:0,high:360,exact:false};
}
function circleEquationFigure(d,reveal){
 const cx=180,cy=121,r=79,point=v=>[cx+r*Math.cos(v*Math.PI/180),cy-r*Math.sin(v*Math.PI/180)];
 let body='<path d="M56 121H306 M180 15V229" fill="none" stroke="#829aa3" stroke-width="1.5"/><circle cx="180" cy="121" r="79" fill="none" stroke="#176778" stroke-width="2"/><text x="309" y="117">x</text><text x="187" y="20">y</text><text x="264" y="138">1</text><text x="91" y="138">−1</text><text x="186" y="42">1</text><text x="185" y="204">−1</text>';
 const base=d.base||d.angles;
 if(!d.base){
  const x=cx+r*d.value,y=cy-r*d.value;
  body+=d.f==='sin'?'<path d="M65 '+y+'H297" fill="none" stroke="#b65d18" stroke-width="2" stroke-dasharray="5 4"/><text x="65" y="'+(y-7)+'">y = '+fmt(d.value)+'</text>':'<path d="M'+x+' 27V216" fill="none" stroke="#137c96" stroke-width="2" stroke-dasharray="5 4"/><text x="'+Math.max(14,x-40)+'" y="234">x = '+fmt(d.value)+'</text>';
 }
 for(let i=0;i<reveal;i++){
  const [x,y]=point(base[i]),color=i?'#b65d18':'#176778';
  body+='<path d="M'+cx+' '+cy+'L'+x+' '+y+'" stroke="'+color+'" stroke-width="2.5"/><circle cx="'+x+'" cy="'+y+'" r="4.5" fill="'+color+'"/><text x="'+(x+(x<cx?-20:8))+'" y="'+(y+(y<cy?-8:17))+'" fill="'+color+'">P'+(i+1)+'</text>';
 }
 return figure(body,d.base?'De två lösningspunkterna är oförändrade efter hela varv.':reveal===0?'Läs den givna koordinaten. Vilka radier kan sluta på linjen?':reveal===1?'Den första arcusvinkeln är markerad. Hitta den andra punkten med symmetrin.':'Båda punkterna har den givna '+(d.f==='sin'?'y-koordinaten.':'x-koordinaten.'));
}
function assessPair(q,answer){
 const raw=String(answer).trim(),parts=raw.split(';').map(x=>x.trim());
 let nums;try{if(!raw||parts.some(x=>!x))throw Error('missing');nums=parts.map(x=>val(parseAnswer(x,q.unit||'°')))}catch{return {status:'unsupported',text:'Jag kan inte tolka vinklarna. Skriv dem som tal i grader, med eller utan gradtecken, åtskilda med semikolon. Decimaltecken får vara kommatecken. Ditt svar bedöms inte som fel innan det kan tolkas.'}}
 const expected=q.pairAngles,tol=q.exact?1e-10:.0050000001,close=(a,b)=>Math.abs(a-b)<=tol;
 const match=(a)=>expected.some(b=>close(a,b));
 if(nums.length===2&&((close(nums[0],expected[0])&&close(nums[1],expected[1]))||(close(nums[0],expected[1])&&close(nums[1],expected[0]))))return {status:'correct',text:'Rätt! Båda vinklarna ligger i intervallet.'};
 if(nums.length===1&&match(nums[0]))return {status:'wrong',known:true,text:'Den vinkeln stämmer. Det finns också en andra lösning. Använd cirkelns symmetri och skriv båda med semikolon mellan.'};
 if(nums.length===2&&close(nums[0],nums[1])&&match(nums[0]))return {status:'wrong',known:true,text:'Du har skrivit samma lösning två gånger. Vi söker två olika punkter.'};
 if(nums.length!==2)return {status:'wrong',known:false,text:'Skriv precis två olika vinklar i intervallet. Vi undersöker vilka mellanled som behövs.'};
 if(nums.some(x=>x<=q.pairLow||x>=q.pairHigh))return {status:'wrong',known:true,text:'Minst en vinkel ligger utanför intervallet. Använd symmetrin och lägg till eller dra ifrån hela varv enligt uppgiften.'};
 if(nums.some(match))return {status:'wrong',known:true,text:'En av vinklarna stämmer. Kontrollera hur du hittar den andra punkten på enhetscirkeln.'};
 return {status:'wrong',known:false,text:'Vi undersöker båda vinklarna ett mellanled i taget.'};
}
function previewAnswer(q,raw){
 if(!q.pairAngles)return preview(raw,q.unit);
 const parts=String(raw).split(';');
 if(parts.length>2||parts.some(x=>!x.trim()))throw Error('pair syntax');
 return parts.map((p,i)=>'<div aria-label="Vinkel '+(i+1)+'">'+preview(p,q.unit||'°')+'</div>').join('');
}

const map={nuclear:{0:'neutron',2:'alpha',7:'mass',10:'binding',11:'chain'},triangle:{3:'op',4:'adj',5:'hyp',7:'angle'},exact:{1:'diag',2:'exact45',4:'exact3060',5:'tan30',6:'end',7:'rational',8:'exactside'},circle:{2:'circlecheck',3:'coordinate',5:'tantwo',6:'symy',7:'symx',8:'turn',9:'sinEq',10:'cosEq',12:'turn',13:'periodPair'},decay:{3:'half',5:'half',6:'lambda',7:'activity',9:'carbon'},flux:{7:'rod',18:'flux',19:'flux',20:'flux',21:'flux'}};
function make(kind,i,serial=0,level=1){
 const id=map[kind]?.[i];if(!id)return null;
 const j=serial%12,k=2+j%5,l=1+j%4,hard=level>=2;
 let q={id,figure:'',steps:[],errors:[],unit:'',exact:true,rational:false,tolerance:0,expected:'',prompt:'',hint:'',follow:''};
 const set=(prompt,expected,unit,hint,steps,errors=[],extra={})=>Object.assign(q,{prompt,expected:String(expected),unit,hint,steps,errors,...extra});
 const X=mi('x'),A=mi('A'),Z=mi('Z'),N=mi('N'),U=mi('U'),c=mi('c'),a=mi('a'),b=mi('b'),v=mi('v');
 const er=(value,feedback)=>({value:String(value),feedback});
 if(id==='neutron'){
 const pair=[[12,6],[23,11],[27,13],[35,17],[56,26],[63,29],[90,38],[127,53],[197,79],[208,82],[235,92],[238,92]][j];let [a0,z]=pair;
 set('En atomkärna har masstalet '+a0+' och atomnumret '+z+'. Hur många neutroner har kärnan?',a0-z,'','Masstalet är summan av protoner och neutroner.',[step('Samband',m(A,eq,Z,mo('+'),N)),step('Lös ut N',m(N,eq,A,minus,Z,eq,mn(a0),minus,mn(z),eq,mn(a0-z)))],[er(a0,'Det är masstalet. Dra bort antalet protoner.'),er(z,'Det är protonantalet, inte neutronantalet.')]);
 }else if(id==='alpha'){
 const [a0,z]=[[238,92],[226,88],[222,86],[210,84],[212,84],[232,90]][j%6],askZ=hard||j%2===1;
 set('En kärna med A = '+a0+' och Z = '+z+' avger en alfapartikel. Bestäm dotterkärnans '+(askZ?'atomnummer.':'masstal.'),askZ?z-2:a0-4,'','Alfapartikeln innehåller två protoner och två neutroner.',[step('Bevara masstalet',m(sub('A',1),eq,mn(a0),minus,mn(4),eq,mn(a0-4))),step('Bevara laddningen',m(sub('Z',1),eq,mn(z),minus,mn(2),eq,mn(z-2)))],[er(askZ?z-4:a0-2,'Skilj mellan de två protonerna och alla fyra nukleonerna.')]);
 }else if(id==='mass'){
 const free=(200+j*20)/100,delta=(2+j%7)/1000,bound=Number((free-delta).toFixed(3));
 set('Konstruerade övningsvärden: fria nukleoner har tillsammans massan '+fmt(free)+' u. Den bundna kärnan har massan '+fmt(bound)+' u. Bestäm massdefekten.',fmt(delta),'u','Massdefekten är fri massa minus bunden massa.',[step('Samband',m(mi('Δm'),eq,mi('m')+'<mtext> fria</mtext>',minus,mi('m')+'<mtext> kärna</mtext>')),step('Beräkna',m(mi('Δm'),eq,mn(fmt(free)),minus,mn(fmt(bound)),eq,mn(fmt(delta)),unit('u')))],[er(-delta,'Massdefekten i denna bindningsberäkning är positiv. Byt ordning på massorna.')]);
 }else if(id==='binding'){
 const count=4*(k+1),total=count*(hard?8.5:7+j%3);
 set('Konstruerad kärna: A = '+count+' och total bindningsenergi '+fmt(total)+' MeV. Bestäm bindningsenergin per nukleon.',fmt(total/count),'MeV/nukleon','Dividera total bindningsenergi med antalet nukleoner.',[step('Samband',m(fr(mi('E'),A),eq,fr(mn(fmt(total)),mn(count)))),step('Svar',m(fr(mi('E'),A),eq,mn(fmt(total/count)),unit('MeV/nukleon')))],[er(total,'Det är den totala energin. Vi söker energi per nukleon.')]);
 }else if(id==='chain'){
 const a0=238,count=l+2,a1=a0-4*count;
 set('Masstalet minskar från '+a0+' till '+a1+' i en tänkt kedja med alfa- och beta-minus-sönderfall. Hur många alfasteg krävs?',count,'','Beta-minus ändrar inte masstalet. Varje alfa minskar A med fyra.',[step('Förändringen',m(mi('ΔA'),eq,mn(a0),minus,mn(a1),eq,mn(4*count))),step('Antal alfasteg',m(N,eq,fr(mn(4*count),mn(4)),eq,mn(count)))],[er(4*count,'Du har hittat minskningen av masstalet. Varje alfasteg minskar det med fyra.')]);
 }else if(['op','adj','hyp','angle'].includes(id)){
 const ang=[30,35,40,45,50,55][j%6],known=8+2*k+(hard?4:0),sin=Math.sin(ang*Math.PI/180),cos=Math.cos(ang*Math.PI/180),tan=Math.tan(ang*Math.PI/180),round=n=>Math.round(n*100)/100;
 if(id==='op'||id==='adj'){
 const f=id==='op'?'tan':'cos',z=id==='op'?tan:cos,ans=round(known*z),fig=id==='op'?triangle(ang,'','x',known+' cm'):triangle(ang,known+' cm','','x');
 set('Vinkeln är '+ang+'° och '+(id==='op'?'närliggande katet':'hypotenusan')+' är '+known+' cm. Bestäm '+(id==='op'?'motstående':'närliggande')+' katet x. Avrunda till två decimaler i cm.',fmt(ans),'cm',id==='op'?'Tangens jämför motstående och närliggande katet.':'Cosinus jämför närliggande katet och hypotenusa.',[step('Välj kvot',m(fn(f,ang),eq,fr(X,mn(known)))),step('Multiplicera båda leden med den kända längden',m(X,eq,mn(known),mul,fn(f,ang))),step('Beräkna i gradläge',m(X,mo('≈'),mn(fmt(ans)),unit('cm')),id==='op'?triangle(ang,'',fmt(ans)+' cm',known+' cm','Beräknad katet.'):triangle(ang,known+' cm','',fmt(ans)+' cm','Beräknad katet.'))],[er(known/z,'Du kan ha dividerat i stället för att multiplicera. Kontrollera var x står i kvoten.'),er(known*(id==='op'?sin:sin),'Sinus jämför motstående katet och hypotenusa. Kontrollera vilka sidor som faktiskt är givna.'),...(id==='op'?[er(known*cos,'Cosinus jämför närliggande katet med hypotenusan. Vi känner inte hypotenusan här.')]:[])],{figure:fig,exact:false,tolerance:.00500001});
 }else if(id==='hyp'){
 const known=3+k;let ans=round(known/sin);
 set('Den motstående kateten är '+known+' cm och vinkeln är '+ang+'°. Bestäm hypotenusan c. Avrunda till två decimaler.',fmt(ans),'cm','Sinus är motstående katet delad med hypotenusan.',[step('Samband',m(fn('sin',ang),eq,fr(mn(known),c))),step('Multiplicera båda leden med c',m(c,mul,fn('sin',ang),eq,mn(known))),step('Dividera båda leden med sinusvärdet',m(c,eq,fr(mn(known),fn('sin',ang)))),step('Beräkna',m(c,mo('≈'),mn(fmt(ans)),unit('cm')),triangle(ang,fmt(ans)+' cm',known+' cm',''))],[er(known*sin,'Hypotenusan måste vara längre än kateten. Lös ut nämnaren.')],{figure:triangle(ang,'c',known+' cm',''),exact:false,tolerance:.00500001});
 }else{
 const pair=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41],[12,35,37]][j%6],adj0=pair[1]*k,hyp0=pair[2]*k,ang0=Math.acos(adj0/hyp0)*180/Math.PI,answer=round(ang0);
 const fig=triangle(ang0,hyp0+' cm','',adj0+' cm').replace(/>\d+(?:\.\d+)?°<\/text>/,'>v</text>').replace(/aria-label="[^"]*"/,'aria-label="Rätvinklig triangel med okänd vinkel v"');
 set('Närliggande katet är '+adj0+' cm och hypotenusan '+hyp0+' cm. Bestäm vinkeln v i grader, avrundad till två decimaler.',fmt(answer),'°','Cosinus använder närliggande katet och hypotenusa. Använd arccos i gradläge.',[step('Skriv cosinusekvationen',m(mi('cos'),v,eq,fr(mn(adj0),mn(hyp0)))),step('Använd arccos',m(v,eq,mi('arccos'),mo('('),fr(mn(adj0),mn(hyp0)),mo(')'))),step('Beräkna i grader',m(v,mo('≈'),mn(fmt(answer)),mo('°')),triangle(ang0,hyp0+' cm','',adj0+' cm').replace(/>\d+(?:\.\d+)?°<\/text>/,'>'+fmt(answer)+'°</text>'))],[er(adj0/hyp0,'Det är cosinusvärdet. Använd arccos för att få vinkeln.'),er(ang0*Math.PI/180,'Det kan vara vinkeln i radianer. Kontrollera gradläget.'),er(90-ang0,'Det kan vara den andra spetsiga vinkeln. Kontrollera referensvinkeln.')],{figure:fig,exact:false,tolerance:.00500001});
 }
 }else if(id==='diag'){
 const side=k+hard*3;
 set('En kvadrat har sidan '+side+' cm. Bestäm diagonalens exakta längd.',side+'*sqrt(2)','cm','Använd Pythagoras sats med två lika långa kateter.',[step('Pythagoras',m(sup(c,mn(2)),eq,sup(mn(side),mn(2)),mo('+'),sup(mn(side),mn(2)),eq,mn(2*side*side))),step('Positiv rot',m(c,eq,root(2*side*side),eq,mn(side),root(2),unit('cm')),triangle(45,side+'√2 cm',side+' cm',side+' cm'))],[er(2*side,'Diagonalen är inte summan av kateterna.')],{figure:triangle(45,'c',side+' cm',side+' cm')});
 }else if(id==='exact45'||id==='exact3060'||id==='tan30'||id==='end'){
 let f='sin',angle=45,expected='sqrt(2)/2',num=root(2),den=mn(2),h='Välj rätt katet i förhållande till den markerade vinkeln.',fig='';
 if(id==='exact45'){f=j%2?'cos':'sin';fig=triangle(45,'√2','1','1')}
 if(id==='exact3060'){angle=j%2?60:30;f=j%4<2?'sin':'cos';let half=(f==='sin'&&angle===30)||(f==='cos'&&angle===60);expected=half?'1/2':'sqrt(3)/2';num=half?mn(1):root(3);fig=triangle(angle,'2',angle===60?'√3':'1',angle===60?'1':'√3','Referensvinkeln är '+angle+'°.')}
 if(id==='tan30'){angle=[30,45,60][j%3];f='tan';expected=angle===30?'sqrt(3)/3':angle===45?'1':'sqrt(3)';num=angle===45?mn(1):root(3);den=angle===30?mn(3):mn(1);fig=angle===45?triangle(45,'√2','1','1'):triangle(angle,'2',angle===60?'√3':'1',angle===60?'1':'√3','Referensvinkeln är '+angle+'°.');h='Dividera sinus med cosinus och förenkla kvoten.'}
 if(id==='end'){angle=j%2?90:0;f=j%4<2?'sin':'cos';let e=(f==='sin'&&angle===90)||(f==='cos'&&angle===0)?1:0;expected=String(e);num=mn(e);den=mn(1);fig=circle(angle);h='Läs punktens koordinater vid ändläget.'}
 let final=den===mn(1)?num:fr(num,den),steps;
 if(id==='exact45')steps=[step('Välj kvot',m(fn(f,45),eq,fr(mn(1),root(2)))),step('Förläng med √2',m(fr(mn(1),root(2)),eq,fr(mn(1)+mul+root(2),root(2)+mul+root(2)),eq,fr(root(2),mn(2))))];
 else if(id==='tan30'){const sn=angle===30?mn(1):angle===45?root(2):root(3),cn=angle===30?root(3):angle===45?root(2):mn(1);steps=[step('Sätt in sinus och cosinus',m(fn('tan',angle),eq,fr(fr(sn,mn(2)),fr(cn,mn(2))))),step('Dividera och förenkla',m(fr(sn,cn),eq,final))];}
 else steps=[step('Välj koordinat eller sidroll',id==='end'?'Sinus är höjden och cosinus är den vågräta koordinaten.':((f==='sin'?'Motstående':'Närliggande')+' katet till '+angle+'° har längden '+(expected==='1/2'?'1':'√3')+'. Hypotenusan har längden 2.')),step('Exakt värde',m(fn(f,angle),eq,final))];
 set('Bestäm '+f+' '+angle+'° exakt'+(id==='end'?'.':' med heltal i nämnaren.'),expected,'',h,steps,[er(id==='tan30'?(angle===60?'sqrt(3)/3':'sqrt(3)'):id==='exact45'?'sqrt(2)':id==='end'?String(1-Number(expected)):expected==='1/2'?'sqrt(3)/2':'1/2','Kontrollera vilken kvot eller koordinat som hör till vinkeln.')],{figure:fig,rational:id!=='end'});
 }else if(id==='rational'){
 const r=j%2?2:3,num=k+hard*2;
 set('Skriv '+num+'/√'+r+' exakt med heltal i nämnaren.',num+'*sqrt('+r+')/'+r,'','Förläng med samma rot i täljare och nämnare.',[step('Förläng',m(fr(mn(num),root(r)),eq,fr(mn(num)+mul+root(r),root(r)+mul+root(r)))),step('Förenkla',m(eq,fr(mn(num)+root(r),mn(r))))],[er(num+'/'+r,'Även täljaren ska multipliceras med roten.')],{rational:true});
 }else if(id==='exactside'){
 const h=2*k+4;
 set('Hypotenusan är '+h+' cm och vinkeln är 45°. Bestäm motstående katet exakt.',k+2+'*sqrt(2)','cm','Sinus för 45° är roten ur två delad med två.',[step('Samband',m(fn('sin',45),eq,fr(X,mn(h)))),step('Sätt in och lös ut',m(X,eq,mn(h),mul,fr(root(2),mn(2)))),step('Svar',m(X,eq,mn(h/2),root(2),unit('cm')),triangle(45,h+' cm',h/2+'√2 cm',''))],[er(h/2,'En halv hypotenusa gäller vid 30°, inte 45°.')],{figure:triangle(45,h+' cm','x','')});
 }else if(id==='circlecheck'){
 const xx=[.6,.8,-.6,-.8][j%4],yy=(hard?.6:.8)*(j%2?-1:1),res=Number((xx*xx+yy*yy).toFixed(2));
 set('För punkten ('+fmt(xx)+'; '+fmt(yy)+'), beräkna x² + y² för att kontrollera enhetscirkeln.',fmt(res),'','Kvadrera båda koordinaterna före addition.',[step('Kvadrera',m(sup(row(mo('('),mn(fmt(xx)),mo(')')),mn(2)),mo('+'),sup(row(mo('('),mn(fmt(yy)),mo(')')),mn(2)),eq,mn(fmt(res)))),step('Tolka',res===1?'Summan är ett. Punkten ligger på enhetscirkeln.':res<1?'Summan är mindre än ett. Punkten ligger innanför enhetscirkeln.':'Summan är större än ett. Punkten ligger utanför enhetscirkeln.')],[er(xx+yy,'Koordinaterna ska kvadreras före addition.')]);
 }else if(id==='coordinate'||id==='tantwo'){
 let xx=(j%2?-.8:.6),yy=(j%4<2?1:-1)*Math.sqrt(1-xx*xx);yy=Number(yy.toFixed(1));const angle=Math.atan2(yy,xx)*180/Math.PI,f=j%2?'cos':'sin',answer=id==='tantwo'?fmt(yy)+'/'+fmt(xx):fmt(f==='cos'?xx:yy);
 set('P = ('+fmt(xx)+'; '+fmt(yy)+'). Bestäm '+(id==='tantwo'?'tangens exakt.':f+' v.'),answer,'',id==='tantwo'?'Tangens är y delat med x.':'Cosinus är x-koordinaten och sinus y-koordinaten.',[step('Läs koordinaterna',m(mi('cos'),v,eq,mn(fmt(xx)),mo(','),mi('sin'),v,eq,mn(fmt(yy)))),step('Svar',id==='tantwo'?m(mi('tan'),v,eq,fr(mn(fmt(yy)),mn(fmt(xx)))):m(mi(f),v,eq,mn(answer)))],[er(id==='tantwo'?fmt(xx)+'/'+fmt(yy):fmt(f==='cos'?yy:xx),'Du kan ha bytt plats på koordinaterna.')],{figure:circle(angle)});
 }else if(id==='symy'||id==='symx'||id==='turn'){
 const v0=20+5*j,other=id==='symy'?180-v0:id==='symx'?360-v0:v0+(hard?2:1)*360;
 set(id==='symy'?'Vilken annan vinkel i första halvvarvet har samma sinus som '+v0+'°?':id==='symx'?'Spegla punkten för '+v0+'° i x-axeln. Ange motsvarande vinkel mellan 0° och 360°.':'Lägg till '+(hard?'två hela varv':'ett helt varv')+' till '+v0+'°.',other,'°',id==='symy'?'Spegla i y-axeln. Höjden bevaras.':id==='symx'?'Spegla i x-axeln. Vinkeln byter tecken; välj sedan rätt intervall.':'Ett varv är 360°.',[step('Beräkna',id==='symy'?m(mn(180),minus,mn(v0),eq,mn(other),mo('°')):id==='symx'?m(mn(360),minus,mn(v0),eq,mn(other),mo('°')):m(mn(v0),mo('+'),mn(hard?2:1),mul,mn(360),eq,mn(other),mo('°'))),step('Tolka',id==='symy'?'Båda punkterna har samma y-koordinat.':id==='symx'?'x-koordinaten är oförändrad och y-koordinaten byter tecken.':'Punkten är densamma efter hela varv.',circle(other))],[er(id==='symy'?360-v0:id==='symx'?180-v0:v0,'Kontrollera speglingsaxeln eller antalet hela varv.')],{figure:circle(v0)});
 }else if(['sinEq','cosEq','periodPair'].includes(id)){
 const d=circleEquationData(id,j,hard),first=d.angles[0],second=d.angles[1],a1=fmt(Math.round(first*100)/100),a2=fmt(Math.round(second*100)/100),v1=sub('v',1),v2=sub('v',2),degree=x=>mn(x)+mo('°');
 let steps,prompt,hint;
 if(d.base){
  prompt='De två lösningarna inom ett varv är '+d.base[0]+'° och '+d.base[1]+'°. Bestäm båda motsvarande lösningarna i intervallet '+d.low+'° < v < '+d.high+'°. Skriv två vinklar med semikolon mellan.';
  hint='Lägg samma heltalsmultipel av 360° till var och en av de två lösningarna.';
  steps=[step('Båda lösningsserierna',m(v,eq,degree(d.base[0]),mo('+'),mi('n'),mul,degree(360))+m(v,eq,degree(d.base[1]),mo('+'),mi('n'),mul,degree(360))+p('n är ett heltal.'),circleEquationFigure(d,2)),step('Välj antal hela varv',m(mi('n'),eq,mn(d.turns))),step('Sätt in i båda serierna',m(v1,eq,degree(d.base[0]),mo('+'),mn(d.turns),mul,degree(360),eq,degree(a1))+m(v2,eq,degree(d.base[1]),mo('+'),mn(d.turns),mul,degree(360),eq,degree(a2))),step('Kontrollera intervallet',m(degree(d.low),mo('<'),degree(a1),mo('<'),degree(a2),mo('<'),degree(d.high))+p('Båda vinklarna ligger i intervallet. Varje punkt återkommer en gång per helt varv.'),circleEquationFigure(d,2))];
 }else{
  prompt='Lös '+d.f+' v = '+fmt(d.value)+' för 0° < v < 360°. Ange båda vinklarna i grader, avrundade till två decimaler. Skilj dem åt med semikolon.';
  hint=d.f==='sin'?'Använd arcsin i gradläge och hitta den andra vinkeln genom 180° − v₁.':'Använd ±arccos i gradläge. Flytta den negativa vinkeln till intervallet genom att lägga till 360°.';
  const arc=mi(d.f==='sin'?'arcsin':'arccos')+mo('(')+mn(fmt(d.value))+mo(')');
  steps=d.f==='sin'?[
   step('Första vinkeln',m(v1,eq,arc,mo('≈'),degree(a1)),circleEquationFigure(d,1)),
   step('Spegla i y-axeln',m(v2,eq,degree(180),minus,v1,mo('≈'),degree(180),minus,degree(a1)),circleEquationFigure(d,2)),
   step('Svar',m(v1,mo('≈'),degree(a1))+m(v2,mo('≈'),degree(a2))+p('Båda punkterna har samma y-koordinat. Avrunda först i slutsvaren.'),circleEquationFigure(d,2))
  ]:[
   step('Arcus och två tecken',m(v,eq,mo('±'),arc,mo('≈'),mo('±'),degree(a1)),circleEquationFigure(d,1)),
   step('Första positiva vinkeln',m(v1,mo('≈'),degree(a1))),
   step('Flytta den negativa vinkeln ett varv',m(v2,eq,minus,arc,mo('+'),degree(360))+m(v2,mo('≈'),minus,degree(a1),mo('+'),degree(360)),circleEquationFigure(d,2)),
   step('Svar',m(v1,mo('≈'),degree(a1))+m(v2,mo('≈'),degree(a2))+p('Båda punkterna har samma x-koordinat och vinklarna ligger i intervallet. Avrunda först i slutsvaren.'),circleEquationFigure(d,2))
  ];
 }
 set(prompt,a1+'; '+a2,'°',hint,steps,[],{pairAngles:d.angles,pairLow:d.low,pairHigh:d.high,exact:d.exact,tolerance:d.exact?0:.0050000001,figure:circleEquationFigure(d,d.base?2:0)});
 }else if(id==='half'){
 const halves=hard?4:1+j%3,n0=16*(20+5*j),answer=n0/2**halves;
 set('Ett prov har '+n0+' moderkärnor. Hur många återstår i den statistiska modellen efter '+halves+(halves===1?' halveringstid?':' halveringstider?'),answer,'','Varje halveringstid återstår hälften av föregående antal.',[step('Halveringslagen',m(N,eq,sub('N',0),mul,sup(row(mo('('),fr(mn(1),mn(2)),mo(')')),mi('t/T½')))),step('Sätt in',m(N,eq,mn(n0),mul,sup(row(mo('('),fr(mn(1),mn(2)),mo(')')),mn(halves)),eq,mn(answer)),graphDecay(n0,halves,true))],[er(n0/2,'Det är resultatet efter en halveringstid. Upprepa för varje halvering.')],{figure:graphDecay(n0,halves,false)});
 }else if(id==='lambda'||id==='activity'){
 const T=10*(2+j%5),n0=1600+400*j,halves=hard?3:2,lambda=Math.LN2/T,n=n0/2**halves,answer=id==='lambda'?Number(lambda.toFixed(4)):Number((lambda*n).toFixed(2));
 set(id==='lambda'?'Halveringstiden är '+T+' s. Beräkna sönderfallskonstanten med fyra decimaler.':'N₀ = '+n0+' kärnor, halveringstiden '+T+' s. Bestäm aktiviteten efter '+(T*halves)+' s, med två decimaler.',fmt(answer),id==='lambda'?'s⁻¹':'Bq','Sönderfallskonstanten är ln 2 delat med halveringstiden i sekunder.',[step('Sönderfallskonstanten',m(mi('λ'),eq,fr(mi('ln')+mn(2),mn(T)),unit('s⁻¹'))),...(id==='lambda'?[step('Svar',m(mi('λ'),mo('≈'),mn(fmt(answer)),unit('s⁻¹')))]:[step('Antal kvar',m(N,eq,mn(n0),mul,sup(row(mo('('),fr(mn(1),mn(2)),mo(')')),mn(halves)),eq,mn(n))),step('Aktiviteten',m(A,eq,mi('λ'),N,eq,fr(mi('ln')+mn(2),mn(T)),mul,mn(n)),graphDecay(n0,halves,true)),step('Svar',m(A,mo('≈'),mn(fmt(answer)),unit('Bq'))+p('Behåll det oavrundade värdet på sönderfallskonstanten i mellanleden.'))])],id==='activity'?[er(lambda*n0,'Du har räknat startaktiviteten. Använd antalet moderkärnor som återstår.')]:[],{exact:false,tolerance:id==='lambda'?.0000500001:.00500001});
 }else if(id==='carbon'){
 const h=1+j%4;
 set('Ett fynd har kvar 1/'+2**h+' av den ursprungliga kol-14-halten. Uppskatta åldern med halveringstiden 5730 år.',h*5730,'år','Bestäm först antalet halveringstider.',[step('Andelen',m(sup(row(mo('('),fr(mn(1),mn(2)),mo(')')),mn(h)),eq,fr(mn(1),mn(2**h)))),step('Ålder',m(mi('t'),eq,mn(h),mul,mn(5730),eq,mn(h*5730),unit('år')))],[]);
 }else if(id==='rod'){
 const B=(2+j%5)/10,L=20+10*(j%4),speed=hard?4:2,answer=B*L/100*speed;
 set('Staven, farten och magnetfältet är parvis vinkelräta. B = '+fmt(B)+' T, L = '+L+' cm, v = '+speed+' m/s. Beräkna spänningens belopp.',fmt(answer),'V','Omvandla längden från centimeter till meter först.',[step('Längden',m(mi('L'),eq,mn(L),unit('cm'),eq,mn(fmt(L/100)),unit('m'))),step('Samband',m(U,eq,mi('B'),mi('L'),mi('v'))),step('Beräkna',m(U,eq,mn(fmt(B)),mul,mn(fmt(L/100)),mul,mn(speed),eq,mn(fmt(answer)),unit('V')))],[er(answer*100,'Du verkar ha satt in centimeter i stället för meter.')]);
 }else if(id==='flux'){
 const delta=[4,-4,1,2,-2,6,-6,8,-8,3,-3,-1][j],dt=[.2,.4,.5,.8][j%4],turns=100*(hard?3:1+j%2),answer=-turns*delta*.001/dt;
 set('Med lektionens valda positiva orientering ändras flödet genom varje varv med '+fmt(delta)+' mWb på '+fmt(dt)+' s. Spolen har '+turns+' varv. Bestäm medelspänningen med tecken.',fmt(answer),'V','Omvandla mWb till Wb. Minustecknet i induktionslagen anger polariteten.',[step('Flödesändringen',m(mi('ΔΦ'),eq,mn(fmt(delta)),mul,sup(mn(10),row(minus,mn(3))),eq,mn(fmt(delta*.001)),unit('Wb')),graphFlux(delta,dt,true,turns)),step('Induktionslagen',m(U,eq,minus,N,mul,fr(mi('ΔΦ'),mi('Δt')))),step('Sätt in',m(U,eq,minus,mn(turns),mul,fr(mn(fmt(delta*.001)),mn(fmt(dt))),eq,mn(fmt(answer)),unit('V')))],[er(-answer,'Kontrollera minustecknet i induktionslagen.'),er(answer*1000,'Kom ihåg att en milliwéber är en tusendels weber.')],{figure:graphFlux(delta,dt,false,turns)});
 }
 if(id==='half'&&i===3){
 const halves=hard?4:1+j%3,n0=16*(20+5*j);
 q.steps=Array.from({length:halves},(_,t)=>step('Halvering '+(t+1),m(mn(n0/2**t),mul,fr(mn(1),mn(2)),eq,mn(n0/2**(t+1))),t===halves-1?graphDecay(n0,halves,true):undefined));
 }
 if(id==='activity'){
 const T=10*(2+j%5),n0=1600+400*j;
 q.steps.splice(1,0,step('Startaktiviteten',m(sub('A',0),eq,mi('λ'),sub('N',0),eq,fr(mi('ln')+mn(2),mn(T)),mul,mn(n0),mo('≈'),mn(fmt(Math.round(Math.LN2/T*n0*100)/100)),unit('Bq'))));
 }
 if(id==='lambda'){const T=10*(2+j%5);q.errors.push(er(1/T,'Det kan vara inversen av halveringstiden. Sönderfallskonstanten innehåller också ln 2.'),er(T/Math.LN2,'Sönderfallskonstanten har enheten invers tid. Kontrollera vilken storhet som står i nämnaren.'));}
 if(id==='carbon'){const h=1+j%4;q.errors.push(er(h,'Det kan vara antalet halveringstider. Vi söker åldern i år.'),er(5730/2**h,'Den återstående andelen är inte samma sak som en andel av halveringstiden. Följ halveringarna.'));}
 if(!q.expected)throw Error('missing task');
 if(q.pairAngles)q.expected.split(';').forEach(parse);
 else {
  const expected=parse(q.expected);
  // A distractor is useful only when it differs from every accepted answer.
  q.errors=q.errors.filter(e=>{try{const candidate=parse(e.value);return !same(candidate,expected)&&(q.exact||Math.abs(val(candidate)-val(expected))>q.tolerance)}catch{return true}});
 }
 return q;
}

/* Checkpoints are authored by lesson and task type, not inferred from a student's final answer.
 * A wrong answer is evidence about this checkpoint only; it is not a diagnosis of the learner.
 * Numeric checkpoints use the same bounded exact parser. Concept choices are explicit.
 */
function diagnose(q,kind,i,serial=0,level=1){
 const j=serial%12,k=2+j%5,l=1+j%4,hard=level>=2,id=kind==='newton'?'newton':map[kind]?.[i],out=[];
 const c=(prompt,choices,correct,explain,stepIndex=null)=>out.push({type:'choice',prompt,choices,correct,explain,stepIndex});
 const n=(prompt,expected,unit,explain,stepIndex=null,tolerance=0)=>out.push({type:'number',prompt,expected:String(expected),unit,explain,stepIndex,tolerance});
 const role=(f)=>c('Vilken kvot använder du?', ['Motstående katet / hypotenusa','Närliggande katet / hypotenusa','Motstående katet / närliggande katet'],f==='sin'?0:f==='cos'?1:2,'Sinus använder motstående katet och hypotenusa, cosinus närliggande katet och hypotenusa, tangens båda kateterna. Utgå från referensvinkeln.');
 const axis=(f)=>c('Vilken koordinat behöver du läsa?', ['x-koordinaten','y-koordinaten'],f==='cos'?0:1,'På enhetscirkeln är cosinus x-koordinaten och sinus y-koordinaten.');
 const kg=(mass,st)=>n('Skriv massan i kilogram.',fmt(mass),'kg','Ett kilogram är 1000 gram. Dividera gramvärdet med 1000.',st);
 const signs=(dir)=>c('Hur ska de två krafterna räknas samman när höger är positivt?', ['Addera beloppen','Första kraften minus den andra'],dir===1?0:1,'Krafter med samma riktning har samma tecken. En kraft åt vänster får minustecken när höger valts positivt.');
 if(id==='neutron'){
 const [A,Z]=[[12,6],[23,11],[27,13],[35,17],[56,26],[63,29],[90,38],[127,53],[197,79],[208,82],[235,92],[238,92]][j];
 c('Vad anger masstalet A?',['Antalet protoner','Antalet protoner och neutroner tillsammans','Antalet neutroner'],1,'Masstalet räknar alla nukleoner. Atomnumret räknar protonerna.');
 n('Hur många protoner finns i kärnan?',Z,'','Atomnumret Z är protonantalet.');
 c('Hur får du neutronantalet?',['A + Z','Z − A','A − Z'],2,'Dra bort protonerna från det totala antalet nukleoner.');
 }else if(id==='alpha'){
 const askZ=hard||j%2===1;
 n('Hur många protoner innehåller en alfapartikel?',2,'','Alfapartikeln är en heliumkärna med två protoner och två neutroner.');
 n('Hur många nukleoner innehåller alfapartikeln?',4,'','Två protoner plus två neutroner ger fyra nukleoner.');
 c('Vilken förändring ska du använda för den sökta storheten?',['A minskar med fyra','Z minskar med två','Båda ökar'],askZ?1:0,'Masstal och atomnummer bevaras totalt i reaktionen: dotterkärnan förlorar fyra nukleoner, varav två protoner.');
 }else if(id==='mass'){
 c('Vilken massa är större i denna bindningsmodell?',['De fria nukleonernas sammanlagda massa','Den bundna kärnans massa'],0,'En bunden kärna har mindre massa än de fria nukleonerna tillsammans.');
 c('Vilken differens ger positiv massdefekt?',['Bunden massa − fri massa','Fri massa − bunden massa'],1,'Massdefekten är den fria massan minus den bundna massan. Behåll enheten u tills differensen är beräknad.');
 }else if(id==='binding'){
 n('Hur många nukleoner ska energin fördelas på?',4*(k+1),'','Masstalet A är antalet nukleoner.');
 c('Vilken operation ger bindningsenergi per nukleon?',['Multiplicera energin med A','Dividera energin med A'],1,'Energi per nukleon betyder total energi delad med antal nukleoner.');
 }else if(id==='chain'){
 n('Hur mycket minskar masstalet totalt?',4*(l+2),'','Beräkna startmasstalet minus slutmasstalet.');
 n('Hur mycket minskar A vid ett alfasteg?',4,'','Alfa för bort fyra nukleoner. Beta-minus ändrar inte A.');
 c('Hur får du antalet alfasteg?',['Dividera minskningen med fyra','Multiplicera minskningen med fyra'],0,'Varje steg står för fyra av de nukleoner som försvunnit från moderkärnan.');
 }else if(['op','adj','hyp','angle'].includes(id)){
 if(id==='angle'){
 const pair=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41],[12,35,37]][j%6];
 role('cos');n('Vad är kvoten mellan närliggande katet och hypotenusa? Ange som bråk.',pair[1]+'/'+pair[2],'','Förkorta gärna kvoten. Den är cosinusvärdet, inte vinkeln.',0);
 c('Hur får du vinkeln ur cosinusvärdet?',['cos','arccos','arcsin'],1,'Använd inversfunktionen arccos i gradläge.');
 }else{
 role(id==='op'?'tan':id==='adj'?'cos':'sin');
 c('Hur löser du ut den sökta längden?',['Multiplicera den kända längden med trigonometriska värdet','Dividera den kända längden med trigonometriska värdet'],id==='hyp'?1:0,id==='hyp'?'Hypotenusan står i nämnaren. Multiplicera först med hypotenusan och dividera därefter med sinus.':'Den sökta kateten står i täljaren. Multiplicera båda led med den kända längden.',id==='hyp'?2:1);
 c('Vilket rimlighetsvillkor gäller?',['Hypotenusan är kortare än kateten','Hypotenusan är längre än kateten'],1,'Hypotenusan ligger mitt emot den räta vinkeln och är triangelns längsta sida.');
 }
 }else if(id==='diag'){
 const side=k+hard*3;
 c('Vilket samband använder du för diagonalen?',['c = a + b','c² = a² + b²','c² = a² − b²'],1,'Diagonalen är hypotenusan i en rätvinklig triangel.');
 n('Vad är diagonalens kvadrat i cm²?',2*side*side,'cm²','Kvadrera båda lika långa kateterna och addera.',0);
 c('Vilken rot väljer du för en längd?',['Den positiva kvadratroten','Den negativa kvadratroten'],0,'En längd är positiv. Behåll rotuttrycket exakt.');
 }else if(['exact45','exact3060','tan30','end'].includes(id)){
 let f=id==='tan30'?'tan':id==='exact45'?(j%2?'cos':'sin'):j%4<2?'sin':'cos';
 if(id==='end'){axis(f);c('Var finns punkten i det givna ändläget?',['På positiva x-axeln','På positiva y-axeln'],j%2?1:0,'0° ligger på positiva x-axeln, 90° på positiva y-axeln. Läs koordinaterna.');}
 else{
 if(id==='tan30')c('Vilken kvot ger tangens från sinus och cosinus?',['sin v / cos v','cos v / sin v'],0,'Tangens är sinus genom cosinus. Använd de exakta bråken innan du förenklar.');else role(f);
 if(id==='exact45')n('Om kateterna är 1, vad är hypotenusan exakt?','sqrt(2)','','Pythagoras: hypotenusan är roten ur summan 1² + 1².');
 else if(id==='exact3060'||id==='tan30'){let angle=id==='tan30'?[30,45,60][j%3]:j%2?60:30;if(angle===45)n('Vad är hypotenusan om båda kateterna är 1?','sqrt(2)','','Använd Pythagoras på den halva kvadraten.');else n('I den halva liksidiga triangeln är korta kateten 1 och hypotenusan 2. Hur lång är långa kateten?','sqrt(3)','','Pythagoras ger roten ur 4 − 1.');}
 c('Hur får du ett exakt svar?',['Behåll bråk och rotuttryck','Avrunda alltid till tre decimaler'],0,'Ett avrundat decimaltal är inte ett exakt rotuttryck. Förläng vid behov med samma rot i täljare och nämnare.');
 }
 }else if(id==='rational'){
 const r=j%2?2:3;
 n('Vilken faktor ska du förlänga både täljare och nämnare med?','sqrt('+r+')','','Multiplicera båda med samma rot. Bråkets värde ändras inte.');
 n('Vad blir nämnaren efter förlängningen?',r,'','Roten multiplicerad med sig själv ger talet under rottecknet.');
 }else if(id==='exactside'){
 role('sin');n('Vad är sinus för 45° exakt?','sqrt(2)/2','','De lika långa kateterna ger kvoten 1/√2, som kan förlängas.');
 c('Vad gör du med hypotenusans längd för att lösa ut kateten?',['Multiplicerar med sinusvärdet','Dividerar med sinusvärdet'],0,'Multiplicera båda led med hypotenusan så blir kateten ensam.');
 }else if(id==='circlecheck'){
 const xx=[.6,.8,-.6,-.8][j%4],yy=(hard?.6:.8)*(j%2?-1:1);
 n('Vad blir x²?',fmt(xx*xx),'','Kvadrera hela x-koordinaten, inklusive eventuellt minustecken.');
 n('Vad blir y²?',fmt(yy*yy),'','Kvadraten av ett negativt tal är positiv.');
 c('Vilket villkor gäller för en punkt på enhetscirkeln?',['x + y = 1','x² + y² = 1'],1,'Radien är 1. Pythagoras ger summan av koordinaternas kvadrater.');
 }else if(id==='coordinate'||id==='tantwo'){
 const xx=j%2?-.8:.6,yy=Number(((j%4<2?1:-1)*Math.sqrt(1-xx*xx)).toFixed(1));
 if(id==='coordinate'){axis(j%2?'cos':'sin');c('Vilket tecken har den sökta koordinaten?',['Positivt','Negativt'],(j%2?xx:yy)>0?0:1,'Läs punktens läge: vänster och nedåt är negativa koordinater.');}
 else{n('Ange cosinus, alltså x-koordinaten.',fmt(xx),'','Cosinus läses längs x-axeln.');n('Ange sinus, alltså y-koordinaten.',fmt(yy),'','Sinus läses längs y-axeln.');c('Vilken division ger tangens?',['x/y','y/x'],1,'Tangens är sinus genom cosinus. Behåll koordinaternas tecken.');}
 }else if(id==='symy'||id==='symx'||id==='turn'){
 const v0=20+5*j;
 if(id==='turn'){n('Hur många grader är ett helt varv?',360,'°','Ett helt varv är 360°.');n('Hur många grader ska läggas till totalt?',hard?720:360,'°','Multiplicera antalet hela varv med 360.');}
 else{c('Vilken koordinat bevaras vid den aktuella speglingen?',['x','y'],id==='symy'?1:0,'Vid spegling i y-axeln bevaras höjden y. Vid spegling i x-axeln bevaras x.');
 c('Vilket vinkeluttryck ger den efterfrågade punkten?',['180° − v','360° − v'],id==='symy'?0:1,id==='symy'?'Spegling i y-axeln ger supplementvinkeln.':'Spegling i x-axeln ger −v, och ett helt varv läggs till för rätt intervall.');}
 }else if(['sinEq','cosEq','periodPair'].includes(id)){
 const d=circleEquationData(id,j,hard);
 if(d.base){
  c('Hur många lösningsserier måste vi behålla?',['En','Två'],1,'De två punkterna ger var sin lösningsserie.');
  n('Hur många hela varv ska läggas till för att komma in i intervallet?',d.turns,'','Varje helt varv är 360°. Jämför intervallets nedre gräns med 0°.');
  c('Till vilka grundvinklar ska hela varv läggas?',['Endast den mindre vinkeln','Båda vinklarna'],1,'Lägg n·360° till var och en. Kontrollera sedan intervallet.');
 }else{
  axis(d.f);
  c('Vilken inversfunktion använder du först?',['arcsin','arccos'],d.f==='sin'?0:1,'Använd inversfunktionen som hör till ekvationen, i gradläge.');
  n('Ange den positiva arcusvinkeln, avrundad till två decimaler.',fmt(d.first),'°','Använd '+(d.f==='sin'?'arcsin':'arccos')+' på det givna värdet i gradläge. Behåll oavrundat värde för den andra vinkeln.',null,.00500001);
  c('Vilken symmetri ger den andra punkten?',['Spegling i y-axeln','Spegling i x-axeln'],d.f==='sin'?0:1,d.f==='sin'?'Samma sinus betyder samma y-koordinat.':'Samma cosinus betyder samma x-koordinat.');
  c('Hur får du den andra vinkeln i intervallet?',['180° − v₁','−v₁ + 360°'],d.f==='sin'?0:1,d.f==='sin'?'Speglingen i y-axeln ger supplementvinkeln.':'Den negativa arcusvinkeln har rätt cosinus. Lägg till 360° för att få den inom intervallet.');
 }
 }else if(id==='half'){
 const halves=hard?4:1+j%3,n0=16*(20+5*j);
 c('Vad återstår efter varje halveringstid?',['Hälften av det föregående antalet','Hälften av startantalet subtraheras varje gång'],0,'Det är en andel av det aktuella antalet som försvinner, inte ett fast antal.');
 if(halves>1)n('Hur många återstår efter den första halveringstiden?',n0/2,'','Dela startantalet med två. Fortsätt därefter från det nya antalet.');
 n('Hur många halveringsfaktorer ska användas?',halves,'','Antalet halveringstider anger hur många gånger faktorn 1/2 ska användas.');
 }else if(id==='lambda'||id==='activity'){
 const T=10*(2+j%5),n0=1600+400*j,halves=hard?3:2;
 c('Vilken formel ger sönderfallskonstanten?',['T½ / ln 2','ln 2 / T½','1 / T½'],1,'Efter T½ återstår hälften. Därför är sönderfallskonstanten ln 2 delat med halveringstiden.');
 if(id==='lambda')c('Vilken enhet får konstanten när tiden anges i sekunder?',['s','s⁻¹','Bq·s'],1,'Logaritmen är dimensionslös. Division med sekunder ger inversa sekunder.');
 else{n('Beräkna sönderfallskonstanten i s⁻¹ (minst fyra decimaler).',fmt(Math.LN2/T),'s⁻¹','Dividera ln 2 med halveringstiden i sekunder. Använd oavrundat värde vidare.',0,.000050001);
 n('Hur många halveringstider har gått?',halves,'','Dividera tiden med halveringstiden.');
 n('Hur många moderkärnor återstår?',n0/2**halves,'','Halvera startantalet så många gånger som tiden anger.',2);
 c('Vilket antal används för den aktuella aktiviteten?',['Startantalet','Det återstående antalet'],1,'Aktivitet vid tiden t är sönderfallskonstanten gånger antalet kvarvarande moderkärnor.');}
 }else if(id==='carbon'){
 n('Hur många halveringstider motsvarar den återstående andelen?',1+j%4,'','Följ andelarna 1/2, 1/4, 1/8, 1/16 tills du når den givna andelen.');
 c('Hur får du åldern i år?',['Dividera antalet halveringstider med 5730','Multiplicera antalet halveringstider med 5730'],1,'Varje halveringstid för kol-14 motsvarar 5730 år i modellen.');
 }else if(id==='rod'){
 const L=20+10*(j%4);
 n('Skriv stavens längd i meter.',fmt(L/100),'m','En centimeter är en hundradels meter.',0);
 c('Vilket samband gäller för beloppet när B, L och v är parvis vinkelräta?',['U = BLv','U = Bv/L','U = BL/v'],0,'Sätt magnetkraftens och den elektriska kraftens belopp lika och lös ut U.');
 }else if(id==='flux'){
 const delta=[4,-4,1,2,-2,6,-6,8,-8,3,-3,-1][j],dt=[.2,.4,.5,.8][j%4],turns=100*(hard?3:1+j%2);
 n('Omvandla flödesändringen till weber, med tecken.',fmt(delta*.001),'Wb','Prefixet milli betyder 10⁻³. Behåll förändringens tecken.',0);
 c('Vad är flödesgrafens lutning?',['Flödets höjd','Flödesändring / tidsintervall'],1,'Lutningen beror på förändring per tid, inte flödets höjd.');
 n('Beräkna lutningen i Wb/s (minst fyra decimaler).',fmt(delta*.001/dt),'Wb/s','Dividera flödesändringen i weber med tidsintervallet i sekunder.',null,.000050001);
 c('Vilket tecken får medelspänningen i uppgiftens orientering?',['Positivt','Negativt','Noll'],delta<0?0:delta>0?1:2,'Induktionslagens minustecken vänder förändringens tecken. Konstant flöde ger noll.');
 }else if(id==='newton'){
 if(i===0){c('Vad betyder det att lådan står still hela tiden?',['Alla krafter är noll','Kraftresultanten är noll'],1,'Hastigheten ändras inte, alltså är accelerationen och resultanten noll. Enskilda krafter kan finnas.');c('Åt vilket håll verkar vilofriktionen här?',['Åt höger','Åt vänster'],1,'Vilofriktionen motverkar tendensen till glidning åt höger.');}
 else if(i===1||i===3||i===4){
 let mass=i===4?(40+10*k)/1000:10*(k+1),f1=i===4?3+j%5:10*(k+3),f2=i===4?2+(j+2)%5:10*(2+(j+2)%5),dir=i===4&&j%3===0?1:-1;
 if(i===1){mass=50;f1=[150,200,250][j%3];f2=100;dir=-1;}
 signs(dir);
 if(i!==1){n('Vilken kraftresultant får du, med tecken?',f1+dir*f2,'N','Räkna med krafttecknen, inte bara beloppen.',1);if(i===4)kg(mass,2);c('Hur beräknas accelerationen när resultanten är känd?',['Resultant × massa','Resultant / massa'],1,'Lös ut a ur kraftlagen. Massan ska vara i kilogram.');}
 else c('Vad betyder en positiv kraftresultant här?',['Riktad åt höger','Riktad åt vänster'],0,'Höger valdes som positiv riktning.');
 }else if(i===2){let ask=hard?'mass':j%3===0?'force':'acc';c('Vilket är kraftlagens samband?',['Fres = m/a','Fres = ma','Fres = a/m'],1,'Kraftresultanten är massan gånger accelerationen.');c('Vilken operation löser ut den sökta storheten?',['m gånger a','Fres delat med a','Fres delat med m'],ask==='force'?0:ask==='mass'?1:2,'Isolera den sökta storheten genom samma operation i båda led.');}
 else if(i===5||i===6){const pair=[[3,4],[5,12],[8,15],[7,24],[9,12],[6,8]][j%6],f1=i===6?k:pair[0],f2=i===6?k:pair[1],mass=(40+10*k)/1000;
 c('Var går resultanten i parallellogrammet?',['Längs diagonalen från gemensam startpunkt','Längs en av de två kraftpilarna'],0,'Rita parallellogrammet från krafternas gemensamma startpunkt. Diagonalen visar resultanten.',0);
 n('Vad är resultantens kvadrat i N²?',f1*f1+f2*f2,'N²','Använd Pythagoras: addera kvadraterna av de vinkelräta krafternas belopp.');kg(mass,2);
 c('När ska rotuttrycket avrundas?',['Innan kraftlagen används','Först i slutsvaret'],1,'Behåll den oavrundade resultanten så att du inte förlorar precision.');
 }else if(i===7){
 const ma=(200+50*k)/1000,mb=(50+25*(j%4))/1000;
 c('Vilket system väljer du först?',['Bara vagnen','Både vagnen och den hängande vikten'],1,'Båda massorna accelereras. Trådkrafterna är interna i det hela systemet.',0);
 n('Vad är den totala massan?',fmt(ma+mb),'kg','Addera vagnens massa och den hängande viktens massa.');
 n('Vad är den drivande tyngdkraftens belopp?',fmt(mb*9.82),'N','Endast den hängande viktens tyngdkraft driver det friktionsfria systemet längs rörelsen.');
 if(hard||j%2===1)c('Vilket system väljer du när spännkraften ska beräknas?',['Vagnen ensam','Hela systemet'],0,'Spännkraften är den horisontella resultanten på vagnen ensam. Använd vagnens massa gånger systemets acceleration.');
 }}

 // Short worked prerequisite examples: different numbers than the main problem
 // where possible. These do not replace the original problem or give a mastery verdict.
 const foundations={
 sinEq:['Sinus är punktens höjd, alltså y-koordinaten.','Arcsin ger en vinkel från ett sinusvärde.','Kontrollera gradläge. En halv sinus ger 30° med arcsin.','Speglingen (x;y) till (−x;y) behåller höjden.','Om den första vinkeln är 30° får den andra vinkeln 180°−30° = 150°.'],
 cosEq:['Cosinus är punktens x-koordinat.','Arccos ger en vinkel från ett cosinusvärde.','Kontrollera gradläge. Arccos(−0,5) ger 120°.','Speglingen (x;y) till (x;−y) behåller x-koordinaten.','Exempel: −120° + 360° = 240°. Punkten ligger kvar men vinkeln blir positiv.'],
 periodPair:['Varje punkt på cirkeln återkommer efter 360°. Två punkter ger två serier.','Intervallet 720° till 1080° ligger två hela varv efter grundintervallet 0° till 360°.','Exempel: 30° och 150° blir 390° och 510° efter ett helt varv.'],
 neutron:['I en kärna med 8 protoner och 9 neutroner är atomnumret 8 och masstalet 17.','Atomnumret är alltid protonantalet. En kärna med Z = 5 har fem protoner.','Om 17 nukleoner innehåller 8 protoner återstår 17 − 8 = 9 neutroner.'],
 alpha:['En heliumkärna har två protoner. Alfapartikeln är just en heliumkärna.','Två protoner och två neutroner bildar tillsammans fyra nukleoner.','Vid alfa måste både masstal och laddning bevaras totalt: exempelvis 210 − 4 = 206 för A och 84 − 2 = 82 för Z.'],
 mass:['Bindning innebär att energi frigörs. Massan för det bundna systemet är lägre än för de fria delarna.','Exempel med påhittade massor: 5,010 u − 5,000 u = 0,010 u. Skriv den större massan först.'],
 binding:['Masstalet 12 betyder tolv nukleoner sammanlagt.','Om en total energi på 60 MeV fördelas på 10 nukleoner blir det 6 MeV per nukleon.'],
 chain:['Om A går från 220 till 208 har A minskat med 12.','En alfapartikel tar med fyra nukleoner. En beta-minus-partikel ändrar inte antalet nukleoner.','En minskning med 12 motsvarar tre grupper om fyra: 12/4 = 3.'],
 op:['Tangens jämför de två kateterna. Den motstående ligger mitt emot referensvinkeln och den närliggande ligger intill.','Om 0,5 = x/10 kan båda leden multipliceras med 10: x = 5.','I en triangel med hypotenusan 10 cm kan ingen katet vara 12 cm.'],
 adj:['Den närliggande kateten ligger intill referensvinkeln, men är inte hypotenusan.','Om 0,8 = x/10 blir x = 0,8 · 10.','Hypotenusan är alltid längre än vardera kateten.'],
 hyp:['Sinus jämför motstående katet med hypotenusan. Identifiera vilken av dem som är okänd.','Om 0,5 = 3/c får du först 0,5c = 3 och sedan c = 3/0,5.','Om kateten är 3 cm måste hypotenusan vara längre än 3 cm.'],
 angle:['Cosinus jämför närliggande katet med hypotenusan.','En kvot som 12/15 kan förkortas med 3 till 4/5.','Om cos v = 0,5 ger arccos(0,5) vinkeln 60° i gradläge.'],
 diag:['En kvadrats diagonal delar kvadraten i två rätvinkliga trianglar.','Kateter 3 och 4 ger hypotenusans kvadrat 9 + 16 = 25.','Om c² = 25 och c är en längd, väljer vi c = 5, inte −5.'],
 exact45:['Båda kateterna i en halv kvadrat är lika långa. Sinus och cosinus blir därför samma kvot.','Med två kateter som båda är 1 får hypotenusan kvadraten 1 + 1.','Roten ur två är inte exakt samma som 1,414. Behåll roten vid exakt beräkning.'],
 exact3060:['En höjd i en liksidig triangel halverar basen och spetsvinkeln. Välj referensvinkel innan du namnger kateterna.','Om hypotenusan är 2 och korta kateten 1, är den långa katetens kvadrat 2² − 1².','Ett bråk kan förlängas med samma faktor i täljare och nämnare utan att värdet ändras.'],
 tan30:['Dividera bråk genom att multiplicera med det andra bråkets invers: (1/2)/(3/4) = (1/2)·(4/3).','Pythagoras: använd kateternas kvadrater eller dra av den kända katetens kvadrat från hypotenusans kvadrat.','Förenkla utan avrundning. Exempel: 1/√5 = √5/5.'],
 end:['På enhetscirkeln avläses cosinus längs x-axeln och sinus längs y-axeln.','Vinkeln mäts från positiva x-axeln. Ett kvarts varv moturs är 90°.'],
 rational:['Om du multiplicerar både täljare och nämnare med exempelvis √5 ändras inte bråkets värde.','Produkten √5·√5 är 5. Det är därför nämnaren blir ett rationellt heltal i denna typ av uppgift.'],
 exactside:['När motstående katet och hypotenusa jämförs används sinus.','En halv kvadrat ger två lika kateter och hypotenusan √2 när kateterna är 1.','Om k = x/10 multiplicerar du båda leden med 10 för att få x = 10k.'],
 circlecheck:['Kvadrera ett negativt tal med parentes: (−0,3)² = 0,09.','Exempel: (−0,4)² = 0,16.','Avståndet till origo är hypotenusan. För radie 1 gäller x² + y² = 1.'],
 coordinate:['Punkten (0,3; 0,4) har x = 0,3 och y = 0,4.','Till vänster om y-axeln är x negativt. Under x-axeln är y negativt.'],
 tantwo:['En punkts första koordinat är x, vilket motsvarar cosinus på enhetscirkeln.','En punkts andra koordinat är y, vilket motsvarar sinus på enhetscirkeln.','Två negativa tal i en kvot ger ett positivt tal: (−2)/(−3) = 2/3.'],
 symy:['Spegla punkten (2; 3) i y-axeln: den blir (−2; 3). Höjden ändras inte.','På övre halvvarvet är vinklarna till de speglade radierna tillsammans 180°.'],
 symx:['Spegla punkten (2; 3) i x-axeln: den blir (2; −3).','En vinkel på 20° speglad i x-axeln blir −20°, vilket också är 340° efter ett helt varv.'],
 turn:['Ett halvt varv är 180° och två halva varv är 360°.','Exempel: 10° plus två hela varv är 10° + 2·360° = 730°. Slutpunkten är densamma.'],
 half:['Exempel: 80 → 40 → 20. Det är hälften av föregående antal som återstår varje gång.','En halvering av 120 ger 60. Nästa halvering utgår från 60, inte 120.','Tre halveringstider betyder faktorn (1/2)³.'],
 lambda:['Halveringstiden är en tid; sönderfallskonstanten beskriver sönderfallssannolikheten per mycket kort tidsintervall och per moderkärna. En längre halveringstid ger en mindre konstant.','Om en dimensionslös storhet delas med tiden i sekunder får den enheten s⁻¹.'],
 activity:['Sambandet mellan halveringstid och sönderfallskonstant är λT½ = ln 2. Lös ut λ.','Exempel: T½ = 10 s ger λ = ln 2 / 10 s ≈ 0,06931 s⁻¹. Använd oavrundat värde vidare.','Om 15 minuter har gått och halveringstiden är 5 minuter har tre halveringstider gått.','Exempel: 800 kärnor efter två halveringstider ger 800/4 = 200.','A = λN. När antalet moderkärnor halveras för samma isotop halveras också aktiviteten.'],
 carbon:['Andelen 1/4 betyder två halveringar eftersom (1/2)·(1/2) = 1/4.','Om en annan isotop har halveringstiden 10 år, är tre halveringstider 30 år. Samma räknesätt gäller för kol-14.'],
 rod:['100 cm = 1 m. Exempel: 45 cm = 0,45 m.','Vid kraftjämvikt i den ideala staven är |q|vB = |q|U/L. Laddningens belopp förkortas och U löses ut.'],
 flux:['Milli betyder en tusendel. Exempel: −5 mWb = −0,005 Wb.','Grafens lutning beräknas som ändring i y-led delad med ändring i x-led.','Exempel: 0,006 Wb på 0,3 s ger lutningen 0,02 Wb/s.','I vald orientering ger en positiv lutning negativ spänning. Om lutningen är noll blir spänningen noll.']
 };
 const newtonFoundations={
 0:['En kropp med konstant hastighet har ingen acceleration. Nettokraften är då noll, även om enskilda krafter verkar.','En låda som trycks åt höger och står kvar har en lika stor vilofriktion åt vänster.'],
 1:['Om höger är plus får en vänsterriktad kraft negativt tecken. Exempel: 12 N åt höger och 5 N åt vänster ger +7 N.','Tecknet plus betyder den valda positiva riktningen, inte att kraften är större än en annan.'],
 2:['Kraftlagen är Fres = ma. Vid samma massa ger dubbelt så stor resultant dubbelt så stor acceleration.','Om 12 = 3a dividerar du båda leden med 3. Om 12 = 4m dividerar du båda leden med 4.'],
 3:['Två motriktade krafter får olika tecken när en riktning är vald som plus.','Exempel: 12 N åt höger och 5 N åt vänster ger +7 N.','Om 12 N är resultanten för 3 kg, ger kraftlagen a = 12/3 = 4 m/s².'],
 4:['När två krafter pekar åt samma håll adderas deras belopp. När de är motriktade får de olika tecken.','Exempel: 12 N åt höger och 5 N åt vänster ger +7 N.','Exempel: 80 g = 80/1000 kg = 0,080 kg.','Kraftlagen löses ut: a = Fres/m. Använd resultantens tecken och massan i kg.'],
 5:['Två vinkelräta pilar bildar sidorna i en rektangel. Dra diagonalen från gemensam startpunkt.','Pythagoras: 3² + 4² = 25; resultanten är 5, inte 7.','Exempel: 80 g = 0,080 kg.','Sätt in det exakta rotuttrycket i kraftlagen och avrunda accelerationen sist.'],
 6:['Två lika stora vinkelräta pilar bildar en kvadrat. Resultanten är diagonalen.','Två vinkelräta krafter på 2 N vardera ger resultantens kvadrat 2² + 2² = 8 N².','Exempel: 80 g = 0,080 kg.','Sätt in rotuttrycket i kraftlagen utan att avrunda mellanledet.'],
 7:['Om tråden är ideal har de båda kropparna samma accelerationsbelopp. Hela systemet måste accelereras.','Två massor på 0,2 kg och 0,1 kg har tillsammans massan 0,3 kg.','Tyngdkraften är mg. För 0,2 kg blir den 0,2·9,82 = 1,964 N.','När systemet är enbart vagnen är trådens spännkraft dess horisontella resultant.']
 };
 let support=id==='newton'?newtonFoundations[i]:foundations[id];
 if(id==='half'&&out.length===2)support=[support[0],support[2]];
 out.forEach((cp,k)=>{cp.foundation=support?.[k]||cp.explain});

 if(!out.length)throw Error('Missing diagnostic '+kind+'/'+i);
 return out;
}
function checkCheckpoint(check,answer){
 if(check.type==='choice')return Number.isInteger(answer)?(answer===check.correct?'correct':'wrong'):'unsupported';
 try{const a=parseAnswer(answer,check.unit),b=parse(check.expected);return same(a,b)||(check.tolerance>0&&Math.abs(val(a)-val(b))<=check.tolerance)?'correct':'wrong'}catch{return 'unsupported'}
}

function assess(q,answer){
 if(q.pairAngles)return assessPair(q,answer);
 let a,b;try{a=parseAnswer(answer,q.unit);b=parse(q.expected)}catch{return {status:'unsupported',text:'Jag kan inte tolka eller kontrollera det uttrycket säkert. Kontrollera parenteser, division och rottecken. '+(q.unit?'Skriv svaret i '+q.unit+', med eller utan enhet. Omvandla först om du använder en annan enhet.':'Skriv ett tal eller uttryck utan enhet.')+' Ditt svar bedöms inte som fel.'}}
 const x=val(a),y=val(b);
 if(same(a,b)||(!q.exact&&Math.abs(x-y)<=q.tolerance)){
 if(q.rational&&a.denRoot)return {status:'form',text:'Rätt värde! Uppgiften ber om heltal i nämnaren. Förläng eller förenkla uttrycket.'};
 return {status:'correct',text:q.follow?'Rätt! '+q.follow:'Rätt!'};
 }
 if(q.exact&&Math.abs(x-y)<.005*Math.abs(y)&&b.r!==1)return {status:'form',text:'Det är nära värdet, men här söker vi ett exakt uttryck. Behåll roten i svaret.'};
 // Match the task's requested rounding, not an arbitrary relative band.
 const possible=new Set();
 for(const e of q.errors){try{
  const candidate=parse(e.value),z=val(candidate);
  const numericNoise=Math.max(Number.MIN_VALUE,Math.abs(z)*1e-12);
  if(same(a,candidate)||Math.abs(x-z)<=Math.max(numericNoise,q.exact?0:q.tolerance||0))possible.add(e.feedback);
 }catch{}}
 if(/^Bestäm (?:sin|cos) 45°/.test(q.prompt)&&same(a,parse('1/2')))return {status:'wrong',known:true,text:'Kan du ha läst av 30° eller 60°? Jämför vinkeln med den halva kvadratens 45°. Vilken katet och hypotenusa hör till vinkeln?'};
 if(possible.size===1)return {status:'wrong',known:true,text:'Ett möjligt tankefel: '+[...possible][0]};
 if(possible.size>1)return {status:'wrong',known:false,ambiguous:true,text:'Flera olika räknesätt kan ge det här svaret. Vi undersöker dina mellanled innan vi drar någon slutsats.'};
 return {status:'wrong',known:false,text:'Svaret stämmer inte. Vi undersöker ett mellanled i taget.'};
}
return {parse,parseTree,mathJSON,preview,previewAnswer,val,same,assess,make,map,diagnose,checkCheckpoint};
}


/* Shared UI for the bounded diagnostic dialogue. No learner data leaves the panel.
 * A completed question is evidence only about that question, not inferred thinking.
 */
function mountJ15Diagnosis(engine,q,checks,host,onHelp){
 const box=document.createElement('section');box.className='j15-diagnosis';box.hidden=true;
 box.style.cssText='padding:12px;border:1px solid var(--line,#c8dce0);border-radius:10px;margin:10px 0;min-width:0;background:var(--panel,#fff);color:var(--ink,#18323c)';
 box.setAttribute('aria-label','Undersök ditt mellanled');
 host.append(box);
 let pos=0,active=false,finished=false,hadSupport=false;
 const title=document.createElement('h3');title.textContent='Vi undersöker ditt resonemang';
 const intro=document.createElement('p');intro.textContent='Svara på en fråga i taget. Då kan vi se vilket mellanled som behöver mer träning.';
 const area=document.createElement('div'),history=document.createElement('div');history.style.cssText='display:grid;gap:8px;min-width:0';
 box.append(title,intro,history,area);
 const pause=document.createElement('button');pause.type='button';pause.textContent='Pausa kontrollfrågorna';pause.addEventListener('click',()=>{box.hidden=true;host.querySelector('input')?.focus()});box.append(pause);
 function btn(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='min-height:44px;white-space:normal;overflow-wrap:anywhere';b.addEventListener('click',fn);return b}
 function p(text){const e=document.createElement('p');e.textContent=text;return e}
 function show(){
  area.replaceChildren();pause.hidden=pos>=checks.length;
  if(pos>=checks.length){finished=true;active=false;area.append(p(hadSupport?'Du har gått igenom mellanleden med stöd. Gå tillbaka till ursprungsuppgiften och räkna själv.':'Dina svar på kontrollfrågorna stämmer. Det visar att dessa mellanled fungerar. Kontrollera nu insättning, räknesätt och slutsvar.'),btn('Tillbaka till mitt svar',()=>{box.hidden=true;host.querySelector('input')?.focus()}));return;}
  const cp=checks[pos],head=document.createElement('h4');head.textContent='Mellanled '+(pos+1)+' av '+checks.length;
  const question=p(cp.prompt);area.append(head,question);
  const choices=document.createElement('div');choices.style.cssText='display:grid;gap:7px;min-width:0';
  const feedback=p('');feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');feedback.hidden=true;
  const explanation=document.createElement('div');explanation.hidden=true;
  const controls=document.createElement('div');controls.style.cssText='display:flex;flex-wrap:wrap;gap:7px;margin-top:8px';
  let done=false,assisted=false;
  function help(){
   if(done)return;
   assisted=true;hadSupport=true;explanation.hidden=false;explanation.replaceChildren(p(cp.explain));
   const fig=cp.stepIndex===null||cp.stepIndex===q.steps.length-1?null:q.steps[cp.stepIndex]?.figure;
   // Only the figure attached to the checkpoint is shown; never the full final answer.
   if(fig){const el=document.createElement('div');el.style.minWidth='0';el.innerHTML=fig;explanation.append(el);}
   const worked=cp.stepIndex===null||cp.stepIndex===q.steps.length-1?null:q.steps[cp.stepIndex]?.body;
   if(worked){const el=document.createElement('div');el.style.minWidth='0';el.innerHTML=worked;explanation.append(el);}
  }
  function record(label){
   done=true;const item=document.createElement('div');item.style.cssText='border-top:1px solid var(--line,#c8dce0);padding-top:7px;overflow-wrap:anywhere';
   const strong=document.createElement('strong');strong.textContent='Mellanled '+(pos+1)+' · '+label;item.append(strong,p(cp.prompt),p(cp.explain));history.append(item);pos++;show();
  }
  function attempt(value){
   if(done)return;const state=engine.checkCheckpoint(cp,value);feedback.hidden=false;
   if(state==='unsupported'){feedback.textContent='Jag kan inte tolka det skrivsättet. Prova ett tal, bråk eller rotuttryck.'+(cp.unit?' Skriv i '+cp.unit+', med eller utan enhet.':' Skriv utan enhet.')+' Det bedöms inte som fel.';return;}
   if(state==='wrong'){feedback.textContent='Det mellanledet behöver vi titta närmare på. Läs förklaringen och försök igen.';help();return;}
   feedback.textContent=assisted?'Rätt med stöd.':'Rätt för detta mellanled.';done=true;
   // Preserve the actual outcome before moving on.
   for(const e of choices.querySelectorAll('button,input'))e.disabled=true;
   explanation.hidden=false;explanation.replaceChildren(p(cp.explain));
   controls.replaceChildren(btn('Nästa kontrollfråga',()=>{done=false;record(assisted?'Rätt med stöd':'Rätt vid eget försök')}));
  }
  if(cp.type==='choice'){
   // Rotate options deterministically between checkpoints, without exposing correctness in markup.
   const order=cp.choices.map((_,i)=>i),shift=pos%order.length;
   for(const idx of order.slice(shift).concat(order.slice(0,shift)))choices.append(btn(cp.choices[idx],()=>attempt(idx)));
  }else{
   const form=document.createElement('form');form.style.cssText='display:flex;flex-wrap:wrap;align-items:end;gap:8px';
   const label=document.createElement('label');label.style.cssText='display:grid;gap:4px;flex:1 1 150px;min-width:0';label.append(document.createTextNode('Ditt mellanled'+(cp.unit?' ('+cp.unit+')':'')));
   const input=document.createElement('input');input.type='text';input.maxLength=120;input.autocomplete='off';input.spellcheck=false;input.style.cssText='width:100%;min-height:44px;padding:8px;font:inherit;border:1px solid var(--line,#aac3c9);border-radius:8px';label.append(input);
   const submit=document.createElement('button');submit.type='button';submit.textContent='Kontrollera mellanled';form.append(label,submit);
   bindJ15Answer(form,input,submit,()=>{if(input.value.trim())attempt(input.value)});choices.append(form);
   const fmt=p('Skriv till exempel 3/4 eller sqrt(2).');fmt.style.fontSize='14px';choices.append(fmt);
  }
  controls.append(btn('Ge mig hjälp med mellanledet',help),btn('Backa till förkunskapen',()=>{assisted=true;hadSupport=true;explanation.hidden=false;explanation.replaceChildren();const prior=document.createElement('div');prior.style.cssText='border-top:1px solid var(--line,#c8dce0);padding-top:8px';const h=document.createElement('strong');h.textContent='En enklare förklaring';prior.append(h,p(cp.foundation));explanation.append(prior)}),btn('Jag vet inte – visa hjälp',()=>{help();feedback.hidden=false;feedback.textContent='Läs förklaringen. Prova mellanledet eller gå vidare med stöd.';if(!controls.querySelector('[data-j15-skip]')){const skip=btn('Gå vidare med stöd',()=>record('Inte kontrollerat självständigt'));skip.dataset.j15Skip='';controls.append(skip)}}));
  area.append(choices,feedback,explanation,controls);
 }
 return {
  start(){onHelp();box.hidden=false;if(finished){pos=0;finished=false;hadSupport=false;history.replaceChildren()}if(!active){active=true;show()}},
  hide(){box.hidden=true},
  get active(){return active&&!box.hidden}
 };
}

/* A sandbox with allow-scripts alone blocks native form submission. Use local events, not allow-forms. */
function bindJ15Answer(form,input,button,check){
 button.type='button';
 const run=()=>{if(!button.disabled)check()};
 button.addEventListener('click',run);
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();run()}});
 form.addEventListener('submit',e=>e.preventDefault());
}

// A first attempt gets a welcoming gesture. Only a checked answer gets a celebration.
let j15SuccessIndex=0;
function j15React(correct,empty=false){
 const pose=empty?2:correct?[3,4,6][j15SuccessIndex++%3]:5;
 const face=document.getElementById('face');
 if(face && face.getAttribute('src')!==poses[pose])face.src=poses[pose];
 const status=document.getElementById('avatar-status');
 if(status)status.textContent=empty?'Pröva själv!':correct?'Bra jobbat! Förklara hur du tänkte.':'Bra att du försöker!';
}

/* Shared pilot UI helpers. Loaded after the locally built, bounded J15 runtime. */
function createJafla17Progress(){
 let level=1,streak=0;
 return {
  get level(){return level},
  result(correct,assisted,attempts){
   if(correct&&!assisted&&attempts===1){if(++streak===2){level=Math.min(2,level+1);streak=0}}
   else streak=0;
  },
  lower(){level=Math.max(0,level-1);streak=0},
  challenge(){level=2;streak=0}
 };
}
function Jafla17Keyboard(input,host,refresh,pair=false,physics=false){
 function insert(text,offset=text.length){
  if(input.readOnly)return;
  const start=input.selectionStart??input.value.length,end=input.selectionEnd??start;
  if(input.value.length-(end-start)+text.length>input.maxLength)return;
  input.setRangeText(text,start,end,'end');input.focus();input.setSelectionRange(start+offset,start+offset);refresh();
 }
 function key(label,desc,action){const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-label',desc);b.addEventListener('pointerdown',e=>e.preventDefault());b.addEventListener('click',action);host.append(b)}
 const selected=()=>input.value.slice(input.selectionStart,input.selectionEnd);
 key('a/b','Infoga bråk',()=>{let s=selected();if(s)insert('('+s+')/()',s.length+4);else if((input.selectionStart??0)>0)insert('/()',2);else insert('()/()',1)});
 key('√','Infoga kvadratrot',()=>{let s=selected();if(s)insert('√('+s+')');else insert('√()',2)});
 key('x²','Kvadrera',()=>{let s=selected();insert(s?'('+s+')^2':'^2')});
 if(physics)key('x³','Kubera',()=>{let s=selected();insert(s?'('+s+')^3':'^3')});
 key('10ˣ','Tiopotens',()=>{let at=input.selectionStart??0;insert(at>0?'×10^()':'10^()',at>0?5:4)});
 key('( )','Infoga parenteser',()=>{let s=selected();if(s)insert('('+s+')');else insert('()',1)});
 key('−','Minustecken',()=>insert('−'));key('·','Multiplikation',()=>insert('·'));key(',','Decimaltecken',()=>insert(','));
 if(pair)key(';','Skilj vinklarna åt',()=>insert('; '));
}
// Restricted equation check for nonzero positive density, mass and volume.
// A monomial is represented by its exponents of (rho,m,V); no code evaluation.
// Only products, quotients, parentheses and 1 belong to this particular model.
function Jafla17DensityEquation(raw,goal='m'){
 const expected=[1,-1,1],zero=[0,0,0],symbols={'ρ':[1,0,0],m:[0,1,0],V:[0,0,1],'1':zero};
 const s=String(raw).trim().replace(/rho/gi,'ρ').replace(/[·×*]/g,'*').replace(/÷/g,'/').replace(/\s/g,'');
 if(!s||s.length>120||!/^[-ρmV1()*/=]+$/.test(s)||s.split('=').length!==2)return {status:'unsupported'};
 const parts=s.split('=');
 function parse(p){
  let i=0;
  function atom(){const t=p[i++];if(t==='('){const v=expr();if(p[i++]!==')')throw Error('syntax');return v}if(!(t in symbols))throw Error('syntax');return symbols[t].slice()}
  function expr(){let a=atom(),divided=false;
   while(i<p.length&&p[i]!==')'){
    let op=p[i];if(op==='*'||op==='/'){i++;if(op==='/')divided=true}else if('ρmV1('.includes(op)){if(divided)throw Error('ambiguous');op='*'}else throw Error('syntax');
    const b=atom();a=a.map((v,k)=>v+(op==='/'?-b[k]:b[k]));
   }return a;
  }
  const v=expr();if(i!==p.length)throw Error('syntax');return v;
 }
 try{
  const left=parse(parts[0]),right=parse(parts[1]),d=left.map((n,i)=>n-right[i]);
  if(!d[0]||!expected.every((n,i)=>d[i]===d[0]*n))return {status:'wrong'};
  const isolated=parts[0]===goal||parts[1]===goal;
  return {status:'correct',isolated};
 }catch{return {status:'unsupported'}}
}
function Jafla17DensitySteps(text,goal='m'){
 const rows=String(text).split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 if(!rows.length||rows.length>12)return {status:'unsupported',line:1};
 for(let i=0;i<rows.length;i++){const r=Jafla17DensityEquation(rows[i],goal);if(r.status!=='correct')return {...r,line:i+1};if(i===rows.length-1)return {...r,line:i+1};}
}
function Jafla17SplitUnit(raw){
 const s=String(raw).trim();
 const units=['kg/dm³','kg/m³','g/cm³','km/h','m/s','cm³','dm³','m³','kg','mg','cm','dm','km','m','g','s'];
 for(const u of units){
  for(const suffix of [u,u.replace(/³/g,'^3')]){
   if(s.endsWith(suffix)){
    const value=s.slice(0,-suffix.length).trim();
    if(value&&/[0-9)²³]$/.test(value))return {value,unit:u};
   }
  }
 }
 return {value:s,unit:''};
}

/* Local explanation memory. No network, identifiers or raw answers. */
/* Fixed curriculum whitelist; the same codes are available in every pilot and legacy panel. */
function jaflaFy1MemoryLessons(){return {"matnoggrannhet":{"title":"Mätnoggrannhet och värdesiffror","titles":["Hur noga kan vi veta?","Räkna färdigt före avrundning","Vilka massor avrundas till 16 kilogram?","När räknas en nolla?","Värdesiffror på egen hand","Fotbollens densitetsintervall","Från två gränser till ett mätvärde","Arbeta i boken","Stäm av lektionsmålen"]},"storheter-och-enheter":{"title":"Konsten att lösa uppgifter – storheter och enheter","titles":["Vad betyder mätvärdet?","Välj verktyg för minst fyra mätningar","Mät minst fyra SI-storheter","Redovisa era mätvärden","Konsten att lösa en uppgift","Enheten kan avslöja ett fel","Arbeta i boken","Stäm av lektionsmålen"]},"hastighet":{"title":"Hastighet","titles":["Hur snabbt och åt vilket håll?","Sträcka och förflyttning","Lägg ihop vektorer","Fart på tåget","Hastighet och tillryggalagd sträcka","Mät ljudets hastighet","Hur lång tid tar fotbollsskottet?","Gör metoden till din egen","Pröva resonemanget i Socrative","Arbeta i boken","Stäm av lektionsmålen"]},"s-t-graf":{"title":"s–t-graf","titles":["Vilken rörelse hör ihop med linjen?","Gå grafen","Läs lutningen","Medelhastighet eller ögonblickshastighet?","Dra en tangent vid 5,0 sekunder","Din tur att välja graf","Nästa fråga handlar om förändrad hastighet","Pröva resonemanget i Socrative","Arbeta i boken","Stäm av lektionsmålen"]},"acceleration":{"title":"Acceleration och tyngdacceleration","titles":["Vilket föremål kommer först?","Observera fritt fall","Påverkar massan fallet?","Hastighetsändring per sekund","Tecknet vid bromsning","Fallet sekund för sekund","Pröva resonemanget i Socrative","Arbeta i boken","Stäm av lektionsmålen"]},"v-t-och-a-t-grafer":{"title":"v–t-graf och a–t-graf","titles":["Vad visar grafens höjd och lutning?","Förutsäg vagnens v–t-graf","Lutningen i v–t-grafen","Area mellan v–t-grafen och tidsaxeln","Tre vägar till sträckan","Läs accelerationen och räkna area","Pröva två diagram för samma rörelse","Arbeta i boken","Stäm av lektionsmålen"]},"konstant-acceleration":{"title":"Konstant acceleration","titles":["När hastigheten ändras jämnt","Från lutning till hastighet","Från area till sträcka","Fritt fall med uppåt som plus","När tiden saknas","Härled sambandet utan tid","En bil närmar sig en korsning","Tre sätt att beräkna samma sträcka","Arbeta i boken","Stäm av lektionsmålen"]},"newtons-forsta-lag":{"title":"Krafter och Newtons första lag","titles":["Behövs en kraft för att fortsätta?","Dra en kloss med dynamometern","Rita krafterna på klossen","Från tankeförsök till tröghetslagen","Lägg ihop krafter","En person flyter stilla","Dela upp en sned kraft","Pröva resonemanget i Socrative","Arbeta i boken","Stäm av lektionsmålen"]},"newtons-andra-lag":{"title":"Newtons andra lag","titles":["Samma dragkraft, olika rörelse","Undersök en låda i PhET","Kraftlagen","Räkna med värden från demon","Krafter längs samma linje","Vinkelräta krafter med olika storlek","Vinkelräta krafter med samma storlek","Välj system innan du räknar","Arbeta i boken","Stäm av lektionsmålen"]},"newtons-tredje-lag":{"title":"Newtons tredje lag","titles":["Vem åker mot dörren?","En kraft på var och en","Mät båda krafterna samtidigt","Vems kraft är det?","Vad händer när du tar stöd?","Pröva resonemanget i Socrative","Snabbrunda om kraftpar","Arbeta i boken","Stäm av lektionsmålen"]},"karnreaktioner":{"title":"9.4 Kärnreaktioner","titles":["Varför förändras en atomkärna?","Varför är vissa kärnor instabila?","Alfasönderfall: kärnan blir mindre","Beta: en neutron eller proton byter identitet","Gamma och elektroninfångning","Fler sätt att förändra en kärna","Lös reaktionsformler med två kontroller","Vad menas med massdefekt?","Räkna hela vägen: deuterium","När tabellen anger atommassa","Bindningsenergi, fission och fusion","Från uran-238 till bly-206","Bokarbete: uppgifter 930–939","Avslut: visa vad du kan"]},"aktivitet-och-halveringstid":{"title":"9.5 Aktivitet och halveringstid","titles":["Vilken tärning sönderfaller först?","Låt 20 tärningar vara 20 atomkärnor","En kärna eller många? Se det i PhET","Antalet moderkärnor minskar","Aktivitet: hur många sönderfall per sekund?","Ett samband från halvering till halvering","Sönderfallskonstanten och talet e","Från N till aktivitet: räkna hela vägen","När söker vi tiden i stället?","Kol-14: varför kan ett fynd dateras?","Kalium–argon: datera berg","Socrative: läs av vad kurvan säger","Bokarbete: alla 940–950","Avslut: visa vad du kan"]},"stralning-moter-materia":{"title":"9.6 Strålning möter materia","titles":["Varför knastrar GM-röret?","Tre mål för lektionen","Laddade partiklar joniserar","Tre sätt som gammafotoner växelverkar","Neutroner och fyra möjliga förlopp","GM-rör: verkligt försök + digital modell","Varför registrerar GM-röret en puls?","Hur dämpas gamma i en skärm?","Grupparbete: bokens alla uppgifter","Avslut: vilka mål har du arbetat med?"]},"straldoser":{"title":"9.7 Stråldoser","titles":["Var får vi mest strålning?","Tre mål för lektionen","Se filmen – världens mest radioaktiva platser","Vad händer med cellerna?","Absorberad dos – energi per kilogram","Ekvivalent dos – vilken sorts strålning?","Effektiv dos – var i kroppen?","Erik och hans syster – räkna med absorberad dos","Bokarbete – alla uppgifter","Avslut – tre mål och dagens uppgifter"]},"fusion-och-fission":{"title":"9.8 Fusion och fission","titles":["Klyvning eller sammanslagning?","Tre mål för lektionen","Fission – en kärna kan klyvas","Digital demo – när växer en kedjereaktion?","Kontrollerad kedjereaktion i ett kärnkraftverk","Varifrån kommer solens energi?","Digital demo – kan deuteriumkärnorna mötas?","Beräkna energin vid fusion","Grupparbete – uppgifter 974–987","Avslut – tre mål och läxan"]},"medicinska-metoder":{"title":"9.9 Medicinska metoder","titles":["Hur kan vi se inuti kroppen?","Tre mål för lektionen","Röntgen – från elektroner till en 2D-bild","CT – många röntgenbilder blir snitt","MR – magnetfält och radiovågor","PET – positroner och två gammafotoner","Gammakamera – gamma från kroppen","Strålbehandling – vart tar energin vägen?","Interaktiv bilddemo – pröva alla fem metoderna","Grupparbete – uppgifter 988–998","Avslut – tre mål och självkontroll"]}};}
function jaflaFy1LegacyTopics(max=7){
 const out={};for(const [slug,lesson] of Object.entries(jaflaFy1MemoryLessons()))lesson.titles.forEach((title,i)=>{
  if(!/avslut|stäm av lektionsmålen|bokarbete|arbeta i boken|socrative|grupparbete.*uppgifter|tre mål för lektionen/i.test(title))out['fy1:'+slug+':'+i]={label:lesson.title+' – '+title,max};
 });return out
}
function jaflaFy1CourseTopics(){
 const out=jaflaFy1LegacyTopics(1);
 for(const [prefix,titles] of [['si',['Tiopotenser','SI-grundenheter','Prefix','Ljusets sträcka','Fysikens modeller','Värdesiffror','Grundpotensform','Längd, area och volym']],['d',['Massa och volym','Hastighetsenheter','Värdesiffror och prefix','Densitet och kubikcentimeter','Densitetens enheter','Formelomskrivning','Proportionalitet','Densitet och lutning','Mätning av densitet']]])titles.forEach((label,i)=>out[prefix+i]={label,max:1});
 return out
}

function createJafla18Memory({individual,storage=()=>localStorage,now=()=>Date.now(),ttl=30,persistentAllowed=()=>true,course=null,courseTopics=null,volatile=false}){
 const key=course?'jafla18.course.'+course+'.v1':'jafla18.explanations.v1', day=()=>Math.floor(now()/86400000);
 const topics=course?courseTopics:{...jaflaFy1LegacyTopics(),volume:{label:'Volymenheter – kant, lager och kub',max:2},radical:{label:'Förlänga bråk med en rot',max:7},prefix:{label:'Prefix och enheter',max:4},precision:{label:'Värdesiffror',max:3},density:{label:'Densitet och formelomskrivning',max:5},slope:{label:'Densitet och lutning',max:4},powers:{label:'Tiopotenser',max:5},speed:{label:'Hastighet och tid',max:5},units:{label:'Enheter och mätning',max:5},models:{label:'Fysikens modeller',max:5},proportion:{label:'Proportionalitet',max:5},exact0:{label:'Lika vinklar och sidor',max:0},exact1:{label:'Den halva kvadraten',max:0},exact2:{label:'Exakta värden för 45°',max:0},exact3:{label:'Den halva liksidiga triangeln',max:0},exact4:{label:'Exakta värden för 30° och 60°',max:0},exact5:{label:'Tangens ur sinus och cosinus',max:0},exact6:{label:'Exakta tabellvärden',max:0},exact7:{label:'Förlänga bråk med rot',max:0},exact8:{label:'Exakt triangelberäkning',max:0},exact9:{label:'Minnesstöd för exakta värden',max:0}};
 const valid=(code,step)=>Object.hasOwn(topics,code)&&Number.isInteger(step)&&step>=0&&step<=topics[code].max;
 let session=new Map(),ignored=new Set(),shownHere=new Set(),temporary={v:1,enabled:true,items:[]};
 const read=()=>{if(!individual())return null;if(volatile)return temporary.enabled?{...temporary,items:temporary.items.map(x=>({...x}))}:null;if(!persistentAllowed())return null;try{const stored=storage().getItem(key);if(stored===null)return {v:1,enabled:true,items:[]};const raw=JSON.parse(stored);if(raw?.v!==1||raw.enabled!==true||!Array.isArray(raw.items))return null;
 const items=raw.items.filter(x=>x&&valid(x.code,x.step)&&Number.isInteger(x.day)&&x.day<=day()&&day()-x.day<ttl).map(({code,step,day})=>({code,step,day}));const clean={v:1,enabled:true,items:[...new Map(items.map(x=>[x.code,x])).values()]};if(JSON.stringify(raw)!==JSON.stringify(clean))write(clean);return clean}catch{return null}};
 function write(data){if(volatile){temporary=data;return true}try{storage().setItem(key,JSON.stringify(data));return true}catch{return false}}
 function enable(){return individual()&&(volatile||persistentAllowed())&&write({v:1,enabled:true,items:[]})}
 function disable(){if(!individual())return false;write({v:1,enabled:false,items:[]});reset()}
 function erase(){const data=read();if(data)write({v:1,enabled:true,items:[]});reset()}
 function remove(code){if(!individual())return;const data=read();if(data)write({...data,items:data.items.filter(x=>x.code!==code)});ignored.add(code)}
 function record(code,step){const data=read();if(!data||!valid(code,step))return false;shownHere.add(code);return write({...data,items:[...data.items.filter(x=>x.code!==code),{code,step:course?Math.max(step,data.items.find(x=>x.code===code)?.step??0):step,day:day()}]})}
 function reset(){session.clear();ignored.clear();shownHere.clear();if(volatile)temporary={v:1,enabled:temporary.enabled,items:[]}}
 function purgeLegacy(){if(volatile&&individual())try{storage().removeItem(key)}catch{}}
 function attempt(code,task,{correct,assisted=false,known=false,first=false}){
  if(course||!individual()||!Object.hasOwn(topics,code))return {};
  const old=session.get(code)||{task:null,errors:0,help:false,streak:0,offered:false};
  const different=old.task!==null&&old.task!==task;
  const priorHelp=old.help,priorErrors=old.errors;
  if(correct&&first&&!assisted){if(different||old.task===null)old.streak++;old.errors=0}
  else if(!correct){old.streak=0;if(known)old.errors++}
  else old.streak=0;
  if(assisted)old.help=true;
  const praise=!!(correct&&first&&!assisted&&different&&priorHelp);
  const suggest=!!(different&&priorErrors>=2&&old.streak<2&&!old.offered&&!ignored.has(code));
  if(suggest)old.offered=true;
  if(old.streak>=2){old.help=false;old.errors=0;ignored.add(code)}
  old.task=task;session.set(code,old);return {praise,suggest,mastered:old.streak>=2}
 }
 function recall(code){return individual()&&!ignored.has(code)&&!shownHere.has(code)&&!!read()?.items.some(x=>x.code===code)}
 function markHelp(code){if(course||!individual())return;const old=session.get(code);if(old)old.help=true}
 function dismiss(code){ignored.add(code)}
 return {key,topics,course,ttl,volatile,read,enable,disable,erase,remove,reset,record,attempt,recall,dismiss,valid,markHelp,purgeLegacy};
}
function mountJafla18Settings(memory,host,individual,currentCourseCode=()=>null){
 const root=document.createElement('details');if(memory.course)root.dataset.j18CourseSettings='';else root.dataset.j18Settings='';root.setAttribute('data-focus-exclude','');
 const summary=document.createElement('summary');summary.textContent=memory.course?'Jaflas kursminne på den här enheten':'Jaflas lokala elevminne';root.append(summary);
 const body=document.createElement('div');root.append(body);host.append(root);
 const btn=(name,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=fn;body.append(b);return b};
 function clearRecaps(){document.querySelectorAll(memory.course?"[data-j18-course-recap]":"[data-j18-recall]").forEach(x=>{if(memory.course){x.hidden=true;x.open=false}else x.remove()})}
 function refresh(){root.hidden=!individual();body.replaceChildren();if(root.hidden){root.open=false;return}memory.purgeLegacy();
  const p=document.createElement('p');p.textContent=memory.course?'Kursminnet är på i klassrumsläge. Det kommer ihåg vilka förklaringar som öppnats och vilka avsnitt läraren markerat som genomgångna på den här webbläsarprofilen. Det registrerar inga elevsvar, resultat eller deltagare. Poster gallras efter '+memory.ttl+' dagar. Kursminnet är skilt från elevens minne.':memory.volatile?'Arbetspassets minne håller reda på öppnade förklaringar under detta pass. Det rensas när sidan laddas om eller du byter läge. Inga elevsvar eller resultat sparas.':'Minnet sparar enbart tidigare öppnade förklaringar, steg och dag lokalt i den här webbläsarprofilen i '+memory.ttl+' dagar. Inga elevsvar eller resultat sparas. Använd egen profil eller radera minnet vid elevbyte. Du kan stänga av minnet.';body.append(p);
  if(!memory.course)btn('Nollställ arbetspassets minne',()=>{memory.reset();clearRecaps();refresh()});
  const data=memory.read();
  if(!data){const t=document.createElement('p');t.textContent=memory.volatile?'Arbetspassets minne är avstängt.':'Minnet är avstängt eller lagringen är otillgänglig.';body.append(t);btn(memory.volatile?'Slå på arbetspassets minne':'Slå på lokalt minne',()=>{if(!memory.enable())t.textContent='Lagring är inte tillgänglig.';else refresh()});return}
  if(memory.course){const code=currentCourseCode();if(code&&memory.valid(code,1))btn('Markera aktuellt avsnitt som genomgånget',()=>{const current=currentCourseCode();if(current&&memory.valid(current,1))memory.record(current,1);refresh()})}
  for(const item of data.items){const row=document.createElement('p');row.textContent=memory.topics[item.code].label+(memory.course?(item.step===1?' – genomgånget':' – förklaring öppnad'):'')+' ';body.append(row);const b=document.createElement('button');b.type='button';b.textContent='Ta bort';b.onclick=()=>{memory.remove(item.code);clearRecaps();refresh()};row.append(b)}
  btn('Radera alla förklaringar',()=>{memory.erase();clearRecaps();refresh()});
  btn('Stäng av och radera minnet',()=>{memory.disable();clearRecaps();refresh()});
 }
 root.addEventListener('toggle',()=>{if(root.open)refresh()});
 addEventListener('storage',e=>{if(e.key===memory.key||e.key===null){memory.reset();clearRecaps();refresh()}});
 addEventListener('pagehide',()=>{memory.reset();document.querySelectorAll('[data-j18-recall]').forEach(x=>x.remove())});
 new MutationObserver(()=>{if(!individual()){memory.reset();clearRecaps();if(!root.hidden)refresh()}else if(root.hidden)refresh()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 refresh();return refresh
}
