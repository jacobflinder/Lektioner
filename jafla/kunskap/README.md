# Jafla kunskapsbibliotek – pilot
- catalog.json: metadata från befintligt tekniskt lektionsregister och fem offentliga kursplaneringar. Inga provlösningar, boksidor, uppgiftsbanker, Socrative-frågor, interna kommentarer, elevnamn, lärararkiv eller fullständiga planeringsblock. Planering: uttryckligt datum/vecka och rubrik; Ma4:s vecka saknar år om det inte är uttryckligt daterat. Datum får inte rekonstrueras från osäkra veckor. Uppgiftsnummer får inte hämtas ur godtyckliga block.
- Katalogen länkar till registret, utom bedömningsrelaterade adresser som spärras konservativt även om de är publicerade. Alla poster är metadata, inte godkänd AI-källa. Rubriker från planeringen prioriteras; filnamn som används som sökord markeras. Detta är inte en ny fullständig inventering av alla befintliga/nya lektioner eller deras innehåll.
- knowledge.json: källbundna metodsammandrag från inspekterade publicerade lektioner, källblob och läge. De är pilotkort, inte certifiering av originaltrogen hela lektionen. Inga nya lösningar ur en bedömning. Kortens synliga råa symboltext är ett tekniskt lärargränssnitt, inte slutlig MathML-elevrendering. Lärarens godkännande krävs före AI-bruk.
- search.mjs: lokal textsökning, kursfilter, källlänkar, exakt datumfråga och separat grounding-filter. Katalogtitlar är aldrig matematiskt belägg. Saknat belägg -> länka, inte hitta på. Inga externa sökanrop. grounding() returnerar inget utan en separat uttrycklig lista av godkända kort-ID; servern ska själv välja denna lista.
- build-catalog.mjs: deterministisk metadataextraktion av explicit källista; verifierar att länkade filer finns, att metadata inte föråldrats och att kortens källor har oförändrad Git-blob. Uppdatera med --write och granska diff. Vid ändrad kortkälla: omgranska kortet och uppdatera hash manuellt, inte automatiskt. Ingen automatisk indexering av repo eller bokens material.
- Utbyggnad: bedöm rättigheter och granska elevsynligt innehåll lektionsvis, explicit godkänn exakt källa/avsnitt/hash och skapa fler kort. Inkludera relevanta formler, härledningar, metodkedjor och representationer, inte skyddade bedömningsuppgifter. Metadata över fem kurser är inte samma sak som ett komplett innehållsbibliotek.
- AI-server återstår. Detta är en lärare-pilot utan kostnad och utan elevlansering. Nästa: godkänd källmatris, testfrågor, säkert backend, SymPy-koppling, kamera och riktiga modelltester.

- Integralpilot: alla tolv lektionsbilder har en uttrycklig kortkoppling. Matematiska fragment för valda genomarbetade undervisningsexempel och motiveringar är byteexakta MathML-utdrag från den publicerade lektionen, inte egna omräkningar eller provfacit. Lösningskedjor är stängda före aktivt klick i testvyn. Den faktiska interaktiva figuren finns kvar i källlektionen. Källa och placering ingår i varje kort. Hela övriga kursernas ämnesinnehåll återstår att källgranska och godkänna.

## Sampublicering från 2026-12-13
Se [PUBLICERING.md](PUBLICERING.md). Jafla publication sync körs vid kurs-, planerings- och registerändringar. Genererad katalog, ämneskort, versionsbunden granskning och eventuella återkallade godkännanden ska följa samma PR. Äldre ämnesinnehåll backfylls separat. Ingen AI-anslutning eller automatisk innehållsgodkännande.

## Integralområdet – påfyllning 2026-12-13
Fem ytterligare genomgångar kartlagda i knowledge.json/integralBackfill. Ämneskort omfattar begrepp, regler, källans utvalda räkneexempel och bevis samt bokhänvisningar. Äldre dynamiska formelattribut sparas exakt i sourceFormulae (för AI-källstöd, inte färdig elevrendering). Skyddade/externa Socrative-uppgifter och individuella utcheckningsuppgifter importeras inte. Vissa repetitionsbilder hänvisas till motsvarande metodkort, inte alla exempel dubblerade. Ingen ny originalgranskning eller lärargodkännande. Hela övriga kursernas ämnesinnehåll återstår.

## Fullbibliotek: maskinell förberedelse inför ämnesgranskning
Kör .github/workflows/jafla-corpus-review.yml för att öppna samtliga registrerade icke-bedömningslektioner i Chromium, även JS-renderade Fy1/Fy2. Körs utan extern nätåtkomst för webbsidorna och utan AI. Fem separata granskningsartefakter innehåller ordnade elevtext-/MathML-fragment, källformler, figurreferenser, källfingeravtryck och luckrapporter. Artefakterna är tillfälliga granskningskandidater, inte material för AI eller GitHub Pages. Lärarnoteringar och identifierade bedömningsbilder spärras, men automatiken kan inte garantera fullständig sekretess, originaltrohet eller rättigheter. Granska samtliga kandidater före import till knowledge.json; behåll endast rättighets- och ämnesgranskat elevmaterial. Inga nya godkännanden skapas. Interaktiva figurer länkas till källan; alla reglagelägen är inte extraherade. Om sidan är ofullständigt renderad ska det rapporteras, inte gissas.

### Interaktiva verkstäder
Enhetscirkeln i Ma4 och grundton/övertoner i Fy2 har egna uttagsregler. Enhetscirkelns förståelsesteg och förklarande studiestöd tas med, men träningsbank och snabbkoll inte. Dynamiska triangellösningar täcks dessutom av separat källkontrollerat pilotkort från understand.js. Tonmodellen läses från undervisningsytan och förklaringsdelen; canvas beskrivs via källans etiketter och länkas till modellen. De sex nya korten är ännu inte lärargodkända. Importkontrollen kräver nu ett kandidatresultat och inga rapporterade renderingsfel för varje registrerad lektion. Detta är inte ett bevis på att alla dynamiska tillstånd eller allt ämnesinnehåll extraherats.

## Granskning av helimport 2026-12-13
Första helimportens fem artefakter kontrollerades: 218 lektioner, 1 953 kandidatavsnitt och 15 143 matematiska uttryck. Strukturgranskningen hittade två ofullständiga msup-uttryck och tre tomma matematikfragment i kärnfysiken, orsakade av att nuklidnotationens mmultiscripts/mprescripts/none inte fanns i tillåtna taggar. Dessutom hade slutkontroller med rubriken "Stäm av lektionsmålen" passerat filtret; vissa avsnitt återgav identifierade bokuppgifter. Importen har ändrats: bevara nuklidnotation; stoppa okända matematiktaggar, felaktig aritet, tom matematik eller förändrad text; sätt hela berörda bilden i karantän i stället för att lämna en trasig lösningskedja. Vidare filtreras de nya kontrollrubrikerna och uttryckligt identifierade bokuppgiftsgenomgångar. Varje bortsorterad bild har kvar en källposition. Detta är en konservativ maskinell screening, inte komplett rättighets- eller ämnesgranskning. Granskningsartefakter får inte ges till AI. Approvals.json förblir tom.

### Fy1 kapitel 2 – ämneskort
Fyra källbundna lektioner: SI-systemet, densitet, mätnoggrannhet, storheter och enheter. 17 nya metodkort, med exempel på enhetsomvandling, full densitetsintervallberäkning, modellval och laborations-/lösningsmetod. Renderade kandidatbilder och JS-källor har lästs; fotbollens numeriska gränsvärden omräknade. Numrerade bokuppgiftslösningar och individuella avstämningar utelämnade. Källkarta i knowledge.json/fy1Chapter2Backfill, med bildnummer. Ingen ny originalgranskning eller lärarattest. Matematik i dessa nya kort är källtroget textunderlag, inte slutlig MathML-elevrendering.

Den numeriska efterkontrollen av första importen prövade 266 uttryck som kunde tolkas som exakta rationella likheter utan variabler/enheter. Sex avvikelser granskades: fyra binomialkoefficienter hade förlorat linethickness=0, två övriga avvikelser var uttryck delade över flera math-element (deriverbarhetens f(1)=1²+1=2 respektive positionssystemets 6157). Dessa är inte konstaterade räknefel i undervisningen. Importen bevarar nu linethickness och kontrollerar att attributet finns kvar. Textannoteringar i MathML bevaras som text i tillåtna taggar; okända element spärras. Numerisk delkontroll är inte verifiering av samtliga beräkningar, bevis eller fysikmodeller.

### Fy1 kapitel 3 – rörelse (2026-12-13)
28 nya metodkort från sex publicerade JS-lektioner: hastighet, s–t-graf, vagnlaborationen, acceleration och tyngdacceleration, konstant acceleration samt v–t- och a–t-grafer. Källkarta med alla start- och aktivitetsrubriker från publish()-objekten i knowledge.json/fy1Chapter3Backfill; hela härledningen av 2as=v²−v₀²; källans enhets-/teckenmetod och egna beräkningsexempel, samt laborationens metoder och uppgiftshänvisningar. Källornas numrerade bokexempel 302, 330, 358 återges inte med värden eller facit. Notera lokalt undantag i hastighetslektionen: välj några uppgifter 301–318 enligt källan. Inga faktiska bedömningsfrågor importerade. Matematik i korten är läsbart textunderlag för framtida AI, inte färdig elevrendering. Ingen ny originalgranskning eller lärarattest. Numeriska exempel kontrolleras med oberoende aritmetik i test-search.mjs.

### Fy1 kapitel 4 – teorilektioner
31 nya källbundna kort från åtta teorilektioner, därefter 23 från återstående fem lektioner. Källkarta knowledge.json/fy1Chapter4Backfill. Bevarad kraftuppställning, beräkningsordning och originalexempel; bokexempel med uppgiftsnummer/exempelnummer endast metodstöd. De fem kompletterande övnings-/laborationslektionerna har därefter fått 23 metodkort. Samtliga 13 registrerade lektioner i kapitlet har nu källbundna kort; detta betyder inte att alla elevsvar, dynamiska tillstånd eller originalkällor är granskade. Bokuppgift 411 och individuella målkontroller hålls utanför. Inga elevlektioner ändrade. Framsteg visas i bibliotekets egen vy, beräknat från aktuell katalog och unika lektionssökvägar med minst ett kort; registrerade lärargodkännanden räknas separat. Ingen ny originalgranskning. Inget AI-godkännande.

### Fy1 kapitel 5 – samtliga registrerade lektioner (utkast)
33 nya metodkort från fem teorilektioner i energi och rörelsemängd. Källkarta i knowledge.json/fy1Chapter5Backfill. Bevarade räkneordningar, teckenkonventioner, härledning av rörelseenergin och impulslagen, energisamband, relativfart vid elastisk stöt, utvalda offentliga originalexempel och bokhänvisningar. Därefter 29 metodkort från de sju återstående övnings-, laborations- och boklektionerna. Samtliga 12 registrerade lektioner har kort och källkarta; inte fullständig originalgranskning. Socrative, målkontroller och numrerade bokuppgiftsfacit ingår inte. Källavvikelse: i hissens lösning i Effekt och verkningsgrad anges höjdfaktorn felaktigt med joule i ett räkneled, medan figuren anger meter; detta led importeras inte. Generell metod anges med höjd i meter. Samma enhetsproblem hittades i extraövningarna om energi respektive vinsch. Samtliga tre avvikelser är dokumenterade i fy1Chapter5Backfill.sourceIssues, utan import av felaktiga led. Källrättelse och ny originalgranskning återstår; inga ordinarie lektioner ändras och inget AI-godkännande ges.

### Fy1 kapitel 6 och 7 – tryck och värme
44 nya källbundna metodkort från samtliga nio registrerade lektioner. Källkartor fy1Chapter6Backfill och fy1Chapter7Backfill. Bevarad härledning av vätsketryck, lyftkraft och värmekapacitet från lutning, gaslagens absoluta tryck och kelvin, fasövergångar och full algebraisk metod för energibalans. Numrerade bokexempels facit, Socrative, individuella målkontroller, äldre repetitionsbladets exakta facit och elevinlämningar ingår inte. Laborationens verkliga mätresultat hålls isär från tabellvärde. Ingen ny originalgranskning eller lärarattest. Inga ordinarie lektioner ändrade.

### Fy1 kapitel 8 och 9 – elektricitet, partikel- och kärnfysik
41 källbundna kort från sex elläralektioner, 64 från nio kärn-/partikelfysiklektioner inklusive fyra kompletteringskort. Bevarad Coulombkonvention, riktad fältkraft, potentialvandring, härledningar av elsamband, nuklidbalans, deuteriumexemplets SI-kedja, aktivitetsmetod och dosbegrepp. Källkartor fy1Chapter8Backfill och fy1Chapter9Backfill. Numrerade bokexempels facit, Socrative och individuella målkontroller hålls utanför. Modeller länkas i stället för att kopieras. Korten är sammanfattat textunderlag och inte en ny fullständig original-till-webb-granskning. Alla 59 registrerade Fy1-lektionsadresser har därmed minst ett källbundet metodkort (311 Fy1-kort); hela biblioteket har 370 kort från 71 av 218 registrerade lektioner. Täckning räknas per unik lektionsadress och innebär inte att allt innehåll granskats. Lärargodkännande, slutlig MathML-elevrendering och AI-anslutning återstår. Inga ordinarie lektioner ändrade.


### Fy2 – samtliga registrerade adresser
95 nya källbundna metodkort från 26 tidigare otäckta lektionsadresser. 28/28 Fy2 har nu minst ett kort (98 Fy2-kort). Fy1 och Fy2 tillsammans 87/87; hela biblioteket 97/218 och 465 kort. Källkarta fy2Backfill med valda källplatser, inte fullständig bild-för-bild- eller originalgranskning. Socrative, individuella slutkontroller, numrerade uppgiftsfacit och elevinlämningar utelämnas. Grupparbetet i astronomi återges som arbetsgång och områdesbeskrivning, inte färdig undervisning. Tre fynd i granskning/FELLOGG.md (handregelns metodskillnad, färgbeteckning, CD-modellens villkor). Ingen ordinarie lektion ändrad, ingen AI-attest. Matematik i de nya korten är textunderlag, inte färdig MathML-rendering.

### Ma3c – kapitel 1 och 2
109 nya källbundna metodkort från 24 registrerade adresser. Valda MathML-fragment bevaras exakt från undervisningsbilderna. Källkartor ma3cChapter1Backfill och ma3cChapter2Backfill. Bokhänvisningar bevarar minst två hela nivåer inklusive deluppgifter, med källans särskilda andra-pass-instruktion för ekvationer (alla tre nivåer). Derivatans definition, konjugathärledning för rot, termvis derivering, tangentens lösningsordning och basbyte för exponentialfunktioner finns i underlaget. Numrerade bokfacit, diagnoser, Socrative och individuella utcheckningar ska inte ingå. Inga ordinarie lektioner ändras och inget AI-godkännande ges. 574 kort totalt, 121/218 adresser med minst ett kort; 30/49 i Ma3c. Detta är inte fullständig original- eller bild-för-bild-granskning.

### Ma3c – återstående kapitel 3 och 4
32 nya kort från tio tidigare otäckta extremvärdes-/deriverbarhetslektioner och 39 från nio trigonometrilektioner. Totalt 180 nya Ma3c-kort i denna påfyllning, varav 1189 exakta MathML-fragment från kapitel 1, 2 och 4. Kapitel 3:s nya kort är textbaserade; ingen slutlig elevrendering är verifierad. Samtliga 49 Ma3c-adresser har minst ett kort (229 Ma3c-kort, inklusive tidigare integralkort). Hela biblioteket 645 kort från 140/218 adresser. Tre oklara uppgiftsurval dokumenterade i granskning/FELLOGG.md. Inga numrerade bokexempels facit eller individuella slutkontroller avsiktligt importerade. Källkartorna avser utvalda metodavsnitt, inte fullständig originalgranskning. Ingen lärarattest eller AI-anslutning. Inga ordinarie lektioner ändrade.

### Ma4 – kapitel 1
72 nya källbundna metodkort från samtliga 15 tidigare otäckta lektionsadresser, inklusive 288 byteexakta MathML-fragment från valda undervisningsavsnitt. Källkarta ma4Chapter1Backfill. Bevarad katetnotation, symmetrier, lösningsfamiljer, additions- och dubbelvinkelformler, identiteter, grafavläsning, radianer och modeller. Fasomskrivningen behåller källans villkor a>0. Bokhänvisningar utan numrerade bokfacit. Ingen fullständig original- eller bild-för-bild-granskning, ingen lärarattest, ingen AI-anslutning och inga ordinarie lektioner ändrade. Hela biblioteket 717 kort från 155/218 registrerade adresser; Ma4 17/49.

## Ma4 kapitel 2 – 2026-12-13
106 nya metodkort, 435 exakta MathML-fragment, samtliga 12 registrerade lektionsadresser. Kartan anger valda undervisningsavsnitt och 24 utelämnade individuella övnings-/målbilder. Deriveringsregler, gränsvärden i radianer, kedje-, produkt- och kvotregel, logaritmderivata, extremvärden, tillämpningar, asymptoter och grafskissning. Bokreferenser återger publicerade uppgiftsnummer och nivåkrav; bokens uppgifter har inte återverifierats. Ingen ny original- eller fullständig renderingsgranskning. Inga lärargodkännanden eller AI-anrop. Ordinarie webblektioner oförändrade.

## Ma4 kapitel 3 – 2026-12-13
56 nya kort, 245 exakta MathML-fragment, samtliga sju registrerade adresser. Integralkalkylens huvudsats och motivering, primitiva funktioner, tecknad integral/area (explicit Ma4-stoff), förändring och enheter, skivmetoden, sannolikhetstäthet. 14 individuella övnings-/målbilder utelämnade. Uppgiftsanknutet medelvärdesexempel: bara allmän formel; paraktivitet: metod men inget facit. Bokreferenser från publicerade lektioner. Ingen ny original-/fullständig renderingsgranskning, lärarattest eller AI-anslutning.

## Ma4 kapitel 4 – 2026-12-13
69 nya metodkort från 13 tidigare otäckta adresser; 12 exakta MathML-fragment från Eulers formel. Äldre källors textmatematik återges i metodsammandragen; fullständig matematisk rendering och liggande stolens grafiska uppställning har inte verifierats i Jafla. Samtliga 49 Ma4-adresser har minst ett kort. Källkarta med bildnummer och exkluderade bilder, individuella utcheckningar ej importerade. NOKflex-hänvisningar bevarar källans minst tre av fem nivåer. Ursprungliga PDF/filmer och lärobok ej nykontrollerade. Totalt 948 kort från 187/218 adresser, återstående 31 i Ma5. Ingen lärarattest eller AI-anslutning. Inga ordinarie lektioner ändrade.

## Ma5 – 2026-12-13
184 nya källbundna metodkort från 31 tidigare otäckta adresser, 1208 exakta MathML-fragment. Kapitel 1: 50 kort; kapitel 2: 79; kapitel 3–4: 55. Jacobs fyrfältstabell och n/k-notation; mängdlära och PIE; talteori; talföljder och summabevis; direkta/indirekta bevis och induktionsstruktur med p; implicit derivering, partiell integration, substitution; differentialekvationer med VL=HL, pq-formeln och y_h+y_p. Samtliga 33 Ma5-adresser har minst ett kort. Bibehållet NOKflex-krav: alla angivna uppgifter på minst tre av fem nivåer. Teams- och numrerade bokfacit, Socrative och individuella slutkontroller utelämnade i nya kort. Ellipsexemplet 5013 kontrollerat mot riktig MathML (√3,2), inte avplattad text. Källkartorna anger valda avsnitt och undantag. Originalfiler, fullständig figur-/renderingskontroll och aktuell bok ej nyverifierade. Inga ordinarie lektioner ändrade.

## Samlad adressinventering
1132 kort, minst ett kort vid samtliga 218 registrerade lektionsadresser (Fy1 59/59, Fy2 28/28, Ma3c 49/49, Ma4 49/49, Ma5 33/33). Adresstäckning är inte fullständig innehålls-, original- eller visuell granskning. Alla nya kort förblir i lärargranskning och får inte räknas som godkända för AI-grounding. Inga lärarattester, AI-anrop eller publiceringsgodkännanden har skapats.


## Gemensam arbetsöverlämning – Ma4, 2026-12-13

**Enda fortsättningsgrenen för Ma4 och den kumulativa femkursimporten: PR #551.** #550 är stängd som ersatt, inte slutgodkänd; dess commit-historik är i sin helhet inkluderad i #551 (GitHub compare: behind_by=0). Grenen har inte raderats. Skapa inte en ny Ma4-import eller separat konkurrerande kunskapsgren. Läs denna status och granskning/FELLOGG.md före fortsatt arbete, hämta aktuell head och blobbar före skrivning. Uppdatera status efter varje granskad lektion eller samlad åtgärd.

### Status
- Adresstäckning Ma4: 49/49; 308 kort (kapitel 1: 72, kapitel 2: 106, kapitel 3: 56, kapitel 4: 74 inklusive fem tidigare pilotkort). Fem kurser: 218/218 adresser, 1132 kort. Detta är inte ämnesgodkännande.
- Tidigare rättelser JAFLA-MA4-004-001–004 finns kvar.
- I denna omgång: fem befintliga kort kompletterade i tre lektioner: Andragradsekvationer (kort 7, 8, 10; källa bild 5–8, 10), Faktorsatsen (kort 3; webb och PDF 261119 s.3), Konjugat och absolutbelopp (kort complex; webb bild 2–4 och math-solutions.js). Fynd JAFLA-MA4-004-005–007, status åtgärdad, slutlig kontroll återstår. Inga ordinarie elevlektioner, inga elevuppgifter, inga godkännanden ändrade. Regressioner för varje fynd; CI för senaste revision måste verifieras.
- Tillgängliga tidigare lektions-PDF:er lokaliserade i ChatGPT-biblioteket: 261106 4.3 Potenser och komplexa tal de Moivres formel; 261109 4.3 Potenser och komplexa tal Ekvationen z^n = a Na24; 261119 4.4 Polynomekvationer Faktorsatsen; 261120 4.4 Polynomekvationer Polynomekvationer av högre grad. Texten läst; vissa matematikuttryck försvinner i PDF-textutvinning. Endast faktorsatsens två genomgångsfall har i denna omgång uttryckligen dubbelverifierats och kompletterats. Ingen ny film- eller fullständig visuell kontroll. PDF:en för högre grad nämner gruppering/faktorjämförelse, medan webbens filmanknutna lösningar använder liggande stolen: byt inte huvudmetod utan verifiering av lärarens film och beslut.

### Arbetskö – slutför före nya ämnesområden
1. Ma4 kapitel 4: fortsätt fördjupad innehållskontroll av resterande kort, i synnerhet äldre pilotkort för enhetscirkeln och kort med textmatematik. Kontrollera alla bevis, villkor, kompletta räkneled, figurer och betydelsebärande undervisningsexempel mot faktiska lektionskällor och tillgängliga original; kontrollera JS-baserade lösningar med versionsbundna beroenden. Förteckna varje granskat källavsnitt och varje medveten sekretessavgränsning. Stäng inte felloggsfynd före faktisk relevant verifiering.
2. Ma4 kapitel 1–3: motsvarande innehållskontroll, inte enbart automatisk adress-/MathML-kontroll. Dokumentera saknade original, verkliga metodkonflikter, renderings- och interaktionstester.
3. Verifiera båda GitHub Actions på slutrevisionen, original- och visuell kontroll, sekretess och lärarens separata innehålls-/publiceringsgrindar. Behåll PR #551 som utkast tills de relevanta kraven är uppfyllda. Inga automatiska AI-attester eller publicering på eget initiativ. Ta inte en grön teknisk kontroll som ämnesattest.
4. Därefter fortsätt övriga kurser och lärartestbanken #552 enligt gemensam prioritering, utan dubblerade arbeten.

Nästa chatt kan återuppta samma PR direkt. En blockerad granskningsgrind ska namnges, inte döljas med en färdigmarkering.


### Fortsatt kunskapsinhämtning, 2026-12-13
- Lärarens förtydligande: arbetet gäller Jaflas kunskapsbibliotek, inte en ny omfattande granskning/omarbetning av ordinarie elevlektioner. Fel i lektioner registreras separat; kunskapsluckor i Jafla kompletteras direkt med källbunden undervisning. Integration av biblioteket i GitHub är inte elevlansering och inte lärarattest. Ingen omträning av AI-modellen genomförs.
- Komplexa tal som vektorer: tre befintliga kort fördjupade i `0f340851753bc1897c64638ddc244302fdfc253c` (JAFLA-MA4-004-008).
- Senaste omgången: 14 befintliga kort kompletterade i Multiplikation och division, Polär form, Eulers formel (`ebb561a701df72c3200706f290d3dcd2a6452c41`), inklusive fulla bevis/beräkningar, villkor, frivilliga exempel och serieresonemang. Källornas kompletterande JS-filer versionsbundna. Fyra äldre enhetscirkelkort kompletterade med exakta trigonometriska värden och pedagogisk vägledning (`c85ef873e736f7818f021296817c5b8737810239`). Fynd 009–012 åtgärdade i kunskapsbiblioteket, regressioner sparade. Totalt 18 fördjupade kort i senaste omgången; fortfarande 308 Ma4-kort och 1132 i hela utkastet. Inga ordinarie elevlektioner eller godkännanden ändrade.
- Nästa: fortsätt med de ännu inte genomgångna delarna av kapitel 4, särskilt kvarvarande polär multiplikation/division, de Moivre, potensekvationer och polynomdivision där äldre rättelser inte innebär full täckning. Därefter kapitel 1–3. Granska undervisningsinnehåll och pedagogiska ledtrådar, inte individuella kontrollfacit. Dokumentera exakt omfattning och saknade källor. Kontrollera aktuell CI innan integrering. Behåll samma PR #551; skapa inte parallell gren.


### Fortsatt Ma4-inlärning – de Moivre, potensekvationer, polära operationer och polynomdivision (2026-12-13)
- Föregående omgångs slutrevision `60cda16c52f7f303ce26f0586b598107e64f9386`: både Jafla knowledge QA och publication sync gröna.
- Ytterligare 16 befintliga kort fördjupade i fyra webblektioner i `e82ca0017ebe99349974a0c1a7b3d90d5dff7400`. De Moivre: 5 kort, potensekvationer: 4, polär multiplikation/division: 3, polynomdivision: 4. Innehåller fullständiga exempel, argumentperioder, geometriska tolkningar och lärarens vägledningsprompter för liggande stolen. Källans uttryckliga filmanknutna metodjämförelse och stegvisa femtegradstillämpning bevarade; individuella slutkontroller ej importerade. Fynd 013–016 registrerade och åtgärdade i kunskapsbiblioteket, regressioner i `8548b90e4233330c77877581df0dae145ff4d50d`. Inga ordinarie elevlektioner, inga godkännanden ändrade.
- Nästa kontroll i kapitel 4: återstående innehåll i Komplexa tal och imaginära enheten i, Multiplicera och dividera med i samt Polynomekvationer av högre grad; kontrollera att tidigare kompletteringar täcker hela centrala undervisningen. Därefter fortsätt kapitel 1–3. Håll isär källgrundad kunskapsinhämtning, avvikande originalmetoder och separat lektionskvalitet. Originalfilmer och fullständig visuell kontroll är fortfarande inte verifierade. Fortsätt enbart i #551.


### Fortsatt Ma4-inlärning – återstående kapitel 4 (2026-12-13)
- Föregående slutrevision `d9fb91f0ccc1feaad159733dc76362738d8b4f0b`: både Jafla knowledge QA och publication sync bekräftat gröna. PR #547 är nu mergad, #551 fortsatt öppen.
- Åtta befintliga kort fördjupade i tre webblektioner: Komplexa tal och imaginära enheten i (3), Multiplicera och dividera med i (2), Polynomekvationer av högre grad (3). Källbundna fullständiga led, figurens rotationer, skillnaden mot konjugering, multiplicitet samt det vägledda fjärdegradsexemplet med liggande stol och pq-formel. Källkarta och versionsbundet source-chairs.js; inga självständiga försök, utcheckningar eller läxfacit importerade. Kunskapsändring `fee1d83de1f1bdfe1e0d4ab56c9cbd378e6d2116`, regression `661d0afc078ccf18187f47011db9c43f9d5ec2ba`, fellogg 017–019.
- Adresstäckning och antal kort oförändrade (218/218, 1132). Inga elevlektioner, lärarattester eller AI-anslutningar ändrade. Kapitel 4:s planerade fördjupningsrunda har nu även omfattat de tre återstående lektionsområdena; det innebär inte fullständig original-/renderingsgranskning. Tidigare noterat möjligt metodglapp i högre grad mellan PDF och filmanknuten webb kvarstår.
- Nästa: kontrollera båda Actions på aktuell head, fortsätt därefter källbunden fördjupning av Ma4 kapitel 1–3 (börja med kapitel 1) i samma PR #551. Dokumentera konkreta kunskapsluckor och rättelser, separera tekniska tester från ämnes- och publiceringsgodkännande. Ingen ny parallell gren.


### Fortsatt Ma4-inlärning – kapitel 1 från början (2026-12-13)
- Lärarens påpekande: Ma4 ska fördjupas från början av kursen, inte endast komplexa tal. Kapitel 4:s tidigare fördjupningsrunda behålls; kapitel 1–3 ska granskas systematiskt i kursordning.
- Kapitel 1: genomgång mot webbkällorna av de första tre av 15 tidigare kartlagda lektionerna, Trigonometri och trianglar (4 kort), Enhetscirkeln (4 kort), Enhetscirkeln – symmetrier och exakta värden (5 kort). 13 befintliga kort fördjupade; 1132 kort och 218/218 adresser oförändrade. Nya källpunkter för riktning, hela varv, halvvarv och härledningsgeometri. Boknivåkrav uttryckliggjorda. Individuella kontrollsvar och bokfacit inte importerade.
- Kunskapsändring `efb2ab1a4bad1e0f96f2d8f25a057e66e6a0cee1`, regression `df2df67ca18b62a9af4211d197868025265cc52d`, fellogg 001-001–003 i `a75bb9836c3a0e34e81cee8d97bc45a2e6a72432`. Tekniska tester ska kontrolleras på aktuell head. Originalfilmer/PDF, aktuell lärobok och faktisk rendering ej nyverifierade. Inga ordinarie elevlektioner, lärarattester eller AI-anslutningar ändrade.
- Nästa: Ma4 kapitel 1, lektion 4 Trigonometriska ekvationer, därefter digitala verktyg och trigonometriska ettan, sedan resten av kapitel 1 i ordning. Kapitel 2–3 återstår för denna fördjupningsrunda. Fortsätt i samma PR #551; läs aktuell head och status innan ändring. Bevara samtliga tidigare rättelser.


### Fortsatt Ma4-inlärning – kapitel 1, lektion 4–6 (2026-12-13)
- Trigonometriska ekvationer (5 kort), Trigonometriska ekvationer och digitala verktyg (4), Trigonometriska ettan (5): ytterligare 14 befintliga kort fördjupade. Kapitel 1: 6/15 webblektioner i denna fördjupningsrunda, 27 fördjupade kort; samtliga 1132 kort och 218/218 adresser oförändrade.
- Fullständiga grundfall, sammansatta vinklar och perioder; grafisk avläsning, hela ritfönstret, strikta olikheter och värdemängd; härledning av ettan, teckenval, VL=HL med villkor, V.S.V., frivilliga algebraexempel. Källkarta kompletterad. Inga självständiga försök eller individuella kontrollfacit importerade. Inga ordinarie elevlektioner ändrade.
- Kunskapsändring `3679513a651543f8f62c1c2ff8211a84fe5d77b7`, regression `4120d392c58976433529595935733225106eb467`, fellogg 001-004–006 `fa9400e89f3c4a46b8d4974e20a9748c4c052e15`. Originalfilm/PDF, aktuell bok, full rendering och lärarattest ej nyverifierade; aktuell CI måste kontrolleras.
- Nästa: lektion 7 Additions- och subtraktionsformler; därefter dubbla vinkeln, ekvationer och formler, sinus/cosinusfunktioner och återstående kapitel 1. Kapitel 2–3 återstår. Samma PR #551, ingen parallell gren. Läs aktuell head, denna status och felloggen först.


### Fortsatt Ma4-inlärning – kapitel 1, lektion 7–9 (2026-12-13)
- Additions- och subtraktionsformler (5 kort), Formler för dubbla vinkeln (5), Ekvationer och formler (5): ytterligare 15 befintliga kort fördjupade. Kapitel 1: 9/15 webblektioner i denna fördjupningsrunda, 42 fördjupade kort; samtliga 1132 kort och 218/218 adresser oförändrade.
- Alla fyra additionsformler härledda i källans ordning, kordans punktbeteckningar korrigerade, exakta räkneled och komplementvinklar; dubbla vinkelns tre cosinusformer, kvadrantval och fulla insättningar; divisionsvillkor, nollproduktens alla familjer, substitutionskontroll med pq-formeln. Källkarta kompletterad. Inga Socrative-frågor, självständiga facit eller individuella kontrollsvar importerade.
- Föregående slutrevision `76452fb60412d4efa4066c76e509d2f2a20dfe4c`: båda Actions gröna. Kunskapsändring `98b33ec37e7551abbc691257b2bf7b3ed7c59ccb`, figurens punktbeteckningar `7e67e036e22b9ac906cbb9f8bc9ad912a6824375`, regression `a78e5dfdf26f25c4f2cb7ae31640ac1b0138e598`, fellogg 001-007–009 `24cc652e60878602bd0fb431dca5d0ceee1fa7cb`. Aktuell CI ska kontrolleras. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade. Inga ordinarie elevlektioner, lärarattester eller AI-anslutningar ändrade.
- Nästa: lektion 10 sinus- och cosinusfunktioner, därefter förskjutna kurvor, tangensfunktioner, summan av sinus och cosinus, radianer och trigonometriska modeller. Kapitel 2–3 återstår. Samma PR #551; läs aktuell head och status innan ändring.


### Fortsatt Ma4-inlärning – kapitel 1, lektion 10–12 (2026-12-13)
- Sinus- och cosinusfunktioner (5 kort), Förskjutna kurvor (4), Tangensfunktioner (5): ytterligare 14 kort fördjupade, totalt 56 kort och 12/15 lektioner i kapitel 1. Totalt 1132 kort och 218/218 adresser oförändrade.
- Förtydligat cirkel–graf-koppling, amplitud, period, avläsning, förskjutning, asymptoter, fullständiga ekvationsled och förutsägelser före reglageändring. Ett äldre skisskort hade självständigt facit inklusive tre MathML-fragment; ersatt med generell fempunktsmetod utan uppgiftens värden. Socrative och individuella facit inte importerade.
- Kunskapsändring `eb8675d33205dd5f68eb6e067e50cf2d32aa8e03`, regression `b81d6551714b05f5f08f4965be44e7e2964ce6ff`, fellogg 001-010–012 `7186c01ea31c21843499a8f5a859f91832b8aef6`. Aktuell CI ska kontrolleras. Originalfilm/PDF, aktuell bok, rendering och lärarattest ej nyverifierade. Inga ordinarie elevlektioner ändrade.
- Nästa: lektion 13 Summan av sinus och cosinus, 14 Radianer och trigonometriska ekvationer, 15 Trigonometriska modeller. Därefter kapitel 2–3. Fortsätt i PR #551.


### Fortsatt Ma4-inlärning – kapitel 1, lektion 13–15 (2026-12-13)
- Summan av sinus och cosinus (5 kort), Radianer och trigonometriska ekvationer (5), Trigonometriska modeller (6): ytterligare 16 kort fördjupade. Kapitel 1: samtliga 15/15 kartlagda webblektioner genomgångna i denna fördjupningsrunda och samtliga 72 kort fördjupade. Totalt 1132 kort och 218/218 adresser oförändrade.
- Källans fasvillkor a>0, komplett koefficienthärledning, radianer och exakta lösningsfamiljer, modellernas enheter, extrema värden, intervall och startfas. Källkarta kompletterad. Inga självständiga facit, Socrative-frågor eller individuella kontrollsvar importerade.
- Kunskapsändring `1e1b624efdd8fc9d3d89489b489112ea6639313c`, regression `187ee63985b3c77c6f5834e670189dd9122a47d0`, fellogg 001-013–015 `674f1d3fb4d63a000bec64db478b994278875d1f`. Aktuell CI ska kontrolleras. Originalfilm/PDF, aktuell bok, faktisk rendering och lärarattest ej nyverifierade. Inga ordinarie elevlektioner, lärarattester eller AI-anslutningar ändrade.
- Nästa: Ma4 kapitel 2, samtliga 12 lektioner i kursordning, därefter kapitel 3. Fortsätt i PR #551; läs aktuell head, status och felloggen först. Kapitel 1 och 4:s fördjupningsrundor mot webbkällorna är genomförda, inte slutgodkända.


### Fortsatt Ma4-inlärning – kapitel 2 och 3 (2026-12-13)
- Föregående slutrevision `c964d7aba1bd4f77f5763e678b60c9c17044c4f4`: båda Actions gröna.
- Kapitel 2: alla 12 webblektioner i kursordning, 106 befintliga kort fördjupade. Första sex (54 kort): deriveringsregler, trigonometriska derivator, kedje-, produkt- och kvotregel, exponential/logaritm. Resterande sex (52 kort): grafer, tillämpningar, förändringshastigheter, dominerande term, asymptoter och grafskissning. Fullständiga härledningar, räkneled, villkor, figurernas vägledning och boknivåkrav bevarade.
- Kapitel 3: samtliga 7 webblektioner i kursordning, 56 befintliga kort fördjupade. Primitiva funktioner, integralberäkningar inklusive huvudsatsen, area under x-axeln, area mellan kurvor, integraler och storheter, sannolikhetsfördelning och rotationsvolymer. Hakparentesmetod och fullständiga gränsinsättningar. Uppgiftsanknutet medelvärde, paraktivitetens numeriska facit och självständiga försök hålls utanför.
- Kunskapsändringar `98457a4820eece3981be379645b931be0f25c7d3`, `2b9a98711b04689c951fcc30c612e7549d8f6215`, `9bf9c3f2b9f435865e7f82a03752b9b114199cf6`. Regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Fellogg 002-001–012, 003-001–007 i `f9f18684d801bd2f18648df3692ba1185bcda272`.
- Samlat läge Ma4: fördjupningsrunda mot samtliga 49 kartlagda webbadresser genomförd (kapitel 1:15, 2:12, 3:7, 4:15). Ma4 har 308 kort. Hela biblioteket 1132 kort, 218/218 adresser. Inga elevlektioner, lärarattester eller AI-anslutningar ändrade. Originalfilm/PDF, aktuell bok, faktiskt renderad MathML och interaktivitet ej nyverifierade. Tidigare noterat möjligt metodglapp i högre grad mellan PDF och filmanknuten webb kvarstår. Ingen fullständig original-till-webb-slutgranskning eller ämnesattest.
- Nästa: verifiera båda Actions på aktuell head; genomför Ma4:s återstående original-, metod- och visuella granskningsgrindar innan AI-godkännande eller elevlansering. Inga faktiska bedömningsfacit till Jafla. Fortsätt i PR #551, ingen parallell gren. Fortsatt kunskapsinhämtning i andra kurser samordnas med den gemensamma arbetskön.


### Fortsatt kunskapsinhämtning – Fy1 kapitel 2 (2026-12-13)
- Ma4:s senaste dokumenterade fördjupningsrevision `d5124d6bf0e6e4d0ef1622a5425528fa15db939b`: Jafla knowledge QA och publication sync bekräftat gröna. Kvarstående original-/metod-/renderingsgrindar och lärarattest för Ma4 är oförändrade.
- Lärarens uppdrag att slutföra Jaflas fördjupade kunskapsinhämtning fortsätter här i samma kumulativa PR #551. Fy1:s första registrerade undervisningskapitel (2): samtliga fyra webblektioner återlästa i sina versionsbundna JS-källor; 14 av 17 befintliga kort kompletterade, de tre övriga bokkorten kontrollerade utan ändring. SI-systemet (5), densitet (3), mätnoggrannhet (3), storheter och enheter (3). Fördjupat fullständiga beräkningsled, figurers och reglagens didaktiska funktion, begreppsförklaringar, felsökning av elevlösningar och stegvisa ledtrådar. Fy1:s didaktiska grund v2.5 beaktad. Ingen kopiering av individuella kontrollsvar, Socrative-facit eller numrerade bokfacit.
- Kunskapsändring `7b4520c42463167b00440b3e5d8b05210f153811`, regression `9c4a5b9503aafa4e9e87495ea3b9464ba81fe7cb`, fellogg JAFLA-FY1-002-001–004 `7369faf37c2407f0d445faece1340e3f7aadceb6`. Totalt fortfarande 1132 kort från 218/218 adresser. Inga ordinarie elevlektioner, lärarattester eller AI-anslutningar ändrade. Faktisk rendering, original-PDF/filmer, bok och senaste CI ej nyverifierade.
- Nästa kunskapsområde: Fy1 kapitel 3, rörelse, i kursordning; samordna i samma PR med övriga pågående arbetsområden, läs aktuell head och status före skrivning. Ingen elevlansering och ingen automatisk ämnesattest.


### Fortsatt kunskapsinhämtning – Fy1 kapitel 3 (2026-12-13)
- Samtliga sex rörelselektioners versionsbundna JS-källor återlästa i PR #551. 23 av 28 kort fördjupade; fem bokkort kontrollerade utan ändring. Hastighet (5), s–t-graf (3), vagnlaborationen (3), acceleration (3), konstant acceleration (5) och v–t-/a–t-grafer (4).
- Bevarat källans metoder, tecken, fullständiga exempel, enhetskontroller, sekant/tangent, jämförelse mellan mätmetoder, area och härledningen av sambandet utan tid. Ett äldre kort innehöll den enskilda grafskissens tabellfacit: ersatt med allmän vägledning. Inga numrerade bokfacit, Socrative-frågor eller individuella kontrollsvar importerade. Ordinarie elevlektioner och approvals oförändrade.
- Kunskapsändring `d6f11b5a57e35990195f9d73d9e848a2dd0bdc29`, regression `b013b9a38675146971ca62f6ff8b71a3ade08515`, fellogg JAFLA-FY1-003-001–006 `3cf8ea76d8760500961afcb7aaccdb81c1e78d5c`. Senaste CI måste kontrolleras. Original-PDF/filmer, bok, faktisk rendering och ämnesattest ej nyverifierade.
- Fördjupningsrunda mot webbkällor: Ma4 49/49, Fy1 10/59, övriga kurser ännu inte dokumenterade i denna runda; totalt 59/218 = 27,1 %. Adresstäckning alltjämt 218/218 och 1132 kort. Detta är inte elevlanseringsgrad. Nästa: Fy1 kapitel 4, kraft, i kursordning. Fortsätt i samma PR, läs aktuell head och felloggen före skrivning.


### Fy1 – fördjupningsrunda mot samtliga registrerade webblektioner genomförd (2026-12-13)

| Kapitel | Webblektioner i rundan | Befintliga kort | Fördjupade kort |
| --- | ---: | ---: | ---: |
| 2. Fysikens grunder | 4/4 | 17 | 14 |
| 3. Rörelse | 6/6 | 28 | 23 |
| 4. Kraft | 13/13 | 55 | 43 |
| 5. Energi och rörelsemängd | 12/12 | 62 | 52 |
| 6. Tryck och gaser | 4/4 | 20 | 16 |
| 7. Värme | 5/5 | 24 | 20 |
| 8. Ellära | 6/6 | 41 | 35 |
| 9. Partikel- och kärnfysik | 9/9 | 64 | 55 |
| **Totalt** | **59/59** | **311** | **258** |

- Samtliga kartlagda lektioners huvudsakliga versionsbundna JS-/HTML-källor genomgångna; kapitel 9 även de tre kompletteringsfiler som har separata metodkort. 53 övriga kort behåller befintligt innehåll (främst bokhänvisningar). 221 kort fördjupade i kapitel 4–9 i denna omgång. Ingen ny parallell gren eller ändrad elevlektion.
- Kapitel 4: kraftfigurer, systemgräns, riktningar, Newtons lagar, friktion, moment, fjäder och gravitation, laborationernas förutsägelse/mätning. Självständigt tvåbilsfacit efter släpp ersatt med ledtråd; motsvarande justeringar för simning och last på flak. Vagnens avrundade källvärde skiljs från oavrundad kontroll. Commit `fe6880151716ba5e485a76f274b54c19ee9ca0c7`.
- Kapitel 5: kraftens projektion, arbete, energi, effekt, impuls, stötar, grafer, exempel, mätvärden och felkällor. Självständig fartkvot ersatt med metodledtråd. Tidigare dokumenterade enhetsavvikelser i källorna har inte förts vidare som fysikaliskt korrekta räkneled. Commit `e3202f55efce02f0809586b37bc20af4818bf75b`.
- Kapitel 6–7: fullständig vätsketryckshärledning, hydraulik, lyftkraft, absoluta tryck, gaslagens villkor, värmeöverföring, fasövergångar, kalorimetri, lutningsmetod och rapportstöd. Commit `fafa5fe9df3b2b2f653ab7af10937f00d57f52db`.
- Kapitel 8: lärarens signerade Coulombkonvention skild från riktade fältkomponenter, laddningsbevarande, ström/spänning, resistorernas beräkningsordning, inre resistans, energikedjor, potentialvandring och nodkontroll. Commit `918babdb7462f3d5ed06050d8ab0560da376fb55`.
- Kapitel 9: valenskvarkar, spektrum, fotoner, nuklidnotation, massdefekt med full SI-kedja i 9.4 (u → kg → J → eV → MeV), tärningar/PhET, aktivitet, härledning av dämpningslagen, stråldoser, fusion/fission och medicinska principer. Numrerade bokfacit, Socrative och individuella kontroller har inte importerats avsiktligt; generella metoder och egna genomarbetade undervisningsexempel bevaras. Commit `2dc7ed7c1fa444b254066b3df32eaf2d904656f1`.
- Regression för kapitel 4–9 och exakt katalogmatchning för alla 59 adresser: `da194cee0d3de001937fa294e76607d4e5ed1787`. Fellogg med 49 nya källbundna poster: `56f5f1ad1ec5400bf5a19b26832442c7303cddf2`. CI-resultat verifieras separat på aktuell head.
- Samlat läge för denna fördjupningsrunda: Fy1 59/59, Ma4 49/49, totalt 108/218 = 49,5 %. Hela biblioteket fortfarande 1132 kort och 218/218 adresser. Detta är inte ett mått på färdig elevprodukt.
- Kvarstående grindar: originalfilmer/PDF, aktuell lärobok och faktiska renderade/interaktiva tillstånd ej fullständigt nyverifierade. Äldre källavvikelser förblir öppna. Inga lärarattester, AI-anslutningar, elevtester eller elevlansering i denna omgång. Nästa kurs kan tas i samma gemensamma PR #551; läs senaste head och arbetsstatus innan skrivning.


### Fy2 – påbörjad fördjupningsrunda, kapitel 1–2 (2026-12-13)
- Lärarens beslut: fortsätt med nästa kurs när Fy1:s webbkällbaserade fördjupning är genomförd. Fy2 väljs i kursordning. Fy1 59/59 och Ma4 49/49 kvarstår; Fy1:s revision `8c913c5aad911f2d298ec9bf9a4bdd60a36ab22d` hade gröna Jafla knowledge QA och publication sync. Detta är inte original-/lärarattest eller elevlansering.
- Fy2: de tre registrerade adresserna i kapitel 1–2 (cirkulär centralrörelse, fortsättningslektionen, grundton/övertoner/klang) genomgångna i versionsbundna webbkällor. 7 av 8 kort fördjupade, ett bokkort bevarat. Fullständig likformighetshärledning, samband från ett varv, Newton II radiellt, satellitkoppling, fyra kraftbilder, fullständiga Nisse-, friktions- och broexempel samt den syntetiska ljudmodellens förutsättningar. Källkarta kompletterad. Socrative-, numrerade bokfacit och individuella slutkontroller avsiktligt utanför.
- Kunskapscommit `bb7d0cbe5d2dee1160f7a6d8a733e8f895c15a35`, regression `aae286e01b5297f60562f3c84d37fbbb67f67743`, gemensam fellogg `adb4dafc5647a313acf45f17e33448eac82880a7` (JAFLA-FY2-001-001–002, JAFLA-FY2-002-001).
- Fördjupningsrunda: Fy2 3/28, Fy1 59/59, Ma4 49/49; totalt 111/218 (50,9 %). Samtliga 218 adresser har tidigare kort; 1132 kort totalt, varav 98 i Fy2. Nästa: Fy2 kapitel 3, elektromagnetism, därefter kapitel 4–5. Fortsätt i PR #551. Kontrollera aktuell head, CI, fellogg och samordning innan skrivning.
- Originalfilmer/PDF, aktuell bok, faktiskt renderade figurer och ljudmodell samt lärarattest återstår. Inga ordinarie webblektioner eller godkännanden ändrade, ingen elevlansering.


### Fy2 – fördjupningsrunda mot samtliga registrerade webblektioner genomförd (2026-12-13)

| Kapitel | Webblektioner i rundan | Befintliga kort | Fördjupade kort |
| --- | ---: | ---: | ---: |
| 1. Cirkulär centralrörelse | 2/2 | 6 | 5 |
| 2. Stående vågor och klang | 1/1 | 2 | 2 |
| 3. Elektromagnetism | 11/11 | 41 | 35 |
| 4. Vågor och modern fysik | 13/13 | 47 | 36 |
| 5. Grupparbete | 1/1 | 2 | 2 |
| **Totalt** | **28/28** | **98** | **80** |

- Återstående 25 registrerade adresser i kapitel 3–5: kompletteringar till 73 befintliga kort. Kapitel 1–2:s tidigare sju fördjupade kort bevarade. Totalt 18 övriga kort, främst bokhänvisningar, har inte ändrats. Inga nya parallella lektioner. Detta är en genomgång mot de registrerade webbkällorna, inte en attest av alla original-PDF:er, filmer, bokuppgifter eller renderade modeller.
- Elektromagnetism: lärarens riktningsmetod, fullständiga exempel för elektriskt fält, magnetiskt flöde, solenoid, proton, ledare, kompass, induktion, generator och effektivvärde; jämförelsemodeller och återkopplingsordning.
- Vågor och modern fysik: gitter-/diffraktionshärledningar, gemensam CD-mätning och modellvillkor, brytningslagen och gränsvinkeln, temperaturstrålning, fotoeffekt, bevarandelagar, röntgen, materievåg, Balmer, spektrum och kvanttal. Grupparbetet förblir egen inläsning, inte färdig redovisning.
- Källbundna MathML-uttag från utvalda undervisningsblock: 219 fragment före deduplicering i kapitel 3–5, kompletterade med fullständiga textkedjor där säkert MathML-uttag inte har genomförts. Individuella kontrollsvar, Socrative-, numrerade bok-/bedömningsfacit och elevrapporter utelämnade. Självständigt platt-spole-exempel avgränsat till symboliskt stöd efter efterkontroll.
- Kunskapscommit `4855a072fa4d803706da4d1e6992bc8d1ee5bbe9`; MathML `29404db91ceb6f0d919e0d84db35578e002c31a9`, `1bb4b4ef3fcdcec8e20e7fcd7a6d33a0e3b6d503`, `66e536826b7c80420a44eaffc88779d768549afa`; avgränsning och historiska anknytningar `f5367fe58357ff72591193e485b276fa19f0cdbf`. Regressioner `566c77aada784ba3438fde6b9ffd1d88e6d2a221` och `10dd0473fbb33f8ef56fe904d309343e7e68bcbc`; 25 felloggsposter `ea7054ead2106d91e2a4a0f2565155e2ac9cd07f`. Båda CI-jobben bekräftat gröna på `566c77aada784ba3438fde6b9ffd1d88e6d2a221`; den senare revisionens tester kontrolleras separat.
- Öppna källgrindar: FY2-003-001 (elektronhandregel i induktion/räknestuga), FY2-004-001 (färgbeteckning vid interferens), FY2-004-002 (spårdjupets modellvillkor). Inga av dessa döljs eller betraktas som rättade elevlektioner. Original-, bok-, faktisk renderingskontroll och versionsbunden lärarattest kvarstår. Ingen elevlansering och ingen AI-anslutning ändrad.
- Fördjupningsrunda: Fy1 59/59, Fy2 28/28, Ma4 49/49; totalt 136/218 (62,4 %). Adresstäckning alltjämt 218/218 och 1132 kort. Nästa kurs i arbetskön: Ma3c, därefter Ma5. Fortsätt i PR #551, läs aktuell head och samordna före skrivning. Ingen automatisk ämnesattest eller merge enbart på gröna tester.


### Ma3c – fördjupningsrunda mot samtliga registrerade webblektioner genomförd (2026-12-13)

| Kapitel | Webblektioner i rundan | Befintliga kort | Kompletterade kort |
| --- | ---: | ---: | ---: |
| 1. Algebra och funktioner | 14/14 | 60 | 46 |
| 2. Derivata | 10/10 | 49 | 39 |
| 3. Extremvärden, primitiva funktioner och integraler | 16/16 | 81 | 65 |
| 4. Trigonometri | 9/9 | 39 | 30 |
| **Totalt** | **49/49** | **229** | **180** |

- Källbundna fördjupningar av befintliga kort i PR #551; inga nya kort eller ordinarie elevlektioner. Kapitel 1: pq-formeln, faktorisering, substitution, definitionsvillkor, funktioner, rationella uttryck och gränsvärden. Kapitel 2: ändringskvot, numerisk derivering, derivatans definition, regler, tangent och tillämpningar. Kapitel 3: teckentabell, andraderivata, extremvärdesmodellering, grafrelationer, deriverbarhet, primitiva funktioner och integraler. Kapitel 4: likformighet, exakta värden, enhetscirkel, trigonometriska ekvationer, areasats, sinus- och cosinussats med bevis och modellvillkor.
- Källkarta: ma3cChapter1–4Backfill.deepening samt integralBackfill.deepening (sex integraladresser inklusive tidigare pilot). Exakt 49 unika adresser, 180 kort-ID:n matchar källfil och registrerad blob. 49 övriga kort oförändrade, huvudsakligen bokhänvisningar. 84 exakta MathML-fragment före deduplicering från utvalda gemensamma algebra- och derivatakedjor; övriga kompletteringar huvudsakligen fullständiga textkedjor. Inga nya elevrenderingar attesterade.
- Självständiga uppgifter och individuell slutkontroll hålls utanför som talfacit. Rensade äldre lösningsdata i primitive-practice, integral-practice-chain, integral-two-curves-practice, signed-integral-extra, integral-vatten, integral-bokarbete samt två extrema-kort. Numrerade bokfacit och Socrative-frågor har inte importerats avsiktligt; bokmetoder beskrivs symboliskt. Bevarat krav på samtliga uppgifter och deluppgifter på minst två hela nivåer där källan anger detta; särskilda källkrav kvarstår. Några bokurval i början av kapitel 3 kräver kontroll mot den aktuella bokens fullständiga nivåer.
- Kunskapsrevisioner: kapitel 1 `78979aa8e3c9fda9d1332c65eb360e000a8263d1`, `c793be36501527a4b2777e2db12396a60bdb7d2a`; kapitel 2 `93137bf28b3ca9ef5b29f670bbc98161fcb1f292`; kapitel 3 `74939c9edb169579704007b94835cbd4051e73e2`, `8d69330101a1e949b1e3d26747ae14023717a566`; kapitel 4 `630359794bae25b91d4c698ea359ad83be2ba47b`; regression `660fdcaac669d08f84dd31fe662065337a9e0ec0`; MathML `576bb5f9e01ea7f4d92e4048a6bb17e9e631fa49`. CI-status kontrolleras på aktuell head, inte antas grön.
- Fördjupningsrunda: Fy1 59/59, Fy2 28/28, Ma4 49/49, Ma3c 49/49; **185/218 (84,9 %)**. Adresstäckning alltjämt 218/218 och 1132 kort. Återstår i denna runda Ma5:s 33 webblektioner.
- Kvarstående grindar: original-PDF/filmer/transkriptioner och aktuell lärobok ej fullständigt nygranskade, ingen full manuell MathML-/mobil-/interaktionsgranskning och ingen versionsbunden lärarattest. Den källbundna kunskapsrundan är inte ett slutgodkännande av lektionerna eller en färdig elevprodukt. Ingen merge, AI-anslutning eller elevlansering i denna omgång. Fortsätt i samma PR efter kontroll av head, fellogg och CI.


### Ma5 – fördjupningsrunda mot samtliga registrerade webblektioner genomförd (2026-12-13)

| Kapitel | Webblektioner | Befintliga kort | Fördjupade kort |
| --- | ---: | ---: | ---: |
| 1. Kombinatorik och mängder | 10/10 | 51 | 43 |
| 2. Talteori, talföljder och bevis | 13/13 | 79 | 67 |
| 3–4. Analys och differentialekvationer | 10/10 | 56 | 47 |
| **Totalt** | **33/33** | **186** | **157** |

- Samma PR #551, inga andra kurskort eller elevlektioner avsiktligt ändrade. 29 kort bevarade, framför allt bokhänvisningar. Källkartor: ma5Chapter1Backfill.deepening, ma5Chapter2Backfill.deepening, ma5Chapter34Backfill.deepening; alla 33 källfilers blob och kortankare kontrollerade, 1266 exakta workedMath-fragment före konservativ borttagning av fem NOKflex-kopplade festfragment; 1261 kvar. Källkontroll av text och mathml är inte en fullständig original- eller renderingsgranskning.
- Kapitel 1: lådprincip, ordning/repetition, Jacobs fyrfältstabell, multiplikation och addition, kombinationsformel, komplementmetod, PIE, binomialformeln och Pascal.
- Kapitel 2: rekursion, geometriska och aritmetiska summor, tillämpningarnas tidslinjer, primfaktorer, SGD/MGM, kongruens, basbyten, direkta och indirekta bevis samt induktionsbevis med p och p+1.
- Kapitel 3–4: derivata, implicit derivering, partiell integration enligt f,F,g,g′, substitution, VL=HL-verifiering, begynnelsevillkor, pq-formeln, de tre rotfallen och y=yₕ+yₚ. Dubbelrotens algebraiska mellanled utvecklat i källans metod. Numrerade bok-/Teamsfacit, Socrative och individuella kontroller inte avsiktligt importerade. NOKflex 3 av 5 nivåer bevarat.
- Kunskapsrevisioner 4ad275116afbf49a00f5e0230d9593019a013d2d, 706c29be76767279821312865f877dbf1fd3c1cb, ed3356d1f8d78ac9bec64e43d5fd42a24533802f, b76ce96ff4fe0f9139825ae5c9520a224c1826cb. Regression 4718ff3c4e9219165e5312ae8d9bde122cbad068. Fellogg 2d83e36584b980aca8af62b67647362eac516956: fyra källfynd, varav två öppna villkor (lådprincipens geometri och ansättningstabellen).
- Samordnad status i aktuell kunskapsfil: Ma3c har 49/49 registrerade fördjupningskartor; Ma5 33/33. Tillsammans med tidigare rapporterade Fy1 59/59, Fy2 28/28 och Ma4 49/49 motsvarar detta 218/218 webblektioner i fördjupningsrundan. Det är inte en färdig eller godkänd elevprodukt. Originalfilmer/PDF, lärobok, faktiska figurer, lärarattest, AI-svarstester och aktuell CI kvarstår. Ingen automatisk attest, merge eller elevlansering.


## Samordnad versionsgren 2026-12-15
Kursregistret #568 är bas. Hela #551:s 1132 kort och källkartor är överförda, med åtta senare rättade kort (tre lutande plan, fem rätvinkliga trianglar) exakt bevarade från main 9b5e92c. Tidigare fördjupning på dessa två ändrade källor får inte återinföras utan ny granskning. Ma3c:s fördjupningskarta markerar därför den korrigerade triangellektionen som bevarad, inte nyfördjupad. Käll- och MathML-kontrollen, kursgränser, sökregressioner och 100 syntetiska scenarier förs med. Äldre pilotserver och dess workflow är inte införda. Inga ändrade undervisningssidor, inga nya lärarattester. Avser samordnat granskningsutkast; CI och originalgranskning krävs. Framtida kurs- och lektionsutbyggnad enligt PUBLICERING.md.
