'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const p='fy2/planering/planering-data.json',before=JSON.parse(execFileSync('git',['show','4f1aabd0fcd79bb75eabffaf8e830554b9440623:'+p],{encoding:'utf8'})),after=JSON.parse(fs.readFileSync(p,'utf8'));
const ledger=require('../../granskning/mathml-del-22e-fy2-ledger.json');
// Subsequent induction revision: verify only the reviewed six bodies and exact
// continuation link, then restore their prior values for the historical ledger.
const {createHash}=require('node:crypto');
const previous=JSON.parse(execFileSync('git',['show','0d967a0ba0f31843712e5630b958f9af0a163afe:'+p],{encoding:'utf8'}));
const revisedInductionBodies={
 0:'3a40ae81118f286f28c2a759166398e0ed5acfe64f7acfa185db0495e0298588',
 2:'921bd1c29b33cc886c8e982f42184deb24d75a822cb3903ea93f93d73c296bbb',
 3:'33b712d53997c8cd834e4df4b55435b96f94a56cdbb494acfc33adb525a95739',
 4:'84f03125a620af3015fc0a86afe48d1923a1d7cd206a87c327ee0a15ae7a2723',
 5:'276d6e8ac4aeb868a239d832dd2aa24fb4b1b8f55a26f378fb8ab3bbcddcdf6c',
 6:'a804b5cec88ad4a8c082055903478cfb4230c27efe0b9927a2c029b3f3d3c44d'
};
for(const [i,hash] of Object.entries(revisedInductionBodies)){
 const t=after.review_groups['induktion-v3'].topics[i];
 assert.equal(createHash('sha256').update(t.body).digest('hex'),hash,'Induction review body '+i);
 t.body=previous.review_groups['induktion-v3'].topics[i].body;
}
// The teacher's two-session structure and the review introduction are checked
// separately before restoring the historical planning baseline.
const w2=after.weeks.find(w=>w.year===2027&&w.week===2).items[1];
assert.equal(w2.title,'Induktion 1 – rörelse och magnetiskt flöde');
assert.equal(w2.note,'Följ originalbild 1–15. Avsluta med jämförelsen av de två sätten att bestämma spänningen och stäm av målen.');
assert.deepEqual(w2.links,[['Öppna lektion 1','kapitel-3/induktion/']]);
delete w2.note; w2.title='Induktion: induktionslagen på två sätt'; w2.links[0][0]='Öppna lektionen';
const w3=after.weeks.find(w=>w.year===2027&&w.week===3);
assert.equal(w3.items[0].title,'Induktion 2 – Lenz lag och flödesgrafer');
assert.equal(w3.items[0].note,'Börja vid originalbild 16. Återkalla induktionslagen från lektion 1 före arbetet med Lenz lag.');
assert.deepEqual(w3.items[0].links,[['Öppna lektion 2','kapitel-3/induktion/#fortsattning']]);
assert.equal(w3.items[1].title,'Veckokoll 3 – sammanfattning av induktion (onsdag)');
delete w3.items[0].note; w3.items[0].title='Induktionslagen fortsätter'; w3.items[0].links[0][0]='Öppna lektionen';
w3.items[1].title='Veckokoll 3 – induktion';
const review=after.review_groups['induktion-v3'];
assert.equal(review.heading,'Sammanfattning inför Veckokoll 3');
assert.deepEqual(review.goals,[
 'Förklara laddningsseparationen och sambandet U = BLv.',
 'Bestämma inducerad spänning från flödesändring eller grafens lutning.',
 'Förklara strömriktning och bromsverkan med Lenz lag.'
]);
assert.equal(review.sequence,'Återkalla först sambanden utan hjälp. Öppna sedan en punkt i taget och jämför med din egen förklaring. Avsluta med att förklara ett exempel för en kamrat.');
review.heading=previous.review_groups['induktion-v3'].heading;
delete review.goals; delete review.sequence;
const continuation=w3.items[0];
assert.equal(continuation.links[0][1],'kapitel-3/induktion/#fortsattning');
continuation.links[0][1]='kapitel-3/induktion/';

// Sol V6–V8: validate the new revision, then reverse only its recorded changes
const sol=require('./fy2-v6-v8-source.cjs');
assert.equal(sol.hash(fs.readFileSync(p)),sol.journal.plan_sha256);
const solBase=JSON.parse(execFileSync('git',['show',sol.journal.base+':'+p],{encoding:'utf8'}));
const solWeek=after.weeks.find(w=>w.year===2027&&w.week===8);
assert.equal(solWeek.items[1].links[0][1],'kapitel-4/andra-chansen-em-vagor/#fortsattning');
solWeek.items[1].links[0][1]=solBase.weeks.find(w=>w.year===2027&&w.week===8).items[1].links[0][1];
for(const idx of [7,8])after.review_groups['em-vagor-v7'].topics[idx].body=solBase.review_groups['em-vagor-v7'].topics[idx].body;
const decode=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&amp;/g,'&');
function normalize(s){return s.replace(/<math display="inline" data-del22e-inline="" aria-label="([^"]+)">[\s\S]*?<\/math>/g,(_,label)=>decode(label)).replace(/<mi mathvariant="normal">(sin|cos|tan|arcsin|arctan)<\/mi>/g,'<mi>$1</mi>');}
for(const e of ledger){const t=after.review_groups[e.group].topics[e.i],o=before.review_groups[e.group].topics[e.i];if(e.kind==='body'){assert.equal(t.body,e.after);assert.equal(o.body,e.before);assert.equal(normalize(t.body),normalize(o.body),e.group+':'+e.i);t.body=o.body;}else{assert.equal(t.description_math,e.after);assert.equal(o.description,e.before);assert.equal(normalize(t.description_math),o.description);delete t.description_math;}}
const approvedWeeks=[{"year":2026,"week":34,"chapter":1,"items":[{"title":"Kraftmoment och vad väger påsen?","note":"Lektionsmaterial och uppgifter finns tills vidare i Teams."},{"title":"Tyngdpunkt och laboration om moment","note":"Lektionsmaterial och uppgifter finns tills vidare i Teams."}]},{"year":2026,"week":35,"chapter":1,"items":[{"title":"Cirkulär centralrörelse","tasks":"101, 103, 106, 108–112 och 114","links":[["Öppna lektionen","kapitel-1/cirkular-centralrorelse/"]],"pages":"s. 14–16"},{"title":"Cirkulär centralrörelse fortsätter – Nisse-blad","tasks":"102, 104–105, 107, 109, 113 och 115–117","links":[["Öppna lektionen","kapitel-1/fortsatt-cirkular-centralrorelse/"]],"pages":"s. 14–16"}]},{"year":2026,"week":36,"chapter":1,"items":[{"title":"Gravitation och Keplers lagar","tasks":"118–125","links":[["Öppna lektionen","kapitel-1/gravitation-och-keplers-lagar/"]],"pages":"s. 22"},{"title":"Gravitation och Keplers lagar fortsätter","tasks":"121–125","links":[["Öppna lektionen","kapitel-1/gravitation-och-keplers-lagar-fortsatter/"]],"pages":"s. 22"}]},{"year":2026,"week":37,"chapter":1,"items":[{"title":"Vertikalt och horisontellt kast","tasks":"126, 128, 132, 135 och 137","links":[["Öppna lektionen","kapitel-1/vertikalt-och-horisontellt-kast/"]],"pages":"s. 35–36"},{"title":"Snett kast","tasks":"127, 129–131, 133–134 och 136","links":[["Öppna lektionen","kapitel-1/snett-kast/"]],"pages":"s. 35–36"}]},{"year":2026,"week":38,"chapter":1,"items":[{"title":"Gemensam laboration","tasks":"Repetition 126, 127, 129 och 134 a","links":[["Öppna lektionen","kapitel-1/traffa-hinken/"]],"pages":"s. 35–36"},{"title":"Veckokoll – kast","note":"Börja med hinkförsöket. Använd gruppens beräkning från föregående pass. Därefter veckokoll om kast.","kind":"assessment"}]},{"year":2026,"week":39,"chapter":2,"items":[{"title":"Hookes lag","tasks":"138–145","links":[["Öppna lektionen","kapitel-2/hookes-lag/"]],"pages":"s. 40–41"},{"title":"Harmoniska svängningar – introduktion","tasks":"146–153","links":[["Öppna lektionen","kapitel-2/harmoniska-svangningar-introduktion/"]],"pages":"s. 50–51"}]},{"year":2026,"week":40,"chapter":2,"items":[{"title":"Harmoniska svängningar fortsätter","tasks":"154–163","links":[["Öppna lektionen","kapitel-2/harmoniska-svangningar-fortsattning/"]],"pages":"s. 50–57"},{"title":"Pendlar och resonans","tasks":"164–169","links":[["Öppna lektionen","kapitel-2/pendlar-och-resonans/"]],"pages":"s. 52–57"},{"title":"Veckokoll","kind":"assessment"}]},{"year":2026,"week":41,"chapter":2,"items":[{"title":"Vågrörelser och stående våg i sträng","tasks":"207–214","links":[["Öppna lektionen","kapitel-2/vagrorelser-och-staende-vag-i-strang/"]],"pages":"s. 74–77"},{"title":"Ljudvågor och stående våg i pipa","tasks":"215–216 och 219–223","links":[["Öppna lektionen","kapitel-2/ljudvagor-och-staende-vag-i-pipa/"]],"pages":"s. 78–83"}]},{"year":2026,"week":42,"chapter":2,"items":[{"title":"Räknestugor måndag och torsdag","kind":"workshop"},{"title":"Veckokoll","kind":"assessment"}]},{"year":2026,"week":43,"chapter":2,"items":[{"title":"Ljud, brytningslagen och Huygens princip","pages":"s. 91–106","tasks":"240–242","note":"Ljud och hörsel s. 91–103 är en orienterande del.","links":[["Öppna lektionen","kapitel-2/brytningslagen-och-huygens-princip/"]]},{"title":"Vågor och interferens","pages":"s. 104–109","tasks":"244–247","links":[["Öppna lektionen","kapitel-2/vagor-och-interferens/"]]}]},{"year":2026,"week":44,"chapter":2,"items":[{"title":"Inga lektionsdetaljer angivna i källplanen","kind":"note"}]},{"year":2026,"week":45,"chapter":2,"items":[{"title":"Vågor och återkoppling på veckokollen","pages":"s. 91–109","tasks":"Återbesök uppgift 240–242 och 244–247","links":[["Öppna lektionen","kapitel-2/vagor-aterblick/"]]},{"title":"Veckokoll 1 – mekaniska vågor","kind":"assessment","review_group":"mekaniska-vagor-v45"}]}];
for(const expected of approvedWeeks){
 const index=before.weeks.findIndex(week=>week.year===expected.year&&week.week===expected.week);
 assert.ok(index>=0,'Week '+expected.week+' exists in the review baseline');
 assert.deepEqual(after.weeks[index],expected,'Week '+expected.week+' matches the reviewed current-book plan');
 before.weeks[index]=expected;
}
assert.deepEqual(after,before,'All other source data unchanged');
console.log('PASS',ledger.length,'source entries, all original weeks, review topics and original SVG');
