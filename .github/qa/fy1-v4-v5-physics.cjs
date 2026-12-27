'use strict';
// Oberoende räknekontroller för de numeriska exemplen och bokuppgifterna.
const assert=require('node:assert/strict');
const near=(a,b,t)=>assert.ok(Math.abs(a-b)<=t,`${a} ≈ ${b}`);
const dm=(2*2014102-(3016029+1008665))/1e6;
near(dm,.003510,1e-12);near(dm*931.5,3.269565,1e-10);
// 978: approximativa atommassor i u. Negativt Q innebär tillförd energi.
const qAl=(26.98153853+4.002603254-29.97831375-1.008664916)*931.5;
near(qAl,-2.64,.02);
// 980: den kortare halveringstiden minskar förhållandet U-235/U-238.
assert.ok(2**(-2/0.704)/2**(-2/4.468)<1);
// 985: total massenergi inklusive positronernas annihilation.
near((4*1.00782503223-4.00260325413)*931.5,26.73,.02);
const c=299792458;
for(const k of [0,1,2])assert.deepEqual([0,1,2,3].map(n=>k**n),k===0?[1,0,0,0]:k===1?[1,1,1,1]:[1,2,4,8]);
const energyPerProton=6e6*1.602176634e-19;
const protonsPerSecond=3.9e26/energyPerProton;
near(protonsPerSecond/1e38,4.057,0.01);
const kgPerSecond=protonsPerSecond*1.67262192369e-27;
near(kgPerSecond/1e11,6.785,.02);
near(kgPerSecond*365.25*86400/1000/1e16,2.14,.01); // 987 b, ton/år
near(3*(40/60)*5*6,60,1e-10); // 992
near(Math.exp(-.58*3),.1755,.0001);near(Math.exp(-.17*3),.6005,.0001); // 993
near(100*2**(-600/110),2.28,.01); // 994, 110 min halveringstid
near((1.1-c*.15e-9)/2,.5275156,1e-7); // 998 a, från först träffade detektorn
// Bokens Q=5 för protoner, verifierat i straldoser/KALLKONTROLL.md.
near(2*.0046/(5*150e-6),12.2666666667,1e-8); // 996 a, sekunder
const radius=.022/2,volume=4*Math.PI*radius**3/3;
near(60*1000*volume,.3346,.0002); // 997, antagen densitet 1000 kg/m³
near(c*.15e-9/2,.0224844,1e-7);near(c*.05e-9/2,.0074948,1e-7); // 998
console.log('PASS massdefekt, kedjeprincip, 987, 992–994, 997–998');
