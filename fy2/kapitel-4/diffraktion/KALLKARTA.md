# Diffraktion – källkarta och granskning

## Underlag

- `Planering/01. NaTe24 Fy2 Plan.docx`: lektion 3 efter interferens, läxa 421–423; CD-laboration före brytningslagen. Doppler på s. 231 och 424–427 undantas.
- `Lärobok/Kap 4 del 1.pdf`: skannat uppslag s. 230–231 (enkelspalt och doppler), s. 232–233, s. 234–235 (uppgifter). Verifierat att 421–427 finns på s. 234, att 421–423 hör till diffraktion och att 424–427 är andra frågor.
- `Original-PDF/240131 Diffraktion  NaTe21.pdf`, 1 sida: demonstrationsordning, bild av enkelspaltens minima, tavelfigur och två hela beräkningar.
- `Filmer/240131 Diffraktion Fy2 2308.mp4`, cirka 32 minuter: kontrollerade tavlan och beräkningen i stillbilder från 15:00 och 25:50 mot PDF; transkriptionen användes för att hitta demonstrationens mätning, argumentet om hårstråets kanter och klassens frågor.
- `Transkriptioner/240131 Diffraktion Fy2 2308.txt`: stöd för lokalisering; flera ord och namn är osäkra. Talen 123 cm, 2,6 cm, 2,0 cm, 650 nm och resultaten är bekräftade mot PDF/film.

| Betydelsebärande originalmoment | Plats i webblektionen | Status |
| --- | --- | --- |
| Koppling till förra lektionens interferens; frågor | 1, 3, 9 | Bevarat, tydligare startfråga |
| Nästa veckokoll omnämns | 9 | Veckokoll förläggs enligt plan, utan gammalt datum |
| Laser och två hårstrån, ett i taget; märk centralmaximum och första mörka lägen | 2–3 | Bevarad fysisk demonstration, elevens handling utskriven |
| Mät från hårstrå till skärm, 123 cm; två mörka markeringar 2,6 respektive 2,0 cm | 3, 6 | Bevarat, skillnaden mellan 2y och y förtydligad |
| Hårstrå likställs med enkelspaltens bredd för minimavillkoret | 5 | Bevarat, Babinets princip anges kort som förklaring |
| Jämför enkelspaltens mörka minima med dubbelspaltens ljusa maxima | 3, 5, 9 | Bevarat och avgränsat |
| Ljusminima: d sin αₖ = kλ; k = 1; λ = 650 nm; d söks | 5, 7–8 | Bevarat före användning |
| Vinklar arctan(1,3/123) = 0,61° och arctan(1/123) = 0,47° | 6 | Bevarat i fulla led, med gradläge |
| Originalet anger 61,3 µm respektive 79,2 µm, A tunnare och bredare mönster | 7–8 | Metod och slutsats bevarade; A:s slutsiffra rättad till 61,1 µm med originalets avrundade 0,61° |
| Mindmap före lektionen, begreppsanteckning | 9 | Länk bevarad; gemensam begreppsbild utan kopierad PDF |
| Läs s. 230–234 utan doppler på s. 231, gör 421–423; 424–427 ingår inte | 9 | Verifierat mot aktuell bok och plan |
| Nästa lektion i gammal PDF: brytningslagen | 9 | Planens CD-laboration placeras först; brytningslagen anges därefter |
| Sammanfattning | 10 | Tre individuella kontroller mot målen |

## Didaktisk förbättring och ämneskontroll

Sida 4 är en styrbar, idealiserad intensitetsprofil, inte en ersättning för lärarens laser. Först ska eleven förutsäga effekten; markeringarna för de mörka lägena visas efter ett klick. Profilen beräknas som `(sin β/β)²` med `β = πd sin(arctan(y/L))/λ`; första minimum är vid `y = L tan(arcsin(λ/d))`. Med d = 65 µm, λ = 650 nm och L = 123 cm blir y cirka 1,23 cm. Dubbla y är bredden mellan de första mörka lägena. Figurens vinklar och avstånd är schematiska och axelns cm-skala hålls konstant när reglagen ändras.

Fråga och figur kommer före facit. Lösningen för varje hårstrå visas sammanhängande på en bild. 0,61° och 0,47° är lärarens avrundade mellanvärden. En oberoende räkning ger **650 nm / sin 0,61° = 61,1 µm**, medan originalet skriver 61,3 µm; för J ger 650 nm / sin 0,47° = 79,2 µm. A:s räknefel är korrigerat utan ändrad metod. Direkt beräkning från mätvärdena utan avrundning i vinkelsteget ger cirka 61,5 µm för A.

Ingen Socrative finns i originalet för denna lektion. Filmfilen med lektionsinspelningen ligger utanför elevsidan; de uttryckliga YouTube-länkarna används som förberedelse. Den fysiska demonstrationen har säker hantering av laser som lärarens ansvar.

## Slutkontroll

- [x] Originalmomenten ovan har plats i elevflödet, med planens undantag.
- [x] Formeln införs före beräkningen; båda fulla beräkningskedjorna och enheterna granskade. Originalets 61,3 µm korrigerat.
- [x] Tre elevmål har motsvarande individuell slutkontroll.
- [ ] Browser-QA i 390×844, 768×1024, 1280×800 och 1920×1080; skärmbilder inspekterade.
- [ ] Relevant CI och publicerad Pages-version verifierade på samma commit.

Status: **utkast tills browser-QA och publicering är verifierade**.

## Förnyad publiceringsgranskning 2026-12-01
Tidigare film-, PDF- och bokgranskning ovan är underlag för riktade rättningar. Elevens parallella mindmap och nästa lektions film är borttagna enligt senare lärarbeslut; aktuell repetitionslänk kvar. Interna källnotiser är borttagna. Lösningskedjorna döljs nu faktiskt även före klick (CSS-regel rättad), och testet kontrollerar synlighet och verklig navigering. Streckade hjälplinjer markerar riktningar till minima, inte ljusstrålar. Ingen ändring av metod, demo, mätvärden, uppgifter eller mål. Originalfilerna kunde inte återöppnas i denna nya granskning; tidigare detaljerad källkarta gäller. Ny browser-QA och visuell slutkontroll återstår före officiell publicering.

## Lärarens korrigering 2026-12-02 – levande klassrumsmätning och tavellösning
Dagens elevers hårstrån mäts och beräkningar görs på tavlan med stöd av webblektionens härledda formler. Historiska mätdata i källkartan ovan utgör dokumentation, inte elevinnehåll. De tas bort helt ur lektionen inklusive slutkontrollen. Ingen digital inmatning eller automatisk beräkning införs.

| Originalmoment | Ny plats | Status |
|---|---|---|
| Förutsäg tunnare/tjockare hårstrå | 1 | Bevarat |
| Laser, två hårstrån, markera första minima och mät L samt 2y | 2–3 | Bevarat; mätvärden tas under passet |
| Minima jämfört med maxima, enkelspaltsvillkor och Babinet | 3–4 | Bevarat |
| Mättriangel, halvering av bredd, tan α=y/L, α=arctan(y/L), d sin α=kλ, d=kλ/sin α, k=1 | 5 | Samlad figur och komplett symbolisk härledning |
| Två beräkningar och jämförelse | 6 | Samma metod med dagens värden på tavlan, enligt uttryckligt lärarbeslut |
| Läsning och bokuppgifter | 7 | Oförändrat |
| Slutkontroll | 8 | Dagens data i stället för historiska värden |
| Interaktiv intensitetsprofil | 9 | Frivillig repetition; tydligt avskilda syntetiska modellvärden, inte mätdata |

Ämneskontroll: α mäts från centralaxeln, y är halva bredden mellan minima, L mäts från hårstrået till skärmen. Första minimum k=1. Full beräkningskedja med arctan och sin bevarad; ingen småvinkelapproximation eller annan elevmetod tillagd. Vinkeln behålls oavrundad för att undvika avrundningsfel. Tidigare källkontroll av film/PDF och bokuppgifter återanvänds; originalfilerna kunde inte återöppnas i denna riktade revision. Ny browser-QA och visuell kontroll krävs före publicering.

Mätfiguren återkommer även på tavlans referensbild (6), tillsammans med de tre slutsambanden. Halveringen skrivs som y = uppmätt bredd / 2. Ingen elevinmatning.
