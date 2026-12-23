(() => {
  'use strict';
  if (window.PedagogicalFocus) return;
  const root=document.documentElement, key='lektioner.pedagogiskt-fokus.v1';
  const nsMath='http://www.w3.org/1998/Math/MathML';
  const jaflaPanel=root.dataset.focusPedagogical==='jafla-panel';
  const jaflaEmbedded=jaflaPanel&&window.parent!==window;
  const state={enabled:false,visibility:20};
  try {
    const saved=jaflaEmbedded?null:JSON.parse(localStorage.getItem(key)||'null');
    if(saved&&typeof saved.enabled==='boolean') state.enabled=saved.enabled;
    if(saved&&Number.isFinite(saved.visibility)) state.visibility=Math.min(100,Math.max(5,saved.visibility));
  }catch(_){}
  const save=()=>{if(jaflaEmbedded)return;try{localStorage.setItem(key,JSON.stringify(state))}catch(_){}};
  // Only the already-sandboxed Jafla frame receives presentation state. No answers or pupil data.
  const jaflaFrame=()=>document.querySelector('#jafla-drawer iframe[sandbox="allow-scripts"]');
  function sendJaflaFocus(action='state'){
    if(jaflaEmbedded)return;
    const frame=jaflaFrame();if(frame?.contentWindow)frame.contentWindow.postMessage({type:'jafla:focus-state',enabled:state.enabled,visibility:state.visibility,action},'*');
  }
  const ma4workshop=root.dataset.focusPedagogical==='ma4-kap4-repetition';
  const ma4complex=root.dataset.focusPedagogical==='ma4-kap4'||ma4workshop;
  const fy2tone=root.dataset.focusPedagogical==='fy2-toner';
  const ma4combo=root.dataset.focusPedagogical==='ma4-kombinera';
  const slideSelector=jaflaPanel?'main':fy2tone?'body':ma4workshop?'main':'.slide';
  let workshopView='';
  const layout='.layout,.body-copy,.side,.split,.two,.grid,.cards,.columns,.card-grid,.grid-2,.grid-3,.goal-check,.steps,.steps-grid,.stack,.lesson-grid,.content,.row,.main-content,.grafpar';
  const group='[data-focus-block],figure,details,table,ul,ol,p,blockquote,pre,math,svg,img,canvas,video,iframe,object,.panel,.card,.question,.fraga,.task,.answer,.answer-body,.step,.reveal-step,.formula,.math-block,.model-root,.goal,.science-card,.lesson-action,.feedback-box,.ma5-grid';
  const graphics='svg,img,canvas,video,iframe,object,[data-focus-graphic],.ma5-token'+(['fy2-kap4-diffraktion','fy2-kap3-ac','fy2-kap3-magnetism','fy2-kap3-efield','fy2-kap3-study','fy2-kap3-wire','fy2-kap3-coils','fy2-kap3-bundled','fy1-kap2','fy1-kap3','fy1-kap4','fy1-kap5','fy1-kap6-7','fy1-kap8','fy1-kap9','fy2-toner','ma4-kombinera'].includes(root.dataset.focusPedagogical)?',math':'')+(root.dataset.focusPedagogical==='fy2-kap3-magnetism'?',#domain-grid':'')+(root.dataset.focusPedagogical==='ma5-kap1'?',.sets-figure .venn,.sets-figure .nest,.single-set .set-ring,.sets-figure .hair-comparison':'');
  const interactive='button,input,select,textarea,summary,label,a[href],[role="button"],[role="slider"],[contenteditable],[data-focus-no-toggle]';
  const controls=interactive;
  const reveal='.step,.answer,.answer-body,.reveal-step,[data-seq-item],[data-step],[data-focus-reveal],.feedback,.figure-reveal,details';
  const excluded='script,style,template,nav,[data-focus-exclude],#pf-ui';
  let ui,current=null,blocks=[],active=new WeakSet(),previousVisible=new Set(),previousFeedback=new WeakMap(),pending=false;
  let touchStart=null,lastTouch=null,previousGraphReveal=new Set();
  const chapter2=root.dataset.focusPedagogical==='ma3c-kap2';
  const chapter3=root.dataset.focusPedagogical==='ma3c-kap3';
  const chapter4=root.dataset.focusPedagogical==='ma3c-kap4';
  const ma4chapter3=root.dataset.focusPedagogical==='ma4-kap3';
  const ma4chapter2=root.dataset.focusPedagogical==='ma4-kap2'||ma4chapter3;
  const ma4chapter1=root.dataset.focusPedagogical==='ma4-kap1'||ma4chapter2||ma4complex;
  const fy2diff=root.dataset.focusPedagogical==='fy2-kap4-diffraktion';
  const fy2em=root.dataset.focusPedagogical==='fy2-kap4-em';
  const fy2interference=root.dataset.focusPedagogical==='fy2-kap4-interferens';
  const fy2ac=root.dataset.focusPedagogical==='fy2-kap3-ac';
  const fy2static=/^fy2-kap3-(magnetism|efield|study)$/.test(root.dataset.focusPedagogical||'');
  const fy2outer=/^fy2-kap3-(wire|coils)$/.test(root.dataset.focusPedagogical||'');
  const fy1chapter2=root.dataset.focusPedagogical==='fy1-kap2';
  const fy1motion=root.dataset.focusPedagogical==='fy1-kap3';
  const fy1force=root.dataset.focusPedagogical==='fy1-kap4';
  const fy1energy=root.dataset.focusPedagogical==='fy1-kap5';
  const fy1thermal=root.dataset.focusPedagogical==='fy1-kap6-7';
  const fy1electric=root.dataset.focusPedagogical==='fy1-kap8';
  const fy1electricStable='.model-root .drawing,.model-root .coulomb-visual,.model-root .model-result,.model-root .coulomb-result,.model-root .energy-flow,.model-root .model-scales,.model-root .compare-strip,.model-root .figcap';
  const fy1nuclear=root.dataset.focusPedagogical==='fy1-kap9';
  const fy1nuclearStable='#dice-tiles,#dice-status,#dice-plot,#dice-history,.spectrum-result,.iso-feedback,.transition-feedback,#particle-result,#em-numeric,#att-result,.goal-feedback';
  const fy1common=fy1chapter2||fy1motion||fy1force||fy1energy||fy1thermal||fy1electric||fy1nuclear;
  const fy2bundled=root.dataset.focusPedagogical==='fy2-kap3-bundled';
  const fy2shared=root.dataset.focusPedagogical==='fy2-kap4-shared'||fy2diff||fy2em||fy2interference||fy2ac||fy2static||fy2outer||fy2bundled;
  const ma5later=/^ma5-kap[234]$/.test(root.dataset.focusPedagogical||'');
  const ma5chapter1=root.dataset.focusPedagogical==='ma5-kap1'||ma5later;
  const lessonReveal=fy2shared?reveal+',.reveal:not(button)'+(fy2em?',#intensityResults,#mediumResults,#polResults':fy2interference?',#simFigure':fy2ac?',.work-step':fy2static?',.math-summary,#explore-panel,#flux-mobile-labels,.s4-proton-explore':fy2outer?',.hint,#core-comparison':''):chapter3?reveal+',.reveal:not(button),.seq-item,.feedback':chapter4?reveal+',.case-panel,.series-result':(ma4chapter1||ma5chapter1)?reveal+',.practice-status'+(ma5later?', [data-feedback], [data-step]':''):reveal;
  const bundledTargets='#coil-before,#coil-feedback-before,#coil-feedback-after,#particle-dynamic,#particle-note,#mag-conductor,#conductor-feedback,#double-visual,#double-feedback,#earth-proton-question,#earth-proton-feedback,#earth-components,#earth-components-result,#earth-compass,#earth-compass-result,#earth-vector,#earth-readout,#ind-rod-dynamic,#rod-result,#ind-flux-angle,#flux-angle-result,#ind-loop,#loop-result,#ind-flux-graph,#flux-time-result,#ind-tangent-graph,#ind-tangent-result,#lenz-compare,#lenz-feedback,#pass-scene,#pass-feedback,#pass-plots,#voltage-feedback-1,#voltage-feedback-2,#voltage-feedback-3,#transfer-feedback,#demo-force,#demo-force-text,#demo-compass,#demo-compass-text,#demo-induction,#demo-induction-text,#demo-ring,#demo-ring-text,#demo-pipe,#demo-pipe-text,#demo-voltage,#demo-voltage-text,.feedback';
  const feedbackSelector=ma5later?'.feedback,.practice-status,[data-feedback],output,figure[data-horses],figure[data-clock],figure[data-induction],figure[data-secant],figure[data-diff-graph]':(ma4chapter1||ma5chapter1)?'.feedback,.practice-status':'.feedback';
  const get=id=>document.getElementById(id);
  function isLessonReveal(block){if(jaflaPanel&&block.closest('.solution-step,#explain,#feedback,#figures,#figure,#math,.j15-diagnosis'))return true;if(block.closest(lessonReveal))return true;if(ma4complex&&[...current.querySelectorAll('button[data-reveal],button[data-show]')].some(b=>get(b.dataset.reveal||b.dataset.show)?.contains(block)))return true;if(!chapter3)return false;return [...current.querySelectorAll('[data-reveal]')].some(b=>get(b.dataset.reveal)?.contains(block));}
  const visible=el=>{
    if(!el||el.closest('[hidden]'))return false;
    for(let ancestor=el;ancestor&&ancestor!==document.body;ancestor=ancestor.parentElement){
      if(ancestor.matches('details:not([open])')&&ancestor!==el){const summary=ancestor.querySelector(':scope > summary');if(!summary?.contains(el))return false}
      if(ancestor.getAttribute('aria-hidden')==='true'&&ancestor.matches(slideSelector))return false;
    }
    const cs=getComputedStyle(el);
    return cs.display!=='none'&&cs.visibility!=='hidden'&&el.getClientRects().length>0;
  };
  function currentSlide(){
    const slides=[...document.querySelectorAll(slideSelector)];
    return slides.find(s=>s.classList.contains('active')&&visible(s))||slides.find(visible)||null;
  }
  function collect(slide){
    const heading=slide.querySelector('.page-title,h1,h2'), result=[];
    if(jaflaPanel){
      // Same focus engine and ink rules, with natural Jafla content units.
      // Keep navigation, context and inputs at full contrast; do not reveal hidden answers.
      const skip='header,#actions,#nav,#follow,#followup,.nav,.followup,#tip,#local-term-tooltip,#heading,#context,#topic,#jafla-context,#step-status,script,style,[data-focus-exclude]';
      function visit(el){
        if(!(el instanceof Element)||el.matches(skip)||el.matches(interactive)||!visible(el))return;
        if(el.matches('.solution-step,figure,svg,math,canvas,p,li,blockquote,table,[data-focus-block]')&&!el.querySelector('button,input,select,textarea,summary')){result.push(el);return;}
        if(el.matches('#feedback')&&el.textContent.trim()&&!el.querySelector('button,input,select,textarea')){result.push(el);return;}
        const children=[...el.children];
        if(!children.length&&el.textContent.trim()&&!el.matches('h1,h2,h3,h4,label,small')){result.push(el);return;}
        children.forEach(visit);
      }
      [...slide.children].forEach(visit);return result;
    }
    function descend(el){
      if(!(el instanceof Element)||el.matches(excluded)||el===heading)return;
      if(fy1common&&el.matches('.page-head,.source-note,.steps-label'))return;
      if(heading&&el.contains(heading)){[...el.children].forEach(descend);return}
      if(el.matches('button,input,select,textarea,summary,label')&&!el.hasAttribute('data-focus-block'))return;
      // A closed details is a control plus separately focusable answer content.
      if((ma4chapter1||ma5chapter1)&&el.matches('form.practice')){[...el.children].forEach(descend);return}
      if(el.matches('details')){[...el.children].forEach(descend);return}
      // Do not lump a hidden solution or future step into its visible question/card.
      if(!el.matches('[data-focus-block]')&&el.querySelector(lessonReveal)&&!el.matches('p,math,svg,figure,table,ul,ol')){
        const ownText=[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
        if(!ownText){[...el.children].forEach(descend);return}
      }
      // Course opt-in: the teacher's natural units, not arbitrary HTML containers.
      // Keep each figure/caption, question, paragraph, and calculation line together.
      // Lists are one item at a time; each existing solution line can be focused independently.
      if((ma4combo||fy2tone)&&el.matches('.feedback,#gap-result,#status,.combo-math,math,figure,canvas,table,p,li')){result.push(el);return}
      if((ma4combo||fy2tone)&&el.matches('.task,.practice,.solution-body,.mode,.graph,.toolbar,.settings,main,div,section,article')&&!el.hasAttribute('data-focus-block')){
        if(![...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim())&&el.children.length){[...el.children].forEach(descend);return}
      }
      if(fy1nuclear&&el.matches(fy1nuclearStable)){result.push(el);return}
      if(fy1electric&&el.matches(fy1electricStable)){result.push(el);return}
      if(fy1common){
        // Keep the entire heading and its lesson metadata at full contrast.
        if(el.matches('.page-head,.source-note,.steps-label'))return;
        if(el.matches('output,#density-volume-value,#rounding-value,[data-given],.feedback')){
          if(el.textContent.trim()||el.children.length)result.push(el);
          return;
        }
        if(el.matches('ol,ul,.step,.answer,.chapter-columns,.chapter-model,.si-model,.feedback-box')&&!el.hasAttribute('data-focus-block')){
          if(![...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim())&&el.children.length){[...el.children].forEach(descend);return}
        }
        if(el.matches('figure,li,table,p,blockquote,pre,math,svg,img,video,iframe,.chapter-math,.question')&&!el.querySelector(lessonReveal)){result.push(el);return}
        if(el.matches('div,section,article,aside')&&!el.hasAttribute('data-focus-block')){
          if(![...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim())&&el.children.length){[...el.children].forEach(descend);return}
        }
      }
      if(fy2shared){
        if(fy2bundled&&el.matches(bundledTargets)&&!el.querySelector(lessonReveal)){result.push(el);return;}
        if(fy2outer&&el.matches('[data-wire-plot],#view-holder,#solenoid-visual,#flat-visual,.coil-interaction > .fig,#current-comparison,#distance-comparison,#model-svg,#model-strength,#view-caption,#core-explanation,.inquiry-feedback,.repeat-quiz .status,.repeat-quiz .hint')&&!el.querySelector(lessonReveal)){result.push(el);return;}
        if(fy2static&&el.matches('#domain-grid,#domain-state,#flux-result,#flux-mobile-labels,.s4-speed-readout,.results,#x-status,.feedback,#electron-feedback,#flux-feedback')&&!el.querySelector(lessonReveal)){result.push(el);return;}
        // AC model readouts are stable containers; redrawing their contents must not reset focus.
        if(fy2ac&&el.matches('.readout,.fig,.work-step')&&!el.querySelector(lessonReveal)){result.push(el);return;}
        if(el.matches('.picture')){result.push(el);return;}
        if(el.matches('ol,ul,.chain,.grid,.spaced,.model,.reveal:not(button)')&&!el.hasAttribute('data-focus-block')){
          const own=[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
          if(!own&&el.children.length){[...el.children].forEach(descend);return}
        }
        if(el.matches('figure,li,table,p,blockquote,pre,math,svg,img,video,iframe,.math,.question')&&!el.querySelector(lessonReveal)){result.push(el);return}
        if(el.matches('div,section,article,aside')&&!el.hasAttribute('data-focus-block')){
          const own=[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
          if(!own&&el.children.length){[...el.children].forEach(descend);return}
        }
      }
      if(chapter3){
        if(el.matches('ol,ul,.solution-math-group,.formulas,.math-givens,.eq-chain,.mathstack,.math-chain,.math-working,.seq-item,.answer,.reveal:not(button),.feedback')&&!el.hasAttribute('data-focus-block')){
          const own=[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
          if(!own&&el.children.length){[...el.children].forEach(descend);return}
        }
        if(el.matches('figure,li,table,p,blockquote,pre,math,svg,img,video,iframe,.equation,.formula-line,.math-line,.solution-equation,.eq,.plot-box,.graph-preview,.graph-panel,.plot-card,.graph-card,.graph-frame,.lab-plot,.visual,.graph-board')&&!el.querySelector(lessonReveal)){
          result.push(el);return;
        }
        if(el.matches('div,section,article,aside')&&!el.hasAttribute('data-focus-block')){
          const own=[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
          if(!own&&el.children.length){[...el.children].forEach(descend);return}
        }
      }
      if(chapter4){
        if(el.matches('ol,ul,.eq-chain,.answer,.definition-cards,.case-panel')&&!el.hasAttribute('data-focus-block')){
          const own=[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
          if(!own&&el.children.length){[...el.children].forEach(descend);return}
        }
        if(el.matches('figure,li,table,p,blockquote,pre,math,svg,img,video,iframe,.math-line,.question')&&!el.querySelector(lessonReveal)){result.push(el);return}
        if(el.matches('div,section,article,aside')&&!el.hasAttribute('data-focus-block')){
          const own=[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
          if(!own&&el.children.length){[...el.children].forEach(descend);return}
        }
      }
      if(ma4complex&&el.matches('.ma4-equation,.u-figure,.plane-wrap,.plot-box,.graph-card')&&!el.querySelector(lessonReveal)){result.push(el);return}
      if(ma4chapter1||ma5chapter1){
        if(ma5later&&el.matches('.proof-chain,.clock-face,.horse-track,.seq-dots,.seq-bar,.seq-row,.seq-timeline')&&!el.querySelector(lessonReveal)){result.push(el);return}
        if(ma5chapter1&&el.matches('.ma5-grid,.pascal')&&!el.querySelector(lessonReveal)){result.push(el);return}
        if(el.matches('ol,ul,.math-steps,.math-givens,.answer-body,.calculation-pair,.cards,.work,.graph-pair,.ratio-list')&&!el.hasAttribute('data-focus-block')){
          const own=[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
          if(!own&&el.children.length){[...el.children].forEach(descend);return}
        }
        if(el.matches('figure,li,table,p,blockquote,pre,math,svg,img,video,iframe,.task,.model-equation,.ratio-list > div')&&!el.querySelector(reveal)){result.push(el);return}
        if(el.matches('div,section,article,aside')&&!el.hasAttribute('data-focus-block')){
          const own=[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
          if(!own&&el.children.length){[...el.children].forEach(descend);return}
        }
      }
      if(root.dataset.focusPedagogical==='ma3c-kap1'||chapter2){
        if(chapter2&&el.matches('li')&&el.children.length===1&&el.firstElementChild.matches('.kedja')&&![...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim())){descend(el.firstElementChild);return}
        // A plain-text feedback paragraph (possibly with inline mathematics) is one coherent block.
        if(el.matches('.kedja')&&[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim())){result.push(el);return}
        if(el.matches('ol,ul,.kedja,.grafer,.diagrampar,.grafpar,.tvaspalt,.jamforelse,.jämförelse,.nivaer')&&!el.hasAttribute('data-focus-block')){
          [...el.children].forEach(descend);return;
        }
        if(el.matches('.kedja > div,.kedja > p,.berakningsrad,li,dl.nivaer > div,.grafpar > div,figure')){
          // For a grouped figure with an existing heading, keep heading and figure as a unit.
          result.push(el);return;
        }
      }
      if(el.matches(group)){result.push(el);return}
      if(el.matches(layout)){[...el.children].forEach(descend);return}
      const text=[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
      const children=[...el.children].filter(c=>!c.matches(excluded));
      if(!text&&children.length&&/^(DIV|SECTION|ARTICLE|ASIDE|HEADER|MAIN)$/.test(el.tagName))children.forEach(descend);
      else if(text||children.length||el.matches(graphics))result.push(el);
    }
    [...slide.children].forEach(descend);return result;
  }
  function markBlock(block){
    block.setAttribute('data-pf-block','');
    block.setAttribute('data-pf-active',String(active.has(block)));
    for(const el of [block,...block.querySelectorAll('*')]){
      if(el.matches(excluded)||el.closest(excluded)||el.closest(controls))continue;
      const graphic=el.closest(graphics);
      if(graphic&&block.contains(graphic)){
        if(el===graphic&&!graphic.parentElement?.closest(graphics)){
          el.setAttribute('data-pf-graphic','');
          el.style.setProperty('--pf-base-opacity',getComputedStyle(el).opacity||'1');
        }
        continue;
      }
      if(el.closest(controls))continue;
      const isMath=el.namespaceURI===nsMath;
      if(!isMath&&![...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim()))continue;
      const cs=getComputedStyle(el);
      el.style.setProperty('--pf-ink',cs.webkitTextFillColor||cs.color);
      el.style.setProperty('--pf-color',cs.color);
      el.setAttribute('data-pf-ink','');
      if(isMath)el.setAttribute('data-pf-math-ink','');
    }
  }
  function label(block,i){
    // Never copy the contents of closed details, hidden answers or feedback into the control.
    const type=block.matches('details,.answer,.step,.reveal-step')?'Återkopplingsblock':
      block.matches(graphics)||block.querySelector(graphics)?'Figur / modell':
      block.matches('math,.formula,.math-block')?'Matematik':'Innehåll';
    return (i+1)+'. '+type;
  }
  function updatePicker(){
    const picker=get('pf-block-picker');
    const items=blocks.map((el,i)=>({el,i})).filter(x=>visible(x.el));
    const prev=picker.value;
    const signature=items.map(({el,i})=>i+':'+active.has(el)+':'+label(el,i)).join('|');
    if(picker.dataset.signature!==signature){
      picker.replaceChildren(...items.map(({el,i})=>new Option((active.has(el)?'● ':'○ ')+label(el,i),String(i))));
      picker.dataset.signature=signature;
      if(items.some(x=>String(x.i)===prev))picker.value=prev;
    }
    get('pf-block-toggle').disabled=!items.length;
  }
  function dockHandle(){
    if(jaflaEmbedded||!ui||!current)return;
    const handle=get('pf-handle');
    ui.removeAttribute('data-pf-docked');ui.removeAttribute('data-pf-footer');ui.removeAttribute('data-pf-dock-failed');
    const slideRect=current.getBoundingClientRect(),floating=handle.getBoundingClientRect();
    if(innerWidth>900&&floating.left>=slideRect.right+2)return;
    // Search all existing chrome above the slide, including whitespace beside the
    // progress counter and the gap between navigation and content. Never move a lesson.
    const areas=[...document.querySelectorAll('header,.lesson-header,.header,nav')]
      .filter(e=>!e.closest(slideSelector)&&e.getClientRects().length)
      .map(e=>e.getBoundingClientRect()).filter(r=>r.bottom<=slideRect.top+2);
    const w=56,h=36,pad=3;
    const overlaps=(a,b)=>a.left<b.right+pad&&a.right>b.left-pad&&a.top<b.bottom+pad&&a.bottom>b.top-pad;
    const occupied=[];
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const n=walker.currentNode,p=n.parentElement;
      if(!n.nodeValue.trim()||!p||p.closest('script,style,[hidden],#pf-ui')||!p.getClientRects().length)continue;
      const range=document.createRange();range.selectNodeContents(n);
      for(const rect of range.getClientRects())if(rect.bottom<=slideRect.top+2)occupied.push(rect);
    }
    for(const control of document.querySelectorAll(interactive+',img,svg,video')){
      if(!control.closest('#pf-ui')&&control.getClientRects().length){const rect=control.getBoundingClientRect();if(rect.bottom<=slideRect.top+2)occupied.push(rect)}
    }
    const top=Math.max(0,areas.length?Math.min(...areas.map(r=>r.top)):0);
    const bottom=Math.min(slideRect.top-pad,innerHeight);
    let spot=null;
    for(let y=bottom-h;y>=top;y-=2){
      for(let xx=innerWidth-w-12;xx>=10;xx-=3){
        const box={left:xx,right:xx+w,top:y,bottom:y+h};
        if(!occupied.some(r=>overlaps(box,r))&&!overlaps(box,slideRect)){spot={x:xx,y};break}
      }
      if(spot)break;
    }
    if(!spot){
      // A dense header has no safe room. Put the control after the existing content,
      // not on top of it. The original slide geometry remains unchanged.
      ui.setAttribute('data-pf-footer','true');return;
    }
    ui.setAttribute('data-pf-docked','true');
    ui.style.setProperty('--pf-dock-top','0px');ui.style.setProperty('--pf-dock-left','0px');
    const origin=ui.getBoundingClientRect();
    ui.style.setProperty('--pf-dock-top',(spot.y-origin.top)+'px');
    ui.style.setProperty('--pf-dock-left',(spot.x-origin.left)+'px');
  }
  function closePanel(){get('pf-panel').hidden=true;get('pf-handle').setAttribute('aria-expanded','false')}
  function applyVisibility(){
    root.style.setProperty('--pf-visibility',state.visibility+'%');
    root.style.setProperty('--pf-factor',String(state.visibility/100));
  }
  function refresh(autoReveal=true){
    pending=false;
    const slide=currentSlide();
    const newView=ma4workshop?[document.querySelector('[data-tab][aria-selected="true"]')?.dataset.tab,document.querySelector('.u-step:not([hidden])')?.dataset.uStep].join(':'):'';
    const slideChanged=slide!==current||newView!==workshopView;workshopView=newView;
    if(slideChanged){current=slide;active=new WeakSet();previousVisible=new Set();blocks=[];closePanel()}
    if(!current){ui.hidden=true;return}
    ui.hidden=jaflaEmbedded;
    root.removeAttribute('data-pf-enabled');
    const next=collect(current);
    for(const el of current.querySelectorAll('[data-pf-block]'))if(!next.includes(el)){
      el.removeAttribute('data-pf-block');el.removeAttribute('data-pf-active');
    }
    blocks=next;
    const nowVisible=new Set(blocks.filter(visible));
    if(slideChanged){previousFeedback=new WeakMap();previousGraphReveal=new Set()}
    const graphReveal=chapter2||chapter4||ma4chapter1?new Set([...current.querySelectorAll(chapter4?'svg .after-case,svg .diagram-after,.filled,.teacher-answer':ma4chapter3?'svg[data-graph],svg .tangent,svg [data-reveal-tangent],svg [data-minimum-step]':ma4chapter2?'svg .tangent,svg .tangenter,svg .reveal-graph,svg [data-focus-reveal],svg [data-tangent],svg [data-tangent-text],svg [data-minimum-step]':ma4chapter1?'svg .tangent,svg .tangenter,svg .reveal-graph,svg [data-focus-reveal]':'svg .tangent,svg .tangenter,svg .reveal-graph')].filter(visible)):new Set();
    if(fy2static)for(const part of current.querySelectorAll('svg [data-reveal],svg .force-reveal,svg .trajectory-reveal,svg .field-reveal,svg .flux-result-reveal,svg #compass-needle,svg #flux-figure-results'))if(visible(part))graphReveal.add(part);
    if(root.dataset.focusPedagogical==='ma5-kap1')for(const part of current.querySelectorAll('figure.sets-figure .venn [data-reveal]'))if(visible(part))graphReveal.add(part);
    if(state.enabled&&autoReveal&&!slideChanged){
      // Explicitly opened answers/steps are immediately legible, not a second focus click.
      for(const block of nowVisible)if(!previousVisible.has(block)&&isLessonReveal(block))active.add(block);
      for(const block of previousVisible)if(!nowVisible.has(block))active.delete(block);
      if(chapter2||chapter4||ma4chapter1||fy2static||root.dataset.focusPedagogical==='ma5-kap1')for(const part of graphReveal)if(!previousGraphReveal.has(part)){const block=blocks.find(b=>b.contains(part));if(block)active.add(block)}
      // Some engines replace text in an already visible feedback element rather than revealing a new node.
      for(const block of nowVisible)if(block.matches(feedbackSelector)&&previousFeedback.has(block)&&previousFeedback.get(block)!==block.textContent){
        const toggle=block.closest('.quiz')?.querySelector('.feedback-toggle');
        if(((jaflaPanel||chapter3||ma4chapter1||ma5chapter1||ma4combo)&&block.textContent.trim())||(toggle&&/^Dölj/.test(toggle.textContent.trim())))active.add(block);
      }
    }
    for(const block of nowVisible)if(block.matches(feedbackSelector))previousFeedback.set(block,block.textContent);
    previousVisible=nowVisible;previousGraphReveal=graphReveal;
    if(state.enabled)blocks.forEach(markBlock);
    else if(jaflaPanel||fy2shared||fy1common||ma4combo||fy2tone){
      // WebKit can recalculate MathML table metrics when per-token inline styles persist.
      // Remove only focus-owned attributes/properties when the adapter is disabled.
      for(const el of document.querySelectorAll(fy2tone||jaflaPanel?'[data-pf-block],[data-pf-ink],[data-pf-math-ink],[data-pf-graphic]':'.slide [data-pf-block],.slide [data-pf-ink],.slide [data-pf-graphic]')){
        for(const attr of ['data-pf-block','data-pf-active','data-pf-ink','data-pf-math-ink','data-pf-graphic'])el.removeAttribute(attr);
        for(const prop of ['--pf-ink','--pf-color','--pf-base-opacity'])el.style.removeProperty(prop);
        if(el.hasAttribute('style')&&!el.getAttribute('style').trim())el.removeAttribute('style');
      }
    }
    applyVisibility();
    if(state.enabled)root.setAttribute('data-pf-enabled','true');
    updatePicker();
    if(slideChanged||!ui.hasAttribute('data-pf-docked')&&!ui.hasAttribute('data-pf-footer')&&innerWidth<=900&&scrollY<10)dockHandle();
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>refresh())}}
  function updateControls(){
    get('pf-toggle').setAttribute('aria-pressed',String(state.enabled));
    get('pf-toggle').textContent=state.enabled?'Fokusläge: på':'Fokusläge: av';
    get('pf-handle').dataset.on=String(state.enabled);
    get('pf-settings').hidden=!state.enabled;
    get('pf-range').value=String(state.visibility);
    get('pf-value').textContent=state.visibility+' %';
  }
  function setEnabled(on){state.enabled=Boolean(on);active=new WeakSet();save();updateControls();refresh(false);sendJaflaFocus()}
  function setVisibility(value){state.visibility=Math.min(100,Math.max(5,Number(value)));save();updateControls();applyVisibility();sendJaflaFocus()}
  function setBlock(block,on){
    if(!block||!blocks.includes(block)||!visible(block))return;
    if(on)active.add(block);else active.delete(block);
    block.setAttribute('data-pf-active',String(on));updatePicker();
  }
  function all(on){
    if(!state.enabled)return;
    active=new WeakSet();
    for(const block of blocks){
      if(on&&visible(block))active.add(block);
      block.setAttribute('data-pf-active',String(active.has(block)));
    }
    updatePicker();sendJaflaFocus(on?'all':'none');
  }
  function blockFor(target){
    if(!state.enabled||!(target instanceof Element)||ui.contains(target)||target.closest(interactive)||fy1energy&&target.closest('#fall-track')||fy1thermal&&target.closest('[data-phase],[data-graph-point]'))return null;
    const block=target.closest('[data-pf-block]');
    if(!block||!current?.contains(block))return null;
    const graphic=target.closest('svg,canvas,iframe');
    if(graphic&&(graphic.matches('[data-interactive],[tabindex]')||block.querySelector('input,button,[role="slider"]')))return null;
    return block;
  }
  function init(){
    if(!document.querySelector(slideSelector))return;
    ui=document.createElement('div');ui.id='pf-ui';ui.setAttribute('data-focus-exclude','');
    ui.innerHTML='<button type="button" id="pf-handle" aria-label="Pedagogiskt fokusläge" aria-controls="pf-panel" aria-expanded="false">Fokus</button><div id="pf-panel" hidden aria-label="Inställningar för pedagogiskt fokusläge"><div class="pf-top"><strong>Pedagogiskt fokus</strong><button type="button" id="pf-close" aria-label="Stäng fokusinställningar">Stäng</button></div><div class="pf-row"><button type="button" id="pf-toggle" aria-pressed="false">Fokusläge: av</button></div><div id="pf-settings" hidden><label for="pf-range">Inaktiva block: <output id="pf-value">20 %</output></label><input id="pf-range" type="range" min="5" max="100" step="1" value="20"><div class="pf-row"><button type="button" id="pf-default">Återställ 20 %</button><button type="button" id="pf-all">Visa alla</button><button type="button" id="pf-none">Tona ned alla</button></div><label for="pf-block-picker">Välj innehållsblock</label><select id="pf-block-picker"></select><div class="pf-row"><button type="button" id="pf-block-toggle">Växla valt block</button></div><p class="pf-help">Klicka på text eller grafik för att växla block. Vanliga knappar och länkar fungerar som vanligt. Använd listan för interaktiva modeller.</p></div></div>';
    document.body.append(ui);if(jaflaEmbedded)ui.hidden=true;
    if(jaflaEmbedded){
      const hostOrigin=new URL(location.href).origin;
      window.addEventListener('message',e=>{
        if(e.source!==parent||e.origin!==hostOrigin)return;
        const d=e.data;
        if(d?.type==='jafla:context'){active=new WeakSet();previousVisible=new Set();schedule();return;}
        if(d?.type!=='jafla:focus-state'||typeof d.enabled!=='boolean'||!Number.isFinite(d.visibility)||d.visibility<5||d.visibility>100)return;
        if(state.enabled!==d.enabled){state.enabled=d.enabled;active=new WeakSet();}
        state.visibility=d.visibility;updateControls();refresh(false);
        if(d.action==='all'||d.action==='none')all(d.action==='all');
      });
    }else{
      window.addEventListener('message',e=>{
        const frame=jaflaFrame();if(!frame||e.source!==frame.contentWindow||e.origin!=='null'||e.data?.type!=='jafla:focus-ready')return;
        sendJaflaFocus();
      });
    }
    get('pf-handle').addEventListener('click',()=>{const open=get('pf-panel').hidden;get('pf-panel').hidden=!open;get('pf-handle').setAttribute('aria-expanded',String(open));if(open)updatePicker()});
    get('pf-close').addEventListener('click',closePanel);
    get('pf-toggle').addEventListener('click',()=>setEnabled(!state.enabled));
    get('pf-range').addEventListener('input',e=>setVisibility(e.target.value));
    get('pf-default').addEventListener('click',()=>setVisibility(20));
    get('pf-all').addEventListener('click',()=>all(true));
    get('pf-none').addEventListener('click',()=>all(false));
    get('pf-block-toggle').addEventListener('click',()=>{const b=blocks[Number(get('pf-block-picker').value)];if(b)setBlock(b,!active.has(b))});
    ui.addEventListener('keydown',e=>{if(e.key==='Escape')closePanel();e.stopPropagation()});
    // WebKit can omit a synthetic click for non-interactive text. Handle a short stationary
    // touch gesture directly, without cancelling scrolling, link clicks or native controls.
    document.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='touch')return;
      const block=blockFor(e.target);
      touchStart=block?{id:e.pointerId,x:e.clientX,y:e.clientY,time:performance.now(),block}:null;
    },{passive:true});
    document.addEventListener('pointercancel',e=>{if(touchStart?.id===e.pointerId)touchStart=null},{passive:true});
    document.addEventListener('pointerup',e=>{
      if(e.pointerType!=='touch')return;
      const start=touchStart;touchStart=null;
      if(!start||start.id!==e.pointerId||performance.now()-start.time>650||Math.hypot(e.clientX-start.x,e.clientY-start.y)>12)return;
      const block=blockFor(e.target);
      if(block!==start.block)return;
      if(!get('pf-panel').hidden)closePanel();
      setBlock(block,!active.has(block));
      lastTouch={block,time:performance.now()};
    },{passive:true});
    if(fy2outer){
      const modelTargets={'model-show':'#model-svg,#model-strength,#model-result','view-reveal':'#view-holder,#view-caption','core-insert':'.coil-interaction > .fig,#core-explanation,#core-comparison','core-remove':'.coil-interaction > .fig,#core-explanation','core-direction':'.coil-interaction > .fig,#core-explanation','sol-show':'#solenoid-visual,#sol-result,[data-inquiry="sol"] .inquiry-feedback','flat-show':'#flat-visual,#flat-result,[data-inquiry="flat"] .inquiry-feedback'};
      document.addEventListener('click',e=>{
        const b=e.target instanceof Element?e.target.closest('button'):null;
        if(!b||!state.enabled||!current)return;
        const slide=current,revealAction=b.id==='reveal-btn'||b.hasAttribute('data-reveal'),selector=modelTargets[b.id],quiz=b.closest('.repeat-quiz'),inquiry=b.closest('[data-inquiry]');
        if(!selector&&!revealAction&&!quiz&&!inquiry)return;
        const beforeShown=slide.querySelector('[data-wire-plot]')?.dataset.shown;
        requestAnimationFrame(()=>{
          if(!state.enabled||current!==slide||currentSlide()!==slide)return;
          refresh();
          const activate=target=>{if(!target)return;for(const block of blocks)if(block===target||block.contains(target)||target.contains(block))setBlock(block,true)};
          if(selector&&(!['model-show','view-reveal','sol-show','flat-show'].includes(b.id)||/^Dölj/.test(b.textContent)))slide.querySelectorAll(selector).forEach(activate);
          const plot=slide.querySelector('[data-wire-plot]');if(revealAction&&plot?.dataset.shown==='true'&&beforeShown!=='true')activate(plot);
          if(quiz&&b.matches('.options button,.show-hint,.hint-button,.explain,.explain-button'))quiz.querySelectorAll('.status,.hint').forEach(activate);
          if(inquiry&&b.hasAttribute('data-choice'))activate(inquiry.querySelector('.inquiry-feedback'));
        });
      },true);
      // Preserve separately focused result lines when the existing model redraws them.
      let redraw=null;
      document.addEventListener('input',e=>{
        if(!state.enabled||!current||!e.target.matches('#i-slider,#r-slider,#dir-select,#sol-i,#sol-n,#sol-l,#flat-i,#flat-n,#flat-r'))return;
        const host=current.querySelector('#model-result,#sol-result,#flat-result');if(!host)return;
        const old=blocks.filter(b=>host.contains(b)&&visible(b));
        if(!redraw)redraw={slide:current,host,states:old.map(b=>active.has(b))};
        requestAnimationFrame(()=>{
          const saved=redraw;redraw=null;if(!saved||!state.enabled||current!==saved.slide)return;
          refresh(false);const next=blocks.filter(b=>saved.host.contains(b)&&visible(b));
          if(next.length===saved.states.length)next.forEach((b,i)=>setBlock(b,saved.states[i]));
        });
      },true);
    }
    if(fy1nuclear){
      const models='.particle-box,.spectrum,.iso-widget,.level-widget,.beta-model,.em-wave-model,.attenuation-model,#dice-sim';
      document.addEventListener('click',e=>{
        const b=e.target instanceof Element?e.target.closest('button[data-particle],button[data-band],button[data-isotope],button[data-transition],button[data-beta],#dice-roll,#em-values,#att-reveal,[data-youtube-play]'):null;
        const model=b?.closest(models),slide=current;
        if(!b||!state.enabled||!slide||!slide.contains(b))return;
        requestAnimationFrame(()=>{
          if(!state.enabled||current!==slide||currentSlide()!==slide)return;
          refresh();
          for(const block of blocks)if(visible(block)&&((model&&model.contains(block)&&(block.matches(fy1nuclearStable)||block.matches('svg')||block.querySelector('svg')))||(b.matches('[data-youtube-play]')&&(block.matches('iframe')||block.querySelector('iframe')))))setBlock(block,true);
        });
      },true);
      const attached=new WeakSet();
      const bindFrame=frame=>{
        try{
          const doc=frame.contentDocument;if(!doc||attached.has(doc))return;attached.add(doc);
          doc.addEventListener('click',e=>{
            if(!state.enabled||!current?.contains(frame)||!e.target?.closest?.('button,input,select,[role="button"]'))return;
            const block=blocks.find(b=>b===frame||b.contains(frame));if(block)setBlock(block,true);
          },true);
        }catch{}
      };
      for(const frame of document.querySelectorAll('iframe')){frame.addEventListener('load',()=>bindFrame(frame));bindFrame(frame)}
    }
    if(fy1electric){
      document.addEventListener('click',e=>{
        const b=e.target instanceof Element?e.target.closest('.reveal-model,.play-motion'):null;
        const model=b?.closest('.model-root'),slide=current;
        if(!model||!state.enabled||!slide)return;
        requestAnimationFrame(()=>{
          if(!state.enabled||current!==slide||currentSlide()!==slide||!/^Dölj/.test(model.querySelector('.reveal-model')?.textContent||''))return;
          refresh();
          for(const block of blocks)if(visible(block)&&model.contains(block)&&block.matches(fy1electricStable))setBlock(block,true);
        });
      },true);
    }
    if(fy1common){
      const selector=fy1thermal?'.chapter-model,.thermal-model,#ice-player':fy1energy?'.chapter-model,#airbag-player':fy1force?'.chapter-model':fy1motion?'#relative-train,#walk-model,#tangent-model,#cart-interval,#fall-model,#linked-motion,#uniform-area':'#density-model,#rounding-model,#precision-ruler,#dimension-model,#instrument-choice';
      document.addEventListener('click',e=>{
        const b=e.target instanceof Element?e.target.closest(fy1thermal?'button,[data-phase],[data-graph-point]':'button'):null;
        if(!b||!state.enabled||!current)return;
        const slide=current,model=b.closest(selector),quiz=b.closest('.quiz');
        if(!model&&!quiz)return;
        const wasShown=!!model?.querySelector('output')?.textContent.trim();
        requestAnimationFrame(()=>{
          if(!state.enabled||current!==slide||currentSlide()!==slide)return;
          refresh();
          const activate=el=>{if(!el||!visible(el))return;for(const block of blocks)if(visible(block)&&(block===el||block.contains(el)||el.contains(block)))setBlock(block,true)};
          if(model&&(!(fy1motion||fy1force||fy1energy)||!wasShown||fy1energy&&b.hasAttribute('data-lamp'))){
            const output=model.querySelector('output');
            if(fy1energy&&model.id==='airbag-player'||fy1thermal&&model.id==='ice-player')model.querySelectorAll('iframe,video').forEach(activate);
            if(output?.textContent.trim())activate(output);
            if(b.matches('[data-shape]')||output?.textContent.trim()||((fy1force||fy1energy)&&!output&&b.getAttribute('aria-expanded')==='true')){model.querySelectorAll('svg').forEach(activate);activate(model.querySelector('[data-given]'))}
          }
          if(quiz&&/^Dölj/.test(quiz.querySelector('.feedback-toggle')?.textContent||''))activate(quiz.querySelector('.feedback'));
        });
      },true);
    }
    if(fy2bundled){
      const models={
        'particle-v':'#particle-dynamic,#particle-note','particle-force':'#particle-dynamic,#particle-note','particle-play':'#particle-dynamic',
        'conductor-show':'#mag-conductor,#conductor-feedback',
        'earth-components-reveal':'#earth-components,#earth-components-result','earth-compass-show':'#earth-compass,#earth-compass-result',
        'rod-show':'#ind-rod-dynamic,#rod-result','rod-start':'#ind-rod-dynamic','rod-stop':'#ind-rod-dynamic','rod-reverse':'#ind-rod-dynamic',
        'flux-angle-show':'#ind-flux-angle,#flux-angle-result','loop-show':'#ind-loop,#loop-result','loop-play':'#ind-loop',
        'flux-time-show':'#ind-flux-graph,#flux-time-result','ind-tangent-show':'#ind-tangent-graph,#ind-tangent-result',
        'lenz-check':'#lenz-compare,#lenz-feedback','pass-play':'#pass-scene','pass-graphs':'#pass-plots,#pass-feedback','pass-current':'#pass-scene,#pass-feedback','pass-force':'#pass-scene,#pass-feedback',
        'voltage-check':'#voltage-feedback-1,#voltage-feedback-2,#voltage-feedback-3','transfer-check':'#transfer-feedback'
      };
      document.addEventListener('click',e=>{
        const b=e.target instanceof Element?e.target.closest('button'):null;
        if(!b||!state.enabled||!current)return;
        const slide=current,selector=models[b.id],quiz=b.closest('[data-quiz]'),revealAction=b.id==='step'||b.hasAttribute('data-reveal');
        const demo=b.matches('[data-force-i],[data-force-b],[data-coil-dir],[data-mag-motion],[data-mag-pole],[data-ring-action],[data-pipe-body],[data-trace-sign]');
        if(!selector&&!quiz&&!revealAction&&!demo)return;
        const candidates=[...slide.querySelectorAll(bundledTargets)];
        const sig=el=>[visible(el),el.innerHTML].join('|');
        const before=new Map(candidates.map(el=>[el,sig(el)]));
        requestAnimationFrame(()=>{
          if(!state.enabled||current!==slide||currentSlide()!==slide)return;
          refresh();
          const activate=el=>{if(!el||!visible(el))return;for(const block of blocks)if(visible(block)&&(block===el||block.contains(el)||el.contains(block)))setBlock(block,true)};
          if(selector)slide.querySelectorAll(selector).forEach(el=>{
            if(before.get(el)!==sig(el)||b.id.endsWith('-play'))activate(el);
          });
          if(quiz&&(b.hasAttribute('data-choice')||b.hasAttribute('data-feedback')))activate(quiz.querySelector('.feedback'));
          if(revealAction||demo)for(const el of candidates)if(before.get(el)!==sig(el))activate(el);
        });
      },true);
    }
    if(fy2static)document.addEventListener('click',e=>{
      const b=e.target instanceof Element?e.target.closest('#flux-show,#domain-field,#motion-btn,#explore-toggle,button[data-choice],button[data-answer],#reveal-next,#next-reveal,#reveal,button[data-reveal]'):null;
      if(!b||!state.enabled||!current)return;
      const slide=current;
      requestAnimationFrame(()=>{
        if(!state.enabled||current!==slide||currentSlide()!==slide)return;
        refresh();
        const activate=target=>{if(!target||!slide.contains(target))return;for(const block of blocks)if(block===target||block.contains(target)||target.contains(block))setBlock(block,true)};
        if(b.id==='domain-field'){activate(get('domain-grid'));activate(get('domain-state'));activate(get('domain-applied-field'));}
        if(b.id==='flux-show'&&get('flux-show').textContent.startsWith('Dölj')){activate(get('flux-svg'));activate(get('flux-result'));activate(get('flux-mobile-labels'));}
        if(b.id==='motion-btn')activate(get('s5-svg'));
        if(b.id==='explore-toggle'&&get('explore-panel').classList.contains('open'))activate(get('explore-panel'));
        if(b.hasAttribute('data-choice')){activate(get('u-feedback'));activate(get('v-feedback'));}
        if(b.hasAttribute('data-answer'))activate(get(b.closest('[data-check]')?.dataset.check+'-feedback'));
        if(b.matches('#reveal-next,#next-reveal,#reveal,button[data-reveal]'))for(const part of slide.querySelectorAll('svg [data-reveal],svg .force-reveal,svg .trajectory-reveal,svg .field-reveal,svg .flux-result-reveal,svg #compass-needle'))if(visible(part)&&!previousGraphReveal.has(part))activate(part.ownerSVGElement);
      });
    },true);
    if(fy2ac)document.addEventListener('click',e=>{
      const b=e.target instanceof Element?e.target.closest('#phaseShow,#sineShow,#transformShow,button[data-reveal="heatAns"],#quiz button[data-v],#exitCheck'):null;
      if(!b||!state.enabled||!current?.contains(b))return;
      const slide=current;
      requestAnimationFrame(()=>{
        if(!state.enabled||current!==slide)return;
        refresh();
        const activate=target=>{if(!target)return;for(const block of blocks)if(block===target||block.contains(target)||target.contains(block))setBlock(block,true)};
        if(b.id==='phaseShow'){activate(get('phaseSvg'));activate(get('phaseRead'));}
        if(b.id==='sineShow'){activate(get('sineSvg'));activate(get('sineRead'));}
        if(b.id==='transformShow'){activate(get('transformSvg'));activate(get('transformRead'));}
        if(b.dataset.reveal==='heatAns'&&get('heatAns').classList.contains('open')){activate(get('powerSvg'));activate(get('heatRead'));}
        if(b.matches('#quiz button[data-v]'))activate(get('quizReply'));
        if(b.id==='exitCheck')activate(get('exitReply'));
      });
    },true);
    if(fy2em||fy2interference)document.addEventListener('click',e=>{
      const b=e.target instanceof Element?e.target.closest('button.investigate,button.reveal,#showSim'):null;
      if(!b||!state.enabled||!current?.contains(b))return;
      const slide=current;
      requestAnimationFrame(()=>{
        if(!state.enabled||current!==slide)return;
        refresh();
        const activate=target=>{if(!target)return;for(const block of blocks)if(block===target||block.contains(target)||target.contains(block))setBlock(block,true)};
        if(fy2em&&b.matches('.investigate')&&b.getAttribute('aria-pressed')==='true'){
          const id=b.dataset.sim;activate(get({distance:'sphere',medium:'mediumWave',pol:'polAxis'}[id])?.ownerSVGElement);
          activate(get({distance:'intensityResults',medium:'mediumResults',pol:'polResults'}[id]));
        }
        if(fy2em&&b.matches('.reveal')&&b.getAttribute('aria-expanded')==='true'&&get('crossAfter')?.getAttribute('visibility')==='visible'&&slide.contains(get('crossAfter')))activate(get('crossAfter').ownerSVGElement);
        if(fy2interference&&b.id==='showSim'&&!get('simFigure').hidden)activate(get('simFigure'));
      });
    },true);
    if(fy2diff)document.addEventListener('click',e=>{
      if(!state.enabled||!(e.target instanceof Element)||!e.target.closest('#mark-min'))return;
      // The original simulation changes the graph and its live result in the same click.
      // Show the requested markings and result immediately, without changing its calculations.
      requestAnimationFrame(()=>{
        if(!state.enabled||!current?.contains(get('mark-min')))return;
        refresh();
        const showing=get('mark-min').textContent.trim()==='Dölj markeringar';
        for(const target of [get('pattern'),get('model-result')]){
          const block=blocks.find(b=>b===target||b.contains(target));
          if(block)setBlock(block,showing);
        }
      });
    },true);
    if(chapter4)document.addEventListener('click',e=>{
      const b=e.target instanceof Element?e.target.closest('button[data-symmetry-step],button[data-circle-step],button[data-case-select],button[data-reveal],button[data-table-reveal]'):null;
      if(!b||!state.enabled||!current?.contains(b))return;
      const slide=current;
      const signature=s=>[...s.querySelectorAll('path,line,circle,rect,text,polygon,polyline')].filter(visible).map(x=>[x.localName,x.textContent,...['d','x','y','x1','y1','x2','y2','cx','cy','r','points'].map(k=>x.getAttribute(k))].join('|')).join('\n');
      const before=new Map([...slide.querySelectorAll('svg')].map(s=>[s,signature(s)]));
      requestAnimationFrame(()=>{
        if(current!==slide||!state.enabled)return;
        refresh();
        for(const [svg,sig] of before)if(signature(svg)!==sig){const block=blocks.find(x=>x.contains(svg));if(block)setBlock(block,true)}
        if(b.dataset.tableReveal){const table=get(b.dataset.tableReveal);if(table?.classList.contains('show-answer')){const block=blocks.find(x=>x.contains(table));if(block)setBlock(block,true)}}
      });
    },true);
    document.addEventListener('click',e=>{
      if(!(e.target instanceof Element)||ui.contains(e.target))return;
      if(!get('pf-panel').hidden)closePanel();
      if(e.defaultPrevented)return;
      const block=blockFor(e.target);
      if(!block)return;
      if(lastTouch?.block===block&&performance.now()-lastTouch.time<800){lastTouch=null;return}
      if(window.getSelection()?.toString())return;
      setBlock(block,!active.has(block));
    });
    const observer=new MutationObserver(records=>{
      if(records.some(rec=>{
        const el=rec.target instanceof Element?rec.target:rec.target.parentElement;
        return el&&!ui.contains(el)&&!el.closest('svg,canvas')&&
          (((fy2static||fy2outer||fy2bundled||fy1common)&&el===document.body&&rec.type==='attributes')||
          (rec.type==='childList'?Boolean(el.closest(slideSelector)||[...rec.addedNodes].some(n=>n instanceof Element&&(n.matches(slideSelector)||n.querySelector(slideSelector)))):Boolean(el.closest(slideSelector))));
      }))schedule();
    });
    observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','aria-hidden','open','aria-selected','data-mode']});
    window.addEventListener('pageshow',()=>{schedule();requestAnimationFrame(dockHandle)});
    window.addEventListener('resize',()=>{if(fy2outer||fy2bundled||fy1common){ui.removeAttribute('data-pf-docked');ui.removeAttribute('data-pf-footer');ui.style.removeProperty('--pf-dock-left');ui.style.removeProperty('--pf-dock-top');}requestAnimationFrame(dockHandle)});
    updateControls();refresh(false);
    if(jaflaEmbedded)parent.postMessage({type:'jafla:focus-ready'},new URL(location.href).origin);else sendJaflaFocus();
    function stripExport(copy){
      copy.querySelector('#pf-ui')?.remove();
      copy.querySelectorAll('[data-focus-asset]').forEach(e=>e.remove());
      /* Offline export cleanup begin */
      // Keep exported lessons self-contained; optional online support remains on the published page.
      copy.querySelectorAll('script[data-start-bridge-ht],[data-jafla-source-help],.lesson-start-bridge,#lesson-start-bridge-style,[data-jafla-source-status],[data-jafla-source-dialog],[data-jafla-source-frame],.jafla-source-figures,[src*="/jafla/"],[href*="/jafla/"],[id^="jafla-"],[id^="j15-"]').forEach(e=>e.remove());
      /* Offline export cleanup end */
      copy.removeAttribute('data-focus-pedagogical');
      for(const e of [copy,...copy.querySelectorAll('[data-pf-block],[data-pf-ink],[data-pf-graphic]')]){
        for(const a of [...e.attributes])if(a.name.startsWith('data-pf-'))e.removeAttribute(a.name);
        for(const prop of [...e.style])if(prop.startsWith('--pf-'))e.style.removeProperty(prop);
        if(e.hasAttribute('style')&&!e.getAttribute('style').trim())e.removeAttribute('style');
      }
    }
    window.PedagogicalFocus=Object.freeze({refresh:schedule,stripExport,version:1});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* HT dynamic loader begin */
/* Add HT start recalls and live Jafla to selected existing lessons without rewriting lesson HTML. */
(() => {
  'use strict';
  const routes = new Set([...new Set([..."mato1c/kapitel-3/vaxande-och-avtagande","mato1c/kapitel-3/extrempunkter-och-terrasspunkter","mato1c/kapitel-3/andraderivatan","mato1c/kapitel-3/andraderivatans-roll-for-grafen","mato1c/kapitel-3/funktionens-graf-och-derivatornas-grafer","mato1c/kapitel-3/storsta-och-minsta-varde","mato1c/kapitel-3/extremvardesproblem-polynomfunktioner","mato1c/kapitel-3/modellering-och-fler-extremvardesproblem","mato1c/kapitel-3/blandade-problem","mato1c/kapitel-3/deriverbarhet","mato1c/kapitel-3/primitiva-funktioner","mato1c/kapitel-3/primitiva-funktioner-med-villkor","mato1c/kapitel-3/integraler-och-area","mato1c/kapitel-3/integralberakning-med-primitiv-funktion","mato1c/kapitel-3/mer-om-integraler","mato1c/kapitel-3/tillampningar-av-integraler","ma4/kapitel-4/polar-multiplikation-division","ma4/kapitel-4/multiplicera-dividera-med-i","ma4/kapitel-4/de-moivre","ma4/kapitel-4/ekvationen-zn-a","ma4/kapitel-4/eulers-formel","ma4/kapitel-4/andragradsekvationer","ma4/kapitel-4/polynomdivision","ma4/kapitel-4/faktorsatsen","ma4/kapitel-4/hogre-grad","fy1/kapitel-8/coulombs-lag","fy1/kapitel-8/elektriska-kretsar","fy1/kapitel-8/serie-parallell","fy1/kapitel-8/effekt","fy1/kapitel-8/elektriska-falt","fy1/kapitel-8/potential","fy1/kapitel-9/standardmodellen","fy1/kapitel-9/elektromagnetisk-stralning","fy1/kapitel-9/isotoper-och-nuklider","fy1/kapitel-9/karnreaktioner","fy2/kapitel-2/vagor-aterblick","fy2/kapitel-3/elektriska-falt","fy2/kapitel-3/magnetism","fy2/kapitel-3/strom-ger-magnetfalt","fy2/kapitel-3/spolar-och-solenoider","fy2/kapitel-3/jordens-magnetfalt","fy2/kapitel-3/laddade-partiklar","fy2/kapitel-3/raknestuga-kraft-jordfalt",...["fy1/kapitel-2/si-systemet","fy1/kapitel-2/densitet","fy1/kapitel-2/matnoggrannhet","fy1/kapitel-2/storheter-och-enheter","fy1/kapitel-3/hastighet","fy1/kapitel-3/s-t-graf","fy1/kapitel-3/acceleration","fy1/kapitel-3/v-t-och-a-t-grafer","fy1/kapitel-3/hastigheten-for-en-vagn","fy1/kapitel-3/konstant-acceleration","fy1/kapitel-4/newtons-forsta-lag","fy1/kapitel-4/newtons-andra-lag","fy1/kapitel-4/olika-krafter","fy1/kapitel-4/vagn-och-vikt","fy1/kapitel-4/extra-ovning-newtons-lagar","fy1/kapitel-4/tyngdkraft-och-normalkraft","fy1/kapitel-4/phet-newtons-andra-lag","fy1/kapitel-4/hookes-lag-och-gravitationslagen","fy1/kapitel-4/friktion","fy1/kapitel-4/lutande-plan","fy1/kapitel-4/kraftmoment-och-tyngdpunkt","fy1/kapitel-4/extra-ovning-kraftkapitlet","fy1/kapitel-5/arbete-och-energi","fy1/kapitel-5/bokarbete-arbete-och-energi","fy1/kapitel-5/lage-och-rorelseenergi","fy1/kapitel-5/effekt-och-verkningsgrad","fy1/kapitel-5/extra-ovning-energi","fy1/kapitel-5/extra-vagnens-energi","fy1/kapitel-5/extra-vinschens-effekt","ma4/kapitel-1/forskjutna-kurvor","ma4/kapitel-1/summan-av-sinus-och-cosinus","ma4/kapitel-1/tangensfunktioner","ma4/kapitel-1/radianer-och-trigonometriska-ekvationer","ma4/kapitel-1/trigonometriska-modeller","ma4/kapitel-2/deriveringsregler-repetition","ma4/kapitel-2/derivatan-av-sinus-och-cosinus","ma4/kapitel-2/kedjeregeln","ma4/kapitel-2/produktregeln","ma4/kapitel-2/kvotregeln","ma4/kapitel-2/derivatan-av-exponential-och-logaritmfunktioner","ma5/kapitel-2/bevis/induktion/exempel","ma5/kapitel-3/repetition","ma5/kapitel-3/implicit-derivering","ma5/kapitel-3/partiell-integration","ma5/kapitel-3/substitution","ma5/kapitel-4/primitiva-funktioner","ma5/kapitel-4/verifiering","ma5/kapitel-4/homogena-forsta-ordningen","ma5/kapitel-4/inhomogena-forsta-ordningen","ma5/kapitel-4/homogena-andra-ordningen","ma5/kapitel-4/inhomogena-andra-ordningen","fy2/kapitel-4/rontgen","fy2/kapitel-4/partiklars-vagegenskaper","fy2/kapitel-4/atomens-elektronstruktur","fy2/kapitel-4/kvanttal-pauliprincipen","fy2/kapitel-5/grupparbete"]])]);
  const springRoutes = new Set(["fy1/kapitel-2/si-systemet","fy1/kapitel-2/densitet","fy1/kapitel-2/matnoggrannhet","fy1/kapitel-2/storheter-och-enheter","fy1/kapitel-3/hastighet","fy1/kapitel-3/s-t-graf","fy1/kapitel-3/acceleration","fy1/kapitel-3/v-t-och-a-t-grafer","fy1/kapitel-3/hastigheten-for-en-vagn","fy1/kapitel-3/konstant-acceleration","fy1/kapitel-4/newtons-forsta-lag","fy1/kapitel-4/newtons-andra-lag","fy1/kapitel-4/olika-krafter","fy1/kapitel-4/vagn-och-vikt","fy1/kapitel-4/extra-ovning-newtons-lagar","fy1/kapitel-4/tyngdkraft-och-normalkraft","fy1/kapitel-4/phet-newtons-andra-lag","fy1/kapitel-4/hookes-lag-och-gravitationslagen","fy1/kapitel-4/friktion","fy1/kapitel-4/lutande-plan","fy1/kapitel-4/kraftmoment-och-tyngdpunkt","fy1/kapitel-4/extra-ovning-kraftkapitlet","fy1/kapitel-5/arbete-och-energi","fy1/kapitel-5/bokarbete-arbete-och-energi","fy1/kapitel-5/lage-och-rorelseenergi","fy1/kapitel-5/effekt-och-verkningsgrad","fy1/kapitel-5/extra-ovning-energi","fy1/kapitel-5/extra-vagnens-energi","fy1/kapitel-5/extra-vinschens-effekt","ma4/kapitel-1/forskjutna-kurvor","ma4/kapitel-1/summan-av-sinus-och-cosinus","ma4/kapitel-1/tangensfunktioner","ma4/kapitel-1/radianer-och-trigonometriska-ekvationer","ma4/kapitel-1/trigonometriska-modeller","ma4/kapitel-2/deriveringsregler-repetition","ma4/kapitel-2/derivatan-av-sinus-och-cosinus","ma4/kapitel-2/kedjeregeln","ma4/kapitel-2/produktregeln","ma4/kapitel-2/kvotregeln","ma4/kapitel-2/derivatan-av-exponential-och-logaritmfunktioner","ma5/kapitel-2/bevis/induktion/exempel","ma5/kapitel-3/repetition","ma5/kapitel-3/implicit-derivering","ma5/kapitel-3/partiell-integration","ma5/kapitel-3/substitution","ma5/kapitel-4/primitiva-funktioner","ma5/kapitel-4/verifiering","ma5/kapitel-4/homogena-forsta-ordningen","ma5/kapitel-4/inhomogena-forsta-ordningen","ma5/kapitel-4/homogena-andra-ordningen","ma5/kapitel-4/inhomogena-andra-ordningen","fy2/kapitel-4/rontgen","fy2/kapitel-4/partiklars-vagegenskaper","fy2/kapitel-4/atomens-elektronstruktur","fy2/kapitel-4/kvanttal-pauliprincipen","fy2/kapitel-5/grupparbete"]);
  const springJaflaRoutes = new Set(["fy1/kapitel-2/si-systemet","fy1/kapitel-2/densitet","fy1/kapitel-2/matnoggrannhet","fy1/kapitel-2/storheter-och-enheter","fy1/kapitel-3/hastighet","fy1/kapitel-3/s-t-graf","fy1/kapitel-3/acceleration","fy1/kapitel-3/v-t-och-a-t-grafer","fy1/kapitel-3/hastigheten-for-en-vagn","fy1/kapitel-3/konstant-acceleration","fy1/kapitel-4/newtons-forsta-lag","fy1/kapitel-4/olika-krafter","fy1/kapitel-4/vagn-och-vikt","fy1/kapitel-4/extra-ovning-newtons-lagar","fy1/kapitel-4/tyngdkraft-och-normalkraft","fy1/kapitel-4/phet-newtons-andra-lag","fy1/kapitel-4/hookes-lag-och-gravitationslagen","fy1/kapitel-4/friktion","fy1/kapitel-4/lutande-plan","fy1/kapitel-4/kraftmoment-och-tyngdpunkt","fy1/kapitel-4/extra-ovning-kraftkapitlet","fy1/kapitel-5/arbete-och-energi","fy1/kapitel-5/bokarbete-arbete-och-energi","fy1/kapitel-5/lage-och-rorelseenergi","fy1/kapitel-5/effekt-och-verkningsgrad","fy1/kapitel-5/extra-ovning-energi","fy1/kapitel-5/extra-vagnens-energi","fy1/kapitel-5/extra-vinschens-effekt","ma4/kapitel-1/forskjutna-kurvor","ma4/kapitel-1/summan-av-sinus-och-cosinus","ma4/kapitel-1/tangensfunktioner","ma4/kapitel-1/radianer-och-trigonometriska-ekvationer","ma4/kapitel-1/trigonometriska-modeller","ma4/kapitel-2/deriveringsregler-repetition","ma4/kapitel-2/derivatan-av-sinus-och-cosinus","ma4/kapitel-2/kedjeregeln","ma5/kapitel-2/bevis/induktion/exempel","ma5/kapitel-3/repetition","ma5/kapitel-3/implicit-derivering","ma5/kapitel-3/partiell-integration","ma5/kapitel-3/substitution","ma5/kapitel-4/primitiva-funktioner","ma5/kapitel-4/verifiering","ma5/kapitel-4/homogena-forsta-ordningen","ma5/kapitel-4/inhomogena-forsta-ordningen","ma5/kapitel-4/homogena-andra-ordningen","ma5/kapitel-4/inhomogena-andra-ordningen","fy2/kapitel-4/rontgen","fy2/kapitel-4/partiklars-vagegenskaper","fy2/kapitel-4/atomens-elektronstruktur","fy2/kapitel-4/kvanttal-pauliprincipen","fy2/kapitel-5/grupparbete"]);
  const parts = location.pathname.split('/').filter(Boolean);
  const courseIndex = parts.findIndex(part => ['mato1c','ma4','fy1','fy2','ma5'].includes(part));
  if (courseIndex < 0) return;
  const route = parts.slice(courseIndex).join('/');
  if (!routes.has(route)) return;
  if (document.querySelector('script[data-start-bridge-ht],script[data-start-bridge-vt]')) return;
  const own = document.currentScript || [...document.scripts].find(script => {
    try { return new URL(script.src, location.href).pathname.endsWith('/gemensamt/fokuslage.js'); } catch { return false; }
  });
  if (!own?.src) return;
  const base = new URL('.', own.src);
  const bridge = document.createElement('script');
  bridge.src = new URL(springRoutes.has(route) ? 'start-brygga-vt.js' : 'start-brygga-ht.js', base).href;
  bridge.async = false;
  bridge.defer = true;
  bridge.dataset[springRoutes.has(route) ? 'startBridgeVt' : 'startBridgeHt'] = '';
  const addJafla = () => {
    if (springRoutes.has(route) && !springJaflaRoutes.has(route)) return;
    if (document.querySelector('script[data-jafla-source-help],script[data-jafla-vecka4],#jafla-drawer,#jafla-inline,#j15-open,#j15-open-v4,#j15-dialog,#j15-dialog-v4')) return;
    const launcher = document.createElement('script');
    launcher.src = new URL('../jafla/vecka4/launcher.js', base).href;
    launcher.async = false;
    launcher.defer = true;
    launcher.dataset.jaflaSourceHelp = '';
    document.head.append(launcher);
  };
  bridge.addEventListener('load', addJafla, { once: true });
  bridge.addEventListener('error', addJafla, { once: true });
  document.head.append(bridge);
})();
/* HT dynamic loader end */
