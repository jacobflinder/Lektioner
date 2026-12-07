(()=>{
'use strict';
const n=v=>Number(v),fmt=(x,d=1)=>n(x).toLocaleString('sv-SE',{minimumFractionDigits:d,maximumFractionDigits:d});
const L=(x,y,X,Y,c='#087b91',w=4)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const A=(x,y,X,Y,c='#087b91',w=4)=>{let dx=X-x,dy=Y-y,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;return L(x,y,X,Y,c,w)+L(X-11*ux-6*uy,Y-11*uy+6*ux,X,Y,c,w-1)+L(X-11*ux+6*uy,Y-11*uy-6*ux,X,Y,c,w-1)};
// Reviewed quantity/axis labels only; charge, field-direction and compass glyphs stay graphical.
const labelMi=s=>'<mi>'+s+'</mi>', labelMn=s=>'<mn>'+s+'</mn>', labelMo=s=>'<mo>'+s+'</mo>',labelUnit=s=>'<mi mathvariant="normal">'+s+'</mi>';
const labelSub=(s,i)=>'<msub>'+labelMi(s)+'<mtext>'+i+'</mtext></msub>';
const labelMath=s=>'<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow>'+s+'</mrow></math>';
const labelQty=(n,u)=>labelMn(n)+'<mspace width=".22em"/>'+u;
const labelSym=s=>({'Bₕ':labelSub('B','h'),'Bᵥ':labelSub('B','v'),'Bsp':labelSub('B','sp'),'Bres':labelSub('B','res'),'Fₑ':labelSub('F','e'),'Fₘ':labelSub('F','m')})[s]||labelMi(s);
function physicalLabel(t){
 const M=labelMath,V=labelSym,O=labelMo,N=labelMn,U=labelUnit,Q=labelQty;
 if(/^(?:Bₕ|Bᵥ|Bsp|Bres|Fₑ|Fₘ|[BFIvniθα])$/.test(t))return M(V(t));
 if(/^[+−]?\d+(?:,\d+)?$/.test(t))return M((/^[+−]/.test(t)?O(t[0]):'')+N(t.replace(/^[+−]/,'')));
 const numunit=t.match(/^([B L]?)\s*=\s*(\d+(?:,\d+)?) (T|cm)(.*)$/);
 if(numunit)return M(V(numunit[1])+O('=')+Q(numunit[2],U(numunit[3])))+numunit[4];
 const area=t.match(/^(\d+(?:,\d+)?) m²$/);
 if(area)return M(Q(area[1],'<msup>'+U('m')+N(2)+'</msup>'));
 if(t==='v = 0'||t==='F = 0')return M(V(t[0])+O('=')+N(0));
 if(t==='α = 0°')return M(V('α')+O('=')+N(0)+O('°'));
 if(t==='Bres = Bₕ')return M(V('Bres')+O('=')+V('Bₕ'));
 if(t==='Bₕ = ?')return M(V('Bₕ')+O('=')+O('?'));
 if(t==='Bsp = 18 μT')return M(V('Bsp')+O('=')+Q(18,U('μT')));
 if(t==='Bₕ = 0 · B = Bᵥ nedåt'||t==='Bᵥ = 0 · B = Bₕ horisontellt'){
  const first=t.startsWith('Bₕ')?'Bₕ':'Bᵥ',second=first==='Bₕ'?'Bᵥ':'Bₕ';
  return M(V(first)+O('=')+N(0))+' · '+M(V('B')+O('=')+V(second))+(first==='Bₕ'?' nedåt':' horisontellt');
 }
 if(t==='Φ (mWb)'||t==='t (s)')return M(V(t[0])+O('(')+U(t.slice(3,-1))+O(')'));
 if(t==='Φ / mWb'||t==='U / V'||t==='t / s'){const [a,b]=t.split(' / ');return M(V(a)+O('/')+U(b));}
 if(t==='v (grön) · F (orange)')return M(V('v'))+' (grön) · '+M(V('F'))+' (orange)';
 if(t==='v (grön) ∝ fart')return M(V('v'))+' (grön) ∝ fart';
 if(t==='F (orange) ∝ vB')return M(V('F'))+' (orange) ∝ '+M(V('v')+V('B'));
 if(t==='PROTON · v ∥ B')return 'PROTON · '+M(V('v')+O('∥')+V('B'));
 if(t==='PROTON · v OCH B ÄR PARALLELLA')return 'PROTON · '+M(V('v'))+' OCH '+M(V('B'))+' ÄR PARALLELLA';
 if(t==='Hur stor är F?')return 'Hur stor är '+M(V('F'))+'?';
 if(t==='Area A')return 'Area '+M(V('A'));
 if(t==='Ytan sedd på kant · n är normal')return 'Ytan sedd på kant · '+M(V('n'))+' är normal';
 if(t==='B = 0 · vald referensriktning')return M(V('B')+O('=')+N(0))+' · vald referensriktning';
 if(t==='B åt höger · fler pilar = starkare B')return M(V('B'))+' åt höger · fler pilar = starkare '+M(V('B'));
 if(t==='Bₕ är okänt · pilar ej skalenliga')return M(V('Bₕ'))+' är okänt · pilar ej skalenliga';
 const angle=t.match(/^θ = (\d+)° mellan B och normalen$/);
 if(angle)return M(V('θ')+O('=')+N(angle[1])+O('°'))+' mellan '+M(V('B'))+' och normalen';
 const relative=t.match(/^(B (?:in i|ut ur) bilden) · relativt B=(\d+(?:,\d+)?)$/);
 if(relative)return M(V('B'))+relative[1].slice(1)+' · relativt '+M(V('B')+O('=')+N(relative[2]));
 const dir=t.match(/^([×•] )?([BvI]) (in i bilden|ut ur bilden|uppåt|åt vänster|→|←)(.*)$/);
 if(dir)return (dir[1]||'')+M(V(dir[2]))+' '+dir[3]+dir[4];
 return null;
}
const T=(x,y,t,c='#254655',size=18)=>{
 const body=physicalLabel(t);
 if(body===null)return '<text x="'+x+'" y="'+y+'" style="font-size:'+size+'px;font-weight:650;fill:'+c+'">'+t+'</text>';
 const width=Math.max(26,Math.ceil(t.length*size*.66+8)),height=Math.ceil(size*1.7),top=Math.max(0,y-size-2);
 return '<foreignObject data-physics-label="'+t.replaceAll('&','&amp;').replaceAll('"','&quot;')+'" data-baseline="'+y+'" x="'+x+'" y="'+top+'" width="'+width+'" height="'+height+'" style="overflow:visible" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="display:inline-block;font-size:'+size+'px;font-weight:650;line-height:1.15;white-space:nowrap;color:'+c+'">'+body+'</div></foreignObject>';
};
const field=(cols=10,rows=6,x=76,y=78,dx=54,dy=42)=>{let s='';for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)s+=T(x+i*dx,y+j*dy,'×','#80aab7',20);return s};
const S=(body,w=680,h=360,alt='Schematisk fysikalisk modell')=>'<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+alt+'"><rect x="0" y="0" width="'+w+'" height="'+h+'" rx="14" fill="#eef7f9"/>'+body+'</svg>';
function particle(sign=1,progress=0,speed=1,B=1,fieldSign=1,showForce=true){
 const bend=sign*fieldSign,x0=92,y0=183,R=150*speed/B,theta=.85*progress,pts=[];
 for(let i=0;i<=70;i++){const a=theta*i/70;pts.push([x0+R*Math.sin(a),y0-bend*R*(1-Math.cos(a))]);}
 const p=pts[70],vx=Math.cos(theta),vy=-bend*Math.sin(theta),fx=-Math.sin(theta),fy=-bend*Math.cos(theta);
 const route=pts.map((a,i)=>(i?'L':'M')+a[0].toFixed(2)+' '+a[1].toFixed(2)).join('');
 const color=sign>0?'#bd6947':'#0b8095';
 const fieldGlyph=fieldSign>0?field(11,7,47,59,54,43):field(11,7,47,59,54,43).replaceAll('×','•');
 const fieldOpacity=Math.min(.98,.37+.37*B),vLength=53*speed,fLength=41*speed*B;
 const content='<g opacity="'+fieldOpacity.toFixed(3)+'">'+fieldGlyph+'</g>'+
 T(42,345,(fieldSign>0?'B in i bilden':'B ut ur bilden')+' · relativt B='+B.toFixed(1).replace('.',','),'#0b748e',17)+
 '<path d="'+route+'" fill="none" stroke="'+color+'" stroke-width="4"/>'+
 '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="13" fill="white" stroke="'+color+'" stroke-width="3"/>'+
 T(p[0]-7,p[1]+6,sign>0?'+':'−',color,22)+
 A(p[0],p[1],p[0]+vx*vLength,p[1]+vy*vLength,'#20886d',4)+
 (showForce?A(p[0],p[1],p[0]+fx*fLength,p[1]+fy*fLength,'#be6a42',4):'')+
 T(510,38,'v (grön) ∝ fart','#20886d',17)+
 (showForce?T(510,62,'F (orange) ∝ vB','#ae6343',16):'');
 return S(content,710,370,'Partikelbana i homogent magnetfält. Hastighetspilens längd ändras med fart, kraftpilen med fart gånger fältstyrka.');
}
function fieldOnRod(charges=false,moving=true,L=.20,B=.40,v=3){
 const cy=194,Lm=Math.max(.10,Math.min(.40,Number(L))),top=cy-(100+160*(Lm-.10)/.30)/2;
 const height=2*(cy-top),vArrow=38+14*Math.max(0,Number(v));
 const glyphs='<g opacity="'+Math.min(.98,.30+.67*Math.max(0,Number(B))/.8).toFixed(3)+'">'+field(10,6,80,72,54,43)+'</g>';
 let s=glyphs+
 '<rect x="261" y="'+top.toFixed(1)+'" width="28" height="'+height.toFixed(1)+'" rx="9" fill="#d6a473" stroke="#9f7948" stroke-width="2"/>'+
 (moving&&Number(v)>0?A(298,cy,298+vArrow,cy,'#218a73')+T(309+vArrow,cy+5,'v','#26846e',20):T(380,205,'v = 0','#26846e',20))+
 T(479,38,'B = '+B.toFixed(2).replace('.',',')+' T, inåt','#0e788e',18)+
 T(480,68,'L = '+(100*Lm).toFixed(0)+' cm','#476c78',17);
 if(charges){
  for(let j=0;j<3;j++){
   s+=T(269,top+24+j*19,'+','#b65540',20)+T(269,top+height-14-j*19,'−','#0c7d93',20);
  }
  s+=A(315,cy,315,cy-62,'#14758f')+T(327,cy-65,'Fₑ','#14758f',18)+
    A(245,cy,245,cy+62,'#bb6340')+T(190,cy+71,'Fₘ','#af6544',18);
 }
 return S(s,690,370,'Metallstav med längd och hastighet som följer valda värden; fältmarkeringarnas synlighet ökar med B.');
}
function compass(Bh,Bcoil,show=true){
 const cx=320,cy=207,B=Math.hypot(Bh,Bcoil)||1,ux=Bcoil/B,uy=-Bh/B,scale=3;
 let s=A(cx,cy,cx,cy-Bh*scale,'#087d96')+T(cx+12,cy-Bh*scale-12,'Bₕ','#087d96');
 if(Bcoil) s+=A(cx,cy,cx+Bcoil*scale,cy,'#bd704b')+T(cx+Bcoil*scale/2,cy+28,'Bsp','#ad6544');
 s+=L(55,cy,635,cy,'#b8ccd2',1)+L(cx,320,cx,48,'#b8ccd2',1);
 if(show){s+=A(cx,cy,cx+Bcoil*scale,cy-Bh*scale,'#263e52',4);let px=-uy*12,py=ux*12;const north=[cx+68*ux,cy+68*uy],south=[cx-68*ux,cy-68*uy];
 s+='<path d="M'+cx+' '+cy+'L'+(north[0]+px)+' '+(north[1]+py)+'L'+(north[0]-px)+' '+(north[1]-py)+'Z" fill="#cf453b" stroke="#98372d"/>'+
 '<path d="M'+cx+' '+cy+'L'+(south[0]+px)+' '+(south[1]+py)+'L'+(south[0]-px)+' '+(south[1]-py)+'Z" fill="white" stroke="#264b59" stroke-width="2"/>'+
 '<circle cx="'+cx+'" cy="'+cy+'" r="5" fill="#285667"/>'+T(523,52,'Bres','#244559',17);
 }else s+=T(cx+13,cy-12,'?','#315769',24);
 s+=T(32,42,'SETT UPPIFRÅN','#3d6475',17)+T(555,330,'Norr ↑','#366271',18);
 return {html:S(s,690,370,'Kompass sedd uppifrån, röd nordände och vit sydände'),angle:Math.atan2(Bcoil,Bh)*180/Math.PI};
}
function components(B,i){
 const r=i*Math.PI/180,Bh=B*Math.cos(r),Bv=B*Math.sin(r);
 const scale=3,x=125,y=96,X=x+Bh*scale,Y=y+Bv*scale;
 let s=A(x,y,X,y,'#0e8399')+A(x,y,x,Y,'#b97250')+A(x,y,X,Y,'#293c53',5)+L(X,y,X,Y,'#acbec5',1)+L(x,Y,X,Y,'#acbec5',1)+T(X+10,y-9,'Bₕ','#0c7b90')+T(x-38,Y,'Bᵥ','#b86b4c')+T(X+10,Y,'B','#253e50')+T(28,38,'Vertikalt plan · lutning nedåt','#50717a',18);
 return {html:S(s,690,340,'Vektorsumma av jordfältets horisontella och nedåtriktade komponent'),Bh,Bv};
}
function fluxAngle(B=.4,area=.08,deg=0){
 const t=deg*Math.PI/180,cx=270,cy=181,nx=Math.cos(t),ny=-Math.sin(t),px=-ny,py=nx;
 const s=A(cx,cy,cx+170,cy,'#07859a',5)+T(cx+175,cy-12,'B','#0b7991')+
 L(cx-140*px,cy-140*py,cx+140*px,cy+140*py,'#bf7248',6)+
 A(cx,cy,cx+117*nx,cy+117*ny,'#273f55',4)+T(cx+125*nx,cy+126*ny,'n','#253f53')+
 T(35,42,'θ = '+fmt(deg,0)+'° mellan B och normalen','#3a6270');
 return {html:S(s,650,345,'Ytans normal och magnetfält med valbar vinkel'),phi:B*area*Math.cos(t)};
}
function fluxPiece(t){
 const x=u=>85+530*u,y=u=>252-50*u,phi=u=>u<.3?10*u:u<.6?3:u<.8?3*(.8-u)/.2:0,pts=[[0,0],[.3,3],[.6,3],[.8,0],[1,0]];
 const slope=t<.3?10:t<.6?0:t<.8?-15:0,U=[.3,.6,.8].some(k=>Math.abs(t-k)<1e-10)?NaN:slope===0?0:-.2*slope;
 let s=A(85,258,640,258,'#6d8a94',2)+A(85,258,85,40,'#6d8a94',2)+T(24,36,'Φ (mWb)','#0c7690')+T(608,288,'t (s)','#50717c')+
 '<path d="'+pts.map((p,i)=>(i?'L':'M')+x(p[0])+' '+y(p[1])).join('')+'" stroke="#078498" stroke-width="5" fill="none"/>';
 for(const z of [.3,.6,.8])s+=T(x(z)-10,290,fmt(z,1),'#52707c',14);
 s+='<circle cx="'+x(t)+'" cy="'+y(phi(t))+'" r="7" fill="#bc6748" stroke="white" stroke-width="2"/>';
 return {html:S(s,690,320,'Styckvis linjär flödesgraf och markerad tid'),phi:phi(t),U};
}
function tangent(t){
 const x=u=>80+530*u,y=v=>252-51*v,phi=u=>3*Math.sin(Math.PI*u),slope=3*Math.PI*Math.cos(Math.PI*t),pts=[];
 for(let i=0;i<=100;i++){const u=i/100;pts.push((i?'L':'M')+x(u).toFixed(1)+' '+y(phi(u)).toFixed(1));}
 const lo=Math.max(0,t-.16),hi=Math.min(1,t+.16);
 const s=A(80,258,638,258,'#6c8894',2)+A(80,258,80,42,'#6c8894',2)+'<path d="'+pts.join('')+'" stroke="#087c90" stroke-width="4" fill="none"/>'+
 L(x(lo),y(phi(t)+slope*(lo-t)),x(hi),y(phi(t)+slope*(hi-t)),'#bc6746',3)+
 '<circle cx="'+x(t)+'" cy="'+y(phi(t))+'" r="7" fill="#bd6440" stroke="white" stroke-width="2"/>'+
 T(23,40,'Φ (mWb)','#0b8095')+T(609,288,'t (s)','#57717c');
 return {html:S(s,690,330,'Flöde som sinusformad kurva med korrekt tangentlutning'),phi:phi(t),U:-.2*slope};
}
function loopMotion(t){
 const fract=t<=.2?0:t>=.65?1:(t-.2)/.45,xx=305+158*fract,yy=130;
 let s=field(11,6,61,68,54,42)+L(160,yy,xx,yy,'#aa704b',5)+L(160,yy+150,xx,yy+150,'#aa704b',5)+L(160,yy,160,yy+150,'#aa704b',5)+L(xx,yy,xx,yy+150,'#c17045',9)+
 T(xx+12,yy+72,'stav','#9f654a')+T(18,36,'B in i bilden','#08798d');
 if(t>.2&&t<.65)s+=A(xx+15,220,xx+75,220,'#228a71',4)+A(xx,260,xx,150,'#b66a46',4)+T(xx+28,148,'I uppåt','#a76545',16);
 return S(s,690,360,'Stav glider på skenor och ökar arean i magnetfält');
}
window.Fy2Physics={fmt,L,A,T,S,field,particle,fieldOnRod,compass,components,fluxAngle,fluxPiece,tangent,loopMotion};
})();