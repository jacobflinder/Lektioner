import assert from "node:assert/strict";
import {createPilotGate} from "./pilot-gate.mjs";
import {createSimulatedPipeline} from "./simulated-pipeline.mjs";
import {selectApprovedCourseIds} from "./verified-library.mjs";
import {createDialogueContext} from "./dialogue-context.mjs";
const makeCard=(id,course,url,title,body)=>({id,course,url,title,body,kind:"knowledge",blob:"a".repeat(40)});
const lesson="fy1/kapitel-4/force/";
const a=makeCard("a","Fy1",lesson,"Kraftresultant","Kraftresultant: välj positiv riktning och summera krafter med tecken.");
const b=makeCard("b","Ma3c","mato1c/kapitel-1/algebra/","Kraftresultant och algebra","Algebra i en kraftresultant.");
const c=makeCard("c","Fy1",lesson+"#bild-1","Kraftresultant","Motriktade krafter har olika tecken.");
const u=makeCard("u","Fy1","fy1/kapitel-4/secret/","Kraftresultant","UNAPPROVED");
const approved={cards:[a,b,c]};
const base={revision:"b".repeat(40),knowledge:[a,b,c,u],verifiedIds:["a","b","c"],selectIds:(q,co,l)=>selectApprovedCourseIds(approved,q,co,l),maxRequests:100,budgetUnits:100000,reserveUnits:1000,courseWide:true};
const auth={teacher:true,syntheticOnly:true};
const body={course:"Fy1",question:"Kraftresultant"};
let n=0,calls=[],output;
const check=(v,m)=>{assert.ok(v,m);n++};
const provider=async input=>{calls.push(input);return {output:output??{outcome:"answer",answer:"Syntetiskt svar.",citations:["a"],steps:[{title:"Steg",text:"Syntetiskt steg."}],suggestions:[],figure:null},usageUnits:10}};
const run=createSimulatedPipeline({gate:createPilotGate(base),pedagogy:"Syntetiskt underlag",provider,structuredChat:true});
const memory=createDialogueContext({extended:true});
try{
 let r=await run(body,auth);check(r.ok&&calls[0].data.evidence[0].course==="Fy1"&&calls[0].data.evidence.some(x=>x.id==="b")&&!JSON.stringify(calls[0]).includes("UNAPPROVED"),"active course primary, cross course complement, only approved");
 let token=memory.issue(body,null,r);check(!!token,"course-only token");
 check(!memory.take(token,{...body,course:"Ma3c"}).ok&&!memory.take(token,{...body,lesson}).ok,"scope course and lesson");
 const prior=memory.take(token,body,0);check(prior.ok&&prior.visibleStep.title==="Steg","server selected step without slide");
 r=await run({...body,question:"Varför då?"},auth,prior.history,prior.visibleStep);check(r.ok&&calls.at(-1).data.evidence.some(x=>x.id==="a")&&calls.at(-1).data.question==="Varför då?","prior question retrieves approved context, current question unchanged");
 output={outcome:"answer",answer:"Fel norm",citations:["b"],steps:[],suggestions:[],figure:null};check((await run(body,auth)).reason==="invalid-source-citation","other course cannot be sole citation");
 output=undefined;
 const g=createPilotGate({...base,selectIds:()=>["b","u"]});check(g.begin(body,auth).reason==="no-approved-matching-source","foreign or unapproved cannot replace active course");
 const slideRun=createPilotGate(base).begin({...body,lesson,slide:"bild-1"},auth);check(slideRun.ok&&slideRun.evidence.length===1&&slideRun.evidence[0].id==="c","exact slide stays strict");slideRun.finish(0);
 check(createPilotGate(base).begin({...body,slide:"bild-1"},auth).reason==="invalid-slide","slide requires lesson");
 const strict=createPilotGate({...base,courseWide:false,requireLesson:true});check(strict.begin(body,auth).reason==="lesson-required","legacy policy unchanged");
 let h=null;
 for(let i=0;i<8;i++){const t=memory.issue(body,h,r);check(!!t,"bounded extended dialogue "+i);h=memory.take(t,body).history;}
 check(memory.issue(body,h,r)===null,"eight-pair cap remains");
 check(createDialogueContext().issue(body,null,r)===null,"legacy token still needs slide");
 console.log("PASS",n,"course-scoped retrieval and extended dialogue assertions");
}finally{memory.close()}
