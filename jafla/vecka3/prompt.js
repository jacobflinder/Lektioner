function promptMarkup(q){
 let text=q.prompt.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const inline=s=>M(s).replace('display="block"','display="inline"');
 text=text.replace(/sin v = (1\/2|√\(2\)\/2|√\(3\)\/2|0,35)|cos v = (−√\(3\)\/2|−√\(2\)\/2|−1\/2)/g,(_,s,c)=>{const formula=engine.preview(s||c).replace(/^<math[^>]*>|<\/math>$/g,'');return inline(I(s?'sin':'cos')+I('v')+O('=')+formula)});
 text=text.replace(/(\d+)° ≤ v ≤ (\d+)°/g,(_,a,b)=>inline(N(Number(a))+O('°')+O('≤')+I('v')+O('≤')+N(Number(b))+O('°')));
 text=text.replace('I = I₀ exp(−μx)',inline(I('I')+O('=')+S('I','0')+P(I('e'),O('−')+I('μ')+I('x'))));
 text=text.replace('T = ab sin C / 2',inline(I('T')+O('=')+F(I('a')+I('b')+I('sin')+I('C'),N(2))));
 return text;
}
