import {chromium,webkit} from 'playwright';import assert from 'node:assert/strict';
const b=await(process.env.ENGINE==='webkit'?webkit:chromium).launch(),p=await b.newPage();
try{await p.goto((process.env.JAFLA_V4_ORIGIN||'http://127.0.0.1:8874')+'/jafla/vecka4/');let count=0;
for(let serial=0;serial<12;serial++){
 const result=await p.evaluate(serial=>{const q=task('ambiguous',1,serial),div=document.createElement('div');div.innerHTML=q.figure;const svg=div.querySelector('svg'),circle=svg.querySelector('circle'),path=svg.querySelector('path'),nums=path.getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number),cx=+circle.getAttribute('cx'),cy=+circle.getAttribute('cy'),r=+circle.getAttribute('r'),dy=nums[1]-cy,disc=r*r-dy*dy;const xs=disc< -1e-8?[]:disc<1e-8?[cx]:[cx-Math.sqrt(disc),cx+Math.sqrt(disc)];return {expected:Number(q.expected),valid:xs.filter(x=>x>nums[0]+1e-7).length,end:nums[2],circleRight:cx+r,box:svg.getAttribute('viewBox')}} ,serial);
 assert.equal(result.valid,result.expected,'actual circle/ray intersections '+serial);assert(result.end>=result.circleRight-1e-8,'ray reaches every possible intersection');count++;
 const pair=await p.evaluate(serial=>{const q=task('ambiguous',2,serial),div=document.createElement('div');div.innerHTML=q.figure;const c=div.querySelector('circle'),cx=+c.getAttribute('cx'),cy=+c.getAttribute('cy'),r=+c.getAttribute('r'),distance=Math.sqrt(r*r-(240-cy)**2);return {expected:q.pairAngles,actual:[cx-distance,cx+distance].map(x=>Math.acos((x-cx)/r)*180/Math.PI).sort((a,b)=>a-b)}} ,serial);
 assert(pair.actual.every((x,i)=>Math.abs(x-pair.expected[i])<.005001),'angle from actual diagram '+serial);count++;
}
for(const width of [390,768,1280,1920]){
 await p.setViewportSize({width,height:width===390?844:width===1280?800:1080});await p.locator('#lesson').selectOption('sine');await p.locator('#topic').selectOption('0');
 const data=await p.locator('#visual svg').evaluate(svg=>{const points=svg.querySelector('path').getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number);const [cx,cy,ax,ay,bx,by]=points,dx=bx-ax,dy=by-ay,t=((cx-ax)*dx+(cy-ay)*dy)/(dx*dx+dy*dy),hx=ax+t*dx,hy=ay+t*dy;return {ratio:Math.hypot(cx-hx,cy-hy)/Math.hypot(cx-ax,cy-ay),labels:[...svg.querySelectorAll('foreignObject')].map(e=>{const r=e.getBoundingClientRect();return {width:r.width,height:r.height,math:!!e.querySelector('math')}})}});
 assert(Math.abs(data.ratio-.5)<1e-10,'drawn height matches sine of 30');assert(data.labels.every(x=>x.width>0&&x.height>0&&x.math));count++;
 await p.locator('#lesson').selectOption('probability');await p.locator('#topic').selectOption('1');assert(await p.locator('#visual svg').evaluate(svg=>[...svg.querySelectorAll('text')].every(e=>{const box=e.getBBox();return box.y>=0&&box.y+box.height<=300})),'all coin-tree labels inside diagram');count++;
 await p.locator('#topic').selectOption('4');const bars=await p.locator('#visual svg').evaluate(svg=>({balls:svg.querySelectorAll('circle').length,dividers:svg.querySelectorAll('path').length}));const given=Number((await p.locator('#prompt').textContent()).match(/Välj (\d+) kulor/)[1]);assert.equal(bars.balls,given);assert.equal(bars.dividers,2);count++;
}
console.log('PASS',count,'independent drawn circle intersections, angles, height ratios, native MathML labels and unclipped tree labels');}finally{await b.close()}
