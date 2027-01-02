/* J17 generated runtime begin */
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

/* Lesson-specific tasks and intermediate checkpoints for the two Fy1 pilots. */
const Jafla17FyTasks=(()=>{
 const fmt=x=>String(Number(x.toFixed(9))).replace('.',',');
 const choice=(prompt,choices,correct,explain)=>({type:'choice',prompt,choices,correct,explain,foundation:explain,stepIndex:null});
 const num=(prompt,expected,unit,explain)=>({type:'number',prompt,expected:String(expected),unit,explain,foundation:explain,stepIndex:null,tolerance:1e-9});
 function powerOfTen(e){
  const value=10**e, expanded=e>0?Array(e).fill('10').join(' · '):'1 / ('+Array(-e).fill('10').join(' · ')+')';
  const why='10^'+e+' = '+expanded+' = '+fmt(value)+'. '+(e>0?'Exponentens värde anger antalet faktorer 10.':'Minustecknet i exponenten betyder att vi tar inversen av den positiva tiopotensen.');
  const candidates=e>0?[[10**(e-1),'Det är 10^'+(e-1)+'. I 10^'+e+' finns '+e+' faktorer 10: '+expanded+'.'],[10**(e+1),'Det är 10^'+(e+1)+'. Räkna antalet faktorer 10 i '+expanded+'.'],[10*e,'Exponentens värde anger antalet faktorer 10. Beräkna '+expanded+'.']]:[[10**(e+1),'Du har dividerat med 10 en gång för lite. Beräkna '+expanded+'.'],[10**(e-1),'Du har dividerat med 10 en gång för mycket. Beräkna '+expanded+'.'],[-value,'En negativ exponent gör inte talet negativt. Ta inversen: '+expanded+'.'],[10**(-e),'En negativ exponent ger inversen av 10^'+(-e)+'. Beräkna '+expanded+'.']];
  const wrong=candidates.filter(([v],i)=>v!==value&&candidates.findIndex(([w])=>w===v)===i);
  return {q:'Vad är 10^'+e+' som decimaltal?',v:value,u:'utan enhet',wrong,why,exponent:e,checks:[choice(e>0?'Vad betyder exponenten?':'Vad betyder minustecknet i exponenten?',e>0?['Antalet faktorer 10','10 multiplicerat med exponenten']:['Ta inversen av den positiva tiopotensen','Gör talet negativt'],0,e>0?'10^'+e+' betyder '+expanded+'.':'10^'+e+' = '+expanded+'.')]};
 }
 function make(si,i,round,level,legacy){
  const k=round%12+1, harder=level===2, rho=[2.7,(!si&&[3,5].includes(i)?1.5:1),7.8,2.4,8.9,1.2][round%6],V=(harder?10:2)+k,m=Number((rho*V).toFixed(6));
  const spec=(q,v,u,wrong,why,checks,form)=>({q,v,u,wrong:wrong.filter(([w])=>Math.abs(w-v)>1e-12*Math.max(Math.abs(v),Math.abs(w),Number.MIN_VALUE)),why,checks,form});
  if(!si&&i===4){
   const x=[2.7,1,7.8,0.8,8.9,1.2][round%6],to=harder?'kg/m³':'kg/dm³',v=harder?1000*x:x;
   return spec('Ett ämne har densiteten '+fmt(x)+' g/cm³. Omvandla till '+to+'.',v,to,[[harder?x:1000*x,harder?'En m³ innehåller 1 000 dm³. Multiplicera densiteten i kg/dm³ med 1 000 för att få kg/m³.':'Både massa och volym måste omvandlas.']],fmt(x)+' g/cm³ = '+fmt(1000*x)+' g/dm³ = '+fmt(x)+' kg/dm³'+(harder?' = '+fmt(v)+' kg/m³':'')+'.',
    [num('Hur många cm³ går det på 1 dm³?',1000,'cm³','Tre kanter, 10 · 10 · 10.'),num('Hur många g är 1 kg?',1000,'g','Kilo betyder tusen.')]);
  }
  if((si&&i===5)||(!si&&i===2)){
   if(harder){
    const cases=[['0,005198',.0052,'0,00520','Nästa siffra är 8. Avrundningen gör 519 till 520. Behåll sista nollan.'],['0,003405',.00341,'0,00341','Nästa siffra är 5. Höj den sista behållna siffran.'],['0,007105',.00711,'0,00711','Nästa siffra är 5. Höj den sista behållna siffran.']];
    const [q,v,shown,why]=cases[round%cases.length];
    const form=raw=>{const m=String(raw).trim().match(/^([0-9]+(?:[.,][0-9]+)?)(?:[eE][+-]?\d+|\s*[·×*]\s*10\^\(?[+−-]?\d+\)?)?$/);return !!m&&m[1].replace(/[.,]/g,'').replace(/^0+/,'').length===3};
    return spec('Avrunda '+q+' g till tre värdesiffror.',v,'g',[],why+' Skriv '+shown+' g.',[choice('Vilken siffra avgör avrundningen?',['Den första som tas bort','Den sista i talet som behålls'],0,'Titta på siffran direkt efter tredje värdesiffran.')],form);
   }
   const raw=['0,00520','0,00340','0,00710','0,00245','0,00186','0,00653'][round%6];
   return spec('Hur många värdesiffror har '+raw+'?',3,'utan enhet',[[2,raw.endsWith('0')?'En nolla sist efter decimaltecknet visar precision och räknas.':'Börja på första siffran som inte är noll. Räkna alla tre siffrorna därefter, även den första.'],[5,'Nollor före första siffran som inte är noll anger platsvärde.']],raw+' har tre värdesiffror. Börja vid första siffran som inte är noll.',[choice('Vilka nollor anger bara storleksordning?',['De före första siffran som inte är noll','Alla nollor'],0,'Inledande nollor räknas inte.')]);
  }
  if(!si&&i===1){const x=18+18*k;return spec('Omvandla '+x+' km/h till m/s.',x/3.6,'m/s',[[x*3.6,'Från km/h till m/s dividerar du med 3,6.']],x+' km/h = '+fmt(x*1000)+' m / 3600 s = '+fmt(x/3.6)+' m/s.',[num('Hur många sekunder är en timme?',3600,'s','60 · 60 = 3 600.'),num('Hur många meter är en kilometer?',1000,'m','Kilo betyder 1 000.')]);}
  if(!si&&i===3&&(round>=3||harder)){
   return spec('Ett homogent material har densiteten '+fmt(rho)+' g/cm³. Vad är massan vid '+V+' cm³?',m,'g',[[rho/V,'Du kan ha delat densiteten med volymen. Densiteten anger hur många gram varje cm³ bidrar med. Multiplicera densiteten med antalet cm³.'],[V/rho,'När massan söks multiplicerar du densitet och volym.'],[rho+V,'Storheterna har olika enheter. De kan inte adderas.']],'m = ρ · V = '+fmt(rho)+' g/cm³ · '+V+' cm³ = '+fmt(m)+' g.',densityChecks('mass'));
  }
  if(!si&&i===5&&(round>=3||harder))return spec('En bit har massan '+fmt(m)+' g och densiteten '+fmt(rho)+' g/cm³. Bestäm volymen.',V,'cm³',[[m*rho,'Du söker antalet kubikcentimeter. Dela hela massan med massan per kubikcentimeter, alltså densiteten.']],'V = m/ρ = '+fmt(m)+' g / ('+fmt(rho)+' g/cm³) = '+V+' cm³.',densityChecks('volume'));
  if(!si&&i===7&&(round>=3||harder))return spec('Volymen ökar med '+V+' cm³ och massan med '+fmt(m)+' g. Bestäm grafens lutning.',rho,'g/cm³',[[m*V,'Lutning är ändring i y-led delad med ändring i x-led.']],'ρ = Δm/ΔV = '+fmt(m)+' g / '+V+' cm³ = '+fmt(rho)+' g/cm³.',densityChecks('slope'));
  if(si&&(round>=3||harder)){
   if(i===0){const e=(harder?-1:1)*(k%6+1);return powerOfTen(e);}
   if(i===1||i===3){const t=k+2,v=harder?4.5:4,dist=v*t;return i===1?spec('En kropp rör sig '+fmt(dist)+' m på '+t+' s. Bestäm medelfarten.',v,'m/s',[[dist*t,'Dela sträckan med tiden.']],'v = s/t = '+fmt(dist)+' m / '+t+' s = '+fmt(v)+' m/s.',[]):spec('En kropp rör sig '+t+' s med '+fmt(v)+' m/s. Bestäm sträckan.',dist,'m',[[v/t,'Multiplicera hastigheten med tiden.']],'s = v · t = '+fmt(v)+' m/s · '+t+' s = '+fmt(dist)+' m.',[]);}
   if(i===2)return spec('Omvandla '+k+' km till meter.',k*1000,'m',[[k*10,'Kilo betyder tusen.']],k+' km = '+k*1000+' m.',[]);
   if(i===6)return spec('Omvandla '+fmt(k/10000)+' g till mg.',k/10,'mg',[[k/1e7,'Milligram är mindre än gram. Antalet blir större.']],fmt(k/10000)+' g = '+fmt(k/10)+' mg.',[]);
   if(i===7)return spec('Omvandla '+k+' dm³ till cm³.',k*1000,'cm³',[[k*10,'En kant har faktorn tio.'],[k*100,'En area har faktorn hundra. Volym har tre riktningar.']],k+' · (10 cm)³ = '+k*1000+' cm³.',[]);
  }
  return legacy;
 }
 function densityChecks(kind){
  return [choice('Vilken storhet söker du?',['Massa','Volym','Densitet'],kind==='mass'?0:kind==='volume'?1:2,'Läs frågan och skilj massa från volym och densitet.'),
   ...(kind==='slope'?[choice('Vilken kvot är grafens lutning?',['Δm/ΔV','ΔV/Δm'],0,'Massan är på y-axeln och volymen på x-axeln.')]:[choice('Vad gör du med båda leden i ρ = m/V för att ta bort nämnaren?',['Multiplicerar med V','Dividerar med V'],0,'ρV = m eftersom V/V = 1 när V > 0.'),...(kind==='volume'?[choice('I ρV = m, hur får du V ensam?',['Dividerar båda leden med ρ','Multiplicerar båda leden med ρ'],0,'V = m/ρ.')]:[])]),
   choice('Vilken enhet hör till den sökta storheten?',['g','cm³','g/cm³'],kind==='mass'?0:kind==='volume'?1:2,'Massan mäts i g, volymen i cm³ och densiteten i g/cm³.')];
 }
 function checks(si,i,s){
  if(s.checks?.length)return s.checks;
  if(!si&&[3,5,7].includes(i))return densityChecks(i===3?'mass':i===5?'volume':'slope');
  if(si&&i===7)return [num('Hur många cm är 1 dm?',10,'cm','En decimeter är tio centimeter.'),num('Hur många gånger större blir mätetalet när samma volym anges i cm³ i stället för dm³?',1000,'','Tio i tre riktningar: 10 · 10 · 10.')];
  if(si&&i===0)return [choice('Vad innebär minustecknet i en negativ exponent?',['Ta inversen','Gör talet negativt'],0,'10⁻³ = 1/10³.')];
  if(si&&i===1)return [choice('Vilket samband ger medelfarten?', ['v = s/t','v = s · t'],0,'Medelfart är sträcka delad med tid. Meter delat med sekunder ger m/s.')];
  if(si&&i===3)return [choice('Vilket samband ger sträckan vid konstant fart?', ['s = v · t','s = v/t'],0,'Sträckan är hastigheten gånger tiden. Sekunderna förkortas bort.')];
  if(si&&i===2)return [num('Hur många meter är 1 km?',1000,'m','Kilo betyder tusen: 1 km = 1000 m.')];
  if(si&&i===6)return [num('Hur många milligram är 1 g?',1000,'mg','Milli betyder en tusendel. Tusen milligram är ett gram.')];
  return [choice('Vilket steg börjar du med?',['Identifiera given och sökt storhet','Skriv av ett tal utan enhet'],0,'Utgå från frågan och kontrollera enheterna.')];
 }
 return {make,checks,powerOfTen};
})();

/* J17 generated runtime end */
/* Local, optional guidance for the two introductory Fy1 lessons. No network or storage. */
(() => {
'use strict';
const data=Fy1Lesson.data, si=data.title==='SI-systemet';
const C=(slide,term,symbol,definition,question,aliases=[])=>({slide,term,symbol,definition,question,aliases});
const common=[
C(2,'Hastighet','v','Vid konstant fart gäller v = s/t: sträckan längs rörelsen delad med tiden.','Vilken enhet bildas av meter och sekund?',['fart','m/s']),
C(si?3:3,'Prefix','','En faktor som skrivs före en enhet.','Vad betyder ett prefix före sekund?'),
C(si?7:3,'Grundpotensform','','Ett tal skrivs som en faktor från 1 till mindre än 10 multiplicerad med en tiopotens (för positiva tal).','Hur kompenserar exponenten om faktorn blir tio gånger större?'),
C(si?6:3,'Värdesiffra','','En siffra som bidrar till hur noggrant ett mätvärde anges. Ledande nollor räknas inte; antal värdesiffror är inte i sig ett mått på mätosäkerheten.','Hur många värdesiffror har 0,00502?',['värdesiffror','nolla','avrundning']),
C(si?8:4,'Volym','V','Hur mycket utrymme föremålet upptar.','Hur många cm³ går det på en dm³?',['cm3','dm3','kubikcentimeter','liter'])
];
const prefixes=[['peta','P',15],['tera','T',12],['giga','G',9],['mega','M',6],['kilo','k',3],['hekto','h',2],['deka','da',1],['utan prefix','',0],['deci','d',-1],['centi','c',-2],['milli','m',-3],['mikro','µ',-6],['nano','n',-9],['piko','p',-12],['femto','f',-15],['atto','a',-18]];
const concepts=common.concat(si?[
C(1,'Tiopotens','','10 upphöjt till en exponent. En negativ exponent betyder att vi tar inversen av motsvarande positiva tiopotens.','Vad är 10⁻³?',['exponent','negativ exponent']),
C(2,'SI-systemet','SI','Internationellt system med gemensamma måttenheter.','Varför behöver vi gemensamma enheter?',['grundenhet']),
...['Längd|m|meter','Massa|kg|kilogram','Tid|s|sekund','Elektrisk ström|A|ampere','Temperatur|K|kelvin','Substansmängd|mol|mol','Ljusstyrka|cd|candela'].map(t=>{const [a,b,c]=t.split('|');return C(2,a,b,'SI-grundenheten är '+c+'.','Vilken grundenhet hör till '+a.toLowerCase()+'?',[c,b])}),
C(2,'Härledd enhet','','Enhet bildad av andra enheter, exempelvis m/s.','Hur bildas hastighetens enhet?'),
C(3,'Millisekund','ms','En tusendels sekund. I m/s är m däremot meter.','Varför betyder m olika i ms och m/s?',['ms']),
C(3,'Megameter per sekund','Mm/s','En miljon meter per sekund. M är mega, m är meter.','Vad står stora M för?',['Mm/s']),
...prefixes.map(([a,b,e])=>C(3,a,b,'Prefixfaktorn är 10 upphöjt till '+e+'.','Är faktorn större eller mindre än ett? '+a,[b].filter(Boolean))),
C(4,'Sträcka','s','Vid konstant hastighet fås sträckan som hastighet gånger tid.','Vilken enhet återstår när tid i sekunder multipliceras med m/s?',['ljus','ljusets hastighet']),
...['Klassisk fysik|Större föremål vid låga farter.','Relativitetsteori|Behövs när farter närmar sig ljusets.','Kvantfysik|Beskriver mycket små system.','Relativistisk kvantfysik|Mycket små system där relativistiska effekter är viktiga.'].map(t=>{let [a,b]=t.split('|');return C(5,a,'',b,'Vilka egenskaper hos situationen avgör modellvalet? '+a)}),
C(6,'Storhet','','Något som kan mätas, exempelvis längd.','Vilken del av ℓ = 3 m är storhetsbeteckningen?',['storhetsbeteckning']),
C(6,'Ledande nollor','','Nollor före första siffra som inte är noll. De räknas inte som värdesiffror.','Vilka nollor räknas i 0,0052?'),
C(6,'Mellanliggande nolla','','Nollan mellan två siffror som inte är noll räknas som värdesiffra.','Räknas nollan mellan 5 och 2 i 0,00502?'),
C(6,'Avslutande nolla','','En avslutande nolla efter decimaltecknet kan ange precision.','Varför har 0,00520 fler värdesiffror än 0,0052?'),
C(2,'Celsius','°C','Temperaturskala som används i vardagen. Kelvin är SI-grundenheten.','Vilken är SI-grundenheten för temperatur?'),
C(6,'Mätetal','','Talet i ett mätvärde.','Vilket är mätetalet i 3 m?',['mätvärde']),
C(6,'Enhet','','Det mått som mätetalet anges i.','Vilken är enheten i 3 m?'),
C(8,'Area','A','Storleken på en yta.','Varför används två längdfaktorer?',['cm2','m²','kvadratcentimeter']),
C(8,'Liter','l','En liter är en kubikdecimeter.','Hur många kubikcentimeter går det på en liter?',['dm³','milliliter','ml']),
C(8,'Kubikenhet','','En volymenhet: en kub med sidan en längdenhet.','Varför blir det tre faktorer tio?',['omvandlingsfaktor','kubikenhet'])
]:[
C(1,'Massa','m','Massa beskriver bland annat ett föremåls tröghet. Den mäts i kilogram eller gram. Volym beskriver i stället hur stor plats föremålet tar.','Vad säger massan om densiteten om volymen är lika?',['vikt']),
C(2,'Enhetsomvandling','3,6','Från m/s till km/h multipliceras med 3,6, tillbaka delas med 3,6.','Hur många meter går man på en timme vid 1 m/s?',['km/h','3,6']),
C(2,'Medelhastighet','v','Sträckan delad med tiden för rörelsen. Vid konstant hastighet är den lika med hastigheten under hela rörelsen.','Hur långt hinner du på en timme vid 1 m/s?'),
C(3,'Nano','n','En miljarddel, 10 upphöjt till −9.','Vad betyder ns?',['ns']),
C(4,'Densitet','ρ','Massa per volymenhet. ρ = m/V.','Vad betyder 2,7 g/cm³?',['rho','rå','ρ','per','kvot']),
C(5,'Densitetens enheter','','1 g/cm³ = 1 kg/dm³ = 1 000 kg/m³.','Varför ändras inte densiteten när enheten byts?',['g/cm³','g/cm3','kg/dm3','kg/m3','kg/m³','omvandling']),
C(6,'Lösa ut','','Gör samma operation i båda leden för att få den sökta storheten ensam.','Vilken operation gör att m blir ensam i ρ = m/V?',['sökt storhet','massa','volym']),
C(7,'Proportionalitet','','En rät linje genom origo visar ett konstant förhållande.','Varför är en taxi med startavgift inte proportionell?',['origo','y=kx']),
C(8,'Lutning','Δm/ΔV','Ändringen i massa delad med ändringen i volym.','Varför delar jag 27 med 10?',['lutning','delta','Δm','ΔV','axlar','mätpunkt']),
C(7,'Origo','','Punkten där båda koordinater är noll.','Vilken massa motsvarar noll volym i modellen?'),
C(8,'Mätpunkt','','Ett par värden inritat i grafen, här volym och massa.','Vilken axel visar massan?',['axlar']),
C(8,'Ändring','Δ','Skillnaden mellan två värden.','Hur bestämmer du ΔV från två volymer?',['delta']),
C(8,'Idealmodell','','En modell av ett förenklat samband. Verkliga mätpunkter kan avvika.','Vad kan göra att mätpunkter hamnar utanför linjen?'),
C(9,'Mätning','','Bestäm en storhet med ett mätinstrument.','Varför nollställer vi vågen?',['nollställning']),
C(9,'Nollställning','','Ställ vågen på noll innan föremålet vägs.','Vilket fel kan uppstå om vågen visar något utan föremål?'),
C(9,'Regression','','Anpassa en linje till mätpunkterna.','Varför behöver flera mätpunkter vara från samma material?',['linjeanpassning'])
]);
const guides=si?[
['Tänk på 10³ och 10⁻³.','En negativ exponent ger en invers.','Förklara varför produkten är ett.'],
['Peka ut längd och tid i tabellen.','Hastighetens enhet bildas av m och s.','Varför har hastighet ingen egen grundenhet?'],
['Läs ms, m/s och Mm/s.','m i ms är milli, M i Mm är mega.','Förklara vad snedstrecket i enheten betyder.'],
['Vilket avstånd söker du? Vilka enheter har tiden och farten?','Byt prefix mot tiopotenser innan multiplikationen.','Varför försvinner sekunderna i s = vt?'],
['Välj modell från både storlek och fart.','En rullande boll är stor och långsam jämfört med ljuset.','Vilka två egenskaper avgör modellvalet?'],
['Markera mätetal och enhet.','Ledande nollor visar storleksordning.','Vilka nollor i 0,00502 g räknas?'],
['Flytta kommatecknet först.','Kompensera ändrad faktor med tiopotensen.','Varför måste exponenten byta när faktorn ökar?'],
['Räkna en kant, sedan en rad och därefter lager.','Tio lager med tio gånger tio småkuber.','Varför räcker det inte att räkna en kubyta?'],
null,null,null
]:[
['Vad är lika hos klossarna?','Vid lika volym jämför vi massan.','Hur jämför du olika stora klossar?'],
['Hur långt hinner du på en minut?','60 gånger 60 ger sträckan på en timme.','Varför delar vi vid km/h till m/s?'],
['Vilka siffror behåller du?','Titta på första borttagna siffran.','Hur påverkas exponenten när faktorn blir större?'],
['Jämför lika stora kuber.','Densitet är massa per volymenhet (ρ = m/V), inte massa. Massan ges av m = ρV.','Vad betyder 2,7 gram per kubikcentimeter?'],
['Följ massan i 1 000 kubikcentimeter.','Både massa och volym byter enhet.','Varför är 2,7 g/cm³ samma densitet som 2 700 kg/m³?'],
['Vilken storhet söker du?','Gör samma operation i båda led.','Vilken enhet behövs om volymen söks?'],
['Var börjar grafen?','Vid proportionalitet är förhållandet konstant.','Varför innebär taxins startavgift ett annat samband?'],
['Jämför två olika volymer.','Lutningen är ändringen i massa delad med ändringen i volym.','Varför ändras inte densiteten när volymen dubblas?'],
['Kontrollera vågens nolla och linjalens start.','Mät volym och massa med passande enheter.','Varför bör vikterna vara av samma material?'],null,null
];
// Each exercise is a new, ungraded practice item, separate from the lesson checks.
const activities=si?[
['10³ betyder 10·10·10. 10⁻³ betyder 1/(10·10·10).','10² = 100.','10¹ = 10.','Multiplikation och division med tio.','Skriv 10⁻² som decimaltal.','0,01','Förklara varför 10³·10⁻³ = 1.','Faktorerna är 1 000 och 1/1 000; produkten blir 1.'],
['En längd mäts i meter, en tid i sekunder. Enheten för hastighet är därför meter per sekund.','6 m på 2 s ger 3 m/s.','1 m på 1 s ger 1 m/s.','Längd, tid och division.','Vilken enhet har arean hos en rektangel med sidor i meter?','m²','Förklara varför volymens SI-enhet är m³.','Tre längdfaktorer i meter multipliceras.'],
['Prefixet ändrar faktorn framför enheten. Läs varje tecken.','2 km = 2·10³ m.','1 km = 1 000 m.','Skiftläge och tiopotenser.','Skriv 4 ms i sekunder.','0,004 s','Förklara vad varje tecken i Mm/s betyder.','Mega, meter, per sekund; en miljon meter per sekund.'],
['Byt enheter före insättning i s = vt.','2 m/s i 3 s ger 6 m.','1 m/s i 1 s ger 1 m.','Multiplikation, tid i sekunder och hastighet i m/s.','Beräkna sträckan vid 4 m/s under 250 ms.','1 m','Förklara varför 300·10⁶·0,10·10⁻³ är exakt 30 000 i modellen.','Samla 300·0,10 = 30 och 10⁶·10⁻³ = 10³.'],
['Storlek och fart avgör vilken modell som behövs.','En fotboll nära marken beskrivs med klassisk fysik.','En bok som ligger stilla är ett stort föremål vid låg fart.','Läs tabellens rader och kolumner.','Vilken modell passar en gående elev?','Klassisk fysik','Varför är både storlek och fart relevanta?','Mycket små system kräver kvantfysik och höga farter relativistisk beskrivning.'],
['Mätetalet anger antal, enheten anger vad som räknas.','0,040 har två värdesiffror: 4 och sista nollan.','0,04 har en värdesiffra: 4.','Skillnaden mellan tal och symbol.','Hur många värdesiffror har 0,040?','2','Jämför 0,040 och 0,04.','Samma värde, olika antal angivna värdesiffror.'],
['Gör faktorn mellan 1 och 10 och kompensera med exponenten.','450 m = 4,5·10² m.','20 m = 2·10¹ m.','Multiplicera och dividera med tio.','Skriv 0,0034 s på grundpotensform.','3,4·10⁻³ s','Skriv samma värde med ett prefix och motivera.','3,4 ms eftersom milli motsvarar 10⁻³.'],
['Ett cm-steg per riktning. Räkna tio i varje riktning.','1 dm² är tio rader med tio cm².','1 dm är 10 cm.','Längd, area och multiplikation.','Hur många cm³ går det på 2 dm³?','2 000 cm³','Varför är 1 dm³ = 1 000 cm³ men 1 dm² = 100 cm²?','Tre respektive två faktorer 10.']
]:[
['Två lika stora föremål kan ha olika massa.','Två lika stora klossar har massorna 2 g och 4 g. Den senare har högre densitet.','Samma volym: jämför massorna.','Massa och volym.','Två klossar är lika stora. A väger 30 g och B 15 g. Vilken har högst densitet?','A','Kan en mindre kloss ha högre densitet trots lägre massa?','Ja, kvoten massa/volym avgör.'],
['Byt enhet genom att följa sträckan under samma tid.','2 m/s = 7,2 km/h.','1 m/s = 3,6 km/h.','60 minuter per timme och 1 000 meter per kilometer.','Omvandla 72 km/h till m/s.','20 m/s','Härled faktorn 3,6 med sekunder och meter.','1 m/s · 3 600 s/h = 3 600 m/h = 3,6 km/h.'],
['Räkna värdesiffror från första siffran som inte är noll.','2,346 avrundas till 2,35 med tre värdesiffror.','2,34 har tre värdesiffror.','Avrundning och tiopotenser.','Skriv 25 ns på grundpotensform i sekunder.','2,5·10⁻⁸ s','Förklara exponentsteget från 25·10⁻⁹.','25 = 2,5·10¹ så 10¹·10⁻⁹ = 10⁻⁸.'],
['Densitet är massan delad med volymen.','6 g för 2 cm³ ger 3 g/cm³.','En kub med volymen 1 cm³ och massan 2 g har densiteten 2 g/cm³. Samma material i 2 cm³ har massan 4 g.','Massa, volym och division.','Beräkna densiteten för 12 g och 4 cm³.','ρ = m/V = 12 g / 4 cm³ = 3 g/cm³. Kvoten anger massan per kubikcentimeter, inte hela massan.','Hur påverkas densiteten om massa och volym båda tredubblas?','Den är oförändrad eftersom kvoten är densamma.'],
['Byt både täljare och nämnare när densiteten byter enhet.','3 g/cm³ = 3 kg/dm³ = 3 000 kg/m³.','1 g/cm³ = 1 kg/dm³.','1 dm³ = 1 000 cm³ och 1 kg = 1 000 g.','Skriv 0,8 g/cm³ i kg/m³.','800 kg/m³','Förklara varför faktorn mellan g/cm³ och kg/dm³ är ett.','Både massa och volym skalas med samma faktor 1 000.'],
['Börja i definitionen ρ = m/V. Avgör vilken storhet som söks. Gör samma operation på båda leden så att den står ensam.','En bit har massan 6 g och densiteten 2 g/cm³. Hur många kuber om 1 cm³ behövs?','En bit med massan 4 g har densiteten 2 g/cm³.','Multiplikation och division av båda leden.','En metallbit har massan 20 g och densiteten 4 g/cm³. Beräkna volymen.','V = m/ρ = 20 g / (4 g/cm³) = 5 cm³. Gram förkortas bort.','Motivera varför m/ρ har enheten cm³.','g dividerat med g/cm³ ger cm³.'],
['En proportionell graf är en rät linje genom origo och har konstant lutning.','2 g/cm³ ger 2 g vid 1 cm³ och 4 g vid 2 cm³.','Vid volym noll är massan noll i modellen.','Axlar, koordinater och räta linjer.','Ett homogent material har densiteten 3 g/cm³. Vad är massan vid volymen 4 cm³?','m = ρV = 3 g/cm³ · 4 cm³ = 12 g. Kubikcentimeter förkortas bort.','Förklara varför en taxi med startavgift inte är proportionell.','Kostnaden är större än noll vid noll sträcka.'],
['I en massa–volymgraf är lutningens enhet massa per volym.','Från 2 cm³ och 4 g till 4 cm³ och 8 g: Δm/ΔV = 4/2 = 2 g/cm³.','10 g per 5 cm³ ger 2 g/cm³.','Läs av båda axlarna och dividera ändringar.','Massan ökar 15 g för en volymökning på 5 cm³. Vad är densiteten?','ρ = Δm/ΔV = 15 g / 5 cm³ = 3 g/cm³.','Varför är kvoten Δm/ΔV densamma för två valfria olika punkter på samma ideala linje?','Sambandet är linjärt med konstant lutning.'],
['Mät först massa och mått, beräkna volym, jämför först därefter kvoterna.','Två idealiska vikter av samma material kan ge 10 g/5 cm³ och 20 g/10 cm³.','En vikt vägs och mäts med passande enheter.','Använd våg och linjal samt skriv enheter.','En uppmätt massa är 24 g och volymen 8 cm³. Vad blir densiteten?','ρ = m/V = 24 g / 8 cm³ = 3 g/cm³.','Varför hamnar verkliga mätpunkter ibland utanför en anpassad linje?','Mätosäkerhet påverkar massa och volym; materialskillnad kan också påverka.']
];
const bookIndex=9;
guides[bookIndex]=['Välj en metod från tidigare bilder.','Öva först själv och ta hjälp med begrepp eller ett eget liknande exempel.','Vilket lektionsmål tränar du nu?'];
activities[bookIndex]=['Välj bild efter vilket begrepp du behöver.','Repetera ett av de genomgångna exemplen.','Börja med att skriva givna och sökta storheter.','Läs målen och gröna rutor.','Välj en ny uppgift från en tidigare bild.','','Förklara din lösningsmetod för en kamrat.','Kontrollera att värden och enheter är rimliga.'];
const $=s=>document.querySelector(s), getIndex=()=>Number($('#jump').value);
const host=document.createElement('aside');host.id='fy1-kursstart-jafla';host.dataset.focusExclude='';
host.style.cssText='box-sizing:border-box;width:min(100%,45rem);min-width:0;overflow-wrap:anywhere;margin:12px auto;padding:10px;border:1px solid #aac2c6;border-radius:12px;background:#f4faf9;color:#173b48';
const launch=document.createElement('button');launch.textContent='Öppna Jafla – visuell handledning'; launch.type='button';launch.setAttribute('aria-expanded','false');const panel=document.createElement('div');panel.hidden=true;host.append(launch,panel);$('.end-controls').after(host);
const avatar=document.createElement('img');avatar.width=84;avatar.height=84;avatar.alt='Jafla';avatar.style.cssText='object-fit:contain;display:block';panel.append(avatar);
const face=n=>{avatar.src='../../../jafla/avatar/pose-'+n+'.jpg'};face(4);
const nav=document.createElement('nav');nav.setAttribute('aria-label','Välj hjälp');nav.style.cssText='display:flex;flex-wrap:wrap;gap:6px';panel.append(nav);
const output=document.createElement('div');output.setAttribute('aria-live','polite');panel.append(output);let mark=null;
const memoryIndividual=()=>document.body.classList.contains('repeat');
const j18=createJafla18Memory({individual:memoryIndividual});
const refreshMemory=mountJafla18Settings(j18,panel,memoryIndividual);
const courseTopics=jaflaFy1CourseTopics();
const courseTitles=si?['Tiopotenser','SI-grundenheter','Prefix','Ljusets sträcka','Fysikens modeller','Värdesiffror','Grundpotensform','Längd, area och volym']:['Massa och volym','Hastighetsenheter','Värdesiffror och prefix','Densitet och kubikcentimeter','Densitetens enheter','Formelomskrivning','Proportionalitet','Densitet och lutning','Mätning av densitet'];
const courseMode=()=>!memoryIndividual();
const courseMemory=createJafla18Memory({individual:courseMode,course:'fy1',courseTopics,ttl:365});
const refreshCourse=mountJafla18Settings(courseMemory,panel,courseMode,()=>courseTitles[getIndex()]?(si?'si':'d')+getIndex():null);
function recordCourse(i){if(!courseMode()||!courseTitles[i])return;courseMemory.record((si?'si':'d')+i,0);refreshCourse()}
function courseBridge(i){
 if(!courseMode())return;
 const routes=si?{6:['si0','Hur påverkas tiopotensen när decimaltecknet flyttas?']}:{1:['si1','Vad betyder meter per sekund?'],2:['si2','Vad betyder ett prefix som anger en miljarddel?'],3:['si7','Hur många små kuber ryms i en kub med kanten 1 dm?'],4:['si7','Hur många cm³ går det på en dm³?'],5:['d3','Hur får vi fram massan om vi vet densiteten och volymen?'],7:['d6','Vad betyder det att dubbelt så stor volym ger dubbelt så stor massa?']};
 const route=routes[i],prior=route&&courseMemory.read()?.items.find(x=>x.code===route[0]);if(!prior)return;
 const box=document.createElement('details');box.dataset.j18CourseRecap='';const summary=document.createElement('summary');summary.textContent='Knyt an till tidigare moment';box.append(summary);
 const p=document.createElement('p');p.textContent=(prior.step===1?'Vi har tidigare gått igenom ':'Vi har öppnat förklaringen om ')+courseTopics[prior.code].label.toLowerCase()+'. '+route[1]+' Tänk en stund och diskutera tillsammans.';box.append(p);output.append(box)
}

const codeFor=i=>si?({0:'powers',1:'speed',2:'prefix',3:'speed',4:'models',5:'precision',6:'prefix',7:'volume'})[i]:({0:'density',1:'speed',2:'precision',3:'density',4:'density',5:'density',6:'proportion',7:'slope',8:'units'})[i];
function memoryReminder(i,feedback,outcome){
 let code=codeFor(i);if(!code||!memoryIndividual()||!j18.read())return;
 if(!si&&i===4&&!outcome.praise&&!outcome.suggest&&j18.recall('volume'))code='volume';
 if(outcome.praise){const p=document.createElement('p');p.dataset.j18Recall='';p.textContent='Nu klarade du en ny uppgift själv efter tidigare stöd. Bra jobbat! Kontrollera gärna att enheten passar den sökta storheten.';feedback.append(p)}
 if(outcome.mastered||!(outcome.suggest||j18.recall(code)))return;
 j18.dismiss(code);
 const card=document.createElement('div');card.dataset.j18Recall='';card.style.cssText='padding:8px;border:1px solid #aac2c6;border-radius:8px';const p=document.createElement('p');p.textContent=code==='volume'?'Vi har tittat på hur en kub byggs av lager. Vill du se hur det hjälper med volymenheten?':'Vill du återkomma till förklaringen av '+j18.topics[code].label.toLowerCase()+'?';card.append(p);
 control(card,'Visa återblick',()=>{if(!memoryIndividual())return;if(!si&&[3,4,5].includes(i)){targetedHelp(({3:'solve-mass',4:'density-unit',5:'solve-volume'})[i],i)}else if(si&&siQuestionSteps[i])siQuestionHelp(i);else lessonHelp(i)});
 control(card,'Inte nu',()=>card.remove());feedback.append(card)
}
// A single six-frame pointing gesture, rendered locally as a one-shot sprite.
// It is the same avatar, moving its arm toward the selected detail.
const gesture=document.createElement('span');gesture.className='jf-gesture';gesture.hidden=true;gesture.setAttribute('role','img');gesture.setAttribute('aria-label','Jafla pekar mot den markerade detaljen');panel.insertBefore(gesture,nav);
let gestureActive=false,gestureTarget=null,gestureFallback=null;
const pointer=document.createElement('span');pointer.innerHTML='<svg width="20" height="22" viewBox="0 0 20 22" style="vertical-align:middle"><path d="M0 11H17M10 4L17 11L10 18" stroke="#006758" stroke-width="3" fill="none"/></svg>';pointer.className='jf-gesture-pointer';pointer.setAttribute('aria-hidden','true');pointer.style.cssText='position:fixed;pointer-events:none;z-index:20;color:#086c7b;font-size:30px;line-height:1;display:none';document.body.append(pointer);
function positionPointer(){
 let room=false,x=0,y=0;
 if(gestureActive&&gestureTarget?.isConnected&&!panel.hidden&&!host.hidden){
  pointer.style.display='none';avatar.hidden=true;gesture.hidden=false;
  if(gesture.parentNode!==gestureTarget)gestureTarget.prepend(gesture);
  return
 }
 if(gestureActive&&mark?.isConnected&&!panel.hidden&&!host.hidden&&innerWidth>=850){
  const r=mark.getBoundingClientRect(),box=mark.hasAttribute('data-jf-point')?mark.ownerSVGElement.getBoundingClientRect():r;
  const mid=r.top+r.height/2;
  room=box.left>=110&&mid>=44&&mid<=innerHeight-44;
  x=box.left-108;y=mid-44;
  if(!mark.hasAttribute('data-jf-point')&&room)room=![...document.elementsFromPoint(x+40,mid)].some(e=>e.closest('math,button,td,p,text'));
 }
 pointer.style.display=room?'flex':'none';
 if(!gestureActive){gesture.hidden=true;avatar.hidden=false;return}
 avatar.hidden=true;gesture.hidden=false;
 if(room){if(gesture.parentNode!==pointer)pointer.prepend(gesture);pointer.style.left=x+'px';pointer.style.top=y+'px'}
 else if(gestureFallback?.isConnected){if(gesture.parentNode!==gestureFallback)gestureFallback.prepend(gesture)}else if(gesture.parentNode!==panel)panel.insertBefore(gesture,nav);
}
function newExplanation(node,kind='text'){
 const row=document.createElement('div');row.className='jf-new-explanation';row.dataset.jfNew=kind;node.before(row);
 const content=document.createElement('div');content.className='jf-new-content';row.append(content);content.append(node);
 return row
}
function beginGesture(target=null,fallback=null){
 gestureTarget=target;gestureFallback=fallback;gestureActive=true;gesture.classList.remove('jf-motion');positionPointer();
 // Force only one intentional motion for each new teaching step; no loop.
 void gesture.offsetWidth;gesture.classList.add('jf-motion');if(target?.isConnected)target.scrollIntoView({block:'nearest',behavior:'instant'})
}
addEventListener('resize',positionPointer);addEventListener('scroll',positionPointer,true);
const clear=()=>{gestureActive=false;gestureTarget=null;gestureFallback=null;gesture.hidden=true;gesture.classList.remove('jf-motion');if(gesture.parentNode!==panel)panel.insertBefore(gesture,nav);avatar.hidden=false;avatar.style.removeProperty('display');output.classList.remove('jf-story');if(mark){mark.style.outline=mark.dataset.jaflaOutline||'';mark.style.stroke=mark.dataset.jaflaStroke||'';delete mark.dataset.jaflaOutline;delete mark.dataset.jaflaStroke;mark=null}output.replaceChildren();pointer.style.display='none'};
const active=()=>document.querySelector('.slide.active');
const target=()=>{const i=getIndex();const sel=si?(i===3?'.light-route':i===7?'#dimension-model':i===1||i===2?'.side':'.body-copy'):(i===7?'#density-model':i===0||i===3||i===8?'.side':'.body-copy');return active()?.querySelector(sel)};
function point(selector){if(!guides[getIndex()])return;const t=selector?active()?.querySelector(selector):target();if(!t||!t.getClientRects().length)return;if(mark!==t){clear();mark=t;t.dataset.jaflaOutline=t.style.outline;t.style.outline='3px solid #08788b';if(t.hasAttribute('data-delta-v')||t.hasAttribute('data-delta-m')){t.dataset.jaflaStroke=t.style.stroke;t.style.stroke='#08788b';}}face(2);output.replaceChildren();const cue=document.createElement('p');cue.textContent='Titta här: '+guides[getIndex()][0];output.append(cue);const fallback=newExplanation(cue);beginGesture(null,fallback);const view=document.createElement('button');view.type='button';view.textContent='Till markerad detalj';view.onclick=()=>{t.scrollIntoView({block:'center',behavior:'instant'});positionPointer()};output.append(view);}
// Lokala räkneuppgifter med återkoppling på tal, enhet och vanliga fel.
let currentFigureBlock=null;
let practiceRound=0;
const math17=createJafla15();
const progress17=new Map(),drafts17=new Map();
function resetLocalProgress(){progress17.clear();drafts17.clear();j18.reset();if(output.querySelector('.jf-math-preview')||output.querySelector('[data-j17-return]'))tidy()}
addEventListener('pagehide',resetLocalProgress);
new MutationObserver(()=>{if(!memoryIndividual())resetLocalProgress()}).observe(document.body,{attributes:true,attributeFilter:['class']});
panel.addEventListener('click',e=>{if(e.target.textContent==='Nollställ arbetspassets minne')resetLocalProgress()});

function readCalculation(text){try{return math17.val(math17.parse(text))}catch{return NaN}}
function calculationPreview(value){
 try{const t=document.createElement('template');t.innerHTML=math17.preview(value);const math=t.content.firstElementChild;math.setAttribute('aria-label',value);return math}catch{return null}
}
function legacyPracticeSpec(i,round){
 const n=round%3, pick=a=>a[n];
 if(!si){
  const rho=pick([2,2.7,4]),V=pick([3,5,2]),m=rho*V;
  if(i===3)return {q:'Ett homogent material har densiteten '+rho.toLocaleString('sv-SE')+' g/cm³. Vad är massan vid '+V+' cm³?',v:m,u:'g',wrong:[[rho/V,'Det talet tyder på att du kan ha delat densiteten med volymen. Varje cm³ bidrar med '+rho+' g. Multiplicera med antalet cm³.'],[V/rho,'När massan söks multiplicerar du densitet och volym.']],why:'m = ρ · V = '+rho+' g/cm³ · '+V+' cm³ = '+Number(m.toFixed(5))+' g. cm³ förkortas bort.'};
  if(i===4)return {q:'Aluminium har densiteten 2,7 g/cm³. Vad är densiteten uttryckt i kg/dm³?',v:2.7,u:'kg/dm³',wrong:[[2700,'En dm³ innehåller 1 000 cm³, men 1 000 g är också 1 kg. Faktorerna tar ut varandra.']],why:'2,7 g/cm³ = 2 700 g/dm³ = 2,7 kg/dm³.'};
  if(i===5)return {q:'En bit har massan '+Number(m.toFixed(5)).toLocaleString('sv-SE')+' g och densiteten '+rho.toLocaleString('sv-SE')+' g/cm³. Hur stor är volymen?',v:V,u:'cm³',wrong:[[m*rho,'Det talet kan komma av att multiplicera. För att få volymen delar du massan med densiteten.']],why:'V = m/ρ = '+Number(m.toFixed(5))+' g / ('+rho+' g/cm³) = '+V+' cm³.'};
  if(i===7)return {q:'För samma material ökar volymen med '+V+' cm³ och massan med '+Number(m.toFixed(5)).toLocaleString('sv-SE')+' g. Vad är densiteten?',v:rho,u:'g/cm³',wrong:[[m*V,'Lutningen är massaändring delad med volymändring.']],why:'ρ = Δm/ΔV = '+Number(m.toFixed(5))+' g / '+V+' cm³ = '+rho+' g/cm³.'};
 }else{
  if(i===0){return Jafla17FyTasks.powerOfTen(pick([3,-3,-2]));}
  if(i===1){const x=pick([3,5,8]);return {q:'En sträcka är '+x*2+' m och tiden är 2 s. Vad är medelfarten i m/s?',v:x,u:'m/s',wrong:[[x*4,'Dela sträckan med tiden för att få meter per sekund.']],why:'v = s/t = '+x*2+' m / 2 s = '+x+' m/s.'}}
  if(i===2){const x=pick([2,4,7]);return {q:'Skriv '+x+' km i meter.',v:x*1000,u:'m',wrong:[[x*10,'Kilo betyder 10³, alltså 1 000. Multiplicera med 1 000.']],why:x+' km = '+x+' · 10³ m = '+x*1000+' m.'}}
  if(i===6){const x=pick([0.0052,0.0034,0.0071]);return {q:'Hur många milligram är '+x.toLocaleString('sv-SE',{minimumFractionDigits:4,maximumFractionDigits:4})+' g?',v:x*1000,u:'mg',wrong:[[x/1000,'Ett milligram är en tusendel av ett gram. Antalet milligram blir större.']],why:x.toLocaleString('sv-SE',{minimumFractionDigits:4,maximumFractionDigits:4})+' g = '+(x*1000).toLocaleString('sv-SE')+' mg eftersom 1 g = 1 000 mg.'}}
  if(i===7){const x=pick([1,2,3]);return {q:'Hur många cm³ är '+x+' dm³?',v:1000*x,u:'cm³',wrong:[[10*x,'Faktorn 10 gäller en kant. Volymen har tre riktningar.'],[100*x,'100 gäller en area. För volym behövs tre faktorer 10.']],why:x+' · (10 cm)³ = '+(1000*x)+' cm³.'}}
  if(i===3){const t=pick([2,3,4]);return {q:'En kropp rör sig med 4 m/s i '+t+' s. Hur lång är sträckan i meter?',v:4*t,u:'m',wrong:[[4/t,'Sträckan är hastigheten multiplicerad med tiden.']],why:'s = v · t = 4 m/s · '+t+' s = '+4*t+' m.'}}
 }
 return null
}
function practiceSpec(i,round,level=1){
 const q=Jafla17FyTasks.make(si,i,round,level,legacyPracticeSpec(i,round));if(!q)return q;const decimal=s=>s.replace(/(?<=\d)\.(?=\d)/g,',');return {...q,why:decimal(q.why),wrong:q.wrong.map(([n,t])=>[n,decimal(t)])};
}
// Keep new numeric solutions as native mathematical lines, not prose with slash fractions.
function practiceExplanation(host,text){
 const power=t=>t.replace(/10\^(-?\d+)/g,(_,n)=>'10'+n.replace(/[-0-9]/g,c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)]));
 const match=text.match(/^([^.!?]+? = [^.!?]+)(?:\.\s*(.*))?$/);
 if(!match){const p=document.createElement('p');p.append(siMathText(text));host.append(p);return p}
 const terms=power(match[1]).split(' = ');let last;
 const first=siEquation(terms[0]+' = '+terms[1]);first.setAttribute('display','block');host.append(first);last=first;
 for(const t of terms.slice(2)){const math=mnode('math');math.setAttribute('display','block');math.setAttribute('aria-label','= '+t);math.append(mnode('mo','='),...siEquation(t).childNodes);host.append(math);last=math}
 if(match[2]){const p=document.createElement('p');p.append(siMathText(match[2]));host.append(p)}
 return last
}
function numericPractice(i,challenge=false){
 const progress=progress17.get(i)||createJafla17Progress();progress17.set(i,progress);
 const saved=drafts17.get(i), draft=saved?.round===practiceRound?saved:{round:practiceRound,level:progress.level,value:"",unit:"Välj enhet",attempts:0,assisted:false};
 const spec=practiceSpec(i,practiceRound,draft.level);if(!spec)return false;drafts17.set(i,draft);
 const unitless=spec.u==='utan enhet'||spec.u==='';
 if(unitless)draft.unit='utan enhet';
 clear();face(6);
 const title=document.createElement('p');title.append(siMathText(spec.q));output.append(title);
 const label=document.createElement('label');label.textContent='Skriv ditt värde eller din beräkning';const input=document.createElement('input');input.type='text';input.setAttribute('aria-label','Beräkning');input.placeholder='Till exempel 2,7 × 3';input.autocomplete='off';input.maxLength=120;label.append(input);output.append(label);
 const preview=document.createElement('div');preview.className='jf-math-preview';preview.setAttribute('aria-label','Förhandsvisning av beräkningen');output.append(preview);
 function readEntry(){return Jafla17SplitUnit(input.value)}
 function updatePreview(){draft.value=input.value;draft.unit=unit.value;const entry=readEntry(),math=calculationPreview(entry.value);preview.replaceChildren(...(math?[math]:[]));const u=unitless?'utan enhet':entry.unit||unit.value;if(math&&u!=='Välj enhet'&&u!=='utan enhet'){const space=mnode('mspace');space.setAttribute('width','0.25em');math.append(space,...siEquation(u).childNodes);math.setAttribute('display','inline');math.setAttribute('aria-label',entry.value+' '+u)}}
 input.addEventListener('input',updatePreview);
 const pad=document.createElement('div');pad.className='jf-math-pad';pad.setAttribute('aria-label','Matematikknappar');
 Jafla17Keyboard(input,pad,updatePreview,false,true);
 output.append(pad);
 const unitLabel=document.createElement('label');unitLabel.textContent='Enhet ';const unit=document.createElement('select');unit.setAttribute('aria-label','Svarets enhet');
 for(const u of ['Välj enhet','g','kg','cm³','dm³','m³','g/cm³','kg/dm³','kg/m³','m','s','m/s','km/h','mg','utan enhet']){const o=document.createElement('option');o.value=u;o.textContent=u;unit.append(o)}unitLabel.append(unit);if(!unitless)output.append(unitLabel);unit.addEventListener('change',updatePreview);
 const feedback=document.createElement('div');feedback.className='jf-math-feedback';feedback.setAttribute('role','status');output.append(feedback);let attempts=draft.attempts,assisted=draft.assisted,finished=false;input.value=draft.value;unit.value=draft.unit;updatePreview();
 const diagnostic=mountJ15Diagnosis(math17,{steps:[]},Jafla17FyTasks.checks(si,i,spec),output,()=>{assisted=draft.assisted=true});
 const helpButton=control(output,'Undersök mina mellanled',()=>diagnostic.start());
 if(!si&&[3,5].includes(i)){
  const group=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Kontrollera min formelomskrivning';group.append(summary);
  const label=document.createElement('label');label.textContent='Skriv en ekvation per rad (ρ, m och V).';const entry=document.createElement('textarea');entry.rows=3;entry.maxLength=600;entry.setAttribute('aria-label','Mina formelomskrivningar');entry.placeholder='ρ=m/V';label.append(entry);group.append(label);
  const info=document.createElement('div');info.setAttribute('role','status');
  control(group,'ρ',()=>{entry.setRangeText('ρ',entry.selectionStart,entry.selectionEnd,'end');entry.focus()});
  control(group,'Kontrollera mina ekvationer',()=>{
   assisted=draft.assisted=true;const r=Jafla17DensitySteps(entry.value,i===3?'m':'V');info.replaceChildren();
   const message=r.status==='unsupported'?'Jag kan inte kontrollera rad '+r.line+' i detta moment. Använd ρ, m, V, 1, multiplikation, division och parenteser.':'';
   const msg=r.status==='wrong'?'Rad '+r.line+' har ändrat sambandet. '+(i===3?'Vilken operation måste göras på båda leden för att få bort V i nämnaren?':'Utgå från ρV = m. Vilken operation får V ensam utan att ändra likheten?'):r.status==='correct'?(r.isolated?'Sambandet är bevarat på alla rader och den sökta storheten står ensam.':'Sambandet är bevarat. Fortsätt tills den sökta storheten står ensam.'):message;
   info.append(document.createTextNode(msg));if(r.status==='wrong')control(info,'Visa varför',()=>{info.append(siEquation('ρ · V = (m/V) · V = m'));if(i===5)info.append(siEquation('V = m/ρ'));});
  });group.append(info);output.append(group);
 }

 function check(){
  if(finished)return;
  const entry=readEntry(),v=readCalculation(entry.value),selected=entry.unit||unit.value;feedback.replaceChildren();
  const msg=t=>{const p=document.createElement('p');p.append(siMathText(t));feedback.append(p)};
  if(!Number.isFinite(v)){msg('Skriv ett tal eller en beräkning, till exempel 2,7 × 3. Kontrollera parenteserna.');return}
  if(unitless&&entry.unit){msg('Frågan gäller ett rent tal. Skriv svaret utan enhet.');return}
  if(entry.unit&&unit.value!=='Välj enhet'&&unit.value!==entry.unit){msg('Du har skrivit en annan enhet än den du valt. Kontrollera vilken enhet du menar.');return}
  if(selected==='Välj enhet'){msg('Välj också enhet för den storhet du söker.');return}
  const close=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(1e-9,Math.abs(b));
  if(close(v,spec.v)&&selected===spec.u){
   if(spec.form&&!spec.form(entry.value)){msg('Talet stämmer. Skriv svaret med exakt tre värdesiffror. En nolla efter decimaltecknet kan behövas för att visa precisionen.');return}
   finished=true;drafts17.delete(i);diagnostic.hide();progress.result(true,assisted,attempts+1);const memoryOutcome=j18.attempt(codeFor(i),i+':'+practiceRound,{correct:true,assisted,first:attempts===0});face(4);msg(unitless?'Ditt värde stämmer.':'Ditt värde och din enhet stämmer.');const last=practiceExplanation(feedback,spec.why);beginGesture(newExplanation(last,'answer'));input.readOnly=true;unit.disabled=true;checkButton.hidden=true;helpButton.hidden=true;compareButton.hidden=true;pad.hidden=true;memoryReminder(i,feedback,memoryOutcome);return}
  attempts++;draft.attempts=attempts;progress.result(false,assisted,attempts);face(3);
  if(close(v,spec.v))msg('Talet stämmer. Den sökta storheten ska anges i '+spec.u+'. Se hur enheterna förkortas i lösningen.');
  else {const wrong=spec.wrong.filter(([w])=>Math.abs(v-w)<=Math.max(Number.MIN_VALUE,Math.abs(w)*.0005));const outcome=j18.attempt(codeFor(i),i+':'+practiceRound,{correct:false,known:wrong.length===1,assisted,first:attempts===1});msg(wrong.length===1?wrong[0][1]:wrong.length>1?'Flera räknesätt kan ge det här svaret. Vi tittar på mellanleden innan vi avgör vilket som hänt.':unitless?'Utgå från uttrycket i frågan och kontrollera ett steg i taget. Visa förklaringen om du vill se hur det räknas ut.':'Skriv gärna ett mellanled så att du kan kontrollera vilken operation du valde. Börja med vad som är givet och vad du söker.');if(attempts>=2){progress.lower();diagnostic.start()}memoryReminder(i,feedback,outcome)}
  if(attempts===1)control(feedback,'Visa ett förklarande steg',()=>{assisted=draft.assisted=true;j18.markHelp(codeFor(i));diagnostic.start()});
 }
 const checkButton=control(output,'Kontrollera mitt svar',check);checkButton.className='jf-primary';
 input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();check()}});
 const compareButton=control(output,'Jämför med förklaringen',()=>{
  assisted=draft.assisted=true;feedback.replaceChildren();const last=practiceExplanation(feedback,spec.why);face(5);beginGesture(newExplanation(last,'answer'));
  control(feedback,'Jag kunde förklara',()=>{face(4);feedback.textContent='Gå vidare till en ny uppgift när du är redo.'});
  control(feedback,'Jag vill försöka igen',()=>{feedback.replaceChildren();input.focus()});
 });
 control(output,'Svårare räkneuppgift',()=>{progress.challenge();practiceRound++;numericPractice(i,challenge)});
 control(output,'Ny uppgift',()=>{practiceRound++;numericPractice(i,challenge)});
 return true
}

function exercise(i,challenge=false){
 if(!challenge&&numericPractice(i,challenge))return;
 clear();face(6);
 const a=activities[i];if(!a)return;
 const prompt=document.createElement('p');prompt.append(siMathText(a[challenge?6:4]));output.append(prompt);
 const label=document.createElement('label');label.textContent='Skriv eller tänk ut ditt svar först.';const entry=document.createElement('textarea');entry.rows=2;entry.setAttribute('aria-label','Ditt övningssvar (sparas inte)');entry.style.cssText='width:100%;box-sizing:border-box';label.append(entry);output.append(label);
 const reveal=document.createElement('button');reveal.type='button';reveal.textContent='Jämför med förklaringen';reveal.onclick=()=>{face(5);const answer=document.createElement('p');answer.append(siMathText(a[challenge?7:5]||'Gå tillbaka till bilden för att jämföra din lösning.'));output.append(answer);reveal.remove();
 const yes=document.createElement('button');yes.textContent='Jag kunde förklara';yes.onclick=()=>{face(4);output.replaceChildren(document.createTextNode('Bra att du kunde motivera. Pröva nästa uppgift själv.'))};
 const retry=document.createElement('button');retry.textContent='Jag vill försöka igen';retry.onclick=()=>{face(3);exercise(i,challenge)};output.append(yes,retry)};output.append(reveal)
}
function display(i,mode){if(!guides[i]||i!==getIndex())return;clear();face(mode==='practice'?6:4);const g=guides[i];if(mode==='practice'){exercise(i);return}lessonHelp(i,mode,1);}
const rows=data.pages.map((p,i)=>({title:p.title,body:(p.body||'').replace(/<[^>]*>/g,' '),protected:!guides[i]}));
const stories=si?[
 ['Vad händer när vi delar med tio?','Från 100 till 10 delar vi med tio. Samma regel gäller när vi passerar 1.','Tre steg från 1 ger en tiondel, en hundradel och en tusendel. En negativ exponent betyder att vi tar inversen av en positiv tiopotens: 10⁻³ = 1/10³ = 0,001. Alla dessa tal är positiva.','1000|100|10|1|0,1|0,01|0,001'],
 ['Vad betyder ”per sekund”?','Tänk dig att du går 6 meter på 2 sekunder med konstant fart. Dela tiden i två intervall på en sekund. Du hinner lika långt i båda intervallen.','På varje sekund hinner du 3 meter. Kvoten 6 m / 2 s = 3 m/s anger sträckan per tidsenhet. I formeln står s för sträckan, i enheten står s för sekund.','0 m|3 m|6 m'],
 ['Var finns snedstrecket?','I ms sitter m direkt framför s. Milli gör sekunden tusen gånger mindre. I m/s delar vi en sträcka med en tid.','I Mm/s hör M till meter. Varje megameter är en miljon meter. Läs därför tecknen från vänster innan du räknar.','ms|m/s|Mm/s'],
 ['Vad söker vi mellan sändaren och mottagaren?','Vi söker sträckan. På en sekund går ljuset 300 miljoner meter i modellen. Hur stor del av en sekund har vi här?','Milli betyder en tusendel. Tiden är en tiotusendels sekund. Ljuset hinner därför en tiotusendel av sträckan på en sekund.','Sändare|s = ?|Mottagare'],
 ['Hur hittar vi bollens ruta?','Följ kolumnen för större föremål. En boll är stor jämfört med en atom. Välj nu rad genom att jämföra farten med ljusets.','Bollen är långsam i den jämförelsen. Där raden och kolumnen möts hittar vi klassisk fysik. Om farten närmade sig ljusets skulle raden ändras.','Storlek|Fart|Modell'],
 ['Var börjar precisionen synas?','Täck över nollorna framför femman. De anger hur litet talet är. Börja räkna värdesiffror vid femman.','I 0,00520 g anger sista nollan en ytterligare värdesiffra jämfört med 0,0052 g. Mätetalen har samma numeriska värde. I 0,00502 g ligger nollan mellan 5 och 2. Tar vi bort den ändras själva värdet.','0,0052|0,00520|0,00502'],
 ['Hur kan 5,2 och 0,0052 beskriva samma massa?','Vi skriver om mätetalet 0,0052 till 5,2 · 10⁻³. Faktorn 5,2 är tusen gånger större och 10⁻³ kompenserar precis. Enheten är fortfarande gram.','En tusendels gram är ett milligram. Därför är 5,2 mg precis samma massa som 0,0052 g.','0,0052 g|5,2 · 10⁻³ g|5,2 mg'],
 ['Varifrån kommer den tredje faktorn tio?','Lägg tio småkuber i en rad. Tio sådana rader täcker botten. Du har nu 100 småkuber i ett lager.','Varje småkub är 1 cm hög. Kuben är 10 cm hög, så vi behöver tio lager. Vi får 10 · 100 småkuber, var och en med volymen 1 cm³.','Kant|Lager|Kub'],
 null,['Vad behöver du för att börja?','Skriv vad du vet och stryk under den enhet som efterfrågas. Jämför först hur stora enheterna är.','Byter du från meter till centimeter behövs fler centimeter för samma längd. Använd det som kontroll av ditt svar.','1 m|10 dm|100 cm']
]:[
 ['Vad kan vågen säga om klossarna?','Båda tar lika stor plats. Tänk dig att vi delar vardera klossen i lika många lika stora småkuber.','Den tyngre klossen har då mer massa i varje liten kub om materialet är jämnt fördelat. Vid olika volym behöver vi först jämföra lika stora delar.','Trä|Metall'],
 ['Varför just 3,6?','Vid 1 m/s går du 60 m på en minut. En timme består av 60 sådana minuter. Då blir sträckan 60 · 60 m.','3 600 m är 3,6 km. Samma rörelse kan alltså beskrivas med 1 m/s eller 3,6 km/h. På vägen tillbaka delar vi med 3,6.','1 s|1 min|1 h'],
 ['Varför ändras exponenten?','Nano står för en miljarddel. Skriv 48 som 4,8 gånger 10. Den extra tian hör ihop med tiopotensen.','Tio miljarddelar är en hundramiljondel. Därför blir exponenten −8 när 48 blir 4,8. Vid avrundning av 2,3456 är det i stället den första borttagna siffran 5 som gör att 4 höjs till 5.','48 ns|48 · 10⁻⁹ s|4,8 · 10⁻⁸ s'],
 ['Vad betyder per kubikcentimeter?','Titta på de lika stora kuberna. Båda har volymen 1 cm³. Vattnets massa är ungefär 1 g, aluminiumets är 2,7 g. Aluminium har alltså mer massa i samma volym. Därför är aluminiumets densitet större.','Densiteten 2,7 g/cm³ betyder att varje kubikcentimeter aluminium har massan 2,7 g. Tre sådana kuber har tillsammans volymen 3 cm³ och massan 8,1 g. Vill vi beräkna massan multiplicerar vi densiteten med volymen. Vill vi i stället beräkna densiteten delar vi massan med volymen. Svaret får då enheten g/cm³, inte g.','Vatten|Aluminium'],
 ['Varför ändras talet när vi byter enhet?','En dm är 10 cm, så 1 dm³ rymmer 10 · 10 · 10 = 1 000 kubikcentimeter. Varje cm³ aluminium har massan 2,7 g. Massan i 1 dm³ blir därför 1 000 · 2,7 g = 2 700 g = 2,7 kg. Densiteten är då 2,7 kg/dm³.','En meter är 10 dm. En m³ rymmer därför 1 000 dm³. Massan blir 1 000 · 2,7 kg = 2 700 kg. Densiteten är 2 700 kg/m³. Den har inte ändrats: vi har bara bytt hur stor volymenhet vi jämför massan med.','1 cm³|1 dm³|1 m³'],
 ['Hur får vi volymen ensam?','V står i nämnaren. Multiplicera båda leden med V. För en volym större än noll blir V/V = 1. Då återstår massan på höger sida och ρV på vänster sida.','Nu är volymen multiplicerad med densiteten. Dela båda leden med densiteten, som är större än noll. Då blir ρ/ρ = 1 och V står ensam. Tänk på hur många bitar om 2,7 g som ryms i 27 g. Varje bit upptar 1 cm³.','ρ = m/V|ρV = m|V = m/ρ'],
 ['Vad kostar resan innan taxin har rullat?','Läs av priset vid noll körd sträcka. Där finns startavgiften. För potatis betalar du däremot ingenting när du köper noll kilogram.','Vid dubbla sträckan fördubblas körkostnaden men startavgiften tas bara ut en gång. Potatisens hela pris fördubblas. Därför är bara potatispriset proportionellt mot mängden.','Potatis|Taxi'],
 ['Varför delar vi 27 med 10?','Följ aluminiumlinjen från 10 till 20 cm³. Vågrätt tillkommer 10 cm³. Lodrätt ser du att massan ökar från 27 till 54 g.','De 27 extra grammen hör till 10 cm³ av samma material. Varje kubikcentimeter bidrar med lika mycket massa. Därför delar vi massaändringen 27 g med volymändringen 10 cm³. Kvoten 2,7 g/cm³ är densiteten, inte en massa. Om vi i stället söker massan för 10 cm³ multiplicerar vi 2,7 g/cm³ med 10 cm³ och får 27 g.','10 cm³|20 cm³'],
 ['Var ska linjalen börja?','Lägg kanten vid nollstrecket. Om kanten är vid 1 cm och föremålet slutar vid 4 cm är längden skillnaden, alltså 3 cm.','Vågen behöver också en nollpunkt. Ett fel i nollan följer med vid varje vägning. Kontrollera därför nollan innan du jämför vikter av samma material.','0|1|2|3|4'],
 ['Vilken storhet söker du?','Skriv enheten som svaret ska få. Om du söker volym behöver du veta hur mycket massa som ryms i varje kubikcentimeter.','Om volymen söks delar vi massan med densiteten: V = m/ρ. Enheten g/(g/cm³) blir cm³. Söker vi massan multiplicerar vi i stället: m = ρV. Söker vi densiteten delar vi massa med volym: ρ = m/V.','Massa|Densitet|Volym']
];
function diagram(i,phase=2,c){
 const f=document.createElement('figure');f.className='jf-art';
 let art='',caption='',labels=stories[i][3].split('|');
 const teal='#006757',orange='#a04010',ink='#153948';
 const line=(x,y,X,Y,col=ink,w=2)=>art+='<path d="M'+x+' '+y+' L'+X+' '+Y+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"/>';
 const txt=(x,y,t,col=ink,size=14)=>art+='<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+col+'" font-size="'+size+'">'+t+'</text>';
 function cube(x,y,s,color){art+='<g transform="translate('+x+' '+y+') scale('+s/20+')" stroke="'+teal+'" stroke-width=".8"><path fill="'+color+'" d="M0 0h20v20H0Z"/><path fill="#d7f6ef" d="M0 0l6 -5h20l-6 5Z"/><path fill="#86c8bc" d="M20 0l6 -5v20l-6 5Z"/></g>'}
 if(!si&&i===7){
  line(42,12,42,132);line(42,132,292,132);txt(40,11,'m (g)',ink,12);txt(265,151,'V (cm³)',ink,12);
  line(42,132,262,22,teal,3);
  for(const [x,y,v,m] of [[132,87,10,27],[222,42,20,54]]){
   line(x,132,x,y,'#b3c7c7',1);line(42,y,x,y,'#b3c7c7',1);txt(24,y+4,m);txt(x,148,v);art+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+ink+'"/>'
  }
  if(phase>=1){line(132,87,222,87,teal,3);txt(177,105,'+10 cm³',teal);line(222,87,222,42,orange,3);txt(255,70,'+27 g',orange)}
  if(phase>=2){for(let j=0;j<10;j++)cube(14+29*j,174,20,j?'#c3eee6':'#ffce98');txt(155,215,'10 lika stora delar av de 27 grammen')}
  caption='Aluminium · samma material i båda punkterna';
 }else if(!si&&i===6){
  for(let j=0;j<2;j++){let x=25+j*153;line(x,29,x,112);line(x,112,x+119,112);txt(x+4,21,'kr');txt(x+105,129,j?'sträcka':'kg',ink,12);txt(x-9,125,'0');line(x,j?77:112,x+108,35,teal,3);art+='<circle cx="'+x+'" cy="'+(j?77:112)+'" r="4" fill="'+orange+'"/>';txt(x+65,146,labels[j]);if(j&&phase)txt(x+62,96,'startavgift',orange)}
  caption='Jämför de orange punkterna vid noll.';
 }else if(!si&&i===3&&phase===2){
   cube(44,17,34,'#ffdbab');cube(199,17,34,'#b1d9e3');txt(61,67,'Vatten ≈ 1 g',ink,13);txt(216,67,'Aluminium 2,7 g',ink,13);txt(155,86,'Båda: V = 1 cm³',teal,13);
   line(12,98,298,98,'#bdd8d6',1);
   txt(155,117,'Tre lika stora aluminiumkuber',ink,13);
   for(let j=0;j<3;j++){cube(31+j*99,130,44,'#b1d9e3');txt(53+j*99,193,'1 cm³',ink,13);txt(53+j*99,211,'2,7 g',teal,13)}
   line(31,219,283,219,teal);txt(155,237,'Totalt: 3 cm³ och 8,1 g',ink,13);
   caption='Tre gånger volymen ger tre gånger massan. Densiteten är fortfarande 2,7 g/cm³.';
  }else if(!si&&(i===0||i===3)){
  cube(31,28,57,'#ffdbab');cube(186,28,57,'#b1d9e3');labels.forEach((v,j)=>{txt(69+155*j,107,v);if(phase&&i===3)txt(69+155*j,128,j?'2,7 g':'≈ 1 g',teal)});
  caption=i===3?'Varje kub har volymen 1 cm³. '+(phase?'Densitet: vatten ≈ 1 g/cm³, aluminium 2,7 g/cm³.':'Jämför massorna när volymen är lika.'):'Samma volym. Vilken massa visar vågen?';
 }else if(!si&&i===4){
  const cases=[['1 cm³','2,7 g',26],['1 dm³','2,7 kg',43],['1 m³','2 700 kg',62]];
  for(let j=0;j<=phase;j++){const [v,m,size]=cases[j];const x=53+j*102;cube(x-size/2,80-size,size,'#b1d9e3');txt(x,100,v);txt(x,119,m,teal,13);if(j)txt(x-51,38,'× 1 000',orange,10)}
  caption='Schematisk bild, inte skalenlig. Varje större kub har 1 000 gånger föregående kubs volym och massa. Densiteten är densamma.';
 }else if(si&&i===7){
  for(let j=0;j<10;j++){cube(9+j*9,85,7,'#c7e9ea');if(phase>0)for(let k=0;k<10;k++)art+='<rect x="'+(111+j*8)+'" y="'+(18+k*8)+'" width="8" height="8" stroke="#13746c" stroke-width=".6" fill="#d6f5ee"/>';if(phase>1)art+='<path d="M207 '+(88-j*7)+'l16 -10h66l-16 10v7h-66Z M273 '+(88-j*7)+'l16 -10v7l-16 10Z" fill="'+(j===9?'#ffce98':'#b0e6dc')+'" stroke="#006757" stroke-width="1"/>' }
  txt(54,121,'En rad');if(phase>0)txt(151,121,'Ett lager');if(phase>1)txt(249,121,'Tio lager');caption='Varje liten kub har kanten 1 cm.';
 }else if(!si&&i===5){
  const block=(s)=>'<math display="block">'+s+'</math>',v=a=>'<mi>'+a+'</mi>',frac=(a,b)=>'<mfrac><mrow>'+a+'</mrow><mrow>'+b+'</mrow></mfrac>',eq='<mo>=</mo>',dot='<mo>·</mo>',V=v('V'),m=v('m'),r=v('ρ');
  f.innerHTML=block(r+eq+frac(m,V))+(phase?block(r+dot+V+eq+frac(m,V)+dot+V)+block(r+V+eq+m):'')+(phase>1?block(frac(r+V,r)+eq+frac(m,r))+block(V+eq+frac(m,r)):'');return f;
 }else if(si&&i===5){
  ['0,0052','0,00520','0,00502'].forEach((a,j)=>[...a].forEach((d,k)=>txt(64+30*k,28+39*j,d,phase&&k>=4?(d==='0'?orange:teal):ink,23)));caption='Börja på femman. Vilka nollor ligger efter den?';
 }else if(si&&i===4){
  ['Mycket litet','Större'].forEach((a,j)=>txt(138+j*110,16,a,ink,12));['Låg fart','Nära ljusfart'].forEach((a,j)=>txt(43,49+42*j,a,ink,12));
  for(let j=0;j<4;j++){let x=85+j%2*109,y=25+42*Math.floor(j/2);art+='<rect x="'+x+'" y="'+y+'" width="107" height="40" fill="'+(phase&&j===1?'#ffe1ae':'#d9f1ef')+'"/>';txt(x+53,y+24,['Kvantfysik','Klassisk fysik','Rel. kvantfysik','Relativitetsteori'][j],ink,12)}
  caption='Bollen · följ kolumnen för storlek och raden för fart.';
 }else{
  if(si&&i===1&&c&&c.aliases.length>=2&&c.term!=='Hastighet')labels=[c.term,c.aliases[0],c.symbol];
  if(si&&i===1&&c?.term==='Celsius')labels=['Temperatur','kelvin','K'];
  if(si&&i===2&&c&&prefixes.some(p=>p[0]===c.term)){const p=prefixes.find(p=>p[0]===c.term);labels=[p[0],p[1]||'–','10'+[...String(p[2])].map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]||'⁻').join('')]}
  const w=308/labels.length;
  labels.forEach((a,j)=>{let x=w*(j+.5);if(j)line(x-w,52,x,52,teal);line(x,44,x,60,teal,3);txt(x,30,a,j===1?orange:ink,Math.min(15,1.56*w/a.length));
   if(phase){const extra=si?[['10³','10²','10¹','10⁰','10⁻¹','10⁻²','10⁻³'],['0 s','1 s','2 s'],['millisekund','meter per s','Mm per s'],['0,10 ms','300 Mm/s',''],[],[],['× 1 000','× 10⁻³','milli']]:[[],['1 m','60 m','3 600 m'],['nano','48 = 4,8 · 10','10 · 10⁻⁹']];
    if(extra[i]?.[j]&&!(si&&c&&(i===1||i===2)))txt(x,83,extra[i][j],teal,12)}
  });caption=si&&i===3?'Schematisk ljuspuls från vänster till höger.':!si&&i===8?'Mät mellan två streck. Längden anges i cm.':'';
 }
 const h=!si&&i===3&&phase===2?246:!si&&i===7?(phase>1?226:158):!si&&i===6?156:art.includes('<rect')||art.includes('scale(')||si&&i===5?142:96;
 f.innerHTML='<svg viewBox="0 0 310 '+h+'" role="img" aria-label="'+stories[i][0]+'" style="width:100%;display:block;font:14px system-ui">'+art+'</svg>';
 if(caption){const cap=document.createElement('figcaption');cap.textContent=caption;f.append(cap)}
 return f;
}
// These cards are explanations of the selected concept, not slide summaries.
// Each row has a visual example, a causal explanation, and a common contrast.
const precise={
 'Hastighet':['6 m på 2 s → 3 m på 1 s','Dela tiden 2 s i två intervall på 1 s. Vid konstant fart hinner man lika långt i båda intervallen. Dela därför 6 m med 2 s och få 3 m/s. Därför betyder 3 m/s tre meter per sekund.','6 m är en sträcka. 6 m/s beskriver fart: för varje sekund tillkommer 6 m vid konstant fart.'],
 'Medelhastighet':['6 m på 2 s → 3 m/s','Dela hela sträckan med hela tiden. Resultatet säger hur långt man i genomsnitt hinner på en sekund i detta exempel.','Medelhastigheten behöver inte vara hastigheten i varje ögonblick.'],
 'Prefix':['1 km = 1 000 m','Prefixet kilo gör enheten tusen gånger större. Ett sådant mått motsvarar därför tusen meter.','Prefixet är en faktor, inte en egen fysikalisk storhet.'],
 'Grundpotensform':['0,0052 → 5,2 · 10⁻³','När 0,0052 blir 5,2 blir faktorn tusen gånger större. För att värdet ska vara oförändrat multiplicerar vi därför med en tusendel.','5,2 · 10³ är ett helt annat värde.'],
 'Värdesiffra':['0,00 | 502 → 3 värdesiffror','Börja på femman. Nollan mellan femman och tvåan behövs för att ange själva talet och räknas också.','De tre nollorna framför femman anger storleksordningen, inte precisionen.'],
 'Volym':['1 dm × 1 dm × 1 dm = 1 dm³','Varje kant är 10 cm. Ett lager innehåller 10 · 10 småkuber och kuben innehåller tio lager.','Area räknar två riktningar, volym tre.'],
 'Tiopotens':['10³ → 10² → 10¹ → 10⁰ → 10⁻¹','Varje steg åt höger betyder division med tio. Efter 1 kommer 0,1. Tre steg från 1 ger 0,001.','Ett negativt exponenttecken gör inte talet negativt.'],
 'SI-systemet':['längd → meter → m','Gemensamma enheter gör att ett mätetal betyder samma sak för olika personer. Exempelvis kan två längder i meter jämföras direkt.','Mätetalet utan enheten räcker inte: 3 m och 3 cm är olika längder.'],
 'Härledd enhet':['meter per sekund → m/s','När sträcka delas med tid måste även enheterna delas. Det ger meter per sekund.','m/s är inte en SI-grundenhet; den är bildad av två.'],
 'Millisekund':['ms = 10⁻³ s | m/s = meter per sekund','I ms sitter m direkt framför s och står för milli. Snedstrecket i m/s visar i stället att en sträcka delas med en tid.','ms och m/s är olika enheter.'],
 'Megameter per sekund':['Mm/s = 10⁶ m/s','Läs först stora M som mega, sedan lilla m som meter. En megameter är en miljon meter.','Stora M är inte samma prefix som lilla m.'],
 'Sträcka':['2 m/s · 3 s = 6 m','Varje sekund tillkommer två meter. Under tre sekunder blir det tre sådana delar.','Tiden multipliceras med hastigheten; sekunderna förkortas bort.'],
 'Klassisk fysik':['fotboll → stor + låg fart','Jämför bollens storlek med en atom och farten med ljusets. Då passar klassisk fysik för den här rörelsen.','Storlek och fart behöver bedömas tillsammans.'],
 'Relativitetsteori':['större föremål → fart nära ljusets','Vid farter nära ljusets räcker inte den klassiska beskrivningen av rörelsen. Då behövs relativitetsteori.','Hög fart betyder nära ljusets fart i denna jämförelse, inte bara snabbt i vardagen.'],
 'Kvantfysik':['atom → mycket liten skala','På atomskala behövs en modell som tar hänsyn till kvanteffekter.','En liten vardagsboll är inte liten på atomskala.'],
 'Relativistisk kvantfysik':['mycket liten skala + relativistiska effekter','När både kvanteffekter och relativistiska effekter är viktiga behövs en modell som tar hänsyn till båda.','Modellvalet avgörs inte av bara en av egenskaperna.'],
 'Storhet':['ℓ = 3 m | ℓ → längd','ℓ står för det vi mäter. Talet 3 anger antalet och m anger måttet.','Storheten är längd, inte talet 3 eller enheten meter.'],
 'Ledande nollor':['0,00 | 52 → 2 värdesiffror','Nollorna före femman visar femmans platsvärde. I 0,0052 står femman på tusendelsplatsen. Starta räkningen vid femman.','Ledande nollor räknas inte som värdesiffror.'],
 'Mellanliggande nolla':['0,00 | 502 → 3 värdesiffror','Nollan mellan 5 och 2 anger en plats i själva mätetalet. Om den tas bort blir talet 0,0052, vilket är ett annat värde.','Nollan mellan värdesiffrorna räknas.'],
 'Avslutande nolla':['0,0052 | 0,00520','Båda mätetalen har samma numeriska värde. Den avslutande nollan efter decimaltecknet visar att mätvärdet angetts med ytterligare en värdesiffra.','Det andra talet har tre värdesiffror, det första två.'],
 'Celsius':['temperatur → °C eller K','Celsius och kelvin är två temperaturskalor. Kelvin är SI-grundenheten för temperatur.','Grundenheten är K, inte °C.'],
 'Mätetal':['ℓ = 3 m | 3 → mätetal','Talet anger hur många av enheten som längden motsvarar. Tre meter är tre längder på en meter.','Samma mätetal med annan enhet kan betyda en annan längd.'],
 'Enhet':['3 m | 3 cm','Enheten anger vilket standardmått vi räknar i. Tre meter och tre centimeter är därför inte lika långa.','Enheten är inte en del av själva mätetalet.'],
 'Area':['10 cm × 10 cm = 100 cm²','Tio rutor i varje rad och tio rader ger hundra kvadrater med arean 1 cm².','En kvadrat har två längdriktningar, inte tre.'],
 'Liter':['1 l = 1 dm³ = 1 000 cm³','En liter fyller en kub med kanten 1 dm. Tio lager med hundra småkuber vardera ger tusen cm³.','1 cm³ motsvarar 1 ml, inte 1 l.'],
 'Kubikenhet':['10 cm × 10 cm × 10 cm = 1 000 cm³','Varje kant bidrar med en faktor tio. Multiplicera längd, bredd och höjd.','Det räcker inte att multiplicera omvandlingsfaktorn med tre.'],
 'Massa':['lika stora klossar | 30 g | 15 g','När volymen hålls lika betyder mer massa också mer massa per volymenhet. Den första klossen har därför högre densitet.','Om volymerna skiljer sig måste man jämföra kvoterna.'],
 'Enhetsomvandling':['1 m/s → 3 600 m/h → 3,6 km/h','På en timme går det 3 600 sekunder. En meter varje sekund ger 3 600 m under timmen. Dela med tusen för kilometer.','Omvandlingen tillbaka görs med division med 3,6.'],
 'Nano':['48 ns = 48 · 10⁻⁹ s = 4,8 · 10⁻⁸ s','Nano betyder en miljarddel. När 48 skrivs som 4,8 gånger tio höjs exponenten med ett.','Nano är inte milli, som betyder en tusendel.'],
 'Densitet':['4 cm³ | 12 g → 3 g/cm³','Fyra lika stora kuber av samma homogena material har tillsammans massan 12 g och volymen 4 cm³. En kub har massan 3 g. Densiteten anger massan per volymenhet: 12 g / 4 cm³ = 3 g/cm³. Det är en densitet, inte massan 3 g. För att få massan av exempelvis 2 cm³ multiplicerar vi 3 g/cm³ med 2 cm³ och får 6 g.','En större bit av samma material kan ha större massa men samma densitet.'],
 'Densitetens enheter':['2,7 g/cm³ → 2,7 kg/dm³ → 2 700 kg/m³','Tusen små cm³ ryms i en dm³. Deras sammanlagda massa är 2 700 g, alltså 2,7 kg. I en m³ ryms i sin tur tusen dm³.','Materialets densitet har inte ändrats, bara enheten och mätetalet.'],
 'Lösa ut':['ρ = m/V → ρV = m → V = m/ρ','Utgå från ρ = m/V. Multiplicera båda led med V: ρV = m. Om massan söks är vi klara. Om volymen söks delar vi därefter båda leden med ρ: V = m/ρ. Exempel: ρ = 2 g/cm³ och V = 3 cm³ ger m = 6 g. Om m = 6 g och ρ = 2 g/cm³ ger V = 3 cm³.','Samma operation måste göras på båda leden för att likheten ska bevaras.'],
 'Proportionalitet':['0 cm³ → 0 g | 10 cm³ → 27 g | 20 cm³ → 54 g','Dubbel volym ger dubbel massa för samma material. Vid noll volym är massan noll i modellen. Därför är kvoten konstant och grafen går genom origo.','En rät linje med startvärde skilt från noll är inte proportionell.'],
 'Lutning':['ΔV = 10 cm³ | Δm = 27 g','Mellan två punkter på aluminiumlinjen ökar volymen med tio cm³ och massan med 27 g. Dela massaändringen 27 g med volymändringen 10 cm³ för att få densiteten 2,7 g/cm³. Det betyder att varje ny cm³ bidrar med 2,7 g massa.','Lutningen är inte själva massan i en punkt.'],
 'Origo':['(0, 0) → V = 0 cm³, m = 0 g','Origo är där axlarna möts, så båda värdena är noll. För samma material har modellen ingen massa vid noll volym.','En startavgift gör att taxigrafen inte börjar i origo.'],
 'Mätpunkt':['(10 cm³, 27 g) → volym på x, massa på y','Gå först vågrätt längs volymaxeln till 10. Gå sedan lodrätt till 27 g. Punkten visar de två värden som hör ihop.','Byt inte plats på axlarnas värden.'],
 'Ändring':['V₁ = 10 cm³ | V₂ = 20 cm³ → ΔV = 10 cm³','Delta betyder skillnaden mellan värden. Ta det andra värdet minus det första: 20 − 10.','ΔV är förändringen, inte hela slutvolymen.'],
 'Idealmodell':['idealt: 10 cm³ → 27 g | mätt: nära 27 g','I modellen har materialet konstant densitet. En verklig mätning kan avvika något när mått eller massa är osäkra.','En avvikelse betyder inte automatiskt att sambandet är fel.'],
 'Mätning':['våg → massa | linjal → längd','Vågen ger massan. Linjalen ger de mått som behövs för att beräkna volymen utifrån formen.','Linjalen mäter inte volym direkt i det här försöket.'],
 'Nollställning':['tom våg → 0 g | föremål → avläst massa','Om vågen redan visar 2 g när den är tom läggs ett fel på alla avläsningar. Nollställ därför innan du väger.','Avläs inte föremålets massa förrän tomvågens nollpunkt kontrollerats.'],
 'Regression':['mätpunkter → anpassad linje → lutning','Anpassa en linje till flera uppmätta par av massa och volym från samma material. Linjens lutning uppskattar densiteten.','En felaktig eller osäker mätpunkt behöver inte ligga exakt på linjen.']
};
const baseExamples={'Längd':'3 m','Massa':'2 kg','Tid':'5 s','Elektrisk ström':'2 A','Temperatur':'293 K','Substansmängd':'1 mol','Ljusstyrka':'5 cd'};
const checkAnswers={
 "Hastighet": "Meter per sekund (m/s). Sträckans enhet meter delas med tidens enhet sekund.",
 "Prefix": "Prefixet anger en faktor före enheten. Milli före sekund betyder exempelvis en tusendels sekund.",
 "Grundpotensform": "Exponentens värde minskar med ett om faktorn blir tio gånger större, så produkten är oförändrad.",
 "Värdesiffra": "Tre: 5, 0 och 2. Nollan mellan 5 och 2 räknas, inte nollorna framför 5.",
 "Volym": "1 000 cm³. En kub med kanten 1 dm = 10 cm har volymen 10 · 10 · 10 cm³.",
 "Tiopotens": "10⁻³ = 1/10³ = 1/1 000 = 0,001.",
 "SI-systemet": "För att kunna jämföra och kommunicera mätningar. Mätetalet utan enheten talar inte om hur stor storheten är.",
 "Härledd enhet": "Sträckans enhet meter delas med tidens enhet sekund, vilket ger m/s.",
 "Millisekund": "I ms är m prefixet milli. I m/s är m längdenheten meter.",
 "Megameter per sekund": "Stora M betyder mega, en miljon.",
 "Sträcka": "Meter (m). I (m/s) · s förkortas sekunderna bort.",
 "Klassisk fysik": "Storlek jämförd med atomskalan och fart jämförd med ljusets fart. En stor, relativt långsam boll kan beskrivas klassiskt.",
 "Relativitetsteori": "När farten närmar sig ljusets fart behövs relativistiska effekter. Bedöm även storleken.",
 "Kvantfysik": "Om kvanteffekter är viktiga behövs kvantfysik; bedöm även om relativistiska effekter är viktiga.",
 "Relativistisk kvantfysik": "Både kvanteffekter och relativistiska effekter måste vara viktiga.",
 "Storhet": "ℓ är beteckningen för längd. 3 är mätetalet och m är enheten.",
 "Ledande nollor": "Nollorna före femman räknas inte. Värdesiffrorna är 5 och 2.",
 "Mellanliggande nolla": "Ja. Nollan mellan 5 och 2 behövs för att ange talet.",
 "Avslutande nolla": "Den sista nollan visar en ytterligare angiven värdesiffra: tre i stället för två.",
 "Celsius": "Kelvin (K).",
 "Mätetal": "3.",
 "Enhet": "Meter (m).",
 "Area": "En yta mäts i två oberoende längdriktningar: längd · bredd ger exempelvis cm².",
 "Liter": "1 000 cm³, eftersom 1 liter = 1 dm³ = (10 cm)³.",
 "Kubikenhet": "En faktor tio i varje riktning: längd, bredd och höjd.",
 "Massa": "Vid lika volym innebär större massa större densitet, eftersom ρ = m/V.",
 "Enhetsomvandling": "3 600 m. En timme är 3 600 s; 1 m/s · 3 600 s = 3 600 m.",
 "Medelhastighet": "3 600 m vid 1 m/s under hela timmen, eftersom tiden är 3 600 s.",
 "Nano": "Nanosekund: en miljarddel av en sekund, 10⁻⁹ s.",
 "Densitet": "2,7 g/cm³ betyder att 1 cm³ av materialet har massan 2,7 g. Massan för 3 cm³ är 8,1 g; densiteten är alltjämt 2,7 g/cm³.",
 "Densitetens enheter": "Samma massa och volym uttrycks med andra enheter. I 1 dm³ aluminium finns 1 000 cm³ och massan är 2 700 g = 2,7 kg. Alltså 2,7 g/cm³ = 2,7 kg/dm³.",
 "Lösa ut": "Multiplicera båda leden med V. Då får vi ρV = m. Massan beräknas genom multiplikation; först om vi söker V delar vi båda leden med ρ.",
 "Proportionalitet": "Vid noll körd sträcka finns redan en startavgift. Den blir inte dubbelt så stor när sträckan fördubblas; därför är inte hela kostnaden proportionell.",
 "Lutning": "Densiteten är massaändring per volymändring. Här 27 g / 10 cm³ = 2,7 g/cm³.",
 "Origo": "0 g. Noll volym av materialet motsvarar noll massa i modellen.",
 "Mätpunkt": "Lodräta axeln, y-axeln, märkt m (g).",
 "Ändring": "Ta slutvolym minus startvolym, ΔV = V₂ − V₁. Exempel: 20 cm³ − 10 cm³ = 10 cm³.",
 "Idealmodell": "Mätosäkerhet i massa eller volym kan ge avvikelser. Olika material kan också ha olika densitet.",
 "Mätning": "För att tom våg ska visa 0 g. Annars kan ett nollpunktsfel ingå i varje mätning.",
 "Nollställning": "Om tom våg visar 2 g och felet är konstant, blir varje avläsning 2 g för hög.",
 "Regression": "Punkterna måste beskriva samma samband. Olika material kan ha olika densitet och därmed olika lutning."
};
function answerFor(c){
 const pref=si&&prefixes.find(p=>p[0]===c.term);
 if(pref){const e=pref[2];return 'Faktorn är '+(e>0?'större än ett':e<0?'mindre än ett':'exakt ett')+'. Den är 10 upphöjt till '+e+'.';}
 if(si&&baseExamples[c.term])return 'SI-grundenheten är '+c.aliases[0]+' ('+c.symbol+').';
 if(!checkAnswers[c.term])throw Error('Missing Jafla check answer: '+c.term);
 return checkAnswers[c.term];
}
function conceptDetail(c){
 const pref=si&&prefixes.find(p=>p[0]===c.term);
 if(pref){const [name,symbol,e]=pref;
  const factor=new Intl.NumberFormat('sv-SE',{maximumFractionDigits:20,useGrouping:true}).format(10**e);
  return [name+' → '+(symbol||'inget tecken')+' → '+factor,'Prefixet står precis före enheten och betyder att enheten multipliceras med faktorn '+factor+'. '+(e===0?'Utan prefix är faktorn ett.':e<0?'En sådan enhet är mindre än enheten utan prefix.':'En sådan enhet är större än enheten utan prefix.'),'Läs stora och små bokstäver noggrant. Prefixets symbol är inte en egen enhet.']
 }
 if(si&&baseExamples[c.term])return [c.term+' → '+c.aliases[0]+' → '+baseExamples[c.term],'För '+c.term.toLowerCase()+' har vi en gemensam grundenhet: '+c.aliases[0]+'. Exemplet visar hur enheten skrivs direkt efter mätetalet.','Storheten är det vi mäter; enheten är det mått vi använder.'];
 return precise[c.term];
}
function tiles(labels,kind='cube'){
 const f=document.createElement('div'),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 const w=310/labels.length;
 svg.setAttribute('viewBox','0 0 310 102');svg.setAttribute('role','img');svg.setAttribute('aria-label',labels.join(', '));svg.style.cssText='display:block;width:100%;font:14px system-ui';
 labels.forEach((label,i)=>{
  const x=w*(i+.5),left=x-23;
  const g=document.createElementNS(ns,'g');
  const art=kind==='cube'?'<path d="M'+left+' 28h42v42h-42Z" fill="#caeae4" stroke="#146b65"/><path d="M'+left+' 28l10 -8h42l-10 8Z" fill="#e1f4ef" stroke="#146b65"/><path d="M'+(left+42)+' 28l10 -8v42l-10 8Z" fill="#85c8b9" stroke="#146b65"/>':'<rect x="'+(x-w/2+5)+'" y="24" width="'+(w-10)+'" height="42" rx="4" fill="#cfece6" stroke="#146b65"/>';
  g.innerHTML=art;const t=document.createElementNS(ns,'text');t.setAttribute('x',x);t.setAttribute('y','92');t.setAttribute('text-anchor','middle');t.setAttribute('fill','#153948');t.textContent=label;g.append(t);svg.append(g)
 });f.append(svg);return f;
}
function conceptVisual(c){
 const [example]=conceptDetail(c),f=document.createElement('figure');f.className='jf-art jf-concept-art';
 // The visual is a structured reading path or a physical representation with matching values.
 if(si&&['Volym','Liter','Kubikenhet'].includes(c.term)||!si&&['Densitetens enheter','Lösa ut','Lutning','Mätpunkt','Ändring','Origo','Proportionalitet'].includes(c.term)){
  const index=!si&&['Lutning','Mätpunkt','Ändring','Origo','Proportionalitet'].includes(c.term)?7:c.slide-1;
  const g=diagram(index,c.term==='Mätpunkt'||c.term==='Origo'||c.term==='Proportionalitet'?0:c.term==='Ändring'?1:2,c);f.append(...g.childNodes);
 }else if(c.term==='Densitet')f.append(tiles(['3 g','3 g','3 g','3 g']));
 else if(c.term==='Massa'&&!si)f.append(tiles(['30 g','15 g']));
 else if(c.term==='Hastighet'||c.term==='Medelhastighet')f.append(tiles(['3 m på 1 s','3 m på 1 s'],'strip'));
 else if(c.term==='Area'){
  const grid=document.createElement('div');grid.className='jf-area-grid';grid.setAttribute('role','img');grid.setAttribute('aria-label','10 rader med 10 rutor, varje ruta 1 cm²');for(let i=0;i<100;i++)grid.append(document.createElement('span'));f.append(grid);
 }
 const path=document.createElement('div');path.className='jf-concept-path';path.setAttribute('aria-label','Exempel');
 for(const part of example.split(/ → | \| /)){const span=document.createElement('span');span.textContent=part;path.append(span)}
 f.append(path);return f;
}
function figureFor(c){return conceptVisual(c)}
let last=-1;
const guide=JaflaLocalGuide.mount({host:panel,kind:si?'si':'density',rows,concepts,figureFor,getIndex,request:i=>{Fy1Lesson.show(i);last=i;clear();host.hidden=false;showHelp();const b=active()?.querySelector('.jf-link');if(b){origin=b;dock(b)}guide.context(i)},display,openLesson:()=>active()?.scrollIntoView(),face,ready:()=>!!guides[getIndex()]});
// Komplettera gemensamma begreppssvar med lokalt granskade motiveringssteg.
const results=panel.querySelector('.jafla-query-results');
new MutationObserver(()=>{
 const title=results.querySelector(':scope > strong');
 if(!title||results.querySelector('[data-reasoning]'))return;
 const concept=concepts.find(c=>c.term===title.textContent);
 if(!concept)return;
 recordCourse(concept.slide-1);
 const [example,explanation,contrast]=conceptDetail(concept);
 const figure=results.querySelector('.jf-art');
 const why=document.createElement('p');why.className='jf-concept-why';why.append(siMathText(explanation));(figure||title.nextElementSibling).after(why);const focus=newExplanation(why);beginGesture(focus);
 const box=document.createElement('details');box.dataset.reasoning='';
 const summary=document.createElement('summary');summary.textContent='Förklara steg för steg';box.append(summary);
 const list=document.createElement('ol');for(const line of [example,explanation,contrast]){const li=document.createElement('li');li.append(siMathText(line));list.append(li)}box.append(list);
 const check=document.createElement('details'),label=document.createElement('summary');label.textContent='Pröva en vanlig tolkning';check.append(label);
 const prompt=document.createElement('p');prompt.textContent=concept.question+' Tänk själv innan du öppnar nästa del.';check.append(prompt);
 const answer=document.createElement('details'),a=document.createElement('summary');a.textContent='Jämför med förklaringen';answer.append(a);const correction=document.createElement('p');correction.append(siMathText(answerFor(concept)));answer.append(correction);check.append(answer);box.append(check);results.append(box);
}).observe(results,{childList:true});
const query=panel.querySelector('.jafla-query'), actions=document.createElement('div'), more=document.createElement('details');
const summary=document.createElement('summary');summary.textContent='Fler val';more.append(summary,actions);
panel.prepend(avatar);panel.append(more,query);
const css=document.createElement('style');css.textContent=`
#fy1-kursstart-jafla{font:normal 1rem/1.45 system-ui;text-align:left;clear:both}
#fy1-kursstart-jafla [hidden],.jf-link[hidden],#fy1-kursstart-jafla:has(>div[hidden]),html[data-jf-single-entry] button[data-jafla-source-help]{display:none!important}
#jf-start-guide img{width:30px;height:30px;object-fit:cover;border-radius:50%;vertical-align:middle;margin-right:7px}
#fy1-kursstart-jafla img{float:left;width:60px;height:60px;border-radius:50%;margin:0 10px 6px 0}
#fy1-kursstart-jafla nav{padding:8px 0;background:none;position:static}
#fy1-kursstart-jafla summary{cursor:pointer;padding:7px 0;font-weight:650}
#fy1-kursstart-jafla button,.jf-link{font:600 .94rem/1.3 system-ui;border:1px solid #96b6bd;background:white;color:#17424a;border-radius:10px;padding:9px 11px;margin:2px;cursor:pointer}
#fy1-kursstart-jafla nav button:first-child,#fy1-kursstart-jafla .jf-primary{background:#09616a;color:white}
#fy1-kursstart-jafla .jf-art{max-width:23rem;background:white;padding:8px;border-radius:10px;margin:10px auto}
#fy1-kursstart-jafla math{font-size:1.15em;margin-block:7px}
#fy1-kursstart-jafla .jf-math-preview{min-height:1.5em;text-align:left}
#fy1-kursstart-jafla .jf-math-preview math{display:inline math;margin:4px 0;max-width:100%}
#fy1-kursstart-jafla .jf-math-pad{display:flex;flex-wrap:wrap;gap:4px;margin-block:4px 10px}
#fy1-kursstart-jafla label:has(input[aria-label='Beräkning']),#fy1-kursstart-jafla label:has(textarea[aria-label='Mina formelomskrivningar']){display:block}
#fy1-kursstart-jafla input[aria-label='Beräkning'],#fy1-kursstart-jafla textarea[aria-label='Mina formelomskrivningar']{display:block;width:min(100%,28rem);box-sizing:border-box;font:inherit;padding:.45em;border:1px solid #9bb9bf;border-radius:6px}
#fy1-kursstart-jafla .jafla-query{clear:both;padding-top:10px;border-top:1px solid #c5dada}
#fy1-kursstart-jafla [aria-live]{clear:both}
#fy1-kursstart-jafla p{margin:8px 0}
.jf-link{display:block;color:#065863;margin:5px 0;font-size:.88rem}
.jf-link img{width:26px;height:26px;border-radius:50%;vertical-align:middle;margin-right:6px}
@media print{.jf-link,#fy1-kursstart-jafla{display:none!important}}`;
css.textContent+='#fy1-kursstart-jafla .jafla-query-controls input{flex:1 1 11rem} #fy1-kursstart-jafla .jafla-query-controls{gap:4px} #fy1-kursstart-jafla .jf-art{position:relative}';
css.textContent+=`
.jf-gesture{display:inline-block;width:84px;height:84px;flex:none;border-radius:12px;background-image:url(data:image/webp;base64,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);background-repeat:no-repeat;background-size:600% 100%;background-position:100% center;vertical-align:middle}
.jf-gesture[hidden]{display:none!important}
.jf-gesture.jf-motion{animation:jf-point-once 900ms steps(5,end) 1 forwards}
@keyframes jf-point-once{from{background-position:0% center}to{background-position:100% center}}
@media(prefers-reduced-motion:reduce){.jf-gesture.jf-motion{animation:none;background-position:100% center}}
.jf-gesture-pointer{align-items:center;gap:3px}
#fy1-kursstart-jafla .jf-gesture{float:right;margin:0 6px 6px 8px}
#fy1-kursstart-jafla .jf-prior-step{color:#31575d}
#fy1-kursstart-jafla .jf-new-explanation{display:flex;align-items:center;gap:10px;padding:8px;margin:6px 0;border-left:3px solid #19776b;background:#e7f4ef;border-radius:9px;min-width:0}
#fy1-kursstart-jafla .jf-new-explanation .jf-gesture{float:none;margin:0;width:74px;height:74px}
#fy1-kursstart-jafla .jf-new-content{flex:1;min-width:0;overflow-x:auto}
#fy1-kursstart-jafla .jf-new-content p{margin:0}
#fy1-kursstart-jafla .jf-new-content{min-width:0;max-width:100%;overflow-x:auto} #fy1-kursstart-jafla .jf-new-explanation[data-jf-new=answer]{border-color:#a04a16;background:#fff2e4}
@media(max-width:480px){#fy1-kursstart-jafla .jf-new-explanation .jf-gesture{width:62px;height:62px}#fy1-kursstart-jafla .jf-new-explanation[data-jf-new=answer]{flex-wrap:wrap}#fy1-kursstart-jafla .jf-new-explanation[data-jf-new=answer] .jf-new-content{flex:1 1 100%}}
#fy1-kursstart-jafla .jf-concept-path{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;padding:8px 0}
#fy1-kursstart-jafla .jf-concept-path span{border:1px solid #a9ccca;border-radius:8px;padding:8px;background:#eff8f5;color:#164b4a;font-size:1.04rem;text-align:center;overflow-wrap:anywhere}
#fy1-kursstart-jafla .jf-concept-path span+span:before{content:'→ ';color:#14756a}
#fy1-kursstart-jafla .jf-cue{font-weight:650;color:#075b56}
#fy1-kursstart-jafla .jf-alt-cubes{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px}
#fy1-kursstart-jafla .jf-alt-cubes span{border:2px solid #19776b;background:#d3eee7;padding:8px;text-align:center;border-radius:5px}
#fy1-kursstart-jafla .jf-concept-why{clear:both}
#fy1-kursstart-jafla .jf-area-grid{display:grid;grid-template-columns:repeat(10,1fr);aspect-ratio:1;max-width:180px;margin:auto;border:1px solid #19776b}
#fy1-kursstart-jafla .jf-area-grid span{background:#d3eee7;border:1px solid #19776b}
#fy1-kursstart-jafla:has(.jf-story){width:min(100%,61rem)!important}
#fy1-kursstart-jafla .jf-story>strong{display:block;font-size:1.13em;margin-block:8px}
#fy1-kursstart-jafla:has(.jf-story)>div>img{float:right;width:44px;height:44px}
#fy1-kursstart-jafla:has(.jf-story)>button{font-size:.84rem;padding:6px 9px}
@media(min-width:850px){
 #fy1-kursstart-jafla .jf-story{display:flow-root;padding-left:108px}
 #fy1-kursstart-jafla .jf-story>.jf-art{float:left;width:44%;margin:5px 22px 10px 0}
 #fy1-kursstart-jafla .jf-story>math,#fy1-kursstart-jafla .jf-story>div{overflow:auto}
 #fy1-kursstart-jafla .jf-story>button:first-of-type{clear:left}
 #fy1-kursstart-jafla:has(.jf-story)>div>img{display:block;width:60px;height:60px}
}
`;document.head.append(css);
function control(parent,label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;parent.append(b);return b}
const home=$('.end-controls');
function indicate(fig,i,phase){
 const svg=fig.querySelector('svg');
 if(!svg){
  const rows=[...fig.querySelectorAll('math')],target=rows.at(-1);
  if(target){mark=target;mark.dataset.jaflaOutline=mark.style.outline;mark.style.outline='3px solid #08788b'}
  return
 }
 avatar.style.removeProperty('display');
 const targets=si?[[157,53],[156,52],[52,52],[153,54],[244,45],[157,65],[154,53],[54,89],[0,0],[150,52]]:[[58,61],[155,52],[155,52],[190,64],[52,89],null,[178,77],[132,87],[94,51],[155,52]];
 let [x,y]=targets[i];
 if(!si&&i===7){[x,y]=[[132,87],[177,87],[222,64]][phase]}
  if(!si&&i===3&&phase===2){[x,y]=[155,211]}
 if(si&&i===7){[x,y]=[[54,89],[151,60],[249,40]][phase]}
  if(!si&&i===4){[x,y]=[[53,65],[155,60],[257,50]][phase]}
 if(si&&i===2)x=[52,154,257][phase];
 if(si&&i===3){[x,y]=[[153,52],[52,79],[154,79]][phase]}
 if(si&&i===5){y=[20,60,99][phase];x=[184,244,214][phase]}
 if(!si&&i===6&&phase===2)x=25,y=112;
 const dot=document.createElementNS(svg.namespaceURI,'circle');dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('r',11);dot.setAttribute('stroke','#9c4409');dot.setAttribute('fill','none');dot.setAttribute('stroke-width',2);dot.dataset.jfPoint='';svg.append(dot);
 mark=dot;positionPointer()
}
const originalClear=()=>{nav.hidden=false;simple.hidden=true;first.textContent='Jag fattar inte'};
output.addEventListener('click',e=>{if(e.target.textContent==='Pröva själv')originalClear()},true);
query.addEventListener('input',()=>{originalClear();more.open=false});
query.addEventListener('click',e=>{if(e.target.closest('.jafla-query-controls')||e.target.closest('[role=option]')){originalClear();clear()}},true);
let origin=null;
function dock(node){
 if(!node?.isConnected){home.after(host);return}
 const layout=node.closest('.layout');
 if(layout&&innerWidth>=850)layout.after(host);else node.after(host)
}
function tidy(){currentFigureBlock=null;
 clear();results.replaceChildren();more.open=false;nav.hidden=false;first.textContent='Jag fattar inte';simple.textContent='Visa ett enklare exempel';simple.hidden=true;
}
function focusOutput(){
 const i=getIndex(),draft=drafts17.get(i);
 if(draft?.round===practiceRound&&!output.querySelector('.jf-math-preview')&&output.childNodes.length&&!output.querySelector('[data-j17-return]')){
  draft.assisted=true;const back=control(output,'Tillbaka till min uppgift',()=>{tidy();exercise(i);output.querySelector('input[aria-label="Beräkning"]')?.focus()});back.dataset.j17Return='';
 }
 output.tabIndex=-1;output.focus({preventScroll:true});output.scrollIntoView({block:'nearest',behavior:'instant'})
}
function firstLook(i){
 const observations=si?['Börja på 1. Varje steg åt höger i figuren delar talet med tio.','Den hela sträckan är 6 m, och tiden är 2 s.','Jämför var bokstäverna och snedstrecket sitter.','Börja med sträckan mellan sändaren och mottagaren.','Hitta kolumnen för större föremål.','Alla tre talen börjar med nollor. Leta efter den första siffran som inte är noll.','De tre uttrycken ska beskriva exakt samma massa.','Längs kanten ryms tio lika stora småkuber.','','Jämför en meter med tio decimeter och hundra centimeter.']:['Klossarna har samma volym. Vi vill jämföra hur mycket massa som ryms i den volymen.','Tänk på samma rörelse under olika lång tid.','Vi vill skriva 48 ns på grundpotensform i sekunder.','Kuberna har samma volym: 1 cm³ vardera.','Varje liten aluminiumkub har volymen 1 cm³ och massan 2,7 g.','Vi börjar med definitionen. Vilken storhet behöver stå ensam?','Titta där vardera grafen möter den lodräta axeln.','Volymen ligger på den vågräta axeln, massan på den lodräta.','Hitta nollstrecket på linjalen.','Vi behöver veta vilka värden vi har och vilken storhet vi söker.'];
 return observations[i]
}
// Hjälp till den specifika frågan om liter, skild från materialfiguren.
// MathML för SI-stödet. Enhetssymboler sätts upprätt.
const MNS='http://www.w3.org/1998/Math/MathML';
const mnode=(tag,text)=>{const e=document.createElementNS(MNS,tag);if(text!==undefined)e.textContent=text;return e};
function siMathToken(token){
 const math=mnode('math');math.setAttribute('aria-label',token);
 const row=mnode('mrow');math.append(row);
 const powers={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-'};
 function putPower(base,exp,unit=false){
  const b=mnode(unit?'mi':'mn',base);if(unit)b.setAttribute('mathvariant','normal');
  if(!exp){row.append(b);return}const p=mnode('msup');p.append(b,mnode('mn',exp));row.append(p)
 }
 const parts=token.split(/(\s+|·|=|\/)/).filter(Boolean);
 for(const part of parts){
  if(/^\s+$/.test(part)){const sp=mnode('mspace');sp.setAttribute('width','.22em');row.append(sp);continue}
  if(['·','=','/'].includes(part)){row.append(mnode('mo',part));continue}
  const match=part.match(/^([A-Za-zµ]+|[0-9]+(?:,[0-9]+)?)([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?$/);
  if(match){const base=match[1],exp=match[2]?[...match[2]].map(c=>powers[c]).join(''):null;putPower(base,exp,/^[A-Za-zµ]+$/.test(base))}
  else row.append(mnode('mi',part))
 }
 return math
}
// Equations used in the SI explanations are set as native MathML.
const siEquations=[
 '1 dm³ = (10 cm)³ = 10³ cm³ = 1 000 cm³',
 '1 dm² = 100 cm²','1 dm³ = 1 000 cm³','1 dm = 10 cm',
 '0,10 ms = 0,10 · 10⁻³ s = 10⁻⁴ s',
 '300 Mm/s = 300 · 10⁶ m/s = 3 · 10⁸ m/s',
 's = v · t','v = s/t','ρ = m/V','V = m/ρ','m = ρV','ρV = m','10⁻³ = 1/10³ = 0,001'
];
function siEquation(expression){
 // Explicit semantic operands for variable quotients, independent of unit names.
 const symbolic={
 'ρ = m/V':['ρ','m','V'],'V = m/ρ':['V','m','ρ'],'v = s/t':['v','s','t'],'ρ = Δm/ΔV':['ρ','Δm','ΔV']
 }[expression];
 if(symbolic){const math=mnode('math'),frac=mnode('mfrac');math.setAttribute('aria-label',expression);
  const vars=t=>{const r=mnode('mrow');r.append(...[...t].map(c=>mnode('mi',c)));return r};
  frac.append(vars(symbolic[1]),vars(symbolic[2]));math.append(vars(symbolic[0]),mnode('mo','='),frac);return math}
 // Preserve entire measurement operands in a calculation chain, e.g.
 // V = m/ρ = 6 g / (2 g/cm³) = 3 cm³. Splitting only spaced
 // equality signs keeps a measured quantity together above the fraction bar.
 if(expression.includes(' = ')&&expression.includes(' / ')){
  const math=mnode('math'),row=mnode('mrow');math.setAttribute('aria-label',expression);
  expression.split(' = ').forEach((term,i)=>{
   if(i)row.append(mnode('mo','='));
   if(/^[mVsρvt]$/.test(term)){row.append(mnode('mi',term));return}
   row.append(...siEquation(term).childNodes)
  });math.append(row);return math
 }
 if(/^(?:m\/V|m\/ρ|s\/t|Δm\/ΔV)$/.test(expression)){
  const math=mnode('math'),f=mnode('mfrac');math.setAttribute('aria-label',expression);
  for(const term of expression.split('/')){const r=mnode('mrow');r.append(...[...term].map(c=>mnode('mi',c)));f.append(r)}
  math.append(f);return math
 }
 // Explicit grouped operands for a quotient of measurements. Unit slashes remain inline.
 const measured=expression.match(/^(.+?) ([/]) (.+)$/);
 if(measured&&!measured[1].includes('=')&&!measured[3].includes('=')){
  const math=mnode('math'),frac=mnode('mfrac');math.setAttribute('aria-label',expression);
  frac.append(siEquation(measured[1]).firstChild,siEquation(measured[3]).firstChild);math.append(frac);return math
 }

 const powers={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'−'};
 const tokens=expression.match(/\d+(?: \d{3})*(?:,\d+)?|[A-Za-zµ]+|[ρΔ]|[₀₁₂₃₄₅₆₇₈₉]+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+|[^\s]/g)||[];
 let pos=0;
 const row=(...children)=>{const r=mnode('mrow');r.append(...children);return r};
 const op=t=>mnode('mo',t);
 const units=new Set(['dm','cm','ms','Mm','m','s','g','mg','km','kg','ns','l','L','ml','mL','h','min']);
 function atom(){
  const t=tokens[pos++];let e;
  if(t==='('){e=row(op('('),sequence(')'),op(')'));if(tokens[pos]===')')pos++}
  else if(/^\d/.test(t))e=mnode('mn',t.replaceAll(' ','\u2009'));
  else if(/^[A-Za-zµρΔ]/.test(t)){
   const unit=units.has(t)&&!((t==='s'||t==='m')&&tokens[pos]==='='&&!(pos>1&&(/^\d/.test(tokens[pos-2])||tokens[pos-2]==='/'||/^[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+$/.test(tokens[pos-2]))))&&!(t==='s'&&expression==='v = s/t')&&!(t==='m'&&/ρ/.test(expression)&&!/^\d/.test(tokens[pos-2]||''))&&!/^[₀₁₂₃₄₅₆₇₈₉]+$/.test(tokens[pos]||'');
   e=mnode('mi',t);if(unit)e.setAttribute('mathvariant','normal')
  }else e=op(t);
  if(/^[₀₁₂₃₄₅₆₇₈₉]+$/.test(tokens[pos]||'')){const sub=mnode('msub');sub.append(e,mnode('mn',[...tokens[pos++]].map(c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('')));e=sub}
  if(/^[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+$/.test(tokens[pos]||'')){
   const exponent=[...tokens[pos++]].map(c=>powers[c]).join(''),p=mnode('msup');p.append(e,mnode('mn',exponent));e=p
  }
  return e
 }
 function product(){
  let e=atom();
  while(tokens[pos]==='/'){
   pos++;const b=atom();const upright=n=>n.getAttribute?.('mathvariant')==='normal'||(n.localName==='msup'&&n.firstChild?.getAttribute('mathvariant')==='normal');
   if(upright(e)&&upright(b)){const slash=op('/');slash.setAttribute('lspace','0');slash.setAttribute('rspace','0');e=row(e,slash,b)}else{const f=mnode('mfrac');f.append(e,b);e=f}
  }
  return e
 }
 function sequence(end){
  const r=row();
  while(pos<tokens.length&&tokens[pos]!==end){
   if(['=','·','−','+'].includes(tokens[pos]))r.append(op(tokens[pos++]));
   else {if(r.childNodes.length&&r.lastChild?.localName!=='mo'){const sp=mnode('mspace');sp.setAttribute('width','.18em');r.append(sp)}r.append(product())}
  }
  return r
 }
 const math=mnode('math');math.setAttribute('aria-label',expression);math.append(sequence());return math
}
function siMathText(text){
 const f=document.createDocumentFragment();
 const escape=s=>s.replace(/[.*+?^\x7b\x7d()|[\]\\]/g,'\\$&');
 const equations=[...siEquations].sort((a,b)=>b.length-a.length).map(escape).join('|');
 const pattern=new RegExp(equations+String.raw`|\d+(?:,\d+)?\s+(?:m|g|kg|cm³|dm³|m³)\s+/\s+\d+(?:,\d+)?\s+(?:s|cm³|dm³|m³)|1\s*/\s*10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+|(?<![A-Za-z0-9])\d+(?: \d{3})*(?:,\d+)?\s*(?:Mm/s|km/h|m/s|g/cm³|kg/dm³|kg/m³|cm³|cm²|dm³|dm²|m³|m²|ms|ns|mg|kg|km|cm|dm|Mm|ml|m|s|g|l)(?![A-Za-zÅÄÖåäö])|(?<![A-Za-zÅÄÖåäö])(?:Mm/s|km/h|m/s|g/cm³|kg/dm³|kg/m³)(?![A-Za-zÅÄÖåäö])|10\^-?\d+|10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+|(?<![A-Za-z0-9])\d+(?: \d{3})*(?:,\d+)?(?![A-Za-z0-9])`,'g');
 let last=0;for(const m of text.matchAll(pattern)){
  if(m.index>last)f.append(document.createTextNode(text.slice(last,m.index)));
  const tok=m[0];
  if(/^10\^-?\d+$/.test(tok)){const sup='⁰¹²³⁴⁵⁶⁷⁸⁹',e=tok.slice(3).replace(/[0-9-]/g,c=>c==='-'?'⁻':sup[Number(c)]);f.append(siEquation('10'+e))}
  else if(siEquations.includes(tok)||/^\d{1,3} \d{3}/.test(tok)||/ \/ /.test(tok))f.append(siEquation(tok));
  else if(/^1\s*\//.test(tok)){
   const math=mnode('math'),frac=mnode('mfrac');math.setAttribute('aria-label',tok);frac.append(mnode('mn','1'));const den=siMathToken(tok.split('/')[1].trim());frac.append(den.firstChild);math.append(frac);f.append(math)
  }else if(tok.includes('/'))f.append(siEquation(tok));
  else f.append(siMathToken(tok));
  last=m.index+tok.length
 }
 if(last<text.length)f.append(document.createTextNode(text.slice(last)));return f
}

// Frågestöd för SI-systemet, kopplat till frågan på respektive bild.
const siQuestionSteps={
 0:[
  ['Räkna uppåt','Varje steg upp i exponenten multiplicerar talet med tio. Tre faktorer tio ger tusen.','10³ = 10 · 10 · 10 = 1 000'],
  ['Gå åt andra hållet','När exponenten minskar med ett delar vi med tio. Från exponenten noll till minus tre går vi från ett till en tiondel, en hundradel och till sist en tusendel.','10⁻³ = 1/10³ = 0,001'],
  ['Kontrollera tecknet','En negativ exponent ger här ett positivt tal mindre än ett. Produkten med motsvarande positiva tiopotens är ett.','10³ · 10⁻³ = 1']
 ],
 2:[
  ['Läs enheten','I m/s står m för meter och snedstrecket betyder per sekund. I ms står m först som prefix: milli, en tusendel. Vilken enhet hör bokstaven ihop med? Ett ensamt m behöver sitt sammanhang – det kan också vara en storhetssymbol.',''],
  ['Skilj prefix från enhet','Stora M är prefixet mega. Lilla m är symbolen för meter. Tillsammans betyder Mm megameter.',''],
  ['Sätt in faktorn','En megameter är en miljon meter. Jämför ms, m/s och Mm/s: i första fallet tid, i de två andra hastighet. Vilket m är ett prefix?','1 Mm/s = 10⁶ m/s']
 ],
 3:[
  ['Gör om tiden','Milli betyder en tusendel. Multiplicera därför 0,10 med 10⁻³ för att få tiden i sekunder.','0,10 ms = 0,10 · 10⁻³ s'],
  ['Gör om hastigheten','Stora M i Mm betyder mega, en miljon. Multiplicera 300 med en miljon och skriv gärna på grundpotensform.','300 Mm/s = 300 · 10⁶ m/s'],
  ['Sätt in i sambandet','Sträckan är hastigheten gånger tiden. Sekunderna i hastighetens nämnare och i tiden förkortas.','s = v · t = (300 · 10⁶ m/s) · (0,10 · 10⁻³ s)'],
  ['Samla faktorerna','Multiplicera 300 med 0,10 och addera exponenterna 6 och −3.','s = 30 · 10³ m'],
  ['Svara i kilometer','Tusen meter är en kilometer. Trettio tusen meter är trettio kilometer.','s = 30 000 m = 30 km']
 ],
 4:[
  ['Jämför storleken','En boll är mycket större än en atom. I tabellen väljer vi därför kolumnen för större föremål.',''],
  ['Jämför farten','En rullande boll rör sig mycket långsammare än ljuset. Välj raden för låga farter.',''],
  ['Välj modellen','Där raden och kolumnen möts finns klassisk fysik. Både storlek och fart behövs för valet.','']
 ],
 5:[
  ['Hitta första värdesiffran','Nollorna före femman i 0,0052 anger storleksordningen. Börja räkna vid femman. Då återstår 5 och 2.',''],
  ['Räkna den sista nollan','I 0,00520 står en nolla efter tvåan. Den anger att värdet skrivits med en extra värdesiffra. Talvärdet är fortfarande detsamma. Båda motsvarar 5,2 mg; den mer precisa skrivningen är 5,20 mg.',''],
  ['Räkna nollan i mitten','I 0,00502 ligger en nolla mellan 5 och 2. Den måste vara med för att talet ska behålla sitt värde. Därför blir antalen 2, 3 och 3.','']
 ],
 6:[
  ['Flytta decimaltecknet','För 0,0052 g flyttar vi decimaltecknet tre steg åt höger för att få faktorn 5,2. Då behöver vi multiplicera med 10⁻³.','0,0052 g = 5,2 · 10⁻³ g'],
  ['Byt enhet för massan','Milli betyder 10⁻³. Därför är 10⁻³ gram ett milligram. Båda skrivsätten beskriver samma massa.','5,2 · 10⁻³ g = 5,2 mg'],
  ['Jämför med kilometer','Kilo betyder 10³. När enheten blir tusen gånger större behövs tusen gånger färre enheter för samma sträcka.','1 500 m = 1,5 · 10³ m = 1,5 km']
 ],
 7:[
  ['Börja med en kant','En decimeter är tio centimeter. Titta på kubens kant. Längs den ryms tio småkuber med kanten en centimeter.','1 dm = 10 cm'],
  ['Räkna ett lager','Ett lager har tio rader med tio småkuber i varje. På en yta multiplicerar vi därför två längder.','1 dm² = 100 cm²'],
  ['Räkna alla lager','Kuben är också tio centimeter hög. Tio lager med hundra småkuber ger tusen kubikcentimeter. Volym är längd gånger bredd gånger höjd. Vi ersätter varje kant på 1 dm med 10 cm, så faktorn tio används tre gånger. Samma kub har hela tiden samma volym.','1 dm³ = (10 cm)³ = 10³ cm³ = 1 000 cm³']
 ]
};
const densityQuestionSteps={
 1:[
  ['Från en sekund till en minut','Vid 1 m/s färdas vi 1 m varje sekund. En minut består av 60 sekunder.','1 m/s = 60 m/min'],
  ['Från minut till timme','En timme innehåller 60 minuter. På en timme hinner vi därför 60 gånger 60 meter.','60 m/min = 3 600 m/h'],
  ['Från meter till kilometer','Tusen meter är en kilometer. Dividera antalet meter med 1 000.','3 600 m/h = 3,6 km/h'],
  ['Omvandla åt andra hållet','Eftersom 1 m/s motsvarar 3,6 km/h delar vi med 3,6 när vi går från km/h till m/s.','90 / 3,6 = 25'],
  ['Ange fartens enhet','90 km/h motsvarar 25 m/s. Kontrollera genom att multiplicera 25 med 3,6.','90 km/h = 25 m/s']
 ],
 2:[
  ['Avrunda till tre värdesiffror','I 2,3456 behåller vi 2, 3 och 4. Nästa siffra är 5, så fyran höjs till fem.','2,3456 ≈ 2,35'],
  ['Byt nano mot en tiopotens','Nano betyder en miljarddel. Skriv prefixet som 10⁻⁹ och behåll sekunder som enhet.','48 ns = 48 · 10⁻⁹ s'],
  ['Skriv på grundpotensform','48 är 4,8 gånger 10. Den extra faktorn 10 multipliceras med 10⁻⁹ och ger 10⁻⁸.','48 ns = 4,8 · 10⁻⁸ s']
 ],
 4:[
  ['Jämför volymenheterna','En dm³ innehåller 1 000 cm³. Varje kubikcentimeter aluminium har massan 2,7 g.','1 dm³ = (10 cm)³ = 1 000 cm³'],
  ['Räkna massan för en dm³','Multiplicera 2,7 g med antalet småkuber. Vi får 2 700 g, alltså 2,7 kg.','2,7 g/cm³ = 2 700 g/dm³'],
  ['Byt gram till kilogram','1 000 g är 1 kg. Samma massmängd uttryckt i kilogram ger 2,7 kg per dm³.','2 700 g/dm³ = 2,7 kg/dm³'],
  ['Gå från dm³ till m³','En m³ innehåller 1 000 dm³. Varje dm³ aluminium har massan 2,7 kg, så en m³ har massan 2 700 kg.','2,7 kg/dm³ = 2 700 kg/m³'],
  ['Kontrollera med vatten','Vattnets densitet är ungefär 1 g/cm³. Med samma två enhetsbyten får vi ungefär 1 kg/dm³ och 1 000 kg/m³.','1 g/cm³ = 1 kg/dm³ = 1 000 kg/m³']
 ],
 5:[
  ['Välj den sökta storheten','Vi söker V, volymen. Utgå från definitionen av densitet.','ρ = m/V'],
  ['Ta bort volymen ur nämnaren','Multiplicera båda leden med V. På höger sida förkortas V bort när V är större än noll.','ρ · V = (m/V) · V = m'],
  ['Få V ensam','Dela båda leden med densiteten, som är större än noll. Då står V ensam.','V = m/ρ'],
  ['Pröva med konkreta värden','En bit med massan 6 g och densiteten 2 g/cm³ består av tre kubikcentimeter.','6 g / (2 g/cm³) = 3 cm³']
 ],
 6:[
  ['Jämför vid noll','Potatis kostar ingenting när vi köper noll kilogram. Taxin kostar startavgiften redan vid noll körd sträcka.',''],
  ['Jämför vid dubbel mängd','Dubbel mängd potatis ger dubbelt pris. Dubbla taxisträckan ger inte dubbelt totalpris, eftersom startavgiften bara betalas en gång.',''],
  ['Överför till densitet','Samma homogena material har konstant densitet. Dubbel volym ger dubbel massa och vid noll volym är massan noll i modellen. Därför har potatisgrafen samma form.','m = ρ · V']
 ]
};
function siQuestionHelp(i){
 const questionSteps=si?siQuestionSteps:densityQuestionSteps;
 if(getIndex()!==i||!questionSteps[i])return;
 tidy();let phase=0;
 function draw(){
  clear();output.classList.add('jf-story');nav.hidden=true;face(phase===questionSteps[i].length-1?4:2);recordCourse(i);
  const title=document.createElement('strong');title.textContent='Förklara frågan på bilden';output.append(title);if(phase===0)courseBridge(i);
  const drawing=diagram(i,Math.min(phase,2));drawing.classList.add('jf-si-question-art');output.append(drawing);
  const steps=questionSteps[i];
  for(let n=0;n<=phase;n++){
   const [heading,reason,equation]=steps[n],section=document.createElement('div');
   if(n<phase)section.className='jf-prior-step';else section.dataset.jfCurrent='';
   const h=document.createElement('strong');h.textContent=heading;section.append(h);
   const p=document.createElement('p');p.append(siMathText(reason));section.append(p);
   if(si&&i===0&&n===1)for(const e of ['10⁰ = 1','10⁻¹ = 0,1','10⁻² = 0,01']){const m=siEquation(e);m.setAttribute('display','block');section.append(m)}
   if(si&&i===3&&n===3){section.append(siEquation('300 · 0,10 = 30'),siEquation('10⁶ · 10⁻³ = 10³'))}
   if(equation){const eq=siEquation(equation);section.append(eq)}
   output.append(section)
  }
  if(phase<steps.length-1)control(output,'Nästa steg',()=>{phase++;draw()}).className='jf-primary';
  else control(output,'Pröva själv',()=>exercise(i)).className='jf-primary';
  if(phase)control(output,'Tillbaka',()=>{phase--;draw()});
  control(output,'Visa igen',()=>{phase=0;draw()});
  const focus=newExplanation(output.querySelector('[data-jf-current] math:last-of-type')||output.querySelector('[data-jf-current]'),phase===questionSteps[i].length-1?'answer':'text');focusOutput();beginGesture(focus);if(codeFor(i))j18.record(codeFor(i),Math.min(phase,2));refreshMemory()
 }
 draw()
}

// Explain the representation that the student selected, including the current model shape.
function siFigureHelp(i,block){
 const shape=block.querySelector('[data-shape][aria-pressed="true"]')?.dataset.shape||'length';
 const model={
  length:[['Läs kanten','Figuren visar en längd på en decimeter. En decimeter är tio centimeter.','1 dm = 10 cm'],['Byt enhet','Vi mäter samma sträcka i centimeter. Eftersom varje centimeter är mindre behövs tio av dem.','1 dm = 10 cm']],
  area:[['Läs båda sidorna','Kvadratens längd och bredd är vardera en decimeter. Varje sida är tio centimeter.','1 dm = 10 cm'],['Räkna rutorna','Tio rutor i varje rad och tio rader ger hundra rutor med arean en kvadratcentimeter.','1 dm² = 100 cm²']],
  volume:[['Läs kubens kanter','Varje kant är en decimeter, alltså tio centimeter. En liten kub med kanten en centimeter har volymen en kubikcentimeter.','1 dm = 10 cm'],['Räkna lager och kuber','Ett lager innehåller tio gånger tio småkuber. Kuben är tio lager hög. Därför blir det tio gånger tio gånger tio småkuber.','1 dm³ = (10 cm)³ = 10³ cm³ = 1 000 cm³']]
 };
 const steps=i===7?model[shape]:({
  1:[['Läs en rad','Varje rad kopplar en storhet till dess grundenhet och symbol. För tid är grundenheten sekund med symbolen s.',''],['Jämför kolumnerna','Storheten är det vi mäter. Symbolen visar hur enheten skrivs efter mätetalet. Exempelvis betyder 3 s tre sekunder.','3 s']],
  2:[['Läs prefixet','I tabellen står prefixets namn och symbol bredvid faktorn. Mega har stort M och faktorn en miljon.',''],['Sätt faktorn framför enheten','I Mm står M för mega och m för meter. En megameter är en miljon meter.','1 Mm = 10⁶ m']],
  3:[['Följ ljuspulsen','Följ vägen från sändaren till mottagaren. Det är sträckan längs vägen vi söker.',''],['Koppla tiden till sträckan','Vid konstant hastighet multiplicerar vi hastigheten med tiden. Gör först om milli och mega till tiopotenser. Då kan sekunderna förkortas bort.','s = v · t']],
  4:[['Välj kolumn','Jämför bollens storlek med en atoms. Bollen hör till större föremål.',''],['Välj rad','Bollens fart är långt under ljusets. Följ raden för låg fart till kolumnen för större föremål. Där passar klassisk fysik.','']]
 })[i];
 if(!steps)return lessonHelp(i);
 tidy();currentFigureBlock=block;let phase=0;
 function draw(){
  clear();output.classList.add('jf-story');nav.hidden=true;face(phase?4:2);recordCourse(i);if(codeFor(i)){j18.record(codeFor(i),phase);refreshMemory()}
  const title=document.createElement('strong');title.textContent='Förklara figuren eller tabellen';output.append(title);
  const visual=document.createElement('div');visual.className='jf-art';
  for(const source of block.querySelectorAll('table,svg')){
   if(source.closest('[hidden],details:not([open])')||source.closest('svg')!==source&&source.closest('svg'))continue;
   const copy=source.cloneNode(true);
   for(const e of [copy,...copy.querySelectorAll('[id],[aria-labelledby]')]){e.removeAttribute('id');e.removeAttribute('aria-labelledby')}
   visual.append(copy);
  }
  if(visual.childNodes.length)output.append(visual);
  for(let n=0;n<=phase;n++){
   const section=document.createElement('div');if(n<phase)section.className='jf-prior-step';else section.dataset.jfCurrent='';
   const h=document.createElement('strong');h.textContent=steps[n][0];section.append(h);
   const p=document.createElement('p');p.append(siMathText(steps[n][1]));section.append(p);
   if(steps[n][2])section.append(siEquation(steps[n][2]));output.append(section);
  }
  if(!phase)control(output,'Nästa steg',()=>{phase=1;draw()}).className='jf-primary';
  else control(output,'Tillbaka',()=>{phase=0;draw()});
  control(output,'Visa igen',()=>{phase=0;draw()});
  const focus=newExplanation(output.querySelector('[data-jf-current] math:last-of-type')||output.querySelector('[data-jf-current]'),phase?'answer':'text');focusOutput();beginGesture(focus)
 }
 draw()
}

document.addEventListener('click',e=>{const shape=e.target.closest('[data-shape]');if(shape&&currentFigureBlock?.contains(shape)&&!panel.hidden)queueMicrotask(()=>{if(currentFigureBlock&&!panel.hidden)siFigureHelp(getIndex(),currentFigureBlock)})});
function litreQuestionHelp(initial=0){
 if(si||getIndex()!==3)return;
 tidy();let phase=initial,round=0;
 function volumePractice(){
  clear();const n=2+round++%8;para('Hur många kubikcentimeter ryms i '+n+' dm³?');
  const label=document.createElement('label');label.textContent='Beräkning i cm³ ';const input=document.createElement('input');input.setAttribute('aria-label','Antal kubikcentimeter');input.autocomplete='off';input.maxLength=120;label.append(input);output.append(label);
  const preview=document.createElement('div');preview.className='jf-math-preview';output.append(preview);
  const update=()=>{const math=calculationPreview(input.value);preview.replaceChildren(...(math?[math]:[]))};input.addEventListener('input',update);
  const pad=document.createElement('div');pad.className='jf-math-pad';output.append(pad);Jafla17Keyboard(input,pad,update,false,true);
  const feedback=para('');control(output,'Kontrollera',()=>{const v=readCalculation(input.value);const correct=v===n*1000;
   feedback.replaceChildren(siMathText(correct?'Precis! '+n+' gånger 1 000 småkuber.':!Number.isFinite(v)?'Skriv ett tal eller en beräkning.':v===n*100?'Du har räknat ett lager. Hur många lager finns på höjden?':v===n*10?'Du har räknat längs en kant. Hur många kuber ryms i ett lager?':'Utgå från 1 dm³ = 1 000 cm³ och multiplicera med antalet kubikdecimeter.'));face(correct?4:3);
   if(correct&&!output.querySelector('[data-j18-new-volume]')){input.readOnly=true;const btn=control(output,'Ny uppgift',volumePractice);btn.dataset.j18NewVolume=''}
  });control(output,'Tillbaka',()=>draw());focusOutput()
 }
 function draw(){
  clear();output.classList.add('jf-story');nav.hidden=true;face(phase===2?4:2);recordCourse(getIndex());
  const title=document.createElement('strong');title.textContent='Hur stor del av en liter är 1 cm³?';output.append(title);if(phase===0)courseBridge(3);
  const fig=document.createElement('figure');fig.className='jf-art';
  let art='<path d="M25 35H113V123H25Z M25 35L45 19H133L113 35 M113 35L133 19V107L113 123" fill="#d2eee8" stroke="#146b65" stroke-width="2"/>';
  if(phase>=1){
   for(let k=1;k<10;k++){let d=8.8*k;art+='<path d="M'+(25+d)+' 35v88 M25 '+(35+d)+'h88" stroke="#368b82" stroke-width=".8" fill="none"/>'}
  }
  art+='<text x="69" y="146" text-anchor="middle" font-size="13" fill="#173b48">1 dm = 10 cm</text>';
  if(phase>=1)art+='<text x="215" y="55" text-anchor="middle" font-size="14" fill="#173b48">10 · 10</text><text x="215" y="76" text-anchor="middle" font-size="14" fill="#006757">= 100 per lager</text>';
  if(phase>=2)art+='<text x="215" y="105" text-anchor="middle" font-size="14" fill="#173b48">10 lager</text><text x="215" y="126" text-anchor="middle" font-size="14" fill="#006757">= 1 000 kuber</text>';
  fig.innerHTML='<svg viewBox="0 0 310 160" role="img" aria-label="Kub med kanten 10 centimeter'+(phase?' och hundra rutor i ett lager':'')+'" style="width:100%;display:block">'+art+'</svg>';
  const cap=document.createElement('figcaption');cap.textContent='Varje liten kub har kanten 1 cm och volymen 1 cm³. Bilden visar ett av kubens lager.';fig.append(cap);output.append(fig);
  const texts=['En liter är 1 dm³. En kub med kanten 1 dm har kanten 10 cm. Hur många centimeter ryms längs en kant?','Längs en kant ryms 10 småkuber. Ett lager har 10 rader med 10 kuber i varje rad. Det blir 10 · 10 = 100 kuber.','Kuben är också 10 cm hög. Det behövs därför 10 lager med 100 kuber i varje. Totalt ryms 10 · 10 · 10 = 1 000 kuber. En kubikcentimeter är en tusendel av en liter, alltså 1 mL.'];for(let n=0;n<phase;n++)para(texts[n]).className='jf-prior-step';const p=para(texts[phase]);
  if(phase===2){
   const eq=document.createElement('div');eq.className='jf-volume-equations';eq.innerHTML='<math display="block"><mn>1</mn><mspace width=".2em"/><msup><mi mathvariant="normal">dm</mi><mn>3</mn></msup><mo>=</mo><msup><mrow><mo>(</mo><mn>10</mn><mspace width=".2em"/><mi mathvariant="normal">cm</mi><mo>)</mo></mrow><mn>3</mn></msup><mo>=</mo><msup><mn>10</mn><mn>3</mn></msup><mspace width=".2em"/><msup><mi mathvariant="normal">cm</mi><mn>3</mn></msup><mo>=</mo><mn>1000</mn><mspace width=".2em"/><msup><mi mathvariant="normal">cm</mi><mn>3</mn></msup></math><math display="block"><mn>1</mn><mspace width=".2em"/><msup><mi mathvariant="normal">cm</mi><mn>3</mn></msup><mo>=</mo><mn>0,001</mn><mspace width=".2em"/><mi mathvariant="normal">l</mi></math>';output.append(eq);
   control(output,'Pröva själv',volumePractice);

  }else control(output,'Nästa steg',()=>{phase++;draw()}).className='jf-primary';
  if(phase)control(output,'Tillbaka',()=>{phase--;draw()});
  control(output,'Visa igen',()=>{phase=0;draw()});
  if(phase)control(output,'Börja från grunden',()=>{phase=0;draw()});
  const focus=newExplanation(phase===2?output.querySelector('.jf-volume-equations')||p:p,phase===2?'answer':'text');focusOutput();beginGesture(focus);j18.record("volume",phase);refreshMemory();
 }
 draw()
}
function lessonHelp(i,mode='why',initial=0){
 if(!stories[i]||i!==getIndex())return;
 tidy();const [question,a,b]=stories[i];let phase=initial;
 function draw(){
  clear();output.classList.add('jf-story');nav.hidden=true;face([2,5,4][phase]);recordCourse(i);if(codeFor(i)){j18.record(codeFor(i),phase);refreshMemory()}first.textContent=phase===0?'Jag fattar inte':phase===1?'Jag fattar fortfarande inte':'Börja från grunden';simple.hidden=phase===0;
  const title=document.createElement('strong');title.textContent=question;const fig=diagram(i,phase);output.append(title,fig);if(phase===0)courseBridge(i);indicate(fig,i,phase);const cue=document.createElement('p');cue.className='jf-cue';cue.textContent=['Titta först: '+guides[i][0],'Så hänger det ihop','Nu kopplar vi till beräkningen'][phase];output.append(cue);const observation=para(firstLook(i));if(phase)observation.className='jf-prior-step';
  if(!si&&i===7)para('Exempel: aluminium, från 10 till 20 cm³. Under genomgången prövar vi modellen tillsammans på projektorn. Vid eget arbete kan du ändra värdena själv.');
  const newPart=phase?para(a):null;
  let responsePart=null;
  if(si&&i===3&&phase)para('0,10 ms = 0,10 · 10⁻³ s. Stora M i Mm/s betyder mega, så hastigheten är 300 · 10⁶ m/s.');
  if(si&&i===3&&phase===2){para('Multiplicera hastigheten med tiden. Sekunderna förkortas bort. Exponenterna ger 6 − 3 = 3.');const math=[...active().querySelectorAll('.step .si-math')].filter(el=>!host.contains(el));for(const eq of [...math].slice(2)){const strip=document.createElement('div');strip.style.overflowX='auto';strip.append(eq.cloneNode(true));output.append(strip)}}
  if(!si&&i===6&&phase===2)para('Samma idé gäller för massa och volym. Noll volym av materialet ger noll massa. Dubbel volym ger dubbel massa.');
  if(phase>=1&&codeFor(i)){j18.record(codeFor(i),phase);refreshMemory()}
  if(phase===1)para(!si&&i===4?'Hur många dm³ ryms i 1 m³? Vad blir då massan?':!si&&i===3?'Vad blir massan av tre sådana aluminiumkuber? Tänk först: en kub har massan 2,7 g.':si&&i===3?'Vad blir 6 − 3 när vi samlar tiopotenserna?':si&&i===7?'Hur många lager behövs?':!si&&i===7?'Hur många gram tillkommer för varje ny kubikcentimeter?':guides[i][2]);
  if(phase===2){
   responsePart=para(b);
   if(si&&i===7)output.insertAdjacentHTML('beforeend','<math display="block"><mn>10</mn><mspace width=".2em"/><mi mathvariant="normal">cm</mi><mo>·</mo><mn>10</mn><mspace width=".2em"/><mi mathvariant="normal">cm</mi><mo>·</mo><mn>10</mn><mspace width=".2em"/><mi mathvariant="normal">cm</mi><mo>=</mo><mn>1000</mn><mspace width=".24em"/><msup><mi mathvariant="normal">cm</mi><mn>3</mn></msup></math>');
   if(!si&&i===3)output.insertAdjacentHTML('beforeend','<math display="block"><mi>m</mi><mo>=</mo><mi>ρ</mi><mi>V</mi><mo>=</mo><mn>2,7</mn><mspace width=".24em"/><mtext>g/cm³</mtext><mo>·</mo><mn>3</mn><mspace width=".24em"/><mtext>cm³</mtext><mo>=</mo><mn>8,1</mn><mspace width=".24em"/><mtext>g</mtext></math><math display="block"><mi>ρ</mi><mo>=</mo><mfrac><mi>m</mi><mi>V</mi></mfrac><mo>=</mo><mfrac><mrow><mn>8,1</mn><mspace width=".24em"/><mtext>g</mtext></mrow><mrow><mn>3</mn><mspace width=".24em"/><mtext>cm³</mtext></mrow></mfrac><mo>=</mo><mn>2,7</mn><mspace width=".24em"/><mtext>g/cm³</mtext></math>');
    if(!si&&i===7){para('Samma homogena material har konstant densitet. För två olika volymer gäller');for(const eq of ['m₂ = ρV₂','m₁ = ρV₁','m₂ − m₁ = ρ(V₂ − V₁)'])output.append(siEquation(eq));para('Dela båda leden med volymändringen som inte är noll.');}if(!si&&i===7)output.insertAdjacentHTML('beforeend','<math display="block"><mi>ρ</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>m</mi></mrow><mrow><mi>Δ</mi><mi>V</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>54</mn><mo>−</mo><mn>27</mn></mrow><mrow><mn>20</mn><mo>−</mo><mn>10</mn></mrow></mfrac><mspace width=".25em"/><mtext>g/cm³</mtext></math><math display="block"><mi>ρ</mi><mo>=</mo><mfrac><mrow><mn>27</mn><mspace width=".24em"/><mtext>g</mtext></mrow><mrow><mn>10</mn><mspace width=".24em"/><mtext>cm³</mtext></mrow></mfrac><mo>=</mo><mn>2,7</mn><mspace width=".24em"/><mtext>g/cm³</mtext></math>');
   if(output.querySelector(':scope > math:last-of-type'))responsePart=output.querySelector(':scope > math:last-of-type');
   control(output,'Pröva själv',()=>exercise(i)).className='jf-primary';
  }else control(output,phase?'Nästa steg':'Visa varför',()=>{phase++;draw()}).className='jf-primary';
  if(phase)control(output,'Tillbaka',()=>{phase--;draw()});
  if(phase)control(output,'Visa igen',()=>{phase=0;draw()});
  if(phase)control(output,phase===1?'Jag fattar fortfarande inte':'Börja från grunden',()=>{simpler({currentTarget:{textContent:phase===1?'Visa ett enklare exempel':'Börja från grunden'}})});
  if(phase===2)control(output,'Nu förstår jag',()=>{tidy();face(6);para('Vill du prova utan hjälp?');control(output,'Testa om jag förstått',()=>exercise(i));control(output,'Till lektionen',closeHelp)});
  const focus=phase===2?responsePart:phase===1?newPart:null;
  if(focus){const row=newExplanation(focus,focus.matches('math')?'answer':'text');focusOutput();beginGesture(row)}else{const fallback=newExplanation(cue);focusOutput();if(fig.querySelector('svg,math'))beginGesture(null,fallback);else beginGesture(fallback)}
 }
 draw()
}
function para(s){const p=document.createElement('p');p.append(siMathText(s));output.append(p);return p}
// A smaller worked example must use the same numbers in the figure and explanation.
const alternative=si?[
 [['10²','100'],['10¹','10'],'Två faktorer tio ger hundra.','En faktor tio ger tio.'],
 [['6 m','2 s','3 m/s'],['1 m','1 s','1 m/s'],'Under två sekunder med konstant fart hinner du sex meter. Varje sekund tillryggalägger du tre meter, så farten är 3 m/s.','En meter under en sekund är en meter per sekund.'],
 [['2 km','2 · 1 000 m','2 000 m'],['1 km','1 000 m'],'Kilo betyder tusen, så två sådana enheter är två tusen meter.','Kilo ersätts med faktorn tusen.'],
 [['2 m/s','3 s','6 m'],['1 m/s','1 s','1 m'],'Två meter i varje sekund, tre gånger.','En meter under en sekund ger en meter.'],
 [['fotboll','stor','låg fart'],['bok','stor','stilla'],'Jämför med atomer och ljusets fart.','Boken är stor jämfört med en atom och farten är noll.'],
 [['0,040','4 och 0','2 värdesiffror'],['0,04','4','1 värdesiffra'],'Börja vid fyran. Nollan efter fyran räknas eftersom den anger hur talet är angivet.','Nollorna före fyran anger bara platsvärde.'],
 [['450 m','4,5 · 10² m'],['20 m','2 · 10¹ m'],'När faktorn delas med hundra måste vi multiplicera med hundra igen.','Två gånger tio är tjugo.'],
 [['10 rader','10 rutor/rad','100 cm²'],['1 dm','10 cm'],'Räkna rutorna rad för rad.','Längd mäts längs en enda kant.'],
 null,[['exempel','givna värden','sökt enhet'],['1 m','100 cm'],'Skriv givna och sökta storheter före formeln.','En meter innehåller hundra centimeter.']
]:[
 [['2 g','4 g','samma volym'],['lika volym','jämför massa'],'Klossarna tar lika stor plats. Den andra har dubbelt så stor massa.','Jämför samma volym så att jämförelsen blir rättvis.'],
 [['2 m/s','7 200 m/h','7,2 km/h'],['1 m/s','3 600 m/h','3,6 km/h'],'Två meter varje sekund ger 7 200 meter per timme.','En meter i varje sekund ger 3 600 meter på en timme.'],
 [['2,346','2,35'],['2,34','3 värdesiffror'],'Siffran efter fyran är sex, så fyran höjs till fem.','Börja vid tvåan och räkna tre siffror.'],
 [['3 g','3 g'],['2 g'],'Två kuber av samma material är vardera 1 cm³. Deras sammanlagda massa är 6 g. Densiteten är 6 g / 2 cm³ = 3 g/cm³; massan i varje kub är 3 g.','En kub om 1 cm³ har massan 2 g. Densiteten är 2 g / 1 cm³ = 2 g/cm³. Densitet och massa har olika enheter.'],
 [['3 g/cm³','3 kg/dm³','3 000 kg/m³'],['1 g/cm³','1 kg/dm³'],'En dm³ innehåller tusen små cm³ och gram omvandlas till kilogram.','Tusen kuber med massan ett gram vardera har massan ett kilogram.'],
 [['6 g','2 g/cm³','3 cm³'],['4 g','2 g/cm³','2 cm³'],'V = m/ρ. Dela 6 g med massan per kubikcentimeter, 2 g/cm³. Tre kuber med 2 g vardera ger 6 g. Volymen är 3 cm³.','V = m/ρ. Dela 4 g med 2 g/cm³. Två kuber med 2 g vardera ger 4 g. Volymen är 2 cm³.'],
 [['1 cm³ → 2 g','2 cm³ → 4 g'],['0 cm³ → 0 g'],'Dubbelt så stor volym ger dubbelt så stor massa.','Ingen volym av materialet innebär ingen massa i modellen.'],
 [['2 cm³ → 4 g','4 cm³ → 8 g'],['5 cm³ → 10 g'],'Massaändringen fyra gram hör till volymändringen två cm³.','Fem kuber om 1 cm³ har tillsammans massan 10 g. Varje kub har massan 2 g; densiteten är 10 g / 5 cm³ = 2 g/cm³.'],
 [['5 cm³ → 10 g','10 cm³ → 20 g'],['våg → massa','linjal → mått'],'Båda kvoterna måste stämma för samma ideala material.','Måtten behövs för att beräkna volymen.'],
 [['m','V','ρ'],['givna värden','sökt storhet'],'Välj de värden du behöver och skriv enheterna.','Börja med att avgöra vad frågan söker.']
];
function alternateWhy(i,again){return alternative[i][again?3:2]}
function simpleVisual(i,again){
 const items=alternative[i][again?1:0],el=document.createElement('div');
 if(!si&&i===3)return tiles(items);
 if(!si&&i===5){const fig=tiles(Array(again?2:3).fill('2 g'));const cap=document.createElement('p');cap.textContent='Varje kub har volymen 1 cm³.';fig.append(cap);return fig}
 if(!si&&i===0&&!again)return tiles(['2 g','4 g']);
 el.className=!si&&i===3?'jf-alt-cubes':'jf-concept-path';
 for(const item of items){const part=document.createElement('span');part.textContent=item;el.append(part)}
 return el
}
function simpler(e){
 nav.hidden=false;first.textContent='Jag fattar inte';
 const i=getIndex(),again=e.currentTarget.textContent.includes('ännu')||e.currentTarget.textContent.includes('grunden');
 clear();face(3);recordCourse(i);if(codeFor(i)){j18.record(codeFor(i),0);refreshMemory()}simple.hidden=false;simple.textContent='Visa ett ännu enklare exempel';
 const ex=activities[i][again?2:1];const f=document.createElement('figure');f.className='jf-art jf-concept-art';f.append(simpleVisual(i,again));output.append(f);para(ex);para(alternateWhy(i,again));control(output,'Till förklaringen',()=>lessonHelp(i,'why',1));focusOutput()
}
const first=control(nav,'Jag fattar inte',()=>{if(first.textContent==='Börja från grunden')simpler({currentTarget:first});else lessonHelp(getIndex(),'why',first.textContent.includes('fortfarande')?2:1)});
control(nav,'Visa och förklara',()=>lessonHelp(getIndex()));
control(nav,'Öva själv',()=>{tidy();exercise(getIndex());focusOutput()});
const simple=control(nav,'Visa ett enklare exempel',simpler);simple.hidden=true;
for(const [label,fn] of [
 ['Kan du sammanfatta?',()=>{para(activities[getIndex()][0]);output.append(diagram(getIndex()))}],
 ['Vad behöver jag kunna?',()=>para(activities[getIndex()][3])],
 ['Förklara varför',()=>lessonHelp(getIndex(),'why',1)],
 ['Visa ett enklare exempel',()=>simpler({currentTarget:simple})],
 ['Ge mig en uppgift',()=>exercise(getIndex())],['Testa om jag förstått',()=>exercise(getIndex())],
 ['Utmana mig mer',()=>exercise(getIndex(),true)],['Visa var jag ska titta',()=>point()],
 ['Visa mig steg för steg med en figur',()=>lessonHelp(getIndex())]
])control(actions,label,()=>{tidy();fn();focusOutput()});
function linkVisibility(){document.querySelectorAll('.jf-link').forEach(x=>x.hidden=!(x.closest('.slide.active')&&guides[getIndex()]&&(!panel.hidden||document.body.classList.contains('repeat'))))}
new MutationObserver(linkVisibility).observe(document.body,{attributes:true,attributeFilter:['class']});
function closeHelp(){tidy();panel.hidden=true;startGuide.setAttribute('aria-expanded','false');launch.textContent='Öppna Jafla – visuell handledning';launch.setAttribute('aria-expanded','false');dock();linkVisibility();const back=origin?.isConnected&&!origin.hidden?origin:startGuide;back.focus({preventScroll:true});if(origin?.isConnected)origin.scrollIntoView({block:'nearest'});origin=null}
function showHelp(){
 if(!guides[getIndex()])return;
 if(document.querySelector('[data-jafla-source-dialog]:not([hidden])'))document.querySelector('button[data-jafla-source-help]')?.click();
 panel.hidden=false;startGuide.setAttribute('aria-expanded','true');launch.textContent='Stäng Jafla – visuell handledning';launch.setAttribute('aria-expanded','true');face(4);
 linkVisibility();
}
launch.onclick=()=>{if(!panel.hidden)return closeHelp();showHelp();host.scrollIntoView({block:'nearest'})};
control(actions,'Hoppa över / stäng stöd',closeHelp);
control(actions,'Fler frågor till bilden',()=>{const b=document.querySelector('button[data-jafla-source-help]');if(!b||b.disabled){tidy();para('Bildfrågorna är inte redo. Du kan fortsätta med den lokala förklaringen eller försöka igen om en stund.');return}closeHelp();b.click()});
// Keep the existing source panel independently reachable. The new guide has
// its own entry: neither launcher may open both panels.
const startGuide=document.createElement('button');
startGuide.type='button';startGuide.id='jf-start-guide';startGuide.dataset.focusExclude='';
startGuide.innerHTML='<img alt="" src="../../../jafla/avatar/pose-4.jpg">Jafla';startGuide.setAttribute('aria-controls',host.id);
document.documentElement.dataset.jfSingleEntry='';
startGuide.setAttribute('aria-expanded','false');
document.querySelector('header .toolbar').append(startGuide);
startGuide.onclick=()=>{if(!panel.hidden){closeHelp();return}showHelp();
 const link=active()?.querySelector('.jf-link');if(link){origin=link;dock(link)}
 host.scrollIntoView({block:'center',behavior:'instant'})};
document.addEventListener('click',e=>{
 if(e.target.closest('button[data-jafla-source-help]')&&!panel.hidden)closeHelp();
},true);
const renameSource=()=>{const b=document.querySelector('button[data-jafla-source-help]');
 if(b&&!b.dataset.jfRenamed){b.dataset.jfRenamed='true';b.tabIndex=-1;b.setAttribute('aria-hidden','true')}};
new MutationObserver(renameSource).observe(document.querySelector('header'),{childList:true,subtree:true});renameSource();
document.querySelectorAll('.slide').forEach((slide,i)=>{
 if(!guides[i])return;
 const blocks=slide.querySelectorAll('.body-copy,.side,.step');
 blocks.forEach((block,j)=>{
 const b=document.createElement('button');b.type='button';b.className='jf-link';b.hidden=true;b.dataset.focusExclude='';
 const step=block.matches('.step'),side=block.matches('.side');
 const localQuestion=(!step&&!side&&(!si&&(i===3||!!densityQuestionSteps[i])||si&&!!siQuestionSteps[i]))?block.querySelector('.question'):null;
 const label=step?'Hur kom vi hit?':side?(block.querySelector('table')?'Förklara tabellen':'Förklara figuren'):'Hjälp mig här';
 b.innerHTML='<img alt="" src="'+avatar.src+'">'+label;
 if(localQuestion){localQuestion.after(b);b.setAttribute('aria-label',!si&&i===3?'Hjälp mig med frågan om liter och kubikcentimeter':'Hjälp mig med frågan på bilden')}else block.append(b);
 b.onclick=()=>{origin=b;showHelp();dock(b);if(localQuestion){if(!si&&i===3)litreQuestionHelp();else siQuestionHelp(i);return}if(si&&side){siFigureHelp(i,block);return}lessonHelp(i,'why',step?1:0);
 if(step){
 const local=Number(block.dataset.step);
 const reason=si?{3:['Tiden måste uttryckas i sekunder för att sekunderna i hastighetens nämnare ska kunna förkortas bort.','Samla 300 och 0,10 för sig. De ger 30. Tiopotenserna ger tusen. Då får du 30 000 meter.'],6:['Faktorn blev tusen gånger större. Därför behövs 10⁻³.','Från 1 500 till 1,5 delar vi med tusen. Faktorn 10³ återställer värdet.']}:{1:['Varje minut går du 60 meter. På en timme hinner du sextio sådana sträckor.','För att gå tillbaka till m/s delar du 90 med 3,6. Kontrollera genom att multiplicera 25 med 3,6.'],2:['Behåll de tre första värdesiffrorna i 2,3456. Siffran direkt efter fyran är 5, så höj fyran till fem: 2,35.','Skriv 48 som 4,8 gånger tio. Tio gånger 10⁻⁹ är 10⁻⁸.'],3:['En liter är 1 dm³. En liten cm³ är en av tusen lika stora delar av litern.'],4:['En dm³ innehåller tusen cm³. Massan i gram blir därför tusen gånger större än för en cm³.','En m³ innehåller tusen dm³. Multiplicera därför 2,7 kg med tusen.']};
 const selected=document.createElement('div');selected.className='jf-current-step';
 if(reason[i]?.[local]){const note=document.createElement('p');note.append(siMathText(reason[i][local]));selected.append(note)}
 const m=block.querySelector('math');if(m){const math=m.cloneNode(true);math.setAttribute('display','block');const strip=document.createElement('div');strip.style.overflowX='auto';strip.append(math);selected.append(strip)}
 if(selected.childNodes.length){output.prepend(selected);beginGesture(newExplanation(selected,'answer'));focusOutput()}}
 if(side||step){const t=block.querySelector('svg,table,math');if(t&&t.getClientRects().length){t.animate([{outline:'3px solid #08788b'},{outline:'3px solid transparent'}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:900})}}
 };
 });
});
function flatUnits(root){
 for(const f of root.querySelectorAll('mfrac')){
 const [a,b]=f.children;if(!a||!b||!a.querySelector('mi[mathvariant=normal]')&&!a.matches('mi[mathvariant=normal]'))continue;
 if(!/^(m|km|Mm|g|kg)$/.test(a.textContent.trim())||! /^(s|min|h|cm3|dm3|m3)$/.test(b.textContent.trim()))continue;
 const row=document.createElementNS(f.namespaceURI,'mrow'),slash=document.createElementNS(f.namespaceURI,'mo');slash.textContent='/';slash.setAttribute('lspace','0');slash.setAttribute('rspace','0');row.append(a,slash,b);f.replaceWith(row)
 }
}
flatUnits($('#stage'));const densityOut=$('#density-result');if(densityOut)new MutationObserver(()=>flatUnits(densityOut)).observe(densityOut,{childList:true,subtree:true});
const input=panel.querySelector('#jafla-free-question');
const ask=panel.querySelector('.jafla-query-controls button');input.placeholder='Skriv din fråga';
const responsive=document.createElement('style');responsive.textContent='html[data-fy1-protected] #jf-start-guide,html[data-fy1-protected] [data-jafla-source-help],html[data-fy1-protected] [data-jafla-source-status],html[data-fy1-protected] [data-jafla-source-dialog]{display:none!important} #fy1-kursstart-jafla *{min-width:0;box-sizing:border-box} #fy1-kursstart-jafla button{max-width:100%;white-space:normal;overflow-wrap:anywhere} #fy1-kursstart-jafla input,#fy1-kursstart-jafla select{max-width:100%} #fy1-kursstart-jafla .jafla-query-controls{flex-wrap:wrap;max-width:100%} #fy1-kursstart-jafla .jafla-query-controls input{width:min(100%,20rem)}';host.append(responsive);
function disambiguate(e){if(!si||!['m','M','ms','m/s','Mm/s'].includes(input.value.trim()))return;
 e.preventDefault();e.stopImmediatePropagation();const value=input.value.trim();
 clear();face(4);
 if(value==='m'){
  para('Lilla m kan betyda meter eller vara prefixet milli. Vilket uttryck vill du undersöka?');
  for(const [label,key] of [['ms · millisekund','milli-meter'],['m/s · meter per sekund','compare-ms']]){
   control(output,label,()=>openTargeted(key))
  }
 }else if(value==='M')openTargeted('mega');
 else if(value==='ms'||value==='m/s'||value==='Mm/s')openTargeted('compare-ms');
}
// Vanliga hela frågor får en uttrycklig begreppskoppling.

// Reviewed whole-question routes. Preserve case before normalising words.
function questionIntent(raw,i,isSI){
 const q=raw.trim().normalize('NFC'),l=q.toLocaleLowerCase('sv-SE');
 if(/\b(prov|facit|veckokoll|examination)\b/i.test(q))return null;
 if(isSI){
  if(/ms/.test(q)&&/m\/s/.test(q))return 'compare-ms';
  if(/(?:sista|avslutande|slut).*noll|noll.*(?:sista|avslutande)/.test(l))return 'trailing-zero';
  if(/^(?:[Vv]ad (?:betyder|står) )?M(?: för)?[? ]*$/.test(q))return 'mega';
  if(/^(?:[Vv]ad (?:betyder|står) )?m(?: för)?[? ]*$/.test(q))return 'milli-meter';
  if(negativePowerExponent(q)!==null)return 'negative-power';
  if(/(?:10\s*\^\s*[(]?\s*[−⁻-]|10⁻|upphöjt till minus)/.test(l))return null;
  if(i===7&&/(?:dm[³3]|dm\^3|kubikdecimeter)/.test(l)&&/(?:cm[³3]|cm\^3|kubikcentimeter)/.test(l))return 'dimensions';
  if(/(?:negativ|minus|invers|tusendel).*(?:exponent|10)|negativ exponent/i.test(q))return 'negative-power';
  if(/försvinner|förkortas|tar ut.*sekund|sekund.*tar ut/.test(l)&&/sekund|enhet/.test(l))return 'seconds';
  if(/30\s*(?:000\s*m|km)|(?:ljus|ljuset).*(?:sträck|långt)|(?:sträck|långt).*ljus/.test(l))return 'light';
  if(/(?:första|ledande|framför|början).*noll|noll.*(?:första|ledande|framför|början)/.test(l))return 'leading-zero';
  if(/5[,.]2\s*mg|(?:gram|\bg\b).*(?:milligram|\bmg\b)|(?:milligram|\bmg\b).*(?:gram|\bg\b)/.test(l))return 'milligram';
  if(/(?:1000|1\s000|tusen).*(?:100|hundra)|(?:100|hundra).*(?:1000|1\s000|tusen)|(?:kubik|dm³|dm3|cm³|cm3).*(?:varför|hur många)/.test(l)&&i===7)return 'dimensions';
 }else{
  const cubic=/(?:cm[³3]|cm\^3|kubikcentimeter)/.test(l);
  if(/g\s*\/\s*cm[³3].*kg\s*\/\s*m[³3]|kg\s*\/\s*m[³3].*g\s*\/\s*cm[³3]/.test(l))return 'density-unit';
  if(cubic&&/liter|\bl\b|dm[³3]|dm\^3|kubikdecimeter/.test(l)&&!/kg|g\s*\//.test(l))return 'litre';
  if(/(?:tyngst|tyngre|störst massa|större massa)/.test(l)&&/densitet/.test(l))return 'mass-density';
  // A cut in a physical object is different from dividing two quantities.
  if(/(?:delar|halverar|skär|kapar|delas|halveras) (?:vi |man |jag )?(?:en |ett |samma |den )?(?:kloss|bit|material|på mitten|i två)|(?:kloss|bit|material).{0,25}(?:delas|halveras|kapas|skärs)|halverar (?:både )?(?:massan och )?volymen/.test(l))return 'split';
  if(/(?:delar|dividerar|dela|dividera|delat)\s+(?:(?:vi|man|jag) )?(?:massan?|m) (?:med|genom) (?:volym(?:en)?|v)\b|massan? (?:delad|delat|dividerad) med volym/.test(l))return 'solve-density';
  if(/(?:delar|dividerar|dela|dividera) (?:vi |man |jag )?(?:massan?|m) med (?:densitet|ρ)/.test(l))return 'solve-volume';
  if(/varför.*multiplicera.*(?:densitet.*volym|volym.*densitet)/.test(l))return 'solve-mass';
  if(/origo|(?:linjen|grafen).*noll/.test(l))return 'origin';
  if(/brant|lutning.*(?:större|högre)/.test(l))return 'steep';
  if(/lutning|riktningskoefficient|delar.*27.*10/.test(l)||(/graf|diagram|linje/.test(l)&&/densitet|ρ|rho/.test(l)))return 'slope';
  if(/(?:enhet.*densitet|densitet.*enhet|vad betyder g\s*\/\s*cm)/.test(l))return 'density-units';
  if(/^(?:vad (?:är|betyder|menas med|innebär)|förklara|hur definieras)\s+(?:begreppet |en |egentligen )?(?:densitet(?:en)?|ρ|rho)(?: egentligen| för något)?[?!. ]*$/u.test(l))return 'density-meaning';
  // Only match the requested quantity next to a question verb, not later givens.
  const goal=l.match(/(?:räkn(?:a|ar)|beräkn(?:a|ar)|bestäm(?:ma|mer)?|få(?:r)?|ta(?:r)? fram|lös(?:a|er)?|sök(?:a|er)?|hitta(?:r)?|vad (?:är|blir)|hur (?:stor|hög) (?:är|blir))\s+(?:(?:jag|vi|man|du|ut|fram|själva|då|på)\s+)*(massan?|volym(?:en)?|densitet(?:en)?|rho|ρ|m|v)(?![a-zåäö])/u)
   ||l.match(/(?:^|\s)(massan?|volym(?:en)?|densitet(?:en)?|rho|ρ|m|v)\s+(?:ensam|söks|ska beräknas)/u);
  if(goal)return /^(?:m|massa)/.test(goal[1])?'solve-mass':/^v/.test(goal[1])?'solve-volume':'solve-density';
  if(/varför.*multiplicera.*densitet/.test(l))return 'solve-mass';
 }
 return null
}
// Keep the direct answer and its visual derivation tied to the same exponent.
function negativePowerSteps(n){
 const sup='⁰¹²³⁴⁵⁶⁷⁸⁹',decimal=k=>k===0?'1':'0,'+'0'.repeat(k-1)+'1';
 const factors=['noll','en','två','tre','fyra','fem','sex'];
 const label=n===1?'Räkna en faktor tio':'Räkna '+factors[n]+' faktorer tio';
 const steps=[[label,'Talet är positivt. Minustecknet i exponenten betyder att vi tar inversen av motsvarande positiva tiopotens. Vi börjar med ett och delar med tio '+factors[n]+' '+(n===1?'gång':'gånger')+'.','10⁻'+sup[n]+' = 1 / 10'+sup[n]+' = '+decimal(n)]];
 for(let k=1;k<=n;k++){
  const previous=decimal(k-1),value=decimal(k);
  steps.push([k===1?'Första divisionen':'Division '+k,'Vi delar '+previous+' med tio och får '+value+'.'+(k===n?' Nu har vi delat med tio '+factors[n]+' '+(n===1?'gång':'gånger')+'. Resultatet är positivt.':''),'10⁻'+sup[k]+' = '+previous+' / 10 = '+value])
 }
 return steps;
}
function negativePowerExponent(raw){
 const q=raw.normalize('NFC').toLocaleLowerCase('sv-SE');
 const m=q.match(/(?:^|[^\d])10\s*(?:\^\s*\(?\s*[−-]\s*([1-6])|⁻([¹²³⁴⁵⁶]))(?![⁰¹²³⁴⁵⁶⁷⁸⁹\d]|[.,]\d)/u);
 if(m)return m[1]?Number(m[1]):'¹²³⁴⁵⁶'.indexOf(m[2])+1;
 const word=q.match(/(?:tio|10)\s+upphöjt\s+till\s+minus\s+(ett|en|två|tre|fyra|fem|sex|[1-6])(?![\p{L}\d]|[.,]\d)/u);
 return word?({ett:1,en:1,två:2,tre:3,fyra:4,fem:5,sex:6}[word[1]]||Number(word[1])):null;
}
const targeted={
 'density-meaning':[3,'Vad är densitet?',[
  ['Massa per volymenhet','Densitet talar om hur stor massa en viss volym av ett material har. Jämför kuberna. Båda har volymen 1 cm³. Vilken har störst massa?',''],
  ['Lika stor volym, olika massa','Vattnet har massan ungefär 1 g. Aluminiumet har massan ungefär 2,7 g i samma volym. Därför har aluminium högre densitet.','ρ = m/V'],
  ['Vad händer med tre kuber?','Tre likadana aluminiumkuber har tre gånger så stor massa och tre gånger så stor volym. Massan per kubikcentimeter är fortfarande densamma.','ρ = 8,1 g / 3 cm³ = 2,7 g/cm³']
 ]],
 'density-units':[4,'Vilken enhet har densitet?',[
  ['Läs snedstrecket som per','SI-enheten är kilogram per kubikmeter. Om massan mäts i gram och volymen i kubikcentimeter får du gram per kubikcentimeter.','ρ = m/V'],
  ['En kubikcentimeter i taget','Varje kubikcentimeter aluminium har massan ungefär 2,7 g. En kubikdecimeter innehåller tusen sådana kuber och har massan 2 700 g, alltså 2,7 kg.','2,7 g/cm³ = 2,7 kg/dm³'],
  ['Samma material i en större kub','En kubikmeter innehåller tusen kubikdecimeter. Massan blir därför 2 700 kg. Vi har uttryckt samma densitet i en annan enhet.','2,7 kg/dm³ = 2 700 kg/m³']
 ]],
 'solve-density':[3,'Varför delar vi massan med volymen?',[
  ['Vad betyder per?', 'Vi vill veta hur många gram som hör till en enda kubikcentimeter. Tänk dig en homogen kloss med massan 12 g och volymen 4 cm³.','ρ = m/V'],
  ['Fördela massan lika','De fyra lika stora kuberna är av samma material. Därför har de samma massa. Vi delar 12 gram lika mellan fyra kuber.','ρ = 12 g / 4 cm³ = 3 g/cm³'],
  ['Kontrollera med hela klossen','Varje kub har massan 3 g. Fyra sådana kuber ska ge tillbaka den ursprungliga massan.','m = ρ · V = 3 g/cm³ · 4 cm³ = 12 g']
 ]],
 'solve-mass':[3,'Hur beräknar vi massan?',[
  ['Utgå från definitionen','Densiteten anger massan per kubikcentimeter. För att få hela massan räknar vi ihop bidraget från varje kubikcentimeter.','ρ = m/V'],
  ['Gör samma sak i båda leden','Multiplicera båda leden med V. På höger sida förkortas V bort när V är större än noll.','ρ · V = (m/V) · V = m'],
  ['Beräkna massan','Varje kubikcentimeter av materialet bidrar med 2,7 g. Tre kuber har därför massan 8,1 g.','m = ρ · V = 2,7 g/cm³ · 3 cm³ = 8,1 g']
 ]],
 'compare-ms':[2,'Varför betyder m olika i ms och m/s?',[['Läs ms','I ms står m direkt framför s. Det är prefixet milli, en tusendel.','1 ms = 10⁻³ s'],['Läs m/s','I m/s står m för meter. Snedstrecket läses per och s betyder sekund.','m/s'],['Tolka Mm/s','Stora M är mega och lilla m är meter. Läs hela enheten som megameter per sekund.','1 Mm/s = 10⁶ m/s']]],
 'trailing-zero':[5,'Räknas den sista nollan?',[['Jämför mätetalen','0,0052 g och 0,00520 g har samma talvärde. Börja räkna värdesiffrorna vid 5.',''],['Räkna värdesiffrorna','Det första värdet har två värdesiffror. Det andra har tre. Den sista nollan visar att mätvärdet anges till en finare decimal.','0,00520 g = 5,20 · 10⁻³ g'],['Kontrollera nollan i mitten','I 0,00502 g ligger en nolla mellan 5 och 2. Den räknas också.','0,00502 g = 5,02 · 10⁻³ g']]],
 'mass-density':[3,'Har den tyngsta alltid högst densitet?',[['Jämför volymerna','En stor bit kan ha större massa även om materialet har lägre densitet. Jämför först lika stora volymer.',''],['Jämför lika stora kuber','En kubikcentimeter aluminium har massan ungefär 2,7 g. En kubikcentimeter vatten har massan ungefär 1 g. Aluminium har högre densitet.','ρ = m/V'],['Pröva olika stora bitar','Fem kubikcentimeter vatten har massan ungefär 5 g. En kubikcentimeter aluminium har massan ungefär 2,7 g. Vattnet har större massa här, trots lägre densitet.','']]],
 'mega':[2,'Vad betyder stora M?',[['Läs prefixet','Stora M i Mm/s betyder mega, en miljon. Lilla m står för meter.','1 Mm = 10⁶ m'],['Läs hela enheten','Snedstrecket läses per. En megameter per sekund är en miljon meter per sekund.','1 Mm/s = 10⁶ m/s']]],
 'milli-meter':[2,'Vad betyder lilla m?',[['Jämför positionen','I m/s står m för meter, men i ms står m direkt före sekund och betyder milli.','1 ms = 10⁻³ s'],['Läs snedstrecket','I m/s står m för meter och s för sekund. Snedstrecket betyder per.','m/s']]],
 'negative-power':[0,'Vad betyder en negativ exponent?',negativePowerSteps(3)],
 'seconds':[3,'Varför försvinner sekunderna?',[['Se enheterna','Hastigheten anger meter per sekund. Tiden anger antal sekunder.','s = v · t'],['Förkorta sekunderna','I produkten multipliceras meter per sekund med sekunder. Sekunderna tar ut varandra eftersom samma enhet står i täljare och nämnare.','(m/s) · s = m']]],
 'leading-zero':[5,'Varför räknas inte den första nollan?',[['Visa platsvärdet','De ledande nollorna berättar hur liten massan är. Skriv om talet på grundpotensform så syns värdesiffrorna.','0,0052 g = 5,2 · 10⁻³ g'],['Jämför slutnollan','Den sista nollan i 0,00520 anger ytterligare en värdesiffra. Talvärdet är samma men det andra mätvärdet är angivet med fler siffror.','0,00520 g = 5,20 · 10⁻³ g']]],
 'milligram':[6,'Hur får vi 5,2 mg?',[['Byt enhet','Milli betyder en tusendel. Ett milligram är en tusendels gram.','1 mg = 10⁻³ g'],['Samma massa','Skriv först 0,0052 gram på grundpotensform. Eftersom ett milligram är en tusendels gram behövs tusen gånger fler milligram.','0,0052 g = 5,2 · 10⁻³ g = 5,2 mg']]],
 'split':[3,'Vad händer med densiteten när klossen delas?',[['Utgå från ett homogent material','En kloss har massan 12 g och volymen 4 cm³. Varje kubikcentimeter har samma massa.',''],['Dela i två lika stora bitar','Varje bit får halva massan och halva volymen. Densiteten är fortfarande tre gram per kubikcentimeter.','ρ = 3 g/cm³']]],
 'density-unit':[4,'Hur byter vi densitetsenhet?',[['Byt massa och volym','Ett tusental kubikcentimeter fyller en kubikdecimeter. Tusen gram är ett kilogram.','1 g/cm³ = 1 kg/dm³'],['Byt till kubikmeter','En kubikmeter innehåller tusen kubikdecimeter. Därför innehåller den tusen gånger så stor massa av samma material.','1 kg/dm³ = 1 000 kg/m³']]],
 'solve-volume':[5,'Hur får vi volymen ensam?',[['Börja med definitionen','Volymen står i nämnaren. Multiplicera båda leden med V.','ρ = m/V'],['Volymen står nu i en produkt','På höger sida förkortas volymen bort. På vänster sida multipliceras volymen med densiteten.','ρV = m'],['Dela båda leden med densiteten','Då blir V ensam. Gram dividerat med gram per kubikcentimeter ger kubikcentimeter.','V = m/ρ'],['Hur många kuber räcker massan till?','Varje kubikcentimeter har massan 2 g. I 6 g ryms tre sådana delar.','V = 6 g / (2 g/cm³) = 3 cm³']]],
 'slope':[7,'Varför är lutningen densiteten?',[['Jämför två punkter','Med massa på y-axeln och volym på x-axeln är densiteten linjens lutning. Läs av två punkter på aluminiumlinjen. Vid 10 cm³ är massan 27 g och vid 20 cm³ är den 54 g.','m = ρV'],['Subtrahera sambanden','Gå först åt höger från 10 till 20 cm³. Då ökar massan från 27 till 54 g. Densiteten är densamma i båda punkterna, så vi kan bryta ut den.','m₂ − m₁ = ρ(V₂ − V₁)'],['Dela med volymändringen','De extra 27 grammen hör till de extra 10 kubikcentimetrarna. Dela ändringarna. Då har du densiteten.','ρ = Δm/ΔV']]],
 'origin':[7,'Varför går linjen genom origo?',[['Noll volym','Vid noll volym finns inget material. Materialets massa blir noll.','m = ρV'],['Skilj material från behållare','Om vi väger en tom behållare också kan den ha massa. Då måste behållarens massa räknas bort innan vi använder modellen.','']]],
 'steep':[7,'Varför är grafen brantare?',[['Samma volymändring','Jämför två material med samma axelskalor och samma volymökning.',''],['Olika massaändring','Materialet som får störst massaökning per kubikcentimeter har störst densitet. Dess linje är brantare.','ρ = Δm/ΔV']]]
};
function openTargeted(key){
 const item=targeted[key];if(!item)return;
 if(getIndex()!==item[0]){Fy1Lesson.show(item[0]);last=item[0];guide.context(last);showHelp();const b=active()?.querySelector('.jf-link');if(b){origin=b;dock(b)}}
 targetedHelp(key)
}
function targetedHelp(key,returnTo=null,exponent=3){
 const item=targeted[key];if(!item)return;
 const [i,title,defaultSteps]=item;const steps=key==='negative-power'?negativePowerSteps(exponent):defaultSteps;results.replaceChildren();const searchStatus=results.previousElementSibling?.previousElementSibling;if(searchStatus?.getAttribute('role')==='status')searchStatus.textContent='';tidy();let phase=0;
 function draw(){
  clear();output.classList.add('jf-story');nav.hidden=true;face(phase===steps.length-1?4:2);recordCourse(i);
  if(memoryIndividual()&&codeFor(i)){j18.record(codeFor(i),Math.min(phase,j18.topics[codeFor(i)].max));refreshMemory()}
  const h=document.createElement('strong');h.textContent=title;output.append(h);
  const art=diagram(i,Math.min(phase,2));
  if(key==='solve-density'||key==='solve-volume'){
   const density=key==='solve-density',count=density?4:3;
   art.replaceChildren(tiles(Array(count).fill(density?(phase?'3 g':'? g'):'2 g')));
   const cap=document.createElement('figcaption');cap.textContent=density?'Fyra kuber på 1 cm³ vardera har tillsammans massan 12 g.':'Varje kub har volymen 1 cm³ och massan 2 g.';art.append(cap)
  }
  if(key==='negative-power'){
   const chain=document.createElement('div');chain.style.cssText='display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px';
   for(const v of Array.from({length:phase+1},(_,k)=>k===0?'1':'0,'+'0'.repeat(k-1)+'1')){
    if(chain.childNodes.length)chain.append(' → ');chain.append(siEquation(v))
   }
   const caption=document.createElement('figcaption');caption.textContent='Börja på ett. Varje pil betyder att du delar med tio.';art.replaceChildren(chain,caption)
  }
  if(key==='solve-mass'){art.replaceChildren(tiles(['2,7 g','2,7 g','2,7 g']));const cap=document.createElement('figcaption');cap.textContent='Varje kub har volymen 1 cm³.';art.append(cap)}
  if(key==='compare-ms'){
   art.innerHTML='<svg viewBox="0 0 310 105" role="img" aria-label="Jämförelse av millisekund, meter per sekund och megameter per sekund" style="width:100%;display:block;font:16px system-ui">'+
    ['ms','m/s','Mm/s'].map((t,j)=>'<rect x="'+(j*102+3)+'" y="12" width="98" height="55" rx="7" fill="'+(j===phase?'#cceee4':'#e9f2f1')+'" stroke="#146b65"/><text x="'+(j*102+52)+'" y="43" text-anchor="middle" fill="#173b48">'+t+'</text>').join('')+
    '<text x="155" y="89" text-anchor="middle" font-size="12" fill="#173b48">Läs prefix och snedstreck var för sig.</text></svg>';
  }
  if(key==='mass-density'&&phase===2){
   art.innerHTML='<svg viewBox="0 0 310 120" role="img" aria-label="Fem vattenkuber har tillsammans större massa än en aluminiumkub" style="width:100%;display:block;font:12px system-ui">'+
    Array.from({length:5},(_,j)=>'<rect x="'+(8+j*32)+'" y="24" width="27" height="27" fill="#b1d9e3" stroke="#146b65"/>').join('')+
    '<rect x="231" y="24" width="27" height="27" fill="#ffdbab" stroke="#146b65"/><g text-anchor="middle" fill="#173b48"><text x="84" y="73">Vatten · 5 cm³</text><text x="84" y="92">≈ 5 g</text><text x="245" y="73">Aluminium</text><text x="245" y="92">1 cm³ · 2,7 g</text></g></svg><figcaption>Varje ruta motsvarar en kubikcentimeter.</figcaption>';
  }
  if(key==='steep'){
   art.innerHTML='<svg viewBox="0 0 310 160" role="img" aria-label="Aluminium och vatten vid samma volym på gemensamma axlar" style="width:100%;display:block;font:12px system-ui"><g fill="none" stroke="#173b48" stroke-width="1.5"><path d="M37 18V133H292"/><path d="M37 133L237 24" stroke="#006757" stroke-width="3"/><path d="M37 133L237 93" stroke="#a04010" stroke-width="3" stroke-dasharray="6 3"/><path d="M137 133V78 M37 78H137 M37 113H137" stroke="#789593" stroke-dasharray="3 3"/></g><g fill="#173b48"><text x="13" y="15">m (g)</text><text x="267" y="151">V (cm³)</text><text x="132" y="148">10</text><text x="20" y="81">27</text><text x="20" y="116">10</text><text x="247" y="25" fill="#006757">Al</text><text x="244" y="96" fill="#a04010">Vatten</text></g></svg><figcaption>Samma axelskalor och 10 cm³ av vardera materialet. Aluminium ger 27 g, vatten cirka 10 g.</figcaption>';
  }
  if(key==='split'){
   art.replaceChildren();
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox','0 0 310 140');svg.setAttribute('role','img');svg.setAttribute('aria-label',phase?'Två bitar med två lika stora kuber vardera':'Fyra lika stora kuber, tre gram per kub');
   for(let j=0;j<4;j++){const x=17+j*50+(phase&&j>=2?65:0),y=24;
    const g=document.createElementNS(svg.namespaceURI,'g');
    g.innerHTML='<path d="M'+x+' '+y+'h36v36h-36z m0 0l9 -9h36l-9 9 m0 36l9 -9v-36" fill="#c7e9ea" stroke="#146b65" stroke-width="1.5"/><text x="'+(x+18)+'" y="82" text-anchor="middle" fill="#173b48" font-size="12">3 g</text>';
    svg.append(g)
   }
   const caption=document.createElement('figcaption');caption.textContent=phase?'Varje bit: 6 g och 2 cm³. Varje liten kub: 1 cm³.':'Hela klossen: 12 g och 4 cm³. Varje liten kub: 1 cm³.';art.append(svg,caption)
  }
  output.append(art);
  let current;
  for(let n=0;n<=phase;n++){
   const section=document.createElement('div');section.className=n===phase?'jf-current-step':'jf-prior-step';
   const label=document.createElement('strong');label.textContent=steps[n][0];section.append(label);
   const p=document.createElement('p');p.append(siMathText(steps[n][1]));section.append(p);
   if(key==='solve-volume'&&n===1)section.append(siEquation('ρ · V = (m/V) · V'),document.createElement('br'));
   if(key==='solve-volume'&&n===2)section.append(siEquation('(ρ · V) / ρ = m/ρ'),document.createElement('br'));
   if(key==='split'&&n===0)section.append(siEquation('12 g / 4 cm³'));
   if(key==='split'&&n===1)section.append(siEquation('6 g / 2 cm³'));
   if(key==='slope'&&n===1)for(const e of ['m₂ − m₁ = ρ · V₂ − ρ · V₁','ΔV = 20 cm³ − 10 cm³ = 10 cm³','Δm = 54 g − 27 g = 27 g'])section.append(siEquation(e),document.createElement('br'));
   if(key==='slope'&&n===2)section.append(siEquation('ρ = Δm/ΔV'),document.createElement('br'),siEquation('ρ = 27 g / 10 cm³ = 2,7 g/cm³'));
   else
   if(steps[n][2])section.append(siEquation(steps[n][2]));
   output.append(section);current=section
  }
  if(phase<steps.length-1)control(output,'Nästa steg',()=>{phase++;draw()}).className='jf-primary';
  else if(returnTo===null){
   const densityPractice=key==='solve-density'||key==='density-meaning';
   control(output,densityPractice?'Öva på att beräkna densitet':'Pröva själv',()=>{
    if(!densityPractice)return exercise(i);
    Fy1Lesson.show(7);last=7;guide.context(7);showHelp();const b=active()?.querySelector('.jf-link');if(b){origin=b;dock(b)}exercise(7)
   }).className='jf-primary'
  }
  if(phase)control(output,'Tillbaka',()=>{phase--;draw()});
  control(output,'Visa igen',()=>{phase=0;draw()});
  const focus=newExplanation(Array.from(current.children).filter(el=>el.localName==='math').at(-1)||current,phase===steps.length-1?'answer':'text');focusOutput();beginGesture(focus)
 }
 draw()
}

function routeQuestion(e){

 const q=input.value.trim().toLocaleLowerCase('sv-SE');
 if(/\b(prov|facit|veckokoll|examination)\b/i.test(q)||!guides[getIndex()])return;
 const intent=questionIntent(input.value,getIndex(),si);
 const exponent=negativePowerExponent(input.value)??3;
 if(intent){
  e.preventDefault();e.stopImmediatePropagation();
  const i=intent==='light'?3:intent==='dimensions'?7:intent==='litre'?3:targeted[intent][0];
  if(i!==getIndex()){Fy1Lesson.show(i);last=i;guide.context(i);showHelp();const b=active()?.querySelector('.jf-link');if(b){origin=b;dock(b)}}
  if(intent==='light'||intent==='dimensions')siQuestionHelp(i);
  else if(intent==='litre')litreQuestionHelp();
  else targetedHelp(intent,null,exponent);
  return
 }
 let term;
 if(si&&/ms.*m\/s|m\/s.*ms/.test(q))term='Millisekund';
 else if(si&&/mellanliggande nolla/.test(q))term='Mellanliggande nolla';else if(si&&/sista nollan/.test(q))term='Avslutande nolla';
 else if(!si&&/betyder (rå|rho|ρ)|per kubikcentimeter|massa per volym/.test(q))term='Densitet';
  else if(!si&&/(beräkna|räkna ut|bestämma|får vi|får man) (ut )?(massan|volymen)|varför (multiplicerar|delar).*densitet/.test(q))term='Lösa ut';
 else if(!si&&/tyngst.*densitet|densitet.*tyngst/.test(q))term='Densitet';
 else if(!si&&/delar.*27.*10|27.*delat.*10/.test(q))term='Lutning';
 else if(/varför blir.*tusen/.test(q)){
  if(si&&getIndex()===7)term='Kubikenhet';
  else if(!si&&getIndex()===4)term='Densitetens enheter';
  else {e.preventDefault();e.stopImmediatePropagation();clear();face(4);output.textContent='Menar du prefixet kilo, kubens lager eller ett byte av densitetsenhet? Välj ett begrepp i listan.';return}
 }
 if(!term)return;
 e.preventDefault();e.stopImmediatePropagation();
 const c=concepts.find(x=>x.term===term);if(!c)return;
 if(!si&&term==='Lutning'&&getIndex()===7){lessonHelp(7,'why',1);return}
  if(!si&&term==='Densitet'&&getIndex()===3&&/per kubikcentimeter|massa per volym/.test(q)){lessonHelp(3,'why',0);return}
 clear();face(4);results.replaceChildren();
 const title=document.createElement('strong');title.textContent=c.term;results.append(title);
 const definition=document.createElement('p');definition.textContent=c.definition;results.append(definition);
 const figure=figureFor(c);if(figure)results.append(figure);
 const question=document.createElement('p');question.textContent=c.question;results.append(question);
 const link=document.createElement('button');link.type='button';link.textContent='Visa i lektionen';link.onclick=()=>{const i=c.slide-1;Fy1Lesson.show(i);last=i;guide.context(i);showHelp();const b=active()?.querySelector('.jf-link');if(b){origin=b;dock(b)}lessonHelp(i,'why',0)};results.append(link);

}
ask.addEventListener('click',routeQuestion,true);
input.addEventListener('keydown',e=>{if(e.key==='Enter')routeQuestion(e)},true);
input.addEventListener('input',()=>{clear();face(1)});ask.addEventListener('click',disambiguate,true);input.addEventListener('keydown',e=>{if(e.key==='Enter')disambiguate(e)},true);
function sync(){let i=getIndex();if(i===last)return;last=i;
 dock();origin=null;tidy();document.querySelectorAll('.jf-link').forEach(x=>x.hidden=true);const protectedSlide=!guides[i];
 if(protectedSlide){
  document.querySelectorAll('[data-jafla-source-dialog]:not([hidden])').forEach(()=>document.querySelector('[data-jafla-source-help]')?.click());
  document.documentElement.dataset.fy1Protected='';
 }else delete document.documentElement.dataset.fy1Protected;
 clear();guide.context(i);host.hidden=protectedSlide;startGuide.hidden=protectedSlide;panel.hidden=true;startGuide.setAttribute('aria-expanded','false');launch.textContent='Öppna Jafla – visuell handledning';launch.setAttribute('aria-expanded','false');linkVisibility();
}
new MutationObserver(sync).observe($('#stage'),{subtree:true,attributes:true,attributeFilter:['aria-hidden']});
document.querySelectorAll('.slide').forEach(el=>el.addEventListener('lesson:reset',()=>{dock();origin=null;tidy();document.querySelectorAll('.jf-link').forEach(x=>x.hidden=true);panel.hidden=true;startGuide.setAttribute('aria-expanded','false');launch.textContent='Öppna Jafla – visuell handledning';launch.setAttribute('aria-expanded','false');input.value='';input.dispatchEvent(new Event('input'));linkVisibility()}));sync();
})();

// Unit quotients use upright symbols and a solidus. Keep mathematical
// quotients (including measured quantities) as fractions.
(()=>{
 if(!/\/fy1\/kapitel-2\/(si-systemet|densitet)\/(?:index\.html)?$/.test(location.pathname))return;
 const stage=document.getElementById('stage');if(!stage)return;
 const ns='http://www.w3.org/1998/Math/MathML';
 const unitNames=new Set(['m','s','h','min','g','kg','cm','dm','km','mm','ms','mg','µm','Mm','l','L','ml','mL','kr','A','K','mol','cd']);
 function unitPart(node){
  if(node.localName==='mi')return node.getAttribute('mathvariant')==='normal'&&unitNames.has(node.textContent.trim());
  if(node.localName==='mn')return /^\d+$/.test(node.textContent.trim())&&node.parentElement?.localName==='msup';
  if(!['mrow','msup'].includes(node.localName))return false;
  return node.children.length>0&&[...node.children].every(unitPart);
 }
 function normalize(){
  for(const fraction of stage.querySelectorAll('math mfrac')){
   const [a,b]=fraction.children;if(!a||!b||!unitPart(a)||!unitPart(b))continue;
   const row=document.createElementNS(ns,'mrow'),slash=document.createElementNS(ns,'mo');
   slash.textContent='/';row.append(a.cloneNode(true),slash,b.cloneNode(true));fraction.replaceWith(row);
  }
 }
 new MutationObserver(normalize).observe(stage,{childList:true,subtree:true});normalize();
})();

/* Fy1 1.8 legacy memory: only the selected teaching/repetition routes. */
(()=>{const route=location.pathname.match(/\/fy1\/kapitel-[2349]\/([^/]+)\/(?:index\.html)?$/);if(!route||!['matnoggrannhet','storheter-och-enheter','hastighet','s-t-graf','acceleration','v-t-och-a-t-grafer','konstant-acceleration','newtons-forsta-lag','newtons-andra-lag','newtons-tredje-lag','karnreaktioner','aktivitet-och-halveringstid','stralning-moter-materia','straldoser','fusion-och-fission','medicinska-metoder','si-systemet','densitet'].includes(route[1])||document.querySelector('script[data-fy1-j18-bootstrap]'))return;const s=document.createElement('script');s.dataset.fy1J18Bootstrap='';s.src=new URL('../../../jafla/pedagogik/fy1-legacy-bootstrap.js',location.href);document.head.append(s)})();
