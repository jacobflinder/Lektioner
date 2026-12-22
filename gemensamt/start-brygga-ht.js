/* Clickable, course-specific links to the immediately preceding lesson. */
(() => {
  'use strict';
  const lessons = {
    'mato1c/kapitel-1/funktioner': {
      previous: 'Absolutbelopp',
      question: 'En funktion som absolutbelopp kan ta alla reella x-värden. Om x nu betyder antal äpplen: vilka x-värden är rimliga när du köper styckvis respektive efter vikt?',
      recall: 'Absolutbeloppet |x| är definierat för alla reella x. I en modell behöver x däremot också passa situationen: ett antal styckvis köpta äpplen är heltal, medan en vikt kan variera kontinuerligt.'
    },
    'mato1c/kapitel-1/polynomfunktioner': {
      previous: 'Funktioner',
      question: 'Förra gången läste vi av funktionsvärden. På en graf, vilka punkter visar nu att funktionsvärdet är noll?',
      recall: 'Ett nollställe är ett x-värde där f(x)=0. På grafen syns det där kurvan möter x-axeln; punkten har formen (x, 0).'
    },
    'mato1c/kapitel-1/rationella-uttryck': {
      previous: 'Polynomfunktioner',
      question: 'Ett polynom kan få värdet noll. Vad skiljer då uttrycken 0/4 och 4/0?',
      recall: 'Ett nollställe gör täljaren noll. Ett uttryck med nämnaren noll är odefinierat, så täljarens och nämnarens roller måste hållas isär.'
    },
    'mato1c/kapitel-1/forkorta-rationella-uttryck': {
      previous: 'Rationella uttryck',
      question: 'Innan du förkortar en gemensam faktor: vilka x-värden måste du först kontrollera i det ursprungliga uttrycket?',
      recall: 'Nämnaren får inte bli noll. Förkortning tar bort en gemensam faktor ur skrivsättet men gör inte ett tidigare förbjudet x-värde tillåtet.'
    },
    'mato1c/kapitel-1/ekvationer-och-rationella-uttryck': {
      previous: 'Förkorta rationella uttryck',
      question: 'När nämnarna skiljer sig, hur kan du skapa en gemensam nämnare utan att ändra uttryckets värde?',
      recall: 'Förläng varje bråk med samma faktor i täljare och nämnare. Vid ekvationer måste samma multiplikation göras i båda leden och ursprungliga nämnare får inte vara noll.'
    },
    'mato1c/kapitel-1/multiplicera-och-dividera-rationella-uttryck': {
      previous: 'Ekvationer och rationella uttryck',
      question: 'Du har nyss arbetat med gemensam nämnare. Vad behöver du ändra när en division med ett bråk ska skrivas som multiplikation?',
      recall: 'Dividera med ett bråk genom att multiplicera med dess inverterade bråk. Behåll villkoren från alla ursprungliga nämnare och kontrollera att divisorn inte är noll.'
    },
    'mato1c/kapitel-1/tangent-och-sekant': {
      previous: 'Multiplicera och dividera rationella uttryck',
      question: 'En sekants lutning är en kvot. Vilken förändring ska stå i täljaren och vilken i nämnaren?',
      recall: 'Lutningen mellan två punkter är förändringen i y-led dividerad med förändringen i x-led: Δy/Δx. Samma ordning måste användas i båda differenserna.'
    },
    'mato1c/kapitel-1/gransvarde': {
      previous: 'Tangent, sekant och gränsvärde',
      question: 'När sekantens andra punkt flyttas närmare den första, vad händer med sekantens lutning?',
      recall: 'Sekantens lutning beskriver medelförändringen mellan två punkter. När punkterna närmar sig varandra kan lutningarna närma sig tangentens lutning, om gränsvärdet finns.'
    },
    'mato1c/kapitel-1/kontinuerliga-funktioner': {
      previous: 'Gränsvärde',
      question: 'Om grafen närmar sig olika y-värden från vänster och höger vid samma x, kan funktionen vara kontinuerlig där?',
      recall: 'Ett tvåsidigt gränsvärde finns bara om de ensidiga gränsvärdena är lika. Kontinuitet kräver dessutom att funktionsvärdet finns och är lika med gränsvärdet.'
    },
    'mato1c/kapitel-1/repetition-infor-provet': {
      previous: 'Kontinuerliga funktioner',
      question: 'Välj ett uttryck eller en graf från kapitlet. Vilket villkor eller gränsvärde måste du kontrollera innan du väljer metod?',
      recall: 'För rationella uttryck kontrollerar du nämnaren. För gränsvärden jämför du vänster och höger. För kontinuitet jämför du även funktionsvärdet med gränsvärdet.'
    },
    'mato1c/kapitel-2/andringskvoter': {
      previous: 'Repetition inför gruppkoll',
      question: 'Ta två punkter från en graf. Hur räknar du ut den genomsnittliga förändringen mellan dem?',
      recall: 'Beräkna skillnaden i funktionsvärde och dividera med skillnaden i x-värde: (f(x₂)-f(x₁))/(x₂-x₁). Kvoten är medellutningen på intervallet.'
    },
    'mato1c/kapitel-2/begreppet-derivata': {
      previous: 'Ändringskvoter',
      question: 'Ändringskvoten gäller ett intervall. Hur kan du undersöka förändringen precis i en enda punkt?',
      recall: 'Låt den andra punkten på sekanten komma närmare den första. Om lutningarna närmar sig ett bestämt värde beskriver värdet tangentens lutning i punkten.'
    },
    'mato1c/kapitel-2/numerisk-derivering': {
      previous: 'Begreppet derivata',
      question: 'En derivata beskriver lutningen i en punkt. Hur kan två närliggande tabellvärden ge en uppskattning av den lutningen?',
      recall: 'Använd en differenskvot. Framåt och bakåt använder var sin sida om punkten; en central differens använder punkter på båda sidor.'
    },
    'mato1c/kapitel-2/derivatans-definition': {
      previous: 'Numerisk derivering',
      question: 'När steget h blir mindre närmar sig differenskvoten ett värde. Varför kan du inte sätta h=0 direkt i kvoten?',
      recall: 'Med h=0 blir nämnaren noll. Förenkla därför differenskvoten för h≠0 först och låt sedan h gå mot noll.'
    },
    'mato1c/kapitel-2/deriveringsregler': {
      previous: 'Derivatans definition',
      question: 'Hur kan gränsvärdet i derivatans definition visa varför en potens xⁿ får derivatan n xⁿ⁻¹?',
      recall: 'Sätt in f(x)=xⁿ i differenskvoten, utveckla (x+h)ⁿ och förkorta med h. När h går mot noll återstår n xⁿ⁻¹.'
    },
    'mato1c/kapitel-2/mer-om-polynom': {
      previous: 'Deriveringsregler',
      question: 'Derivera termen 3x²−4x+5 term för term. Vilken term ger ett bidrag som försvinner?',
      recall: 'Använd potensregeln på varje term och behåll koefficienten. En konstant har lutningen noll, så dess derivata försvinner.'
    },
    'mato1c/kapitel-2/potensfunktioner': {
      previous: 'Mer om derivatan av polynomfunktioner',
      question: 'Du kan derivera x². Hur kan samma potensregel användas när exponenten är ett bråk, till exempel för en rot?',
      recall: 'Skriv om roten som en potens, till exempel √x=x^(1/2), och använd d(xⁿ)/dx=n xⁿ⁻¹ där funktionen är definierad.'
    },
    'mato1c/kapitel-2/tangenter-och-derivata': {
      previous: 'Derivatan av potensfunktioner',
      question: 'Du kan nu räkna tangentens lutning. Vilken punkt behöver du också för att skriva tangentens ekvation?',
      recall: 'Tangenten går genom tangeringspunkten (a,f(a)) och har lutningen f′(a). Sätt in båda i y−f(a)=f′(a)(x−a).'
    },
    'mato1c/kapitel-2/exponentialfunktioner-och-logaritmer': {
      previous: 'Tangenter och derivata',
      question: 'Potensfunktioner har x som bas. Vad blir annorlunda när x i stället står i exponenten?',
      recall: 'För eˣ är derivatan fortfarande eˣ. För aˣ skrivs derivatan som ln(a)·aˣ; kontrollera att basen a är positiv.'
    },
    'mato1c/kapitel-2/tillampningar': {
      previous: 'Exponentialfunktioner och naturliga logaritmer',
      question: 'Om en storhet växer exponentiellt, vilka uppgifter behövs för att bestämma modellen och dess ändringshastighet senare?',
      recall: 'Två värden vid kända tidpunkter kan bestämma tillväxtkonstanten. Därefter ger modellens derivata den momentana ändringshastigheten.'
    },
    'ma4/kapitel-2/olika-typer-av-grafer-och-dominerande-term': {
      previous: 'Tillämpningar med kedjeregeln',
      question: 'Efter kedjeregeln har du sett hur sammansatta uttryck påverkar derivatan. Vilken term styr nu grafens beteende när |x| blir mycket stort?',
      recall: 'För ett polynom dominerar termen med högst exponent när |x| växer. För en kvot jämför du täljarens och nämnarens grader och kontrollerar definitionsmängden.'
    },
    'ma4/kapitel-2/asymptoter': {
      previous: 'Olika typer av grafer och dominerande term',
      question: 'Den dominerande termen beskriver vad som händer långt bort. Vilken rät linje kan grafen närma sig då?',
      recall: 'En lodrät asymptot undersöks vid ett förbjudet x-värde. En vågrät eller sned asymptot beskriver beteendet när x går mot ±∞.'
    },
    'ma4/kapitel-2/skissa-grafer-med-derivata-och-asymptoter': {
      previous: 'Asymptoter',
      question: 'Hur kan asymptoterna du nyss hittade och derivatans tecken tillsammans avgöra grafens skiss?',
      recall: 'Markera definitionsmängd och asymptoter först. Använd sedan f′ för växande och avtagande intervall, och kontrollera extrempunkter samt terrasspunkter.'
    },
    'ma4/kapitel-3/primitiva-funktioner': {
      previous: 'Skissa grafer med derivata och asymptoter',
      question: 'När du läste f′ som lutning på grafen, hur kan du nu gå baklänges från f till en funktion F?',
      recall: 'F är primitiv till f när F′(x)=f(x). Derivera ett förslag på F för att kontrollera, och kom ihåg konstanten C.'
    },
    'ma4/kapitel-3/area-under-x-axeln': {
      previous: "Integralberäkningar",
      question: "När integralen summerar bidrag från grafen, vad händer med bidraget när grafen ligger under x-axeln?",
      recall: "En bestämd integral är tecknad area: området under x-axeln bidrar negativt. Geometrisk area är däremot alltid positiv."
    },
    'ma4/kapitel-3/integralberakningar': {
      previous: "Primitiva funktioner",
      question: "Förra lektionen byggde du F som en primitiv funktion till f. Hur använder du F(a) och F(b) för att beräkna den bestämda integralen?",
      recall: "Om F′=f gäller ∫ₐᵇ f(x)dx=F(b)−F(a). Skriv först den primitiva funktionen och sedan det övre värdet minus det undre."
    },
    'ma4/kapitel-3/arean-mellan-tva-kurvor': {
      previous: "Area under x-axeln",
      question: "Du skilde mellan tecknad integral och geometrisk area när grafen låg under x-axeln. Om två kurvor begränsar området, vad ska stå i integranden?",
      recall: "Ett lodrätt snitt har höjden övre funktion minus undre funktion. Dela intervallet om kurvorna byter plats."
    },
    'ma4/kapitel-3/integraler-och-storheter': {
      previous: 'Arean mellan två kurvor',
      question: 'Du integrerade en höjd mellan två grafer. Vad kan en integral av en förändringshastighet ge för fysisk storhet?',
      recall: 'Integralen av F′ från a till b ger förändringen F(b)−F(a). Lägg den till startvärdet för att få slutvärdet, och kontrollera enheterna.'
    },
    'ma4/kapitel-3/sannolikhetsfordelning': {
      previous: 'Integraler och storheter',
      question: 'Om en täthetsfunktion beskriver sannolikhet, vad motsvarar arean under grafen mellan a och b?',
      recall: 'Sannolikheten P(a≤X≤b) är integralen av täthetsfunktionen över intervallet. Hela arean under täthetskurvan är 1.'
    },
    'ma4/kapitel-3/rotationsvolymer': {
      previous: 'Sannolikhetsfördelning',
      question: 'Förra lektionen gav integralen area under en täthetskurva. Vad måste vi integrera för att få volym när ett område roterar?',
      recall: 'Skivmetoden summerar tvärsnittsareor. Om radien är r(x) är A(x)=πr(x)² och volymen är ∫ₐᵇA(x)dx.'
    },
    'ma4/kapitel-4/komplexa-tal-och-i': {
      previous: "Rotationsvolymer",
      question: "I rotationsvolymen använde du en reell radie. Finns det ett reellt tal vars kvadrat är −9?",
      recall: "En reell kvadrat är aldrig negativ; därför saknar x²=−9 reell lösning. Den imaginära enheten i definieras med i²=−1."
    },
    'ma4/kapitel-4/konjugat-och-absolutbelopp': {
      previous: 'Komplexa tal och den imaginära enheten i',
      question: 'I talet z=3−4i kan du läsa av en punkt. Hur hittar du avståndet till origo och punkten speglad i realaxeln?',
      recall: 'Punkten är (3,−4). Absolutbeloppet är avståndet √(3²+(−4)²)=5. Konjugatet 3+4i speglar punkten i realaxeln.'
    },
    'ma4/kapitel-4/komplexa-tal-som-vektorer': {
      previous: "Multiplikation och division med komplexa tal",
      question: "Efter produkten och kvoten: hur kan du representera talen i talplanet och addera deras positionsvektorer?",
      recall: "Addera realdelar och imaginärdelar var för sig. I talplanet motsvarar det att lägga vektorerna spets mot svans."
    },
    'ma4/kapitel-4/multiplikation-division-komplexa': {
      previous: "Konjugat och absolutbelopp",
      question: "Du vet att z̄ speglar z i realaxeln. Hur kan samma konjugat hjälpa dig att skriva en kvot utan i i nämnaren?",
      recall: "Multiplicera både täljare och nämnare med nämnarens konjugat. Nämnaren blir reell eftersom (a+bi)(a−bi)=a²+b²."
    },
    'ma4/kapitel-4/polar-form': {
      previous: "Komplexa tal som vektorer",
      question: "Du har adderat komplexa tal som vektorer. Hur kan längden r och vinkeln v beskriva samma tal?",
      recall: "Sätt r=|z| och välj argumentet v från talets riktning. Då skrivs z=r(cos v+i sin v); kontrollera att vinkeln ligger i rätt kvadrant."
    },
    'fy1/kapitel-5/laboration-impuls-och-rorelsemangd': {
      previous: 'Elastiska och oelastiska stötar',
      question: 'Vid en stöt ändras vagnarnas rörelsemängd. Vilka mätningar före och efter kan du jämföra i laborationen för att pröva bevarandet?',
      recall: 'Mät massor och hastigheter före och efter. Beräkna systemets rörelsemängd med p=mv och jämför summan före med summan efter, med mätosäkerheten i åtanke.'
    },
    'fy1/kapitel-5/repetition-infor-veckokoll-rorelsemangd': {
      previous: 'Laboration – impuls och rörelsemängd',
      question: 'Vilken del av er mätning på impuls och rörelsemängd var mest känslig för fel: massa, hastighet eller valet av mätintervall?',
      recall: 'Impuls är förändringen i rörelsemängd. Jämför beräknad rörelsemängd före och efter, och motivera om skillnaden kan förklaras av mätosäkerhet.'
    },
    'fy1/kapitel-6/arkimedes-princip': {
      previous: "Tryck",
      question: "Trycket i vätskan skiljer sig mellan klossens över- och undersida. Hur kan den skillnaden ge en uppåtriktad kraft?",
      recall: "Vätsketrycket ökar med djupet. Den större tryckkraften underifrån än ovanifrån ger en resulterande kraft uppåt."
    },
    'fy1/kapitel-6/ideala-gaslagen': {
      previous: 'Arkimedes princip',
      question: 'I vätskan gav tryckskillnaden en lyftkraft. I en sluten gas, vad händer med trycket om volymen minskar medan temperatur och substansmängd hålls fasta?',
      recall: 'Arkimedes princip utgår från en tryckskillnad över ett föremål. För en ideal gas kopplar pV=nRT samman tryck, volym, temperatur och substansmängd.'
    },
    'fy1/kapitel-6/extra-tryck-och-gaser': {
      previous: 'Ideala gaslagen',
      question: 'När du använde pV=nRT, vilken storhet måste hållas fast för att jämföra tryck och volym vid samma temperatur?',
      recall: 'Med konstant temperatur och substansmängd är pV konstant. Om volymen minskar ökar trycket i samma proportion.'
    },
    'fy1/kapitel-6/repetition-infor-veckokoll-tryck': {
      previous: 'Extra övning – tryck och gaser',
      question: 'Välj en tryck- eller gasfråga. Vilka storheter är givna, vilken modell passar och vilka enheter behöver du kontrollera?',
      recall: 'För vätsketryck använder du djup och densitet. För gaser använder du pV=nRT eller en proportion vid konstanta storheter. Ange alltid absolut tryck där gaslagen kräver det.'
    },
    'fy1/kapitel-6/tryck': {
      previous: "Laboration – impuls och rörelsemängd",
      question: "I laborationen jämförde du rörelsemängd före och efter. Om samma kraft nu verkar på halva arean, hur förändras trycket?",
      recall: "Tryck är kraft per area, p=F/A. Om kraften är oförändrad och arean halveras fördubblas trycket."
    },
    'fy1/kapitel-7/laboration-specifik-varmekapacitet': {
      previous: "Smälta och stelna",
      question: "Förra lektionen visade energiupptag under ett fasbyte. Hur skiljer du den energin från energin som höjer temperaturen i försöket?",
      recall: "Vid temperaturändring utan fasbyte beror energiöverföringen på massan, den specifika värmekapaciteten och temperaturändringen. Vid fasbyte går energin till att ändra aggregationstillstånd medan temperaturen är ungefär konstant."
    },
    'fy1/kapitel-7/smalta-och-stelna': {
      previous: "Värme och temperatur 1",
      question: "Du har följt hur temperaturen ändras när energi tillförs. Vad förändras när ämnet smälter trots fortsatt uppvärmning?",
      recall: "Under en fasövergång kan tillförd energi gå till att ändra fas i stället för temperaturen. Skilj denna fasändringsenergi från energin som behövs för att värma eller kyla ett ämne utan fasbyte."
    },
    'fy1/kapitel-7/uppgifter-och-labbrapport': {
      previous: 'Smälta och stelna',
      question: 'På en temperatur–tid-graf, hur känner du igen ett fasbyte och vilken energi behöver redovisas där?',
      recall: 'Ett temperaturplatå visar att energi tillförs under en fasövergång medan temperaturen är ungefär konstant. Ange mätdata, beräknad energi och felkällor.'
    },
    'fy1/kapitel-7/repetition-tryck-och-varme': {
      previous: 'Laborationsuppgifter och labbrapport',
      question: 'Välj en uppgift om tryck och en om värme. Hur avgör du från frågan vilken modell som ska användas?',
      recall: 'Tryckuppgifter kopplas till kraft per area, vätsketryck eller gaslag. Vid uppvärmning utan fasbyte kopplas energin till massan, den specifika värmekapaciteten och temperaturändringen. Vid fasövergång används energi för att byta fas.'
    },
    "mato1c/kapitel-3/vaxande-och-avtagande": { previous: "Tillämpningar", question: "Om en funktion beskriver en storhet i en modell, vad visar derivatans tecken om förändringen just då?", recall: "I tillämpningarna kopplade vi derivatan till momentan förändring. Positiv derivata betyder att funktionsvärdet ökar, negativ derivata att det minskar." },
    "mato1c/kapitel-3/extrempunkter-och-terrasspunkter": { previous: "Växande och avtagande", question: "När derivatan byter tecken från positiv till negativ vid en punkt, vad händer med funktionen kring punkten?", recall: "Funktionen växer där derivatan är positiv och avtar där den är negativ. Ett byte från plus till minus ger en lokal maximipunkt; minus till plus ger en lokal minimipunkt." },
    "mato1c/kapitel-3/andraderivatan": { previous: "Extrempunkter och terrasspunkter", question: "Om derivatan är noll i en punkt, räcker det ensamt för att avgöra om punkten är max, min eller terrass?", recall: "Nej. Kontrollera hur derivatan ändrar tecken på var sin sida. Andraderivatan kan ge ett snabbare test när den är skild från noll i den stationära punkten." },
    "mato1c/kapitel-3/andraderivatans-roll-for-grafen": { previous: "Andraderivatan", question: "Vad kan du säga om grafens böjning när andraderivatan är positiv respektive negativ?", recall: "Positiv andraderivata betyder att derivatan ökar och grafen böjer uppåt. Negativ andraderivata betyder att derivatan minskar och grafen böjer nedåt. Ett nollvärde ensamt visar inte ett inflexionsställe." },
    "mato1c/kapitel-3/funktionens-graf-och-derivatornas-grafer": { previous: "Andraderivatans roll för grafen", question: "Om derivatan växer på ett intervall, vad säger det om andraderivatan och om hur grafen lutar?", recall: "När derivatan växer är andraderivatan positiv där den är definierad. Tecknet på derivatan visar om funktionen växer eller avtar; andraderivatan beskriver hur lutningen förändras." },
    "mato1c/kapitel-3/storsta-och-minsta-varde": { previous: "Funktionens graf och derivatornas grafer", question: "På ett slutet intervall, vilka punkter måste du jämföra för att hitta största och minsta funktionsvärdet?", recall: "Undersök stationära punkter och punkter där derivatan saknas inne i intervallet, samt båda ändpunkterna. Jämför funktionsvärdena, inte bara punkternas lägen." },
    "mato1c/kapitel-3/extremvardesproblem-polynomfunktioner": { previous: "Största och minsta värde", question: "När en polynomfunktion ska optimeras på ett intervall, hur hittar du kandidaterna innan du jämför funktionsvärden?", recall: "Bestäm intervallet, hitta punkterna där derivatan är noll och ta med ändpunkterna. Beräkna funktionsvärdet för alla kandidater och välj det största eller minsta värde som efterfrågas." },
    "mato1c/kapitel-3/modellering-och-fler-extremvardesproblem": { previous: "Extremvärdesproblem med polynomfunktioner", question: "I ett optimeringsproblem, hur gör du om en textbeskrivning till en funktion med ett tillåtet intervall?", recall: "Välj variabel, skriv bivillkoret och uttryck storheten som ska optimeras som en funktion av variabeln. Ange intervallet som följer av situationens begränsningar innan du deriverar." },
    "mato1c/kapitel-3/blandade-problem": { previous: "Extremvärdesproblem med modellering och fler extremvärdesproblem", question: "Vad i frågan hjälper dig avgöra om du ska undersöka momentan förändring, ett extremvärde eller en modell?", recall: "Momentan förändring leder ofta till derivatan. Ett största eller minsta värde kräver kandidater och jämförelse. Modellering kräver dessutom variabel, samband och rimliga villkor." },
    "mato1c/kapitel-3/deriverbarhet": { previous: "Blandade problem", question: "Om en graf har ett hörn vid en punkt, kan den ändå ha en bestämd tangentlutning där?", recall: "Kontrollera lutningen från vänster och höger. Om de inte är lika finns ingen gemensam tangentlutning, även om funktionen själv är kontinuerlig." },
    "mato1c/kapitel-3/primitiva-funktioner": { previous: "Deriverbarhet", question: "Vilken funktion har derivatan som är sex gånger den oberoende variabeln, och hur kan du kontrollera ditt förslag?", recall: "En primitiv funktion är tre gånger variabeln i kvadrat plus en valfri konstant. Derivera förslaget och kontrollera att du får tillbaka den givna derivatan." },
    "mato1c/kapitel-3/primitiva-funktioner-med-villkor": { previous: "Primitiva funktioner", question: "Om derivatan av en primitiv funktion är den givna funktionen, vilken extra uppgift behöver du för att bestämma konstanten?", recall: "Integrera först och lägg till en godtycklig konstant. Använd sedan ett värdevillkor, till exempel funktionsvärdet i en känd punkt, för att beräkna konstanten." },
    "mato1c/kapitel-3/integraler-och-area": { previous: "Primitiva funktioner med villkor", question: "Om grafen ligger under x-axeln på ett intervall, blir den bestämda integralen positiv eller negativ där?", recall: "Den bestämda integralen är tecknad area. Geometrisk area är alltid icke-negativ och kan kräva att intervallet delas där funktionen byter tecken." },
    "mato1c/kapitel-3/integralberakning-med-primitiv-funktion": { previous: "Integral och area", question: "När du känner en primitiv funktion, hur använder du den för att beräkna integralen över ett intervall?", recall: "Enligt integralkalkylens huvudsats tar du primitivens värde vid den övre gränsen minus värdet vid den undre. Sätt in gränserna i den ordningen." },
    "mato1c/kapitel-3/mer-om-integraler": { previous: "Integralberäkning med primitiv funktion", question: "Om en funktion byter tecken inne i integrationsintervallet, varför kan du behöva dela upp integralen?", recall: "En bestämd integral summerar tecknade areor. Dela vid nollstället om du söker geometrisk area; då adderar du positiva delareor." },
    "mato1c/kapitel-3/tillampningar-av-integraler": { previous: "Mer om integraler", question: "Om hastigheten beskrivs som en funktion av tiden, vad beskriver integralen över ett tidsintervall?", recall: "Integralen av hastighet ger förflyttning med tecken. Den totala sträckan kräver att riktning och teckenbyten hanteras separat." },
    "ma4/kapitel-4/polar-multiplikation-division": { previous: "Polär form", question: "Vid multiplikation i polär form, hur kombineras beloppen och argumenten?", recall: "Beloppen multipliceras och argumenten adderas. Vid division delas beloppen och argumenten subtraheras; redovisa argumentet med hänsyn till hela varv." },
    "ma4/kapitel-4/multiplicera-dividera-med-i": { previous: "Multiplikation och division i polär form", question: "Vad händer med en komplex vektor när den multipliceras med den imaginära enheten i?", recall: "Multiplikation med i roterar vektorn 90 grader moturs utan att ändra beloppet. Division med i roterar 90 grader medurs." },
    "ma4/kapitel-4/de-moivre": { previous: "Multiplicera och dividera med i", question: "Om multiplikation med i vrider argumentet 90 grader, vad händer med argumentet när ett komplext tal upphöjs till n?", recall: "de Moivres formel säger att beloppet upphöjs till n och argumentet multipliceras med n. Håll belopp och argument åtskilda." },
    "ma4/kapitel-4/ekvationen-zn-a": { previous: "Ekvationen där en potens av z är lika med a", question: "När en potens av ett komplext tal ska vara lika med ett givet komplext tal, vilka argument måste du ta med för att få alla rötter?", recall: "Skriv det givna talet med belopp och argument och ta med hela varv. Ta n-te roten ur beloppet och dela argumenten med n för att hitta samtliga rötter." },
    "ma4/kapitel-4/eulers-formel": { previous: "Ekvationen där z upphöjt till n är lika med a", question: "Hur kan samma komplexa tal skrivas både med cosinus och sinus och med exponentialfunktion?", recall: "Eulers formel kopplar exponentialfunktionen med imaginär vinkel till cosinus och sinus. Den gör det lätt att jämföra polär form och exponentialform." },
    "ma4/kapitel-4/andragradsekvationer": { previous: "Eulers formel", question: "Vad avgör om en andragradsekvation får reella eller komplexa rötter?", recall: "Diskriminantens tecken avgör typen av rötter. Om diskriminanten är negativ skrivs rötterna med i; kontrollera sedan lösningarna genom insättning." },
    "ma4/kapitel-4/polynomdivision": { previous: "Andragradsekvationer", question: "Om ett tal är en rot till ett polynom, vad kan du då säga om det linjära uttrycket som bildas av variabeln minus roten?", recall: "Faktorsatsen säger att uttrycket som bildas av variabeln minus roten är en faktor. Polynomdivision kan sänka graden när en sådan rot är känd." },
    "ma4/kapitel-4/faktorsatsen": { previous: "Polynomdivision", question: "När ett polynom divideras med uttrycket variabeln minus en rot, vad måste resten bli?", recall: "Resten är polynomets värde i roten. Om det värdet är noll går divisionen jämnt och det linjära uttrycket är en faktor." },
    "ma4/kapitel-4/hogre-grad": { previous: "Faktorsatsen", question: "Om du redan känner en rot till ett polynom av högre grad, hur kan det hjälpa dig hitta de andra?", recall: "Faktorsatsen ger en linjär faktor som hör till den kända roten. Dividera bort faktorn för att få ett polynom av lägre grad och fortsätt med en metod som passar." },
    "fy1/kapitel-8/coulombs-lag": { previous: "Repetition – tryck och värme", question: "Tryck jämför kraft med area. Om avståndet mellan två laddningar fördubblas, hur tror du den elektriska kraften förändras?", recall: "Tryckmodellen delar kraften med arean. I Coulombs lag minskar kraften med kvadraten på avståndet, så dubblerat avstånd ger en fjärdedel så stor kraft om laddningarna är oförändrade." },
    "fy1/kapitel-8/elektriska-kretsar": { previous: "Coulombs lag", question: "Coulombs lag beskrev en kraft mellan laddningar. Vilka storheter beskriver nu hur laddning rör sig i en ledare?", recall: "Ström beskriver hur mycket laddning som passerar per tid. Spänning är energi per laddning, och resistans kopplar spänning till ström." },
    "fy1/kapitel-8/serie-parallell": { previous: "Laboration – elektriska kretsar", question: "I labben mätte ni spänning och ström. Vad förväntar du dig skiljer sig mellan komponenter i serie och i parallell?", recall: "I en seriekoppling är strömmen samma genom komponenterna och spänningarna fördelas. I parallella grenar är spänningen samma över grenarna och strömmen fördelas." },
    "fy1/kapitel-8/effekt": { previous: "Serie- och parallellkoppling", question: "När spänning och ström fördelas olika i kretsar, hur kan du beräkna den elektriska effekten?", recall: "Elektrisk effekt fås genom att multiplicera spänning och ström. Enheten är watt." },
    "fy1/kapitel-8/elektriska-falt": { previous: "Elektrisk effekt", question: "Spänning handlar om energi per laddning. Hur kan du beskriva kraften på en laddning innan den rör sig genom en krets?", recall: "Det elektriska fältet definieras som kraft per positiv testladdning. Fältets riktning är den riktning som en positiv testladdning skulle påverkas." },
    "fy1/kapitel-8/potential": { previous: "Elektriska fält", question: "Om en laddning flyttas mellan två punkter i ett elektriskt fält, vad avgör hur dess elektriska potentiella energi förändras?", recall: "Potentialskillnad är ändring i energi per laddning. För en given laddning beror energiförändringens tecken på laddningens tecken och förflyttningens riktning." },
    "fy1/kapitel-9/standardmodellen": { previous: "Potential", question: "Vilka partiklar i atomen bär positiv respektive negativ laddning, och vad har neutronen för laddning?", recall: "Protonen är positiv, elektronen negativ och neutronen neutral. Potential beskriver energi per laddning; standardmodellen går vidare till vilka partiklar materia och växelverkan består av." },
    "fy1/kapitel-9/elektromagnetisk-stralning": { previous: "Standardmodellen", question: "En foton saknar elektrisk laddning men bär energi. Hur påverkas fotonens energi när frekvensen ökar?", recall: "Fotonens energi ökar med frekvensen. Elektromagnetisk strålning kan beskrivas både som våg och som fotoner." },
    "fy1/kapitel-9/isotoper-och-nuklider": { previous: "Elektromagnetisk strålning", question: "Två atomkärnor tillhör samma grundämne men har olika masstal. Vad måste då skilja mellan dem?", recall: "Samma grundämne har samma protonantal. Olika masstal betyder olika neutronantal; nuklidsymbolen anger protoner och nukleoner." },
    "fy1/kapitel-9/karnreaktioner": { previous: "Isotoper och nuklider", question: "I en kärnreaktion bildas nya nuklider. Vilka tal måste balanseras på båda sidor av reaktionspilen?", recall: "Bevara nukleontalet och laddningstalet när kärnreaktioner balanseras. Kontrollera dessutom energiändringen och eventuell massdefekt." },
    "fy2/kapitel-2/vagor-aterblick": { previous: "Vågor och interferens", question: "När två vågor möts, hur hittar du den resulterande förskjutningen i en punkt?", recall: "Superpositionsprincipen säger att förskjutningarna adderas med tecken. Konstruktiv interferens förstärker och destruktiv interferens försvagar." },
    "fy2/kapitel-3/elektriska-falt": { previous: "Vågor och återkoppling på veckokollen", question: "På veckokollen om vågor använde du superposition. Hur kan samma tanke hjälpa när flera laddningar bidrar till kraften på en testladdning?", recall: "Elektriska fält från olika laddningar adderas som vektorer. Den resulterande kraften på en testladdning följer den sammanlagda fältriktningen." },
    "fy2/kapitel-3/magnetism": { previous: "Elektriska fält och kaströrelse i fält", question: "I ett elektriskt fält påverkas även en stillastående laddning. Vad behöver vara annorlunda för att en magnetisk kraft ska verka på en laddad partikel?", recall: "Elektrisk kraft kan verka även på en stillastående laddning. Magnetisk kraft kräver rörelse och beror på vinkeln mellan hastighet och fält." },
    "fy2/kapitel-3/strom-ger-magnetfalt": { previous: "Magnetism: magnetiskt flöde och flödestäthet", question: "Hur kan du förutsäga riktningen på magnetfältet runt en rak ledare när strömriktningen vänds?", recall: "Magnetfältet runt en lång rak ledare går i cirklar. Högerhandsregeln kopplar tummen till strömriktningen och fingrarnas krökning till fältets riktning." },
    "fy2/kapitel-3/spolar-och-solenoider": { previous: "Ström ger magnetfält och lång rak ledare", question: "Om en ström går genom många täta varv, hur kan de enskilda varvens magnetfält tillsammans skapa ett tydligare fält?", recall: "Fälten från strömvarven överlagras. I en lång spole blir fältet ungefär jämnt inuti och svagare utanför; högerhandsregeln ger polernas riktning." },
    "fy2/kapitel-3/jordens-magnetfalt": { previous: "Spolar och solenoider", question: "En kompassnål ställer in sig efter det lokala magnetfältet. Hur kan en spole användas som modell för att förstå jordens fält?", recall: "En strömförande spole har nord- och sydpol och ett magnetfält som liknar en stavmagnet. Jordens fält kan därför beskrivas med fältlinjer och magnetiska poler." },
    "fy2/kapitel-3/laddade-partiklar": { previous: "Jordens magnetfält", question: "Om en laddad partikel rör sig vinkelrätt mot ett magnetfält, åt vilket håll verkar kraften jämfört med hastigheten och fältet?", recall: "Lorentzkraften står vinkelrätt mot både hastigheten och magnetfältet. Dess riktning följer högerhandsregeln för positiv laddning och vänds för negativ." },
    "fy2/kapitel-3/raknestuga-kraft-jordfalt": { previous: "Laddade partiklar i magnetfält", question: "Vilket samband använder du för att avgöra om en laddad partikel böjs, och vad ska du kontrollera i enheten?", recall: "Magnetisk kraft beror på laddning, fart, magnetfält och vinkeln mellan rörelse och fält. Jämför den med andra krafter och kontrollera att storheterna ger newton." },
  };

  function ensureStyles() {
    if (document.getElementById('lesson-start-bridge-style')) return;
    const script = document.querySelector('script[data-start-bridge-ht]') ||
      [...document.scripts].find(candidate => {
        try { return new URL(candidate.src, location.href).pathname.endsWith('/gemensamt/start-brygga-ht.js'); }
        catch { return false; }
      });
    if (!script?.src) return;
    const link = document.createElement('link');
    link.id = 'lesson-start-bridge-style';
    link.rel = 'stylesheet';
    link.href = new URL('start-brygga-ht.css', script.src).href;
    document.head.append(link);
  }
  function routeKey() {
    const parts = location.pathname.split('/').filter(Boolean);
    const start = parts.findIndex(part => ['mato1c', 'ma4', 'fy1', 'fy2'].includes(part));
    if (start < 0) return '';
    return parts.slice(start).filter(part => part !== 'index.html').join('/');
  }
  function install() {
    ensureStyles();
    const item = lessons[routeKey()];
    const slide = document.querySelector('.slide.active') || document.querySelector('.slide') || document.querySelector('#stage .slide');
    // Keep an original start question intact instead of creating a second one.
    if (!item || document.querySelector('.lesson-start-bridge') || slide?.querySelector('[data-start-question]')) return true;
    if (!slide) return false;
    const heading = slide.querySelector('h1,h2');
    if (!heading) return false;

    const card = document.createElement('aside');
    card.className = 'lesson-start-bridge';
    card.dataset.startQuestion = '';
    card.setAttribute('aria-label', 'Startfråga med återblick till föregående lektion');

    const eyebrow = document.createElement('p');
    eyebrow.className = 'lesson-start-bridge-label';
    eyebrow.textContent = 'Startfråga · tänk först';
    const prompt = document.createElement('p');
    prompt.className = 'lesson-start-bridge-question';
    const firstSlide = heading.closest('.slide') || document.querySelector('.slide.active') || document.querySelector('.slide:not([hidden])') || slide;
    const hasExistingQuestion = Array.from(firstSlide.querySelectorAll('p,.task,[data-question]'))
      .some(node => node.textContent.includes('?') && !node.closest('details,[hidden]') && getComputedStyle(node).display !== 'none');
    prompt.textContent = hasExistingQuestion
      ? 'Tänk tillbaka på ' + item.previous + '. Vilket samband där kan hjälpa dig med öppningsfrågan?'
      : item.question;

    const details = document.createElement('details');
    details.className = 'lesson-start-bridge-recall';
    const summary = document.createElement('summary');
    summary.textContent = 'Visa återblicken från ' + item.previous;
    const recall = document.createElement('p');
    recall.dataset.startRecall = '';
    recall.textContent = item.recall;
    details.append(summary, recall);
    card.append(eyebrow, prompt, details);
    heading.insertAdjacentElement('afterend', card);
    return true;
  }
  const installWhenReady = () => {
    if (install()) return;
    const observer = new MutationObserver(() => {
      if (install()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => observer.disconnect(), 5000);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installWhenReady, { once: true });
  else installWhenReady();
})();
