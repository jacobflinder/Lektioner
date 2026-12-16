import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {join} from "node:path";
import {baselineApprovedIds} from "./private-teacher-baseline.mjs";
import {createPlanningAnswer} from "./planning-answer.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const read = file => JSON.parse(readFileSync(join(root, "jafla/kunskap", file), "utf8"));
const date = new Date("2026-12-15T12:00:00Z");
const config = {root, catalog:read("catalog.json"), courseList:read("courses.json").courses,
  published:read("published-planning.json"), now:() => date};
const answer = createPlanningAnswer(config);
const np = answer("Kolla vad jag kan inför NP Ma4", "Ma4");
assert.equal(np.outcome,"planning");
assert.equal(np.technical.providerInvoked,false);
assert.match(np.answer,/Trigonometriska ekvationer och formler/);
assert.match(np.answer,/Komplexa tal/);
assert.equal(new URL(np.planningLinks[0].url).hash,"#np-repetition");
assert.equal(answer("Hjälp mig öva inför NP Ma4 och ge mig facit", "Ma4"),null);
const r = answer("Vad kommer på nästa prov?", "Ma3c");
assert.equal(r.outcome,"planning");
assert.equal(r.technical.providerInvoked,false);
assert.match(r.answer,/torsdag 17 december 2026.*Prov – integraler/);
assert.deepEqual(r.planningLinks.map(l=>new URL(l.url).hash),["#pass-2026-51-2","#pass-2026-51-1"]);
const overview = answer("Vad kommer på nästa prov? Kan du sammanfatta?", "Ma3c");
assert.deepEqual(overview,r);
assert.match(overview.answer,/Sedan förra provet den 27 november/);
assert.equal(overview.answer.split("\n").filter(line=>line.startsWith("• ")).length,6);
assert.match(overview.answer,/Primitiv funktion med villkor – Bestäm C/);
assert.match(overview.answer,/Area mellan två kurvor/);
assert.match(overview.answer,/Integralvärde och geometrisk area/);
assert.match(overview.answer,/Vilket moment vill du öva på först/);
assert.doesNotMatch(overview.answer,/Största och minsta värde|3382/);
assert.equal(answer("Vad är nytt i planeringen sedan förra provet?", "Ma3c").answer, overview.answer);
assert.doesNotMatch(answer("När är nästa prov?", "Ma3c").answer,/• /);
const tentative = answer("Nör är nästa prov?", "Fy1");
assert.equal(tentative.technical.providerInvoked,false);
assert.match(tentative.answer,/eventuellt prov måndag 8 februari 2027.*preliminärt/);
assert.equal(new URL(tentative.planningLinks[0].url).hash,"#koll-2027-02-08");
assert.equal(answer("När är nästa prov?", "Fy1").answer, tentative.answer);
for(const {id,folder} of config.courseList){
  const plan = answer("När är nästa prov?", id);
  assert.equal(plan.outcome,"planning");
  assert.equal(plan.technical.providerInvoked,false);
  assert.ok(plan.planningLinks.every(l=>new URL(l.url).pathname.endsWith("/"+folder+"/planering/")));
}
assert.equal(answer("Vad blir primitiva funktionen?", "Ma3c"),null);
assert.equal(answer("Ge mig facit till nästa prov", "Ma3c"),null);
assert.equal(answer("Vad kommer på nästa prov? Ge mig facit.", "Ma3c"),null);
assert.equal(answer("Vad kommer på nästa prov?", "annan kurs"),null);
assert.doesNotMatch(answer("Vad kommer på nästa prov?", "Ma4").answer,/Prov – integraler/);
const stale = createPlanningAnswer({...config,published:{sources:{}}});
assert.doesNotMatch(stale("Vad kommer på nästa prov?", "Ma3c").answer,/2026|integraler/);
assert.doesNotMatch(stale("Nör är nästa prov?", "Fy1").answer,/2027|februari/);
const later = createPlanningAnswer({...config,now:()=>new Date("2026-12-18T12:00:00Z")});
assert.match(later("När är nästa prov?", "Ma3c").answer,/5 februari 2027.*trigonometri/);

const baseline = {schema:1,scope:"private-teacher",revision:"a".repeat(40),teacherDecision:"Jacob godkände versionen för privat användning.",lessons:[
  {path:"lesson-a",sourceDigest:"1".repeat(64),cards:[{id:"a",cardDigest:"a".repeat(64)},{id:"b",cardDigest:"b".repeat(64)}]},
  {path:"lesson-b",sourceDigest:"2".repeat(64),cards:[{id:"c",cardDigest:"c".repeat(64)}]},
]};
const packet = {kind:"jafla-review-packet-v1",readOnly:true,selection:"all",lessons:structuredClone(baseline.lessons)};
assert.deepEqual(baselineApprovedIds(baseline,packet),["a","b","c"]);
packet.lessons[0].cards[0].cardDigest="9".repeat(64);
assert.deepEqual(baselineApprovedIds(baseline,packet),["b","c"]);
packet.lessons[0].sourceDigest="9".repeat(64);
assert.deepEqual(baselineApprovedIds(baseline,packet),["c"]);
packet.lessons[1].cards.push({id:"nytt",cardDigest:"3".repeat(64)});
assert.deepEqual(baselineApprovedIds(baseline,packet),["c"]);
assert.throws(()=>baselineApprovedIds({...baseline,scope:"student"},packet));
console.log("PASS public planning lookup and private source-version invalidation");
