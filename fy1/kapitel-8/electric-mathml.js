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
 const top=y-size-(h>size*1.7?8:2);
 const alignment=anchor==='middle'?'center':anchor==='end'?'right':'left';
 return '<foreignObject data-physics-label="'+esc(original)+'" data-anchor-x="'+x+'" data-baseline="'+y+'" font-size="'+size+'" x="'+left+'" y="'+top+'" width="'+w+'" height="'+h+'" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:'+color+';font:'+weight+' '+size+'px system-ui;line-height:1.13;text-align:'+alignment+';white-space:nowrap">'+body+'</div></foreignObject>';
}
window.Fy1ElectricMath={V,O,N,U,Q,M,sub,frac,pow,label};
})();