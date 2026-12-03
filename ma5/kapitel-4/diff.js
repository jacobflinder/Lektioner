'use strict';
for(const root of document.querySelectorAll('[data-diff-graph]')){
 const kind=root.dataset.diffGraph,svg=root.querySelector('svg'),slider=root.querySelector('input'),out=root.querySelector('output'),reset=root.querySelector('button'),curve=svg.querySelector('.curve'),refs=[...svg.querySelectorAll('.reference')],pt=svg.querySelector('circle');const cfg={family:[-4,4,-5,12],cool:[0,65,0,45],hom:[0,4,-5,8],inhom:[0,3,-3,10],roots:[0,1.5,-25,25],max:[-1.6,1.6,-30,1],second:[0,1,-10,12]}[kind];const [xmin,xmax,ymin,ymax]=cfg,px=x=>38+292*(x-xmin)/(xmax-xmin),py=y=>12+160*(ymax-y)/(ymax-ymin);
 const fmt=n=>n.toLocaleString('sv-SE',{maximumFractionDigits:2});function path(f){let d='';for(let i=0;i<=200;i++){const x=xmin+(xmax-xmin)*i/200,y=f(x);d+=(i?'L':'M')+px(x).toFixed(2)+' '+py(y).toFixed(2)+' '}return d}
 svg.querySelector('[data-xaxis]').setAttribute('d','M38 '+py(0)+'H330');svg.querySelector('[data-yaxis]').setAttribute('d','M'+px(0)+' 12V172');
 function update(){const k=+slider.value;let f,g,h,x=0;
 if(kind==='family'){f=x=>x*x/2+x+k;g=x=>x*x/2+x-2;h=x=>x*x/2+x+2;out.textContent='C = '+fmt(k)+' · y(0) = '+fmt(k)}
 if(kind==='cool'){f=x=>37*Math.exp(-.013*x);g=x=>25;x=k;out.textContent='x = '+fmt(k)+' min · y = '+fmt(f(k))+' °C'}
 if(kind==='hom'){f=x=>k*Math.exp(-x);g=x=>Math.exp(-x);out.textContent='C = '+fmt(k)+' · y(0) = '+fmt(k)}
 if(kind==='inhom'){f=x=>k*Math.exp(-5*x)+3*x;g=x=>k*Math.exp(-5*x);h=x=>3*x;out.textContent='C = '+fmt(k)+' · y(0) = '+fmt(k)}
 if(kind==='roots'){f=k===0?x=>Math.exp(4*x)/10+Math.exp(2*x):k===1?x=>Math.exp(2*x)*(x+1):x=>Math.exp(2*x)*Math.cos(4*x);out.textContent=['Två reella rötter: C = 0,1, D = 1','Dubbelrot: C = 1, D = 1','Komplexa rötter: C = 1, D = 0'][k]}
 if(kind==='max'){f=x=>-2*Math.exp(x)-Math.exp(-2*x);x=k;out.textContent='x = '+fmt(k)+' · y = '+fmt(f(k))}
 if(kind==='second'){f=x=>k*Math.exp(5*x)/100+Math.exp(-x)-2;g=x=>k*Math.exp(5*x)/100+Math.exp(-x);h=x=>-2;out.textContent='C = '+fmt(k/100)+' · D = 1'}
 curve.setAttribute('d',path(f));for(const [i,r] of refs.entries()){const fn=[g,h][i];r.setAttribute('d',fn?path(fn):'')}if(pt){pt.setAttribute('cx',px(x));pt.setAttribute('cy',py(f(x)));pt.style.visibility=f(x)>=ymin&&f(x)<=ymax?'visible':'hidden'}slider.setAttribute('aria-valuetext',out.textContent)}
 slider.addEventListener('input',update);function restore(){slider.value=slider.defaultValue;update()}reset.addEventListener('click',restore);root.closest('details')?.addEventListener('toggle',()=>{if(!root.closest('details').open)restore()});update()
}
for(const button of document.querySelectorAll('[data-diff-jump]'))button.addEventListener('click',()=>{const jump=document.querySelector('#jump');jump.value=button.dataset.diffJump;jump.dispatchEvent(new Event('change'))});
