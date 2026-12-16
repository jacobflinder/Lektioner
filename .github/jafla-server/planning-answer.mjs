import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import {join} from "node:path";
import {nextAssessment} from "../../jafla/kunskap/search.mjs";
import {asksForNationalPractice} from "./course-question.mjs";

const publicSite = "https://jacobflinder.github.io/Lektioner/";
const dateFormatter = new Intl.DateTimeFormat("sv-SE", {timeZone:"Europe/Stockholm", year:"numeric", month:"2-digit", day:"2-digit"});
const displayDate = new Intl.DateTimeFormat("sv-SE", {timeZone:"Europe/Stockholm", weekday:"long", day:"numeric", month:"long", year:"numeric"});
const shortDate = new Intl.DateTimeFormat("sv-SE", {timeZone:"Europe/Stockholm", day:"numeric", month:"long"});
const assessmentName = "prov(?:et)?|veckokoll(?:et)?";
const asksForAssessment = new RegExp(`^(?:nästa (?:${assessmentName})|(?:vet du )?(?:vad (?:kommer (?:med )?på|kan komma på|handlar)|när (?:är|har vi|skriver vi)|vad (?:ska|bör|kan|behöver) (?:jag|vi) (?:kunna (?:till|inför)|(?:repetera|plugga(?: på)?|öva(?: på)?) inför)) (?:nästa |det kommande )?(?:${assessmentName})(?: om)?)$`, "iu");
const exam = /^(?:(?:\d+[.:]?\s*)?(?:par)?prov(?:\s|[–—:,.\-]|$)|nationellt prov$)/iu;
const tentativeExam = /^(?:eventuellt|preliminärt) prov(?:\s|[–—:,.\-]|$)/iu;
const weeklyCheck = /^(?:\d+[.:]?\s*)?veckokoll(?:\s|[–—:,.\-]|$)/iu;
const review = /\brepetition\b/iu;
const cancelled = /ingen lektion|inställt|utgår/iu;
const nonTeaching = /^(?:extra tid|buffert|studiedag|lov|ingen lektion|repetition|eget arbete|nationellt prov)(?:\s|[–—:,.\/-]|$)/iu;
const sinceLastExam = /^(?:(?:kan du )?sammanfatta (?:vad som är nytt|vad vi har gjort)|vad (?:är nytt|har vi gjort|har vi gått igenom))(?: i planeringen)? sedan (?:förra|senaste) provet$/iu;
const asksForOverview = /^(?:(?:kan du )?(?:sammanfatta|ge (?:mig )?en översikt (?:över|av|på))\s+(?:vad som (?:kommer|kan komma) på |momenten inför |innehållet inför )|vilka (?:moment|områden) (?:kommer på|ska (?:vi|jag) repetera inför) )nästa prov(?:et)?$/iu;
const summaryFollowup = /^(?:(?:kan du |skulle du kunna )?sammanfatta(?: kort| det| momenten)?|(?:kan du )?ge (?:mig )?en (?:kort )?översikt)$/iu;

function verifiedPlan(root, catalog, published, folder) {
  const path = `${folder}/planering/index.html`;
  const approvedBlob = published.sources[path];
  if (!approvedBlob || approvedBlob !== catalog.sources[path]) return null;
  const bytes = readFileSync(join(root, path));
  const blob = createHash("sha1").update(`blob ${bytes.length}\0`).update(bytes).digest("hex");
  return approvedBlob === blob ? bytes.toString("utf8") : null;
}

function repetitionTopics(html, entry) {
  const anchor = entry.url.split("#")[1];
  if (!anchor) return [];
  const pass = [...html.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/gi)]
    .find(([, attrs]) => attrs.match(/\bid="([^"]+)"/u)?.[1] === anchor);
  if (!pass) return [];
  // Only the teacher's short public summaries, never the detailed examples.
  return [...pass[2].matchAll(/<details class="revision-topic">\s*<summary>\s*<strong>([^<>]{1,120})<\/strong>\s*<span>([^<>]{1,200})<\/span>\s*<\/summary>/giu)]
    .map(([, title, focus]) => `${title.trim()} – ${focus.trim()}`);
}

function conditionalExamUrl(plan, entry) {
  const rows = plan.html.matchAll(/<li\b[^>]*\bdata-conditional="true"[^>]*>\s*<a href="#([\w-]+)"[^>]*>\s*<time datetime="(\d{4}-\d\d-\d\d)"/giu);
  const row = [...rows].find(([, , date]) => date === entry.date);
  return row ? plan.url + "#" + row[1] : entry.url;
}

export function createPlanningAnswer({root, catalog, courseList, published, now = () => new Date()}) {
  const plans = new Map(courseList.map(({id, folder}) => [id, {
    path: `${folder}/planering/index.html`,
    url: `${folder}/planering/`,
    html: verifiedPlan(root, catalog, published, folder),
  }]));

  return function answerPlanning(question, course) {
    const nationalPractice = asksForNationalPractice(question);
    const [first = "", ...followups] = question.normalize("NFKC").split(/[?.!]+/u)
      .map(sentence => sentence.trim().replace(/\s+/gu, " ")).filter(Boolean);
    const request = first.replace(/^(?:nör|nar)(?= (?:är|har vi|skriver vi)\b)/iu, "när");
    const sinceLast = sinceLastExam.test(request);
    if (!nationalPractice && ((!asksForAssessment.test(request) && !asksForOverview.test(request) && !sinceLast) ||
        followups.some(sentence => !summaryFollowup.test(sentence)))) return null;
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
    if(nationalPractice){
      const overview = plan.html?.split('id="np-overview"')[1]?.split('id="np-combined"')[0] ?? "";
      const topics = [...overview.matchAll(/<details\b[^>]*\bdata-np-source="[^"]+"[^>]*>\s*<summary>\s*<span>\s*<strong>([^<>]{1,120})<\/strong>/giu)]
        .map(([,title])=>title.trim()).slice(0,12);
      if(!topics.length) return result("Vi kan ta en övningsuppgift i taget. Välj ett område i kursplaneringen så börjar vi där.", [planLink]);
      return result("Vi kan ta en övningsuppgift i taget och gå igenom hur du tänker. Kursens NP-repetition tar upp:\n"+
        topics.map(title=>"• "+title).join("\n")+"\n\nVilket område vill du börja med?",
        [{label:"Öppna kursens NP-repetition",url:new URL(plan.url+"#np-repetition",publicSite).href}]);
    }
    if (!plan.html) return result(`Öppna kursplaneringen för aktuella besked om nästa ${kind}.`, [planLink]);

    const date = dateFormatter.format(now());
    const entries = catalog.planning.filter(entry => entry.course === course && entry.source === plan.path &&
      entry.url.startsWith(plan.url) && /^(?:#[\w-]+)?$/.test(entry.url.slice(plan.url.length)));
    const assessments = entries.filter(entry => entry.date && titleMatches.test(entry.title) && !cancelled.test(entry.title));
    const tentative = isWeekly ? [] : entries.filter(entry => entry.date && tentativeExam.test(entry.title) && !cancelled.test(entry.title));
    const target = nextAssessment({planning:[...assessments, ...tentative].map(entry => ({...entry, assessment:true}))}, course, date);
    if (!target) return result(`Jag hittar inget kommande ${kind} med datum i den verifierade kursplaneringen.`, [planLink]);
    const examDate = displayDate.format(new Date(`${target.date}T12:00:00Z`));
    const conditional = tentativeExam.test(target.title);
    const targetUrl = conditional ? conditionalExamUrl(plan, target) : target.url;
    const links = [{label:`Se ${kind === "prov" ? "provet" : "veckokollet"} i planeringen`, url:new URL(targetUrl, publicSite).href}];
    let answer = conditional ? `Kursplaneringen anger ett eventuellt prov ${examDate}. Det är preliminärt.` :
      `Enligt kursplaneringen är nästa ${kind} ${examDate}. Rubriken är ”${target.title}”.`;
    const previous = assessments.filter(entry => entry.date < date).sort((a,b) => b.date.localeCompare(a.date))[0];
    const between = entries.filter(entry => !entry.assessment && !exam.test(entry.title) && !tentativeExam.test(entry.title) && entry.date && entry.date < target.date &&
      (!previous || entry.date > previous.date) && !cancelled.test(entry.title));
    const reviewEntry = target.week && between.filter(entry => entry.week === target.week &&
      review.test(entry.title)).sort((a,b) => b.date.localeCompare(a.date))[0];
    if (reviewEntry) {
      links.push({label:"Öppna veckans repetition", url:new URL(reviewEntry.url, publicSite).href});
    }
    if (isWeekly || (/^(?:vet du )?när\b/iu.test(request) && followups.length === 0)) return result(answer, links);
    const reviewTopics = reviewEntry ? repetitionTopics(plan.html, reviewEntry) : [];
    const lessonTitles = [...new Set(between.filter(entry => !nonTeaching.test(entry.title) && !review.test(entry.title))
      .sort((a,b) => a.date.localeCompare(b.date)).map(entry => entry.title))];
    const topics = reviewTopics.length ? reviewTopics : lessonTitles;
    if (!topics.length) return result(answer, links);
    const intro = previous ?
      `Sedan förra provet den ${shortDate.format(new Date(`${previous.date}T12:00:00Z`))} står de här momenten i planeringen:` :
      "I planeringen inför provet står de här momenten:";
    const summary = topics.slice(0,12).map(topic => `• ${topic}`).join("\n");
    if (topics.length > 12) links.push(planLink);
    answer += `\n\n${intro}\n${summary}${topics.length > 12 ? "\nFler moment finns i kursplaneringen." : ""}\n\nVilket moment vill du öva på först?`;
    return result(answer, links);
  };
}
