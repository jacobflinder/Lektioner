'use strict';
const J15Models = {
  "hooke": {
    "summary": "För en ideal fjäder är fjäderkraftens belopp proportionellt mot förlängningen.",
    "explain": "Hookes lag gäller när fjädern deformeras elastiskt. Fjäderkonstanten k anger hur mycket kraft som krävs per meter förlängning.",
    "prior": "Kunna läsa av kraft, längd och enheter samt känna igen proportionalitet.",
    "topic": 0,
    "formula": "<math display=\"block\"><mrow><mi>F</mi><mo>=</mo><mi>k</mi><mi>x</mi></mrow></math>",
    "focus": "Läs av förlängning från fjäderns ospända längd. Kontrollera att x anges i meter.",
    "challenge": "Hur ändras kraften om förlängningen fördubblas inom det elastiska området?",
    "answer": "Kraftens belopp fördubblas enligt F = kx.",
    "stages": [
      "Hitta fjäderns ospända läge.",
      "Bestäm förlängningen x.",
      "Använd F = kx och kontrollera enheterna."
    ]
  },
  "equilibrium": {
    "summary": "I jämvikt är kraftresultanten noll.",
    "explain": "På den hängande massan verkar tyngdkraften nedåt och fjäderkraften uppåt. I jämvikt är de lika stora.",
    "prior": "Kunna rita kraftpilar och använda Newtons första eller andra lag.",
    "topic": 0,
    "formula": "<math display=\"block\"><mrow><mi>F</mi><mo>=</mo><mi>k</mi><mi>x</mi><mo>,</mo><mspace width=\".3em\"/><mi>F</mi><mo>=</mo><mi>m</mi><mi>g</mi></mrow></math>",
    "focus": "Rita krafter på samma föremål. Jämvikt innebär lika stora krafter i motsatta riktningar.",
    "challenge": "Vad händer med jämviktsläget om massan ökar?",
    "answer": "Tyngdkraften blir större och fjädern behöver töjas mer för att kraftresultanten åter ska bli noll.",
    "stages": [
      "Markera tyngdkraftens riktning.",
      "Markera fjäderkraften.",
      "Sätt kraftbeloppen lika stora i jämvikt."
    ]
  },
  "energy": {
    "summary": "Fjäderenergin är arean under kraft–förlängningsgrafen.",
    "explain": "För en linjär fjäder är grafen en triangel. Arbetet och energin blir därför halva produkten av slutkraft och förlängning.",
    "prior": "Kunna beräkna arean av en triangel och skilja kraft från energi.",
    "topic": 2,
    "formula": "<math display=\"block\"><mrow><mi>E</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>k</mi><msup><mi>x</mi><mn>2</mn></msup></mrow></math>",
    "focus": "Kraft–förlängningsgrafens area har enheten joule och motsvarar arbetet på fjädern.",
    "challenge": "Varför är energin inte lika med F gånger x när kraften ökar från noll?",
    "answer": "Kraften är inte F under hela töjningen. Medelkraften är F/2, så arean blir Fx/2.",
    "stages": [
      "Rita ut grafens axlar.",
      "Identifiera området som en triangel.",
      "Beräkna arean och ange joule."
    ]
  },
  "harmonic": {
    "summary": "Vid harmonisk svängning pekar kraftresultanten mot jämviktsläget och ökar med utslaget.",
    "explain": "En linjär återförande kraft kan skrivas F = −kx. Minustecknet visar att kraften pekar mot jämviktsläget.",
    "prior": "Kunna skilja läge, hastighet och acceleration samt läsa en graf.",
    "topic": 0,
    "formula": "<math display=\"block\"><mrow><mi>F</mi><mo>=</mo><mo>−</mo><mi>k</mi><mi>x</mi></mrow></math>",
    "focus": "Jämviktsläget är x = 0. Kraft och acceleration pekar alltid tillbaka mot detta läge.",
    "challenge": "Vad är hastigheten och accelerationen i vändläget?",
    "answer": "Hastigheten är noll just i vändögonblicket. Accelerationen är ändå riktad mot jämviktsläget.",
    "stages": [
      "Hitta jämviktsläget i figuren.",
      "Jämför kraftens riktning med utslaget.",
      "Knyt kraftresultanten till accelerationen."
    ]
  },
  "harmonicGraph": {
    "summary": "En sinusgraf visar hur läget ändras regelbundet med tiden.",
    "explain": "Perioden är tiden mellan två likadana lägen med samma rörelseriktning. Amplituden är största avståndet från jämviktsläget.",
    "prior": "Kunna läsa av axlar, skala och period i en graf.",
    "topic": 0,
    "formula": "<math display=\"block\"><mrow><mi>f</mi><mo>=</mo><mfrac><mn>1</mn><mi>T</mi></mfrac></mrow></math>",
    "focus": "Läs av tidsskillnaden mellan två intilliggande toppar eller två intilliggande dalar.",
    "challenge": "Om amplituden blir dubbelt så stor, ändras perioden i den ideala modellen?",
    "answer": "Inte för en ideal harmonisk oscillator. Amplitud och period är oberoende i den linjära modellen.",
    "stages": [
      "Läs av grafens tidsaxel.",
      "Mät tiden mellan två likadana lägen.",
      "Ta inversen av perioden om du söker frekvens."
    ]
  },
  "spring": {
    "summary": "En ideal fjädermassa har perioden T = 2π√(m/k).",
    "explain": "Större massa ger större tröghet och längre period. En styvare fjäder ger starkare återförande kraft och kortare period.",
    "prior": "Kunna använda Newtons andra lag, fjäderkraft och samband mellan period och frekvens.",
    "topic": 2,
    "formula": "<math display=\"block\"><mrow><mi>T</mi><mo>=</mo><mn>2</mn><mi>π</mi><msqrt><mfrac><mi>m</mi><mi>k</mi></mfrac></msqrt></mrow></math>",
    "focus": "Kontrollera att massan anges i kilogram och fjäderkonstanten i N/m.",
    "challenge": "Vad händer med perioden om massan fyrdubblas?",
    "answer": "Perioden fördubblas eftersom den är proportionell mot √m.",
    "stages": [
      "Skriv periodformeln.",
      "Sätt in m och k i SI-enheter.",
      "Beräkna och kontrollera att svaret har enheten sekund."
    ]
  },
  "springSpeed": {
    "summary": "Farten är störst i jämviktsläget och noll i vändlägena.",
    "explain": "Under en ideal svängning växlar energi mellan fjäderenergi och rörelseenergi.",
    "prior": "Kunna skilja mellan amplitud, vändläge och jämviktsläge.",
    "topic": 1,
    "formula": "<math display=\"block\"><mrow><msub><mi>v</mi><mi>max</mi></msub><mo>=</mo><mi>A</mi><msqrt><mfrac><mi>k</mi><mi>m</mi></mfrac></msqrt></mrow></math>",
    "focus": "Markera jämviktsläget och vändlägena innan du resonerar om farten.",
    "challenge": "Var på banan är fjäderenergin störst?",
    "answer": "I vändlägena, där förlängningen från jämviktsläget är som störst.",
    "stages": [
      "Markera jämviktsläget.",
      "Markera vändlägena.",
      "Koppla fart till rörelseenergi."
    ]
  },
  "measure": {
    "summary": "Mät tiden för flera hela svängningar och dividera med antalet.",
    "explain": "Mätningen blir mindre känslig för reaktionstid när samma läge följs under flera perioder.",
    "prior": "Kunna räkna hela svängningar och mäta tid.",
    "topic": 0,
    "formula": "<math display=\"block\"><mrow><mi>T</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>t</mi></mrow><mi>N</mi></mfrac></mrow></math>",
    "focus": "Starta och stoppa vid samma läge och med samma rörelseriktning.",
    "challenge": "Varför minskar den relativa osäkerheten när fler perioder mäts?",
    "answer": "Reaktionstiden påverkar ungefär lika mycket men fördelas över fler perioder.",
    "stages": [
      "Notera antal perioder och total tid.",
      "Dividera tiden med antalet.",
      "Jämför upprepade mätningar."
    ]
  },
  "pendulum": {
    "summary": "En matematisk pendel vid liten vinkel har T = 2π√(ℓ/g).",
    "explain": "Tyngdkraftens tangentiella komponent drar massan tillbaka mot jämviktsläget.",
    "prior": "Kunna dela upp krafter i radiell och tangentiell riktning samt använda Newtons andra lag.",
    "topic": 2,
    "formula": "<math display=\"block\"><mrow><mi>T</mi><mo>=</mo><mn>2</mn><mi>π</mi><msqrt><mfrac><mi>ℓ</mi><mi>g</mi></mfrac></msqrt></mrow></math>",
    "focus": "Längden mäts från upphängningspunkten till massans centrum. Modellen kräver liten vinkel.",
    "challenge": "Om pendellängden fyrdubblas, hur ändras perioden?",
    "answer": "Perioden fördubblas eftersom den är proportionell mot √ℓ.",
    "stages": [
      "Identifiera längd och vinkel.",
      "Följ tyngdkraftens komponent längs banan.",
      "Jämför med harmonisk acceleration."
    ]
  },
  "physical": {
    "summary": "En fysisk pendel är en utsträckt kropp som svänger runt en axel.",
    "explain": "Kroppens massfördelning och avståndet till axeln påverkar trögheten.",
    "prior": "Kunna skilja en punktmassa i tråd från en kropp med utsträckt massfördelning.",
    "topic": null,
    "formula": "",
    "focus": "Peka ut upphängningsaxel och tyngdpunkt i figuren.",
    "challenge": "Varför räcker det inte att mäta hela stavens längd för att använda den matematiska pendelns formel?",
    "answer": "Staven har utsträckt massfördelning och svänger runt en axel. Alla delar bidrar med olika avstånd till axeln.",
    "stages": [
      "Hitta axeln.",
      "Hitta tyngdpunkten.",
      "Jämför med en punktmassa på en masslös tråd."
    ]
  },
  "resonance": {
    "summary": "Resonans ger effektiv energiöverföring när drivfrekvensen ligger nära egenfrekvensen.",
    "explain": "En drivning i gynnsam fas kan tillföra energi vid varje svängning. Dämpningen finns kvar och begränsar amplituden.",
    "prior": "Kunna skilja mellan fri svängning, yttre påverkan, period och frekvens.",
    "topic": 1,
    "formula": "<math display=\"block\"><mrow><msub><mi>f</mi><mi>driv</mi></msub><mo>≈</mo><msub><mi>f</mi><mn>0</mn></msub></mrow></math>",
    "focus": "Jämför drivfrekvens och egenfrekvens. Resonans betyder inte att dämpningen försvinner.",
    "challenge": "Varför kan en liten upprepad påverkan till slut ge en stor svängning?",
    "answer": "Om påverkan kommer i gynnsam fas tillför varje liten kraft energi till rörelsen. Dämpning begränsar amplituden.",
    "stages": [
      "Identifiera vad som driver systemet.",
      "Jämför drivfrekvens och egenfrekvens.",
      "Beskriv energiöverföring och dämpning."
    ]
  },
  "wave": {
    "summary": "Våghastighet, frekvens och våglängd hänger ihop genom v = fλ.",
    "explain": "Frekvensen anger svängningar per sekund och våglängden sträckan mellan likadana punkter på vågen.",
    "prior": "Kunna läsa frekvens i hertz, våglängd i meter och hastighet i m/s.",
    "topic": 0,
    "formula": "<math display=\"block\"><mrow><mi>v</mi><mo>=</mo><mi>f</mi><mi>λ</mi></mrow></math>",
    "focus": "Håll isär hur fort vågen rör sig och hur fort partiklarna svänger.",
    "challenge": "Om våghastigheten är konstant och frekvensen ökar, vad händer med våglängden?",
    "answer": "Våglängden minskar så att produkten fλ fortfarande är lika med våghastigheten.",
    "stages": [
      "Markera en hel våglängd.",
      "Identifiera frekvensen.",
      "Använd v = fλ."
    ]
  },
  "string": {
    "summary": "En sträng fixerad i båda ändar har n halva våglängder längs sin längd.",
    "explain": "Ändarna är noder. Resonans uppstår när strängens längd rymmer ett helt antal halva våglängder.",
    "prior": "Kunna känna igen noder och bukar i en vågfigur.",
    "topic": 1,
    "formula": "<math display=\"block\"><mrow><mi>L</mi><mo>=</mo><mi>n</mi><mfrac><mi>λ</mi><mn>2</mn></mfrac></mrow></math>",
    "focus": "Räkna antalet bukar; det anger svängningslägets ordning n.",
    "challenge": "Hur många bukar har den tredje harmoniska tonen på en fixerad sträng?",
    "answer": "Tre bukar, med noder vid båda ändarna.",
    "stages": [
      "Markera ändnoderna.",
      "Räkna bukarna.",
      "Skriv sambandet mellan L, n och λ."
    ]
  },
  "harmonics": {
    "summary": "Harmoniska toner motsvarar tillåtna svängningslägen.",
    "explain": "Övertonernas frekvenser beror på vilka våglängder som ryms och på randvillkoren.",
    "prior": "Kunna skilja grundton från högre harmoniska toner.",
    "topic": 2,
    "formula": "<math display=\"block\"><mrow><msub><mi>f</mi><mi>n</mi></msub><mo>=</mo><mi>n</mi><msub><mi>f</mi><mn>1</mn></msub></mrow></math>",
    "focus": "Jämför grundtonens mönster med det högre svängningsläget.",
    "challenge": "Vad händer med strängens frekvens om antalet bukar fördubblas?",
    "answer": "Frekvensen fördubblas om våghastighet och stränglängd är oförändrade.",
    "stages": [
      "Identifiera grundtonen.",
      "Räkna svängningslägets ordning.",
      "Koppla ordningen till frekvensen."
    ]
  },
  "pipeOpen": {
    "summary": "I en öppen pipa finns en förskjutningsbuk vid varje öppen ände.",
    "explain": "Grundtonen i en pipa som är öppen i båda ändar har en halv våglängd i pipans längd.",
    "prior": "Kunna läsa av våglängd, frekvens och ljudhastighet.",
    "topic": 0,
    "formula": "<math display=\"block\"><mrow><mi>L</mi><mo>=</mo><mfrac><mi>λ</mi><mn>2</mn></mfrac></mrow></math>",
    "focus": "Förskjutningsbuken ska ligga vid den öppna änden, inne i pipaöppningen.",
    "challenge": "Vad är våglängden för grundtonen i en öppen pipa med längden L?",
    "answer": "λ = 2L.",
    "stages": [
      "Hitta öppna ändar.",
      "Placera förskjutningsbuk vid varje öppning.",
      "Räkna våglängdsdelar mellan ändarna."
    ]
  },
  "pipeClosed": {
    "summary": "I en pipa med ena änden stängd finns nod vid den stängda änden och buk vid den öppna.",
    "explain": "Grundtonen rymmer en fjärdedels våglängd mellan nod och buk. Endast udda harmoniska toner ryms.",
    "prior": "Kunna skilja förskjutningsnod från förskjutningsbuk.",
    "topic": 1,
    "formula": "<math display=\"block\"><mrow><mi>L</mi><mo>=</mo><mfrac><mi>λ</mi><mn>4</mn></mfrac></mrow></math>",
    "focus": "Placera noden vid den stängda änden och buken precis vid den öppna änden.",
    "challenge": "Varför saknar en pipa stängd i ena änden jämna harmoniska toner?",
    "answer": "Randvillkoren nod–buk tillåter endast udda antal kvarts våglängder.",
    "stages": [
      "Markera den stängda änden som nod.",
      "Markera den öppna änden som buk.",
      "Bestäm hur många kvarts våglängder som ryms."
    ]
  },
  "pipeCompare": {
    "summary": "Pipans öppna och stängda ändar bestämmer vågmönstret: öppen ände är förskjutningsbuk, stängd ände är förskjutningsnod.",
    "explain": "Vid en öppen ände finns en förskjutningsbuk mitt i mynningen, inne mellan rörväggarna; vid en stängd ände är förskjutningen noll och där finns en nod. Öppen–öppen och stängd–stängd pipa rymmer helt antal halva våglängder. En halvöppen pipa rymmer udda antal kvarts våglängder.",
    "prior": "Kunna skilja förskjutningsnod och förskjutningsbuk samt använda v = fλ.",
    "topic": 1,
    "formula": "<math display=\"block\"><mrow><mi>öppen–öppen</mi><mo>:</mo><mi>L</mi><mo>=</mo><mi>n</mi><mfrac><mi>λ</mi><mn>2</mn></mfrac></mrow></math><math display=\"block\"><mrow><mi>halvöppen</mi><mo>:</mo><mi>L</mi><mo>=</mo><mfrac><mrow><mo>(</mo><mn>2</mn><mi>n</mi><mo>−</mo><mn>1</mn><mo>)</mo><mi>λ</mi></mrow><mn>4</mn></mfrac></mrow></math>",
    "focus": "Vid öppen ände ligger förskjutningsbuken mitt i öppningen, mellan rörväggarna. Den ska inte ritas utanför pipan. Vid stängd ände finns en nod.",
    "challenge": "Varför saknar en halvöppen pipa jämna harmoniska övertoner?",
    "answer": "Nod vid den stängda änden och buk vid den öppna änden kräver udda antal kvarts våglängder i pipan.",
    "stages": [
      "Markera vilken ände som är öppen respektive stängd.",
      "Placera förskjutningsbuk mitt i öppningen och nod vid väggen.",
      "Räkna vilka kvarts- eller halva våglängder som ryms."
    ]
  },
  "refraction": {
    "summary": "Vid en gräns mellan medier ändras vågens hastighet och våglängd, men frekvensen består.",
    "explain": "Vinklar mäts från normalen. Huygens konstruktion jämför sträckorna v₁Δt och v₂Δt under samma tid och ger brytningslagen.",
    "prior": "Kunna använda v = fλ och skilja vågfront från utbredningsriktning.",
    "topic": 0,
    "formula": "<math display=\"block\"><mrow><mfrac><mrow><mi>sin</mi><msub><mi>α</mi><mn>1</mn></msub></mrow><mrow><mi>sin</mi><msub><mi>α</mi><mn>2</mn></msub></mrow></mfrac><mo>=</mo><mfrac><msub><mi>v</mi><mn>1</mn></msub><msub><mi>v</mi><mn>2</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>λ</mi><mn>1</mn></msub><msub><mi>λ</mi><mn>2</mn></msub></mfrac></mrow></math>",
    "focus": "Mät vinklar från normalen. Frekvensen är samma på båda sidor av gränsen.",
    "challenge": "Varför böjs vågen mot normalen när våghastigheten minskar?",
    "answer": "Vågfrontens ena del hinner kortare sträcka under samma tid; den nya vågfronten vrids mot normalen.",
    "stages": [
      "Markera normalen och båda vinklarna.",
      "Skriv vilka hastigheter eller våglängder som hör ihop.",
      "Lös ut den sökta storheten och ange enheten."
    ]
  },
  "interference": {
    "summary": "För två samfasiga vågkällor avgör vägskillnaden om bidragen möts i fas eller motfas.",
    "explain": "En hel våglängds vägskillnad ger samma fas. En udda halv våglängds vägskillnad ger motsatt fas.",
    "prior": "Kunna känna igen vågtopp, vågdal, våglängd och två vägar till samma punkt.",
    "topic": 0,
    "formula": "<math display=\"block\"><mrow><mi>Δ</mi><mi>s</mi><mo>=</mo><mi>k</mi><mi>λ</mi><mspace width=\".3em\"/><mtext>maximum</mtext></mrow></math><math display=\"block\"><mrow><mi>Δ</mi><mi>s</mi><mo>=</mo><mrow><mo>(</mo><mi>k</mi><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>)</mo></mrow><mi>λ</mi><mspace width=\".3em\"/><mtext>nod</mtext></mrow></math>",
    "focus": "Fullständig utsläckning kräver lika stora vågbidrag och motsatt fas.",
    "challenge": "Varför kan en punkt ha svagt utslag trots att båda vågorna var för sig är starka?",
    "answer": "Om bidragen når punkten i motfas tar deras förskjutningar ut varandra.",
    "stages": [
      "Mät båda vägarna till samma punkt.",
      "Beräkna vägskillnaden som positivt avstånd.",
      "Jämför vägskillnaden med våglängden."
    ]
  },
  "superposition": {
    "summary": "Två vågor ger ett gemensamt utslag i varje punkt och vid varje tidpunkt.",
    "explain": "Addera bidragen med tecken. En lika stor topp och dal ger noll just då. Om vågorna har samma frekvens, motsatt fas och lika stor amplitud vid punkten blir summan noll hela tiden. Vid en tillfällig nollpassage kan punkten däremot svänga igen.",
    "prior": "Kunna skilja utslag från amplitud och känna igen topp och dal.",
    "topic": 1,
    "formula": "<math display=\"block\"><mrow><mi>y</mi><mo>=</mo><msub><mi>y</mi><mn>1</mn></msub><mo>+</mo><msub><mi>y</mi><mn>2</mn></msub></mrow></math>",
    "focus": "Följ samma punkt över tid, och jämför lika stora respektive olika stora bidrag.",
    "challenge": "Hur kan summan bli noll vid en tidpunkt i en punkt där amplituden ändå är stor?",
    "answer": "Båda vågorna kan samtidigt passera jämviktsläget. För att avgöra om punkten är en nod behöver du följa summan under hela perioden.",
    "stages": [
      "Identifiera utslaget från vardera vågen.",
      "Addera utslagen med tecken vid samma tidpunkt.",
      "Kontrollera om summan är noll under hela perioden."
    ]
  },
  "pathPhase": {
    "summary": "Vägskillnaden är skillnaden mellan två färdvägars längd. Den extra gångtiden bestämmer fasförskjutningen från samfasiga källor.",
    "explain": "En kopia av den längre vägen kan vridas kring observationspunkten utan att ändra längden. Då är överskottet vägskillnaden. Dividera extra gångtid med perioden: Δt/T = Δs/λ. En hel extra våglängd ger samma fas, en halv ger motfas.",
    "prior": "Kunna använda v=fλ, T=1/f och vid behov Pythagoras sats.",
    "topic": 0,
    "formula": "<math display=\"block\"><mrow><mi>Δ</mi><mi>s</mi><mo>=</mo><mo>|</mo><msub><mi>s</mi><mn>2</mn></msub><mo>−</mo><msub><mi>s</mi><mn>1</mn></msub><mo>|</mo></mrow></math><math display=\"block\"><mrow><mi>Δ</mi><mi>φ</mi><mo>=</mo><mn>2</mn><mi>π</mi><mfrac><mrow><mi>Δ</mi><mi>s</mi></mrow><mi>λ</mi></mfrac></mrow></math>",
    "focus": "Rita vägarna till samma punkt; vägskillnaden är överskottet vid längdjämförelsen.",
    "challenge": "Hur förändras fasrelationen om vägskillnaden är konstant men våglängden fördubblas?",
    "answer": "Kvoten mellan vägskillnad och våglängd halveras. Därmed halveras också fasförskjutningen. Ett helt varv kan till exempel bli ett halvt varv.",
    "stages": [
      "Beräkna eller avläs de båda sträckorna till samma punkt.",
      "Beräkna vägskillnaden och jämför den med våglängden.",
      "Tolka fasen; om frekvensen söks, bestäm först våglängden och använd v=fλ."
    ]
  },
  "waveReview": {
    "summary": "Vågsambandet, brytningslagen och vägskillnad ger olika sätt att analysera mekaniska vågor.",
    "explain": "Skriv ut vad som är känt och vad som söks innan du väljer samband. Kontrollera enheten och tolkningen av svaret.",
    "prior": "Kunna använda v = fλ och känna igen nod och maximum.",
    "topic": 0,
    "formula": "<math display=\"block\"><mrow><mi>v</mi><mo>=</mo><mi>f</mi><mi>λ</mi></mrow></math>",
    "focus": "Håll isär vågens utbredningshastighet och partiklarnas svängningsrörelse.",
    "challenge": "Hur märker du att ett svar är orimligt innan du lämnar in det?",
    "answer": "Jämför storlek och enhet med sambandet och med vad som ändrades i situationen.",
    "stages": [
      "Skriv kända storheter och sökt storhet.",
      "Välj ett samband som kopplar dem.",
      "Sätt in värden, ange enhet och tolka resultatet."
    ]
  }
};

const J15Slides = {
  "hookes-law": [
    {
      "title": "Hookes lag",
      "model": "hooke",
      "practiceTopic": 0,
      "focus": "Återkalla vad proportionalitet betyder och hitta kraftens riktning.",
      "protected": false
    },
    {
      "title": "När börjar gummibandet dra?",
      "model": "hooke",
      "practiceTopic": 0,
      "focus": "Undersök från vilket utslag gummibandet börjar ge en tydlig kraft.",
      "protected": false
    },
    {
      "title": "Demo – lägg till en vikt",
      "model": "hooke",
      "practiceTopic": 0,
      "focus": "Förutsäg vad som händer med kraften när en vikt läggs till.",
      "protected": false
    },
    {
      "title": "Fjäderkraft, tyngd och jämvikt",
      "model": "hooke",
      "practiceTopic": 1,
      "focus": "Rita fjäderkraft och tyngd i jämviktsläget och jämför beloppen.",
      "protected": false
    },
    {
      "title": "Energin är arean under grafen",
      "model": "energy",
      "practiceTopic": 2,
      "focus": "Kraft–förlängningsgrafens area motsvarar arbete och lagrad energi.",
      "protected": false
    },
    {
      "title": "Socrative – hur mycket töjs fjädern?",
      "model": "hooke",
      "practiceTopic": 1,
      "focus": "Lös den nya övningen med Hookes lag och kontrollera enheterna.",
      "protected": false
    },
    {
      "title": "Arbeta vidare i boken",
      "model": "hooke",
      "practiceTopic": 0,
      "focus": "Använd Jafla för begrepp och förkunskaper; lös bokens uppgifter själv.",
      "protected": true
    },
    {
      "title": "Vad tar du med dig?",
      "model": "hooke",
      "practiceTopic": 0,
      "focus": "Återge sambandet mellan kraft och förlängning och villkoren för det.",
      "protected": true
    }
  ],
  "harmonic-intro": [
    {
      "title": "Harmoniska svängningar – introduktion",
      "model": "harmonic",
      "practiceTopic": 0,
      "focus": "Förutsäg hur kraftresultanten beror på avståndet till jämviktsläget.",
      "protected": false
    },
    {
      "title": "Demo – vad är en hel svängning?",
      "model": "harmonic",
      "practiceTopic": 0,
      "focus": "Beskriv vad som räknas som en hel svängning.",
      "protected": false
    },
    {
      "title": "Kraftresultanten pekar mot jämviktsläget",
      "model": "harmonic",
      "practiceTopic": 0,
      "focus": "Leta efter en kraft som blir större när utslaget ökar.",
      "protected": false
    },
    {
      "title": "Läs av rörelsen i en sinusgraf",
      "model": "harmonicGraph",
      "practiceTopic": 0,
      "focus": "Läs av läge, hastighet och period i grafen.",
      "protected": false
    },
    {
      "title": "Vad bestämmer perioden?",
      "model": "spring",
      "practiceTopic": 2,
      "focus": "Jämför hur massa och fjäderkonstant påverkar perioden.",
      "protected": false
    },
    {
      "title": "Socrative – från graf till fjäderkonstant",
      "model": "spring",
      "practiceTopic": 2,
      "focus": "Pröva en ny uppgift med egna värden.",
      "protected": false
    },
    {
      "title": "Energin växlar under svängningen",
      "model": "energy",
      "practiceTopic": 0,
      "focus": "Jämför energi i vändläget och jämviktsläget.",
      "protected": false
    },
    {
      "title": "Arbeta vidare i boken",
      "model": "harmonic",
      "practiceTopic": 0,
      "focus": "Använd Jafla för begrepp och förkunskaper; lös bokens uppgifter själv.",
      "protected": true
    },
    {
      "title": "Vad tar du med dig?",
      "model": "harmonic",
      "practiceTopic": 0,
      "focus": "Förklara återförande kraft, period och energiväxling.",
      "protected": true
    }
  ],
  "harmonic-continued": [
    {
      "title": "Harmoniska svängningar fortsätter",
      "model": "spring",
      "practiceTopic": 0,
      "focus": "Förutsäg vad som händer med perioden när massan ändras.",
      "protected": false
    },
    {
      "title": "Fjäderoscillatorn: period och fart",
      "model": "springSpeed",
      "practiceTopic": 1,
      "focus": "Skilj mellan vändläge och jämviktsläge.",
      "protected": false
    },
    {
      "title": "Från svängningar till periodmätning",
      "model": "measure",
      "practiceTopic": 3,
      "focus": "Mät flera hela perioder och dividera tiden med antalet.",
      "protected": false
    },
    {
      "title": "Matematisk pendel: dra nedåt längs bågen",
      "model": "pendulum",
      "practiceTopic": 2,
      "focus": "Tyngdkraftens tangentiella komponent återför massan mot jämviktsläget.",
      "protected": false
    },
    {
      "title": "Varför gäller pendelns periodformel?",
      "model": "pendulum",
      "practiceTopic": 2,
      "focus": "Följ approximationen sin θ ≈ θ och koppla till återförande acceleration.",
      "protected": false
    },
    {
      "title": "Räkna med matematisk pendel",
      "model": "pendulum",
      "practiceTopic": 2,
      "focus": "Mät längden till massans centrum och kontrollera småvinkelvillkoret.",
      "protected": false
    },
    {
      "title": "Prova hur längden ändrar perioden",
      "model": "pendulum",
      "practiceTopic": 2,
      "focus": "Förutsäg periodens ändring innan du använder reglaget.",
      "protected": false
    },
    {
      "title": "Energi och verkliga pendlar",
      "model": "energy",
      "practiceTopic": 1,
      "focus": "Jämför energi i vändläge och jämviktsläge.",
      "protected": false
    },
    {
      "title": "Arbeta vidare i boken",
      "model": "pendulum",
      "practiceTopic": 2,
      "focus": "Använd Jafla för modellval; lös bokens uppgifter själv.",
      "protected": true
    },
    {
      "title": "Vad tar du med dig?",
      "model": "pendulum",
      "practiceTopic": 2,
      "focus": "Förklara periodmodellerna och energins växling.",
      "protected": true
    }
  ],
  "pendulum-resonance": [
    {
      "title": "Pendlar och resonans",
      "model": "pendulum",
      "practiceTopic": 2,
      "focus": "Återkalla sambandet mellan pendellängd och period innan formeln visas.",
      "protected": false
    },
    {
      "title": "Stämgafflar: en liten vibration kan ge utslag",
      "model": "resonance",
      "practiceTopic": 1,
      "focus": "Förutsäg vad som händer med den andra gaffeln när den första dämpas.",
      "protected": false
    },
    {
      "title": "Tacoma Narrows: beskriv innan ni förklarar",
      "model": "resonance",
      "practiceTopic": 1,
      "focus": "Beskriv den observerade rörelsen och pröva resonans som förklaring.",
      "protected": false
    },
    {
      "title": "Egenfrekvens, tvångssvängning och resonans",
      "model": "resonance",
      "practiceTopic": 1,
      "focus": "Koppla egenfrekvens, drivfrekvens, energiöverföring och dämpning.",
      "protected": false
    },
    {
      "title": "Prova drivfrekvensen",
      "model": "resonance",
      "practiceTopic": 1,
      "focus": "Förutsäg när systemet tar upp energi effektivast och jämför dämpning.",
      "protected": false
    },
    {
      "title": "Pendelns period beror på längden",
      "model": "pendulum",
      "practiceTopic": 0,
      "focus": "Använd småvinkelmodellen och förutsäg hur längden ändrar perioden.",
      "protected": false
    },
    {
      "title": "Hur ofta ska gungan knuffas?",
      "model": "pendulum",
      "practiceTopic": 0,
      "focus": "Beräkna periodtiden och jämför knuffar efter flera hela perioder.",
      "protected": false
    },
    {
      "title": "En arm är en fysisk pendel",
      "model": "physical",
      "practiceTopic": 2,
      "focus": "Jämför en utsträckt kropp med en matematisk pendelmodell.",
      "protected": false
    },
    {
      "title": "Arbeta vidare i boken",
      "model": "physical",
      "practiceTopic": null,
      "focus": "Jafla tränar begrepp; gör uppgift 164–169 själv i den nya boken.",
      "protected": true
    },
    {
      "title": "Vad tar du med dig?",
      "model": "resonance",
      "practiceTopic": 1,
      "focus": "Återge resonansvillkoret, pendelmodellen och skillnaden mellan pendlarna.",
      "protected": true
    }
  ],
  "string-standing-wave": [
    {
      "title": "Vågrörelser och stående våg i sträng",
      "model": "wave",
      "practiceTopic": 0,
      "focus": "Förutsäg hur våglängden ändras om frekvensen ökar medan hastigheten är konstant.",
      "protected": false
    },
    {
      "title": "När en puls reflekteras",
      "model": "wave",
      "practiceTopic": 0,
      "focus": "Följ vad som händer med en puls när den reflekteras vid en fixerad ände.",
      "protected": false
    },
    {
      "title": "Noder och bukar på en fixerad sträng",
      "model": "string",
      "practiceTopic": 1,
      "focus": "Markera noderna vid ändarna och räkna hur många halva våglängder som ryms.",
      "protected": false
    },
    {
      "title": "Vilka våglängder får plats?",
      "model": "string",
      "practiceTopic": 1,
      "focus": "Räkna noder och bukar för att bestämma svängningsordningen. Använd sedan randvillkoret för att hitta våglängd och frekvens.",
      "protected": false
    },
    {
      "title": "Lyssna på grundton och övertoner",
      "model": "harmonics",
      "practiceTopic": 1,
      "focus": "Skilj grundton från överton genom hur många bukar som syns.",
      "protected": false
    },
    {
      "title": "Räkna ut våglängd och frekvens",
      "model": "wave",
      "practiceTopic": 0,
      "focus": "Koppla våglängd och frekvens till vågens hastighet.",
      "protected": false
    },
    {
      "title": "Arbeta vidare i boken",
      "model": "string",
      "practiceTopic": 1,
      "focus": "Använd Jafla för begrepp och förkunskaper; lös bokens uppgifter själv.",
      "protected": true
    },
    {
      "title": "Vad tar du med dig?",
      "model": "string",
      "practiceTopic": 1,
      "focus": "Återge villkoret för en stående våg på en fixerad sträng.",
      "protected": true
    }
  ],
  "pipe-standing-wave": [
    {
      "title": "Ljudvågor och stående våg i pipa",
      "model": "wave",
      "practiceTopic": 0,
      "focus": "Förutsäg vad som kan röra sig vid en öppen respektive stängd ände.",
      "protected": false
    },
    {
      "title": "Ljudvågen rör sig genom luften",
      "model": "wave",
      "practiceTopic": 0,
      "focus": "Skilj luftpartiklarnas svängning från ljudvågens utbredning.",
      "protected": false
    },
    {
      "title": "Pipans ändar bestämmer vågmönstret",
      "model": "pipeCompare",
      "practiceTopic": 1,
      "focus": "Vid den öppna änden ligger förskjutningsbuken mitt i mynningen, inne mellan rörväggarna. Vid en stängd ände finns en nod.",
      "protected": false
    },
    {
      "title": "Tillåtna resonansfrekvenser",
      "model": "pipeCompare",
      "practiceTopic": 1,
      "focus": "Öppen–öppen rymmer helt antal halva våglängder; halvöppen rymmer udda antal kvarts våglängder.",
      "protected": false
    },
    {
      "title": "Lyssna på toner i en pipa",
      "model": "pipeOpen",
      "practiceTopic": 2,
      "focus": "Lyssna efter hur övertonerna beror på pipans ändvillkor.",
      "protected": false
    },
    {
      "title": "Beräkna grundtonen",
      "model": "pipeCompare",
      "practiceTopic": 1,
      "focus": "Jämför grundtonen i öppen–öppen med halvöppen pipa. Buken ligger inne i den öppna mynningen.",
      "protected": false
    },
    {
      "title": "Arbeta vidare i boken",
      "model": "pipeCompare",
      "practiceTopic": 0,
      "focus": "Använd Jafla för begrepp och förkunskaper; lös bokens uppgifter själv.",
      "protected": true
    },
    {
      "title": "Vad tar du med dig?",
      "model": "pipeCompare",
      "practiceTopic": 0,
      "focus": "Återge sambandet mellan ändvillkor, vågmönster och frekvens.",
      "protected": true
    }
  ],
  "refraction-huygens": [
    {"title":"Ljud, brytningslagen och Huygens princip","model":"refraction","practiceTopic":0,"focus":"Återkalla vågsambandet och förutsäg vad som ändras när vågen byter medium.","protected":false},
    {"title":"Ljud och hörsel: orientera dig i boken","model":"wave","practiceTopic":1,"focus":"Hitta ett exempel på ljud och formulera en fråga om sidorna i boken.","protected":false},
    {"title":"En öppning sprider vågfronten","model":"refraction","practiceTopic":2,"focus":"Koppla öppningens bredd till våglängden och förutsäg hur vågfronten sprids.","protected":false},
    {"title":"Brytningslagen","model":"refraction","practiceTopic":0,"focus":"Mät vinklar från normalen och koppla hastigheterna i de två medierna.","protected":false},
    {"title":"Räkna ut hastigheten i grunt vatten","model":"refraction","practiceTopic":1,"focus":"Använd period, våglängd och vinklar för att hitta hastigheten i medium två.","protected":false},
    {"title":"Se vågor brytas och spridas","model":"refraction","practiceTopic":2,"focus":"Förutsäg riktningen innan du öppnar demonstrationen och jämför vågfronterna.","protected":false},
    {"title":"Arbeta vidare i boken","model":"refraction","practiceTopic":0,"focus":"Träna begrepp och modeller i Jafla; lös uppgift 240–242 själv i boken.","protected":true},
    {"title":"Vad tar du med dig?","model":"refraction","practiceTopic":0,"focus":"Återge hur hastighet, våglängd, brytning och Huygens princip hänger ihop.","protected":true}
  ],
  "wave-interference": [
    {"title":"Vågor och interferens","model":"interference","practiceTopic":0,"focus":"Koppla Huygens princip och vågsambandet till frågan om en boj kan ligga stilla.","protected":false},
    {"title":"En punkt, två bidrag","model":"superposition","practiceTopic":1,"focus":"Addera utslag med tecken vid samma ögonblick och jämför lika och olika amplitud.","protected":false},
    {"title":"Extra väg ger en fördröjning","model":"pathPhase","practiceTopic":0,"focus":"Utgå från gångtid och period, dividera dem och koppla en extra väg till fas.","protected":false},
    {"title":"Punkt A: två vägar till samma punkt","model":"pathPhase","practiceTopic":0,"focus":"Jämför sträckorna med en jämförande kopia, dividera vägskillnaden med våglängden och avgör fasen.","protected":false},
    {"title":"Punkt B: två vägar till samma punkt","model":"pathPhase","practiceTopic":0,"focus":"Jämför sträckorna med en jämförande kopia, dividera vägskillnaden med våglängden och avgör fasen.","protected":false},
    {"title":"Från vågfronter till nodlinjer","model":"interference","practiceTopic":1,"focus":"Följ toppar och dalar, jämför den lika långa mittlinjen med nodlinjernas konstanta vägskillnad.","protected":false},
    {"title":"Vägskillnader som ger samma effekt","model":"pathPhase","practiceTopic":1,"focus":"Knyt heltal och udda halva våglängder till fasrelationen, även om källorna startar i motfas.","protected":false},
    {"title":"Nod eller noll just nu?","model":"superposition","practiceTopic":1,"focus":"Skilj ett tillfälligt nollutslag från en bestående nod och förklara varför amplituderna måste vara lika.","protected":false},
    {"title":"Bestäm våglängden vid första noden","model":"interference","practiceTopic":2,"focus":"Använd första nodens vägskillnad för att bestämma våglängden från kända sträckor.","protected":false},
    {"title":"Från två högtalare till ljudets frekvens","model":"pathPhase","practiceTopic":3,"focus":"Beräkna två väglängder med Pythagoras, identifiera första maximum och använd vågsambandet för frekvens.","protected":false},
    {"title":"Se interferens i vågtanken","model":"interference","practiceTopic":1,"focus":"Förutsäg mönstret och jämför med demon, en faktor i taget.","protected":false},
    {"title":"Pröva själv","model":"pathPhase","practiceTopic":0,"focus":"Förklara och kontrollera egna vägskillnadsberäkningar samt förändringen när våglängden ändras.","protected":false},
    {"title":"Arbeta vidare i boken","model":"interference","practiceTopic":3,"focus":"Träna resonemang och beräkning i Jafla och arbeta självständigt med uppgift 244–247 i boken.","protected":true},
    {"title":"Vad tar du med dig?","model":"interference","practiceTopic":2,"focus":"Förklara superposition, vägskillnad och bestående noder, och kombinera interferens med vågsambandet.","protected":true}
  ],
  "wave-review": [
    {"title":"Vågor och återkoppling på veckokollen","model":"waveReview","practiceTopic":0,"focus":"Återkalla vägskillnad och fas från interferenslektionen innan du öppnar återblicken.","protected":false},
    {"title":"Samma våg har samma frekvens vid gränsen","model":"refraction","practiceTopic":0,"focus":"Förutsäg vad som händer med våglängden när våghastigheten ändras.","protected":false},
    {"title":"Räkna våghastigheten efter gränsen","model":"refraction","practiceTopic":1,"focus":"Välj brytningslag och vågsamband, sätt in SI-enheter och tolka resultatet.","protected":false},
    {"title":"Så tolkar ni interferens","model":"interference","practiceTopic":1,"focus":"Jämför vägskillnaden med våglängden för att skilja maximum från nod.","protected":false},
    {"title":"Räkna ut våglängden vid första noden","model":"interference","practiceTopic":2,"focus":"Använd vägskillnaden vid första noden och lös ut våglängden.","protected":false},
    {"title":"Arbeta vidare i boken","model":"waveReview","practiceTopic":0,"focus":"Återbesök uppgift 240–242 och 244–247 i boken och redovisa metodstegen.","protected":true},
    {"title":"Vad tar du med dig?","model":"waveReview","practiceTopic":2,"focus":"Sammanfatta vågsamband, interferensvillkor och kontroll av beräkningar.","protected":true}
  ]
};
