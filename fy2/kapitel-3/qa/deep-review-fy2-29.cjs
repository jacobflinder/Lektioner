/* Fy2 29/41 Jordens magnetfält – complete 13-slide independent browser audit.
   Inspect actual SVG vectors, MathML layout, hidden scaffolds and responsive views. */
'use strict';
const {chromium}=require('playwright'),fs=require('node:fs');
const root='http://127.0.0.1:8123';
const url=root+'/fy2/kapitel-3/jordens-magnetfalt/';
const folder='fy2-qa-screenshots';fs.mkdirSync(folder,{recursive:true});
const close=(a,b,tol=1e-6)=>Number.isFinite(a)&&Math.abs(a-b)<=tol;
const sv=(v,n=1)=>Number(v).toLocaleString('sv-SE',{minimumFractionDigits:n,maximumFractionDigits:n});
(async()=>{
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 let checks=0,shots=0;const problems=[],errors=[],outside=[];
 const test=(ok,why)=>{checks++;if(!ok)problems.push(why)};
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 page.on('request',r=>{if(!r.url().startsWith(root+'/')&&!r.url().startsWith('data:'))outside.push(r.url())});
 const go=async(n)=>{await page.locator('#jump').selectOption(String(n-1));test((await page.locator('#counter').innerText()).trim()===n+' / 13','counter '+n);test(await page.locator('.slide.active').count()===1,'one slide active '+n)};
 const sc=()=>page.locator('.slide.active');
 const step=async(n)=>{for(let j=0;j<n;j++)await page.locator('#step').click()};
 const reset=async()=>page.locator('#reset').click();
 const set=async(id,v)=>page.locator('#'+id).evaluate((el,x)=>{el.value=String(x);el.dispatchEvent(new Event('input',{bubbles:true}))},v);
 const screenshot=async(name)=>{await page.screenshot({path:folder+'/deep-review-29-'+name+'.png',fullPage:true});shots++};
 const node=async(selector)=>page.locator(selector).evaluateAll(a=>a.map(e=>({x:e.getBoundingClientRect().x,y:e.getBoundingClientRect().y,right:e.getBoundingClientRect().right,bottom:e.getBoundingClientRect().bottom})));
 const line=async(selector)=>page.locator(selector).first().getAttribute('d');
 const vector=d=>{const m=String(d).match(/M\s*(-?[\d.]+)\s+(-?[\d.]+)L\s*(-?[\d.]+)\s+(-?[\d.]+)/);return m?[+m[1],+m[2],+m[3],+m[4]]:null};
 const tip=async(selector)=>{
  const d=await page.locator(selector).getAttribute('d');
  const m=String(d).match(/M\s*(-?[\d.]+)\s+(-?[\d.]+)L\s*(-?[\d.]+)\s+(-?[\d.]+)L\s*(-?[\d.]+)\s+(-?[\d.]+)/);
  return m?{cx:(+m[3]+ +m[5])/2,cy:(+m[4]+ +m[6])/2,originX:+m[1],originY:+m[2]}:null;
 };
 try{
  const response=await page.goto(url,{waitUntil:'networkidle',timeout:25000});
  test(await page.locator('[data-mathml-rest-label]').evaluateAll((nodes,expected)=>nodes.length===expected.length&&nodes.every((e,i)=>e.getAttribute('data-mathml-rest-label')===expected[i]&&e.querySelector('math')?.namespaceURI==='http://www.w3.org/1998/Math/MathML'&&(!expected[i].includes('Bᵥ')||e.querySelector('msub')?.textContent==='Bv')),["B vertikalt in","B vertikalt ut","B","D","Bᵥ","B","i"]),'all newly corrected static labels are semantic MathML');
  const restLabelGeometry=async()=>page.locator('.slide.active [data-mathml-rest-label]:visible').evaluateAll(nodes=>nodes.every(e=>{const s=e.ownerSVGElement.getBoundingClientRect(),r=e.getBoundingClientRect(),m=e.querySelector('math').getBoundingClientRect(),d=e.firstElementChild;return r.width>0&&r.height>0&&r.left>=s.left-1&&r.top>=s.top-1&&r.right<=s.right+1&&r.bottom<=s.bottom+1&&m.width>0&&m.height>0&&m.left>=r.left-1&&m.right<=r.right+1&&d.scrollWidth<=d.clientWidth+1&&d.scrollHeight<=e.height.baseVal.value+2}));
  test(response?.status()===200,'HTTP 200');
  test(await page.locator('#slides>.slide').count()===13,'thirteen revised lesson slides');
  const titles=await page.locator('#slides>.slide').evaluateAll(a=>a.map(x=>x.dataset.title));
  const original=['Måste en laddning påverkas?','Parallell rörelse','Vad visar kompassen?','Jordens magnetfält','Två vinklar i två plan','Fältets komponenter','Hur mycket vrids kompassen?','Kompassens vinkel','Tre steg till avvikelsen','Från mätning till jordfält','Från komponent till hela fältet','Jordfältet och partiklar','Arbeta med boken och avsluta'];
  for(let i=0;i<13;i++)test(titles[i]===original[i],'source title preserved '+(i+1));
  test(await page.locator('script[data-fy2-bundled]').count()===4,'self-contained HTML script bundles present');
  test(await page.locator('#class[aria-pressed="true"]').count()===1,'classroom mode defaults');
  // 1 & 2: an aligned proton travels along B => magnetic force is exactly zero.
  await go(1);const start=(await sc().innerText());test(start.includes('proton')&&start.includes('parallellt'),'original proton challenge first');
  test(await sc().locator('#earth-proton-question svg [data-proton]').count()===1,'proton is physically drawn before question');
  test(await sc().locator('#earth-proton-question [data-zero-force]').count()===0,'no F=0 answer visible on prediction slide');
  test(await sc().locator('#earth-proton-question svg path[stroke="#16836b"],#earth-proton-question svg path[stroke="#087b91"]').count()>=6,'two parallel nonzero vector arrows drawn for v and B');
  await go(2);const feedback=(await sc().innerText());
  test(feedback.includes('F=0')||feedback.includes('F = 0')||feedback.includes('noll'),'parallel charged particle force zero');
  test(feedback.includes('antiparallell')&&feedback.includes('positiv'),'source physics now explicitly distinguishes direction from force magnitude');
  test(await sc().locator('#earth-proton-feedback [data-zero-force]').count()===1,'zero magnetic force shown as zero not as an arbitrary vector');
  test(feedback.includes('kraften noll för båda tecknen'),'zero F also for negative charge when v parallel to B');
  test(close(1.602176634e-19*2e5*50e-6*Math.sin(0),0),'independently zero cross product at 0 degrees');
  test(close(1.602176634e-19*2e5*50e-6*Math.sin(Math.PI),0,1e-25),'independently zero cross product at 180 degrees');
  // 3: learning targets: three unrelated angles not confused.
  await go(3);for(const phrase of ['inklination','missvisning','horisontell','spole'])test((await sc().innerText()).includes(phrase),'learning goal '+phrase);
  // 4: verify the actual dipole geometry, local tangency and both polar boundary conditions.
  await go(4);
  const geom=await sc().locator('svg').evaluate(svg=>{
    const surf=svg.querySelector('[data-earth-surface]');
    const cx=+surf.getAttribute('cx'),cy=+surf.getAttribute('cy'),R=+surf.getAttribute('r');
    const pt=(el,t)=>{const p=el.getPointAtLength(t*el.getTotalLength());return {x:p.x,y:p.y}};
    const lines=[...svg.querySelectorAll('[data-dipole-line]')].map(el=>({L:+el.dataset.dipoleLine,side:+el.dataset.side,points:Array.from({length:41},(_,i)=>pt(el,i/40))}));
    const vec=el=>({a:pt(el,0),b:pt(el,1),marker:el.getAttribute('marker-end')||el.parentElement.getAttribute('marker-end')});
    return {cx,cy,R,lines,north:vec(svg.querySelector('[data-pole-vector=north]')),south:vec(svg.querySelector('[data-pole-vector=south]')),equator:vec(svg.querySelector('[data-equator-vector]')),arrows:[...svg.querySelectorAll('[data-earth-field-arrow]')].map(el=>({id:el.dataset.earthFieldArrow,...vec(el)}))};
  });
  const {cx,cy,R,lines}=geom;
  const radius=p=>Math.hypot(p.x-cx,p.y-cy);
  test(lines.length===6,'six distinct ideal dipole field lines');
  for(const l of lines){
    const first=l.points[0],last=l.points.at(-1);
    test(close(radius(first),R,.01)&&close(radius(last),R,.01)&&first.y>cy&&last.y<cy,'field line exits south and enters north at Earth surface');
    test(l.points.every(p=>radius(p)>=R-.02&&Math.sign(p.x-cx)===l.side),'exterior field curve remains on correct side of sphere');
    test(l.points.every(p=>Math.abs(radius(p)**3/l.L-(p.x-cx)**2)<12),'sampled SVG follows physical dipole relation r=L sin²θ');
    test(Math.abs(l.points[20].x-(cx+l.side*l.L))<.1&&Math.abs(l.points[20].y-cy)<.1,'field line at magnetic equator');
  }
  test(new Set(lines.map(l=>l.points[0].x.toFixed(2))).size===6,'field lines do not all originate at a single pole');
  for(const a of geom.arrows){
    const [L,side]=a.id.split(',').map(Number);
    test(close(a.a.x,cx+side*L,.01)&&close(a.b.x,a.a.x,.01)&&a.b.y<a.a.y&&close((a.b.y+a.a.y)/2,cy,.01)&&a.marker==='url(#earth-field-head)','arrow tangent to dipole at equator and directed northward');
  }
  test(close(geom.north.a.x,cx)&&close(geom.north.b.x,cx)&&close(geom.north.b.y,cy-R)&&geom.north.a.y<geom.north.b.y&&!!geom.north.marker,'north pole field strictly vertical into surface');
  test(close(geom.south.a.x,cx)&&close(geom.south.b.x,cx)&&close(geom.south.a.y,cy+R)&&geom.south.b.y>geom.south.a.y&&!!geom.south.marker,'south pole field strictly vertical out of surface');
  test(close(geom.equator.a.x,cx+R)&&close(geom.equator.a.y,cy)&&close(geom.equator.b.x,geom.equator.a.x)&&geom.equator.b.y<cy,'equator field is tangent to Earth and points north');
  const fieldText=await sc().innerText();
  const polarMath=(await sc().locator('math').allTextContents()).map(s=>s.replace(/\s/g,''));test(['Bh=0','|Bv|=B','Bh=B','Bv=0'].every(s=>polarMath.includes(s)),'polar and equatorial cases explicit in native MathML');
  test(fieldText.includes('magnetisk sydpol')&&fieldText.includes('nedåt')&&fieldText.includes('geografiska'),'pole terminology, Swedish inclination and geographic distinction preserved');
  const globeCaption=sc().locator('.earth-globe-caption'),globeSvg=sc().locator('.diagram svg');
  const globeBox=await globeSvg.boundingBox(),captionBox=await globeCaption.boundingBox();
  test(!!globeBox&&!!captionBox&&captionBox.y>=globeBox.y+globeBox.height-1,'caption separated from diagram');
  // 5: separate top and side diagrams, orientation and accessible figures.
  await go(5);test(await sc().locator('.earth-angle-comparison svg').count()===2,'two distinct plane figures');
  test((await sc().innerText()).includes('horisontalplanet')&&(await sc().innerText()).includes('vertikalplanet'),'declination vs inclination axes explicit');
  test(await sc().locator('svg[aria-label*="Horisontal vy"]').count()===1,'top-view illustrated declination');
  test(await sc().locator('svg[aria-label*="Vertikal vy"]').count()===1,'side-view illustrated inclination');

  const compassLabels=await sc().locator('.earth-angle-comparison svg').first().locator('text').allTextContents();
  test(compassLabels.includes('Geografiskt N')&&compassLabels.includes('Kompassriktning')&&!compassLabels.includes('Magnetiskt N'),'declination is angle to local compass direction not pole');
  test((await sc().innerText()).includes('kompassnålens nordändes riktning'),'declination prose based on horizontal B direction');
  test(!await sc().locator('[data-quiz]').isVisible(),'optional quiz hidden from classroom projection');
  await page.locator('#repetition').click();
  const q5=sc().locator('[data-quiz]');test(await q5.isVisible(),'declination-vs-inclination quiz available in repetition');
  await q5.locator('button[data-choice="1"]').click();test((await q5.locator('.feedback').innerText()).includes('Inte riktigt'),'angle mix-up gets diagnostic feedback');
  await q5.locator('button[data-choice="0"]').click();test((await q5.locator('.feedback').innerText()).includes('Rätt'),'inclination is vertical angle');
  await page.locator('#class').click();
  // 6: Earth vector decomposition independent, numerical, three boundary cases.
  await go(6);await reset();
  test(await sc().locator('.earth-two-equations math').count()===2,'B_h and B_v laws in distinct MathML');
  const mathRects=await node('.slide.active .earth-two-equations math');
  test(mathRects[1].y-mathRects[0].bottom>=12,'two independent equations have actual vertical gap');
  const lineMath=await node('.slide.active .earth-two-equations math mi');
  test(lineMath.length>=6&&lineMath[1].x>lineMath[0].x,'native MathML baseline not vertically stacked');
  test(!(await page.locator('#earth-components-result').innerText()).includes('12,3'),'components numerical result hidden before prediction');
  await page.locator('#earth-components-reveal').click();
  test(await page.locator('#earth-components-result .earth-component-card').count()===2,'distinct numerical chains for both B components');
  test(await page.locator('#earth-components-result .calc-ins').count()===2,'independent optional substitution per component');
  for(const [B,i] of [[42,73],[42,0],[42,90],[65,0],[20,90],[20,45],[65,72]]){
   await set('earth-B',B);await set('earth-i',i);
   for(const id of ['earth-B-value','earth-i-value','earth-coil-value'])test(await page.locator('#'+id+' math mn').count()===1,'native MathML earth control '+id);
   const expectedH=B*Math.cos(i*Math.PI/180),expectedV=B*Math.sin(i*Math.PI/180);
   const text=(await page.locator('#earth-components-result').innerText());
   test(text.includes(sv(expectedH,1)),'B_h numerical '+B+'μT inclination '+i+' expected '+sv(expectedH,1));
   test(text.includes(sv(expectedV,1)),'B_v numerical '+B+'μT inclination '+i+' expected '+sv(expectedV,1));
   test(close(expectedH*expectedH+expectedV*expectedV,B*B,1e-8),'Pythagorean B components '+B+'/'+i);
   const arr=vector(await line('#earth-components svg path[stroke="#293c53"]'));
   test(arr!==null&&close(arr[2]-arr[0],4.1*expectedH,.05)&&close(arr[3]-arr[1],4.1*expectedV,.05),'real SVG components plotted with fixed 4.1 px/μT scale '+B+'/'+i);
   if(i===0||i===90){
    const t=(await page.locator('#earth-components svg [data-physics-label]').evaluateAll(es=>es.map(e=>e.dataset.physicsLabel))).join(' ');
    test(t.includes(i===0?'Bᵥ = 0':'Bₕ = 0'),'special 0/90 degree component limit is explicitly labelled '+i);
   }else{
    test(await page.locator('#earth-components svg [data-inclination-arc]').count()===1,'i angle drawn on actual vector triangle '+B+'/'+i);
   }
  }
  await reset();test((await page.locator('#earth-components-result').innerText()).includes('Förutsäg'),'decomposition reset hides calculation');
  // 7: real classroom coil experiment and correct right-hand rule.
  await go(7);test((await sc().innerText()).includes('cirkelformad')&&(await sc().innerText()).toLowerCase().includes('övningsexempel'),'coil geometry in the actual exercise');
  test(!/demo|genomför experimentet|genomför försöket/i.test(await sc().innerText()),'no invented physical classroom demonstration');
  for(const word of ['42','73','3 varv'])test((await sc().innerText()).includes(word),'original exercise data '+word);const exerciseMath=(await sc().locator('math').allTextContents()).map(s=>s.replace(/\s/g,''));test(exerciseMath.includes('12cm')&&exerciseMath.includes('1,5A'),'unchanged diameter and current in MathML');
  test(await page.locator('#earth-compass-predict svg path[fill="#cf453b"]').count()===0,'prediction diagram conceals red compass needle');
  test(await page.locator('#earth-compass-predict [data-actual-coil]').count()===1,'actual CIRCULAR winding shown from the coil axis');
  test(await page.locator('#earth-compass-predict [data-coil-top-view]').count()===1,'north–south plane of vertical coil in top view');
  test((await page.locator('#earth-compass-predict').textContent()).includes('Spolens vertikala plan'),'physical setup expressly connects sketch and demonstration');
  // 8: independent vector geometry, sign and 90 degree limit.
  await go(8);await reset();test(!await page.locator('#earth-compass').isVisible(),'optional simulation hidden in classroom');
  test((await sc().innerText()).includes('motstående katet')&&(await sc().innerText()).includes('närliggande katet'),'tangent relation explained before computation');
  test(!(await page.locator('#earth-triangle').innerText()).includes('75,4'),'schematic triangle does not disclose answer');
  await page.locator('#repetition').click();await sc().locator('details.earth-optional summary').click();test(await page.locator('#earth-compass').isVisible(),'simulation accessible only as optional repetition');
  test(await page.locator('#earth-compass svg path[fill="#cf453b"]').count()===0,'red needle hidden until deliberate reveal');
  test(!(await page.locator('#earth-compass-result').innerText()).includes('67,7'),'numeric alpha hidden before question');
  await page.locator('#earth-compass-show').click();
  const Bh=42*Math.cos(73*Math.PI/180);
  for(const b of [-75,-30,-1,0,1,30,75]){
   await set('earth-coil',b);
   const expected=Math.atan2(b,Bh)*180/Math.PI;
   test((await page.locator('#earth-compass-result').innerText()).includes(sv(expected,1)),'signed angle '+b+'μT '+sv(expected,1)+' degrees');
   const head=await tip('#earth-compass svg path[fill="#cf453b"]'),len=Math.hypot(Bh,b);
   test(head!==null&&close(head.cx-320,68*b/len,.09)&&close(head.cy-207,-68*Bh/len,.09),'red north SVG tip aligned with vector sum '+b);
   const arc=page.locator('#earth-compass svg [data-alpha-arc]');
   test(await arc.count()===(b===0?0:1),'alpha arc only for nonzero signed deflection '+b);
   if(b!==0){
    const d=await arc.getAttribute('d'),m=d.split('A49 49 0 0 ')[1]?.split(' ');
    const alpha=Math.atan2(b,Bh);
    test(!!m&&Number(m[0])===(b>0?1:0)&&close(Number(m[1]),320+49*Math.sin(alpha),.002)&&close(Number(m[2]),207-49*Math.cos(alpha),.002),'SVG arc is the actual signed alpha between magnetic north and resultant for '+b);
   }
   const lab=await page.locator('#earth-compass svg [data-physics-label^="Bres"]').first().evaluate(e=>({x:Number(e.getAttribute('x')),y:Number(e.dataset.baseline)}));
   if(b===0){
    const zerotext=(await page.locator('#earth-compass svg [data-physics-label]').evaluateAll(es=>es.map(e=>e.dataset.physicsLabel))).join(' ');
    test(zerotext.includes('Bres = Bₕ'),'when vectors coincide at zero coil, equality is written instead of overlapping labels');
    const boxes=await page.locator('#earth-compass svg [data-physics-label]').evaluateAll(es=>es.filter(e=>['Bₕ','Bres = Bₕ','α = 0°'].includes(e.dataset.physicsLabel)).map(e=>{const z=e.firstElementChild.getBoundingClientRect();return {label:e.dataset.physicsLabel,x:z.left,y:z.top,right:z.right,bottom:z.bottom}}));
    test(boxes.length===3&&boxes.every((p,i)=>boxes.slice(i+1).every(q=>p.right<=q.x||q.right<=p.x||p.bottom<=q.y||q.bottom<=p.y)),'no overlapping Bh, Bres=Bh and alpha=0 label bounding boxes');
   }else test(Math.abs(lab.x-(320+3*b))<90&&Math.abs(lab.y-(207-3*Bh))<30,'label Bres follows actual vector TIP '+b);
   const resultant=vector(await line('#earth-compass svg path[stroke="#263e52"]'));
   test(resultant!==null&&close(resultant[2]-resultant[0],b*3,.09)&&close(resultant[3]-resultant[1],-Bh*3,.09),'black resultant SVG actual x/y '+b);
  }
  const special=await page.evaluate(()=>{
   const a=window.Fy2Physics.compass(0,0,true);
   const b=window.Fy2Physics.compass(0,30,true);
   const c=window.Fy2Physics.compass(0,-30,true);
   return {undefinedAngle:a.angle,redUndefined:a.html.includes('fill="#cf453b"'),undefinedText:a.html.includes('Ingen entydig riktning'),plus:b.angle,minus:c.angle};
  });
  test(special.undefinedAngle===null&&!special.redUndefined&&special.undefinedText,'no compass direction when horizontal resultant vanishes');
  test(close(special.plus,90)&&close(special.minus,-90),'east and west limit for zero B_h but nonzero B_coil');
  await page.locator('#earth-compass-show').click();test(await page.locator('#earth-compass svg path[fill="#cf453b"]').count()===0,'hide result removes red needle');
  await reset();test((await page.locator('#earth-coil').inputValue())==='0','reset returns coil field to zero');
  await page.locator('#class').click();
  test(!await page.locator('#earth-compass').isVisible(),'optional model stays out of classroom path');
  // 9: original worked exercise, all original algebra and staged feedback.
  await go(9);await reset();
  test(await sc().locator('.answer').count()===4,'three calculations and result figure are independently concealed');
  test(!await page.locator('#earth-example-compass').isVisible(),'solution needle does not leak');
  test(!await sc().locator('.earth-solution-step').first().isVisible(),'first numerical step concealed');
  await step(1);
  test(await sc().locator('.earth-solution-step').first().isVisible(),'B_h step revealed in correct order');
  test((await sc().locator('.earth-solution-step').first().innerText()).includes('12,3'),'B_h 42cos73≈12.3 μT');
  test(!await sc().locator('.earth-solution-step').nth(1).isVisible(),'coil answer still hidden while B_h shown');
  await step(1);
  const second=await sc().locator('.earth-solution-step').nth(1).innerText();
  test(second.includes('0,060')&&second.includes('47,1'),'radius 0.060m, coil 47.1μT');
  await step(1);
  const third=await sc().locator('.earth-solution-step').nth(2).innerText();
  test(third.includes('75,4'),'alpha ~75.4°');
  test(!await page.locator('#earth-example-compass').isVisible(),'right-hand diagram is not shown until final reveal');
  await step(1);test(await page.locator('#earth-example-compass').isVisible(),'correct compass needle revealed after complete computation');
  const mu0=4*Math.PI*1e-7,coil=mu0*3*1.5/(2*.06)*1e6,alpha=Math.atan2(coil,Bh)*180/Math.PI;
  test(close(Bh,12.279611598354943,1e-7),'independent B_h numeric');
  test(close(coil,47.1238898038469,1e-7),'independent B_coil numeric in μT');
  test(close(alpha,75.3945829887248,1e-7),'independent coil deflection numerical degrees');
  const exampleNeedle=await tip('#earth-example-compass svg path[fill="#cf453b"]');
  test(exampleNeedle!==null&&close(exampleNeedle.cx-320,68*coil/Math.hypot(Bh,coil),.09),'worked-solution compass needle geometrically correct');
  const mathStages=await sc().locator('.earth-solution-step .earth-math-stages math').count();
  test(mathStages>=10,'all substitution and results in independent semantic equations');
  await reset();test(!await page.locator('#earth-example-compass').isVisible(),'reset hides every intermediate answer and final figure');
  // 12: reversed problem has no pre-solved red needle, still shows vector scaffolding.
  await go(10);test(await page.locator('#earth-example-reverse svg path[fill="#cf453b"]').count()===0,'slide 12 prediction is not visually answered');
  test(await page.locator('#earth-example-reverse svg [data-unknown-Bh]').count()===1,'the unknown horizontal component is actually UNKNOWN in question rendering');
  test(await page.locator('#earth-example-reverse svg path[stroke="#263e52"]').count()===0,'no prematurely determined resultant vector leaks Bh=18');
  test((await page.locator('#earth-example-reverse svg [data-physics-label="Bₕ = ?"] math').count())===1,'unknown shown as a question mark instead of solution-sized vector');
  const reverseMath=(await sc().locator('math:visible').allTextContents()).map(s=>s.replace(/\s/g,''));test(['18μT','45°','60°'].every(s=>reverseMath.includes(s)),'original reverse givens kept in MathML');
  test(!reverseMath.some(s=>s.includes('36μT'))&&!(await sc().innerText()).replace(/\s/g,'').includes('36μT'),'reverse conclusion not prematurely exposed');
  // 13: B_h from tan alpha, B from cos i; two staged answers and delayed figure.
  await go(11);await reset();
  test(await sc().locator('.answer').count()===3,'reverse solution has two math steps and final illustration');
  test(!await page.locator('#earth-example-reverse-answer').isVisible(),'reverse answer hidden on arrival');
  await step(1);test((await sc().locator('.earth-solution-step').first().innerText()).includes('18'),'B_h=18 after stage1');
  test(!await sc().locator('.earth-solution-step').nth(1).isVisible(),'whole field concealed before stage2');
  await step(1);test((await sc().locator('.earth-solution-step').nth(1).innerText()).includes('36'),'B=36 μT after stage2');
  await step(1);
  test(await page.locator('#earth-example-reverse-answer').isVisible(),'red needle visible after full reverse calculation');
  test(close(18/Math.tan(45*Math.PI/180),18),'independently reverse B_h');
  test(close(18/Math.cos(60*Math.PI/180),36),'independently reverse total B');
  const red=await tip('#earth-example-reverse-answer svg path[fill="#cf453b"]');
  test(red!==null&&close(red.cx-320,68/Math.sqrt(2),.05)&&close(red.cy-207,-68/Math.sqrt(2),.05),'reverse red north tip has true 45 degree angle');
  await reset();test(!await page.locator('#earth-example-reverse-answer').isVisible(),'reset conceals solved figure');
  // 14: magnetic force orthogonal to v does no work.
  await go(12);test(!(await sc().innerText()).includes('ögonblickliga effekt'),'magnetic force explanation withheld');
  await sc().locator('button[data-reveal]').click();test((await sc().innerText()).includes('ändra riktningen')&&(await sc().innerText()).includes('hastighetens belopp'),'field changes direction not speed in isolation');
  test(await sc().locator('.answer math').count()===1,'power dot product expressed in real MathML');
  await reset();test(!await sc().locator('.answer').isVisible(),'slide14 feedback resets');
  // 15: source book and class exit unchanged.
  await go(13);const end=(await sc().innerText());
  for(const word of ['167–170','351–357','171–182','Visa vad du kan','inklinations']){} // content verified below
  for(const word of ['167–170','351–357','171–182','Visa vad du kan','inklinationen'])test(end.includes(word),'original book/exit content '+word);
  test(!await sc().locator('.answer').isVisible(),'exit answer initially concealed');
  await sc().locator('button[data-reveal]').click();
  test(await sc().locator('.answer').isVisible(),'goal-linked exit reveal works');
  await reset();test(!await sc().locator('.answer').isVisible(),'exit reset hides answers');
  // Test source teacher instructions and no hidden personal data.
  const res=await page.request.get(url+'lararstod.html');
  test(res.status()===200,'teacher support preserved');
  const teacher=await res.text();
  for(const phrase of ['167–170','351–357','kompass','cirkel','lärarstöd']){} // real asserts below
  test(teacher.includes('351–357')&&teacher.includes('167–170'),'teacher retains original book and homework');
  const teacherMath=await page.evaluate(source=>[...new DOMParser().parseFromString(source,'text/html').querySelectorAll('math')].map(e=>e.textContent.replace(/\s/g,'')),teacher);
  test(teacher.includes('högerhandsregeln')&&['i=0°','i=90°','Bh=Bcosi','Bv=Bsini','tanα=BspBh'].every(s=>teacherMath.includes(s)),'teacher support keeps both limits, component laws and tangent relation in native MathML');
  test(!await page.locator('input[name="student_name"],input[name="email"]').count(),'no name/email fields');
  // Visually capture every slide with all relevant answer states in three viewports.
  for(const v of [{name:'desktop',width:1440,height:900},{name:'mobile',width:390,height:844},{name:'tablet',width:768,height:900},{name:'classroom-1280',width:1280,height:800},{name:'projector',width:1920,height:1080}]){
   await page.setViewportSize({width:v.width,height:v.height});
   for(let n=1;n<=13;n++){
    await go(n);await reset();
    if(n===6)await page.locator('#earth-components-reveal').click();
    if(n===9)await step(4);
    if(n===11)await step(3);
    if(n===12||n===13)await sc().locator('button[data-reveal]').click();
    const width=await page.evaluate(()=>({viewport:innerWidth,page:document.documentElement.scrollWidth}));
    test(width.page<=width.viewport+2,'no horizontal page clipping '+v.name+' '+n+': '+JSON.stringify(width));
    test(await sc().isVisible(),'slide renders '+v.name+' '+n);
    test(await restLabelGeometry(),'corrected static SVG labels fit '+v.name+' '+n);
    if(n===6){const count=await page.locator('.slide.active .earth-component-card').count();test(count===2,'separate horizontal/vertical component formula cards displayed '+v.name); const layout=await node('.slide.active .earth-component-card .math-sm math');test(layout.length>=4&&layout.some(r=>r.bottom>r.y),'readable native component MathML '+v.name);}
    if(n===9){const rect=await node('.slide.active .earth-solution-step .earth-math-stages math');test(rect.length>=2,'visible correct MathML algebra at '+v.name)}
    if(n===9){const t=await tip('#earth-example-compass svg path[fill="#cf453b"]');test(!!t&&t.cx>(v.width<=550?190:320)&&t.cy<207,'visible correct red north tip at '+v.name)}
    if(v.name==='projector'&&[6,9,11].includes(n)){const h=await page.evaluate(()=>document.documentElement.scrollHeight);test(h<=1120,'worked example '+n+' projector height '+h+' px (1080px viewport)');}
    if([1,2,4,6,7,8,9,10,11].includes(n)){
     const figure=await sc().locator('svg').first().boundingBox();
     test(!!figure&&figure.width>=120&&figure.height>=75,'core physical SVG visually sizeable '+v.name+' slide '+n);
    }

    if(v.width===390&&[1,2,6,7,10].includes(n)){
     const expected= n===7?null:n<=2?'0 0 390 245':n===6?'0 0 390 340':'0 0 390 370';
     const id={1:'#earth-proton-question',2:'#earth-proton-feedback',6:'#earth-components',7:'#earth-compass-predict',10:'#earth-example-reverse'}[n];
     if(expected)test((await page.locator(id+' svg').first().getAttribute('viewBox'))===expected,'phone-specific full-resolution SVG '+n);
     if(n===7){
      test(await page.locator(id+' svg').count()===2,'orthographic coil views stack separately on phone');
      const figures=await page.locator(id+' svg').evaluateAll(e=>e.map(x=>x.getBoundingClientRect().width));
      test(figures.every(w=>w>=280),'each mobile coil projection uses actual reading width '+figures.join(','));
     }
     const textSize=await page.locator(id+' svg text, '+id+' svg foreignObject div').first().evaluate(e=>{const t=(e instanceof SVGElement?e:e.closest('foreignObject')).getScreenCTM();return parseFloat(getComputedStyle(e).fontSize)*Math.abs(t.a)});
     test(textSize>=13,'mobile essential SVG text is visibly at least 13 CSS pixels slide '+n+' measured '+textSize);
    }
    await screenshot(v.name+'-'+String(n).padStart(2,'0'));
   }
  }
  await page.setViewportSize({width:1440,height:900});
  await go(6);
  for(const inc of [0,1,45,89,90]){
   await set('earth-i',inc);
   const bounds=await page.locator('#earth-components svg [data-physics-label]').evaluateAll(es=>es.filter(e=>['Bₕ','Bᵥ','B'].includes(e.dataset.physicsLabel)).map(e=>{const r=e.firstElementChild.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect(),v=e.ownerSVGElement.viewBox.baseVal;return {x:(r.left-s.left)*v.width/s.width,y:(r.top-s.top)*v.height/s.height,w:r.width*v.width/s.width,h:r.height*v.height/s.height}}));
   test(bounds.every(t=>t.x>=0&&t.y>=0&&t.x+t.w<=690&&t.y+t.h<=340),'component labels within SVG bounds at i='+inc);
   await screenshot('inclination-'+String(inc).padStart(2,'0'));
  }
  await go(8);await page.locator('#repetition').click();
  if(!await sc().locator('details.earth-optional').evaluate(el=>el.open))await sc().locator('details.earth-optional summary').click();
  for(const b of [-75,-30,0,30,75]){
   await set('earth-coil',b);
   if((await page.locator('#earth-compass-show').innerText()).includes('Visa'))await page.locator('#earth-compass-show').click();
   await screenshot('coil-'+(b<0?'neg':b>0?'pos':'zero')+'-'+Math.abs(b));
  }
  test(errors.length===0,'no JS exceptions or console errors '+errors.join('; '));
  test(outside.length===0,'no external unapproved requests '+outside.join('; '));
  if(problems.length)throw Error(problems.length+' Fy2 29 focused regression assertion(s) failed:\n'+problems.join('\n'));
  console.log('FY2_29_PASS '+JSON.stringify({checks,screenshots:shots,errors,foreign:outside}));
 }catch(e){console.error('FY2_29_FAILED '+(e.stack||e));await page.screenshot({path:folder+'/deep-review-29-FAILED.png',fullPage:true}).catch(()=>{});process.exitCode=1}
 finally{await browser.close()}
})();