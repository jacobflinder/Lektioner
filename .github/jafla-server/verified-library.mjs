// Startup-only server adapter. The checkout must be immutable and deployed from a
// trusted commit; this is not an authentication service or a public HTTP endpoint.
import { readFileSync, realpathSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { createPilotGate, testPilotGate } from "./pilot-gate.mjs";
import { searchLibrary } from "../../jafla/kunskap/search.mjs";

export function loadVerifiedPilot({expectedRevision, maxRequests, budgetUnits, reserveUnits, budgetLedger=null}) {
  if (!/^[0-9a-f]{40}$/.test(expectedRevision)) throw Error("Expected an exact trusted revision");
  const root = realpathSync(fileURLToPath(new URL("../../", import.meta.url)));
  const git = (...args) => execFileSync("git", args, {cwd:root,encoding:"utf8",timeout:30000,maxBuffer:8*1024*1024}).trim();
  const assertCheckout = () => {
    if (realpathSync(git("rev-parse","--show-toplevel")) !== root ||
        git("rev-parse","HEAD") !== expectedRevision ||
        git("status","--porcelain","--untracked-files=no") !== "") throw Error("Untrusted or modified tracked checkout");
  };
  assertCheckout();
  // Existing publication checker independently validates card/source digests and
  // explicit version-bound teacher decisions. Never accept approval IDs from HTTP.
  const raw = execFileSync(process.execPath, ["jafla/kunskap/check-publication.mjs"],
    {cwd:root,encoding:"utf8",timeout:120000,maxBuffer:8*1024*1024});
  const result = JSON.parse(raw);
  if (result.status !== "PASS" || !Array.isArray(result.approvedCardIds)) throw Error("Publication verification failed");
  const data = JSON.parse(readFileSync(resolve(root,"jafla/kunskap/knowledge.json"),"utf8"));
  assertCheckout();
  const allowed = new Set(result.approvedCardIds);
  const approvedKnowledge = {cards:data.cards.filter(c=>allowed.has(c.id))};
  // Search only approved cards; metadata/other lesson text cannot become evidence.
  const emptyCatalog = {lessons:[],planning:[]};
  const selectIds = (question,course,lesson) => searchLibrary(emptyCatalog,{cards:approvedKnowledge.cards.filter(c=>c.course===course&&c.url.split("#",1)[0]===lesson)},question,course,20).map(c=>c.id);
  return createPilotGate({revision:expectedRevision,knowledge:data.cards,verifiedIds:result.approvedCardIds,
    selectIds,maxRequests,budgetUnits,reserveUnits,budgetLedger,requireLesson:true});
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify({policyTests:testPilotGate()}));
  const revision = process.argv[2];
  const gate = loadVerifiedPilot({expectedRevision:revision,maxRequests:2,budgetUnits:100,reserveUnits:40});
  const status = gate.status();
  if (status.approvedCards === 0) {
    const attempt=gate.begin({course:"Fy1",question:"Vad är densitet?"},{teacher:true,syntheticOnly:true});
    if (attempt.ok || attempt.reason !== "no-approved-sources" || gate.status().remaining !== 100) throw Error("Empty approval gate regression");
  }
  console.log(JSON.stringify({status:"PASS",revision,approvedCards:status.approvedCards,networkCalls:0}));
}
