import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import {join} from "node:path";
import {nextAssessment} from "../../jafla/kunskap/search.mjs";

const publicSite = "https://jacobflinder.github.io/Lektioner/";
const dateFormatter = new Intl.DateTimeFormat("sv-SE", {timeZone:"Europe/Stockholm", year:"numeric", month:"2-digit", day:"2-digit"});
const displayDate = new Intl.DateTimeFormat("sv-SE", {timeZone:"Europe/Stockholm", weekday:"long", day:"numeric", month:"long", year:"numeric"});
const assessmentName = "prov(?:et)?|veckokoll(?:et)?";
const asksForAssessment = new RegExp(`^(?:nästa (?:${assessmentName})|(?:vet du )?(?:vad (?:kommer (?:med )?på|handlar)|när (?:är|har vi|skriver vi)|vad (?:ska|bör|kan|behöver) jag (?:repetera|plugga(?: på)?) inför) (?:nästa |det kommande )?(?:${assessmentName})(?: om)?)$`, "iu");
const exam = /^(?:\d+[.:]?\s*)?(?:par)?prov(?:\s|[–—:,.\-]|$)/iu;
const weeklyCheck = /^(?:\d+[.:]?\s*)?veckokoll(?:\s|[–—:,.\-]|$)/iu;
const review = /\brepetition\b/iu;

function verifiedPlan(root, catalog, published, folder) {
  const path = `${folder}/planering/index.html`;
  const approvedBlob = published.sources[path];
  if (!approvedBlob || approvedBlob !== catalog.sources[path]) return false;
  const bytes = readFileSync(join(root, path));
  const blob = createHash("sha1").update(`blob ${bytes.length}\0`).update(bytes).digest("hex");
  return approvedBlob === blob;
}

export function createPlanningAnswer({root, catalog, courseList, published, now = () => new Date()}) {
  const plans = new Map(courseList.map(({id, folder}) => [id, {
    path: `${folder}/planering/index.html`,
    url: `${folder}/planering/`,
    verified: verifiedPlan(root, catalog, published, folder),
  }]));

  return function answerPlanning(question, course) {
    const request = question.normalize("NFKC").trim().replace(/[?.!]+$/u, "").replace(/\s+/gu, " ");
    if (!asksForAssessment.test(request)) return null;
    const plan = plans.get(course);
    if (!plan) return null;
    const planLink = {label:"Kursplaneringen", url:new URL(plan.url, publicSite).href};
    const isWeekly = /\bveckokoll(?:et)?\b/iu.test(request);
    const kind = isWeekly ? "veckokoll" : "prov";
    const titleMatches = isWeekly ? weeklyCheck : exam;
    const result = (answer, planningLinks) => ({
      ok:true, outcome:"planning", answer, planningLinks, citations:[],
      technical:{providerInvoked:false, sourceIds:[], metrics:null},
    });
    if (!plan.verified) return result(`Öppna kursplaneringen för aktuella besked om nästa ${kind}.`, [planLink]);

    const date = dateFormatter.format(now());
    const entries = catalog.planning.filter(entry => entry.course === course && entry.source === plan.path &&
      entry.url.startsWith(plan.url) && /^(?:#[\w-]+)?$/.test(entry.url.slice(plan.url.length)));
    const target = nextAssessment({planning:entries.filter(entry => titleMatches.test(entry.title))}, course, date);
    if (!target) return result(`Jag hittar inget kommande ${kind} med datum i den verifierade kursplaneringen.`, [planLink]);
    const examDate = displayDate.format(new Date(`${target.date}T12:00:00Z`));
    const links = [{label:`Se ${kind === "prov" ? "provet" : "veckokollet"} i planeringen`, url:new URL(target.url, publicSite).href}];
    let answer = `Enligt kursplaneringen är nästa ${kind} ${examDate}. Rubriken är ”${target.title}”.`;
    const reviewEntry = target.week && entries.filter(entry => !entry.assessment && entry.week === target.week &&
      entry.date && entry.date < target.date && review.test(entry.title)).sort((a,b) => b.date.localeCompare(a.date))[0];
    if (reviewEntry) {
      links.push({label:"Öppna veckans repetition", url:new URL(reviewEntry.url, publicSite).href});
      answer += " Veckans repetitionspass visar vad du kan öva på. Fråga läraren om du behöver ett mer exakt besked om innehållet.";
    }
    return result(answer, links);
  };
}
