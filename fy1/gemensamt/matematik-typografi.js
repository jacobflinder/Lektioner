/* Typografisk matematik: native MathML, ingen extern tjänst och inga elevdata. */
(function fy1MathTypography(){
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
const enabled=new Set(['coulombs-lag','elektriska-kretsar','serie-parallell','effekt','elektriska-falt','potential']);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const superscript={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'−','⁺':'+'};
const subscript={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ₑ':'e','ᵣ':'r','ₛ':'s','ₜ':'t','ₒ':'o','ᵢ':'i','ₓ':'x','ₐ':'a','ᵦ':'b','ₕ':'h','ₖ':'k','ₗ':'l','ₘ':'m','ₙ':'n','ₚ':'p','ᵤ':'u','ᵥ':'v','ᵧ':'y'};
const units=new Set(['kW','kJ','h','A','V','C','Ω','N','J','W','s','m','mm','cm','nm','kg','Ah','nC','µN','kN','mA','fN','eV','ns','kV','N/C','kN/C','kV/m','V/m','m/s','m/s²']);
const element=(tag,inner)=>'<'+tag+'>'+inner+'</'+tag+'>';
function splitOutside(s,operators){
 let level=0,out=[],last=0;
 for(let i=0;i<s.length;i++){
    if(s[i]==='(')level++;else if(s[i]===')')level--;
    else if(level===0&&operators.includes(s[i])){out.push(s.slice(last,i),s[i]);last=i+1;}
 }
 out.push(s.slice(last));return out;
}
function scriptToken(n){
 if(/^\d+$/.test(n))return element('mn',esc(n));
 const signed=/^([−+-])(\d+)$/.exec(n);
 if(signed)return element('mrow',element('mo',esc(signed[1]))+element('mn',esc(signed[2])));
 return element('mtext',esc(n));
}
function atomic(src){
 const chunks=src.match(/\d+(?:[,.]\d+)?(?:[ \u00a0\u202f]\d{3})*|[₀-₉ₑᵣₛₜₒᵢₓₐᵦₕₖₗₘₙₚᵤᵥᵧ]+(?:,[₀-₉ₑᵣₛₜₒᵢₓₐᵦₕₖₗₘₙₚᵤᵥᵧ]+)*|_[A-Za-z0-9]+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+|[A-Za-zÅÄÖåäöℰµΩρπΔ]+|\s+|./gu)||[];
 const parts=[];let prev='start';
 for(const c of chunks){
   if(/^\s+$/.test(c)){prev='space';continue;}
   if(/^\d/.test(c)){parts.push(element('mn',esc(c.trim())));prev='number';continue;}
   if(/^[₀-₉ₑᵣₛₜₒᵢₓₐᵦₕₖₗₘₙₚᵤᵥᵧ]+(?:,[₀-₉ₑᵣₛₜₒᵢₓₐᵦₕₖₗₘₙₚᵤᵥᵧ]+)*$/.test(c)){const n=[...c].map(x=>subscript[x]||x).join('');if(parts.length)parts[parts.length-1]=element('msub',parts[parts.length-1]+scriptToken(n));else parts.push(element('mn',esc(n)));prev='sub';continue;}
   if(/^_[A-Za-z0-9]+$/.test(c)){const n=c.slice(1);if(parts.length)parts[parts.length-1]=element('msub',parts[parts.length-1]+element('mtext',esc(n)));else parts.push(element('mtext',esc(n)));prev='sub';continue;}
   if(/^[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+$/.test(c)){const n=[...c].map(x=>superscript[x]||x).join('');if(parts.length)parts[parts.length-1]=element('msup',parts[parts.length-1]+scriptToken(n));else parts.push(element('mn',esc(n)));prev='sup';continue;}
   if(/^[A-Za-zÅÄÖåäöℰµΩρπΔ]+$/.test(c)){
     if(units.has(c)&&['number','sup','space'].includes(prev)){parts.push('<mspace width="0.17em"/>'+element('mtext',esc(c)));prev='unit';continue;}
     if(c.length>3){parts.push(element('mtext',esc(c)));prev='word';continue;}
     for(const ch of [...c])parts.push(element('mi',esc(ch)));
     prev='symbol';continue;
   }
   parts.push(element('mo',esc(c)));prev='operator';
 }
 return parts.join('');
}
// Compound SI units: upright symbols, structural powers and quotients.
const up=s=>'<mi mathvariant="normal">'+esc(s)+'</mi>';
const sq=s=>element('msup',up(s)+element('mn','2'));
const ratio=(a,b)=>element('mfrac',element('mrow',a)+element('mrow',b));
const compoundUnits={
 'N·m²/C²':ratio(up('N')+element('mo','·')+sq('m'),sq('C')),
 'Ω·mm²/m':ratio(up('Ω')+element('mo','·')+sq('mm'),up('m')),
 'C/s':ratio(up('C'),up('s')),'J/C':ratio(up('J'),up('C')),'J/s':ratio(up('J'),up('s')),
 'kV/m':ratio(up('kV'),up('m')),'kN/C':ratio(up('kN'),up('C')),
 'N/C':ratio(up('N'),up('C')),'V/m':ratio(up('V'),up('m')),
 'm/s²':ratio(up('m'),sq('s')),'m/s':ratio(up('m'),up('s')),
 'mm²':sq('mm'),'m²':sq('m'),'cm²':sq('cm')
};

// Exact self-test expressions retain the original notation and verbal factors.
const mi=s=>element('mi',esc(s)),mo=s=>element('mo',esc(s)),mn=s=>element('mn',esc(s)),mt=s=>element('mtext',esc(s)),row=s=>element('mrow',s),abs=s=>row(mo('|')+mi(s)+mo('|'));
const fixedExpressions={
 // Kirchhoff: keep the complete current equation and its original direction labels together.
 '0,50 A in = 0,20 A ut + 0,30 A ut':row(mn('0,50')+'<mspace width=".2em"/>'+mt('A in')+mo('=')+mn('0,20')+'<mspace width=".2em"/>'+mt('A ut')+mo('+')+mn('0,30')+'<mspace width=".2em"/>'+mt('A ut')),
 'F₂/F₁ = (ny/gammal laddningsprodukt) · (gammalt/nytt avstånd)²':row(ratio(element('msub',mi('F')+mn('2')),element('msub',mi('F')+mn('1')))+mo('=')+mo('(')+ratio(mt('ny'),mt('gammal laddningsprodukt'))+mo(')')+mo('·')+element('msup',row(mo('(')+ratio(mt('gammalt'),mt('nytt avstånd'))+mo(')'))+mn('2'))),
 'N = |Q|/e':row(mi('N')+mo('=')+ratio(abs('Q'),mi('e'))),
 '|E| = U/d':row(abs('E')+mo('=')+ratio(mi('U'),mi('d'))),
 '|F| = e|E|':row(abs('F')+mo('=')+mi('e')+abs('E')),
 'a = |F|/m':row(mi('a')+mo('=')+ratio(abs('F'),mi('m'))),
 '|E|':abs('E'),'|F|':abs('F'),
 'ΔK = eU':row(mi('Δ')+mi('K')+mo('=')+mi('e')+mi('U')),
 'eU':row(mi('e')+mi('U')),
 'J/s':compoundUnits['J/s']
};
function layout(text){
 const s=text.trim();if(!s)return '';
 if(Object.hasOwn(fixedExpressions,s))return fixedExpressions[s];
 if(Object.hasOwn(compoundUnits,s))return compoundUnits[s];
 const range=/^(\d+(?:,\d+)?)–(\d+(?:,\d+)?) (kJ|V|A|Ω)$/.exec(s);
 if(range)return element('mrow',element('mn',range[1])+element('mo','–')+element('mn',range[2])+'<mspace width=".2em"/>'+up(range[3]));
 if(s[0]==='√')return element('msqrt',layout(s.slice(1)));
 // Compound units are upright unit text, not italic mathematical variables.
 const quantity=/^([+−-]?\d+(?:[,.]\d+)?(?:[ \u00a0\u202f]\d{3})*(?:\s*·\s*10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?)\s+(N·m²\/C²|Ω·mm²\/m|C\/s|J\/C|kN\/C|kV\/m|N\/C|V\/m|m\/s²|m\/s|eV|fN|ns|kV|µN|nC|kg|kN|kW|kJ|Ah|mm²|mm|cm|nm|[kµmn]?A|V|C|Ω|N|J|W|s|h|m)$/.exec(s);
 if(quantity)return element('mrow',layout(quantity[1])+'<mspace width="0.2em"/>'+(compoundUnits[quantity[2]]||element('mtext',esc(quantity[2]))));
 // A product such as π(d/2)² keeps the exponent attached to the parentheses.
 if(/^[πρ]\(/u.test(s))return element('mrow',element('mi',esc(s[0]))+layout(s.slice(1)));
 if(s[0]==='('){
   let level=0,end=-1;
   for(let i=0;i<s.length;i++){if(s[i]==='(')level++;if(s[i]===')'){level--;if(level===0){end=i;break;}}}
   if(end>0&&s[end+1]==='(')return row(layout(s.slice(0,end+1))+layout(s.slice(end+1)));
   if(end===s.length-1)return element('mrow',element('mo','(')+layout(s.slice(1,-1))+element('mo',')'));
   if(end>0&&/^[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+$/.test(s.slice(end+1))){
      return element('msup',element('mrow',element('mo','(')+layout(s.slice(1,end))+element('mo',')'))+element('mn',[...s.slice(end+1)].map(c=>superscript[c]).join('')));
   }
 }
 // Attach a power to the whole parenthesized factor, not only to its closing bracket.
 const grouped=/^(.+?)(\([^()]*\)[⁰¹²³⁴⁵⁶⁷⁸⁹]+)(.*)$/.exec(s);
 if(grouped && !/[=≈∝+−·×/]/.test(grouped[1])) return element('mrow',layout(grouped[1])+layout(grouped[2])+layout(grouped[3]));
 for(const ops of [['=','≈','∝'],['+','−'],['·','×'],['/']]){
   const parts=splitOutside(s,ops);if(parts.length===1)continue;
   if(ops[0]==='/'){
     const at=parts.indexOf('/');
     if(at>=0)return element('mfrac',element('mrow',layout(parts.slice(0,at).join('')))+element('mrow',layout(parts.slice(at+1).join(''))));
   }
   return element('mrow',parts.map((p,i)=>i%2?element('mo',esc(p)):layout(p)).join(''));
 }
 return element('mrow',atomic(s));
}
function mathHTML(text){return '<math xmlns="'+NS+'" class="fy1-typeset" display="inline"><semantics>'+layout(text)+'<annotation encoding="text/plain">'+esc(text)+'</annotation></semantics></math>';}
const atom=String.raw`(?:√[A-Za-zℰρπµΩ]+|[πρ]\([^()]{1,82}\)[⁰¹²³⁴⁵⁶⁷⁸⁹]*|\([^()]{1,82}\)[⁰¹²³⁴⁵⁶⁷⁸⁹]*|\d+(?:[,.]\d+)?(?:[ \u00a0\u202f]\d{3})*(?:\s*·\s*10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?\s+(?:N·m²/C²|Ω·mm²/m|(?:m|mm|cm)/s²|C/s|J/C|kg|Ah|mm²|nC|µN|kN|kW|kJ|mm|cm|nm|[kµmn]?A|V|C|Ω|N|J|W|s|h|m)(?![\p{L}])|\d+(?:[,.]\d+)?(?:[ \u00a0\u202f]\d{3})*[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*[A-Za-zℰρπµΩ][A-Za-zℰρπµΩ₀-₉ₑᵣₛₜₒᵢₓₐᵦₕₖₗₘₙₚᵤᵥᵧ⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*(?:,[₀-₉ₑᵣₛₜₒᵢₓₐᵦₕₖₗₘₙₚᵤᵥᵧ]+)?(?:_[A-Za-z0-9]+)?|\d+(?:[,.]\d+)?(?:[ \u00a0\u202f]\d{3})*[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*|[A-Za-zℰρπµΩ][A-Za-zℰρπµΩ₀-₉ₑᵣₛₜₒᵢₓₐᵦₕₖₗₘₙₚᵤᵥᵧ⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*(?:,[₀-₉ₑᵣₛₜₒᵢₓₐᵦₕₖₗₘₙₚᵤᵥᵧ]+)?(?:_[A-Za-z0-9]+)?)`;
const term=String.raw`[+−-]?${atom}(?:\s*[+−·×/-]\s*${atom}|\([^()]{1,82}\)[⁰¹²³⁴⁵⁶⁷⁸⁹]*)*`;
const unit=String.raw`(?:\s+(?:N·m²/C²|Ω·mm²/m|C/s|J/C|kV/m|kN/C|N/C|V/m|m/s²|m/s|(?:mm|cm|m)/s²|(?:kg|Ah|mm²|nC|µN|kN|kW|kJ|fN|eV|ns|kV|mm|cm|nm|[kµmn]?A|V|C|Ω|N|J|W|s|h|m)(?![\p{L}])))?`;
const equation=new RegExp(String.raw`(?<![\p{L}\p{N}₀-₉])${term}${unit}(?:\s*(?:=|≈|∝)\s*${term}${unit})+`,'gu');
const incompleteEquation=new RegExp(String.raw`(?<![\p{L}\p{N}₀-₉])${term}${unit}(?:\s*=\s*${term}${unit})+\s*=\s*$`,'gu');
const fractions=/(?<![\p{L}\p{N}])(?:\|Q₁Q₂\|\/r²|F₀\/4|R\/4|[23]\/[24]|N·m²\/C²)/gu;
const quantities=/(?<![\p{L}\p{N}₀-₉])[+−-]?\d+(?:[,.]\d+)?(?:[ \u00a0\u202f]\d{3})*(?:\s*·\s*10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?\s*(?:C\/s|J\/C|kV\/m|kN\/C|N\/C|V\/m|m\/s²|m\/s|kg|Ah|mm²|nC|µN|kN|kW|kJ|fN|eV|ns|kV|mm|cm|nm|[kµmn]?A|V|C|Ω|N|J|W|s|h|m)(?![\p{L}])/gu;
// Del 9: explicit reviewed tokens that the equation/quantity matcher misses.
// A/B/C/D and V/A meter identifiers are not guessed. I is also the Swedish
// preposition and requires a reviewed context.
const reviewedIndexed=['0–45 kJ','F₀','F₁','F₂','q₀','q₁','q₂','E₁','E₂','Eₓ','Fₓ','mₑ','R₁','R₂','I₁','I₂','I₃','U₁','U₂','Rₑᵣₛ','R_ers','Pₜₒₜ','Uₐᵦ','Vₐ','Vᵦ','V_A','V_B','V_C','V_D','U_AB','U_BC','+2q₀','−2q₀','+q₀','−q₀','+Q','−2Q','+2Q','−Q','2r','3r','2R','4R','r²','I²','d²','U/d','U/R','Q/e','F/m','R/4','−qU','RI','rI','qE','Ne','It','1/4','1/2','2/4','3/4','2/(2²)','¼'];
const quoted=s=>s.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&');
const explicitToken=new RegExp('(?<![\\p{L}\\p{N}_])(?:'+reviewedIndexed.sort((a,b)=>b.length-a.length).map(quoted).join('|')+')(?![\\p{L}\\p{N}_])','gu');
const isolated=/(?<![\p{L}\p{N}_])(?:E|F|Q|U|R|N|P|V|I|q|e|r|d|l|t|k|x|a|ρ|ℰ)(?![\p{L}\p{N}_])/gu;
function reviewedMath(text,found){
 for(const m of text.matchAll(explicitToken))found.push({from:m.index,to:m.index+m[0].length,value:m[0]==='¼'?'1/4':m[0],kind:'reviewed'});
 const slug=typeof document==='undefined'?'effekt':document.body.dataset.fy1Lesson;
 for(const m of text.matchAll(isolated)){
  const s=m[0],before=text.slice(0,m.index),after=text.slice(m.index+s.length);
  if(s==='I'&&!/(?:\b(?:beräkna|bestäm|med|och|ut|större|lägre|strömmen|av|genom|samma|oförändrad|på|stationär|dubbelt|fördubblas|ändrad)\s*)$/i.test(before)&&!/^\s*(?:är|lika|ökar|fördubblas|och|om|genom|före|efter|ändras|minskar|hör|kan)\b/i.test(after)&&text.trim()!=='I')continue;
  if(s==='P'&&slug!=='effekt')continue;
  if(s==='V'&&!(slug==='potential'&&/(?:potential|bestäm|beräkna)\s*$/i.test(before)))continue;
  if(s==='a'&&!/(?:\boch|\bberäkna|\baccelerationen|\bberäkning av)\s*$/i.test(before)&&!/^\s*\(accelerationen\)/i.test(after))continue;
  found.push({from:m.index,to:m.index+s.length,value:s,kind:'reviewed'});
 }
}

function findMath(text){
 const found=[];
 for(const [re,kind] of [[incompleteEquation,'incomplete'],[equation,'equation'],[fractions,'fraction'],[quantities,'quantity']]){
    re.lastIndex=0;let match;while((match=re.exec(text))){
      if(kind==='equation'||kind==='incomplete'){
       const lhs=match[0].split(/[=≈∝]/)[0].trim();
       if(!/^(?:\([+−-]?\d|[+−(-]?\d|[A-Zℰρπ]|[a-z])/.test(lhs))continue;
       if(/^[a-z]{2,}$/u.test(lhs))continue;
      }
      found.push({from:match.index,to:match.index+match[0].length,value:match[0],kind});
    }
 }
 reviewedMath(text,found);
 for(const value of Object.keys(fixedExpressions)){
   const re=new RegExp('(?<![\\p{L}\\p{N}_])'+quoted(value)+'(?![\\p{L}\\p{N}_])','gu');
   for(const m of text.matchAll(re))found.push({from:m.index,to:m.index+value.length,value,kind:'fixed'});
 }
 const ranks={fixed:-1,incomplete:0,equation:1,fraction:2,quantity:3,reviewed:4};
 found.sort((a,b)=>a.from-b.from||ranks[a.kind]-ranks[b.kind]||b.to-a.to);
 let end=0;return found.filter(x=>{if(x.from<end)return false;end=x.to;return true;});
}
if(typeof document==='undefined')return {layout,mathHTML,findMath};
if(!enabled.has(document.body?.dataset.fy1Lesson))return;
function normalizeCompoundUnits(node){
 if(node.nodeType!==1||!node.isConnected)return;
 const candidates=node.matches('mtext')?[node]:[...node.querySelectorAll('math mtext')];
 for(const x of candidates){
  if(x.closest('svg')||!x.closest('#stage,#fy1-traning-dialog'))continue;
  const unit=x.textContent.trim();if(!Object.hasOwn(compoundUnits,unit))continue;
  const repl=document.createElementNS(NS,'mrow');repl.innerHTML=compoundUnits[unit];x.replaceWith(repl);
 }
}

function typeset(node){
 if(!node?.isConnected)return;
 if(node.nodeType===3){
   const parent=node.parentElement;
   if(!parent||parent.closest('math,svg,script,style,textarea,code,select,option,input,[contenteditable]')||!parent.closest('#stage,#fy1-traning-dialog'))return;
   const value=node.nodeValue||'',pieces=findMath(value);if(!pieces.length)return;
   const fragment=document.createDocumentFragment();let offset=0;
   for(const part of pieces){
      if(part.from>offset)fragment.append(document.createTextNode(value.slice(offset,part.from)));
      const template=document.createElement('template');template.innerHTML=part.kind==='reviewed'?'<math xmlns="'+NS+'" class="fy1-typeset" display="inline">'+layout(part.value)+'</math>':mathHTML(part.value);
      fragment.append(template.content);offset=part.to;
   }
   if(offset<value.length)fragment.append(document.createTextNode(value.slice(offset)));
   node.replaceWith(fragment);return;
 }
 if(node.nodeType!==1&&node.nodeType!==11)return;
 if(node.nodeType===1)normalizeCompoundUnits(node);
 if(node.nodeType===1&&node.matches('math,svg,script,style,textarea,code,select,option,input,[contenteditable]'))return;
 const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT),textNodes=[];
 while(walker.nextNode())textNodes.push(walker.currentNode);
 textNodes.forEach(typeset);
}
typeset(document.querySelector('#stage'));
typeset(document.querySelector('#fy1-traning-dialog'));
new MutationObserver(records=>{
 const added=new Set();
 for(const record of records){
   if(record.type==='characterData')added.add(record.target);
   else for(const node of record.addedNodes)added.add(node);
 }
 for(const item of added)typeset(item);
}).observe(document.body,{childList:true,subtree:true,characterData:true});
window.Fy1MathTypography={typeset};
})();
