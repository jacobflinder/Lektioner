import assert from "node:assert/strict";
import http from "node:http";
import {createLocalProvider} from "./local-provider.mjs";
import {createPilotGate} from "./pilot-gate.mjs";
import {createSimulatedPipeline} from "./simulated-pipeline.mjs";
import {createDialogueContext} from "./dialogue-context.mjs";
const lesson="mato1c/kapitel-1/synthetic-graph/",slide="bild-1",body={course:"Ma3c",lesson,slide,question:"Visa en syntetisk graf av x²"};
const card={id:"synthetic-graph",kind:"knowledge",course:"Ma3c",url:lesson+"#"+slide,title:"Syntetiskt testkort",blob:"a".repeat(40),body:"I detta konstruerade test används y=x²."};
const auth={teacher:true,syntheticOnly:true},config={revision:"b".repeat(40),knowledge:[card],verifiedIds:[card.id],selectIds:()=>[card.id],maxRequests:30,budgetUnits:30*8192,reserveUnits:8192,requireLesson:true};
const valid={outcome:"answer",answer:"Vi undersöker funktionen.",citations:[card.id],steps:[{title:"Funktionsuttryck",text:"Sätt in ett x-värde."},{title:"Beräkna",text:"Kvadrera värdet."}],suggestions:["Varför blir grafen symmetrisk?"],figure:{version:1,kind:"expression-graph",domain:[-2,2],curves:[{expression:{op:"pow",base:{op:"x"},exponent:2}}]}};
let output=valid,calls=[],count=0;
const check=(v,m)=>{assert.ok(v,m);count++;};
const server=http.createServer(async(req,res)=>{let b="";for await(const c of req)b+=c;const request=JSON.parse(b);calls.push(request);if(req.url==="/v1/tokenize")return res.end(JSON.stringify({count:100,max_model_len:8192,tokens:Array(100).fill(1)}));res.end(JSON.stringify({usage:{prompt_tokens:100,completion_tokens:150,total_tokens:250},choices:[{finish_reason:"stop",message:{role:"assistant",content:JSON.stringify(output)}}]}));});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const memory=createDialogueContext();
try{
 const provider=createLocalProvider({port:server.address().port,model:"synthetic-local",apiKey:"test",maxTokens:2048,omlxContextTokens:8192,omlxReasoning:"off"});
 const make=(c=config)=>createSimulatedPipeline({gate:createPilotGate(c),pedagogy:"Syntetiskt test, ingen kursattest.",provider,structuredChat:true});
 const run=make();let r=await run(body,auth);
 check(r.ok&&r.steps.length===2&&r.suggestions.length===1,"structured response through HTTP");
 check(r.visualization.states.length===1&&r.visualization.states[0].svg.includes('data-curve="f"')&&r.visualization.states[0].math[0].includes("<msup>"),"actual deterministic renderer output");
 check(r.mathCheck.status==="not-requested"&&!Object.hasOwn(r.visualization.states[0],"result"),"no false verification");
 const token=memory.issue(body,null,r);check(!!token,"server token");
 check(!memory.take(token,body,2).ok,"invalid step index");
 const previous=memory.take(token,body,0);check(previous.ok&&previous.visibleStep.title==="Funktionsuttryck","server owns step");
 check(!memory.take(token,body,0).ok,"no replay");
 output={...valid,steps:[],suggestions:[],figure:null};
 r=await run({...body,question:"Förklara detta steg bättre"},auth,previous.history,previous.visibleStep);
 check(r.ok,"step followup");
 const next=memory.issue({...body,question:"Förklara detta steg bättre"},previous.history,r,previous.stepSet);check(!!next,"retain solution token");
 const second=memory.take(next,body,1);check(second.ok&&second.visibleStep.title==="Beräkna","another original step remains addressable");
 const sent=JSON.parse(calls.at(-1).messages[1].content);check(sent.visibleStep.title==="Funktionsuttryck"&&!JSON.stringify(sent.visibleStep).includes("Kvadrera"),"selected step only");
 check(!JSON.stringify(sent).includes(token)&&calls.at(-1).tool_choice==="none","no tokens or executable tools");
 const before=calls.length;check((await make({...config,verifiedIds:[]})(body,auth)).reason==="no-approved-sources"&&calls.length===before,"approval gate unchanged");
 check((await run({...body,visibleStep:previous.visibleStep},auth)).reason==="invalid-request"&&calls.length===before,"client step content rejected");
 for(const bad of [{...valid,steps:[{title:"x",text:"<script>alert(1)</script>"}]},{...valid,figure:{...valid.figure,html:"<script>"}},{...valid,figure:{...valid.figure,curves:[{expression:{op:"div",left:{op:"number",value:"1"},right:{op:"x"}}}]}},{...valid,citations:["unapproved"]},{...valid,suggestions:["https://bad.example"]},{...valid,outcome:"insufficient",answer:"",citations:[]}]){output=bad;check(!(await run(body,auth)).ok,"invalid structured output withheld");}
 output={...valid,outcome:"insufficient",answer:"",citations:[],steps:[],suggestions:[],figure:null};check((await run(body,auth)).outcome==="insufficient","valid abstention");
 console.log("PASS",count,"structured synthetic chat assertions with actual HTTP mock and renderer");
}finally{memory.close();server.closeAllConnections();await new Promise(r=>server.close(r))}
