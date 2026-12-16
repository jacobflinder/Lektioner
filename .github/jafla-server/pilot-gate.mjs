// Offline, text-only teacher-pilot request policy. No HTTP or provider calls.
// Trusted configuration/authorization must be supplied by a server, never the browser.
// An optional trusted durable ledger handles accounting. Without one, this is
// only an in-memory simulation, NOT a production cost limit.
export function createPilotGate(config) {
  const {revision, knowledge, verifiedIds, selectIds, maxRequests, budgetUnits, reserveUnits, budgetLedger=null, requireLesson=false, courseWide=false} = config;
  const positive = n => Number.isSafeInteger(n) && n > 0;
  if (!/^[0-9a-f]{40}$/.test(revision) || !Array.isArray(knowledge) || !Array.isArray(verifiedIds) || typeof selectIds !== "function" || ![maxRequests,budgetUnits,reserveUnits].every(positive) || reserveUnits > budgetUnits) throw Error("Invalid trusted pilot configuration");
  if (budgetLedger!==null && (typeof budgetLedger.reserve!=="function" || typeof budgetLedger.finish!=="function" || typeof budgetLedger.status!=="function")) throw Error("Invalid durable ledger");
  const courses = new Set(["Fy1","Fy2","Ma3c","Ma4","Ma5"]);
  if(typeof requireLesson!=="boolean"||typeof courseWide!=="boolean"||courseWide&&requireLesson) throw Error("Invalid lesson policy");
  const folders={Fy1:"fy1",Fy2:"fy2",Ma3c:"mato1c",Ma4:"ma4",Ma5:"ma5"};
  const lessonOf=c=>c.url.split("#",1)[0];
  const allowedFields = ["id","course","title","body","url","blob","location","theoremMath","motivation","motivationMath","exercise","hint","workedMath","interpretation","optional","sourceFormulae"];
  const allowed = new Set(verifiedIds), cards = new Map(), seen = new Set();
  for (const c of knowledge) {
    if (typeof c.id !== "string" || seen.has(c.id)) throw Error("Invalid or duplicate card");
    seen.add(c.id);
    if (!allowed.has(c.id)) continue;
    if (c.kind !== "knowledge" || !courses.has(c.course) || !/^[0-9a-f]{40}$/.test(c.blob) || typeof c.title !== "string" || typeof c.body !== "string" || typeof c.url !== "string" || !/^(fy1|fy2|mato1c|ma4|ma5)\/kapitel-\d+\//.test(c.url)) throw Error("Invalid approved card");
    cards.set(c.id, JSON.stringify(Object.fromEntries(allowedFields.filter(k=>Object.hasOwn(c,k)).map(k=>[k,c[k]]))));
  }
  if (allowed.size !== verifiedIds.length || cards.size !== allowed.size) throw Error("Unresolved or duplicate verified approval");
  let remaining = budgetUnits, accepted = 0, pending = 0, locked = false;
  const deny = reason => ({ok:false,reason});
  function begin(body, auth, {previousQuestions=[]}={}) {
    // auth must originate from a trusted server adapter; never pass client claims.
    if (auth?.teacher !== true || auth?.syntheticOnly !== true) return deny("teacher-pilot-only");
    if (locked) return deny("locked");
    if (!body || typeof body !== "object" || Array.isArray(body) || !["course,question","course,question,transcription","course,lesson,question","course,lesson,question,slide","course,lesson,question,transcription","course,lesson,question,slide,transcription"].includes(Object.keys(body).sort().join(",")) || !courses.has(body.course) || typeof body.question !== "string" || !body.question.trim() || body.question.length > 3000) return deny("invalid-request");
    const transcription=Object.hasOwn(body,"transcription")?body.transcription:null;
    if(Object.hasOwn(body,"transcription")&&(auth?.imageConfirmed!==true||!Array.isArray(transcription)||transcription.length<1||transcription.length>80||transcription.some(s=>typeof s!=="string"||!s.trim()||s.length>500||/[\u0000-\u001f\u007f]/u.test(s))||transcription.join("\n").length>6080))return deny("invalid-confirmed-transcription");
    if (!cards.size) return deny("no-approved-sources");
    const lesson=Object.hasOwn(body,"lesson")?body.lesson:null;
    if(Object.hasOwn(body,"lesson") && (typeof lesson!=="string" || lesson.length>240 || !new RegExp("^"+folders[body.course]+"/kapitel-[0-9]+/(?:[a-z0-9_-]+/)+$").test(lesson))) return deny("invalid-lesson");
    if(requireLesson && !lesson) return deny("lesson-required");
    const slide=Object.hasOwn(body,"slide")?body.slide:null;
    if(Object.hasOwn(body,"slide")&&(!lesson||typeof slide!=="string"||! /^[A-Za-z0-9_-]{1,100}$/.test(slide)))return deny("invalid-slide");
    // The client may identify a source position, never approve or inject a card.
    const exact=slide?[...cards.entries()].filter(([,encoded])=>{const c=JSON.parse(encoded);return c.course===body.course&&c.url===lesson+"#"+slide}).map(([id])=>id):null;
    if(exact&&(!exact.length||exact.length>4))return deny("no-approved-slide-context");
    if (!budgetLedger && (accepted >= maxRequests || remaining < reserveUnits)) return deny("budget-exhausted");
    const question = body.question.trim(), course = body.course;
    if(!Array.isArray(previousQuestions)||previousQuestions.length>8||previousQuestions.some(q=>typeof q!=="string"||q.length>3000))return deny("invalid-dialogue-context");
    const query=courseWide?[question,...new Set([previousQuestions[0],...previousQuestions.slice(-2)].filter(Boolean))].join("\n"):question;
    let selected;
    try { selected = slide?exact:selectIds(transcription?query+"\n"+transcription.join("\n"):query, course, lesson); } catch { return deny("source-search-failed"); }
    if (!Array.isArray(selected)) return deny("source-search-failed");
    const evidence = [];
    let chars = 0;
    const candidates=[...new Set(selected)].slice(0,30).filter(id=>cards.has(id)).map(id=>({encoded:cards.get(id),card:JSON.parse(cards.get(id))}));
    const primary=candidates.filter(({card})=>card.course===course&&(!lesson||lessonOf(card)===lesson));
    const supplementary=courseWide&&!slide?candidates.filter(({card})=>card.course!==course):[];
    // A selected course always supplies the primary method. A foreign-course
    // card cannot replace it, even when retrieval ranks that card first.
    const add=({encoded,card})=>{
      if(encoded.length>24000||chars+encoded.length>48000||evidence.length>=4)return;
      evidence.push(card);chars+=encoded.length;
    };
    for(const entry of primary.slice(0,supplementary.length?3:4))add(entry);
    if(evidence.length&&supplementary.length)add(supplementary[0]);
    if(evidence.length<4)for(const entry of primary.slice(supplementary.length?3:4))add(entry);
    if (exact&&evidence.length!==exact.length)return deny("slide-context-too-large");
    if (!evidence.length) return deny("no-approved-matching-source");
    // Reserve synchronously before handing the request to any provider adapter.
    let ticket;
    if(budgetLedger){
      try{ticket=budgetLedger.reserve(reserveUnits)}catch{return deny("budget-unavailable")}
      if(!ticket.ok)return deny(ticket.reason);
    }else{remaining -= reserveUnits; accepted++; pending++;}
    let closed = false;
    return {
      ok:true, revision, course, question, courseWide, ...(lesson?{lesson}:{}), ...(slide?{slide}:{}), ...(transcription?{transcription:[...transcription]}:{}), evidence, reservationUnits:reserveUnits,
      finish(actualUnits) {
        if (closed) throw Error("Reservation already closed");
        closed = true;
        if(budgetLedger){
          try{return budgetLedger.finish(ticket.id,actualUnits)}catch{locked=true;return {charged:reserveUnits,locked:true,accountingUnavailable:true}}
        }
        pending--;
        if (!Number.isSafeInteger(actualUnits) || actualUnits < 0) return {charged:reserveUnits,locked};
        if (actualUnits > reserveUnits) { locked = true; remaining = 0; return {charged:actualUnits,locked}; }
        if (!locked) remaining += reserveUnits - actualUnits;
        return {charged:actualUnits,locked};
      }
    };
  }
  return {begin, status:()=>{
    const base={revision,approvedCards:cards.size,durableBudget:!!budgetLedger};
    if(!budgetLedger)return {...base,remaining,accepted,pending,locked};
    try{const s=budgetLedger.status();return {...base,...s,locked:locked||s.locked,available:locked?0:s.available}}
    catch{locked=true;return {...base,locked:true,enabled:false,available:0,accountingUnavailable:true}}
  }};
}

function selfTest(){
 const ok=(v,m)=>{if(!v)throw Error(m)};
 const revision="a".repeat(40), blob="b".repeat(40);
 const card=(id,course,url)=>({id,course,kind:"knowledge",blob,title:"Test",body:"Test evidence",url,privateNotes:"never include"});
 const knowledge=[card("a","Fy1","fy1/kapitel-2/densitet/"),card("b","Fy2","fy2/kapitel-1/test/"),card("unapproved","Fy1","fy1/kapitel-2/test/")];
 const base={revision,knowledge,verifiedIds:["a","b"],selectIds:()=>["unapproved","b","a","a"],maxRequests:3,budgetUnits:100,reserveUnits:40};
 const auth={teacher:true,syntheticOnly:true},req={course:"Fy1",question:"Densitet?"};
 let n=0; const check=(v,m)=>{ok(v,m);n++};
 let gate=createPilotGate(base);
 check(gate.begin(req,{teacher:true}).reason==="teacher-pilot-only","auth");
 check(gate.begin({...req,approvedIds:["unapproved"]},auth).reason==="invalid-request","client approvals");
 check(gate.begin({...req,question:"x".repeat(3001)},auth).reason==="invalid-request","length");
 check(createPilotGate({...base,verifiedIds:[]}).begin(req,auth).reason==="no-approved-sources","empty approval");
 check(createPilotGate({...base,selectIds:()=>["b","unapproved"]}).begin(req,auth).reason==="no-approved-matching-source","course and approval filter");
 check(createPilotGate({...base,selectIds:()=>{throw Error("x")}}).begin(req,auth).reason==="source-search-failed","search failure");
 const a=gate.begin(req,auth), b=gate.begin(req,auth);
 check(a.ok&&a.evidence.length===1&&a.evidence[0].id==="a"&&!Object.hasOwn(a.evidence[0],"privateNotes"),"whitelist");
 check(b.ok&&gate.status().remaining===20&&gate.status().pending===2,"atomic reservations");
 check(gate.begin(req,auth).reason==="budget-exhausted","overspend prevention");
 check(a.finish(10).charged===10&&gate.status().remaining===50,"settle");
 let duplicate=false;try{a.finish(0)}catch{duplicate=true}
 check(duplicate&&gate.status().remaining===50,"double settlement");
 check(b.finish(undefined).charged===40&&gate.status().remaining===50,"unknown usage conservative");
 const c=gate.begin(req,auth);
 check(c.ok&&gate.status().accepted===3,"third request");
 check(c.finish(41).locked&&gate.status().remaining===0,"overrun locks");
 check(gate.begin(req,auth).reason==="locked","lock enforced");
 let invalid=false;try{createPilotGate({...base,verifiedIds:["absent"]})}catch{invalid=true}
 check(invalid,"unknown approvals fail closed");
 let gate2=createPilotGate({...base,maxRequests:1});gate2.begin(req,auth).finish(0);
 check(gate2.begin(req,auth).reason==="budget-exhausted","request cap");
 return n;
}

export function testPilotGate(){return selfTest();}
