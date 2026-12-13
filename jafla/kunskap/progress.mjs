// Progress is source coverage, never proof of approval or completeness.
export function coverageReport(catalog,knowledge,approvals={cards:[]}){
 const rows=["Fy1","Fy2","Ma3c","Ma4","Ma5"].map(course=>{
 const lessons=catalog.lessons.filter(r=>r.course===course);
 const own=c=>lessons.filter(l=>c.path.startsWith(l.path.slice(0,-"index.html".length))).sort((a,b)=>b.path.length-a.path.length)[0]?.path;
 const cards=knowledge.cards.filter(c=>c.course===course&&own(c));
 const covered=new Set(cards.map(own));
 const approved=new Set((approvals.cards||[]).map(a=>a.id));
 const approvedLessons=new Set(cards.filter(c=>approved.has(c.id)).map(own));
 return {course,total:lessons.length,covered:covered.size,cards:cards.length,approvedCards:cards.filter(c=>approved.has(c.id)).length,lessonsWithApproval:approvedLessons.size};
 });
 const total=Object.fromEntries(["total","covered","cards","approvedCards","lessonsWithApproval"].map(key=>[key,rows.reduce((n,r)=>n+r[key],0)]));
 return {rows,total};
}
