// Source retrieval, not a model response. Exact, unqualified concept questions
// can use a direct lookup. Complex/qualified questions still go to the model.
// Aliases describe approved lesson topics, never contain student-facing answers.
const topics={
 fy1:[
  [1,/^(?:masstal(?:et)?|atomnummer(?:ret)?|isotop(?:er|en|erna)?|antal(?:et)? neutroner|protoner och neutroner)$/u],
  [2,/^(?:kärnstabilitet(?:en)?|instabila kärnor|stark(?:a)? kärnkraft(?:en)?|halveringstid(?:en)?|nuklidkart(?:a|an)|dotterkärn(?:a|an)|moderkärn(?:a|an))$/u],
  [3,/^(?:alfa(?:sönderfall(?:et)?|partikel(?:n|ar|arna)?)|alfastrålning(?:en)?)$/u],
  [4,/^(?:beta(?:sönderfall(?:et)?|strålning(?:en)?| *minus| *plus)|betapartikel(?:n|ar|arna)?)$/u],
  [5,/^(?:gamma(?:sönderfall(?:et)?|strålning(?:en)?)?|elektroninfångning(?:en)?)$/u],
  [6,/^(?:neutronemission(?:en)?|protonemission(?:en)?)$/u],
  [7,/^(?:balanser(?:a|ing av) (?:en )?kärnreaktion(?:er|en)?|reaktionsform(?:el|eln|ler))$/u],
  [8,/^(?:massdefekt(?:en)?|massa och energi|masskillnad(?:en)?|einsteins formel|e *= *[δ∆]m *c(?:²|2|\^2))$/u],
  [9,/^(?:massdefekt(?:en)? (?:i|för|hos) deuterium(?:kärnan)?|deuterium(?:kärnans)? bindningsenergi)$/u],
  [10,/^(?:atommass(?:a|an|or|orna)|neutrala atommassor|elektronmassornas korrigering)$/u],
  [11,/^(?:bindningsenergi per nukleon|fission(?:en)?|fusion(?:en)?)$/u],
  [12,/^(?:sönderfallskedj(?:a|an|or|orna)|(?:från )?uran(?:[- ]238)? (?:bli(?:r)?|till|omvandlas till|förvandlas till|sönderfall(?:er|a) till|→) bly(?:[- ]206)?)$/u],
  [13,/^(?:bokarbete(?:t)?|läx(?:a|an)|bokuppgifter(?:na)?)$/u]
 ],
 ma3c:[
  [1,/^(?:likformighet(?:en)?|skalfaktor(?:n)?)$/u],
  [2,/^(?:hypotenus(?:a|an)|motstående katet(?:en)?|närliggande katet(?:en)?|katet(?:er|en|erna)?)$/u],
  [3,/^(?:sinus|cosinus|tangens|sin|cos|tan|trigonometriska kvot(?:er|erna))$/u],
  [4,/^(?:beräkn(?:a|ing av) (?:den )?motstående katet(?:en)?)$/u],
  [5,/^(?:beräkna (?:den )?närliggande katet(?:en)?)$/u],
  [6,/^(?:beräkna hypotenus(?:a|an))$/u],
  [7,/^(?:arcus(?:operation(?:en|er|erna)?)?|arc(?:sin|cos|tan)|gradläge(?:t)?|beräkna (?:en )?vinkel(?:n)?)$/u],
  [9,/^(?:två (?:del)?trianglar|sammansatt(?:a)? triangeluppgift(?:er|en)?)$/u],
  [10,/^(?:bokarbete(?:t)?|läx(?:a|an)|bokuppgifter(?:na)?)$/u]
 ]
};
const normalize=s=>String(s??"").normalize("NFKC").toLocaleLowerCase("sv").replace(/[–−]/gu,"-").replace(/[?!.,;]+$/gu,"").trim().replace(/\s+/gu," ");
const topic=q=>normalize(q).replace(/^(?:(?:hej|snälla) +)?(?:kan du (?:förklara|berätta om)|förklara|vad (?:är|betyder|innebär|menas med)|hur fungerar|hur kan|hur(?= blir)|berätta om|jag förstår inte|jag fattar inte) +/u,"").replace(/^blir +/u,"").replace(/ (?:snälla|tack|egentligen)$/u,"");
export function directGuideLookup(lesson,question){
 let t=topic(question);
 // Swedish keyboard shorthand (B+/B-, β+/β-) is only normalized inside
 // explicit beta-decay concept questions; do not reinterpret arbitrary B.
 if(lesson==="fy1"){
  t=t.replace(/(?:\b(?:beta|b)|β)\s*([+-])/gu,(_,sign)=>sign==="+"?"beta plus":"beta minus");
  if(/^(?:skillnaden (?:mellan|på) )?beta (?:plus(?:sönderfall)?(?: och | vs | eller | |, *)(?:beta )?minus(?:sönderfall)?|minus(?:sönderfall)?(?: och | vs | eller | |, *)(?:beta )?plus(?:sönderfall)?)(?:[ -]?sönderfall(?:et)?)?(?:[,;: -]* (?:vad är skillnaden|skillnaden))?$/u.test(t)||/^beta (?:plus|minus)(?:[ -]?sönderfall(?:et)?)?$/u.test(t)){
   return {s:[4],a:"open",reason:"direkt begreppsträff: betasönderfall"};
  }
  // Strictly bounded inverse of the mass-energy relation already taught on
  // image 8. No interpretation of additional conditions or model arithmetic.
  const amount=t.match(/^hur mycket massa (?:försvinner|minskar|omvandlas) om (\d{1,6}(?:[.,]\d{1,8})?) mev frigörs$/u);
  if(amount){const energy=Number(amount[1].replace(",","."));if(energy>0&&energy<=1e6)return {s:[8],a:"open",calculation:{kind:"mass-from-mev",energy},reason:"lokal beräkning ur E = Δmc²"};}
 }
 // Direction matters: the source covers U -> Pb, not the reverse.
 if(lesson==="fy1"&&/^(?:från )?bly(?:[- ]206)? (?:bli(?:r)?|till|omvandlas till|förvandlas till|sönderfall(?:er|a) till|→) uran(?:[- ]238)?$/u.test(t))return {s:[],a:"none",reason:"riktningen stöds inte av lektionsmaterialet"};
 const hits=(topics[lesson]??[]).filter(([,re])=>re.test(t));
 if(hits.length!==1)return null;
 return {s:[hits[0][0]],a:"open",reason:"direkt begreppsträff: "+t};
}

// Rank all explanatory slides before asking AI. Intro/recap are not competing
// explanations unless explicitly requested. Title matches outweigh mentions,
// and rare terms weigh more than generic lesson vocabulary.
const stop=new Set("vad hur kan kunde du jag man min och eller det den de en ett är om som på av för med till från att har blir bli fungerar förklara betyder menas vilken vilket vilka visa varför skillnaden mellan mycket räkna beräkna exempel gärna hjälp fråga svårt".split(" "));
const words=s=>[...new Set(normalize(String(s??"").replace(/<[^>]*>/gu," ")).match(/[\p{L}\d]+/gu)??[])].filter(x=>x.length>=3&&!stop.has(x));
const match=(a,b)=>a===b||a.length>=4&&b.length>=4&&(a.startsWith(b)||b.startsWith(a));
const has=(terms,t)=>terms.some(w=>match(w,t));
export function rankedGuideSources({lesson,question,pack,map}){
 const query=words(question);
 if(!query.length||!pack?.support)return [];
 const rows=pack.support.map((p,i)=>({n:i+1,title:p.title,titleWords:words(p.title),head:words(map[i]),body:words([p.basic,p.why,p.summary,p.alt].join(" "))}));
 const main=rows.filter(r=>r.n!==1&&r.n!==rows.length&&!(lesson==="fy1"&&r.n===13));
 const df=t=>main.filter(r=>has(r.titleWords,t)||has(r.head,t)||has(r.body,t)).length;
 return rows.map(r=>{
  let score=0, matched=[];
  for(const t of query){const tt=has(r.titleWords,t),h=has(r.head,t),b=has(r.body,t);if(tt||h||b){score+=(tt?10:0)+(h?4:0)+(b?2:0)+2/(1+df(t));matched.push(t);}}
  if(!main.includes(r))score*=.25;
  return {n:r.n,title:r.title,score,matched};
 }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.n-b.n).slice(0,4);
}
