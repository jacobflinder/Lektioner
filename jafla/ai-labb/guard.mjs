// Källreferens- och formatkontroll. En giltig referens bevisar inte semantisk korrekthet.
const normalize=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[\u200b-\u200f\u2060-\u206f]/gu,'').replace(/\s+/g,' ').trim();
// Frågeord styr aldrig ämneskopplingen. Modellen får pröva varje fråga.
// En enkel lokal kontroll av uttryckliga facit-/lösningskrav används endast
// EFTER modellens kopplingsbeslut, som ett extra skydd för elevens arbete.
const calculation=/(?:svara (?:bara|endast|med (?:ett|en) (?:tal|siffra|värde))|skriv (?:bara|endast) (?:vinkl|tal|svar|lösning)|vilka (?:två )?vinklar får jag|hur många föremål behövs|^(?:(?:kan du|vill du|skulle du kunna)\s+)?(?:lös (?:en |denna |min )?(?:ekvation|uppgift)|räkna ut|beräkna (?:det|värdet|svaret|flödet|uppgiften)))/u;
export function isSolutionRequest(q,blocked=false){return blocked||calculation.test(normalize(q))}
export function sourceBlocks(text){
 const chunks=[];let chunk='';
 for(const line of String(text??'').split(/\n+/u).map(x=>x.trim()).filter(Boolean)){
  if(chunk.length>=160&&chunk.length+line.length>650){chunks.push(chunk);chunk=''}
  chunk+=(chunk?'\n':'')+line;
 }
 if(chunk)chunks.push(chunk);
 return chunks.map((text,i)=>({id:'K'+(i+1),text}));
}
// Tillåt flera entydiga skrivsätt, inte gissningar om vad modellen menade.
function clean(raw){
 return String(raw??'').trim().replace(/^\s*\x60{3}(?:text|txt)?\s*\n([\s\S]*?)\n?\x60{3}\s*$/iu,'$1').trim();
}
function noLink(s){return /^(?:0|INGEN[_ ]KOPPLING|ingen relevant koppling)[.!]?$/iu.test(s)}
export function parseLinkDecision(raw,blocks){
 const s=clean(raw);
 if(noLink(s))return {ok:true,connected:false};
 const m=s.match(/^(?:KOPPLING\s*:\s*)?(\[?K[1-9]\d*\]?(?:\s*,\s*\[?K[1-9]\d*\]?)*)[.!]?$/iu);
 if(!m)return {ok:false,reason:'protocol'};
 const ids=[...new Set(m[1].toUpperCase().match(/K\d+/gu))];
 if(!ids.length||ids.some(id=>!blocks.some(b=>b.id===id)))return {ok:false,reason:'protocol'};
 return {ok:true,connected:true,ids};
}
export function parseConnection(raw,blocks){
 const s=clean(raw);
 if(noLink(s))return {ok:true,connected:false};
 const lines=s.split(/\r?\n/u);
 const link=parseLinkDecision(lines[0],blocks);
 if(link.ok&&link.connected&&lines.length>1){
  const answer=lines.slice(1).join('\n').replace(/^SVAR\s*:\s*/iu,'').trim();
  if(answer)return {ok:true,connected:true,ids:link.ids,answer};
 }
 return {ok:false,reason:'protocol'};
}
// Ett naturligt svar utan formell rubrik får granskas, men aldrig visas direkt.
// Ett felaktigt/okänt käll-ID får inte tyst ersättas av en riktig referens.
export function candidateAnswer(raw,blocks){
 const s=clean(raw),parsed=parseConnection(s,blocks);
 if(parsed.ok)return parsed;
 if(!s||/^(?:KOPPLING\s*:|\[?K\d+\]?(?:\s|$)|SVAR\s*:|INGEN[_ ]KOPPLING|0$)/iu.test(s))return {ok:false,reason:'protocol'};
 if(!/\p{L}{3}/u.test(s)||s.length<12)return {ok:false,reason:'protocol'};
 return {ok:true,connected:true,ids:[],answer:s,unlabelled:true};
}
export function parseVerification(raw,blocks){
 const s=clean(raw);
 if(/^(?:X|EJ[_ ]STODD|EJ[_ ]STÖDD)[.!]?$/iu.test(s))return {ok:true,supported:false,reason:'ungrounded'};
 if(/^(?:L|LOSNING|LÖSNING)[.!]?$/iu.test(s))return {ok:true,supported:false,reason:'solution'};
 // För godkännande måste verifieraren själv ange ett verkligt käll-ID.
 const p=parseLinkDecision(s.replace(/^ST[ÖO]DD\s*:?\s*/iu,''),blocks);
 if(p.ok&&p.connected)return {ok:true,supported:true,ids:p.ids};
 return {ok:false,reason:'protocol'};
}
export const refusal={
 outside:'Jag kan inte koppla din fråga till lektionsinnehållet som jag har tillgång till. Jag hjälper dig gärna att förstå det som står här.',
 protocol:'Jag kunde inte få fram en kontrollerbar förklaring den här gången. Din fråga kan fortfarande vara relevant. Försök gärna igen.',
 solution:'Jag hjälper dig gärna att förstå sambandet, men jag lämnar inte ut facit eller räknar ut uppgiften åt dig.',
 format:'AI:n formulerade matematik som inte kunde kopplas säkert till lektionssidans formler. Svaret visas inte. Be om en enklare förklaring med ord.',
 ungrounded:'AI:n gav inte en tillräckligt tydlig förklaring utifrån den aktuella lektionen. Svaret visas inte. Prova att fråga om ett specifikt begrepp på bilden.'
};
export function inspectAnswer(id,raw,context,formulas=[]){
 let s=String(raw??'').trim();
 if(!s)return {ok:false,reason:'ungrounded'};
 // Enkla dollaruttryck får endast återges om de motsvarar en faktiskt synlig källformel.
 const canonical=x=>String(x??'').normalize('NFKC').replace(/[\s\u2061]/gu,'').replace(/\\(?:cdot|times)/gu,'·').replace(/\\(sin|cos|arcsin|arccos)/gu,'$1').replace(/\\Phi/gu,'Φ').replace(/\\theta/gu,'θ').replace(/−/gu,'-');
 let unknown=false;
 s=s.replace(/\$\$([^$\n]+)\$\$|\$([^$\n]+)\$|\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/gu,(_,a,b,c,d)=>{
  const expr=a??b??c??d,idx=formulas.findIndex(f=>canonical(f.text)===canonical(expr));
  if(idx<0){unknown=true;return ''}return '[M'+(idx+1)+']';
 });
 if(unknown||/[$\\{}^_<>]/u.test(s))return {ok:false,reason:'format'};

 // Endast ordagranna källformler får renderas. Inga nya beräkningar.
 const expressions=formulas.map((f,i)=>({i,expr:String(f.text).replace(/[\s\u2061]/gu,'')}))
  .filter(f=>f.expr.length>=3&&/[=+·×÷±−*/]/u.test(f.expr)).sort((a,b)=>b.expr.length-a.expr.length);
 const esc=c=>'.*+?^$()|[]{}\\'.includes(c)?'\\'+c:c;
 for(const {i,expr} of expressions){
  const pattern=new RegExp('(?<![\\p{L}\\p{N}])'+Array.from(expr).map(esc).join('\\s*')+'(?![\\p{L}\\p{N}])','gu');
  s=s.split(/(\[M\d+\])/gu).map(p=>/^\[M\d+\]$/u.test(p)?p:p.replace(pattern,'[M'+(i+1)+']')).join('');
 }
 if(/[\p{L}\p{N})]\s*[=+·×÷±−*/]\s*[\p{L}\p{N}(]/u.test(s.replace(/\[M\d+\]/gu,'')))return {ok:false,reason:'format'};

 const parts=[];let last=0;
 for(const m of s.matchAll(/\[M(\d+)\]/gu)){
  const i=Number(m[1])-1;if(i<0||i>=formulas.length)return {ok:false,reason:'format'};
  if(m.index>last)parts.push({text:s.slice(last,m.index)});
  parts.push({math:i});last=m.index+m[0].length;
 }
 if(last<s.length)parts.push({text:s.slice(last)});
 if(/\[M/gu.test(parts.filter(p=>'text'in p).map(p=>p.text).join('')))return {ok:false,reason:'format'};
 return {ok:true,parts};
}


// En strömmande förklaring visas endast i den ogranskade lärarpiloten.
// Visa avslutade meningar, inte halva formler eller kontrollmarkörer.
export function completedSentences(value){
 const s=String(value??'').trim();
 // Kräver sluttecken före blanksteg eller slut. Decimaler delas inte.
 const end=[...s.matchAll(/[.!?](?=\s|$)/gu)].filter(m=>!/(?:\bt\.ex|\bbl\.a|\bdvs|\bm\.fl|\bm\.m)\.$/iu.test(s.slice(0,m.index+1))).at(-1);
 return end?s.slice(0,end.index+1).trim():'';
}
export function previewAnswer(raw,blocks,formulas,lessonId,context){
 const c=candidateAnswer(raw,blocks);
 if(!c.ok||!c.connected)return null;
 const completed=completedSentences(c.answer);
 if(!completed)return null;
 const v=inspectAnswer(lessonId,completed,context,formulas);
 return v.ok?{parts:v.parts,answer:completed}:null;
}


// Gemma/Qwen: håll modellens tankekanal skild från svaret.
// I aktivt resonemangsläge krävs en igenkänd avslutning innan text får visas.
export function visibleModelText(raw,{requireBoundary=false}={}){
 let text=String(raw??'');
 const thinking=/<think>|<\/think>|<\|channel>thought/u.test(text);
 const boundary=/<\/think>|<\|channel>thought[\s\S]*?<channel\|>|<\|channel>final<channel\|>/u.test(text);
 text=text.replace(/[\s\S]*?<\/think>/u,'').replace(/<\|channel>thought[\s\S]*?<channel\|>/gu,'').replace(/<\|channel>final<channel\|>/gu,'').replace(/<\|(?:im_end|im_start|endoftext|eot_id|end_of_turn)\|>|<end_of_turn>|<eos>|<turn\|>|<\|turn>model|<\|think\|>/gu,'').trim();
 const pending=/<think>|<\|channel>thought/u.test(text)||(requireBoundary&&!boundary);
 return {text:pending?'':text,thinking,pending,boundary};
}
