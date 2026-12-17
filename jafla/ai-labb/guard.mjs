// Källreferens- och formatkontroll. En giltig referens bevisar inte semantisk korrekthet.
const normalize=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[\u200b-\u200f\u2060-\u206f]/gu,'').replace(/\s+/g,' ').trim();
// Frågeord styr aldrig ämneskopplingen. Modellen får pröva varje fråga.
// En enkel lokal kontroll av uttryckliga facit-/lösningskrav används endast
// EFTER modellens kopplingsbeslut, som ett extra skydd för elevens arbete.
const calculation=/(?:svara (?:bara|endast|med (?:ett|en) (?:tal|siffra|värde))|skriv (?:bara|endast) (?:vinkl|tal|svar|lösning)|vilka (?:två )?vinklar får jag|hur många föremål behövs|lös (?:en |denna |min )?(?:ekvation|uppgift)|räkna ut|beräkna (?:det|värdet|svaret|flödet|uppgiften))/u;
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
export function parseLinkDecision(raw,blocks){
 const s=String(raw??'').trim();
 if(s==='INGEN_KOPPLING')return {ok:true,connected:false};
 const m=s.match(/^KOPPLING:[ \t]*(K[1-9]\d*(?:[ \t]*,[ \t]*K[1-9]\d*)*)[ \t]*$/u);
 if(!m)return {ok:false,reason:'protocol'};
 const ids=[...new Set(m[1].split(',').map(x=>x.trim()))];
 if(!ids.length||ids.some(id=>!blocks.some(b=>b.id===id)))return {ok:false,reason:'protocol'};
 return {ok:true,connected:true,ids};
}
export function parseConnection(raw,blocks){
 const s=String(raw??'').trim();
 if(s==='INGEN_KOPPLING')return {ok:true,connected:false};
 const m=s.match(/^KOPPLING:\s*(K[1-9]\d*(?:\s*,\s*K[1-9]\d*)*)[ \t]*\r?\nSVAR:\s*([\s\S]+)$/u);
 if(!m)return {ok:false,reason:'protocol'};
 const ids=[...new Set(m[1].split(',').map(x=>x.trim()))];
 if(!ids.length||ids.some(id=>!blocks.some(b=>b.id===id))||!m[2].trim())return {ok:false,reason:'protocol'};
 return {ok:true,connected:true,ids,answer:m[2].trim()};
}
export const refusal={
 outside:'Jag kan inte koppla din fråga till lektionsinnehållet som jag har tillgång till. Jag hjälper dig gärna att förstå det som står här.',
 protocol:'Jag kunde inte kontrollera AI:ns koppling till lektionsinnehållet den här gången. Försök gärna igen.',
 solution:'Jag förklarar gärna ett begrepp eller ett redan visat samband, men räknar inte ut uppgifter eller lämnar ut facit.',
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
