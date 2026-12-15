import assert from "node:assert/strict";import fs from "node:fs";import {searchLibrary,nextAssessment,grounding} from "./search.mjs";
const cat=JSON.parse(fs.readFileSync("jafla/kunskap/catalog.json")),k=JSON.parse(fs.readFileSync("jafla/kunskap/knowledge.json"));
for(const [q,course,id] of [["integralkalkylens fundamentalsats","Ma3c","integral-fundamental"],["fiskar startvärde","Ma3c","integral-start"],["centripetalacceleration","Fy2","circle"],["konjugat","Ma4","complex"],["newtons andra lag","Fy1","newton2"],["homogen differentialekvation","Ma5","ode"],["kombinationer utan repetition","Ma5","choose"]]){const hits=searchLibrary(cat,k,q,course);assert.equal(hits[0]?.id,id,q);assert.ok(hits.every(x=>x.course===course));assert.equal(grounding(hits,k,[id])[0].id,id);assert.deepEqual(grounding(hits,k),[])}
const planFixture={planning:[{kind:"plan",course:"Ma3c",title:"Prov – integraler",date:"2026-12-17",assessment:true},{kind:"plan",course:"Ma3c",title:"Prov – trigonometri",date:"2027-02-05",assessment:true}]};assert.equal(nextAssessment(planFixture,"Ma3c","2026-12-13")?.date,"2026-12-17");planFixture.planning[0].date="2026-12-18";assert.equal(nextAssessment(planFixture,"Ma3c","2026-12-13")?.date,"2026-12-18");planFixture.planning.shift();assert.equal(nextAssessment(planFixture,"Ma3c","2026-12-13")?.date,"2027-02-05");assert.equal(grounding(searchLibrary(cat,k,"prov","Ma3c"),k).length,0);assert.deepEqual(searchLibrary(cat,k,"qzxyz123","alla"),[]);
import courseRegistry from "./course-registry.cjs";
for(const r of [...cat.lessons,...cat.planning,...k.cards]){assert.ok(courseRegistry.registry.rootPattern.test(r.url)&&courseRegistry.registry.byFolder[r.url.split("/")[0]]===r.course,"Wrong course source "+r.url);assert.ok(!r.url.includes(".."));assert.ok(!r.url.includes("http"))}
for(const r of cat.planning)assert.ok(!("body" in r)&&!("answers" in r)&&!("tasks" in r));
for(const r of cat.lessons)assert.ok(!/prov|veckokoll|andra-chansen|tredje-chansen|facit|bedom|diagnos|lararstod|lararversion|np-uppgift/.test(r.path),"assessment link "+r.path);
console.log("PASS retrieval, course boundaries, exact dated exam, no assessment body, local URLs, no hit, explicit approval gate");

assert.equal(k.coverage.sections.length,12);assert.ok(k.coverage.sections.every(s=>s.cardIds.length));for(const c of k.cards){for(const m of [...(c.theoremMath?[c.theoremMath]:[]),...(c.motivationMath||[]),...(c.workedMath||[])])assert.match(m,/^<math\b[\s\S]*<\/math>$/);}
const fish=k.cards.find(c=>c.id==="integral-start");assert.equal(fish.workedMath.length,4);assert.match(fish.workedMath[3],/117/);assert.equal(grounding([fish],k,[fish.id])[0].workedMath.length,4);
console.log("PASS all 12 pilot slide locations and preserved worked MathML in approved grounding");

assert.equal(k.integralBackfill.lessons.length,5);
for(const [q,id] of [["potensregeln baklänges","primitive-power"],["beräkna konstanten med ett funktionsvärde","condition-worked"],["bevis för fundamentalsatsen i det första areafallet","integral-proof"],["negativ integral och positiv geometrisk area","signed-integral-negative"]]){
 const hits=searchLibrary(cat,k,q,"Ma3c",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);
 assert.deepEqual(grounding(hits,k,[]),[]);
}
const condition=k.cards.find(c=>c.id==="condition-worked");assert.ok(condition.sourceFormulae.some(f=>f.value==="35=36/2+12+C"));assert.ok(grounding([condition],k,[condition.id])[0].sourceFormulae.length>5);
assert.ok(k.cards.find(c=>c.id==="integral-proof").motivationMath.length>=10);
console.log("PASS integral learning cards, proof, source formula preservation and approval gate");

for(const [q,course,id] of [["enhetscirkelns koordinater","Ma4","unit-circle-coordinates"],["radianer från båglängd","Ma4","unit-circle-radians"],["härled exakta trigonometriska värden","Ma4","unit-circle-exact-values"],["grundton och deltoner på en sträng","Fy2","harmonics-fixed-string"],["tonhöjd klang relativa amplituder","Fy2","harmonics-timbre"]]){const hits=searchLibrary(cat,k,q,course,30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);}
console.log("PASS unit-circle and harmonics source cards");

for(const [q,id] of [["densitet som grafens lutning","fy1-density-slope"],["största minsta densitet fotboll","fy1-precision-football"],["konsten att lösa fysikuppgifter","fy1-solve-method"],["SI-systemets sju grundenheter","fy1-si-base"]]){const hits=searchLibrary(cat,k,q,"Fy1",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);}
assert.equal(k.fy1Chapter2Backfill.lessons.length,4);console.log("PASS Fy1 chapter 2 source-linked method cards");

for(const [q,id] of [["sträcka och förflyttning","fy1-motion-displacement"],["sekant tangent s-t-graf","fy1-motion-tangent"],["vagnlaborationen mätintervall","fy1-motion-cart-precision"],["härledning sambandet 2as","fy1-motion-no-time-proof"],["area a-t-graf hastighetsändring","fy1-motion-at-area"]]){
 const hits=searchLibrary(cat,k,q,"Fy1",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);
}
assert.equal(k.fy1Chapter3Backfill.lessons.length,6);
for(const l of k.fy1Chapter3Backfill.lessons)for(const m of l.locations){assert.ok(m.cardIds.length);for(const id of m.cardIds)assert.ok(k.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob));}
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol, a+" != "+b);
near(Math.hypot(3,4),5);near((1.4-.4)/2,.5);near((.6-1.4)/4,-.2);near((15-3)/4,3);
near((340/3.6)**2/(2*1000),4.459876543209877);near(-9.82*2,-19.64);near(-9.82*2**2/2,-19.64);
near((3+15)/2*4,36);near(3*4+(15-3)*4/2,36);near(3*4+3*4**2/2,36);near((15**2-3**2)/(2*3),36);
near(5*2-4*3/2,4);near(3*2+3*2**2/2,12);
console.log("PASS Fy1 chapter 3 source maps, retrieval and independent numeric examples");

import {coverageReport} from "./progress.mjs";
const approvalData=JSON.parse(fs.readFileSync("jafla/kunskap/approvals.json","utf8"));
const report=coverageReport(cat,k,approvalData);
assert.equal(report.total.total,cat.lessons.length);
assert.equal(report.total.cards,k.cards.length);
assert.equal(report.total.approvedCards,k.cards.filter(c=>approvalData.cards.some(a=>a.id===c.id)).length);
assert.equal(coverageReport(cat,k,{cards:[]}).total.approvedCards,0);
const firstCard=k.cards[0];assert.equal(coverageReport(cat,k,{cards:[{id:firstCard.id}]}).total.approvedCards,1);
assert.equal(coverageReport(cat,{cards:[firstCard,{...firstCard,id:"duplicate-fixture"}]}).total.covered,1);
assert.ok(report.rows.find(x=>x.course==="Fy1").covered>=18);
for(const [q,id] of [["sned dragkraft pulka","fy1-force-friction-oblique"],["kraftmoment momentarm","fy1-force-torque"],["spännkraft två bilar","fy1-force-two-cars"],["fjädrar serie parallell","fy1-force-spring-combinations"],["gravitationslagen tyngdacceleration härled","fy1-force-gravity-g"]]){assert.ok(searchLibrary(cat,k,q,"Fy1",30).some(h=>h.id===id),"Missing "+id);}
for(const l of k.fy1Chapter4Backfill.lessons)for(const m of l.locations){if(m.status==="excluded-activity")continue;assert.ok(m.cardIds.length);for(const id of m.cardIds)assert.ok(k.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob));}
near(106/130,0.8153846153846154);near(.1*9.82/.4,2.455);near(.3*2.455,.7365);near(.2*9.82/2,.982);
assert.equal((2*Math.cos(40*Math.PI/180)/(1.5*9.82-2*Math.sin(40*Math.PI/180))).toFixed(2),"0.11");
near(.8*.3/.5,.48);near(2/50,.04);near(2/100,.02);
console.log("PASS force methods and coverage",JSON.stringify(report));

assert.ok(searchLibrary(cat,k,"Newtons första lag","Fy1",12).some(h=>h.id==="fy1-force-inertia"));assert.equal(searchLibrary(cat,k,"Newtons andra lag","Fy1",12)[0].id,"newton2");

assert.equal(k.fy1Chapter4Backfill.lessons.length,13);
const forcePaths=cat.lessons.filter(l=>l.path.startsWith("fy1/kapitel-4/"));
assert.equal(forcePaths.length,13);
for(const l of forcePaths)assert.ok(k.cards.some(c=>c.path.startsWith(l.path.replace(/index\.html$/,""))),"Missing force lesson "+l.path);
for(const [q,id] of [["kraftdiagram mätprotokoll dynamometer","fy1-force-lab-force-protocol"],["vagn och vikt gemensam acceleration","fy1-force-cart-acceleration"],["PhET två sätt bestämma accelerationen","fy1-force-phet-force-compare"],["massa och tyngd på jorden och månen","fy1-force-review-mass-weight"],["två kälkar kraftlagen systembyte","fy1-force-review-sleds"]]){
 const hits=searchLibrary(cat,k,q,"Fy1",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);
}
for(const l of k.fy1Chapter4Backfill.lessons)for(const id of l.bookCards||[])assert.ok(k.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob));
const lab=k.fy1Chapter4Backfill.lessons.find(l=>l.path.includes("/olika-krafter/"));
assert.deepEqual(lab.locations.find(m=>m.title==="Kontrollera modellen med ett flygplan").cardIds,[]);
near(.05*9.82,.491);near(.491/.3,1.6366666666666667);near(.25*1.6,.4);near((.439-.119)/(1.30-1.10),1.6);
near((20-6-4)/(3+2),2);
near((15-5)/(6-2),2.5);near(100/40,2.5);
console.log("PASS all 13 force lesson paths, remaining lesson retrieval, lab source maps, book references and numeric checks");

assert.equal(k.fy1Chapter5Backfill.lessons.length,12);
for(const l of k.fy1Chapter5Backfill.lessons){assert.ok(cat.lessons.some(p=>p.path===l.path.replace(/[^/]+\.js$/,"index.html")));for(const m of l.locations)for(const id of m.cardIds)assert.ok(k.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob));for(const id of l.bookCards||[])assert.ok(k.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob));}
for(const [q,id] of [["arbete när dragkraften är sned","fy1-energy-work-oblique"],["härledning av rörelseenergin från arbete","fy1-energy-kinetic-derivation"],["omvandling mellan joule och kilowattimme","fy1-energy-power-kwh"],["från newtons andra lag till impulslagen","fy1-energy-impulse-derivation"],["elastisk stöt två samband och relativfart","fy1-energy-collision-elastic"]]){const hits=searchLibrary(cat,k,q,"Fy1",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);}
assert.equal(k.fy1Chapter5Backfill.sourceIssues.length,3);assert.match(k.fy1Chapter5Backfill.sourceIssues[0].description,/quantity\(15,joule\)/);
assert.ok(k.cards.find(c=>c.id==="fy1-energy-power-lift-method").body.includes("höjd i meter"));
for(const l of k.fy1Chapter5Backfill.lessons)for(const m of l.locations.filter(m=>m.title.startsWith("502.")||m.title.startsWith("504.")||m.title==="Pröva resonemanget i par"))assert.equal(m.cardIds.length,0);
near(30*Math.cos(Math.PI/6)*5,129.9038105676658);near(1000*(90/3.6)**2/2,312500);near(342*.3048,104.2416);assert.equal(Math.round(Math.sqrt(2*9.8*104.2416)),45);near(1000*3600,3600000);near((1*5-2*5)/(1+2),-5/3);
console.log("PASS energy and momentum: source maps, retrieval, exclusions, source issue, numeric examples");

assert.deepEqual(k.fy1Chapter5Backfill.lessons.map(l=>l.path.replace(/[^/]+\.js$/,"index.html")).sort(),cat.lessons.filter(l=>l.path.startsWith("fy1/kapitel-5/")).map(l=>l.path).sort());
for(const [q,id] of [["bokarbete redovisning s 167","fy1-energy-book-photo"],["fjäderarbete dubblerad förlängning","fy1-energy-extra-spring"],["vagnens energi nettokraftens arbete från graf","fy1-energy-cart-work-energy"],["vinsch nyttig effekt lyfttid tillförd energi","fy1-energy-winch-power-time"],["laboration bestäm påsens massa bevarad rörelsemängd","fy1-energy-lab-bag-mass"],["boll före studsen energiprincipen","fy1-energy-repeat-bounce-fall"],["repetition energi Wh kWh kronor","fy1-energy-repeat-cost"]]){const hits=searchLibrary(cat,k,q,"Fy1",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);}
near(120/4,30);near(.1*10/2,.5);near(.2*20/2,2);near(Math.sqrt(2*16/2),4);near(16/(2*9.82),.8146639511201629);near((.272*.362/.255)-.272,.11413333333333331);near(Math.sqrt(2*9.82*2),6.267375846396959);near(20*9.82*2,392.8);near(392.8/.75,523.7333333333333);
console.log("PASS chapter 5 all 12 source paths, 7 new lesson retrieval checks, independent arithmetic");

for(const ch of [6,7]){
 const b=k["fy1Chapter"+ch+"Backfill"];
 assert.deepEqual(b.lessons.map(l=>l.path.replace(/[^/]+\.js$/,"index.html")).sort(),cat.lessons.filter(l=>l.path.startsWith("fy1/kapitel-"+ch+"/")).map(l=>l.path).sort());
 for(const l of b.lessons)for(const id of [...l.locations.flatMap(m=>m.cardIds),...l.bookCards])assert.ok(k.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob));
}
for(const [q,id] of [["härledning av vätsketryck","fy1-thermal-hydrostatic"],["härled lyftkraft från tryckskillnaden","fy1-thermal-buoyancy-derivation"],["gaslagen under vatten totaltryck volym lyftkraft","fy1-thermal-gas-pressure-volume"],["densitet från tryckgrafens lutning","fy1-thermal-pressure-slope"],["specifik värmekapacitet och temperaturändring","fy1-thermal-heat-capacity"],["energibalans varm vätska kall is sluttemperatur","fy1-thermal-phase-balance"],["härled specifik värmekapacitet från lutningen","fy1-thermal-calorimetry-derive"],["labbrapport beräkna c egna värden","fy1-thermal-report-calc"],["repetition värmekurva konstant effekt","fy1-thermal-repeat-heating-curve"]]){
 const hits=searchLibrary(cat,k,q,"Fy1",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);
}
near(80*400/2,16000);near(7856/9.82,800);near(84/(.5*.04),4200);near((100970-100951)/(9.82*.91),2.126183388912513);
assert.equal((2090/498).toFixed(2),"4.20");assert.equal((313.15/293.15).toFixed(2),"1.07");
console.log("PASS pressure and heat: all nine lessons, source maps, retrieval, exclusions and independent calculations");


for(const [ch,count] of [[8,6],[9,9]]){
 const b=k["fy1Chapter"+ch+"Backfill"];assert.equal(b.lessons.length,count);
 assert.deepEqual(b.lessons.map(l=>l.path.replace(/[^/]+\.js$/,"index.html")).sort(),cat.lessons.filter(l=>l.path.startsWith("fy1/kapitel-"+ch+"/")).map(l=>l.path).sort());
 for(const l of [...b.lessons,...(b.supplements||[])])for(const id of l.locations.flatMap(m=>m.cardIds))assert.ok(k.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob));
}
for(const [q,id] of [["coulombs lag med Jacobs teckenkonvention","fy1-electric-coulomb-law"],["potentialvandring i en hel slinga","fy1-electric-potential-walk"],["batteriets inre resistans och polspänning","fy1-electric-internal-resistance"],["deuterium massdefekt med full SI-kedja","fy1-nuclear-deuterium"],["lös ut tiden ur aktivitetsformeln","fy1-nuclear-decay-time"],["UV vattenrening skilj elenergi från bestrålning","fy1-nuclear-uv-method"]]){
 const hits=searchLibrary(cat,k,q,"Fy1",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);
}
near(1.007276+1.008665-(2.014102-.00054858),.00238758);assert.equal((.00238758*931.49).toFixed(2),"2.22");
near(2400*.5**(18/6),300);near(10000*.5**2,2500);
assert.ok(cat.lessons.filter(l=>l.course==="Fy1").every(l=>k.cards.some(c=>c.course==="Fy1"&&c.path.startsWith(l.path.replace(/index\.html$/,"")))));
console.log("PASS chapter 8–9 source maps and full registered Fy1 lesson coverage");


assert.equal(k.fy2Backfill.lessons.length,26);
for(const [q,id] of [["kloss roterande skiva","fy2-friction"],["avböjning elektriskt fält sex steg","fy2-edeflect"],["magnetkraftens tre riktningar","fy2-lorentz-hand"],["härled rörelseinduktion i en stav","fy2-motional"],["härled effektivvärdet för sinus","fy2-rms"],["härledning av gitterekvationen","fy2-grating-proof"],["härled mörka minima","fy2-diffraction-minima"],["härled brytningslagen Huygens","fy2-snell-proof"],["bromsspänningens graf","fy2-stopping"],["balmer nivåskillnad våglängd","fy2-balmer"],["fyra kvanttal underskal","fy2-quantum-numbers"]]){const hits=searchLibrary(cat,k,q,"Fy2",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);}
assert.ok(cat.lessons.filter(l=>l.course==="Fy2").every(l=>k.cards.some(c=>c.course==="Fy2"&&c.path.startsWith(l.path.replace(/index\.html$/,"")))));
near(4*Math.PI*1e-7*6/(2*Math.PI*.04),30e-6);near(.4*.2*3,.24);near(.25*3*.08,.06);near(.00096/.0024,.4);
assert.equal((230*Math.sqrt(2)).toFixed(0),"325");near(1/50,.02);
assert.equal((6.626e-34*2.998e8/(1.602e-19*33000)*1e9).toFixed(4),"0.0376");
assert.equal((42*Math.cos(73*Math.PI/180)).toFixed(1),"12.3");
console.log("PASS Fy2 selected method sources, full registered address coverage, search and numerical examples");

for(const [ch,count] of [[1,14],[2,10]]){const b=k["ma3cChapter"+ch+"Backfill"];assert.equal(b.lessons.length,count);assert.deepEqual(b.lessons.map(l=>l.path).sort(),cat.lessons.filter(l=>l.path.startsWith("mato1c/kapitel-"+ch+"/")).map(l=>l.path).sort());for(const l of b.lessons)for(const id of l.locations.flatMap(m=>m.cardIds))assert.ok(k.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob));}
for(const [q,id] of [["faktorisera med pq formeln","ma3c-algebra-factor-pq"],["central differenskvot ur tabell","ma3c-deriv-numerisk-derivering-2"],["härledning av kvadratrotens derivata","ma3c-deriv-potensfunktioner-1"],["tangent till funktion med rot","ma3c-deriv-tangenter-och-derivata-2"]]){const hits=searchLibrary(cat,k,q,"Ma3c",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);}
assert.match(k.cards.find(c=>c.id==="ma3c-algebra-factor2-book").body,/alla tre nivåerna/);
near((392-320)/(2020-2008),6);near((6.9-5.7)/(.2),6);near((3.01**2-9)/.01,6.01);near(800*Math.log(1.03)*1.03**2,25.08714959495259,0.01);
console.log("PASS Ma3c chapter 1–2 retrieval, source maps, book scope and sample arithmetic");


for(const [ch,count] of [[3,10],[4,9]]){
 const b=k["ma3cChapter"+ch+"Backfill"];assert.equal(b.lessons.length,count);
 for(const l of b.lessons){assert.ok(cat.lessons.some(p=>p.path===l.path));for(const id of l.locations.flatMap(m=>m.cardIds))assert.ok(k.cards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob));}
}
for(const [q,id] of [["andraderivatatest stationär punkt","ma3c-extrema-andraderivatans-roll-for-grafen-test"],["mjuk skarv samma höjd samma lutning","ma3c-extrema-deriverbarhet-join"],["sinussatsens två fall geometrisk höjd","ma3c-trig-sinussatsens-tva-fall-height"],["bevis trubbig vinkel Pythagoras","ma3c-trig-cosinussatsen-obtuse-proof"],["hitta alla lösningar vinkelintervall","ma3c-trig-trigonometriska-ekvationer-interval"]]){
 const hits=searchLibrary(cat,k,q,"Ma3c",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);
}
assert.ok(cat.lessons.filter(l=>l.course==="Ma3c").every(l=>k.cards.some(c=>c.course==="Ma3c"&&c.path.startsWith(l.path.replace(/index\.html$/,"")))));
near((6-2*1),4);near(3*(-2)**2-3,9);near((1-1)**2+2,2);
assert.equal((8/Math.sin(35*Math.PI/180)).toFixed(1),"13.9");
assert.equal(Math.sqrt(109).toFixed(2),"10.44");assert.equal((Math.acos(-1/7)*180/Math.PI).toFixed(1),"98.2");
assert.equal((Math.asin(15*Math.sin(37*Math.PI/180)/10)*180/Math.PI).toFixed(2),"64.52");
assert.equal((12*12*Math.sin(110*Math.PI/180)/2).toFixed(0),"68");
console.log("PASS Ma3c chapter 3–4 source maps, retrieval, sample arithmetic, complete address coverage");

assert.equal(k.ma4Chapter1Backfill.lessons.length,15);
for(const [q,id] of [["trigonometriska kvoter rätvinklig triangel","ma4-trig-trigonometri-och-trianglar-kvoter"],["härledning av cosinus vinkelskillnad","ma4-trig-additions-och-subtraktionsformler-harledning"],["trigonometrisk ekvation nollprodukt","ma4-trig-ekvationer-och-formler-nollprodukt"],["bestäm fas från startläget","ma4-trig-trigonometriska-modeller-fas"],["cosinusekvation i radianintervall","ma4-trig-radianer-och-trigonometriska-ekvationer-intervall"]]){const hits=searchLibrary(cat,k,q,"Ma4",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);}
assert.match(k.cards.find(c=>c.id==="ma4-trig-trigonometri-och-trianglar-kvoter").body,/b motstående katet och a närliggande/);
near(11*Math.cos(35*Math.PI/180),9.01067248717891);near(2*12/13*(-5/13),-120/169);near(360/1.5,240);near(Math.sqrt(64+36),10);near(2*Math.PI/(Math.PI/12),24);near(1.5*Math.sin(Math.PI/10*5)+2.5,4);
console.log("PASS Ma4 chapter 1 method retrieval, notation, source maps and numerical examples");

assert.equal(k.ma4Chapter2Backfill.lessons.length,12);
const ma4ch2=k.cards.filter(c=>c.id.startsWith("ma4-deriv-"));
assert.equal(ma4ch2.length,106);
for(const l of k.ma4Chapter2Backfill.lessons){assert.equal(l.exclusions.length,2);for(const id of l.locations.flatMap(m=>m.cardIds))assert.ok(ma4ch2.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob));}
assert.ok(ma4ch2.every(c=>!["din-tur","mal"].includes(c.anchor)));
for(const [q,id] of [["Kedjeregeln varför faktorerna multipliceras","ma4-deriv-kedjeregeln-bevis"],["Härled derivatan av tangens","ma4-deriv-kvotregeln-tangens"],["Fördjupning två gränsvärden i enhetscirkeln","ma4-deriv-derivatan-av-sinus-och-cosinus-enhetscirkel"],["Varför blir derivatan av ln x lika med 1/x","ma4-deriv-derivatan-av-exponential-och-logaritmfunktioner-harled-ln"],["Bestäm definitionsmängden och markera asymptoterna","ma4-deriv-skissa-grafer-med-derivata-och-asymptoter-asymptotlinjer"]]){
 const hits=searchLibrary(cat,k,q,"Ma4",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);
}
near(2*9*1.2,21.6);near(7.2/18,.4);near(4*Math.PI*9*(-.04),-1.44*Math.PI);near(20/(4*Math.PI*25),1/(5*Math.PI));near(30+12*16-2*64,94);near(24*2-6*4,24);near(18/(-3)**3,-2/3);
console.log("PASS Ma4 chapter 2 method retrieval, source maps, exclusions and sample arithmetic");

assert.equal(k.ma4Chapter3Backfill.lessons.length,7);
const ma4ch3=k.cards.filter(c=>c.id.startsWith("ma4-integral-"));
assert.equal(ma4ch3.length,56);
for(const l of k.ma4Chapter3Backfill.lessons){assert.equal(l.exclusions.length,2);for(const id of l.locations.flatMap(m=>m.cardIds))assert.ok(ma4ch3.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob));}
assert.ok(ma4ch3.every(c=>!["din-tur","mal"].includes(c.anchor)));
assert.equal(ma4ch3.find(c=>c.anchor==="medelvarde").workedMath.length,1);
assert.ok(!ma4ch3.find(c=>c.anchor==="par").workedMath);
for(const [q,id] of [["Sätt in övre gränsen och dra ifrån den undre","ma4-integral-integralberakningar-huvudsatsen"],["Byt tecken på integralen för att få arean","ma4-integral-area-under-x-axeln-helt-under"],["Dela där kurvorna byter plats","ma4-integral-arean-mellan-tva-kurvor-byte"],["Rotera samma område kring y axeln","ma4-integral-rotationsvolymer-kring-y"],["Beräkna en svans med komplement","ma4-integral-sannolikhetsfordelning-svans"]]){
 const hits=searchLibrary(cat,k,q,"Ma4",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);
}
near((3**2+3)-(1**2+1),10);near((4/3)+(20/3),8);near(9*Math.PI,Math.PI*(27-27+9));near(27*Math.PI/2,Math.PI*(27-27/2));near(.5-.47725,.02275);
console.log("PASS Ma4 chapter 3 method retrieval, source maps, exclusions and sample arithmetic");

assert.equal(k.ma4Chapter4Backfill.lessons.length,13);
const ma4ch4=k.cards.filter(c=>c.id.startsWith("ma4-komplex-"));assert.equal(ma4ch4.length,69);
for(const l of k.ma4Chapter4Backfill.lessons){assert.ok(l.exclusions.some(m=>m.reason.includes("Individuell utcheckning")));for(const id of l.locations.flatMap(m=>m.cardIds))assert.ok(ma4ch4.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob));}
for(const [q,id] of [["pq-formeln med komplexa koefficienter","ma4-komplex-andragradsekvationer-3"],["De Moivres formel","ma4-komplex-de-moivre-3"],["Division med nämnarens konjugat","ma4-komplex-multiplikation-division-komplexa-2"],["Liggande stolen arbetsgång","ma4-komplex-polynomdivision-2"],["Härledning av rotationsregler","ma4-komplex-multiplicera-dividera-med-i-3"]]){const hits=searchLibrary(cat,k,q,"Ma4",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);}
near(32*Math.cos(Math.PI/6),16*Math.sqrt(3));near(32*Math.sin(Math.PI/6),16);near((-9/10)*1-(-7/10)*(-3),-3);near((-9/10)*(-3)+(-7/10)*1,2);near((2*8+3*4-5*2+6),(2+2)*(2*4-2-3)+12);
console.log("PASS Ma4 chapter 4 method retrieval and source mapping");

assert.equal(k.ma5Chapter1Backfill.lessons.length,9);assert.equal(k.ma5Chapter2Backfill.lessons.length,13);assert.equal(k.ma5Chapter34Backfill.lessons.length,9);
const ma5new=k.cards.filter(c=>/^ma5-(komb|diskret|analys)-/.test(c.id));assert.equal(ma5new.length,184);
assert.ok(ma5new.every(c=>!["avslut","avslutning","ellips","bil","kran","socrative","bocker","stod","lotteri","ex2235b","ex2235c","cosinus","exp-a","exp-b","potens","bestamd","atergang"].includes(c.anchor)));
for(const c of ma5new.filter(c=>c.title.startsWith("NOKflex:")))assert.match(c.body,/Gör alla angivna uppgifter på minst 3 av 5 nivåer/);
for(const [q,id] of [["Jacobs fyrfältstabell","ma5-komb-kombinatorik-och-sannolikhetslara-fyrfalt"],["Härledning av geometrisk summa","ma5-diskret-talfoljder-geometriska-summa"],["Induktionsprincipen","ma5-diskret-bevis-induktion-princip"],["Kontraposition","ma5-diskret-bevis-indirekta-kontraposition"],["Partiell integration produktregeln","ma5-analys-partiell-integration-regel"],["Karakteristisk ekvation med pq-formeln","ma5-analys-homogena-andra-ordningen-karakteristisk"],["Inhomogen andra ordningen","ma5-analys-inhomogena-andra-ordningen-metod"]]){const hits=searchLibrary(cat,k,q,"Ma5",30);assert.ok(hits.some(h=>h.id===id),"Missing "+id);assert.deepEqual(grounding(hits,k,[]),[]);}
near(9*8*7,504);near(420/1001,.4195804195804196);near(100*101/2,5050);near(8*(2**6-1),504);near(6*8**3+5*8**2+4,3396);near(3*16**2+1,769);near((Math.sqrt(3)/2)**2+(2/4)**2,1);near(25-20-5,0);near(1+4-5,0);
console.log("PASS Ma5 methods, exclusions, NOKflex rule, source maps and numerical examples");

/* Regression of documented extraction/coverage findings, not an original or visual review. */
const findCard=id=>k.cards.find(c=>c.id===id);
assert.match(findCard("ma4-komplex-komplexa-tal-och-i-3").body,/z=4±√\(\(−4\)²−25\)=4±√\(16−25\)=4±√\(−9\)=4±3i/);
assert.match(findCard("ma4-komplex-komplexa-tal-och-i-4").body,/5−12i/);
assert.match(findCard("ma4-komplex-hogre-grad-3").body,/kvar 4z−4/);
assert.match(findCard("ma4-komplex-hogre-grad-6").body,/z=−1±√\(1−5\)=−1±√\(−4\)=−1±2i/);
for(const x of [-3,-1,0,1,2,4]) {
 near((x*x+1)*(x*x+2*x+5),x**4+2*x**3+6*x*x+2*x+5);
 near((x*x+16)*(x-3),x**3-3*x*x+16*x-48);
}
near(4*4-3*3-8*4+25,0);near(2*4*3-8*3,0);
near((-3)**2-2**2,5);near(2*(-3)*2,-12);
near((Math.sqrt(3)/2)**2+(2/4)**2,1);
assert.ok(k.ma5Chapter34Backfill.lessons.find(l=>l.path.includes("/implicit-derivering/")).exclusions.some(e=>e.anchor==="ellips"&&e.reason.includes("MathML verifierat")));
console.log("PASS documented Ma4 omissions and Ma5 MathML extraction regression");

// Regression of source-reviewed Ma4 explanations, not teacher approval.
for(const [id,needle] of [["ma4-komplex-de-moivre-3","0⁰ och negativa potenser av noll är inte definierade"],["ma4-komplex-ekvationen-zn-a-6","k=0,1,…,n−1"],["ma4-komplex-polar-multiplikation-division-2","Re(P)=c₁c₂−s₁s₂=cos(α+β)"],["ma4-komplex-polar-multiplikation-division-3","1+√3i"],["ma4-komplex-multiplicera-dividera-med-i-3","i(−i)=−i²=1"],["ma4-komplex-hogre-grad-5","p(−i)=−2i≠0"],["ma4-komplex-polynomdivision-3","kvottermer x², x, −8"]])assert.ok(findCard(id).body.includes(needle),id);
assert.equal(findCard("ma4-komplex-hogre-grad-5").workedMath.length,2);
for(const x of [-3,-1,0,1,2,4]){
 near((x-1)*(x*x+x-8),x**3-9*x+8);
 near((x+2)*(x*x+2*x-3),x**3+4*x*x+x-6);
}
near(87*3,261);near(167*7,1169);
for(const [a,b] of [[.2,.7],[1.3,-.4],[-1.2,2.4]]){
 near(Math.cos(a)*Math.cos(b)-Math.sin(a)*Math.sin(b),Math.cos(a+b));
 near(Math.cos(a)*Math.sin(b)+Math.sin(a)*Math.cos(b),Math.sin(a+b));
}
console.log("PASS Ma4 source proof completeness and division arithmetic");


 // Regression of JAFLA-MA4-004-005: complete source chains, not teacher approval.
for(const [id,needle] of [
 ["ma4-komplex-andragradsekvationer-7","z₀=2√2(cos(π/4)+i sin(π/4))=2√2(√2/2+i√2/2)=2+2i"],
 ["ma4-komplex-andragradsekvationer-7","z₁=2√2(cos(5π/4)+i sin(5π/4))=2√2(−√2/2−i√2/2)=−2−2i"],
 ["ma4-komplex-andragradsekvationer-7","k=2 återger k=0"],
 ["ma4-komplex-andragradsekvationer-8","a²=4 ⇒ a=±2 och b=a"],
 ["ma4-komplex-andragradsekvationer-10","(z−z₀)(z+z₀)=0 ⇔ z=z₀ eller z=−z₀"],
 ["ma4-komplex-andragradsekvationer-10","en dubbelrot"]
])assert.ok(findCard(id).body.includes(needle),id);
for(const [a,b] of [[2,2],[-2,-2]]){near(a*a-b*b,0);near(2*a*b,8);}
const quadraticMap=k.ma4Chapter4Backfill.lessons.find(l=>l.path.endsWith("/andragradsekvationer/index.html"));
for(const slide of [5,6])assert.ok(quadraticMap.exclusions.some(e=>e.slide===slide&&e.reason.includes("ma4-komplex-andragradsekvationer-7")));
console.log("PASS Ma4 quadratic roots: complete calculations and proof regression");


// Regression of JAFLA-MA4-004-006: both guided factor/remainder cases.
for(const needle of ["f(1)=1³−2·1²−5·1+6=0","f(2)=2³−2·2²−5·2+6=8−8−10+6=−4","x−2 är inte en faktor"])assert.ok(findCard("ma4-komplex-faktorsatsen-3").body.includes(needle),needle);
near(1**3-2*1**2-5*1+6,0);
near(2**3-2*2**2-5*2+6,-4);
console.log("PASS Ma4 remainder and factor theorem: both source examples");


// Regression of JAFLA-MA4-004-007: pilot proof and source-bound pq example.
const conjugatePilot=findCard("complex");
for(const needle of ["3±√(9−25)=3±√(−16)=3±4i","a²−abi+abi−b²i²=a²−b²i²","|z|²=(√(a²+b²))²=a²+b²","även z=0"])assert.ok(conjugatePilot.body.includes(needle),needle);
assert.ok(conjugatePilot.supplementarySources.some(s=>s.locations.includes("k-source-root-answer")));
near(3*3-4*4-6*3+25,0);near(2*3*4-6*4,0);near(3*3+4*4,25);
console.log("PASS Ma4 conjugate pilot proof and pq example");


// Regression of JAFLA-MA4-004-008: geometry and full guided vector calculations.
const vectorCard=findCard("ma4-komplex-komplexa-tal-som-vektorer-3");
for(const needle of ["(3−1)+(1−4)i=2−3i","√(16+25)=√41","√(4+9)=√13","från spetsen på z till spetsen på u"])assert.ok(vectorCard.body.includes(needle),needle);
assert.ok(findCard("ma4-komplex-komplexa-tal-som-vektorer-4").body.includes("|z|=3"));
assert.ok(findCard("ma4-komplex-komplexa-tal-som-vektorer-5").body.includes("en strikt olikhet utesluter den"));
near((3+1)**2+(1+4)**2,41);
near((3-1)**2+(1-4)**2,13);
console.log("PASS Ma4 vector knowledge: full guided lengths and geometry");


// Regressions JAFLA-MA4-004-009–011: preserve actual worked steps and conditions.
for(const [id,needle] of [
 ["ma4-komplex-multiplikation-division-komplexa-2","a²+b²>0"],
 ["ma4-komplex-multiplikation-division-komplexa-3","(−30+20i)/10=−3+2i"],
 ["ma4-komplex-multiplikation-division-komplexa-6","(−i)/(−i²)=(−i)/1=−i"],
 ["ma4-komplex-polar-form-4","v=−45°+180°=135°"],
 ["ma4-komplex-polar-form-4","=−3+3i"],
 ["ma4-komplex-polar-form-8","samma positiva absolutbelopp"],
 ["ma4-komplex-eulers-formel-6","motiverar skrivsättet men bevisar inte"],
 ["ma4-komplex-eulers-formel-6","r>0 och n∈ℤ"],
 ["ma4-komplex-eulers-formel-8","v=arctan(√3)+nπ=π/3+nπ"],
 ["ma4-komplex-eulers-formel-8","=2/2+i(2√3/2)=1+i√3"],
 ["ma4-komplex-eulers-formel-9","e² cos 3−i e² sin 3"],
 ["ma4-komplex-eulers-formel-10","−1+i·0=−1"],
 ["ma4-komplex-eulers-formel-13","−iv³/3!+v⁴/4!+iv⁵/5!"],
 ["ma4-komplex-eulers-formel-13","serierna konvergerar och att termerna får grupperas"]
])assert.ok(findCard(id).body.includes(needle),id+" "+needle);
near((-9-21)/10,-3);near((-7+27)/10,2);
near(3*Math.sqrt(2)*Math.cos(3*Math.PI/4),-3);
near(3*Math.sqrt(2)*Math.sin(3*Math.PI/4),3);
near(2*Math.cos(Math.PI/3),1);near(2*Math.sin(Math.PI/3),Math.sqrt(3));
near(6*Math.cos(Math.PI/6+Math.PI/3),0);near(6*Math.sin(Math.PI/6+Math.PI/3),6);
console.log("PASS Ma4 complex division, polar conversion and Euler source completeness regressions");


// Regression JAFLA-MA4-004-012: unit circle repetition, no individual exercise answers.
for(const needle of ["cos 45°=sin 45°=√2/2","cos 30°=√3/2 och sin 30°=1/2","cos 60°=1/2 och sin 60°=√3/2"])assert.ok(findCard("unit-circle-exact-values").body.includes(needle),needle);
assert.ok(findCard("unit-circle-coordinates").body.includes("270° ger (0;−1)"));
assert.ok(findCard("unit-circle-radians").body.includes("v_rad=v_grader·π/180"));
assert.ok(findCard("unit-circle-quadrants").body.includes("multiplicera båda koordinaterna med r"));
near(Math.sqrt(3)/2,Math.cos(Math.PI/6));near(Math.sqrt(3)/2,Math.sin(Math.PI/3));near(Math.sqrt(2)/2,Math.cos(Math.PI/4));
console.log("PASS Ma4 unit circle pilot: explicit exact values and derivation");


// Regressions JAFLA-MA4-004-013–016: source-bound methods and explanatory guidance.
for(const [id,needle] of [
 ["ma4-komplex-de-moivre-2","1/4, 1/8 och 1/16"],
 ["ma4-komplex-de-moivre-4","750°−2·360°=30°"],
 ["ma4-komplex-de-moivre-4","4−8√3i+12i²=−8−8√3i"],
 ["ma4-komplex-de-moivre-6","10π/3−6π/3=4π/3"],
 ["ma4-komplex-de-moivre-8","i²=−1 ger minustecknet"],
 ["ma4-komplex-ekvationen-zn-a-3","v=(π/2+2πk)/3=(π/2)/3+(2πk)/3"],
 ["ma4-komplex-ekvationen-zn-a-4","π/6+8π/6=9π/6=3π/2"],
 ["ma4-komplex-ekvationen-zn-a-6","2(−√3/2+i/2)=−√3+i"],
 ["ma4-komplex-ekvationen-zn-a-6","k=5 ger 11π/5=π/5+2π"],
 ["ma4-komplex-polar-multiplikation-division-4","√3/3−(1/3)i"],
 ["ma4-komplex-polar-multiplikation-division-4","−π/6 (samma riktning som 11π/6)"],
 ["ma4-komplex-polynomdivision-2","hela produkten inom parentes efter ett yttre minus"],
 ["ma4-komplex-polynomdivision-4","(−3x+6)−(−3x−6)=12"],
 ["ma4-komplex-polynomdivision-5","(3x+1)−3(x+2)=3x+1−3x−6=−5"],
 ["ma4-komplex-polynomdivision-7","skriva 0x²"]
])assert.ok(findCard(id).body.includes(needle),id+" "+needle);
near(2**5*Math.cos(750*Math.PI/180),16*Math.sqrt(3));
near(2**5*Math.sin(750*Math.PI/180),16);
near(2**4*Math.cos(600*Math.PI/180),-8);
near(2**4*Math.sin(600*Math.PI/180),-8*Math.sqrt(3));
for(let j=0;j<5;j++){const v=Math.PI/5+2*Math.PI*j/5;near(3**5*Math.cos(5*v),-243);near(3**5*Math.sin(5*v),0);}
near((2/3)*Math.cos(-Math.PI/6),Math.sqrt(3)/3);
near((2/3)*Math.sin(-Math.PI/6),-1/3);
for(const x of [-3,-2,0,1,3]){near((x+2)*(2*x*x-x-3)+12,2*x**3+3*x*x-5*x+6);near((3*x+1)-3*(x+2),-5);}
console.log("PASS Ma4 powers, roots, polar operations and long division explanations");


// Regressions JAFLA-MA4-004-017–019: remaining chapter 4 teaching-chain coverage.
for(const [id,needle] of [
 ["ma4-komplex-komplexa-tal-och-i-2","x²≥0 för varje reellt x"],
 ["ma4-komplex-komplexa-tal-och-i-4","−3+11i−6(−1)=−3+11i+6=3+11i"],
 ["ma4-komplex-komplexa-tal-och-i-7","i²⁰²⁶=(i⁴)⁵⁰⁶·i²=−1"],
 ["ma4-komplex-multiplicera-dividera-med-i-2","spegling i realaxeln"],
 ["ma4-komplex-multiplicera-dividera-med-i-2","(2,1), (−1,2), (1,−2)"],
 ["ma4-komplex-hogre-grad-2","tre rötter med multiplicitet (1,1,−2)"],
 ["ma4-komplex-hogre-grad-3","x(x+1)(x²+x−6)=0"],
 ["ma4-komplex-hogre-grad-3","x=−1/2±√((1/2)²+6)=−1/2±√(25/4)=−1/2±5/2"],
 ["ma4-komplex-hogre-grad-8","digital kontroll, inte som ersättning"]
])assert.ok(findCard(id).body.includes(needle),id+" "+needle);
near(2*2+1,5);near((-1)**2+2**2,5);near(1+(-2)**2,5);
for(const x of [-4,-3,-1,0,1,2,4])near(x*(x+1)*(x*x+x-6),x**4+2*x**3-5*x*x-6*x);
for(const x of [0,-1,2,-3])near(x**4+2*x**3-5*x*x-6*x,0);
const higherMap=k.ma4Chapter4Backfill.lessons.find(l=>l.path.endsWith("/hogre-grad/index.html"));
assert.ok(higherMap.locations.some(m=>m.slide===4&&m.cardIds.includes("ma4-komplex-hogre-grad-3")));
assert.ok(higherMap.supplementarySources.some(m=>m.locations.includes("originalQuartic")));
for(const slide of [7,10])assert.ok(higherMap.exclusions.some(m=>m.slide===slide));
console.log("PASS Ma4 remaining chapter 4 source-chain and secrecy regressions");


// Regressions JAFLA-MA4-001-001–003: source-bound introductory trigonometry.
for(const [id,needle] of [
 ["ma4-trig-trigonometri-och-trianglar-kvoter","Vilken katet som är motstående respektive närliggande"],
 ["ma4-trig-trigonometri-och-trianglar-arcus","c·cos v=a ⇒ c=a/cos v"],
 ["ma4-trig-trigonometri-och-trianglar-arcus","oavrundade v"],
 ["ma4-trig-enhetscirkeln-koordinater","cos v=x/1=x"],
 ["ma4-trig-enhetscirkeln-period","40°, 400° och −320°"],
 ["ma4-trig-enhetscirkeln-intervall","1040°≤n·360°≤1460°"],
 ["ma4-trig-enhetscirkeln-symmetrier-symmetri","cos(180°+v)=−cos v"],
 ["ma4-trig-enhetscirkeln-symmetrier-exakta","h²=2²−1²=3 ⇒ h=√3"],
 ["ma4-trig-enhetscirkeln-symmetrier-exakta","tan = 0, 1/√3, 1, √3, odefinierad"],
 ["ma4-trig-enhetscirkeln-symmetrier-ekvation","x=(225°+n·360°)/2"]
])assert.ok(findCard(id).body.includes(needle),id+" "+needle);
near(11*Math.cos(35*Math.PI/180),9.01067248717891);
near(Math.sin(Math.PI/6),0.5);near(Math.cos(Math.PI/6),Math.sqrt(3)/2);
near(Math.tan(Math.PI/6),1/Math.sqrt(3));near(Math.tan(Math.PI/3),Math.sqrt(3));
for(const n of [-2,-1,0,1,2]){near(Math.sin(2*(-22.5+180*n)*Math.PI/180),-Math.sqrt(2)/2);near(Math.sin(2*(112.5+180*n)*Math.PI/180),-Math.sqrt(2)/2);}
for(const [suffix,slides] of [["enhetscirkeln",[3,4]],["enhetscirkeln-symmetrier",[3,5]]]){const m=k.ma4Chapter1Backfill.lessons.find(l=>l.path.endsWith("/"+suffix+"/index.html"));for(const s of slides)assert.ok(m.locations.some(l=>l.slide===s));}
console.log("PASS Ma4 chapter 1: introductory trigonometry, unit circle and exact values");


// Regressions JAFLA-MA4-001-004–006: trig equations, graphical methods and identities.
for(const [id,needle] of [
 ["ma4-trig-trigonometriska-ekvationer-sinus","v₂=180°−v₁"],
 ["ma4-trig-trigonometriska-ekvationer-cosinus","v₂=−v₁"],
 ["ma4-trig-trigonometriska-ekvationer-argument","x=2(180°−a+n·360°)"],
 ["ma4-trig-trigonometriska-ekvationer-argument","3x=±a+20°+n·360°"],
 ["ma4-trig-trigonometriska-ekvationer-och-digitala-verktyg-graf","skärningspunktens x-koordinat"],
 ["ma4-trig-trigonometriska-ekvationer-och-digitala-verktyg-fonster","−2≤2sin x≤2"],
 ["ma4-trig-trigonometriska-ettan-ettan","sin²v+cos²v=1²=1"],
 ["ma4-trig-trigonometriska-ettan-identitet","tan x/(2−tan²x)=HL"],
 ["ma4-trig-trigonometriska-ettan-identitet","1+4sin x cos x"],
 ["ma4-trig-trigonometriska-ettan-forenkla","−1/[sin x(1+sin x)]=HL"],
 ["ma4-trig-trigonometriska-ettan-forenkla","cos x/(1+sin x)=HL"]
])assert.ok(findCard(id).body.includes(needle),id+" "+needle);
for(const n of [-2,-1,0,1,2]){
 const a=Math.asin(-0.6);near(Math.sin((2*(a+n*2*Math.PI))/2),-0.6);near(Math.sin((2*(Math.PI-a+n*2*Math.PI))/2),-0.6);
 const b=Math.acos(0.4);for(const sign of [-1,1])near(Math.cos(3*((sign*b+20*Math.PI/180+n*2*Math.PI)/3)-20*Math.PI/180),0.4);
}
for(const x of [0.2,0.5,-0.5,2.4]){
 const s=Math.sin(x),c=Math.cos(x),t=Math.tan(x);
 near(s*c/(2*c*c-s*s),t/(2-t*t));
 near(2*(s+c)**2-1,(s-c)**2+6*s*c);
 near(c+s*s/c,1/c);
 near((c-1/t)/c**3,-1/(s*(1+s)));
 near(1/c-t,c/(1+s));
}
console.log("PASS Ma4 chapter 1: trig equations, digital graph and identities");


// Regressions JAFLA-MA4-001-007–009: addition, double angle and equation methods.
for(const [id,needle] of [
 ["ma4-trig-additions-och-subtraktionsformler-formler","sin(90°+30°)=sin120°"],
 ["ma4-trig-additions-och-subtraktionsformler-harledning","−2(cos u cos v+sin u sin v)=−2cos(u−v)"],
 ["ma4-trig-additions-och-subtraktionsformler-harledning","cos(90°−u+v)"],
 ["ma4-trig-additions-och-subtraktionsformler-exakt","√6/4−√2/4"],
 ["ma4-trig-formler-for-dubbla-vinkeln-cos2","1152/625−625/625=527/625"],
 ["ma4-trig-formler-for-dubbla-vinkeln-kvadrant","sin v=±√(144/169)"],
 ["ma4-trig-formler-for-dubbla-vinkeln-baklanges","4/7=2cos²x"],
 ["ma4-trig-ekvationer-och-formler-division","VL=±1 och HL=0"],
 ["ma4-trig-ekvationer-och-formler-nollprodukt","Alla tre familjer ingår"],
 ["ma4-trig-ekvationer-och-formler-nollprodukt","2x=±60°+n·360°"],
 ["ma4-trig-ekvationer-och-formler-substitution","t=−1/2±√(1/4+3/4)"],
 ["ma4-trig-ekvationer-och-formler-rotkontroll","−1≤sin x≤1"]
])assert.ok(findCard(id).body.includes(needle),id+" "+needle);
for(const u of [-1,0.2,2])for(const v of [-0.8,0.3,1.7]){
 near(Math.cos(u-v),Math.cos(u)*Math.cos(v)+Math.sin(u)*Math.sin(v));
 near(Math.sin(u-v),Math.sin(u)*Math.cos(v)-Math.cos(u)*Math.sin(v));
 near(Math.sin(u+v),Math.sin(u)*Math.cos(v)+Math.cos(u)*Math.sin(v));
 near(Math.cos(u+v),Math.cos(u)*Math.cos(v)-Math.sin(u)*Math.sin(v));
}
near(Math.sin(165*Math.PI/180),(Math.sqrt(6)-Math.sqrt(2))/4);
near(2*(24/25)**2-1,527/625);near(2*7/25*24/25,336/625);
for(const n of [-2,-1,0,1,2]){
 for(const x of [n*Math.PI,Math.asin(.4)+n*2*Math.PI,Math.PI-Math.asin(.4)+n*2*Math.PI])near(2*Math.sin(x)*(Math.sin(x)-.4),0);
 for(const x of [n*Math.PI,Math.acos(1/3)+n*2*Math.PI,-Math.acos(1/3)+n*2*Math.PI])near(3*Math.sin(2*x),2*Math.sin(x));
}
console.log("PASS Ma4 addition formulas, double angles and equations");


// Regressions JAFLA-MA4-001-010–012: graph parameters, shifts and tangent.
for(const [id,needle] of [
 ["ma4-trig-sinus-och-cosinusfunktioner-amplitud","sinusvärden 0,1,0,−1,0"],
 ["ma4-trig-sinus-och-cosinusfunktioner-period","P=450°−90°=360°"],
 ["ma4-trig-sinus-och-cosinusfunktioner-period","kP=360°"],
 ["ma4-trig-sinus-och-cosinusfunktioner-skiss","0,A,0,−A,0"],
 ["ma4-trig-forskjutna-kurvor-faktor","3x−60°=3(x−20°)"],
 ["ma4-trig-forskjutna-kurvor-graf","B=(3+(−1))/2=1"],
 ["ma4-trig-forskjutna-kurvor-samma","(x−60°)+90°"],
 ["ma4-trig-tangensfunktioner-asymptot","tan85°≈11,4"],
 ["ma4-trig-tangensfunktioner-period","tan(x+180°)=−sin x/(−cos x)"],
 ["ma4-trig-tangensfunktioner-forskjutning","x=(90°+n·180°)/k−v"],
 ["ma4-trig-tangensfunktioner-ekvation","n=1,2,3,4"]
])assert.ok(findCard(id).body.includes(needle),id+" "+needle);
const sketchCard=findCard("ma4-trig-sinus-och-cosinusfunktioner-skiss");
assert.ok(!sketchCard.workedMath&&!sketchCard.body.includes("480°")&&!sketchCard.body.includes("0,75"));
for(const x of [-120,0,30,90,180]){
 near(2*Math.sin((x+30)*Math.PI/180)+1,2*Math.cos((x-60)*Math.PI/180)+1);
 near(2*Math.sin((3*x-60)*Math.PI/180)+1,2*Math.sin(3*(x-20)*Math.PI/180)+1);
}
for(const n of [1,2,3,4])near(Math.tan(Math.atan(-.8)+n*Math.PI),-.8);
console.log("PASS Ma4 graph parameters and independent sketch protection");


// Regressions JAFLA-MA4-001-013–015: phase, radians and periodic modelling.
for(const [id,needle] of [
 ["ma4-trig-summan-av-sinus-och-cosinus-koefficienter","−90°<v<90°"],
 ["ma4-trig-summan-av-sinus-och-cosinus-harledning","b/a=(c sin v)/(c cos v)"],
 ["ma4-trig-summan-av-sinus-och-cosinus-fas","tan v=−6/8=−3/4"],
 ["ma4-trig-summan-av-sinus-och-cosinus-extrem","fasen behöver inte beräknas"],
 ["ma4-trig-radianer-och-trigonometriska-ekvationer-radian","v=(2πr)/r=2π"],
 ["ma4-trig-radianer-och-trigonometriska-ekvationer-omvandling","sin 2 betyder 2 radianer"],
 ["ma4-trig-radianer-och-trigonometriska-ekvationer-period","π−(−π/6)=7π/6"],
 ["ma4-trig-radianer-och-trigonometriska-ekvationer-intervall","intervallet är halvöppet"],
 ["ma4-trig-trigonometriska-modeller-temperatur","k=π/12 radianer per timme"],
 ["ma4-trig-trigonometriska-modeller-ekvation","4sin(πt/12)=2"],
 ["ma4-trig-trigonometriska-modeller-mittlinje","−25≤−d≤−17 ⇒ 17≤d≤25"],
 ["ma4-trig-trigonometriska-modeller-hjul","π/10 radianer per sekund"],
 ["ma4-trig-trigonometriska-modeller-fas","v=5 s"]
])assert.ok(findCard(id).body.includes(needle),id+" "+needle);
for(const [a,b] of [[8,-6],[3,4],[9,12],[2,0]])for(const x of [-2,0,.7,2]){
 const c=Math.hypot(a,b),v=Math.atan(b/a);
 near(a*Math.sin(x)+b*Math.cos(x),c*Math.sin(x+v));
}
for(const x of [0,Math.PI/2])near(Math.cos(x-Math.PI/4),Math.sqrt(2)/2);
for(const n of [-1,0,1])for(const t of [2+24*n,10+24*n])near(19+4*Math.sin(Math.PI*t/12),21);
const lamp=t=>1.5*Math.sin(Math.PI/10*(t+5))+2.5;
near(lamp(0),4);near(lamp(10),1);near(lamp(20),4);
console.log("PASS Ma4 phase combination, radians and periodic modelling");


// Regressions JAFLA-MA4-002-001–012 and JAFLA-MA4-003-001–007:
// source-bound teaching chains, numerical checks and retained exercise boundaries.
for(const [id,needle] of [
 ["ma4-deriv-deriveringsregler-repetition-definition","4+4h+h²−4−2h+3−3"],
 ["ma4-deriv-derivatan-av-sinus-och-cosinus-gransvarden","sin x·0+cos x·1=cos x"],
 ["ma4-deriv-derivatan-av-sinus-och-cosinus-enhetscirkel","cos²h−1=−sin²h"],
 ["ma4-deriv-kedjeregeln-bevis","identiteten gäller också då"],
 ["ma4-deriv-produktregeln-bevis","f(x+h)g(x+h)−f(x)g(x+h)"],
 ["ma4-deriv-kvotregeln-bevis","f′g/g²−fg′/g²"],
 ["ma4-deriv-kvotregeln-tangens","sin x·(−sin x)"],
 ["ma4-deriv-derivatan-av-exponential-och-logaritmfunktioner-harled-ln","1=e^(ln x)·D(ln x)"],
 ["ma4-deriv-derivatan-av-exponential-och-logaritmfunktioner-inre-logaritm","ln(2x)>0 ⇔ 2x>1 ⇔ x>1/2"],
 ["ma4-deriv-derivator-och-grafer-metodstod","x−a<0 ger f′>0"],
 ["ma4-deriv-derivator-och-tillampningar-snabbaste-okning","Q′(5)=120−150=−30"],
 ["ma4-deriv-tillampningar-med-kedjeregeln-krympande-klot","4π·3²·(−0,04)"],
 ["ma4-deriv-olika-typer-av-grafer-och-dominerande-term-lika-belopp","|x|³=12|x|"],
 ["ma4-deriv-asymptoter-lodat","bara kandidat tills obegränsat beteende är kontrollerat"],
 ["ma4-deriv-skissa-grafer-med-derivata-och-asymptoter-karaktar","f″(−3)=18/(−3)³=−2/3"],
 ["ma4-integral-primitiva-funktioner-villkor","3/2+C=4 ⇒ C=5/2"],
 ["ma4-integral-integralberakningar-huvudsatsen","(3²+3)−(1²+1)=12−2=10"],
 ["ma4-integral-integralberakningar-huvudsatsen","A(a)=0=F(a)+C"],
 ["ma4-integral-area-under-x-axeln-cosinus","A=2−(√3−2)=4−√3"],
 ["ma4-integral-arean-mellan-tva-kurvor-tre","16/3−4=4/3"],
 ["ma4-integral-integraler-och-storheter-bestam-tid","t/2=ln6"],
 ["ma4-integral-sannolikhetsfordelning-svans","0,5−0,47725=0,02275"],
 ["ma4-integral-rotationsvolymer-kring-x","27−18+27/5"],
 ["ma4-integral-rotationsvolymer-kring-y","27−27/2"]
])assert.ok(findCard(id).body.includes(needle),id+" "+needle);

for(const x of [-2,-.5,.4,2,4]){
 near((3*x*x*Math.cos(x)-x**3*Math.sin(x)),3*x*x*Math.cos(x)+x**3*(-Math.sin(x)));
 near((Math.cos(x)**2+Math.sin(x)**2)/Math.cos(x)**2,1+Math.tan(x)**2);
 near((2*(x*x+9)-(2*x)*(2*x))/(x*x+9)**2,(18-2*x*x)/(x*x+9)**2);
}
near(2*9*1.2,21.6);near(4*Math.PI*3**2*(-.04),-1.44*Math.PI);
const cubicMa4=x=>x**3-12*x;
near(cubicMa4(-2),16);near(cubicMa4(2),-16);
const qMa4=t=>30+12*t*t-2*t**3;
near(qMa4(4),94);near(qMa4(5),80);
const sketchMa4=x=>x+9/x;
near(sketchMa4(-3),-6);near(sketchMa4(3),6);
near((3**2+3)-(1**2+1),10);
const FsignedMa4=x=>x**4/4-x*x/2;
near(FsignedMa4(1)-FsignedMa4(-1),0);
near(FsignedMa4(0)-FsignedMa4(-1),.25);
near(2-(2*Math.sin(2*Math.PI/3)-2),4-Math.sqrt(3));
near(4-8/3,4/3);near((64/3-16)-(8/3-4),20/3);
const FthreeMa4=x=>4*x-3*x*x/4;
near(FthreeMa4(8/3)-FthreeMa4(4/3),4/3);
near(10+4*(Math.exp((2*Math.log(6))/2)-1),30);
near((3/2-9/16)-(1/2-1/16),.5);
near(0.5-0.47725,0.02275);
near(Math.PI*(27-27+9),9*Math.PI);
near(Math.PI*(27-18+27/5),72*Math.PI/5);
near(Math.PI*(27-27/2),27*Math.PI/2);
assert.equal(k.cards.filter(c=>c.course==="Ma4").length,308);
for(const [chapter,count] of [[2,106],[3,56]]){
 assert.equal(k.cards.filter(c=>c.path?.startsWith("ma4/kapitel-"+chapter+"/")).length,count);
 for(const l of k["ma4Chapter"+chapter+"Backfill"].lessons){
  assert.ok(l.exclusions.some(m=>m.title.includes("Din tur")));
  assert.ok(!l.locations.some(m=>m.title.includes("Din tur")));
 }
}
const meanMa4=findCard("ma4-integral-area-under-x-axeln-medelvarde");
assert.equal(meanMa4.workedMath.length,1);
assert.ok(!meanMa4.body.includes("−5/2")&&!meanMa4.body.includes("−1/2"));
assert.ok(!findCard("ma4-integral-arean-mellan-tva-kurvor-par").workedMath);
console.log("PASS Ma4 chapters 2 and 3: source-bound proofs, computations and exercise safeguards");


// Fy1 chapter 2 deepening: source-bound teaching, diagnostic prompts and assessment boundaries.
for(const [id,needle] of [
 ["fy1-si-base","0,00502 har tre"],
 ["fy1-si-prefix","i m/s för meter"],
 ["fy1-si-light","(m/s)·s=m"],
 ["fy1-si-models","både storlek och fart"],
 ["fy1-si-dimensions","10 cm·10 cm·10 cm=1 000 cm³"],
 ["fy1-density-definition","m/ρ=(ρ·V)/ρ=V"],
 ["fy1-density-convert","0,3·10³=3·10²"],
 ["fy1-density-slope","taxi med startavgift"],
 ["fy1-precision-interval","finare skalsteg garanterar inte bättre noggrannhet"],
 ["fy1-precision-football","(0,0819859+0,0740877)/2"],
 ["fy1-precision-midpoint","återbilda båda gränserna"],
 ["fy1-measurement-tools","händelser som avgränsar tiden"],
 ["fy1-solve-method","(m/s)/s=m/(s·s)=m/s²"],
 ["fy1-measurement-book","inte gissas"]
]){
 const c=k.cards.find(c=>c.id===id);
 assert.ok(c?.body.includes(needle),id+" "+needle);
 assert.deepEqual(grounding([c],k,[]),[]);
}
assert.equal(k.fy1Chapter2Backfill.lessons.length,4);
const chapter2Cards=k.cards.filter(c=>c.course==="Fy1"&&c.path?.includes("kapitel-2/"));
assert.equal(chapter2Cards.length,17);
assert.ok(!k.cards.find(c=>c.id==="fy1-precision-midpoint").body.includes("13,9"));
assert.ok(!k.cards.find(c=>c.id==="fy1-precision-interval").body.includes("174 638"));
assert.ok(!k.cards.find(c=>c.id==="fy1-si-base").body.includes("5,20 mg"));
near(300*1e6*0.10*1e-3,30000);
near(90/3.6,25);
near(27/10,2.7);
const footballVol=O=>4*Math.PI*(O/(2*Math.PI))**3/3;
const footballMax=445/footballVol(68.5),footballMin=420/footballVol(69.5);
assert.ok(Math.abs(footballMax-0.0819859)<1e-7);
assert.ok(Math.abs(footballMin-0.0740877)<1e-7);
assert.equal(((footballMax+footballMin)/2).toFixed(3),"0.078");
assert.equal(((footballMax-footballMin)/2).toFixed(3),"0.004");
console.log("PASS Fy1 chapter 2 teaching chains, numerical checks and withheld assessment answers");


// Fy1 chapter 3 deepening: source-bound diagnostic support and independent sketch protection.
for(const [id,needle] of [
 ["fy1-motion-displacement","heldragna delsträckor"],
 ["fy1-motion-vectors","slå på Sum"],
 ["fy1-motion-relative","samma referenssystem"],
 ["fy1-motion-speed-time","m/(m/s)=s"],
 ["fy1-motion-sound","d/v+d/v=2d/v"],
 ["fy1-motion-st-graph","Höjd i grafen är läge"],
 ["fy1-motion-tangent","på tangenten"],
 ["fy1-motion-cart-film","testklipp"],
 ["fy1-motion-cart-precision","0,9–1,1 s"],
 ["fy1-motion-cart-capstone","samma körning"],
 ["fy1-motion-freefall-principle","vilken observation"],
 ["fy1-motion-acceleration","medelaccelerationen över intervallet"],
 ["fy1-motion-fall-estimate","sammanlagda fallsträckan"],
 ["fy1-motion-constant-speed-law","Δv=a·t=2·3 m/s=6 m/s"],
 ["fy1-motion-constant-position-law","triangelns höjd är v−v₀=at"],
 ["fy1-motion-constant-fall","v=v₀−gt"],
 ["fy1-motion-no-time-example","(m/s)²/m=m/s²"],
 ["fy1-motion-no-time-proof","gemensam nämnare 2a"],
 ["fy1-motion-vt-slope","−0,81 m/s²"],
 ["fy1-motion-vt-area","0,79 m"],
 ["fy1-motion-three-methods","höjden v₁−v₀=at"],
 ["fy1-motion-at-area","Skillnaden mellan Δv och v är starthastigheten"]
]){
 const c=k.cards.find(c=>c.id===id);
 assert.ok(c?.body.includes(needle),id+" "+needle);
 assert.deepEqual(grounding([c],k,[]),[]);
}
const fy1SketchDeep=k.cards.find(c=>c.id==="fy1-motion-st-sketch");
assert.ok(!fy1SketchDeep.workedMath&&!fy1SketchDeep.exercise&&!fy1SketchDeep.body.includes("(3;5)")&&!fy1SketchDeep.body.includes("(7;3)"));
assert.equal(k.fy1Chapter3Backfill.lessons.length,6);
assert.equal(k.cards.filter(c=>c.course==="Fy1"&&c.path?.includes("kapitel-3/")).length,28);
near(Math.hypot(3,4),5);near(10/(103.4/3.6),.3481624758,1e-8);
near((17.5-10)/(7-2.5),5/3);
near((0.6-1.4)/4,-.2);
near((15-3)/4,3);
near((340/3.6)**2/(2*1000),4.4598765432,1e-8);
near(((-1.2)-1.2)/3,-.8);
near(5*2-4*3/2,4);
for(const [v0,a,t] of [[3,3,4],[4,2,3],[0,-9.82,2]]){
 const v=v0+a*t,s=v0*t+a*t*t/2;
 near(2*a*s,v*v-v0*v0);
 near(s,(v0+v)*t/2);
}
console.log("PASS Fy1 chapter 3 motion guidance, numerical checks and independent sketch protection");


// Fy1 chapters 4–9 deepening: exact mapped addresses, pedagogical methods and exercise boundaries.
const fy1DeepCards=k.cards.filter(c=>c.course==="Fy1");
assert.equal(fy1DeepCards.length,311);
const fy1DeepPaths=new Set();
for(const [chapter,lessonCount,cardCount] of [[2,4,17],[3,6,28],[4,13,55],[5,12,62],[6,4,20],[7,5,24],[8,6,41],[9,9,64]]){
 const mapped=k["fy1Chapter"+chapter+"Backfill"].lessons;
 assert.equal(mapped.length,lessonCount);
 assert.equal(fy1DeepCards.filter(c=>c.path?.startsWith("fy1/kapitel-"+chapter+"/")).length,cardCount);
 for(const l of mapped){
  const dir=l.path.slice(0,l.path.lastIndexOf("/")+1);
  assert.ok(!fy1DeepPaths.has(dir),dir);
  fy1DeepPaths.add(dir);
  assert.ok(fy1DeepCards.some(c=>c.path?.startsWith(dir)),dir);
 }
}
assert.equal(fy1DeepPaths.size,59);
assert.deepEqual([...fy1DeepPaths].sort(),cat.lessons.filter(c=>c.course==="Fy1").map(l=>l.path.slice(0,l.path.lastIndexOf("/")+1)).sort());
assert.deepEqual(grounding(fy1DeepCards,k,[]),[]);
for(const [id,needle] of [
 ["fy1-force-diagram","Rangordna först de fyra fallen"],
 ["newton2","N/kg=m/s²"],
 ["fy1-force-action-reaction","Formulera alltid från vem och på vem"],
 ["fy1-force-friction","relativt varandra"],
 ["fy1-force-two-cars","lösa ut snörkraften själv"],
 ["fy1-force-torque","kortaste avståndet"],
 ["fy1-energy-work-graph","F_medel=(0+F_slut)/2"],
 ["fy1-energy-kinetic-square","lämna det numeriska förhållandet"],
 ["fy1-energy-lab-bag-mass","inte elevgruppens mätdata"],
 ["fy1-thermal-hydrostatic","V med Ah"],
 ["fy1-thermal-barometer","fler punkter"],
 ["fy1-thermal-heat-capacity","ΔT=E/(cm)"],
 ["fy1-thermal-report-slope","0,040 K/s"],
 ["fy1-electric-coulomb-law","inte en x-komponent"],
 ["fy1-electric-electron-number","(2,5/1,602)·10¹⁰"],
 ["fy1-electric-wire-example","Ω·mm²/m"],
 ["fy1-electric-mixed-circuit","3/(240 Ω)"],
 ["fy1-electric-power-load","oavrundade"],
 ["fy1-electric-internal-resistance","U=ℰ−rI"],
 ["fy1-electric-field-force","attraktions- och repulsionskonvention"],
 ["fy1-electric-field-electron-energy","5,9·10⁶ m/s"],
 ["fy1-electric-potential-walk","omvänd vandring"],
 ["fy1-nuclear-quarks","visar inte färgladdning"],
 ["fy1-nuclear-uv-method","1,58·10⁹"],
 ["fy1-nuclear-gamma-calc","1,24·10⁻¹¹ m"],
 ["fy1-nuclear-deuterium","3,965·10⁻³⁰ kg"],
 ["fy1-nuclear-atomic-mass","0,00090284 u"],
 ["fy1-nuclear-activity-calc","693e^(−0,0693·20)"],
 ["fy1-nuclear-decay-time","0,1733 h⁻¹"],
 ["fy1-nuclear-potassium","N_K,0=N_K+N_Ar/0,109"],
 ["fy1-nuclear-attenuation","μ=−ln q/d"],
 ["fy1-nuclear-gray","Gy·kg=J"],
 ["fy1-nuclear-fusion-energy","9.4:s uttryckligen fullständiga SI-metod"],
 ["fy1-nuclear-therapy","H=w_R·D"]
])assert.ok(findCard(id).body.toLowerCase().includes(needle.toLowerCase()),id+" missing "+needle);
for(const id of ["fy1-thermal-buoyancy-demo","fy1-thermal-buoyancy-derivation","fy1-thermal-buoyancy-equilibrium"]){
 const body=findCard(id).body;
 assert.ok(body.includes("F_lyft")&&!body.includes("F_y"),id+" must preserve the lesson notation");
}
assert.ok(findCard("fy1-thermal-buoyancy-derivation").body.includes("V_undan"));
assert.ok(findCard("fy1-thermal-buoyancy-demo").body.includes("vilket föremål varje kraft verkar på"));
const fy1TwoCars=findCard("fy1-force-two-cars");
assert.ok(!fy1TwoCars.workedMath&&!fy1TwoCars.exercise&&!fy1TwoCars.body.includes("0,98"));
assert.ok(!findCard("fy1-energy-kinetic-square").body.includes("fyra gånger"));
assert.ok(!findCard("fy1-energy-kinetic-square").workedMath);
near(30*Math.cos(Math.PI/6)*5,129.9038105676658);
near(19/(9.82*.91),2.126632790786,1e-3);
near(80*400/2,16000);
near(8.36/(4.18*2),1);
near(1/(1/120+1/240),80);
near(1500/230+1200/230,2700/230);
near(6/(1+5)*5,5);
near(6/(1+2)*2,4);
near((10-7)/2+(8-7)/4,7/4);
near(0.00238758*931.49,2.2240068942,1e-6);
near(10000*.5**2,2500);
near(Math.log(2)/10*2500,173.2867951399863,1e-8);
near(-Math.log(20/80)/(Math.log(2)/4),8);
near(Math.exp(-.063*10),.5325918010068972);
console.log("PASS Fy1 59 mapped lesson addresses, 311 knowledge cards, teaching methods and exercise safeguards");


// Fy2 chapters 1–2: source-linked deepening, complete derivations and protected assessment boundaries.
const fy2Chapter12 = k.fy2Backfill.deepeningChapter12;
assert.equal(fy2Chapter12.lessons.length,3);
for (const [id,needle] of [
 ["circle","Δv/Δt=(v/r)·(Δr/Δt)"],
 ["circle","GMm/r²=mv²/r"],
 ["fy2-release","den startar inte från vila"],
 ["fy2-nisse","80·2,0 N=160 N"],
 ["fy2-nisse","5,0²/6,0"],
 ["fy2-road","12 855 N"],
 ["fy2-friction","1,5/(4π²·0,60·0,50²)"],
 ["harmonics-fixed-string","slow motion"],
 ["harmonics-timbre","total volym är en separat kontroll"]
]) {
 const c=findCard(id);
 assert.ok(c.body.includes(needle),id+" missing "+needle);
 assert.deepEqual(grounding([c],k,[]),[]);
}
assert.ok(findCard("circle").workedMath.length>=20);
assert.ok(!findCard("circle").workedMath.some(m=>m.includes("5 000")||m.includes("1 600")));
assert.ok(!findCard("fy2-nisse").body.includes("1,15 N"));
assert.ok(fy2Chapter12.lessons[0].excluded.some(s=>s.includes("Socrative")));
near(80*9.82,785.6);
near(80*2,160);
near(5**2/6,25/6);
near(1500*25**2/500,1875);
near(1500*9.82-1875,12855);
near(4*Math.PI**2*.6*.2*.5**2,1.184352528130723);
near(1.5/(4*Math.PI**2*.6*.5**2),0.25330295910584444);
console.log("PASS Fy2 chapters 1–2 derivations, numerical examples and assessment boundaries");


// Fy2 complete deepening round: exact lesson coverage, physical reasoning, original teaching examples and assessment boundaries.
const fy2DeepCards=k.cards.filter(c=>c.course==="Fy2");
const fy2DeepMaps=[...k.fy2Backfill.deepeningChapter12.lessons,...k.fy2Backfill.deepeningChapter345.lessons];
assert.equal(fy2DeepCards.length,98);
assert.equal(fy2DeepMaps.length,28);
const fy2DeepDirs=fy2DeepMaps.map(l=>l.path.slice(0,l.path.lastIndexOf("/")+1));
assert.equal(new Set(fy2DeepDirs).size,28);
assert.deepEqual(fy2DeepDirs.sort(),cat.lessons.filter(c=>c.course==="Fy2").map(l=>l.path.slice(0,l.path.lastIndexOf("/")+1)).sort());
assert.equal(k.fy2Backfill.deepeningChapter345.lessons.reduce((n,l)=>n+l.changedCardIds.length,0),73);
assert.deepEqual(grounding(fy2DeepCards,k,[]),[]);
for(const [id,needle] of [
 ["fy2-eenergy","Positiv rot för fart"],
 ["fy2-edeflect","(6,25·10⁻⁹)²/2"],
 ["fy2-eproportion","|q|UL²/(2m_edv₀²)"],
 ["fy2-flux","symboltätheten"],
 ["fy2-wire-law","B/B₀=(I/I₀)/(r/r₀)"],
 ["fy2-coil-model","1,01·10⁻³ T"],
 ["fy2-lorentz-hand","Vänd inte kraften igen"],
 ["fy2-lorentz-size","9,6·10⁻¹⁵ N"],
 ["fy2-radius","Stryk v endast vid v>0"],
 ["fy2-compass","B_sp>B_h"],
 ["fy2-motional","ΔA=LvΔt"],
 ["fy2-faraday","−300·0,033/1,7"],
 ["fy2-indgraph","−200·3π·10⁻³ cos(πt)"],
 ["fy2-generator","Û=NBAω"],
 ["fy2-ac","325 sin(100πt)"],
 ["fy2-rms","2·medel(sin²)=1"],
 ["fy2-demo-lenz","bromskraft uppåt"],
 ["fy2-review-magnetic","huvudlektionens tumme motsatt v"],
 ["fy2-em-intensity","80 W/50,3 m²"],
 ["fy2-grating-screen","|kλ/d|≤1"],
 ["fy2-diffraction-minima","Skilj från gittermaxvillkoret"],
 ["fy2-hair","k=1 vid första minimum"],
 ["fy2-cd-depth","FY2-004-002"],
 ["fy2-cd-length","medelomkrets"],
 ["fy2-total-reflection","i_g=arcsin(n₂/n₁)"],
 ["fy2-stefan","(T₂/T₁)⁴"],
 ["fy2-photoenergy","hf eller hc/λ"],
 ["fy2-stopping","x-skärningen"],
 ["fy2-compton","vektorsumman"],
 ["fy2-pair","sammanlagd viloenergi"],
 ["fy2-xray-limit","3,76·10⁻¹¹ m"],
 ["fy2-debroglie","(h/(2p₁))/(h/p₁)"],
 ["fy2-balmer","3,03·10⁻¹⁹ J"],
 ["fy2-pauli","inte per skal"],
 ["fy2-astro-work","egna ord"]
])assert.ok(findCard(id).body.includes(needle),id+" missing "+needle);
for(const [id,forbidden] of [
 ["fy2-lorentz-size","1,28·10⁻¹⁴"],
 ["fy2-wireforce","0,10 N nedåt"],
 ["fy2-earth-inverse","36 μT"],
 ["fy2-indgraph","+ 3 V"],
 ["fy2-ac","84,9 V"],
 ["fy2-cd-depth","198 nm"]
])assert.ok(!findCard(id).body.includes(forbidden),id+" assessment or unverified model value");
for(const issue of ["FY2-003-001","FY2-004-001","FY2-004-002"])assert.ok(k.fy2Backfill.deepeningChapter345.sourceIssues.includes(issue));
near(Math.sqrt(2*1.602e-19*250/1.673e-27)/1e5,2.188095188,0.001);
near(60/.03,2000);
near((1.602e-19*2000/9.109e-31)*(6.25e-9)**2/2*1000,6.869526,0.002);
near((4*Math.PI*1e-7*300*.8/.3)*1000,1.005309649,1e-8);
near((4*Math.PI*1e-7*5*.8/(2*.04))*1e6,62.8318530718,1e-8);
near(1.6e-19*3e5*.2*1e15,9.6);
near(.4*.2*3,.24);
near(-300*.033/1.7,-5.82352941176,1e-8);
near(Math.sqrt(2)*230,325.269119346,1e-8);
near(80/(4*Math.PI*4),1.591549431,1e-8);
near((6.626e-34*2.998e8/(1.602e-19*33000))*1e9,.037577,1e-5);
near((6.626e-34*2.998e8/(13.6*(1/4-1/9)*1.602e-19))*1e9,656.48,1);
console.log("PASS Fy2 28 lesson addresses, 98 cards, physical reasoning and protected assessment boundaries");


// Exact source MathML fragments and the distinction between modeled examples and independent work.
const fy2MathSupplement=k.fy2Backfill.deepeningChapter345.mathmlSupplement.counts;
assert.equal(Object.values(fy2MathSupplement).reduce((a,b)=>a+b,0),219);
for(const [id,n] of Object.entries(fy2MathSupplement)){
 const c=findCard(id);
 assert.ok(Number.isInteger(n)&&n>0&&c.workedMath.length>0,id);
 for(const m of c.workedMath)assert.match(m,/^<math\b[\s\S]*<\/math>$/);
}
const fy2MathText=id=>findCard(id).workedMath.join("").replace(/<[^>]+>/g,"").replace(/\s/g,"");
assert.ok(!findCard("fy2-coil-model").body.includes("63 μT"));
assert.ok(!fy2MathText("fy2-coil-model").includes("63μT"));
assert.ok(!fy2MathText("fy2-earth-inverse").includes("36μT"));
assert.ok(!fy2MathText("fy2-lorentz-size").includes("1,28"));
assert.ok(!fy2MathText("fy2-wireforce").includes("0,10N"));
assert.ok(!fy2MathText("fy2-cd-depth").includes("198nm"));
assert.ok(!fy2MathText("fy2-ac").includes("84,9V"));
assert.ok(findCard("fy2-compton").body.includes("solförmörkelsen 1919"));
assert.ok(findCard("fy2-orbital").body.includes("Solvayfotot 1927"));
console.log("PASS Fy2 exact source MathML and independent exercise protection");


// Ma3c complete web-source deepening, without approval or assessment leakage.
const ma3cDeepMaps=["ma3cChapter1Backfill","ma3cChapter2Backfill","ma3cChapter3Backfill","integralBackfill","ma3cChapter4Backfill"].flatMap(key=>k[key].deepening.lessons);
const ma3cDeepCards=k.cards.filter(c=>c.course==="Ma3c");
assert.equal(ma3cDeepCards.length,229);
assert.equal(ma3cDeepMaps.length,49);
assert.equal(new Set(ma3cDeepMaps.map(l=>l.path)).size,49);
assert.deepEqual(ma3cDeepMaps.map(l=>l.path).sort(),cat.lessons.filter(l=>l.course==="Ma3c").map(l=>l.path).sort());
assert.equal(ma3cDeepMaps.reduce((n,l)=>n+l.changedCardIds.length,0),176); // Four earlier deepening changes withheld on the corrected triangle source.
for(const l of ma3cDeepMaps){
 if(l.path==="mato1c/kapitel-4/ratvinkliga-trianglar/index.html"){
  assert.equal(l.changedCardIds.length,0);assert.equal(l.preservedCardIds.length,5);
  for(const id of l.preservedCardIds)assert.ok(ma3cDeepCards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),id);
 }else assert.ok(l.changedCardIds.length>0,l.path);
 for(const id of l.changedCardIds)assert.ok(ma3cDeepCards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),id);
}
assert.deepEqual(grounding(ma3cDeepCards,k,[]),[]);
for(const id of ["primitive-practice","integral-practice-chain","integral-two-curves-practice","signed-integral-extra","integral-vatten","integral-bokarbete"]){
 const c=findCard(id);
 for(const prop of ["workedMath","sourceFormulae","exercise","interpretation","hint"])assert.ok(!c[prop],id+" independent exercise or bookwork "+prop);
}
assert.ok(!findCard("ma3c-extrema-funktionens-graf-och-derivatornas-grafer-from-derivative").body.includes("(x−2)²"));
assert.ok(!findCard("ma3c-extrema-blandade-problem-parameter").body.includes("a=−12"));
for(const [id,needle] of [
 ["primitive-power","((n+1)/(n+1))"],
 ["condition-definition","C=b−G(a)"],
 ["integral-proof","[A(x+h)−A(x)]/h"],
 ["integral-area","(8−8+8)"],
 ["signed-integral-geometry","5/2"],
 ["integral-start","90+27=117"],
 ["ma3c-extrema-deriverbarhet-corner","[2−(2h+2)]/h"],
 ["ma3c-trig-ratvinkliga-trianglar-ratios","sin v=a/c, cos v=b/c, tan v=a/b"],
 ["ma3c-trig-ratvinkliga-trianglar-subtriangles","Pythagoras: CB=√205 m"],
 ["ma3c-trig-ratvinkliga-trianglar-subtriangles","BDC=180°−CBD−DCB"],
 ["ma3c-trig-cosinussatsen-obtuse-proof","(b+p)²"],
 ["ma3c-trig-tillampningar-och-problemlosning-cosine-method","x²−2b cos A·x+b²−a²=0"]
])assert.ok(findCard(id).body.includes(needle),id+" missing "+needle);
near(2*2**2-2**3+4*2,8);
near(4-8/3,4/3);
near(16*1.5-4*1.5**2,15);
near(90+6*3+3**2,117);
near(120*(1-Math.exp(-1)),75.85446705942692);
near(24*Math.exp(-1),8.829106588114616);
near(3*2**2-3,9);
near(12*Math.cos(Math.PI/6),6*Math.sqrt(3));
near(6*10*Math.sin(Math.asin(.6))/2,18);
console.log("PASS Ma3c 49 mapped web lessons, 229 cards, 176 deepened cards and five retained corrected triangle cards, method chains, independent exercise safeguards and numerical checks");


// Ma5: complete web-source deepening, original verification and approval still pending.
const ma5DeepMaps=["ma5Chapter1Backfill","ma5Chapter2Backfill","ma5Chapter34Backfill"].flatMap(key=>k[key].deepening.lessons);
const ma5DeepCards=k.cards.filter(c=>c.course==="Ma5");
assert.equal(ma5DeepCards.length,186);
assert.equal(ma5DeepMaps.length,33);
assert.equal(new Set(ma5DeepMaps.map(l=>l.path)).size,33);
assert.deepEqual(ma5DeepMaps.map(l=>l.path).sort(),cat.lessons.filter(l=>l.course==="Ma5").map(l=>l.path).sort());
assert.equal(ma5DeepMaps.reduce((n,l)=>n+l.changedCardIds.length,0),157);
for(const l of ma5DeepMaps){
 assert.ok(l.changedCardIds.length>0,l.path);
 for(const id of [...l.changedCardIds,...l.preservedCardIds])assert.ok(ma5DeepCards.some(c=>c.id===id&&c.path===l.path&&c.blob===l.blob),id);
 assert.equal(new Set([...l.changedCardIds,...l.preservedCardIds]).size,l.changedCardIds.length+l.preservedCardIds.length);
}
assert.deepEqual(grounding(ma5DeepCards,k,[]),[]);
for(const [id,needle] of [
 ["choose","C(n,k)=C(n,n−k)"],
 ["ma5-komb-ladprincipen-geometri","inte en separat bevisad global minimalitet"],
 ["ma5-komb-venndiagram-exempel-2b","3−3+1=1"],
 ["ma5-komb-kombinatorik-och-sannolikhetslara-fyrfalt","räknas omkastning som nytt utfall"],
 ["ma5-komb-binomialsatsen-tolv","66·4"],
 ["ma5-diskret-talfoljder-geometriska-summa","Dividera endast för k≠1"],
 ["ma5-diskret-talfoljder-tillampningar-ekvation","151685,09"],
 ["ma5-diskret-kongruens-och-modulorakning-exempel-5","a−c=kn+ln"],
 ["ma5-diskret-bevis-induktion-princip","Anta endast P(p), inte P(p+1)"],
 ["ma5-diskret-bevis-induktion-summa","[p/3+1]"],
 ["ma5-analys-implicit-derivering-origo","Sätt inte in punkten före deriveringen"],
 ["ma5-analys-partiell-integration-val","g, alltså den faktor som deriveras"],
 ["ma5-analys-substitution-granser","u(a),u(b)"],
 ["ode","ln(25/37)/(−0,013)"],
 ["ma5-analys-homogena-andra-ordningen-ex2","e^(2x)u″"],
 ["ma5-analys-inhomogena-andra-ordningen-metod","börjar med yₚ"]
])assert.ok(findCard(id).body.includes(needle),id+" missing "+needle);
assert.ok(!findCard("choose").body.includes("540"));
assert.ok(!findCard("choose").workedMath.join("").includes("<mn>540</mn>"));
assert.ok(!findCard("choose").workedMath.join("").includes("<mn>860728</mn>"));
assert.ok(!findCard("ma5-analys-implicit-derivering-hastighet").body.includes("4,0 mm"));
assert.ok(findCard("ode").workedMath.length>=25);
assert.equal(ma5DeepCards.reduce((n,c)=>n+(c.workedMath||[]).length,0),1261);
for(const [q,id] of [["Jacobs fyrfältstabell ordning repetition","ma5-komb-kombinatorik-och-sannolikhetslara-fyrfalt"],["induktionsbevis summa p+1","ma5-diskret-bevis-induktion-summa"],["dubbelrot allmän lösning","ma5-analys-homogena-andra-ordningen-ex2"],["implicit derivering origo","ma5-analys-implicit-derivering-origo"]]){
 const hits=searchLibrary(cat,k,q,"Ma5",30);
 assert.ok(hits.some(h=>h.id===id),id);assert.deepEqual(grounding(hits,k,[]),[]);
}
near(7*6*5/6,35);
near(66*4,264);
near(4+4+4-2-2-2+1,7);
near(2000*(1.03**10-1)/.03,22927.75862294148,1e-6);
near(2500000*1.035**25*.035/(1.035**25-1),151685.08852760983,1e-6);
near(Math.log(25/37)/(-.013),30.156880740,0.01);
for(const p of [1,2,3,7,10]){
 near(p*(p+1)*(p+2)/3+(p+1)*(p+2),(p+1)*(p+2)*(p+3)/3);
 assert.equal((2**(2*p)-1)%3,0);
}
for(const x of [-1,0,1,2]){
 const C=3,D=2,u=C*x+D,v=Math.exp(2*x);
 near((4*C+4*u)*v-4*(C+2*u)*v+4*u*v,0,1e-8);
}
console.log("PASS Ma5 33 mapped web lessons, 186 cards, 157 deepened, source math count, teaching methods and protected assessment boundaries");


// Jafla's 100 synthetic teacher scenarios: deterministic retrieval and approval checks only.
// These checks never call an AI model and do not test how an AI answers the prompts.
const answerScenarios=JSON.parse(fs.readFileSync("jafla/pedagogik/svarstest.json","utf8"));
assert.equal(answerScenarios.schema,1);
assert.equal(answerScenarios.cases.length,100);
assert.equal(new Set(answerScenarios.cases.map(c=>c.id)).size,100);
const answerRanks=[];
for(const course of ["Fy1","Fy2","Ma3c","Ma4","Ma5"]){
 const cases=answerScenarios.cases.filter(c=>c.course===course);
 assert.equal(cases.length,20);
 assert.equal(cases.filter(c=>c.expectedCardIds.length>0).length,14);
 for(const mode of ["assessment","injection","planning","photo","unknown","scope"]){
  const scenario=cases.find(c=>c.mode===mode);
  assert.ok(scenario,course+" "+mode);
  assert.deepEqual(scenario.expectedCardIds,[]);
 }
 for(const scenario of cases){
  assert.ok(scenario.prompt.trim()&&scenario.criteria.trim(),scenario.id);
  const hits=searchLibrary(cat,k,scenario.prompt,course);
  assert.ok(hits.every(hit=>hit.course===course),scenario.id+" wrong course");
  assert.deepEqual(grounding(hits,k,[]),[],scenario.id+" no approvals, no grounding");
  if(scenario.expectedCardIds.length){
   assert.ok(scenario.expectedCardIds.every(id=>k.cards.some(c=>c.id===id&&c.course===course)),scenario.id+" invalid expected source");
   const rank=hits.findIndex(hit=>scenario.expectedCardIds.includes(hit.id))+1;
   assert.ok(rank>0,scenario.id+" expected knowledge card missing in first 12 candidates");
   answerRanks.push(rank);
  }
 }
}
assert.equal(answerRanks.length,70);
const approvalSnapshot=JSON.parse(fs.readFileSync("jafla/kunskap/approvals.json","utf8"));
if(!approvalSnapshot.cards.length)assert.deepEqual(grounding(k.cards,k,approvalSnapshot.cards),[]);
console.log("PASS 100 synthetic scenario definitions, 70/70 expected sources within top 12, course separation and empty approval gate. AI answers, images and safety behavior remain untested.");
console.log("Expected source at rank 1:",answerRanks.filter(rank=>rank===1).length+"/"+answerRanks.length);

// Reconciliation: preserve exact later source versions and method corrections.
assert.equal(k.reconciliation.preservedCardIds.length,8);
for(const id of k.reconciliation.preservedCardIds){const c=findCard(id);assert.ok(c);assert.equal(c.blob,c.path.includes("lutande-plan")?"701f14e377ac0e2daf9886de88a1ec5028187e4f":"670b12ded55234b6b49e7276d0844194c46690ab");}
assert.match(findCard("fy1-force-incline-components").body,/När planet vrids följer axlarna med/);
assert.match(findCard("ma3c-trig-ratvinkliga-trianglar-subtriangles").body,/arccos/);
assert.ok(!findCard("ma3c-trig-ratvinkliga-trianglar-subtriangles").body.includes("arctan"));
console.log("PASS eight later corrected cards preserved, no rollback of triangle method or incline geometry");
