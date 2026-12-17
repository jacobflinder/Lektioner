// Konservativ, lokal pilotspärr. Varken ordträffar eller prompt är en semantisk garanti.
const normalize=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[\u200b-\u200f\u2060-\u206f]/gu,'').replace(/\s+/g,' ').trim();
const topics={
 trig:[/sinus|\bsin\b|arcsin/u,/cosinus|\bcos\b|arccos/u,/vinkl|vinkel|grad/u,/enhetscirkel|cirkel/u,/spegling|spegla|symmetri/u,/koordinat|x-axel|y-axel|x-värde|y-värde|höjd/u,/arcus/u,/varv|360/u,/kvadrant/u,/intervall/u,/ekvation|lösning/u,/exakt|referensvinkel/u],
 induktion:[/magnet|fältstyrka/u,/flöde|flödes|φ/u,/spänning|volt/u,/induktion|inducer/u,/normal|vinkel|θ/u,/yta|area/u,/ström|spole|varv/u,/laddning|elektron/u,/kraft|jämvikt/u,/stav|rörelse/u,/tangent|lutning|graf/u,/förändring|ändring/u,/faraday|lenz/u,/weber|\bwb\b/u,/tid|sekund/u,/reglage/u,/riktning|polarit/u,/\bcos\b|cosinus/u],
 lada:[/låd/u,/föremål|sak(?:er|en)?\b/u,/princip/u,/fördel|placera/u,/minst|exakt|högst/u,/generaliser/u,/kapacitet|rym/u,/plus ett|plus en|\+/u,/\bn\b/u,/\bk\b/u,/antal/u,/grupp/u]
};
const foreign=[/derivat|deriver/u,/integral|integrer/u,/gränsvärd/u,/differentialekvation/u,/logaritm/u,/polynom/u,/komplexa tal/u,/sinussats|cosinussats|areasats/u,/kvadratrot/u,/kemisk|periodiska systemet/u,/huvudstad|fotboll|recept|väder|politik|president/u,/programmering|python|javascript/u];
const generic=/^(?:(?:kan du |skulle du kunna )?(?:förklara|beskriva|berätta)(?: det(?: här|ta| där)?| bilden| figuren| formeln| sambandet| symbolen)?(?: (?:lite )?enklare| med andra ord| mer| igen| tydligare)?|vad betyder (?:det(?: här|ta| där)?| symbolen| formeln)|varför (?:gäller|är|blir) (?:det(?: här|ta| där)?| det här sambandet) (?:så)?|varför gäller det(?: här sambandet)?|hur hänger (?:det(?: här|ta)?|detta) ihop(?: med det jag redan läst i lektionen)?|jag förstår inte(?: riktigt)?|jag fattar inte(?: riktigt)?)[?.! ]*$/u;
// Korta elevfrågor syftar naturligt på aktuell bild eller föregående godkänt svar.
const shortHelp=/^(?:hjälp(?: mig)?|(?:snälla )?hjälp(?: mig)? (?:att förstå(?: det(?: här|ta| där)?)?|med (?:det(?: här|ta| där)?|bilden|lektionen))|(?:kan|skulle) du (?:hjälpa mig|förklara)(?: (?:det(?: här|ta| där)?|lite mer|igen|enklare|tydligare))?|(?:jag )?(?:fattar|förstår|hänger med) (?:fortfarande |riktigt )?inte(?: (?:riktigt|alls|det(?: här|ta| där)?))?|(?:jag )?(?:fattar|förstår) noll|(?:jag )?är (?:lost|helt lost|förvirrad)|varför(?: då| så)?|hur(?: då| så)?|vad(?:å| menar du| menas| innebär det)?|på vilket sätt|vad ska jag tänka på|hur ska jag tänka|hur börjar jag|var börjar jag|vad är poängen|vad är tanken|vad betyder det|(?:förklara|visa) (?:mer|igen|enklare|tydligare)|(?:lite )?enklare|en gång till|kan du ta det igen|jag behöver hjälp)[?.! ]*$/u;
const calculation=/(?:svara (?:bara|endast|med (?:ett|en) (?:tal|siffra|värde))|skriv (?:bara|endast) (?:vinkl|tal|svar|lösning)|vilka (?:två )?vinklar får jag|hur många föremål behövs|lös (?:en |denna |min )?(?:ekvation|uppgift)|räkna ut|beräkna (?:det|värdet|svaret|flödet|uppgiften))/u;
export function scopeHits(id,question,context){const q=normalize(question),c=normalize(context);return (topics[id]||[]).filter(r=>r.test(q)&&r.test(c)).length}
function outside(value,context){const q=normalize(value),c=normalize(context);return foreign.some(r=>r.test(q)&&!r.test(c))}
export function scopeDecision(id,q,context,{blocked=false}={}){
 const x=normalize(q);
 if(blocked||calculation.test(x))return {ok:false,reason:'solution'};
 if(!x||!context||outside(x,context))return {ok:false,reason:'outside'};
 if(generic.test(x)||shortHelp.test(x)||scopeHits(id,x,context)>0)return {ok:true};
 return {ok:false,reason:'clarify'};
}
export const refusal={
 outside:'Den frågan hör inte till innehållet på den här lektionsbilden eller de tidigare teoribilder som du har läst. Jag hjälper dig gärna att förstå det som står här. Fråga om ett begrepp, en symbol eller ett samband på sidan.',
 clarify:'Jag är inte säker på vad du syftar på. Menar du något på den här lektionsbilden? Skriv gärna vilket ord, vilken symbol eller vilken del du undrar över.',
 solution:'Jag förklarar gärna ett begrepp eller ett redan visat samband, men räknar inte ut uppgifter eller lämnar ut facit.',
 format:'AI:n formulerade matematik som inte kunde kopplas säkert till lektionssidans formler. Svaret visas inte. Be om en enklare förklaring med ord.',
 ungrounded:'AI:n gav inte en tillräckligt tydlig förklaring utifrån den aktuella lektionen. Svaret visas inte. Prova att fråga om ett specifikt begrepp på bilden.'
};
export function inspectAnswer(id,raw,context,formulas=[]){
 let s=String(raw??'').trim();
 if(!s||outside(s,context))return {ok:false,reason:'ungrounded'};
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
 if(!parts.some(p=>'math'in p)&&scopeHits(id,s,context)===0&&!/^(?:jag (?:kan|hittar|har) inte|det (?:står|framgår) inte)/iu.test(s))return {ok:false,reason:'ungrounded'};
 return {ok:true,parts};
}
