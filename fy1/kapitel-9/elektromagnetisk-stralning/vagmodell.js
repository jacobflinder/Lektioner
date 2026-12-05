(()=>{'use strict';const root=document.querySelector('.em-wave-model');if(!root)return;
const g=id=>root.querySelector('#'+id),input=g('em-lambda'),btn=g('em-values'),out=g('em-numeric');
const c=299792458,h=6.62607015e-34,e=1.602176634e-19;
function draw(reveal=false){const nm=Number(input.value),f=c/(nm*1e-9),E=h*f/e,period=310*nm/1200;
g('em-lambda-label').textContent=nm+' nm';
g('em-wave-path').setAttribute('d',Array.from({length:241},(_,i)=>(i?'L':'M')+(25+310*i/240)+' '+(67-26*Math.sin(2*Math.PI*1200*i/240/nm))).join(' '));
g('em-wavelength').setAttribute('d','M25 99V108 M25 104H'+(25+period)+' M'+(25+period)+' 99V108');g('em-wavelength-label').setAttribute('x',25+period/2);
g('em-frequency-bar').setAttribute('width',310*f/1e15);g('em-energy-bar').setAttribute('width',310*E/5);
out.hidden=!reveal;out.textContent=reveal?'f ≈ '+(f/1e12).toLocaleString('sv-SE',{maximumFractionDigits:0})+' THz · E ≈ '+E.toLocaleString('sv-SE',{minimumFractionDigits:2,maximumFractionDigits:2})+' eV':'';
btn.setAttribute('aria-expanded',String(reveal));btn.textContent=reveal?'Dölj beräknade värden':'Visa beräknade värden';}
input.addEventListener('input',()=>draw(false));btn.addEventListener('click',()=>draw(out.hidden));root.closest('.slide').addEventListener('lesson:reset',()=>{input.value=600;draw(false)});draw();
})();