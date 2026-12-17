import assert from "node:assert/strict";import {changedScope,reviewErrors} from "./publication-rules.mjs";
const a="mato1c/kapitel-3/gammal/index.html",b="fy2/kapitel-1/ny/index.html",nav="ma5/kapitel-2/bevis/index.html",secret="fy2/kapitel-4/veckokoll-prov/index.html",shared="gemensamt/matematik.js";
const cards=[{id:"a",path:a},{id:"b",path:b}];
const before=[a],after=[a,b];const scope=changedScope([b,a.replace("index.html","lesson.js"),nav,secret,shared,"mato1c/planering/index.html"],before,after);
assert.deepEqual(scope.changed,[b,a].sort());assert.deepEqual(scope.unregistered,[nav]);assert.deepEqual(scope.shared,[shared]);assert.equal(scope.changed.includes(secret),false);
const base={before,after,scope,cards,digests:{[a]:"a1",[b]:"b1",[nav]:"nav1"},sharedDigests:{[shared]:"s1"}};
const empty={lessons:{},shared:{},exclusions:{}};
assert.equal(reviewErrors({...base,reviews:empty}).length,4);
const reviewed={lessons:{[a]:{kind:"technical-only",sourceDigest:"a1",note:"Kontrollerat: endast teknisk layout ändrad.",cardIds:["a"]},[b]:{kind:"content",sourceDigest:"b1",note:"Källkontrollerat nytt undervisningsinnehåll.",cardIds:["b"],coverage:"Källkarta med samtliga centrala moment."}},exclusions:{[nav]:{kind:"navigation-only",sourceDigest:"nav1",note:"Kapitelöversikt, ingen undervisningssida."}},shared:{[shared]:{kind:"technical-only",sourceDigest:"s1",note:"Endast teknisk ändring; innehåll oförändrat."}}};
assert.deepEqual(reviewErrors({...base,reviews:reviewed}),[]);
assert.ok(reviewErrors({...base,digests:{...base.digests,[a]:"a2"},reviews:reviewed}).some(x=>x.includes("Inaktuell")));
assert.ok(reviewErrors({...base,reviews:{...reviewed,lessons:{...reviewed.lessons,[b]:{...reviewed.lessons[b],kind:"technical-only"}}}}).some(x=>x.includes("Ny lektion")));
assert.ok(reviewErrors({...base,reviews:{...reviewed,shared:{[shared]:{...reviewed.shared[shared],kind:"content",affectedLessons:[a]}}}}).some(x=>x.includes("Berörd lektion")));
assert.ok(reviewErrors({...base,after:[b],cards,reviews:reviewed}).some(x=>x.includes("Kort utan tillåten")));
console.log("PASS publication fixtures: new/changed/deleted lesson, navigation, shared resource, secret path, stale source");

const nested="mato1c/kapitel-3/gammal/ny/index.html";assert.deepEqual(changedScope([nested],[a],[a]).unregistered,[nested]);
assert.ok(reviewErrors({...base,digests:{...base.digests,[a]:"a-plus-new-shared-dependency"},reviews:reviewed}).some(x=>x.includes("Inaktuell")));
