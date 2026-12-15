# Figurmotor 1 – teknisk utvecklingspilot
Utvecklingsspår Jafla 2.0; inte anslutet till AI, elevlektion eller elevtrafik.
 
## Kontrakt
`figure(request,step)` accepterar JSON-objekt med exakta fält; version=1. step 0–2 styr uppgift, första samband/beräkning och slutresultat. Inga användarsträngar, uttrycksparser, länkar, egen kod eller egen SVG. Renderaren producerar fast SVG och MathML och avgränsat resultat från samma validerade numeriska indata. Modellen får inte bestämma resultat eller HTML. Före elevbruk måste servern binda indata till faktiskt verifierad uppgift och godkänt kort. Klientrendering är inte serverattest.
 
| kind | Fält | Avgränsning |
|---|---|---|
| forces | mass, forces: [{x,y},{x,y}] | två icke-noll axelparallella krafter, motriktade eller vinkelräta, N; massa 0,1–1000 kg i tiondelar |
| graph | coefficients: [c,b,a], domain: [l,h] | polynom högst grad 2; heltalskoefficienter och gränser |
| integral | coefficients, domain, interval: [l,h] | samma polynom, endast område på/ovanför x-axeln; exakt rationellt resultat |
| right-triangle | legs: [a,b] | positiva heltalslängder i samma enhet; Pythagoras |
 
Newtonreferens #555/#556: pilspetsens geometriska konstruktion, separata färger för krafter/resultant/acceleration, successiv visning, två kolumner med 14 px mellanrum, en kolumn på mobil. Originalpilotens lektionskod lämnas orörd. Ingen trigonometri i Newtonfallet.
 
## Testa
`node jafla/figurer/test-engine.mjs`
 
Starta lokal statisk server från reporoten (`python3 -m http.server 8123 --bind 127.0.0.1`), öppna `http://127.0.0.1:8123/jafla/figurer/demo.html`. Reglaget räknar om den enda aktuella figuren och alla visade matematiksteg i samma tillstånd. Klick på nästa steg uppdaterar figuren och lägger till ett matematikblock utan att radera tidigare led eller upprepa figuren. Reset och ändrad parameter får bygga om uppgiften. Ingen elevtext, nätfråga eller bildtolkning.
 
## Kvarstående
Visuell slutinspektion, samriktade och godtyckligt riktade krafter, vektorer i allmänhet, dynamiska axel-/etikettkollisioner, exakta figuretiketter med MathML, bredare granskning av integralinsättningar och förenklingar, accelerationens separata riktningstecken i fler fall, stabila källfigur-ID och återanvändning av faktiska lektionsfigurer, formell oberoende SymPy-kontroll, metod- och källgodkännande, serverbindning, kursintegration och säkerhetsgranskning. Figurerna får inte beskrivas som färdiga för undervisning. Övriga figurtyper avvisas uttryckligen.

## Syntetisk bindning till befintlig server (#554)
`bound-calculation.mjs` skapar en betrodd kalkylbindning från samma validerade numeriska data som renderaren. Två delmängder stöds: Fy1 motriktade horisontella krafter (höger positiv, push/friction/mass) och Ma3c kontinuerligt andragradspolynom på/ovanför x-axeln med heltalsgränser (f, a, b). Utdata från den befintliga serverns separata `calculation-check` måste matcha exakt problem-ID, kurs, fråga, lektion, bild och givna värden. Resultatrader jämförs exakt som rationella tal; inga fria modellsträngar återges. Integralen kontrollerar även F(b) och F(a); F(t)-text visas inte. `figureId` är endast ett stabilt syntetiskt ID, inte en källversionsattest. Den betrodda servern måste äga bindning och kontrollobjekt: detta är inte en klientstyrd verifiering, inte en HTTP-route och inte ett godkännande av fri AI-text.

`test-bound-calculation.mjs` är kopplat till samma CI med den befintliga #554-serverkoden låst till ee9e66b7f347e799e2cbda029b5a849e7958ef1b och SymPy 1.14.0. Inga serverfiler kopieras eller andra grenar ändras. Testet avser åtta syntetiska problem genom det faktiska serverflödet, med simulerad modell och verklig SymPy-subprocess, plus negativa testfall. Ny CI måste vara verifierad innan resultat rapporteras. Endast en framtida serveradapter får använda kopplingen för verkliga godkända uppgifter. Inga elevfrågor.

## Trigonometriska grafer (nytt utvecklingsutkast)
`kind: "trig-graph"`, `unit: "deg"` eller `"pi"`, `domain: [lo,hi]`, `curves: [{type:"sin"|"cos"|"tan",A,k,v,B}, ...]` (högst tre). DEG: x och v i grader; PI: x och v anges som multiplar av π, grafens faktiska x-värden i radianer (t.ex. domain [0,2] = 0 till 2π och v:1/4 = π/4). Kurvform y=A sin(k(x+v))+B eller cos/tan, som i Ma4:s webblektioner. k>0, A≠0, begränsad numerisk domän och frekvens; oklara eller ostödda data avvisas. Horisontell jämförelselinje: {type:"constant",B}. Period, amplitud (inte för tan), mittlinje och asymptoter härleds från samma validerade data. Exakt π-notation där rationella multiplar kan uttryckas, grader med °. Tangensgrenar klipps analytiskt vid grafens y-gränser, ingen förbindelse över poler. Ingen eval, modellmarkup eller fri uttrycksparser. Radianaxel/gradläge och förskjutning följer aktuella webbkällor `ma4/kapitel-1/{sinus-och-cosinusfunktioner,forskjutna-kurvor,tangensfunktioner,radianer-och-trigonometriska-ekvationer}/index.html` på 27d46212. Syntetiska grafer och oberoende numeriska regressioner; originalfilm/PDF och faktisk elevintegration återstår. Inte en SymPy-attest eller ett AI-svar.

Fortsatt grafkrav: utgå från kursens verkliga figurer – högre polynom, rationella funktioner med domänhål/asymptoter, exponential- och logaritmfunktioner, potens- och rotfunktioner, derivata/tangent/sekant och flera funktioner, integral mellan kurvor och teckenområden enligt källan, s–t/v–t/a–t med fysikaliska enheter, avklingning, mätdata och kurvanpassning, vågor/svängningar, diskreta talföljder och differentialekvationer. Nya Ma nivå 1/2 utökar kravkartan när källorna finns. Ingen fri modellgenererad grafkod. Kontrollera varje typ separat, inklusive domän, enheter, värden, etiketter, avbrott och faktisk rendering. Bevara metod och källgodkännande.

Exakt jämförelselinje: `B` kan även vara `{numerator:1,denominator:2,radicand:2}` för √2/2. Numeriska koefficienter begränsas till tre decimaler, radianförskjutning till rationella π-multiplar med nämnare högst 360. Perioden skrivs exakt som rationell grad- eller π-multipel, inte en avrundad likhet. Fler uttrycksformer kräver utökat validerat kontrakt.

## Område mellan två kurvor – originalstyrd utbyggnad
`kind:"area-between"` utökar samma polynom-/integralrenderer, med `coefficients:[c,b,a]` för övre funktionen, `lowerCoefficients:[c,b,a]` för undre, `domain:[lo,hi]` och `interval:[a,b]` med heltal enligt befintligt begränsat kontrakt. Två valfria polynom av grad högst två inom gränserna, gemensam skalning, korrekt markerat område, exakt heltalskontroll av icke-negativ differens på hela intervallet inklusive vertex. Korsande kurvor inom intervallet avvisas, inte automatisk uppdelning eller nytt specialfall. Beräkningen använder samma differens som grafen, exakt bråk; kumulativ visning i tre lägen. Nya syntetiska fall med annan data än originalets bokexempel. Se [direkt originalkarta](../omfattning/originalkarta-20261215.md). Original-PDF s. 2–4 och transkription lästa. Exakt käll-/ämneskontroll och CI krävs, ingen full grafmotor, ingen Qwen-routing eller ny SymPy-bindning för denna typ ännu.
