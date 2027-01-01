'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const guide=require('../../jafla/pedagogik/jafla-local-guide.js');
const support=require('../../jafla/pedagogik/fy1-question-support.js');
const rows=Array.from({length:18},(_,i)=>({title:'Bild '+(i+1),protected:false,body:''}));
const cases=[
 ['nuclear','Varför ökar atomnumret vid beta minus?',4],['decay','Gjorde vi fel om 13 tärningar blev kvar?',2],
 ['materia','Betyder 50 Bq att vi hör 50 klick varje sekund?',6],['dos','Varför delar vi med massan?',5],
 ['fusion','Hur kan kedjan vara oförändrad?',4],['medical','Varför vet vi inte exakt var det hände vid PET?',6],
 ['live-vt27-fy1-kapitel-2-matnoggrannhet','Varför är ena punkten tom?',3],
 ['live-vt27-fy1-kapitel-2-storheter-och-enheter','Hur märker jag att jag vänt på divisionen?',5],
 ['live-vt27-fy1-kapitel-3-hastighet','Varför delar vi med 3,6 när vi går från km/h till m/s?',1],
 ['live-vt27-fy1-kapitel-3-hastighet','Varifrån kommer 3,6?',1],
 ['live-vt27-fy1-kapitel-3-s-t-graf','Står jag vid noll när linjen är vågrät?',2],
 ['live-vt27-fy1-kapitel-3-acceleration','Är hastigheten negativ när jag bromsar?',5],
 ['live-vt27-fy1-kapitel-3-v-t-och-a-t-grafer','Varför blir det meter av en area?',4],
 ['live-vt27-fy1-kapitel-3-konstant-acceleration','Var kommer halvan ifrån?',3],
 ['live-vt27-fy1-kapitel-4-newtons-forsta-lag','Hur kan klossen röra sig när summan är noll?',4],
 ['newton','Varför får jag inte använda dragkraften direkt?',3],
 ['live-norm-newton3','Varför tar krafterna inte ut varandra?',2]
];
for(const [id,q,slide] of cases){
 const hit=support.find(id,guide.fold(q),rows);assert.equal(hit?.[0],slide,id+' '+q);
 assert.equal(hit[4].length,3); assert(hit[4].every(x=>x.length>15));
 assert(!support.find(id,guide.fold(q),rows.map((r,i)=>({...r,protected:i===slide-1}))),id+' protected');
 assert(!support.find(id,'vad kostar en cykel',rows),id+' unrelated');
}
assert.equal(support.find('live-vt27-fy1-kapitel-3-hastighet',guide.fold('Varför multiplicerar vi från m/s till km/h?'),rows)[3],'Omvandla till kilometer per timme');
assert(!support.find('exact','3 6',rows));
const conversion=support.math('Omvandla hastigheten',0);assert(conversion.includes('<mfrac>')&&conversion.includes('36 000')&&conversion.includes('3 600'));
const speed=fs.readFileSync('fy1/kapitel-3/rorelse.js','utf8');
assert(speed.includes("const speed = m + content.o('/')")&&speed.includes("acceleration = m + content.o('/')"));
console.log('PASS '+cases.length+' lokala frågor, skyddade bilder, orelaterade frågor, MathML och enheter');
