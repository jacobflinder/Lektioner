import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {row}=require('./source-augusti.js');
const source={title:'Pröva kraftresultanten',body:'Peka ut föremålet. Skriv kraftresultanten. Kontrollera enheten.',formulas:['<math><mn>2</mn><mo>+</mo><mn>2</mn></math>'],protected:false};
const mapped=row(source,2);
assert.equal(mapped.index,2);
assert.equal(mapped.title,source.title);
assert.equal(mapped.model,'review');
assert.equal(mapped.focus,'Peka ut föremålet.');
assert.equal(mapped.questions.length,1);
assert.equal(mapped.questions[0].requiresAttempt,true);
assert.equal(mapped.questions[0].steps.length,4);
assert.ok(mapped.questions[0].steps.every(step=>step.trim()));
assert.equal(mapped.worked.stages.length,4);
assert.ok(mapped.worked.stages[1].math.includes('<math>'));
assert.deepEqual(mapped.questions[0].stages,mapped.worked.stages);
assert.equal(mapped.worked.requiresAttempt,true);
assert.equal(mapped.protected,false);
const multiFormula=row({...source,formulas:Array.from({length:6},(_,i)=>'<math><mn>'+String(i+1)+'</mn></math>')},0,'live-augusti-fy2-cirkular');
assert.equal(multiFormula.worked.stages.reduce((total,stage)=>total+(stage.math.split('<math').slice(1)||[]).length,0),6);
assert.ok(mapped.support.explain.includes(source.body));
const integral=row({...source,title:'Integralberäkning med primitiv funktion'},0,'live-ht-mato1c-integralberakning-med-primitiv-funktion');
assert.equal(integral.questions[0].prompt.includes('tecknad integral'),true);
assert.match(integral.questions[0].steps[2],/F\(b\)−F\(a\)/u);
const field=row({...source,title:'Laddade partiklar i magnetfält'},1,'live-ht-fy2-laddade-partiklar');
assert.match(field.questions[0].steps[1],/högerhandsregeln/u);
assert.match(field.support.summary,/riktning/u);
const potential=row({...source,title:'Elektrisk potential'},0,'live-ht-fy1-potential');
assert.match(potential.questions[0].steps[1],/ΔE=qΔV/u);
const locked=row({...source,protected:true},0,'live-ht-fy2-laddade-partiklar');
assert.equal(locked.protected,true);
assert.equal(locked.questions[0].requiresAttempt,true);

for(const [id,title,pattern] of [
 ['live-vt27-fy1-kapitel-2-si-systemet','SI-systemet',/SI-enheter|enhetsomvandling/iu],
 ['live-vt27-fy1-kapitel-3-s-t-graf','s–t-graf',/axlar|graf/iu],
 ['live-vt27-fy1-kapitel-4-phet-newtons-andra-lag','PhET-kraftförsök',/förutsägelse|mätvärden/iu],
 ['live-vt27-fy1-kapitel-4-newtons-forsta-lag','Newtons första lag',/friläggningsdiagram|krafter/iu],
 ['live-vt27-fy1-kapitel-5-arbete-och-energi','Arbete och energi',/system|energi/iu],
 ['live-vt27-ma4-kapitel-1-radianer-och-trigonometriska-ekvationer','Radianer och trigonometriska ekvationer',/radianer|vinkelmått/iu],
 ['live-vt27-ma4-kapitel-2-kedjeregeln','Kedjeregeln',/inre funktionen/iu],
 ['live-vt27-ma5-kapitel-2-bevis-induktion-exempel','Induktion',/basfall|induktion/iu],
 ['live-vt27-ma5-kapitel-3-substitution','Substitution',/substitution/iu],
 ['live-vt27-ma5-kapitel-4-homogena-andra-ordningen','Differentialekvationer',/homogen|villkor/iu],
 ['live-vt27-fy2-kapitel-4-rontgen','Röntgen',/foton|modell/iu],
 ['live-vt27-fy2-kapitel-5-grupparbete','Grupparbete',/prövbar fråga|belägg/iu]
]){
 const r=row({title,body:'Beräkna och jämför storheterna i lektionen.',formulas:['<math><mn>2</mn><mo>+</mo><mn>2</mn></math>'],protected:false},0,id);
 assert.match(r.questions[0].prompt,/\?$/u);
 assert.ok(r.questions[0].steps.length===4&&r.questions[0].steps.every(x=>x.trim()));
 assert.ok(r.questions[0].steps.some(x=>pattern.test(x))||pattern.test(r.support.summary));
 assert.equal(r.questions[0].requiresAttempt,true);
 assert.ok(r.worked.stages.some(stage=>stage.math.includes('<math>')));
}

console.log('PASS live-source Jafla rows: course-specific questions, staged explanations, per-step MathML, figure context and attempt protection');