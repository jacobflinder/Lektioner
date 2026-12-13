export function searchLibrary(catalog,knowledge,query,course="alla",limit=12){
 const fold=s=>String(s||"").toLocaleLowerCase("sv-SE").normalize("NFD").replace(/\p{Diacritic}/gu,"").replace(/[^a-z0-9]+/g," ").trim();
 const stop=new Set(["vad","ar","hur","jag","du","kan","ska","det","en","ett","pa","och","om","for","mig","den","har","kommer","vill","ge","forklara","med"]);
 const q=[...new Set(fold(query).split(" ").filter(t=>t.length>1&&!stop.has(t)))];if(!q.length)return [];
 const all=[...knowledge.cards,...catalog.lessons,...catalog.planning];
 return all.filter(r=>course==="alla"||r.course===course).map(r=>{
  const title=fold(r.title),tags=fold((r.keywords||[]).join(" ")),body=fold(r.kind==="knowledge"?r.body:"");
  let score=q.reduce((n,t)=>n+(title.includes(t)?5:0)+(tags.includes(t)?4:0)+(body.includes(t)?1:0),0);
  if(score&&r.kind==="knowledge")score+=3;
  const phrase=fold(query);
  if(score&&phrase&&title===phrase)score+=30;
  else if(score&&q.length>1&&title.includes(q.join(" ")))score+=10;
  return {...r,score};
 }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title,"sv")).slice(0,limit);
}
export function nextAssessment(catalog,course,today){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(today))return null;
 return catalog.planning.filter(r=>r.course===course&&r.assessment&&r.date&&r.date>=today&&!/ingen lektion|inställt|utgår/i.test(r.title)).sort((a,b)=>a.date.localeCompare(b.date))[0]||null;
}
// Catalogue metadata is not mathematical evidence. Production requires explicit teacher-approved IDs.
export function grounding(results,knowledge,approvedIds=[]){const allowed=new Set(approvedIds);const matched=new Set(results.filter(r=>r.kind==="knowledge").map(r=>r.id));return knowledge.cards.filter(c=>allowed.has(c.id)&&matched.has(c.id)).map(({id,course,title,body,url,blob,location,theoremMath,motivation,motivationMath,exercise,hint,workedMath,interpretation,optional,sourceFormulae})=>({id,course,title,body,url,blob,location,theoremMath,motivation,motivationMath,exercise,hint,workedMath,interpretation,optional,sourceFormulae}));}
