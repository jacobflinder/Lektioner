// Lexical retrieval for Swedish school mathematics and physics. Search is not an approval gate.
// Generic conversational words and bare numbers are noise; retain mathematical terms and units.
const fold=s=>String(s||"").toLocaleLowerCase("sv-SE").normalize("NFD").replace(/\p{Diacritic}/gu,"").replace(/[^a-z0-9]+/g," ").trim();
const stop=new Set("vad ar hur jag du kan ska det en ett pa och om for mig den har kommer vill ge forklara med som att till av varfor nar fran dar man sig vi de dem sa sitt sina inte bara hela redan vilket vilka vilken finns fick far gor gjort fel ratt stammer mycket samma sak maste behover anvanda raknar rakna berakna visa hittar gor jag blir blev ha hade darfor innan sedan efter igen hela exakt nasta stor mycket skulle bor mojligt vadet betyder gar handlar prova sjalva sjalv".split(" "));
const root=t=>t.length<5?t:t.replace(/(heterna|hetens|elserna|ningarna|ingarna|anden|arnas|ernas|ornas|andet|arna|erna|orna|ande|ades|ade|aren|ens|ets|het|else|arna|erna|ingar|ning|ingar|ar|er|or|en|et|as|s|a)$/,"");
const tokens=s=>fold(s).split(" ").filter(t=>t.length>=2&&!/^\d+$/.test(t)&&!stop.has(t));
// Small, transparent vocabulary bridges. They add search terms, never new mathematical facts or permissions.
const aliases=[
 [/\bkraft\b.*\b(hoger|vanster|massa)\b|\b(massan|massa)\b.*\bkraft\b/,"kraftresultant newtons andra lag"],
 [/\b(?:kraftdiagram\w*|resultantkraft\w*)\b/,"kraftfigur kraftresultant kraftsumma kraftlagen newtons andra lag"],
 [/\b(intensiv\w*|intensitet\w*)\b.*\b(elektron\w*|fotoelektrisk)\b/,"troskelfrekvens uttradesarbete"],
 [/\bdivider\w*\b.*\b(trigonometrisk\w*|sin|cos|tan)\b/,"division nollfall nollprodukt"],
 [/\bintegral\w*\b.*\b(hastighet|strack\w*)\b/,"forflyttning riktning vag stracka"],
 [/\bannuitet\w*\b/,"annuitetslan betalning slutvarde ranteperiod"]
];
const functionNames={sin:"sinus",cos:"cosinus",tan:"tangens"};
const matches=(q,a,ra)=>a.includes(q)||ra.includes(root(q))||(q.length>=5&&a.some(t=>t.length>=5&&(t.startsWith(root(q))||root(q).startsWith(root(t)))&&Math.min(root(q).length,root(t).length)>=5));
export function searchLibrary(catalog,knowledge,query,course="alla",limit=12){
 const phrase=fold(query);
 const notation=[...String(query).matchAll(/(?<![\p{L}\d_])(sin|cos|tan)\s*\(/giu)]
  .map(([,name])=>functionNames[name.toLowerCase()]);
 const graph=notation.length>0&&/\b(?:graf\w*|kurv\w*)\b/.test(phrase);
 const forces=/\b(?:kraftdiagram\w*|resultantkraft\w*)\b/.test(phrase);
 const q=[...new Set(tokens([query,...notation,...(notation.length?["trigonometriska funktioner"]:[]),...aliases.filter(([re])=>re.test(phrase)).map(([,s])=>s)].join(" ")))];
 if(!q.length)return [];
 const pool=[...knowledge.cards,...catalog.lessons,...catalog.planning].filter(r=>course==="alla"||r.course===course).map(r=>{
  const ts=tokens(r.title),ks=tokens((r.keywords||[]).join(" ")),bs=tokens(r.kind==="knowledge"?r.body:"");
  return {r,ts,ks,bs,rt:ts.map(root),rk:ks.map(root),rb:bs.map(root)};
 });
 const weights=new Map(q.map(t=>[t,Math.log(1+pool.length/(1+pool.filter(a=>matches(t,a.ts,a.rt)||matches(t,a.ks,a.rk)||matches(t,a.bs,a.rb)).length))]));
 return pool.map(a=>{
  const title=fold(a.r.title);
  let score=q.reduce((n,t)=>n+(matches(t,a.ts,a.rt)?5:0)*weights.get(t)+(matches(t,a.ks,a.rk)?4:0)*weights.get(t)+(matches(t,a.bs,a.rb)?1:0)*weights.get(t),0);
  if(score&&a.r.kind==="knowledge")score+=2;
  if(graph&&score&&notation.some(name=>fold(a.r.url).includes(name))&&/\b(?:graf\w*|kurv\w*)\b/.test(title))score+=12;
  if(forces&&score&&/\b(?:kraftresultant|kraftlagen|rita krafter|newtons andra lag)\b/.test(title))score+=12;
  if(score&&phrase&&title===phrase)score+=30;
  else if(score&&q.length>1&&title.includes(q.join(" ")))score+=10;
  return {...a.r,score};
 }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title,"sv")).slice(0,limit);
}
export function nextAssessment(catalog,course,today){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(today))return null;
 return catalog.planning.filter(r=>r.course===course&&r.assessment&&r.date&&r.date>=today&&!/ingen lektion|inställt|utgår/i.test(r.title)).sort((a,b)=>a.date.localeCompare(b.date))[0]||null;
}
// Catalogue metadata is not mathematical evidence. Production requires explicit teacher-approved IDs.
export function grounding(results,knowledge,approvedIds=[]){const allowed=new Set(approvedIds);const matched=new Set(results.filter(r=>r.kind==="knowledge").map(r=>r.id));return knowledge.cards.filter(c=>allowed.has(c.id)&&matched.has(c.id)).map(({id,course,title,body,url,blob,location,theoremMath,motivation,motivationMath,exercise,hint,workedMath,interpretation,optional,sourceFormulae})=>({id,course,title,body,url,blob,location,theoremMath,motivation,motivationMath,exercise,hint,workedMath,interpretation,optional,sourceFormulae}));}
