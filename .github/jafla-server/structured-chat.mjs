// Structured, teacher-only synthetic tutoring contract. The model supplies data,
// never executable tools, markup, authority or verified mathematical claims.
import {figure} from "../../jafla/figurer/engine.mjs";
import {gradeLikeFeedback} from "./grade-neutral.mjs";
import {validEquality} from "./equality-adapter.mjs";
const exact=(v,k)=>v&&Object.getPrototypeOf(v)===Object.prototype&&Object.keys(v).sort().join(",")===k;
const safe=(v,max)=>typeof v==="string"&&v.trim().length>0&&v.length<=max&&!/https?:\/\/|www\.|<\s*\/?\s*[a-z][a-z0-9-]*(?:\s+[^<>]*?)?\s*\/?>|[\u0000-\u0008\u000b-\u001f]/i.test(v)&&!gradeLikeFeedback(v);
export const structuredInstruction=`I slutsvaret behöver JSON-objektet exakt outcome, answer, citations, steps, suggestions och figure. Skriv kort, på svenska. I answer och stegens text: sätt formler i $...$ i löptext och hela räkneled i $$...$$ på egen rad. Skriv t.ex. $F'(x)=f(x)$, $$\\int_{a}^{b} f(x)\\,\\mathrm{d}x=F(b)-F(a)$$, $\\frac{a}{b}$ och $\\sqrt{x}$. Skriv enheter med roman typ, t.ex. $\\mathrm{m}/\\mathrm{s}^2$ för acceleration. Använd vanliga meningar utan Markdown, kodblock eller HTML. suggestions: 0–3 korta följdfrågor. Vid avstående: steps och suggestions [], figure null.

steps: 0–6 objekt med title och text, där fullständiga mellanled följer källans ordning. Vid ledtråd: avslöja inte facit. equations är valfritt, högst 3 kontroller per steg och 12 totalt. Sätt symbolnamn, fysikformler och metodförklaringar i text. I equations använder du endast ett av formaten nedan. En vanlig numerisk likhet jämför två fristående uttryck, t.ex. {"left":"(5-2)^2","right":"9"}. Skriv aldrig storhetsnamn (t.ex. a_c), funktionsnotation, derivatatecken, enhet eller en kedja av likhetstecken som left/right. Om ett led inte ryms i språket, behåll det i text och utelämna just den kontrollen. Ange avrundning i text. Påstå aldrig att du har verifierat något med SymPy.

Strängkontroller: {left,right} är identiska uttryck byggda av rationella tal, bokstavsvariabler, + - * / med konstant nämnare och heltalspotenser 1–6. För rationella envariabelpolynom upp till grad 6: {kind:"equivalent",variable,before:{left,right},after:{left,right}} eller {kind:"solutions",variable,equation:{left,right},roots:["-2","2"]} för hela reella rotlistan. {kind:"derivative"|"primitive",variable,expression,result} och {kind:"definite-integral",variable,expression,lower,upper,result} har variabel "x" eller "t" och övriga värden som uttryckssträngar. Exempel: {"kind":"derivative","variable":"x","expression":"x^3","result":"3*x^2"}. Använd derivatakontrollen för ett deriveringssteg, inte en vanlig likhet med F′(x).

För andra stödda exakta kontroller: {kind:"symbolic",operation,domain:"real"|"complex",…}. AST: {op:"number",value:"2.4"}, {op:"x"}, {op:"symbol",name}, {op:"constant",name:"pi"|"e"|"i"}; add/sub/mul/div med left och right; pow med base och heltalsexponent; sqrt/ln/exp/sin/cos/tan/conjugate/abs med arg. Vinklar i radianer. identity: left,right. derivative/primitive: variable,expression,result. integral: variable,expression,lower,upper,result. roots: variable,left,right,roots (rationellt polynom, distinkta rötter). ode: variable,coefficients i ordning y,y′,eventuellt y″,rhs,candidate,conditions [{order,at,value}]. ODE kontrollerar kandidaten och de angivna villkoren, inte att lösningen är allmän. I real-domän krävs giltighet över hela reella linjen, utan osäker nämnare, logaritm- eller rotgren.

Fysik: quantity-equality med domain:"real", left,right som kvantitetsträd, t.ex. {op:"quantity",value:{op:"number",value:"5"},units:[{unit:"m",power:1},{unit:"s",power:-2}]}. Tom units är dimensionslöst. Samma add/sub/mul/div/pow/sqrt för hela kvantiteter. Exakta numeriska likheter, inte avrundningar. Enheter: kg,g,m,s,A,K,mol,cd,N,J,W,Pa,Hz,Bq,C,V,Ω,T,F,Wb,H,L,eV,min,h,d och vanliga p/n/µ/m/c/d/k/M/G där tillämpligt. Välj konvention och enhet från källan. Inga Celsius-offset. Samma dimension räcker inte för att bestämma fysikalisk storhet eller modell.

figure är null eller ett objekt med version:1, kind och exakt motsvarande fält nedan. Föreslå en figur enbart om den visar just den efterfrågade representationen med uppgiftens givna värden. Be om saknade värden. En figur är modellens tolkning, ingen verifiering av givna data. Använd aldrig en rotationsfigur enbart för att visa ett belopp. Om rätt figurtyp saknas, välj null. Skapa aldrig SVG eller HTML.
- diagram: layout "flow", "compare" eller "cycle", nodes är 2–5 korta och unika svenska etiketter, links är 1–7 riktade samband {from,to,label} med index från 0. I compare kan from och to vara samma index för en kort bildtext under just det fallet. Välj denna typ när det behövs en figur över orsak, metod, jämförelse eller struktur och en exakt ämnesspecifik graf inte passar.
- Vid begäran om flera exempel med figurer kan figure vara {version:1,kind:"figure-set",figures:[{title,figure},…]} med 2–3 vanliga figurförslag. Visa variationer av principen eleven frågar om. Välj tydligt märkta övningsvärden när frågan ber om exempel utan givna värden. Vid verkliga uppgiftsdata används just de givna värdena.
- graph: coefficients [konstant,x,x²], domain [min,max]. expression-graph: domain, curves [{expression:AST}], valfri parameter {min,max,step som decimalsträngar,index som heltal}. Med axes:{x:{symbol,unit},y:{symbol,unit}} kan storheter och enheter märkas enligt källan. Använd en bokstav per symbol och tom sträng vid okänd enhet. AST-noden {op:"x"} står för den vågräta variabeln även om den kallas t. Här kan {op:"p"} vara parameter och potenser 1–8 användas. Hela parameterintervallet måste vara giltigt utan poler eller ogiltiga logaritm- eller rotvärden. Axlarna behåller sin skala.
- forces: mass (positiv), forces [{x,y},{x,y}] (två icke-noll axelparallella krafter på samma föremål). right-triangle: legs [a,b]. integral: coefficients [c,b,a],domain,interval [a,b] (icke-negativt polynom). area-between: coefficients,lowerCoefficients,domain,interval (icke-korsande kvadratiska grafer).
- exponential-graph: domain,curves [{type:"base",C,a} eller {type:"natural",C,k}]. trig-graph: unit:"deg"|"pi",domain,curves [{type:"sin"|"cos"|"tan",A,k,v,B}] eller konstant {type:"constant",B}. Formen är A·sin/cos/tan(k(x+v))+B; x och v anges i grader eller i multiplar av π enligt unit. Gissa inte enhet.
- decay-graph: initial (moderkärnor),halfLife,timeUnit:"s"|"min"|"h"|"d"|"yr",time,periods (3–8), och vid år yearDays:365 eller 365.25 enligt given konvention. Visa förväntat antal N(t) och aktivitet A(t), i Bq med separat sekundomräkning.
- resistor-network: voltage (positiv decimalsträng i V, max 100 och tre decimaler), network {type:"resistor",ohms:positivt heltal} eller {type:"series"|"parallel",children:[2–4 delträd]}. Högst fyra resistorer och tre nivåer. Idealiskt batteri och försumbart ledningsmotstånd. Ren parallell: grenströmmar före totalström och ersättningsresistans. Blandad: förenkla en del i taget. Använd inte vid annan topologi eller kortslutning.
- complex-plane: operation:"rotate-i",rect:[re,im] (heltal, visar z, iz och z/i). operation:"multiply"|"divide",unit:"deg"|"pi",base,other. operation:"power",unit,base,exponent:-8–8. Polärt tal: radius:{coefficient:[positiv heltalstäljare,nämnare],radicand:positivt heltal},angle:[heltalstäljare,nämnare]. Belopp = koefficient·√radicand, angle i grader eller multiplar av π. Nollbelopp enbart vid rotate-i, utan argument. Följ källans polära metod, beloppsändring före rotation. exactRect finns enbart vid stödda specialvinklar.`;
const allowed=new Set(["graph","expression-graph","forces","right-triangle","integral","area-between","exponential-graph","trig-graph","decay-graph","resistor-network","complex-plane","diagram"]);
export function validFigureProposal(spec){return !!(spec&&allowed.has(spec.kind)&&JSON.stringify(spec).length<=12000);}
const graphKinds=new Set(["graph","expression-graph","exponential-graph","trig-graph","diagram"]);
function createVisualization(proposal){
 if(!validFigureProposal(proposal))throw Error("Invalid figure proposal");
 const spec=structuredClone(proposal),states=(graphKinds.has(spec.kind)?[0]:[0,1,2]).map(i=>figure(spec,i));
 return {kind:spec.kind,interpretation:spec,states:states.map(({kind,step,title,summary,svg,math})=>({kind,step,title,summary,svg,math})),
  scope:spec.kind==="diagram"?"Förklarande diagram utifrån kursens källor.":"Modellens tolkning av uppgiften. Kontrollera givna värden. Figuren och dess räkneled är motorberäknade, inte oberoende SymPy-verifierade."};
}
export function validateChatExtras(out){
 if(!exact(out,"answer,citations,figure,outcome,steps,suggestions")||!Array.isArray(out.steps)||out.steps.length>6||
 !out.steps.every(s=>validVisibleStep(s))||
 !Array.isArray(out.suggestions)||out.suggestions.length>3||!out.suggestions.every(s=>safe(s,180))||new Set(out.suggestions).size!==out.suggestions.length)throw Error("Invalid structured chat");
 if(out.outcome!=="answer"&&(out.steps.length||out.suggestions.length||out.figure!==null))throw Error("Invalid structured abstention");
 let visualization=null,visualizations=null;
 if(out.figure?.kind==="figure-set"){
  if(!exact(out.figure,"figures,kind,version")||out.figure.version!==1||!Array.isArray(out.figure.figures)||out.figure.figures.length<2||out.figure.figures.length>3||
     !out.figure.figures.every(entry=>exact(entry,"figure,title")&&safe(entry.title,80)))throw Error("Invalid figure set");
  visualizations=out.figure.figures.map(entry=>({...createVisualization(entry.figure),title:entry.title}));
 }else if(out.figure!==null)visualization=createVisualization(out.figure);
 return {steps:structuredClone(out.steps),suggestions:[...out.suggestions],visualization,...(visualizations?{visualizations}:{})};
}
export function validVisibleStep(step){
 return (exact(step,"text,title")||exact(step,"equations,text,title")&&Array.isArray(step.equations)&&step.equations.length<=3&&step.equations.every(validEquality))&&safe(step.title,100)&&safe(step.text,1800);
}
