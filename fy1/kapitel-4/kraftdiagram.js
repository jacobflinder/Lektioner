(() => {
  'use strict';
  const colors = { force: '#08788b', opposing: '#ad531c', resultant: '#314b88' };
  const rect = (x, y, width, height, attributes = '') =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" ${attributes}/>`;

  function forceDiagram({ id, title, vectors, origin = [198, 111], extra = '', backdrop = '', height = 220 }) {
    const arrow = (kind, color) => `<marker id="${id}-${kind}" viewBox="0 0 9 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L9 5 0 10Z" fill="${color}"/></marker>`;
    return `<svg viewBox="0 0 396 ${height}" role="img" aria-labelledby="${id}-title">
      <title id="${id}-title">${title}</title>
      <defs>${Object.entries(colors).map(([kind, color]) => arrow(kind, color)).join('')}</defs>
      ${backdrop}
      <circle cx="${origin[0]}" cy="${origin[1]}" r="5" fill="#173b48"/>
      ${vectors.map(({ from = origin, to, label, at, kind = 'force', hidden = false, name }) => {
        const color = colors[kind];
        return `<g ${name ? `id="${id}-${name}"` : ''} ${hidden ? 'hidden="hidden"' : ''}>
          <line x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}" stroke="${color}" stroke-width="3" marker-end="url(#${id}-${kind})"/>
          <text x="${at[0]}" y="${at[1]}" fill="${color}" font-family="system-ui" font-size="16" font-weight="650">${label}</text>
        </g>`;
      }).join('')}
      ${extra}
    </svg>`;
  }


  // The expressions in this list are the remaining, explicitly reviewed chapter-4 notation.
  // Generate native MathML while preparing the lesson data, not by guessing at equations in the DOM.
  const motion=window.Fy1Motion;
  const {n,v,u,o,f,sub,p,quantity:q,inline}=motion;
  const F=v('F'), m=v('m'), a=v('a'), g=v('g'), mu=v('μ'), alpha=v('α');
  const Fg=sub(F,'g'), Fn=sub(F,'n'), FN=sub(F,'N'), Ffr=sub(F,'fr'), Fres=sub(F,'res'), Fs=sub(F,'s');
  const Fx=sub(F,'x'), Fy=sub(F,'y'), mva=sub(m,'va'), mvi=sub(m,'vi');
  const N=u('N'), kg=u('kg'), metre=u('m'), sec=u('s'), cm=u('cm'), kN=u('kN');
  const units={'N':N,'kN':kN,'kg':kg,'g':u('g'),'m':metre,'cm':cm,'s':sec,'m/s':motion.speed,'m/s²':motion.acceleration,'N/kg':f(N,kg),'N/m':f(N,metre),'Nm':u('Nm')};
  const num=s=>/^[−+]/.test(String(s))?o(String(s)[0])+n(String(s).slice(1)):n(s);
  const qty=(s,unit)=>unit==='°'?num(s)+o('°'):num(s)+'<mspace width=".24em"/>'+units[unit];
  const eq=(...xs)=>xs.join(o('='));
  const mul=(...xs)=>xs.join(o('·'));
  const dL=o('Δ')+v('l'), dV=o('Δ')+v('v'), dT=o('Δ')+v('t');
  const explicit=[
    ['Ffr = μFN',eq(Ffr,mu+FN)],['μ = 0,12',eq(mu,n('0,12'))],
    ['Fg = mg',eq(Fg,m+g)],['g ≈ 9,82 m/s²',g+o('≈')+qty('9,82','m/s²')],
    ['90 − 40 = 50 N',eq(n(90)+o('−')+n(40),qty(50,'N'))],
    ['50 + 80 = 130 kg',eq(n(50)+o('+')+n(80),qty(130,'kg'))],
    ['Fₙ + 20 N − 30 N = 0',eq(Fn+o('+')+qty(20,'N')+o('−')+qty(30,'N'),n(0))],
    ['mg sin 30° ≈ 0,49 N',m+g+u('sin')+qty(30,'°')+o('≈')+qty('0,49','N')],
    ['mg cos 30°',m+g+u('cos')+qty(30,'°')],
    ['(2,0 s; 5,0 m/s)',o('(')+qty('2,0','s')+o(';')+qty('5,0','m/s')+o(')')],
    ['(6,0 s; 15,0 m/s)',o('(')+qty('6,0','s')+o(';')+qty('15,0','m/s')+o(')')],
    ['ΣF = 0',eq(o('Σ')+F,n(0))],['ΣM = 0',eq(o('Σ')+v('M'),n(0))],
    ['m₁ = 0,300 kg',eq(sub(m,'1'),qty('0,300','kg'))],['m₂ = 0,100 kg',eq(sub(m,'2'),qty('0,100','kg'))],
    ['mᵥₐ = 0,250 kg',eq(mva,qty('0,250','kg'))],['mᵥᵢ = 0,050 kg',eq(mvi,qty('0,050','kg'))],
    ['m₂ &gt; m₁',sub(m,'2')+o('&gt;')+sub(m,'1')],
    ['g = 9,82 N/kg',eq(g,qty('9,82','N/kg'))],['g ≈ 1,6 N/kg',g+o('≈')+qty('1,6','N/kg')],
    ['Fₓ = 5 N',eq(Fx,qty(5,'N'))],['F = 10 N',eq(F,qty(10,'N'))],
    ['F sin α',F+u('sin')+alpha],['sin α',u('sin')+alpha],['cos α',u('cos')+alpha],['Δv/Δt',f(dV,dT)],['v/t',f(v('v'),v('t'))],
    ['Fₖ→ᵣ',sub(F,'k→r')],['Fᵣ→ₖ',sub(F,'r→k')],
    ['Fᵣₑₛ',Fres],['Fₙ',Fn],['Fₓ',Fx],['Fᵧ',Fy],['Fₛ',Fs],
    ['F₁',sub(F,'1')],['F₂',sub(F,'2')],['m₁',sub(m,'1')],['m₂',sub(m,'2')],
    ['mᵥₐ',mva],['mᵥᵢ',mvi],['Δl',dL],['Δv',dV],['Δt',dT]
  ];
  function formatText(text,figure=false) {
    const held=[];
    const stash=x=>{held.push(inline(x));return '\uE000'+(held.length-1)+'\uE001';};
    text=text.replace(/^(a|Fᵣₑₛ|k) = ([−+]?\d+(?:,\d+)?) (m\/s²|N\/m|N)$/,(_,symbol,value,unit)=>stash(eq(symbol==='a'?a:symbol==='k'?v('k'):Fres,qty(value,unit))));
    for(const [literal,expression] of explicit) text=text.replaceAll(literal,()=>stash(expression));
    // The remaining numeric quantities have unambiguous units in the reviewed prose.
    text=text.replace(/(?<![\p{L}\d,])([−+]?(?:\d{1,3}(?: \d{3})+|\d+)(?:,\d+)?)(?:–(\d+(?:,\d+)?))?\s?(m\/s²|m\/s|N\/kg|N\/m|kN|kg|cm|Nm|N|m|g|s|°)(?![\p{L}\d])/gu,(_,x,y,unit)=>stash(y?num(x)+o('–')+qty(y,unit):qty(x,unit)));
    const words=[
      ['Skriv g med enhet','Skriv '+stash(g)+' med enhet'],
      ['och g med enhet','och '+stash(g)+' med enhet'],
      ['Ange också a och','Ange också '+stash(a)+' och'],
      ['koefficienten för t.','koefficienten för '+stash(v('t'))+'.'],
      ['samma F i varje','samma '+stash(F)+' i varje'],
      ['kring O är','kring '+stash(v('O'))+' är'],
      ['Vinkeln α','Vinkeln '+stash(alpha)]
    ];
    for(const [literal,replacement] of words)text=text.replaceAll(literal,replacement);
    // Remaining isolated variable symbols have been reviewed in the actual chapter prose.
    text=text.replace(/(?<![\p{L}\d])(?:μ|α)(?![\p{L}\d])/gu,s=>stash(v(s)));
    const variables=[
      ['tyngdkraften mg','tyngdkraften '+stash(m+g)],['värdet på g','värdet på '+stash(g)],
      ['fjäderkonstanten k','fjäderkonstanten '+stash(v('k'))],['totala kraft F','totala kraft '+stash(F)],
      ['r är avståndet',stash(v('r'))+' är avståndet'],['där M är','där '+stash(v('M'))+' är'],
      ['Vid ytan är r','Vid ytan är '+stash(v('r'))],['radie R','radie '+stash(v('R'))],
      ['lös ut g','lös ut '+stash(g)],['Jämför g i','Jämför '+stash(g)+' i'],
      ['så stort g','så stort '+stash(g)],['bestämma g vid','bestämma '+stash(g)+' vid'],
      ['massa M','massa '+stash(v('M'))],['massa m','massa '+stash(m)],
      ['Förkorta g.','Förkorta '+stash(g)+'.'],['momentarmen l','momentarmen '+stash(v('l'))],['Momentarmen l','Momentarmen '+stash(v('l'))],
      ['från O till','från '+stash(v('O'))+' till'],['genom O','genom '+stash(v('O'))],
      ['är r.','är '+stash(v('r'))+'.'],['använda r som','använda '+stash(v('r'))+' som'],
      ['koefficienten framför t','koefficienten framför '+stash(v('t'))],
      ['värde på v och t','värde på '+stash(v('v'))+' och '+stash(v('t'))],
      ['värden på a med','värden på '+stash(a)+' med'],
      ['markera x längs','markera '+stash(v('x'))+' längs'],['Rita in x längs','Rita in '+stash(v('x'))+' längs'],
      ['och y vinkelrätt','och '+stash(v('y'))+' vinkelrätt'],
      ['newton (N)','newton ('+stash(N)+')'],['i kg','i '+stash(kg)],['mäts i N','mäts i '+stash(N)],['moment i Nm','moment i '+stash(u('Nm'))]
    ];
    for(const [literal,replacement] of variables)text=text.replaceAll(literal,replacement);
    if(figure){
      const simple={'Fg':Fg,'FN':FN,'mg':m+g,'F':F,'a':a,'v':v('v'),'m':metre,'cm':cm,'l':v('l'),'r':v('r'),'R':v('R'),'2R':n(2)+v('R'),'α':alpha,'x':v('x'),'y':v('y'),'O':v('O'),'0':n(0),'1':n(1),'2':n(2),'3':n(3),'4':n(4),'0–3':n(0)+o('–')+n(3),'a (Kim)':a+o('(')+'<mtext>Kim</mtext>'+o(')'),'a (Robin)':a+o('(')+'<mtext>Robin</mtext>'+o(')')};
      if(simple[text])text=stash(simple[text]);
      text=text.replaceAll('Tyngdkraft Fg',()=> 'Tyngdkraft '+stash(Fg)).replaceAll('Normalkraft FN',()=> 'Normalkraft '+stash(FN)).replaceAll('a för flaket',()=>stash(a)+' för flaket').replaceAll('v utför',()=>stash(v('v'))+' utför');
    }
    return text.replace(/\uE000(\d+)\uE001/g,(_,i)=>held[+i]);
  }
  function svgLabel(x,y,label,{anchor='start',size=15,color='#173b48',id='',width=0,height=0}={}){
    const formatted=formatText(label,true);
    const hasFraction=formatted.includes('<mfrac>');
    const w=width||Math.max(22,Math.min(190,label.length*size*.61+12));
    const h=height||(hasFraction?36:Math.max(23,size*1.6));
    const shift=anchor==='middle'?w/2:anchor==='end'?w:0;
    const dy=hasFraction?Math.max(20,size*1.4):size+2;
    return '<foreignObject data-force-math-label="" data-label-shift="'+shift+'" data-label-dy="'+dy+'"'+(id?' id="'+id+'"':'')+' x="'+(x-shift)+'" y="'+Math.max(0,y-dy)+'" width="'+w+'" height="'+h+'" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:'+color+';font:'+size+'px system-ui;text-align:'+(anchor==='middle'?'center':anchor==='end'?'right':'left')+';line-height:1.15;white-space:nowrap">'+formatted+'</div></foreignObject>';
  }
  function formatSvg(svg){
    return svg.replace(/<text\b([^>]*)>([^<]*)<\/text>/g,(all,attrs,label)=>{
      if(!formatText(label,true).includes('<math'))return all;
      const attr=key=>attrs.match(new RegExp('\\b'+key+'="([^"]*)"'))?.[1];
      return svgLabel(Number(attr('x')||0),Number(attr('y')||0),label,{id:attr('id')||'',anchor:attr('text-anchor')||'start',size:Number(attr('font-size')||15),color:attr('fill')||'#173b48'});
    });
  }
  function formatHTML(html){
    return html.split(/(<math\b[\s\S]*?<\/math>|<svg\b[\s\S]*?<\/svg>|<select\b[\s\S]*?<\/select>|<[^>]*>)/gi).map(s=>{
      if(s.startsWith('<svg'))return formatSvg(s);
      // A native select only supports text. Its current value is also rendered semantically after setup.
      if(s.startsWith('<select'))return s;
      return s.startsWith('<')?s:formatText(s);
    }).join('');
  }
  function moveLabel(node,x,y){
    if(node.tagName.toLowerCase()==='foreignobject'){
      if(x!=null)node.setAttribute('x',x-Number(node.dataset.labelShift||0));
      if(y!=null)node.setAttribute('y',Math.max(0,y-Number(node.dataset.labelDy||0)));
    }else{
      if(x!=null)node.setAttribute('x',x);
      if(y!=null)node.setAttribute('y',y);
    }
  }
  function setLabel(node,label){
    if(node.tagName.toLowerCase()==='foreignobject'){
      node.querySelector('div').innerHTML=formatText(label,true);return;
    }
    const attrs={id:node.id,anchor:node.getAttribute('text-anchor')||'start',size:Number(node.getAttribute('font-size')||15),color:node.getAttribute('fill')||'#173b48',width:155};
    const markup=svgLabel(Number(node.getAttribute('x')||0),Number(node.getAttribute('y')||0),label,attrs);
    node.outerHTML=markup;
  }
  const labelSelector='text, foreignObject[data-force-math-label]';
  function decorateSelects(){
    for(const select of document.querySelectorAll('.chapter-model select')){
      const values=Array.from(select.options).map(option=>({option,original:option.textContent,math:formatText(option.textContent)}));
      if(!values.some(v=>v.math.includes('<math')))continue;
      const readout=document.createElement('span');
      readout.className='force-selected-value';
      readout.setAttribute('aria-hidden','true');
      readout.style.cssText='display:block;margin:.2rem 0;font-size:.95em';
      select.insertAdjacentElement('afterend',readout);
      const sync=()=>{readout.innerHTML=values[select.selectedIndex]?.math||'';};
      for(const {option,original} of values)option.textContent=original.replaceAll('N/m','newton per meter').replaceAll('kg','kilogram').replace(/(?<=\d)°/g,' grader').replace(/(?<=\d)\s*N\b/g,' newton').replace(/(?<=\d)\s*m\b/g,' meter').replace(/(?<=\d)\s*s\b/g,' sekunder').replace(/^k = /,'Fjäderkonstant ');
      select.addEventListener('change',sync);
      select.closest('.slide')?.addEventListener('lesson:reset',sync);
      sync();
    }
  }
  function publishForce(lesson){
    // Chapters 5–7 also consume Fy1Force; leave their content and publishing path untouched.
    if(lesson.chapter!=='Kapitel 4 · Kraft')return motion.publish(lesson);
    const fmt=p=>({...p,body:formatHTML(p.body||''),...(p.side?{side:formatHTML(p.side)}:{}),...(p.steps?{steps:p.steps.map(formatHTML)}:{})});
    motion.publish({...lesson,
      chapter:'Kapitel 4 · Kraft',
      goals:lesson.goals.map(g=>({...g,text:formatHTML(g.text),check:formatHTML(g.check),answer:formatHTML(g.answer)})),
      start:fmt(lesson.start),activity:lesson.activity.map(fmt),
      book:{...lesson.book,body:formatHTML(lesson.book.body),summary:lesson.book.summary.map(([i,s])=>[i,formatHTML(s)])},
      connect(){lesson.connect?.();decorateSelects();}
    });
  }

  window.Fy1Force = { ...window.Fy1Motion, diagram: forceDiagram, rect, publish:publishForce, labelSelector, moveLabel, setLabel, svgLabel };
})();
