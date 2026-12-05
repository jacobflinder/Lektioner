(()=>{'use strict';
const root=document.querySelector('.attenuation-model');if(!root)return;
const get=id=>root.querySelector('#'+id),input=get('att-x'),feedback=get('att-feedback'),button=get('att-reveal'),slide=root.closest('.slide');
const fraction=x=>Math.exp(-0.063*x),gx=x=>50+260*x/30,gy=x=>175-150*fraction(x);
get('att-curve').setAttribute('d',Array.from({length:121},(_,i)=>{const x=i/4;return (i?'L':'M')+gx(x)+' '+gy(x)}).join(' '));
function render(reveal=false){const x=Number(input.value),t=fraction(x),end=135+3*x;
get('att-x-value').textContent=x+' mm';
get('att-screen').setAttribute('width',3*x);get('att-screen').style.display=x?'':'none';
get('att-screen-label').setAttribute('x',135+1.5*x);get('att-screen-label').textContent=x?'Blyskärm':'Ingen skärm';
get('att-out').setAttribute('x1',end);get('att-out').setAttribute('stroke-width',16*t);
get('att-point').setAttribute('cx',gx(x));get('att-point').setAttribute('cy',gy(x));
get('att-guides').setAttribute('d','M50 '+gy(x)+' H'+gx(x)+' V175');
get('att-beam-result').style.display='';get('att-question').style.display='none';
feedback.hidden=false;get('att-result').hidden=!reveal;button.setAttribute('aria-expanded',String(reveal));
get('att-result').textContent=reveal?'Vid '+x+' mm passerar '+(100*t).toFixed(1).replace('.',',')+' % av primärstrålningen.':'';
button.textContent=reveal?'Dölj beräknat värde':'Visa beräknat värde';}
input.addEventListener('input',()=>render(false));button.addEventListener('click',()=>render(get('att-result').hidden));
slide.addEventListener('lesson:reset',()=>{input.value=10;render(false)});render(false);
})();