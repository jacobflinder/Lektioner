/* Chapter 7 only. Convert the reviewed thermal quantities and notation, not exercise numbers,
   dates, choice letters, ordinary prose or existing semantic equations. */
(() => {
  'use strict';
  const {n,v,o,u,f,p,sub,quantity,inline,publish:basePublish}=window.Fy1Force;
  const unitMap={'J/(kg·K)':f(u('J'),u('kg')+o('·')+u('K')),'kJ/(kg·K)':f(u('kJ'),u('kg')+o('·')+u('K')),
    'kg/m³':f(u('kg'),p(u('m'),n(3))),'m/s²':f(u('m'),p(u('s'),n(2))),'m²':p(u('m'),n(2)),
    'm³':p(u('m'),n(3)),'K/s':f(u('K'),u('s')),'J/kg':f(u('J'),u('kg')),
    'kJ/kg':f(u('kJ'),u('kg')),'rad/s':f(u('rad'),u('s'))};
  const unit=s=>unitMap[s]||u(s), number=s=>String(s).startsWith('−')?o('−')+n(String(s).slice(1)):String(s).startsWith('+')?o('+')+n(String(s).slice(1)):n(s);
  const Q=(s,units)=>inline(number(s)+'<mspace width=".24em"></mspace>'+unit(units));
  const M=inline, dT=o('Δ')+v('T');
  // The shared graph ends at x=390 in a 408-unit viewBox. Keep the final
  // tick centered at x=390, but give its foreignObject a 36-unit width.
  const fitGraph=plot=>{plot.svg=plot.svg.replace('data-graph-math="x-tick" x="370" y="198" width="40"','data-graph-math="x-tick" x="372" y="198" width="36"');return plot;};
  // Explicit formulas that occur in the five existing lessons; longer expressions first.
  const expressions={
    'E = cmΔT':v('E')+o('=')+v('c')+v('m')+dT,
    'cmΔT':v('c')+v('m')+dT,'P·t':v('P')+o('·')+v('t'),'ΔT':dT,
    'Tₛ':sub(v('T'),'s'),
    '18 °C → 26 °C':quantity(18,u('°C'))+o('→')+quantity(26,u('°C')),
    '−20 till 0 °C':null,'0 till 100 °C':null
  };
  const names=Object.keys(unitMap).concat(['°C','kcal','kPa','kJ','MJ','GJ','Pa','kg','cl','cm','g','J','W','K','s','m','%']).sort((a,b)=>b.length-a.length);
  const esc=s=>s.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&');
  const units=names.map(esc).join('|');
  const numeric='[+−]?\\d+(?:[ \\u00a0\\u202f]\\d{3})*(?:,\\d+)?';
  const tokens=new RegExp('(?<![\\p{L}\\d.,])('+numeric+')\\s*('+units+')(?![\\p{L}\\d²³/])|(?<![\\p{L}\\d])('+Object.keys(expressions).map(esc).sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}\\d])|(?<![\\p{L}\\d])('+Object.keys(unitMap).concat(['°C']).map(esc).sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}\\d])','gu');
  function text(s) {
    // The source phrases below identify bare quantities, not exercise suffixes or choice letters.
    s=s.replace(/<em>(P·t|cmΔT|P|t|x)<\/em>/g,(_,a)=>a==='P·t'||a==='cmΔT'?M(expressions[a]):M(v(a)));
    return s.split(/(<math\b[\s\S]*?<\/math>)/gi).map(chunk=>{
      if(chunk.startsWith('<math'))return chunk;
      return chunk.replace(tokens,(_,value,units,expr,standalone)=>{
        if(value!==undefined)return Q(value,units);
        if(standalone!==undefined)return M(unit(standalone));
        if(expr==='−20 till 0 °C')return M(number('−20'))+' till '+Q(0,'°C');
        if(expr==='0 till 100 °C')return M(n(0))+' till '+Q(100,'°C');
        return M(expressions[expr]);
      }).split(/(<math\b[\s\S]*?<\/math>)/gi).map(piece=>{
        if(piece.startsWith('<math'))return piece;
        return piece.replace(/((?:bestäm(?:ma)?|Bestäm|Räkna ut|räkna ut|Beräkna|beräkna|fram|på|beräknat|värdet på) )c(?![\p{L}\d])/gu,(_,prefix)=>prefix+M(v('c')))
          .replace(/(från )(0,50)(?= till )/g,(_,prefix,val)=>prefix+M(n(val)))
          .replace(/(från )(30|55)(?= till )/g,(_,prefix,val)=>prefix+M(n(val)));
      }).join('');
    }).join('');
  }
  function html(s='') {
    // Keep SVG, native option labels, attributes and existing MathML unmodified.
    return s.replace(/<em>(P·t|cmΔT|P|t|x)<\/em>/g,(_,a)=>M(expressions[a]||v(a)))
      .split(/(<math\b[\s\S]*?<\/math>|<svg\b[\s\S]*?<\/svg>|<option\b[\s\S]*?<\/option>|<[^>]*>)/gi)
      .map(chunk=>chunk.startsWith('<')?chunk:text(chunk)).join('');
  }
  function publish(lesson) {
    const formatPage=page=>({...page,body:html(page.body),...(page.side?{side:html(page.side)}:{}),...(page.steps?{steps:page.steps.map(html)}:{})});
    basePublish({...lesson,goals:lesson.goals.map(goal=>({...goal,text:html(goal.text),check:html(goal.check),answer:html(goal.answer)})),
      start:formatPage(lesson.start),activity:lesson.activity.map(formatPage),
      book:{...lesson.book,body:html(lesson.book.body),summary:lesson.book.summary.map(([i,s])=>[i,html(s)])},
      connect(){lesson.connect?.();
        // Native selects retain their accessible text choices; the selected quantity is also rendered semantically.
        document.querySelectorAll('#lab-mass').forEach(select=>{
          const selected=document.createElement('span');selected.className='thermal-selected';selected.setAttribute('aria-hidden','true');
          select.after(selected);
          const render=()=>{selected.innerHTML=text(select.selectedOptions[0].textContent)};
          select.addEventListener('change',render);select.closest('.slide').addEventListener('lesson:reset',render);render();
        });
      }
    });
  }
  window.Fy1HeatMath={text,html,publish,Q,M,unit,number,fitGraph};
})();