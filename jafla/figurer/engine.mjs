// JAFLA 2.0 – restricted synthetic figure pilot. Not for student operation.
export function figure(request, step=0) {
  // JSON-only contract, with no free text, executable expressions, URL or markup.
  const fail=()=>{throw new TypeError("Figurtypen eller figurdata stöds inte.")};
  const shape=(obj, keys)=>{if(!obj||Object.getPrototypeOf(obj)!==Object.prototype||Object.keys(obj).length!==keys.length||keys.some(k=>!Object.hasOwn(obj,k)))fail();};
  const int=(v,lo,hi)=>{if(!Number.isSafeInteger(v)||v<lo||v>hi)fail();return v;};
  const num=(v,lo,hi)=>{if(typeof v!=="number"||!Number.isFinite(v)||v<lo||v>hi)fail();return v;};
  if(!request||typeof request!=="object")fail();
  int(step,0,2);
  const W=440,H=request.kind==="forces"?365:request.kind==="area-between"?385:request.kind==="integral"?350:320;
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
