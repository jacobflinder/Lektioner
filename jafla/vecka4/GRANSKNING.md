# Lokal granskning – vecka 4

2026-12-17. Uppdrag: Jafla 1.0 och 1.5 för samtliga vecka 4-lektioner. Undervisningsbas: main `592c6edd5fe49d9514fe96787304dff863ef68f9`, även senaste hämtade main under granskningen. Denna rapport gäller tillägget, inte en ny slutattest av hela de äldre webblektionerna.

## Bildvis källkarta och ämnesgranskning

| Lektion | Bilder | Träningsområden | Metod, villkor och visuellt behov |
|---|---:|---:|---|
| Fusion och fission | 10 | 5 | Reaktionstyp, neutroner, moderator/styrstavar/kylning, repulsion, massdefekt. Atom-/kärnmassor får bara blandas när elektronbidragen balanserar. Kärnfiguren är schematisk; generationstillväxt uttryckligen en räknemodell. |
| Medicinska metoder | 11 | 6 | Källa–växelverkan–detektor för fem metoder. PET:s två fotoner är en idealmodell, inte två garanterade registreringar. Dos per massa; lokal notation för strålningsviktfaktor bevarad. Originalets bilddemo kopieras från synlig SVG. |
| Växelström | 10 | 7 | Flöde kontra ändring, sinusform, periodtid, effektiv-/toppvärde och resistiv effekt. Effektivvärdesfaktorn förutsätter sinus. Ideal transformator är frivillig som i källan. Grafen visar en period med normaliserad tidsaxel. |
| Elektromagnetiska vågor | 10 | 7 | Vågsamband, prefix, frekvens vid materialgräns, intensitet, ideal sfärisk spridning, polarisation och vågfronter. Foton- och vågbeskrivning ställs inte upp som logiskt uteslutande. Våglängdsfigur är lägesbild. |
| Sinussatsen | 8 | 5 | Motstående par, höjd, vinkelsumma, exakta sinusvärden och gradläge. Bildens hörn/sidor och höjd följer samma beteckningar som beräkningen. |
| Sinussatsens två fall | 9 | 3 | Spetsig/trubbig given vinkel, höjdjämförelse, stråle kontra hel linje och båda kandidaternas vinkelsumma. Cirkelradie och sidlängder stämmer med faktisk geometri. |
| Cosinussatsen | 9 | 4 | Mellanliggande vinkel, projektion, spetsigt/trubbigt bevisfall, Pythagoras, positiv rot och arccos. Inga nya negativa sidlängder eller ogrundade specialfall. |
| Permutationer | 10 | 5 | Ordnade val, partiella permutationer, tom ordning, identiska bokstäver och par kontra roller. Egna små tal och exakta fakultetskvoter. |
| Kombinationer | 10 | 4 | Grupper utan ordning/repetition, symmetri, åtskilda fall och kombinerade gruppval. Originalets bokexempel 1158 kopieras inte till nya uppgifter. |
| Kombinatorik och sannolikhetslära | 11 | 7 | Händelser, slantträd, urval utan återläggning, fyrfältstabell, repetition utan ordning, rotationsidentifiering och rent kombinatoriska femkortshänder. Typantal och antal val förklaras, även när fler kulor än smaker väljs. |

Varje enskild bild har dessutom eget fokus, modell och träningskoppling i `support-map.json`; motsvarande elevtext finns i `support.js`. Befintliga definitioner, härledningar, filmer, uppgifter, läxor, lärarstöd och aktiviteter bevaras byte för byte. Metodtrogen vidareutveckling: egna talvarianter, kompletterande resonemang, bilder och mellanledskontroller. Ingen föreslagen metodavvikelse. Full originalfilm-/PDF-/bokomgranskning har inte gjorts; webbaslinjen är granskningsunderlaget för tillägget.

## Kontroller och faktiskt utfall

- `check.cjs`: 53 områden med 12 varianter vardera, 456 numeriska/vinkelkontroller och 180 begreppsversioner. Fakultetsparser, otillåten/tvetydig syntax, exakta kvoter och UTF-8 SHA-256. Oberoende räkning av gruppurval, ordningar, bokstavsföljder och smakfördelningar. Alla 2 598 960 femkortshänder enumererade: 624 fyrtal och 3 744 kåkar.
- `check-source.cjs`: 26 unika HTML/JS-källor (33 lektionsbundna filkopplingar) exakt bevarade efter borttagning av laddningstaggen i tio HTML-filer. 98 bildkopplingar. Runtime-fingeravtryck och hashfunktion måste överensstämma med testade manifest/versioner.
- `check-integrated.mjs`: alla 98 bilder i faktisk Chrome och WebKit; kontext, eget exempel, bildbyte, gamla övningars borttagning och skyddade kontroller.
- `check-browser.mjs`: 212 område/bredd-kombinationer per motor, Chrome och WebKit. Rätt/fel/otolkbar syntax, MathML-förhandsvisning, kumulativa steg, mellanled, oförändrat svar vid återgång och ny uppgift.
- `check-layout.mjs`: 40 lektion/bredd-kombinationer per motor, samtliga åtta hjälplägen. 390×844, 768×900, 1280×800 och 1920×1080; hjälpramarnas höjd, sidbredd och gamla uppgiftstillstånd kontrollerade.
- `check-state.mjs`: Chrome och WebKit. Sparat svar och öppnade steg vid hjälpväxling/stängning; nytt självtest och stöd först efter eget försök; Escape och fokusåtergång. Ändrad rubrik och ändrad källtext med oförändrad rubrik stoppar föråldrat stöd. Medicinsk figur följer PET-valet, behåller bakgrunden och kan förstoras på mobil. Gemensamt fokus, 20 %, tangentbordslista och övningsramens visningsläge kontrollerade.
- `check-geometry.mjs`: 36 oberoende kontroller av ritade cirkelskärningar, vinklar, höjdkvot, synliga MathML-etiketter och helt inrymt slantträd.
- `check-lesson-structure.mjs`: befintliga `lesson-standard.py` godkänner de tio faktiskt renderade lektionerna. Direkt körning på Fy1:s statiska HTML kan inte se de JavaScript-byggda bilderna och rapporterar därför saknade bilder; samma oförändrade källa prövas här efter rendering. Inga sådana kontrollkrav har tagits bort.
- `check-view-modes.mjs`: 38 kombinationer av befintligt visningsläge och bredd; klassrum/repetition där originalet erbjuder detta, hjälp och fokusåtergång i mobil- och datorvy. Ma3c:s lärarreglage provas i den befintliga vyn `?larare=1`.
- Äldre `jafla/vecka3/check.cjs`: fortsatt 112 godkända numeriska/vinkelkontroller. Delad vecka 2-/3-kod och fokusmotor är oförändrade.
- Kunskapssynk: katalogbyggare, test-search, test-publication och check-publication godkända lokalt. 28 exakta käll-/täckningskopplingar uppdaterade efter bytejämförelse. Inga nya AI-godkännanden.

AI har öppnat och visuellt granskat verkliga skärmbilder: höjd och etiketter på mobil, cirkel/stråle på 768 px, cosinussats och fullständiga räkneled på 1280 px, fakulteter på mobil, repetition utan ordning på 1920 px, sinusspänning och den korrigerade mörka medicinska figurkopian. Före-/efterbilder och faktiska synliga fönster har granskats. Detta är inte en visuell attest av samtliga möjliga kombinationer, fysisk iPad/projektor eller lärarens klassrumsprövning.

## Kravspårning

| Krav | Belägg och gräns |
|---|---|
| K01–K05; J15-01–03 | Versionsbunden webbkällkarta och ämnesjämförelse ovan; alla originalbytes bevarade. Ingen ny originalattest. |
| K06–K08; J15-04, 13–15 | Åtta vägar, eget försök, stegvis kumulativ lösning, skyddade Socrative-/slutbilder och bevarat svar. |
| K09; J15-05–08 | Exakt numerisk/radikal motor plus begränsade fakultetskvoter; båda vinklar kontrolleras. Begärd enhet anges intill fältet; inga generella påståenden om symbolalgebra eller enhetstolkning. |
| K10–K11 | Oförändrade bokuppgifter, måluppgifter, läxa och Socrative. Ma5 behåller samtliga NOKflex-uppgifter och minst tre av fem nivåer. |
| K12–K17; J15-16–18 | Käll-SVG, egna geometrier, faktiska skärmbilder och mätningar. Källdemons ordinarie interaktion bevaras. Canvas/externa demos och alla animationsögonblick är inte nygranskade av kopieringsfunktionen. |
| K18–K21; J15-09–12, 19–20, 23 | Fyra bredder/två motorer, relevant feldiagnos, mellanled och fokusåtergång. Täcker kända uppgiftstyper; inte alla tänkbara resonemangsfel eller lärandeeffekt. |
| K22; J15-21–22 | Fryst befintlig grundmotor, separat bounded-parser, endast lokal kod, inga elevsvar lagras/skickas till tjänst. Källkontroll gör lokala GET-anrop utan elevsvar. Fokusinställningar är visningspreferenser. |
| K23–K24; J15-24 | Versionssynk och [V4-fellogg JAF-V4-001–005](FELLOGG.md). Ingen förnyad AI-attest. |
| K25–K26 | Lärarens publiceringsbeslut 2026-12-17. Reproducerbart CI-jobb finns; Actions, Pages och publicerad SHA kontrolleras i publiceringssteget före slutrapport. |

Ma5-specifikationens 25 avsnitt tillämpas på tillägget genom källkarta, metodbevaring, egna tydligt avgränsade uppgifter, n/k-villkor, fullständiga MathML-led, tänketid och granskade vyer. Denna tekniska utvidgning ersätter inte den separata original-/bok-/klassrumsgranskning som krävs för en ny fullständig kursattest.

Läraren beställde publicering 2026-12-17 efter den lokala leveransen. Actions och samma revision på Pages ska verifieras före slutrapport. Lärar-/klassrumsprövning är ännu inte genomförd. Ingen ändring av Jafla 2.0-servern eller den lokala vecka 3-jämförelsen.

Publiceringsgranskning 2026-12-18: historiska fokus-/källtester har en uttrycklig kompatibilitetskontroll för exakt V4-tagg. Mutationsprov verifierar att undervisningsändringar och främmande skript fortfarande upptäcks. `check-projector.mjs` mäter tilläggets verkliga höjdpåverkan; Jafla får inte öka sidans eller lektionsinnehållets höjd. Den separata fullständiga Jafla-integrationen behåller alla tester. Se V4-fellogg 005 för befintlig Mac-avvikelse på 2 px i originalet.


## Tillägg: HT 2026 till höstlovet

- Källbunden Jafla-knapp finns på 51 nya HT-sidor; ytterligare åtta Fy2 kapitel 2-sidor använder sitt befintliga bildspecifika stöd. Tillsammans täcks alla 59 planerade sidor efter augusti.
- Den aktiva bilden skickar synlig lektionstext, MathML och figurer till Jafla. Stödets beräkningsrader visas stegvis; figuren uppdateras när den synliga lektionsbilden ändras. Dolda facit, stängda lösningar och lärarstöd filtreras fortsatt bort. Övningshjälpen kräver ett eget första försök och visar sedan steg ett i taget.
- Startfråga och klickbar återblick är tillagda på 46 Ma3c-, Ma4- och Fy1-sidor. Fy2:s 13 sidor hade redan en sådan koppling.
- Källmanifestet omfattar respektive lektionssida och de lokala scriptsidor den laddar. `build-live-source-versions.mjs --check` ska köras efter att manifestet har byggts.
- `check-ht-source.mjs` öppnar alla 51 nya HT-sidor i Chromium/WebKit vid 390 och 1280 px och kontrollerar Jafla-koppling, försök före hjälp, stegvis lösning, MathML, figur och startåterblick där sådan lagts till.


## Tillägg: HT 2026 efter höstlovet till jullovet

- Planeringarna innehåller 43 ordinarie webblektioner i perioden: Ma3c 16, Ma4 9, Fy1 10 och Fy2 8. Prov, veckokoll och extra tid är inte räknade som nya webblektioner. Fy1:s laborationsinstruktion ligger kvar separat.
- Samtliga 43 sidor får den gemensamma startbryggan med en kort återblick kopplad till föregående undervisningsmoment. Ordinarie lektionsbilder och innehåll är bevarade.
- Källbunden Jafla öppnas från alla 43 sidor och följer den aktiva bilden. MathML och synlig figur förs över till stödet. Matematiska och fysikaliska förklaringar visar fyra steg efter elevens eget försök; stödtexterna är ämnesspecifika för denna period.
- `live-source-versions.json` omfattar nu 94 HT-rutter. Manifestet binder varje sidkälla och dess lokala skript. `check-ht-source.mjs` verifierar aktivering, återblick, stegvis hjälp, MathML, figur och bredd vid 390 och 1280 px.
- Befintliga lektionssidor är baslinjen för detta tillägg. Det registrerar inte en ny fullständig original-/bok-/klassrumsattest för samtliga K01–K26; kursvisa innehålls- och interaktionsregressioner körs separat.


För lektionerna efter höstlovet laddas startbrygga och Jafla via den gemensamma fokusmotorn på en uttrycklig lista med 43 rutter. Därmed ligger sidornas befintliga HTML orörd; Jafla-manifestet verifierar varje sådan HTML-fil med dess Git-blob och verifierar övriga skript med SHA-256. QA:n väntar tills de dynamiskt anslutna kontrollerna har startat.
