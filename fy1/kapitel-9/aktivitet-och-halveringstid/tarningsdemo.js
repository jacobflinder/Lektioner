/* Digital reserv för Jacobs fysiska 20-tärningsdemo.
 * Allt sker lokalt i webbläsaren, utan spårning eller sparade elevsvar. */
(() => {
  'use strict';
  const root=document.getElementById('dice-sim');
  const rollButton=document.getElementById('dice-roll');
  const resetButton=document.getElementById('dice-reset');
  const tiles=document.getElementById('dice-tiles');
  const status=document.getElementById('dice-status');
  const history=document.getElementById('dice-history');
  const roundLabel=document.getElementById('dice-round');
  if(!root||!rollButton||!resetButton||!tiles||!status||!history||!roundLabel)return;
  const labels=['','⚀','⚁','⚂','⚃','⚄','⚅'];
  let dice=[];
  let round=0,observed=[];
  function row(number, actual, expected){
    const tr=document.createElement('tr');
    for(const value of [number,actual,expected]){
      const cell=document.createElement('td');cell.innerHTML='<math xmlns="http://www.w3.org/1998/Math/MathML"><mn>'+String(value)+'</mn></math>';tr.appendChild(cell);
    }
    history.appendChild(tr);
  }
  function drawGraph(){
    const plot=document.getElementById('dice-plot');if(!plot)return;
    const max=Math.max(10,Math.ceil(round/10)*10),X=n=>35+300*n/max,Y=n=>180-150*n/20;
    const make=(tag,attrs,text)=>{const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));if(text!==undefined)el.textContent=text;plot.append(el);if(tag==='text'&&typeof text==='number'){const fo=document.createElementNS('http://www.w3.org/2000/svg','foreignObject');for(const [k,v] of Object.entries({x:Number(attrs.x)-(attrs['text-anchor']==='end'?27:14),y:Number(attrs.y)-13,width:28,height:18}))fo.setAttribute(k,String(v));const div=document.createElementNS('http://www.w3.org/1999/xhtml','div');div.style.cssText='font:11px system-ui;color:#244e5e;text-align:center';div.innerHTML='<math xmlns="http://www.w3.org/1998/Math/MathML"><mn>'+text+'</mn></math>';fo.append(div);el.replaceWith(fo);}};
    plot.replaceChildren();
    make('path',{d:'M35 30V180H335',stroke:'#42636f',fill:'none'});
    make('text',{x:35,y:18,'font-size':12,fill:'#244e5e'},'Antal kvar');
    for(const n of [0,5,10,15,20]){make('path',{d:'M35 '+Y(n)+'H335',stroke:'#cfdee3'});make('text',{x:29,y:Y(n)+4,'text-anchor':'end','font-size':11,fill:'#244e5e'},n);}
    for(let n=0;n<=max;n+=max/5)make('text',{x:X(n),y:196,'text-anchor':'middle','font-size':11,fill:'#244e5e'},n);
    make('text',{x:335,y:215,'text-anchor':'end','font-size':11,fill:'#244e5e'},'Omgång n');
    make('path',{d:Array.from({length:121},(_,i)=>{const n=max*i/120;return (i?'L':'M')+X(n)+' '+Y(20*Math.pow(.5,n))}).join(' '),fill:'none',stroke:'#a9653e','stroke-width':2,'stroke-dasharray':'5 4'});
    make('path',{d:observed.map((n,i)=>(i?'L':'M')+X(i)+' '+Y(n)).join(' '),fill:'none',stroke:'#147e9c','stroke-width':2});
    observed.forEach((n,i)=>make('circle',{cx:X(i),cy:Y(n),r:4,fill:'#147e9c','data-round':i,'data-count':n}));
  }
  function update(){drawGraph();
    tiles.replaceChildren();
    dice.forEach((d,i)=>{
      const el=document.createElement('span');el.className='die'+(d.alive?'':' out');
      el.textContent=d.alive?(d.face?labels[d.face]:'·'):'×';
      el.setAttribute('aria-label','Tärning '+(i+1)+': '+(d.alive?(d.face?'visar '+d.face:'ännu inte kastad'):'bortplockad'));
      tiles.appendChild(el);
    });
    const alive=dice.filter(d=>d.alive).length;
    const numberMath=v=>'<math xmlns="http://www.w3.org/1998/Math/MathML"><mn>'+v+'</mn></math>';roundLabel.innerHTML='Omgång '+numberMath(round);
    status.innerHTML='Kvar: <span class="result-value">'+numberMath(alive)+' av '+numberMath(20)+'</span> · Förväntat efter '+numberMath(round)+' omgångar: '+numberMath((20*Math.pow(.5,round)).toLocaleString('sv-SE',{maximumFractionDigits:2}))+'.';
    tiles.setAttribute('aria-label',alive+' av 20 tärningar kvar efter '+round+' omgångar');
    rollButton.disabled=alive===0||round>=30;
  }
  function reset(){
    round=0;observed=[20];dice=Array.from({length:20},()=>({alive:true,face:0}));
    history.replaceChildren();row(0,20,20);update();
  }
  function roll(){
    if(!dice.some(d=>d.alive)||round>=30)return;
    round++;
    for(const die of dice){
      if(!die.alive)continue;
      die.face=1+Math.floor(Math.random()*6);
      if(die.face%2===0)die.alive=false;
    }
    observed.push(dice.filter(d=>d.alive).length);row(round,observed[observed.length-1],(20*Math.pow(.5,round)).toLocaleString('sv-SE',{maximumFractionDigits:2}));
    update();
  }
  rollButton.addEventListener('click',roll);
  resetButton.addEventListener('click',reset);
  root.closest('.slide').addEventListener('lesson:reset',reset);
  reset();
})();
