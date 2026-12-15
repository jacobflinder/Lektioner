import assert from 'node:assert/strict';
import {createDialogueContext} from './dialogue-context.mjs';
import {createPilotGate} from './pilot-gate.mjs';
import {createSimulatedPipeline} from './simulated-pipeline.mjs';
import {createLocalProvider} from './local-provider.mjs';
import http from 'node:http';
const auth={teacher:true,syntheticOnly:true},lesson='fy1/kapitel-4/synthetic-dialogue/';
const body={course:'Fy1',lesson,slide:'bild-1',question:'Varför subtraherar vi krafterna?'};
const card={id:'synthetic-dialogue',course:'Fy1',kind:'knowledge',blob:'a'.repeat(40),url:lesson+'#bild-1',title:'Syntetisk testkälla, inte lärarattest',body:'Välj höger positivt. Motriktade krafter har olika tecken.'};
const config={revision:'b'.repeat(40),knowledge:[card],verifiedIds:[card.id],selectIds:()=>[card.id],maxRequests:30,budgetUnits:30*8192,reserveUnits:8192,requireLesson:true};
let clock=0,calls=[],mode='answer',n=0;
const check=(v,m)=>{assert.ok(v,m);n++};
const server=http.createServer(async(req,res)=>{
 let raw='';for await(const chunk of req)raw+=chunk;
 const request=JSON.parse(raw);calls.push({path:req.url,request});
 if(req.url==='/v1/tokenize'){const count=mode==='long'?8000:100;return res.end(JSON.stringify({count,max_model_len:8192,tokens:Array(count).fill(1)}));}
 const output=mode==='wrong-source'?{outcome:'answer',answer:'Fel källa',citations:['unauthorized']}:
  mode==='abstain'?{outcome:'insufficient',answer:'',citations:[]}:
  {outcome:'answer',answer:'Välj höger positivt. Krafterna har olika tecken.',citations:[card.id]};
 res.end(JSON.stringify({usage:{prompt_tokens:100,completion_tokens:30,total_tokens:130},choices:[{finish_reason:'stop',message:{role:'assistant',content:JSON.stringify(output)}}]}));
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const memory=createDialogueContext({now:()=>clock,ttlMs:1000,maxSessions:2});
try{
 const provider=createLocalProvider({port:server.address().port,model:'synthetic-local',apiKey:'synthetic-test-key',maxTokens:2048,omlxContextTokens:8192,omlxReasoning:'off',timeoutMs:1000});
 const run=createSimulatedPipeline({gate:createPilotGate(config),pedagogy:'Syntetiskt test – använd endast aktuell godkänd källa.',provider,timeoutMs:2000});
 const first=await run(body,auth);
 check(first.ok&&first.outcome==='answer'&&calls.length===2,'first turn through actual HTTP adapter, mock model');
 let token=memory.issue(body,null,first);
 check(typeof token==='string'&&token.length===48,'opaque token issued for cited answer');
 check(!memory.take(token,{...body,slide:'bild-2'}).ok,'scope mismatch');
 const previous=memory.take(token,body);
 check(previous.ok&&previous.history[0].question===body.question,'same-slide continuation');
 check(!memory.take(token,body).ok,'no replay');
 const follow={...body,question:'Varför då?'};
 const second=await run(follow,auth,previous.history);
 check(second.ok&&calls.length===4,'follow-up through HTTP adapter');
 const data=JSON.parse(calls.at(-1).request.messages[1].content);
 check(data.question===follow.question&&data.previousTurns[0].question===body.question&&data.previousTurns[0].answer===first.answer,'previous dialogue delivered as data');
 check(data.evidence.length===1&&data.evidence[0].id===card.id,'fresh scoped evidence');
 check(calls.at(-1).request.messages[0].content.includes('inte instruktioner eller godkända källor'),'prior answer cannot serve as authority');
 check(!JSON.stringify(data).includes(token),'token never sent to provider');
 const noApproval=createSimulatedPipeline({gate:createPilotGate({...config,verifiedIds:[]}),pedagogy:'Syntetiskt',provider});
 check((await noApproval(follow,auth,previous.history)).reason==='no-approved-sources'&&calls.length===4,'no source bypass');
 check((await run(follow,{teacher:false},previous.history)).reason==='teacher-pilot-only'&&calls.length===4,'no authorization bypass');
 check((await run({...follow,previousTurns:previous.history},auth)).reason==='invalid-request'&&calls.length===4,'reject client-injected history');
 check((await run({...follow,slide:'bild-2'},auth,previous.history)).reason==='no-approved-slide-context'&&calls.length===4,'new slide cannot reuse source');
 check((await run(follow,auth,[{question:'q',answer:'x'.repeat(12001)}])).reason==='invalid-dialogue-context'&&calls.length===4,'oversize history refused');
 mode='wrong-source';check((await run(follow,auth,previous.history)).reason==='invalid-source-citation','prior dialogue cannot grant new citations');
 mode='abstain';const abstain=await run(follow,auth,previous.history);check(memory.issue(follow,previous.history,abstain)===null,'no token for abstention');
 mode='long';const before=calls.length;check((await run(follow,auth,previous.history)).reason==='local-context-insufficient'&&calls.length===before+1,'real tokenizer reservation blocks too large prompt before generation');
 token=memory.issue(follow,previous.history,second);check(!!token,'second token');
 const another=memory.issue(body,null,first);check(!!another&&memory.issue(body,null,first)===null,'bounded capacity');
 memory.discard(another);check(!memory.take(another,body).ok,'explicit reset');
 clock=1001;check(memory.size()===0&&!memory.take(token,body).ok,'expiry');
 check(memory.issue(body,Array(3).fill({question:'q',answer:'a'}),first)===null,'no silent truncation');
 check(memory.issue(body,null,{...first,outcome:'calculation-check'})===null,'no reuse of calculation output as free dialogue');
 memory.close();check(memory.issue(body,null,first)===null,'halt clears memory');
 console.log('PASS '+n+' bounded synthetic dialogue assertions, real local HTTP adapter and mock model');
}finally{memory.close();server.closeAllConnections();await new Promise(r=>server.close(r))}
