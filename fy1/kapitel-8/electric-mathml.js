/* Chapter 8 native SVG MathML. Explicitly authored physical labels; no equation parsing. */
(function(){
'use strict';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const el=(tag,s)=>'<'+tag+'>'+s+'</'+tag+'>';
const V=s=>el('mi',esc(s)), O=s=>el('mo',esc(s)), U=s=>'<mi mathvariant="normal">'+esc(s)+'</mi>';
const N=s=>{s=String(s).replace(/^-/, '−');return /^[−+]/.test(s)?O(s[0])+el('mn',esc(s.slice(1))):el('mn',esc(s));};
const row=s=>el('mrow',s), sub=(s,i)=>el('msub',V(s)+(/^\d+$/.test(i)?N(i):el('mtext',esc(i)))), frac=(a,b)=>el('mfrac',row(a)+row(b));
const pow=(a,b)=>el('msup',row(a)+row(b)), Q=(value,unit)=>N(value)+'<mspace width=".2em"/>'+U(unit);
const M=s=>'<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline">'+row(s)+'</math>';
function label(x,y,w,h,body,original,size=18,color='#315967',anchor='middle',weight=650){
 const left=anchor==='middle'?x-w/2:anchor==='end'?x-w:x;
 const top=Math.max(0,y-size-(h>size*1.7?8:2));
 const alignment=anchor==='middle'?'center':anchor==='end'?'right':'left';
 return '<foreignObject data-physics-label="'+esc(original)+'" data-anchor-x="'+x+'" data-baseline="'+y+'" font-size="'+size+'" x="'+left+'" y="'+top+'" width="'+w+'" height="'+h+'" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:'+color+';font:'+weight+' '+size+'px system-ui;line-height:1.13;text-align:'+alignment+';white-space:nowrap"><span data-label-ink="true" style="display:inline-block">'+body+'</span></div></foreignObject>';
}
const indices={"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","ₐ":"a","ᵦ":"b","ₑ":"e","ₓ":"x","ₜ":"t","ₒ":"o","ᵣ":"r","ₛ":"s"};
const unitNames="kN/C|kV/m|N/C|V/m|m/s²|m/s|mm²|cm²|m²|mm|cm|nm|nC|µN|μN|mA|kA|kV|kW|kJ|MJ|fN|ns|kg|Ω|A|V|C|N|J|W|s|m";
const numPattern="[+−-]?\\d+(?:[ \\u00a0\\u202f]\\d{3})*(?:,\\d+)?";
function unitNodes(u){if(u.includes('/')){let [a,b]=u.split('/');return frac(unitNodes(a),unitNodes(b));}if(u.endsWith('²'))return pow(U(u.slice(0,-1)),N(2));return U(u);}
function quantityNodes(t){const m=new RegExp('^('+numPattern+')\\s*('+unitNames+')$','u').exec(t);return m?N(m[1])+'<mspace width=".2em"/>'+unitNodes(m[2]):null;}
function sym(t){
 const a=/^([A-Za-zℰ])([₀₁₂₃₄₅₆₇₈₉ₐᵦₑₓₜₒᵣₛ]*)$/.exec(t);
 if(a)return a[2]?sub(a[1],[...a[2]].map(c=>indices[c]).join('')):V(a[1]);
 if(t==='ΔV')return O('Δ')+V('V');
 if(t==='R ers')return sub('R','ers');
 return null;
}
function term(t){
 t=t.trim();
 const q=quantityNodes(t);if(q)return q;
 if(new RegExp('^'+numPattern+'$','u').test(t))return N(t);
 if(t==='?')return O('?');
 if(t==='? V')return O('?')+'<mspace width=".2em"/>'+U('V');
 if(t==='R(2I)²')return V('R')+pow(O('(')+N(2)+V('I')+O(')'),N(2));
 if(t==='qE')return V('q')+V('E');
 if(t==='RI²')return V('R')+pow(V('I'),N(2));
 if(/^\|(?:E|I)(?:[₀₁₂₃₄₅₆₇₈₉ₜₒₓ]*)\|$/.test(t))return O('|')+sym(t.slice(1,-1))+O('|');
 let a=/^([+−±-]?)(\d*)([A-Za-zℰ])([₀₁₂₃₄₅₆₇₈₉ₐᵦₑₓₜₒᵣₛ]*)$/.exec(t);
 if(a)return (a[1]?O(a[1]==='-'?'−':a[1]):'')+(a[2]?N(a[2]):'')+sym(a[3]+a[4]);
 if(t.includes('/')){const p=t.split('/');if(p.length===2){let a=term(p[0]),b=term(p[1]);if(a&&b)return frac(a,b);}}
 if(t.includes(' + ')){const p=t.split(' + ').map(term);if(p.every(Boolean))return p.join(O('+'));}
 return sym(t);
}
function expression(t){
 if(t.includes(' = ')){const p=t.split(' = ').map(term);if(p.every(Boolean))return p.join(O('='));}
 if(t.includes(' → ')){const p=t.split(' → ').map(expression);if(p.every(Boolean))return p.join(O('→'));}
 return term(t);
}
function physical(t){
 t=t.trim();
 // Pure notation labels, excluding battery signs and meter/point identifiers A–D and V.
 if(/^(?:[+−-]|[ABCDVP])$/.test(t))return null;
 const x=expression(t);if(x&&(/[\d₀₁₂₃₄₅₆₇₈₉ₐᵦₑₓₜₒᵣₛ=/?±]|^(?:I|R|E|F|Q|U|r|l|d|ℰ|P)$/.test(t)))return M(x);
 if(t==='R ers')return M(sub('R','ers'));
 if(/^[+−-]Q$/.test(t)||/^\|(?:E|I)[₀₁₂₃₄₅₆₇₈₉ₜₒₓ]*\|$/.test(t))return M(expression(t));
 const explicit={
 'Välj +x åt höger':'Välj '+M(O('+')+V('x'))+' åt höger',
 'Positiv x-riktning åt höger':'Positiv '+M(V('x'))+'-riktning åt höger',
 'F på A: ?':M(V('F'))+' på A: ?','F på B: ?':M(V('F'))+' på B: ?',
 'Resistor R':'Resistor '+M(V('R')),'U över R':M(V('U'))+' över '+M(V('R')),'I genom R':M(V('I'))+' genom '+M(V('R')),
 'Samma komponent i P = UI':'Samma komponent i '+M(V('P')+O('=')+V('U')+V('I')),
 'Dubbel ström vid oförändrat R → fyrdubbel effekt':'Dubbel ström vid oförändrat '+M(V('R'))+' → fyrdubbel effekt',
 'A i serie • V parallellt':'A i serie • V parallellt',
 'A i strömvägen · V över resistorn':'A i strömvägen · V över resistorn',
 'E nedåt: elektronens F ?':M(V('E'))+' nedåt: elektronens '+M(V('F'))+' ?',
 'Elektronens F uppåt':'Elektronens '+M(V('F'))+' uppåt',
 'Metallskal: E i hålrum?':'Metallskal: '+M(V('E'))+' i hålrum?',
 'Förflyttning d åt höger':'Förflyttning '+M(V('d'))+' åt höger',
 'Tre separata försök, samma E':'Tre separata försök, samma '+M(V('E')),
 'Vänster Q och höger ±2Q':'Vänster '+M(V('Q'))+' och höger '+M(O('±')+N(2)+V('Q')),
 'lika avstånd r':'lika avstånd '+M(V('r')),
 'Rita E₁ och E₂ i P innan du visar resultat':'Rita '+M(sub('E','1'))+' och '+M(sub('E','2'))+' i P innan du visar resultat',
 'F åt höger':M(V('F'))+' åt höger','v åt höger':M(V('v'))+' åt höger',
 'Vad händer med E och kraften?':'Vad händer med '+M(V('E'))+' och kraften?',
 'Förutsäg hur ℰ fördelas':'Förutsäg hur '+M(V('ℰ'))+' fördelas',
 'Genom R₁':'Genom '+M(sub('R','1')),'Genom R₂':'Genom '+M(sub('R','2')),
 'Över R₁':'Över '+M(sub('R','1')),'Över R₂':'Över '+M(sub('R','2')),
 'q₀: laddningens storlek':M(sub('q','0'))+': laddningens storlek',
 'Vänsterladdning Q':'Vänsterladdning '+M(V('Q')),
 'Plattspänning U':'Plattspänning '+M(V('U')),
 'Plattavstånd d':'Plattavstånd '+M(V('d')),
 'Fältets x-komponent':'Fältets '+M(V('x'))+'-komponent',
 'Båda har samma ΔV = 100 V':'Båda har samma '+M(O('Δ')+V('V')+O('=')+quantityNodes('100 V'))
 };
 if(Object.hasOwn(explicit,t))return explicit[t].includes('<math')?explicit[t]:null;
 if(t==='F = qE   →   a = F/mₑ')return M(V('F')+O('=')+V('q')+V('E')+O('→')+V('a')+O('=')+frac(V('F'),sub('m','e')));
 if(t==='+x →')return M(O('+')+V('x')+O('→'));
 // Exact two-quantity lines used in the plate-field models.
 for(const separator of ['   ·   ', ',  ']){if(t.includes(separator)){const p=t.split(separator).map(expression);if(p.every(Boolean))return p.map(M).join(separator);}}
 const branch=/^(I[₁₂]) (.+)$/.exec(t);if(branch){const q=quantityNodes(branch[2]);if(q)return M(sym(branch[1]))+' '+M(q);}
 const equationSuffix=/^(I = [^ ]+ A)( åt höger i övre ledningen)$/.exec(t);if(equationSuffix)return M(expression(equationSuffix[1]))+equationSuffix[2];
 // A quantity embedded in a reviewed figure caption, including range endpoints.
 const range=new RegExp('^(.*?)(\\d+)–('+numPattern+')\\s*('+unitNames+')(.*)$','u').exec(t);
 if(range){let prefix=esc(range[1]);prefix=prefix.replace('|E|',M(O('|')+V('E')+O('|'))).replace('|I|',M(O('|')+V('I')+O('|')));return prefix+M(N(range[2])+O('–')+N(range[3])+'<mspace width=".2em"/>'+unitNodes(range[4]))+esc(range[5]);}
 const match=new RegExp('('+numPattern+')\\s*('+unitNames+')(?![\\p{L}\\d/])','gu');let found=false,last=0,body='';
 for(const a of t.matchAll(match)){found=true;body+=esc(t.slice(last,a.index))+M(N(a[1])+'<mspace width=".2em"/>'+unitNodes(a[2]));last=a.index+a[0].length;}
 return found?body+esc(t.slice(last)):null;
}
function convertMarkup(markup,w,h,opts={}){
 return markup.replace(/<text\b([^>]*)>([^<]*)<\/text>/g,(all,at,t)=>{
  const attr=k=>new RegExp('(?:^|\\s)'+k+'="([^"]+)"').exec(at)?.[1];
  let x=+attr('x'),y=+attr('y'),size=+(attr('font-size')||16),color=attr('fill')||'#315967',anchor=attr('text-anchor')||'start',weight=attr('font-weight')||650;
  if((t==='0'&&/white|#fff(?:fff)?$/i.test(color))||!Number.isFinite(x)||!Number.isFinite(y))return all;
  const body=physical(t);if(!body)return all;
  if(opts.mixed&&['120 Ω','240 Ω'].includes(t)){x=t==='120 Ω'?390:515;y=185;}
  if(opts.resistor&&/^R = [35],0 Ω$/.test(t))y=279;
  const max=anchor==='middle'?2*Math.min(x,w-x):anchor==='end'?x:w-x;
  const width=Math.min(max,Math.max(26,Math.ceil(t.length*size*.75+10)));
  const height=Math.min(h-Math.max(0,y-size-2),body.includes('<mfrac>')?Math.ceil(size*2.35):Math.ceil(size*1.7));
  if(width<=0||height<=0)return all;
  return label(x,y,width,height,body,t,size,color,anchor,weight);
 });
}

/* Exact reviewed model prose, not a general-purpose mathematical parser.
   Used only on the chapter's own fixed captions and control labels. */
function modelProse(t){
 const expressions={
  '0–45 kJ':N(0)+O('–')+Q(45,'kJ'),'0–12 V':N(0)+O('–')+Q(12,'V'),
  '20 SVG-enheter per kN/C':N(20)+'<mspace width=".2em"/>'+el('mtext','SVG-enheter per ')+frac(U('kN'),U('C')),
  '2 SVG-enheter per µN':N(2)+'<mspace width=".2em"/>'+el('mtext','SVG-enheter per ')+U('µN'),
  '0–11 kN/C':N(0)+O('–')+N(11)+'<mspace width=".2em"/>'+frac(U('kN'),U('C')),
  '0–10 kV/m':N(0)+O('–')+N(10)+'<mspace width=".2em"/>'+frac(U('kV'),U('m')),
  '3,5 SVG-enheter per cm':N('3,5')+'<mspace width=".2em"/>'+el('mtext','SVG-enheter per ')+U('cm'),
  '50 SVG-enheter per cm':N(50)+'<mspace width=".2em"/>'+el('mtext','SVG-enheter per ')+U('cm'),
  '18 SVG-enheter/m':frac(N(18)+el('mtext',' SVG-enheter'),U('m')),
  '30 SVG-enheter/mm':frac(N(30)+el('mtext',' SVG-enheter'),U('mm')),
  '30·d':N(30)+O('·')+V('d'),'∝d²':O('∝')+pow(V('d'),N(2)),
  '0–12 Ω':N(0)+O('–')+Q(12,'Ω'),
  'I 0–5 A':V('I')+'<mspace width=".2em"/>'+N(0)+O('–')+Q(5,'A'),
  'Q 0–300 C':V('Q')+'<mspace width=".2em"/>'+N(0)+O('–')+Q(300,'C'),
  'E 0–7000 J':V('E')+'<mspace width=".2em"/>'+N(0)+O('–')+Q(7000,'J'),
  '100 V':Q(100,'V'),'−8 till +12 V':N('−8')+el('mtext',' till ')+Q('+12','V'),
  '0–8 A':N(0)+O('–')+Q(8,'A'),'¼':frac(N(1),N(4)),
  '2 A':Q(2,'A'),'8 A':Q(8,'A'),'2 Ω':Q(2,'Ω'),
  '6 V':Q(6,'V'),'x/d':frac(V('x'),V('d')),
  'E-pil':V('E'),'F-pil':V('F')
 };
 // Longest match first; preserve the literal hyphen outside arrow-variable math.
 const keys=Object.keys(expressions).sort((a,b)=>b.length-a.length);
 let result='',i=0;
 while(i<t.length){
  const k=keys.find(k=>t.startsWith(k,i)&&(i===0||!/[\p{L}\d]/u.test(t[i-1]))&&(!t[i+k.length]||!/[\p{L}\d]/u.test(t[i+k.length])));
  if(k){result+=M(expressions[k])+(k.endsWith('-pil')?'-pil':'');i+=k.length;}
  else{result+=esc(t[i++]);}
 }
 return result;
}
function controlLabel(t){
 const labels={'Ems ℰ':['Ems ',V('ℰ')],'Inre resistans r':['Inre resistans ',V('r')],'Yttre resistans R':['Yttre resistans ',V('R')],
 'Spänning U':['Spänning ',V('U')],'Resistans R':['Resistans ',V('R')],'Tid t':['Tid ',V('t')],'Längd l':['Längd ',V('l')],'Diameter d':['Diameter ',V('d')],
 'Batterispänning U':['Batterispänning ',V('U')],'Resistans R₁':['Resistans ',sub('R',1)],'Resistans R₂':['Resistans ',sub('R',2)]};
 if(t==='6 V-batteriets orientering')return M(Q(6,'V'))+'-batteriets orientering';
 return Object.hasOwn(labels,t)?esc(labels[t][0])+M(labels[t][1]):esc(t);
}

window.Fy1ElectricMath={V,O,N,U,Q,M,sub,frac,pow,label,physical,convertMarkup,quantityNodes,modelProse,controlLabel};
})();