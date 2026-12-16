import {compileExpression,decimalGrid} from './expression.mjs';
// JAFLA 2.0 – restricted synthetic figure pilot. Not for student operation.
export function figure(request, step=0) {
  // JSON-only contract, with no free text, executable expressions, URL or markup.
  const fail=()=>{throw new TypeError("Figurtypen eller figurdata stöds inte.")};
  const shape=(obj, keys)=>{if(!obj||Object.getPrototypeOf(obj)!==Object.prototype||Object.keys(obj).length!==keys.length||keys.some(k=>!Object.hasOwn(obj,k)))fail();};
  const int=(v,lo,hi)=>{if(!Number.isSafeInteger(v)||v<lo||v>hi)fail();return v;};
  const num=(v,lo,hi)=>{if(typeof v!=="number"||!Number.isFinite(v)||v<lo||v>hi)fail();return v;};
  if(!request||typeof request!=="object")fail();
  int(step,0,2);
  const W=440;let H=request.kind==="diagram"?460:request.kind==="resistor-network"?400:request.kind==="forces"?365:request.kind==="decay-graph"?525:request.kind==="area-between"?385:request.kind==="integral"?350:320;
  const line=(x,y,X,Y,color="#34495e",width=1.5,dash=false)=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${color}" stroke-width="${width}"${dash?' stroke-dasharray="5 4"':''}/>`;
  const label=(x,y,t,anchor="middle",color="#172b36")=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-family="system-ui,sans-serif" font-size="17">${t}</text>`;
  // Arrowhead geometry adapted from Newton's Jafla 1.0 svgArrow (PR #555/#556).
  const arrow=(x,y,dx,dy,color,width=2.8,dashed=false)=>{
    const l=Math.hypot(dx,dy);if(l<.01)return "";
    const ux=dx/l,uy=dy/l,X=x+dx,Y=y+dy,h=Math.min(9,l*.42);
    return line(x,y,X,Y,color,width,dashed)+`<path d="M${X-h*ux-h*.55*uy} ${Y-h*uy+h*.55*ux}L${X} ${Y}L${X-h*ux+h*.55*uy} ${Y-h*uy-h*.55*ux}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  };
  const rect=(x,y,w,h,fill,stroke="#54717c")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" rx="4"/>`;
  const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#172b36"/>`;
  const nfmt=v=>String(Number.isInteger(v)?v:Number(v.toPrecision(5))).replace("-", "−").replace(".",",");
  const mn=v=>v<0?`<mrow><mo>−</mo><mn>${nfmt(-v)}</mn></mrow>`:`<mn>${nfmt(v)}</mn>`;
  const mi=v=>`<mi>${v}</mi>`, mo=v=>`<mo>${v}</mo>`, row=(...v)=>`<mrow>${v.join("")}</mrow>`;
  const sub=(a,b)=>`<msub>${mi(a)}${mi(b)}</msub>`;
  const sq=a=>`<msup>${a}<mn>2</mn></msup>`;
  const sqrt=a=>`<msqrt>${a}</msqrt>`;
  const frac=(a,b)=>`<mfrac>${a}${b}</mfrac>`;
  const unit=u=>`<mspace width="0.22em"/><mi mathvariant="normal">${u}</mi>`;
  const quantity=(v,u)=>row(mn(v),unit(u));
  const approx=(v)=>Number(nfmt(v).replace("−","-").replace(",","."))===v?"=":"≈";
  const eq=(...args)=>row(...args);
  const math=a=>`<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">${a}</math>`;
  const steps=[]; const add=(...a)=>steps.push(math(eq(...a)));
  let body="",title="",summary="",result=null;
  const orange="#b74d0b",purple="#7949a1",blue="#175c9e",green="#187047";
  if(request.kind==="forces"){
    shape(request,["version","kind","mass","forces"]);int(request.version,1,1);
    const m=num(request.mass,.1,1000);if(!Number.isSafeInteger(m*10))fail();
    if(!Array.isArray(request.forces)||request.forces.length!==2)fail();
    const [u,v]=request.forces.map(f=>{shape(f,["x","y"]);const x=int(f.x,-1000,1000),y=int(f.y,-1000,1000);if((x===0)===(y===0))fail();return {x,y};});
    const p=Math.hypot(u.x,u.y),q=Math.hypot(v.x,v.y);
    const perpendicular=u.x*v.x+u.y*v.y===0;
    // Same-direction overlapping arrows are intentionally not supported yet.
    if(!perpendicular&&u.x*v.x+u.y*v.y>0)fail();
    const x=u.x+v.x,y=u.y+v.y,net=Math.hypot(x,y),signedNet=perpendicular?net:(u.x!==0?x:y),a=signedNet/m,scale=130/Math.max(p,q,net);
    const cx=220,cy=151;
    title="Två krafter på samma kropp";
    body=rect(cx-15,cy-15,30,30,"#dce7ed")+dot(cx,cy);
    const forces=[u,v];
    forces.forEach((f,i)=>{
      const color=i?purple:orange,mag=i?q:p;
      body+=arrow(cx,cy,f.x*scale,-f.y*scale,color);
      const vertSide=perpendicular&&x>0?-1:1;
      const tx=f.y?cx+vertSide*21:cx+Math.sign(f.x)*139;
      const ty=f.y?cy-Math.sign(f.y)*Math.max(34,Math.abs(f.y*scale)*.72):cy+(perpendicular&&y>0?24:-14);
      body+=label(tx,ty,`F${i?"₂":"₁"} = ${mag} N`,f.y?(vertSide<0?"end":"start"):"middle",color);
    });
    body+=label(220,303,`m = ${nfmt(m)} kg`)+label(198,351,step===2?`a ${approx(a)} ${nfmt(a)} m/s²`:"a = ?","middle",green);
    if(step===2&&net){body+=dot(356,344)+arrow(356,344,16*x/net,-16*y/net,green,2.4);}
    if(step===2&&!net)body+=label(356,351,"ingen riktning","middle",green);
    if(step>=1&&net){
      if(perpendicular){body+=line(cx+u.x*scale,cy-u.y*scale,cx+x*scale,cy-y*scale,blue,1,true)+line(cx+v.x*scale,cy-v.y*scale,cx+x*scale,cy-y*scale,blue,1,true);}
      body+=arrow(cx,cy,x*scale,-y*scale,blue,2.4,true);
    }
    if(step>=1){
      body+=label(220,327,`Fᵣₑₛ ${approx(signedNet)} ${nfmt(signedNet)} N`,"middle",blue);
      const R=sub("F","res");
      if(perpendicular){
        add(R,mo("="),sqrt(row(sq(sub("F","1")),mo("+"),sq(sub("F","2")))));
        add(R,mo("="),row(sqrt(row(sq(mn(p)),mo("+"),sq(mn(q)))),unit("N")),mo("="),row(sqrt(mn(p*p+q*q)),unit("N")));
        if(!Number.isInteger(net))add(R,mo("≈"),quantity(net,"N"));else add(R,mo("="),quantity(net,"N"));
      }else{
        // Magnitude, with explicit reference direction for signed subtraction.
        const signed=u.x||u.y, other=v.x||v.y, sum=signed+other;
        const positive=Math.max(signed,other),negative=Math.abs(Math.min(signed,other));
        add(R,mo("="),quantity(positive,"N"),mo("−"),quantity(negative,"N"),mo("="),quantity(sum,"N"));
      }
      result={resultant:{x,y,magnitude:net}};
    }else body+=label(220,327,"Fᵣₑₛ = ?","middle",blue);
    if(step===2){
      const R=sub("F","res"),A=mi("a"),M=mi("m");
      add(R,mo("="),M,A);
      add(A,mo("="),frac(R,M));
      const numerator=Number.isInteger(signedNet)?quantity(signedNet,"N"):row(sqrt(mn(p*p+q*q)),unit("N"));
      add(A,mo("="),frac(numerator,quantity(m,"kg")),mo(approx(a)),mn(a),`<mspace width="0.22em"/>`,frac(mi("m"),`<msup>${mi("s")}<mn>2</mn></msup>`));
      result={...result,acceleration:{x:x/m,y:y/m,magnitude:Math.abs(a),signed:perpendicular?null:a}};
    }
    summary=step===0?"Givna krafter och massa. Sök resultanten och accelerationen.":step===1?(net===0?"Kraftresultanten är noll.":"Blå streckad pil är resultanten, inte en extra kraft."):net===0?"Resultanten och accelerationen är noll.":"Accelerationen har samma riktning som resultanten.";
    if(!perpendicular)summary+=" Positiv riktning: "+(u.x!==0?"höger.":"uppåt.")+(step===2&&a!==0?" Accelerationen är riktad "+(u.x!==0?(a>0?"åt höger.":"åt vänster."):(a>0?"uppåt.":"nedåt.")):"");
  }else if(["graph","integral","area-between"].includes(request.kind)){
    const between=request.kind==="area-between",area=request.kind!=="graph";
    shape(request,between?["version","kind","coefficients","lowerCoefficients","domain","interval"]:area?["version","kind","coefficients","domain","interval"]:["version","kind","coefficients","domain"]);
    int(request.version,1,1);
    const pair=(arr)=>{if(!Array.isArray(arr)||arr.length!==2)fail();const a=int(arr[0],-10,10),b=int(arr[1],-10,10);if(a>=b)fail();return [a,b];};
    const coefficients=v=>{if(!Array.isArray(v)||v.length!==3)fail();return v.map(n=>int(n,-10,10));};
    const upper=coefficients(request.coefficients),lower=between?coefficients(request.lowerCoefficients):[0,0,0];
    const [c,b,a]=upper.map((v,i)=>v-lower[i]);
    const [lo,hi]=pair(request.domain);
    const evalPoly=([C,B,A],x)=>(A*x+B)*x+C;
    const f=x=>evalPoly(upper,x),g=x=>evalPoly(lower,x);
    const extrem=(p,l,h)=>{const vals=[evalPoly(p,l),evalPoly(p,h)];const [,B,A]=p;if(A!==0){const t=-B/(2*A);if(t>l&&t<h)vals.push(evalPoly(p,t));}return vals;};
    // Integer inputs permit an exact nonnegative-difference proof on the
    // entire interval, including a possible interior minimum.
    const nonnegative=(l,h)=>evalPoly([c,b,a],l)>=0&&evalPoly([c,b,a],h)>=0&&
      !(a>0&&-b>2*a*l&&-b<2*a*h&&4*a*c-b*b<0);
    let interval;
    if(area){interval=pair(request.interval);if(interval[0]<lo||interval[1]>hi||!nonnegative(...interval))fail();}
    const yvals=[...extrem(upper,lo,hi),...(between?extrem(lower,lo,hi):[])],ymin=Math.min(0,...yvals),ymax=Math.max(0,...yvals);
    const low=ymin===ymax?-1:ymin, high=ymin===ymax?1:ymax;
    const xl=Math.min(0,lo),xh=Math.max(0,hi);
    const X=x=>50+(x-xl)/(xh-xl)*340,Y=y=>270-(y-low)/(high-low)*224;
    title=between?"Området mellan två grafer":area?"Området mellan grafen och x-axeln":"Grafen till en polynomfunktion";
    body+=line(42,Y(0),402,Y(0))+line(X(0),282,X(0),38)+label(412,Y(0)+5,"x")+label(X(0),28,"y");
    for(let i=xl;i<=xh;i++){const xx=X(i);body+=line(xx,Y(0)-3,xx,Y(0)+3);if(i%2===0)body+=label(xx,Math.min(290,Y(0)+19),String(i));}
    for(const val of [...new Set([low,high])])if(val!==0){body+=line(X(0)-4,Y(val),X(0)+4,Y(val));body+=label(X(0)<100?X(0)+10:X(0)-10,Y(val)+5,nfmt(val),X(0)<100?"start":"end");}
    const curve=(l,h,fn=f)=>Array.from({length:161},(_,i)=>{const t=l+(h-l)*i/160;return X(t)+","+Y(fn(t));}).join(" ");
    if(area){
      const [l,h]=interval;
      body+='<polygon data-area="true" points="'+(between?curve(l,h,f)+" "+curve(h,l,g):X(l)+","+Y(0)+" "+curve(l,h)+" "+X(h)+","+Y(0))+'" fill="#d2e8f4" stroke="none"/>';
      body+=line(X(l),Y(g(l)),X(l),Y(f(l)),blue,1,true)+line(X(h),Y(g(h)),X(h),Y(f(h)),blue,1,true);
      body+=label(X(l),311,'a = '+l)+label(X(h),X(h)-X(l)<80?336:311,'b = '+h);
    }
    body+='<polyline data-curve="f" points="'+curve(lo,hi)+'" fill="none" stroke="'+blue+'" stroke-width="2.5"/>';
    if(between){
      body+='<polyline data-curve="g" points="'+curve(lo,hi,g)+'" fill="none" stroke="'+orange+'" stroke-width="2.5"/>';
      body+=line(57,364,81,364,blue,3)+label(91,369,"f(x)","start",blue)+line(155,364,179,364,orange,3)+label(189,369,"g(x)","start",orange);
    }
    const polynomial=(terms)=>{let out=[];for(const [k,p,den] of terms){if(!k)continue;const magnitude=Math.abs(k),coeff=den===1?mn(magnitude):frac(mn(magnitude),mn(den));if(out.length||k<0)out.push(mo(k<0?"−":"+"));if(p===0||magnitude!==den)out.push(coeff);if(p)out.push(p===1?mi("x"):`<msup>${mi("x")}${mn(p)}</msup>`);}return row(...(out.length?out:[mn(0)]));};
    // Retain the source's term order for the two-curve method.
    const terms=p=>between?[[p[1],1,1],[p[2],2,1],[p[0],0,1]]:[[p[2],2,1],[p[1],1,1],[p[0],0,1]];
    const fx=polynomial(terms(upper)),gx=polynomial(terms(lower)),difference=polynomial(terms([c,b,a]));
    const primitive=terms([c,b,a]).map(([k,p])=>[k,p+1,p+1]);
    add(mi("f"),mo("("),mi("x"),mo(")"),mo("="),fx);
    if(between)add(mi("g"),mo("("),mi("x"),mo(")"),mo("="),gx);
    if(area){add(mi("a"),mo("="),mn(interval[0]));add(mi("b"),mo("="),mn(interval[1]));}
    if(area&&step>=1){
      const [l,h]=interval,F=mi("F"),x=mi("x");
      const call=(name,t)=>row(name,mo("("),t,mo(")"));
      const bracket=`<msubsup>${row(mo("["),call(F,x),mo("]"))}${mn(l)}${mn(h)}</msubsup>`;
      const integral=(a,b,expr)=>row('<msubsup><mo>∫</mo>'+a+b+'</msubsup>',expr,mi("d"),x);
      const Fof=call(mi("f"),x),Gof=call(mi("g"),x);
      const integrand=between?row(mo("("),Fof,mo("−"),Gof,mo(")")):Fof;
      const integ=integral(mn(l),mn(h),integrand);
      const A=mi("a"),B=mi("b");
      add(row(F,mo("′"),mo("("),x,mo(")")),mo("="),...(between?[Fof,mo("−"),Gof]:[Fof]));
      // Fundamental theorem before its numeric application.
      add(integral(A,B,integrand),mo("="),'<msubsup>'+row(mo("["),call(F,x),mo("]"))+A+B+'</msubsup>',mo("="),call(F,B),mo("−"),call(F,A));
      if(between){
        add(mi("A"),mo("="),integral(A,B,Fof),mo("−"),integral(A,B,Gof));
        add(mo("="),integral(A,B,integrand));
        add(mo("="),integral(mn(l),mn(h),row(mo("("),mo("("),fx,mo(")"),mo("−"),mo("("),gx,mo(")"),mo(")"))));
        add(mo("="),integral(mn(l),mn(h),row(mo("("),difference,mo(")"))));
      }
      const prim=polynomial(primitive);
      add(call(F,x),mo("="),prim,...(between?[mo("+"),mi("C")]:[]));
      if(between)add(mi("C"),mo("−"),mi("C"),mo("="),mn(0));
      if(between)add(integ,mo("="),'<msubsup>'+row(mo("["),prim,mo("]"))+mn(l)+mn(h)+'</msubsup>');
      add(...(between?[mo("=")]:[integ,mo("=")]),bracket,mo("="),call(F,mn(h)),mo("−"),call(F,mn(l)));
      if(step===2){
        const numerator=2*a*(h**3-l**3)+3*b*(h*h-l*l)+6*c*(h-l),value=numerator/6;
        const gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);const g=gcd(numerator,6);
        const exact=(n,d)=>{const k=gcd(n,d);return d/k===1?mn(n/k):frac(mn(n/k),mn(d/k));};
        const pn=t=>2*a*t**3+3*b*t*t+6*c*t;
        const substituted=t=>{const out=[];for(const [k,p,d] of primitive){if(!k)continue;const abs=Math.abs(k);if(out.length||k<0)out.push(mo(k<0?"−":"+"));if(abs!==d)out.push(exact(abs,d),mo("⋅"));const base=row(mo("("),mn(t),mo(")"));out.push(p===1?base:`<msup>${base}${mn(p)}</msup>`);}return row(...(out.length?out:[mn(0)]));};
        add(call(F,mn(h)),mo("="),substituted(h),mo("="),exact(pn(h),6));
        add(call(F,mn(l)),mo("="),substituted(l),mo("="),exact(pn(l),6));
        add(...(between?[mi("A")]:[integ]),mo("="),exact(pn(h),6),mo("−"),mo("("),exact(pn(l),6),mo(")"),mo("="),exact(numerator,6),...(between?[unit("a.e.")]:[]));
        body+=label(220,16,`A ${approx(value)} ${nfmt(value)} a.e.`,"middle",blue);
        result={integral:{numerator:numerator/g,denominator:6/g}};
      }
    }
    summary=between?(step===0?"Bestäm arean av det markerade området. Identifiera övre och undre funktion.":step===1?"Övre funktion minus undre funktion. Integrera skillnaden med fundamentalsatsen.":"De båda graferna, det markerade området och insättningarna bygger på samma funktioner och gränser."):area?(step===2?"Det markerade området och integralen bygger på samma funktion och gränser.":"Bestäm arean av det markerade området. Grafen ligger ovanför eller på x-axeln där."):"Grafen bygger på de angivna koefficienterna och det visade intervallet.";
  }else if(request.kind==="trig-graph"){
    // unit=deg: domain and v in degrees; unit=pi: exact multiples of pi radians.
    // No implicit angle mode, expression evaluation, arbitrary markup or unbounded sampling.
    shape(request,["version","kind","unit","domain","curves"]);int(request.version,1,1);
    const degrees=request.unit==="deg";if(!degrees&&request.unit!=="pi")fail();
    const turn=degrees?360:2,angleFactor=degrees?Math.PI/180:Math.PI;
    const bound=6*turn;
    if(!Array.isArray(request.domain)||request.domain.length!==2)fail();
    const [lo,hi]=request.domain.map(x=>num(x,-bound,bound));
    if(hi-lo<turn/360||hi-lo>6*turn)fail();
    if(!Array.isArray(request.curves)||request.curves.length<1||request.curves.length>3)fail();
    const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
    const rational=x=>{for(let d=1;d<=360;d++){const n=Math.round(x*d);if(Math.abs(x-n/d)<1e-10){const g=gcd(n,d);return [n/g,d/g];}}return null;};
    const piText=x=>{const r=rational(x);if(!r)return nfmt(x*Math.PI);const [n,d]=r;if(!n)return "0";return (n<0?"−":"")+(Math.abs(n)===1?"":Math.abs(n))+"π"+(d===1?"":"/"+d);};
    const angleText=x=>degrees?nfmt(x)+"°":piText(x);
    const angleMath=x=>{
      if(degrees)return row(mn(x),mo("°"));
      const r=rational(x);if(!r)return row(mn(x),mo("⋅"),mi("π"));
      const [n,d]=r;if(n===0)return mn(0);
      const top=row(...(Math.abs(n)===1?[]:[mn(Math.abs(n))]),mi("π"));
      const q=d===1?top:frac(top,mn(d));return n<0?row(mo("−"),q):q;
    };
    const decimal=v=>Math.abs(v-Math.round(v*1000)/1000)<1e-12;
    const exactPeriod=(base,k)=>{
      const r=rational(k)||[Math.round(k*1000),1000];
      const [n,d]=r,g=gcd(base*d,n),p=base*d/g,q=n/g;
      const top=degrees?angleMath(p):row(...(p===1?[]:[mn(p)]),mi("π"));
      return q===1?top:frac(top,mn(q));
    };
    const curves=request.curves.map(c=>{
      if(c?.type==="constant"){
        shape(c,["type","B"]);
        if(typeof c.B==="number"){const B=num(c.B,-20,20);if(!decimal(B))fail();return {type:c.type,B,BMath:mn(B)};}
        shape(c.B,["numerator","denominator","radicand"]);
        const n=int(c.B.numerator,-20,20),d=int(c.B.denominator,1,20),r=int(c.B.radicand,1,100);
        const B=num(n*Math.sqrt(r)/d,-20,20);
        const top=r===1?mn(Math.abs(n)):row(...(Math.abs(n)===1?[]:[mn(Math.abs(n))]),sqrt(mn(r)));
        const expr=n===0?mn(0):d===1?top:frac(top,mn(d));
        return {type:c.type,B,BMath:n<0?row(mo("−"),expr):expr};
      }
      shape(c,["type","A","k","v","B"]);
      if(!["sin","cos","tan"].includes(c.type))fail();
      const A=num(c.A,-10,10),k=num(c.k,.1,10),v=num(c.v,-bound,bound),B=num(c.B,-20,20);
      if(!A||!decimal(A)||!decimal(B)||!decimal(k)||(degrees?!decimal(v):!rational(v))||(hi-lo)*k/(c.type==="tan"?turn/2:turn)>24)fail();
      return {type:c.type,A,k,v,B,period:(c.type==="tan"?turn/2:turn)/k};
    });
    let low=0,high=0;
    for(const c of curves){
      const extent=c.type==="constant"?0:c.type==="tan"?Math.max(4,Math.abs(c.A)*3):Math.abs(c.A);
      low=Math.min(low,c.B-extent);high=Math.max(high,c.B+extent);
    }
    const pad=Math.max(.5,(high-low)*.08);low-=pad;high+=pad;
    const X=x=>50+(x-lo)/(hi-lo)*350,Y=y=>248-(y-low)/(high-low)*208;
    const colors=[blue,orange,purple],names=["f","g","h"];
    title="Trigonometriska grafer – "+(degrees?"grader":"radianer");
    const tickChoices=degrees?[1,2,5,10,15,30,45,60,90,120,180,360,720]:[1/180,1/90,1/36,1/18,1/12,1/6,1/4,1/2,1,2,3,4];
    const spacing=tickChoices.find(t=>(hi-lo)/t<=6)??turn*2;
    for(let i=Math.ceil(lo/spacing-1e-10);i<=Math.floor(hi/spacing+1e-10);i++){
      const x=i*spacing,xx=X(x);
      body+=line(xx,40,xx,248,"#dbe3e7",1)+line(xx,248,xx,253)+label(xx,272,degrees?nfmt(x)+"°":piText(x));
    }
    for(let i=0;i<=4;i++){const y=low+(high-low)*i/4;if(Math.abs(y)<1e-9)continue;body+=line(50,Y(y),400,Y(y),"#dbe3e7",1);}
    const yspan=high-low,ys=Math.pow(10,Math.floor(Math.log10(yspan/4)));
    const ytick=[1,2,2.5,5,10].map(v=>v*ys).find(v=>yspan/v<=5)??10*ys;
    for(let j=Math.ceil(low/ytick);j<=Math.floor(high/ytick);j++){
      const y=j*ytick;body+=line(45,Y(y),50,Y(y))+label(42,Y(y)+5,nfmt(y),"end");
    }
    body+=line(50,Y(0),407,Y(0))+line(50,248,400,248)+line(lo<=0&&hi>=0?X(0):50,248,lo<=0&&hi>=0?X(0):50,33)+label(45,28,"y")+label(400,295,degrees?"x (grader)":"x (rad)","end");
    const actual=x=>degrees?x:x*Math.PI;
    const output=[];
    const poly=(points,i)=>{if(points.length>1)body+='<polyline data-curve="'+names[i]+'" points="'+points.map(([x,y])=>X(x)+","+Y(y)).join(" ")+'" fill="none" stroke="'+colors[i]+'" stroke-width="2.5" stroke-linejoin="round"/>';};
    const signed=(v,render)=>v===0?[]:[mo(v<0?"−":"+"),render(Math.abs(v))];
    for(const [i,c] of curves.entries()){
      const color=colors[i],name=names[i],lhs=curves.length===1?[mi("y")]:[mi(name),mo("("),mi("x"),mo(")")];
      if(c.type==="constant"){poly([[lo,c.B],[hi,c.B]],i);add(...lhs,mo("="),c.BMath);output.push({name,type:c.type,value:c.B});}
      else{
        const angle=x=>c.k*(x+c.v)*angleFactor;
        const evaluate=x=>{const a=angle(x);if(c.type==="tan"&&Math.abs(Math.cos(a))<1e-11)return null;return c.A*Math[c.type](a)+c.B;};
        const arg=row(...(c.k===1?[]:[mn(c.k)]),...(c.v===0?[mi("x")]:[mo("("),mi("x"),...signed(c.v,angleMath),mo(")")]));
        add(...lhs,mo("="),...(c.A===1?[]:c.A===-1?[mo("−")]:[mn(c.A)]),'<mi mathvariant="normal">'+c.type+'</mi>',mo("⁡"),mo("("),arg,mo(")"),...signed(c.B,mn));
        const base=c.type==="tan"?turn/2:turn;
        add(curves.length===1?mi("P"):sub("P",name),mo("="),frac(angleMath(base),mn(c.k)),mo("="),exactPeriod(base,c.k));
        const poles=[];
        if(c.type==="tan"){
          // Analytic pole positions and clipped monotone branch endpoints; never connect across a pole.
          const p=c.period;
          for(let n=Math.ceil((lo+c.v)/p-.5-1e-10);n<=Math.floor((hi+c.v)/p-.5+1e-10);n++){
            const x=(n+.5)*p-c.v;if(x<lo-1e-9||x>hi+1e-9)continue;poles.push(actual(x));body+=line(X(x),40,X(x),248,color,1,true);
          }
          for(let n=Math.floor((lo+c.v)/p-.5);n<=Math.ceil((hi+c.v)/p+.5);n++){
            const center=n*p-c.v;
            const a=center+Math.atan((low-c.B)/c.A)/(c.k*angleFactor),b=center+Math.atan((high-c.B)/c.A)/(c.k*angleFactor);
            const l=Math.max(lo,Math.min(a,b)),h=Math.min(hi,Math.max(a,b));
            if(h<=l)continue;
            poly(Array.from({length:97},(_,j)=>{const x=l+(h-l)*j/96;return [x,Math.min(high,Math.max(low,evaluate(x)))];}),i);
          }
        }else{
          const n=Math.max(160,Math.ceil(48*(hi-lo)/c.period));
          poly(Array.from({length:n+1},(_,j)=>{const x=lo+(hi-lo)*j/n;return [x,evaluate(x)];}),i);
          if(c.B!==0)body+=line(50,Y(c.B),400,Y(c.B),color,1,true);
        }
        output.push({name,type:c.type,period:actual(c.period),amplitude:c.type==="tan"?null:Math.abs(c.A),midline:c.B,asymptotes:poles,samples:[lo,(lo+hi)/2,hi].map(x=>({x:actual(x),y:evaluate(x)}))});
      }
      if(curves.length>1){body+=line(50+i*95,305,68+i*95,305,color,3)+label(76+i*95,310,name,"start",color);}
    }
    summary=degrees?"Vinklar i grader (DEG).":"Vinklar i radianer (RAD).";
    if(curves.some(c=>c.type==="tan"))summary+=" Streckade lodräta linjer markerar asymptoter; tangens saknar värde där.";
    if(curves.length>1)summary+=" Kurvorna f, g och h (där de finns) hör till motsvarande funktionsuttryck.";
    result={angleUnit:degrees?"degrees":"radians",domain:request.domain.map(actual),curves:output};
  }else if(request.kind==="exponential-graph"||request.kind==="decay-graph"||request.kind==="expression-graph"){
    // Shared numerical evaluator. No executable expressions or inferred time units.
    const decay=request.kind==="decay-graph",generic=request.kind==="expression-graph";
    const decimal=(v,l,h)=>{num(v,l,h);if(Math.abs(v*1000-Math.round(v*1000))>1e-6)fail();return v;};
    const power=(base,exponent)=>'<msup>'+base+exponent+'</msup>';
    const exact=v=>v<0?row(mo("−"),exact(-v)):'<mn>'+String(v).replace(".",",")+'</mn>';
    const sci=v=>{
      if(v===0)return mn(0);
      if(Math.abs(v)>=.001&&Math.abs(v)<100000)return mn(Number(v.toPrecision(5)));
      const e=Math.floor(Math.log10(Math.abs(v))),m=Number((v/10**e).toPrecision(5));
      return row(mn(m),mo("⋅"),power(mn(10),mn(e)));
    };
    const short=v=>{if(v===0)return "0";if(Math.abs(v)>=.001&&Math.abs(v)<100000)return nfmt(v);return v.toExponential(2).replace(".",",").replace("-","−");};
    const fn=(name,x)=>row(mi(name),mo("("),x,mo(")"));
    const baseEval=(C,a,x)=>C*Math.pow(a,x);
    const expEval=(C,k,x)=>C*Math.exp(k*x);
    const poly=(points,color,name)=>'<polyline data-curve="'+name+'" points="'+points.map(p=>p.join(",")).join(" ")+'" fill="none" stroke="'+color+'" stroke-width="2.5" stroke-linejoin="round"/>';
    const form=(C,a,x)=>row(exact(C),mo("⋅"),power(exact(a),x));
    const natural=(C,k,x)=>row(exact(C),mo("⋅"),power(mi("e"),row(exact(k),x)));
    if(!decay){
      shape(request,["version","kind","domain","curves",...(generic&&Object.hasOwn(request,"parameter")?["parameter"]:[]),
        ...(generic&&Object.hasOwn(request,"axes")?["axes"]:[])]);int(request.version,1,1);
      if(!Array.isArray(request.domain)||request.domain.length!==2)fail();
      const domainLimit=generic?1000:10;
      const [lo,hi]=request.domain.map(v=>decimal(v,-domainLimit,domainLimit));if(hi-lo<.1)fail();
      if(!Array.isArray(request.curves)||request.curves.length<1||request.curves.length>3)fail();
      let parameter,parameterRange;
      if(generic&&Object.hasOwn(request,"parameter")){const q=request.parameter;shape(q,["min","max","step","index"]);const grid=decimalGrid({min:q.min,max:q.max,step:q.step});parameter=grid.at(q.index);parameterRange=[grid.at(0).value,grid.at(grid.count).value];}
      const axes=request.axes;
      if(axes){
        shape(axes,["x","y"]);
        for(const axis of [axes.x,axes.y]){
          shape(axis,["symbol","unit"]);
          if(typeof axis.symbol!=="string"||!/^\p{L}$/u.test(axis.symbol)||
             typeof axis.unit!=="string"||!/^[\p{L}\d°²³/%·−^ -]{0,16}$/u.test(axis.unit))fail();
        }
      }else if(Object.hasOwn(request,"axes"))fail();
      const xSymbol=axes?.x.symbol??"x",ySymbol=axes?.y.symbol??"y";
      const axisLabel=(symbol,unit)=>unit?symbol+" ("+unit.replace(/\^([23])/g,(_,n)=>n==="2"?"²":"³")+")":symbol;
      const curves=request.curves.map(c=>{
        if(generic){shape(c,["expression"]);return compileExpression(c.expression,[lo,hi],parameter?.value,parameterRange,xSymbol);}
        if(c?.type==="base"){shape(c,["type","C","a"]);const C=decimal(c.C,-1000,1000),a=decimal(c.a,.1,10);return {evaluate:x=>baseEval(C,a,x),math:form(C,a,mi("x"))};}
        if(c?.type==="natural"){shape(c,["type","C","k"]);const C=decimal(c.C,-1000,1000),k=decimal(c.k,-5,5);return {evaluate:x=>expEval(C,k,x),math:natural(C,k,mi("x"))};}
        fail();
      });
      // Scale to the actual plotted vertices. Interval bounds are conservative
      // (x - x spans a whole interval). Sliders still need one fixed scale.
      const vertices=curves.map(c=>Array.from({length:241},(_,j)=>{
        const x=j===240?hi:lo+(hi-lo)*j/240;
        return [x,c.evaluate(x)];
      }));
      const ends=parameter?curves.flatMap(c=>c.range):vertices.flatMap(points=>points.map(([,y])=>y));
      if(ends.some(y=>!Number.isFinite(y)||Math.abs(y)>1e9))fail();
      const low0=Math.min(0,...ends),high0=Math.max(0,...ends),pad=(high0-low0||1)*.07;
      const low=low0-pad,high=high0+pad,X=x=>82+(x-lo)/(hi-lo)*320,Y=y=>240-(y-low)/(high-low)*198;
      title=generic?"Funktionsgrafer":"Exponentialfunktioner";
      const ticks=(l,h,n)=>{const rough=(h-l)/n,p=10**Math.floor(Math.log10(rough)),d=([1,2,2.5,5,10].find(v=>v*p>=rough)||10)*p;return Array.from({length:Math.max(0,Math.floor(h/d+1e-10)-Math.ceil(l/d-1e-10)+1)},(_,i)=>(Math.ceil(l/d-1e-10)+i)*d);};
      for(const x of ticks(lo,hi,4)){body+=line(X(x),42,X(x),240,"#e0e6ea",1)+line(X(x),240,X(x),246)+label(X(x),266,short(x));}
      for(const y of ticks(low,high,4)){body+=line(82,Y(y),402,Y(y),"#e0e6ea",1)+line(77,Y(y),82,Y(y))+label(73,Y(y)+5,short(y),"end");}
      body+=line(82,Y(0),407,Y(0))+line(82,240,402,240)+line(lo<=0&&hi>=0?X(0):82,240,lo<=0&&hi>=0?X(0):82,34)+
        label(18,27,axisLabel(ySymbol,axes?.y.unit),"start")+label(405,290,axisLabel(xSymbol,axes?.x.unit),"end");
      const colors=[blue,orange,purple],names=["f","g","h"];
      result={domain:[lo,hi],curves:[],...(axes?{axes:{x:{...axes.x},y:{...axes.y}}}:{}),...(parameter?{parameter,yDomain:[low,high]}:{})};
      for(const [i,c] of curves.entries()){
        const name=names[i],color=colors[i],points=vertices[i].map(([x,y])=>[X(x),Y(y)]);
        body+=poly(points,color,name);
        add(curves.length===1?mi(ySymbol):fn(name,mi(xSymbol)),mo("="),c.math);
        if(curves.length>1)body+=line(82+i*95,305,102+i*95,305,color,3)+label(109+i*95,310,name,"start",color);
        result.curves.push({name,samples:[lo,(lo+hi)/2,hi,...(lo<0&&hi>0?[0]:[])].map(x=>({x,y:c.evaluate(x)}))});
      }
      if(parameter)add(mi("p"),mo("="),exact(parameter.value));
      summary=generic?"Funktionsgrafer från validerade uttryck på angivet intervall."+
        (axes?" Vågrät axel: "+axisLabel(xSymbol,axes.x.unit)+". Lodrät axel: "+axisLabel(ySymbol,axes.y.unit)+".":"")+
        (parameter?" Samma axelskala för hela reglagets intervall.":""):"Exponentialgrafer med gemensamma axlar. Startvärde vid x = 0 och förändringsfaktor eller naturlig bas.";
    }else{
      const year=request.timeUnit==="yr";
      shape(request,["version","kind","initial","halfLife","timeUnit","time","periods",...(year?["yearDays"]:[])]);int(request.version,1,1);
      const initial=int(request.initial,1,1e12),T=decimal(request.halfLife,.001,1e9),periods=int(request.periods,3,8);
      const units={s:1,min:60,h:3600,d:86400};
      if(year&&![365,365.25].includes(request.yearDays))fail();
      const seconds=year?request.yearDays*86400:Object.hasOwn(units,request.timeUnit)?units[request.timeUnit]:fail();
      const timeInput=num(request.time,0,T*periods),u=year?"år":request.timeUnit;
      if(Math.abs(timeInput*1000-Math.round(timeInput*1000))>1e-3)fail();
      const time=Math.round(timeInput*1000)/1000;
      const lambda=Math.LN2/T,lambdaSeconds=lambda/seconds,A0=lambdaSeconds*initial;
      const remaining=t=>baseEval(initial,.5,t/T),activity=t=>lambdaSeconds*remaining(t);
      const Tm=sub("T","½"),N0=sub("N","0"),A0m=sub("A","0"),lm=mi("λ"),ls=sub("λ","s"),t=mi("t");
      const invUnit=name=>row(power(unit(name),mn(-1)));
      const ln2=row('<mi mathvariant="normal">ln</mi>',mn(2));
      const X=t=>104+t/(T*periods)*296;
      title="Aktivitet och halveringstid";
      const panels=[{name:"N",top:47,bottom:211,start:initial,fn:remaining,color:blue,caption:"Antal moderkärnor",unit:""},{name:"A",top:307,bottom:471,start:A0,fn:activity,color:orange,caption:"Aktivitet (Bq)",unit:" Bq"}];
      for(const p of panels){
        const Y=y=>p.bottom-y/p.start*(p.bottom-p.top);
        body+=label(16,p.top-27,p.caption,"start",p.color);
        for(const [fracValue,txt] of [[1,p.name+"₀"],[.5,p.name+"₀/2"],[.25,p.name+"₀/4"],[.125,p.name+"₀/8"],[0,"0"]]){
          const yy=Y(fracValue*p.start);body+=line(104,yy,400,yy,"#dbe3e7",1,fracValue>0)+label(95,yy+5,txt,"end");
        }
        body+=line(104,p.bottom,405,p.bottom)+line(104,p.bottom,104,p.top-7);
        const shown=periods>4?[0,1,2,4,...(periods>=6?[6]:[]),...(periods%2===1||periods===8?[periods]:[])]:Array.from({length:periods+1},(_,i)=>i);
        for(const i of [...new Set(shown)]){
          const xx=X(i*T);body+=line(xx,p.top,xx,p.bottom,"#dbe3e7",1,true)+line(xx,p.bottom,xx,p.bottom+5)+label(xx,p.bottom+22,i===0?"0":(i===1?"":i)+"T½");
        }
        body+=label(104,p.bottom+43,"T½ = "+short(T)+" "+u,"start",p.color)+label(410,p.bottom+43,"t ("+u+")","end");
        body+=poly(Array.from({length:241},(_,j)=>{const tt=T*periods*j/240;return [X(tt),Y(p.fn(tt))];}),p.color,p.name);
        body+=line(X(time),p.bottom,X(time),Y(p.fn(time)),p.color,1.8,true)+line(104,Y(p.fn(time)),X(time),Y(p.fn(time)),p.color,1.8,true)+dot(X(time),Y(p.fn(time)));
        if(step===2)body+=label(411,p.top-8,p.name+" ≈ "+short(p.fn(time))+p.unit,"end",p.color);
      }
      add(N0,mo("="),exact(initial));add(Tm,mo("="),exact(T),unit(u));add(t,mo("="),exact(time),unit(u));
      if(year)add(mn(1),unit("år"),mo("="),exact(request.yearDays),unit("dygn"));
      if(step>=1){
        // Original sequence: change factor, half-life, natural base, lambda, N and A.
        add(mi("y"),mo("="),mi("C"),mo("⋅"),power(mi("a"),mi("x")));
        add(fn("N",t),mo("="),N0,mo("⋅"),power(row(mo("("),frac(mn(1),mn(2)),mo(")")),frac(t,Tm)));
        add(mi("e"),mo("≈"),mn(2.718));
        add(lm,mo("="),frac(ln2,Tm));
        add(fn("N",t),mo("="),N0,mo("⋅"),power(mi("e"),row(mo("−"),lm,t)));
        if(seconds!==1)add(mn(1),unit(u),mo("="),exact(seconds),unit("s"));
        add(ls,mo("="),frac(lm,exact(seconds)));
        add(fn("A",t),mo("="),ls,fn("N",t));
        add(A0m,mo("="),ls,N0);
        add(fn("A",t),mo("="),A0m,mo("⋅"),power(mi("e"),row(mo("−"),lm,t)));
      }
      if(step===2){
        add(lm,mo("="),frac(ln2,row(exact(T),unit(u))),mo("≈"),sci(lambda),invUnit(u));
        add(ls,mo("="),frac(ln2,row(exact(T),mo("⋅"),exact(seconds),unit("s"))));
        add(mo("≈"),sci(lambdaSeconds),invUnit("s"));
        add(fn("N",exact(time)),mo("="),exact(initial),mo("⋅"),power(row(mo("("),frac(mn(1),mn(2)),mo(")")),frac(exact(time),exact(T))));
        add(mo("≈"),sci(remaining(time)));
        add(A0m,mo("="),frac(ln2,row(exact(T),mo("⋅"),exact(seconds),unit("s"))),mo("⋅"),exact(initial));
        add(mo("≈"),sci(A0),unit("Bq"));
        add(fn("A",exact(time)),mo("="),frac(ln2,row(exact(T),mo("⋅"),exact(seconds),unit("s"))),mo("⋅"),exact(initial),mo("⋅"),power(row(mo("("),frac(mn(1),mn(2)),mo(")")),frac(exact(time),exact(T))));
        add(mo("≈"),sci(activity(time)),unit("Bq"));
        result={time,halfLife:T,timeUnit:request.timeUnit,secondsPerUnit:seconds,lambda,lambdaSeconds,initial,initialActivity:A0,remaining:remaining(time),activity:activity(time),samples:[0,1,2,3].map(n=>({time:n*T,remaining:remaining(n*T),activity:activity(n*T)}))};
      }
      summary="Antal kvarvarande moderkärnor och aktivitet har samma relativa avtagande form men olika enheter. Kurvorna beskriver förväntat antal och aktivitet, inte ett enskilt slumpmässigt sönderfall.";
      if(step>=1)summary+=" λ i grafens tidsenhet; λₛ i s⁻¹ vid beräkning av Bq.";
      if(year)summary+=" Här används "+request.yearDays.toString().replace(".",",")+" dygn per år.";
    }
  }else if(request.kind==="resistor-network"){

    // J2-04 / FY1-CIRCUIT: bounded compositional series/parallel network.
    // The circuit tree is the source of topology, exact calculation and diagram.
    shape(request,["version","kind","voltage","network"]);int(request.version,1,1);
    const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a||1n};
    const rat=(n,d=1n)=>{if(d<=0n||n<0n)fail();const g=gcd(n,d);return {n:n/g,d:d/g}};
    const plus=(a,b)=>rat(a.n*b.d+b.n*a.d,a.d*b.d);
    const times=(a,b)=>rat(a.n*b.n,a.d*b.d);
    const divide=(a,b)=>rat(a.n*b.d,a.d*b.n);
    const inv=a=>divide(rat(1n),a),sum=a=>a.reduce(plus,rat(0n));
    const decimal=v=>{
      if(typeof v!=="string"||!/^(?:0|[1-9]\d{0,2})(?:\.\d{1,3})?$/.test(v))fail();
      const [a,b=""]=v.split("."),r=rat(BigInt(a+b),10n**BigInt(b.length));
      if(r.n===0n||Number(r.n)/Number(r.d)>100)fail();
      return r;
    };
    const number=r=>Number(r.n)/Number(r.d);
    const exact=r=>r.n.toString()+(r.d===1n?"":"/"+r.d.toString());
    const bigintMath=n=>"<mn>"+n.toString()+"</mn>";
    const rmath=r=>r.d===1n?bigintMath(r.n):frac(bigintMath(r.n),bigintMath(r.d));
    const qm=(r,u)=>row(rmath(r),unit(u));
    // Decimals for terminating rational values, otherwise exact fraction plus
    // approximation. Never feed an approximation into a subsequent calculation.
    const shown=(r,u)=>{const v=number(r),rounded=nfmt(v),normalized=rounded.replace("−","-").replace(",",".");const parts=normalized.split(".");
      if(!/^\d+(?:\.\d+)?$/.test(normalized))return [qm(r,u)];
      const denominator=10n**BigInt((parts[1]??"").length);
      return BigInt(parts.join(""))*r.d===r.n*denominator?[quantity(v,u)]:[qm(r,u),mo("≈"),quantity(v,u)];
    };
    const U=decimal(request.voltage);let leaves=0,groups=0,nodes=0;
    function parse(node,depth=0){
      if(!node||depth>3||++nodes>9)fail();
      if(node.type==="resistor"){
        shape(node,["type","ohms"]);const ohms=int(node.ohms,1,1000000);
        if(++leaves>4)fail();
        return {type:"resistor",id:""+leaves,R:rat(BigInt(ohms)),w:88,h:62};
      }
      shape(node,["type","children"]);if(!["series","parallel"].includes(node.type)||!Array.isArray(node.children)||node.children.length<2||node.children.length>4)fail();
      const id=depth===0?"ers":String.fromCharCode(65+groups++),children=node.children.map(c=>parse(c,depth+1));
      const R=node.type==="series"?sum(children.map(c=>c.R)):inv(sum(children.map(c=>inv(c.R))));
      const w=node.type==="series"?children.reduce((n,c)=>n+c.w,0)+12*(children.length-1):Math.max(...children.map(c=>c.w))+38;
      const h=node.type==="series"?Math.max(...children.map(c=>c.h)):children.reduce((n,c)=>n+c.h,0);
      return {type:node.type,id,children,R,w,h};
    }
    const root=parse(request.network);if(root.type==="resistor"||leaves<2)fail();
    const symbol=(s,n)=>n===root&&s!=="R"?mi(s):sub(s,n.id);
    function assign(n,u){
      n.U=u;n.I=divide(u,n.R);
      if(n.children)n.children.forEach(c=>assign(c,n.type==="series"?times(n.I,c.R):u));
    }
    assign(root,U);
    const all=[];function collect(n){all.push(n);n.children?.forEach(collect)}collect(root);
    // Geometry is composed recursively, with parallel branches joined at the
    // same two nodes; labels are generated exclusively from validated numbers.
    const x0=34,x1=406,top=22,availableH=275;
    const sc=Math.min((x1-x0)/root.w,availableH/root.h,1);
    const cx=(x0+x1)/2,cy=top+availableH/2;
    const draw=(n,x,y)=>{
      if(n.type==="resistor"){
        const l=x-n.w/2,r=x+n.w/2;
        return line(l,y,x-17,y)+line(x+17,y,r,y)+rect(x-17,y-8,34,16,"#fff","#172b36")+label(x,y-15,"R"+n.id)+label(x,y+24,nfmt(number(n.R))+" Ω");
      }
      if(n.type==="series"){
        let left=x-n.w/2,s="";
        for(let i=0;i<n.children.length;i++){
          const c=n.children[i];if(i)s+=line(left-12,y,left,y);
          s+=draw(c,left+c.w/2,y);left+=c.w+12;
        }return s;
      }
      const l=x-n.w/2,r=x+n.w/2;let yy=y-n.h/2,s="",ys=[];
      for(const c of n.children){const y1=yy+c.h/2;ys.push(y1);yy+=c.h;s+=line(l,y1,x-c.w/2,y1)+draw(c,x,y1)+line(x+c.w/2,y1,r,y1)+dot(l,y1)+dot(r,y1);}
      return s+line(l,Math.min(y,ys[0]),l,Math.max(y,ys.at(-1)))+line(r,Math.min(y,ys[0]),r,Math.max(y,ys.at(-1)))+dot(l,y)+dot(r,y);
    };
    const L=cx-root.w*sc/2,R=cx+root.w*sc/2,by=333;
    body+=line(L,cy,12,cy)+line(R,cy,428,cy)+line(12,cy,12,by)+line(428,cy,428,by)+line(12,by,214,by)+line(226,by,428,by)+line(214,by-17,214,by+17)+line(226,by-10,226,by+10);
    body+=label(200,by-20,"+")+label(240,by-20,"−")+label(220,by+32,nfmt(number(U))+" V");
    body+='<g transform="translate('+cx+' '+cy+') scale('+sc+')">'+draw(root,0,0)+'</g>';
    title="Resistorer i serie och parallellt";
    const pureParallel=root.type==="parallel"&&root.children.every(c=>c.type==="resistor");
    const addSum=(lhs,parts,values,u,total)=>{
      add(lhs,mo("="),row(...parts.flatMap((p,i)=>i?[mo("+"),p]:[p])));
      add(lhs,mo("="),row(...values.flatMap((p,i)=>i?[mo("+"),qm(p,u)]:[qm(p,u)])));
      add(lhs,mo("="),...shown(total,u));
    };
    function reduction(n){
      if(!n.children)return;
      n.children.forEach(reduction);
      const Rn=symbol("R",n);
      if(n.type==="series")addSum(Rn,n.children.map(c=>symbol("R",c)),n.children.map(c=>c.R),"Ω",n.R);
      else{
        const one=mn(1);
        add(frac(one,Rn),mo("="),row(...n.children.flatMap((c,i)=>i?[mo("+"),frac(one,symbol("R",c))]:[frac(one,symbol("R",c))])));
        add(frac(one,Rn),mo("="),row(...n.children.flatMap((c,i)=>i?[mo("+"),frac(one,qm(c.R,"Ω"))]:[frac(one,qm(c.R,"Ω"))])));
        add(Rn,mo("="),...shown(n.R,"Ω"));
      }
    }
    const ohmCurrent=n=>{
      add(symbol("I",n),mo("="),frac(symbol("U",n),symbol("R",n)));
      add(symbol("I",n),mo("="),frac(qm(n.U,"V"),qm(n.R,"Ω")));
      add(symbol("I",n),mo("="),...shown(n.I,"A"));
    };
    const voltage=n=>{
      add(symbol("U",n),mo("="),symbol("R",n),symbol("I",n));
      add(symbol("U",n),mo("="),qm(n.R,"Ω"),mo("⋅"),qm(n.I,"A"));
      add(symbol("U",n),mo("="),...shown(n.U,"V"));
    };
    if(step>=1){
      if(pureParallel){
        // Lesson 8.3 pp. 4–5: branch currents, total current, then R_ers.
        add(mi("U"),mo("="),row(...root.children.flatMap((c,i)=>i?[mo("="),symbol("U",c)]:[symbol("U",c)])));
        root.children.forEach(ohmCurrent);
        addSum(mi("I"),root.children.map(c=>symbol("I",c)),root.children.map(c=>c.I),"A",root.I);
      }else reduction(root);
    }
    if(step===2){
      if(pureParallel){
        add(symbol("R",root),mo("="),frac(mi("U"),mi("I")),mo("="),frac(qm(U,"V"),qm(root.I,"A")));
        add(symbol("R",root),mo("="),...shown(root.R,"Ω"));
        add(mi("I"),mo("="),row(...root.children.flatMap((c,i)=>i?[mo("+"),symbol("I",c)]:[symbol("I",c)])));
        add(frac(mi("U"),symbol("R",root)),mo("="),row(...root.children.flatMap((c,i)=>i?[mo("+"),frac(mi("U"),symbol("R",c))]:[frac(mi("U"),symbol("R",c))])));
        add(frac(mn(1),symbol("R",root)),mo("="),row(...root.children.flatMap((c,i)=>i?[mo("+"),frac(mn(1),symbol("R",c))]:[frac(mn(1),symbol("R",c))])));
      }else{
        ohmCurrent(root);
        function distribute(n){
          if(!n.children)return;
          if(n.type==="series"){
            add(symbol("I",n),mo("="),row(...n.children.flatMap((c,i)=>i?[mo("="),symbol("I",c)]:[symbol("I",c)])));
            // All elements share current. For a single parallel subgroup in
            // series with resistors use the remaining voltage, as in p.11.
            const ps=n.children.filter(c=>c.type==="parallel");
            if(ps.length===1&&n.children.every(c=>c.type==="parallel"||c.type==="resistor")){
              const p=ps[0],others=n.children.filter(c=>c!==p);
              add(symbol("U",p),mo("="),symbol("U",n),...others.flatMap(c=>[mo("−"),row(symbol("R",c),symbol("I",n))]));
              add(symbol("U",p),mo("="),qm(n.U,"V"),...others.flatMap(c=>[mo("−"),row(qm(c.R,"Ω"),mo("⋅"),qm(n.I,"A"))]));
              add(symbol("U",p),mo("="),...shown(p.U,"V"));
              others.forEach(voltage);
            }else n.children.forEach(voltage);
            addSum(symbol("U",n),n.children.map(c=>symbol("U",c)),n.children.map(c=>c.U),"V",n.U);
          }else{
            add(symbol("U",n),mo("="),row(...n.children.flatMap((c,i)=>i?[mo("="),symbol("U",c)]:[symbol("U",c)])));
            n.children.forEach(ohmCurrent);
            addSum(symbol("I",n),n.children.map(c=>symbol("I",c)),n.children.map(c=>c.I),"A",n.I);
          }
          n.children.forEach(distribute);
        }
        distribute(root);
      }
      const view=n=>({id:n.id,type:n.type,resistance:number(n.R),voltage:number(n.U),current:number(n.I),exact:{resistance:exact(n.R),voltage:exact(n.U),current:exact(n.I)},...(n.children?{children:n.children.map(view)}:{})});
      result=view(root);
    }
    summary=step===0?"Idealiskt batteri och försumbart ledningsmotstånd. Identifiera först strömvägar och gemensamma anslutningspunkter.":step===1?(pureParallel?"Samma spänning över grenarna. Grenströmmarna summeras.":"Förenkla inifrån och ut. Serieresistanser summeras; för parallellgrenar summeras inverserna."):"Samma ström genom seriekopplade delar, samma spänning över parallellgrenar. Exakta rationella värden används i alla beräkningar. Idealiskt batteri; inga verkliga kopplingsråd.";
  }else if(request.kind==="complex-plane"){
    // Exact polar magnitudes c√d (positive rational c), exact angles in
    // degrees or multiples of π. Geometry alone uses floating point.
    const op=request.operation,rotation=op==="rotate-i",power=op==="power";
    if(!["rotate-i","multiply","divide","power"].includes(op))fail();
    shape(request,rotation?["version","kind","operation","rect"]:power?["version","kind","operation","unit","base","exponent"]:["version","kind","operation","unit","base","other"]);
    int(request.version,1,1);
    const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n};
    const R=(a,b=1n)=>{if(!b)fail();if(b<0n){a=-a;b=-b;}const g=gcd(a,b);a/=g;b/=g;if(a>1000000000000n||a< -1000000000000n||b>1000000000000n)fail();return [a,b]};
    const sum=(a,b,k=1n)=>R(a[0]*b[1]+k*b[0]*a[1],a[1]*b[1]);
    const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
    const rn=a=>Number(a[0])/Number(a[1]),rs=a=>a[1]===1n?String(a[0]):String(a[0])+"/"+String(a[1]);
    const big=n=>n<0n?row(mo("−"),"<mn>"+String(-n)+"</mn>"):"<mn>"+String(n)+"</mn>";
    const rm=a=>a[1]===1n?big(a[0]):a[0]<0n?row(mo("−"),frac(big(-a[0]),big(a[1]))):frac(big(a[0]),big(a[1]));
    const parseR=(a,min,max,den=360)=>{if(!Array.isArray(a)||a.length!==2)fail();return R(BigInt(int(a[0],min,max)),BigInt(int(a[1],1,den)))};
    // Radicand stays squarefree, so c√d can be displayed exactly.
    const radical=(c,d)=>{if(!Number.isSafeInteger(d)||d<1||d>1000000)fail();for(let j=2;j*j<=d;j++)while(d%(j*j)===0){d/=j*j;c=mul(c,R(BigInt(j)))}return {c,d}};
    const radmul=(a,b)=>radical(mul(a.c,b.c),a.d*b.d);
    const radinv=a=>radical(div(R(1n),mul(a.c,R(BigInt(a.d)))),a.d);
    const radpow=(a,n)=>{let b={c:R(1n),d:1},v=n<0?radinv(a):a;for(let i=0;i<Math.abs(n);i++)b=radmul(b,v);return b};
    const radn=a=>rn(a.c)*Math.sqrt(a.d);
    const radm=a=>a.d===1?rm(a.c):a.c[0]===0n?mn(0):row(...(a.c[0]<0n?[mo("−")]:[]),...(a.c[0]===a.c[1]||-a.c[0]===a.c[1]?[]:[rm(R(a.c[0]<0n?-a.c[0]:a.c[0],a.c[1]))]),sqrt(big(BigInt(a.d))));
    const radtext=a=>rs(a.c)+(a.d===1?"":"√"+a.d);
    const unitName=rotation?"deg":request.unit;
    if(!["deg","pi"].includes(unitName))fail();
    const turn=R(unitName==="deg"?360n:2n);
    const radians=a=>rn(a)*(unitName==="deg"?Math.PI/180:Math.PI);
    const am=a=>{
      if(unitName==="deg")return row(rm(a),mo("°"));
      if(a[0]===0n)return mn(0);
      const n=a[0]<0n?-a[0]:a[0],top=row(...(n===1n?[]:[big(n)]),mi("π"));
      return row(...(a[0]<0n?[mo("−")]:[]),a[1]===1n?top:frac(top,big(a[1])));
    };
    const polar=(r,a)=>row(radm(r),mo("("),mi("cos"),mo("("),am(a),mo(")"),mo("+"),mi("i"),mi("sin"),mo("("),am(a),mo(")"),mo(")"));
    const p=(a)=>{shape(a,["radius","angle"]);shape(a.radius,["coefficient","radicand"]);return {r:radical(parseR(a.radius.coefficient,1,100,100),int(a.radius.radicand,1,100)),a:parseR(a.angle,-720,720)}};
    const tidy=x=>Math.abs(x)<1e-12?0:x;
    const point=(r,a)=>({x:tidy(radn(r)*Math.cos(radians(a))),y:tidy(radn(r)*Math.sin(radians(a))),radius:radn(r)});
    const view=(r,a)=>({...point(r,a),radiusExact:{coefficient:rs(r.c),radicand:r.d},angleExact:rs(a),unit:unitName});
    // Exact rectangular conversion for standard special angles only. No
    // approximate coordinates are ever presented as an exact equality.
    const table={0:[[1,1,1],[0,1,1]],2:[[1,2,3],[1,2,1]],3:[[1,2,2],[1,2,2]],4:[[1,2,1],[1,2,3]],6:[[0,1,1],[1,1,1]],8:[[-1,2,1],[1,2,3]],9:[[-1,2,2],[1,2,2]],10:[[-1,2,3],[1,2,1]],12:[[-1,1,1],[0,1,1]],14:[[-1,2,3],[-1,2,1]],15:[[-1,2,2],[-1,2,2]],16:[[-1,2,1],[-1,2,3]],18:[[0,1,1],[-1,1,1]],20:[[1,2,1],[-1,2,3]],21:[[1,2,2],[-1,2,2]],22:[[1,2,3],[-1,2,1]]};
    const rectMath=(a,b)=>{
      const out=[];
      if(a.c[0])out.push(radm(a));
      if(b.c[0]){
        if(b.c[0]<0n)out.push(mo("−"));else if(out.length)out.push(mo("+"));
        const mag={c:R(b.c[0]<0n?-b.c[0]:b.c[0],b.c[1]),d:b.d};
        if(!(mag.c[0]===mag.c[1]&&mag.d===1))out.push(radm(mag));
        out.push(mi("i"));
      }
      return row(...(out.length?out:[mn(0)]));
    };
    const exactRect=(r,a)=>{
      const t=mul(a,R(12n,unitName==="deg"?180n:1n));if(t[1]!==1n)return null;
      const pair=table[Number((t[0]%24n+24n)%24n)];if(!pair)return null;
      return pair.map(([n,d,k])=>radmul(r,radical(R(BigInt(n),BigInt(d)),k)));
    };
    const signed=(x,y)=>rectMath({c:R(BigInt(x)),d:1},{c:R(BigInt(y)),d:1});
    let vectors=[],scaled=null,output=null,circleRadius=null;
    const colors=[blue,green,purple,orange];
    const z=mi("z"),r1=sub("r","1"),r2=sub("r","2"),v1=sub("v","1"),v2=sub("v","2"),z1=sub("z","1"),z2=sub("z","2");
    if(rotation){
      if(!Array.isArray(request.rect)||request.rect.length!==2)fail();
      const [a,b]=request.rect.map(v=>int(v,-100,100)),r=Math.hypot(a,b);
      const original={x:a,y:b,radius:r},left={x:-b,y:a,radius:r},right={x:b,y:-a,radius:r};
      vectors=[{...original,name:"z",color:blue}];title="Multiplicera och dividera med i";
      add(z,mo("="),signed(a,b));
      if(step>=1){
        vectors.push({...left,name:"iz",color:green});
        add(mi("i"),z,mo("="),mi("i"),mo("("),signed(a,b),mo(")"),mo("="),row(mn(a),mi("i")),mo(b<0?"−":"+"),row(mn(Math.abs(b)),sq(mi("i"))),mo("="),signed(-b,a));
        if(r!==0)add(mi("v"),mo("→"),mi("v"),mo("+"),frac(mi("π"),mn(2)));
        output={original,rotatedCCW:left};
      }
      if(step===2){
        vectors.push({...right,name:"z/i",color:orange});circleRadius=r;
        add(frac(mn(1),mi("i")),mo("="),frac(row(mo("−"),mi("i")),row(mi("i"),mo("("),mo("−"),mi("i"),mo(")"))),mo("="),mo("−"),mi("i"));
        add(frac(z,mi("i")),mo("="),mo("−"),mi("i"),mo("("),signed(a,b),mo(")"),mo("="),signed(b,-a));
        if(r!==0)add(mi("v"),mo("→"),mi("v"),mo("−"),frac(mi("π"),mn(2)));
        add(row(mo("|"),mi("i"),z,mo("|")),mo("="),row(mo("|"),frac(z,mi("i")),mo("|")),mo("="),row(mo("|"),z,mo("|")),mo("="),sqrt(big(BigInt(a*a+b*b))));
        output={...output,rotatedCW:right};
      }
      summary=r===0?"Noll har beloppet noll men inget argument.":step===0?"Utgå från z. Förutsäg var multiplikation och division med i hamnar.":step===1?"Multiplikation med i roterar 90° moturs utan att ändra absolutbeloppet.":"Division med i roterar 90° medurs. Alla tre tal har samma absolutbelopp.";
    }else{
      const a=p(request.base),b=power?null:p(request.other),n=power?int(request.exponent,-8,8):null;
      const newR=power?radpow(a.r,n):radmul(a.r,op==="divide"?radinv(b.r):b.r);
      const raw=power?mul(a.a,R(BigInt(n))):sum(a.a,b.a,op==="divide"?-1n:1n);
      const turns=div(raw,turn),whole=turns[0]/turns[1],reduced=sum(raw,mul(turn,R(whole)),-1n);
      const resultPoint=point(newR,reduced),initial=point(a.r,a.a);
      if(!Number.isFinite(resultPoint.radius)||resultPoint.radius<1e-8||resultPoint.radius>1e8)fail();
      vectors=[{...initial,name:power?"z":"z₁",color:blue},...(b?[{...point(b.r,b.a),name:"z₂",color:green}]:[])];
      title=power?"De Moivres formel":op==="multiply"?"Multiplikation i polär form":"Division i polär form";
      add(power?z:z1,mo("="),polar(a.r,a.a));if(b)add(z2,mo("="),polar(b.r,b.a));
      const bracket=(...a)=>row(mo("("),...a,mo(")"));
      const pow=(a,n)=>"<msup>"+a+n+"</msup>";
      const cossin=v=>row(mi("cos"),v,mo("+"),mi("i"),mi("sin"),v);
      const target=power?pow(z,mi("n")):op==="multiply"?row(z1,z2):frac(z1,z2);
      const calcTarget=power?pow(z,mn(n)):target;
      if(step>=1){
        const scaleR=power?pow(mi("r"),mi("n")):op==="multiply"?row(r1,r2):frac(r1,r2),scaleV=power?row(mi("n"),mi("v")):bracket(v1,mo(op==="divide"?"−":"+"),v2);
        add(target,mo("="),scaleR,bracket(cossin(power?bracket(scaleV):scaleV)));
        const numericR=power?pow(bracket(radm(a.r)),mn(n)):op==="multiply"?row(radm(a.r),mo("⋅"),radm(b.r)):frac(radm(a.r),radm(b.r));
        add(mi("r"),mo("="),numericR,mo("="),radm(newR));
        scaled=point(newR,a.a);vectors.push({...scaled,name:"Skalad",color:purple,dashed:true});
        output={original:view(a.r,a.a),...(b?{other:view(b.r,b.a)}:{}),scaled:view(newR,a.a)};
      }
      if(step===2){
        const numericV=power?row(mn(n),mo("⋅"),am(a.a)):row(am(a.a),mo(op==="divide"?"−":"+"),am(b.a));
        add(mi("v"),mo("="),numericV,mo("="),am(raw));
        if(whole!==0n)add(mi("v"),mo("="),am(raw),mo(whole<0n?"+":"−"),big(whole<0n?-whole:whole),mo("⋅"),am(turn),mo("="),am(reduced));
        add(calcTarget,mo("="),polar(newR,reduced));
        const exact=exactRect(newR,reduced);
        if(exact)add(calcTarget,mo("="),rectMath(...exact));
        vectors.push({...resultPoint,name:power?"zⁿ":"Resultat",color:orange});
        circleRadius=resultPoint.radius;output={...output,result:view(newR,reduced),rawAngle:rs(raw),exactRect:exact?exact.map(a=>({coefficient:rs(a.c),radicand:a.d})):null};
      }
      // Preserve source sequence: scale first, then rotate. One fixed scale
      // over the three states. A tiny arrow remains at its true coordinate.
      summary=step===0?"Givna komplexa tal. Förutsäg belopp och riktning.":step===1?power?"Upphöj beloppet till exponenten. Den lila pilen har fortfarande ursprunglig riktning.":"Beräkna det nya beloppet. Den lila pilen är skalad men ännu inte roterad.":power?"Multiplicera argumentet med exponenten. Kontrollera belopp och kvadrant.":"Addera eller subtrahera argumenten. Kontrollera belopp och riktning.";
    }
    const maxRadius=rotation?Math.hypot(...request.rect):Math.max(...vectors.map(v=>v.radius),radn((()=>{const a=p(request.base);return power?radpow(a.r,request.exponent):radmul(a.r,op==="divide"?radinv(p(request.other).r):p(request.other).r)})()));
    const scale=110/Math.max(maxRadius,1e-8),cx=220,cy=143;
    body+=line(58,cy,382,cy)+line(cx,271,cx,15)+label(400,cy+5,"Re")+label(cx+18,20,"Im","start")+label(cx-9,cy+18,"0","end");
    if(circleRadius>0)body+='<circle cx="'+cx+'" cy="'+cy+'" r="'+circleRadius*scale+'" fill="none" stroke="#bccbd2" stroke-width="1.2"/>';
    vectors.forEach((v,i)=>{
      const dx=v.x*scale,dy=-v.y*scale;
      body+='<g data-vector="'+i+'">'+arrow(cx,cy,dx,dy,v.color,2.7,!!v.dashed)+'<circle cx="'+(cx+dx)+'" cy="'+(cy+dy)+'" r="2.7" fill="'+v.color+'"/></g>';
      const xx=25+i*108;body+=line(xx,298,xx+19,298,v.color,3,!!v.dashed)+label(xx+23,303,v.name,"start",v.color);
    });
    if(maxRadius>0)body+=label(220,280,"Samma skala på Re- och Im-axlarna");
    result=output;
  }else if(request.kind==="diagram"){
    const detailed=request.layout==="flow"&&Object.hasOwn(request,"captions");
    shape(request,["version","kind","layout","nodes","links",...(detailed?["captions"]:[])]);int(request.version,1,1);
    if(!["flow","compare","cycle"].includes(request.layout)||!Array.isArray(request.nodes)||request.nodes.length<2||request.nodes.length>5||
       !Array.isArray(request.links)||request.links.length<1||request.links.length>7)fail();
    const text=(s,max,optional=false)=>{
      if(typeof s!=="string"||(!s.trim()&&!optional)||s.length>max||/[<>\u0000-\u001f\u007f]/u.test(s))fail();
      return s.trim();
    };
    const xml=s=>s.replace(/&/gu,"&amp;");
    const diagramText=s=>xml(s).replace(/(?<![\p{L}\d_])(\p{L})_([\p{L}\d]{1,8})(?![\p{L}\d_])/gu,
      '$1<tspan baseline-shift="sub" font-size="9">$2</tspan>');
    const nodes=request.nodes.map(n=>text(n,50)),flow=request.layout==="flow",cycle=request.layout==="cycle";
    if(new Set(nodes).size!==nodes.length)fail();
    const width=flow?336:cycle?128:180,height=cycle?90:72;
    const stride=detailed?172:flow?118:180;
    H=cycle?460:flow?nodes.length*stride-18:Math.ceil(nodes.length/2)*stride;
    // Keep words together and reserve space for wide glyphs. Each line also
    // has a hard SVG width cap for unusual fonts and long identifiers.
    const weight=c=>/[WMÅÄÖ@]/u.test(c)?1:/[ iljtfr.,]/u.test(c)?.35:.64;
    const measure=s=>Array.from(s).reduce((n,c)=>n+weight(c),0);
    const wrap=(s,max,size)=>{
      const lines=[];let current="";
      for(const word of s.split(/\s+/u)){
        if(current&&measure(current+" "+word)*size>max){lines.push(current);current="";}
        if(current)current+=" ";
        for(const c of word){
          if(current&&measure(current+c)*size>max){lines.push(current);current="";}
          current+=c;
        }
      }
      if(current)lines.push(current);
      return lines;
    };
    const caption=(x,y,value,max,size,color="#172b36")=>{
      const fit=measure(value)*size>max*.92?' textLength="'+max+'" lengthAdjust="spacingAndGlyphs"':"";
      return label(x,y,diagramText(value),"middle",color).replace('font-size="17"','font-size="'+size+'"'+fit);
    };
    const points=nodes.map((_,i)=>{
      if(flow)return [220,52+i*stride];
      if(!cycle)return [i%2?330:110,52+Math.floor(i/2)*stride];
      const a=i*2*Math.PI/nodes.length-Math.PI/2;
      return [220+132*Math.cos(a),228+158*Math.sin(a)];
    });
    const seen=new Set(),relations=[],captions=new Map(),legend=[];
    if(detailed){
      if(!Array.isArray(request.captions)||request.captions.length!==nodes.length)fail();
      request.captions.forEach((value,i)=>captions.set(i,text(value,72)));
    }
    for(const edge of request.links){
      shape(edge,["from","to","label"]);
      const from=int(edge.from,0,nodes.length-1),to=int(edge.to,0,nodes.length-1);
      const relation=text(edge.label,from===to&&request.layout==="compare"?72:30,true);
      const key=[Math.min(from,to),Math.max(from,to)].join(":");
      if(seen.has(key))fail();
      seen.add(key);
      if(from===to){
        if(request.layout!=="compare"||!relation)fail();
        captions.set(from,relation);
        continue;
      }
      const [x,y]=points[from],[X,Y]=points[to],dx=X-x,dy=Y-y;
      const trim=Math.min(dx?width/2/Math.abs(dx):Infinity,dy?height/2/Math.abs(dy):Infinity);
      if(trim>=.48)fail();
      if(detailed){
        if(to!==from+1||relation)fail();
        body+=arrow(x,y+height/2+74,0,dy-height-74,blue,2.1);
      }else body+=arrow(x+dx*trim,y+dy*trim,dx*(1-2*trim),dy*(1-2*trim),blue,2.1);
      if(relation&&flow&&Math.abs(from-to)===1){
        body+=caption(325,(y+Y)/2+4,relation,185,12,blue);
      }else if(relation)legend.push((from+1)+" → "+(to+1)+"   "+relation);
      relations.push({from:nodes[from],to:nodes[to],label:relation});
    }
    nodes.forEach((value,i)=>{
      const [x,y]=points[i],max=width-18;
      const lines=(value,cy,limit,size,color)=>{
        let chunks=wrap(value,max,size);
        while(chunks.length>limit&&size>10)chunks=wrap(value,max,--size);
        if(chunks.length>limit){
          const chars=Array.from(value),n=Math.ceil(chars.length/limit);
          chunks=Array.from({length:limit},(_,j)=>chars.slice(j*n,(j+1)*n).join(""));
        }
        chunks.forEach((chunk,j)=>{body+=caption(x,cy+size*.35+(j-(chunks.length-1)/2)*(size+3),chunk,max,size,color);});
      };
      body+=rect(x-width/2,y-height/2,width,height,"#edf5fa");
      lines(legend.length?(i+1)+". "+value:value,y,cycle?5:3,cycle?13:15);
      if(captions.has(i))lines(captions.get(i),y+height/2+(detailed?34:42),detailed?4:5,13,blue);
    });
    for(const entry of legend){
      body+=caption(220,H+15,entry,400,14,blue);
      H+=26;
    }
    title=request.layout==="compare"?"Jämför samband":"Sambandsdiagram";
    summary=[...relations.map(r=>r.from+" → "+r.to+(r.label?" ("+r.label+")":"")),
      ...[...captions].map(([i,caption])=>nodes[i]+": "+caption)].join(". ")+".";
    result={nodes,relations,...(captions.size?{captions:[...captions].map(([i,label])=>({node:nodes[i],label}))}:{})};
  }else if(request.kind==="right-triangle"){
    shape(request,["version","kind","legs"]);int(request.version,1,1);
    if(!Array.isArray(request.legs)||request.legs.length!==2)fail();
    const [a,b]=request.legs.map(v=>int(v,1,100)),c=Math.hypot(a,b),scale=190/Math.max(a,b);
    const x=100,y=250,X=x+a*scale,Y=y-b*scale;
    title="Rätvinklig triangel";
    body+=`<polygon points="${x},${y} ${X},${y} ${x},${Y}" fill="#eaf3f2" stroke="#34495e" stroke-width="2"/>`;
    const d=Math.min(12,a*scale/3,b*scale/3);body+=line(x+d,y,x+d,y-d)+line(x+d,y-d,x,y-d);
    body+=label((x+X)/2,y+22,`a = ${a}`)+label(x-8,(y+Y)/2,`b = ${b}`,"end")+label((x+X)/2+12,(y+Y)/2-12,`c ${step===2?approx(c)+" "+nfmt(c):"= ?"}`,"start");
    if(step>=1)add(sq(mi("c")),mo("="),sq(mi("a")),mo("+"),sq(mi("b")));
    if(step===2){add(mi("c"),mo("="),sqrt(row(sq(mn(a)),mo("+"),sq(mn(b)))),mo("="),sqrt(mn(a*a+b*b)),mo(approx(c)),mn(c));result={hypotenuse:c};}
    summary="Längder i samma enhet. Den räta vinkeln är markerad.";
  }else fail();
  return {version:1,kind:request.kind,step,title,summary,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}"><rect width="${W}" height="${H}" fill="white"/>${body}</svg>`,math:steps,result};
}
