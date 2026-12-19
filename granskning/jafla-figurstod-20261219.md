# Jafla – riktad granskning av källfigurer, 19 december 2026

Bas: PR #598, `7fb92a7c9cc198aa2b875d9c0ed59f645ce81cac`. Uppdrag: fortsätt det avbrutna arbetet och granska figurstödet extra. Detta är en riktad teknisk och visuell granskning av Jaflas återgivning av befintligt material för vecka 2–4 och Newtonpiloten. Den ger ingen ny fullständig original-/bokattest, generell standardattest eller klassrumsattest.

## Källkarta och före/efter

| Källa / representation | Före | Efter / klassning |
|---|---|---|
| Sju referenspaneler: samtliga befintliga ämnestexter, uppgiftsbanker, lösningskedjor och återkopplingar | Fanns före den gemensamma frågeguiden | Bevarat: bytejämförelse av hela panelen utanför genererad lokal guide, alla sju. Ingen ny uppgift, definition eller metod. |
| Sju referenslektioners befintliga startare | Befintlig navigation och pilotfunktioner | Bevarat utanför exakt delad figurkod och adapter. Navigation använder fortfarande lektionens egna kontroller. |
| Synliga SVG-figurer med matematiska etiketter | Kopian kunde tas före den efterföljande MathML-formateringen | Didaktiskt förbättrat: kopian följer också senare mutationer. XHTML/MathML behålls; native MathML sköter fraktioners och indexens storlek. |
| Vecka 3–4: ordinarie lektioner och källversioner | Versionsbundna webbunderlag | Bevarat: 87 respektive 98 uttryckliga bildkopplingar och bytekontroller passerar. Original-PDF/filmer är inte nygranskade. |
| Ma5 Lådprincipen, bild 2 | Befintlig HTML-modell, tre föremål i två lådor | Bevarat och synkroniserat: samma antal, aktuell fördelning; samtliga tio fördelningar har ett enhetsprov. |
| Ma5 Kombinatorik och sannolikhetslära, bild 6 | Befintlig fyrfältstabell med MathML syntes inte i Jaflas källkopia | Didaktiskt förbättrat: exakt synlig tabell återges inert, med samma fält och formler. Tabellen radbryts till högst 680 px med minst 18 px grundstorlek. Hela tabellen ryms i bred vy; smal vy kan rullas i sidled och förstoring finns kvar. |
| Inbäddade lokala modeller, exempelvis fission | Nuvarande synliga modell | Bevarat: observer följer även modellens egna dokument och senare laddning; ingen ny fysikmodell. Canvas fångas som ögonblicksbild vid befintliga händelser, inte löfte om varje animationsruta. |
| Dolda lösningar, feedback, skyddade kontroller och lärarmaterial | Undantas från kopiering | Bevarat. Regression injicerar ett dolt provobjekt i testmiljön och verifierar att det aldrig når kopian. Inga bedömningssvar tillförs. |
| Fokusläge | Källans nedtoning kunde bli permanent i kopian | Didaktiskt förbättrat: källans fokusnedtoning bakas inte in; Jaflas egen fokusmotor styr dess figur. Inga ändrade bakgrunder eller modellvärden. |
| Förstoring | Kunde återställas när en levande figur byttes | Didaktiskt förbättrat: oförändrade kopior renderas inte om; förstoring och knappfokus bevaras vid uppdatering. |

Ingen föreslagen metodavvikelse. Ingen ändring av ordinarie lektionsinnehåll, elevmål, bokuppgifter, Socrative, prov eller tillåtna lösningsmetoder.

## Bildvisa kontrollfall i frågeguiden

Testet `jafla/tests/local-guide-smoke.cjs` kontrollerar följande 25 frågor/bildkopplingar i 390, 768, 1280 och 1920 px, i båda motorerna. Det omfattar rätt bild, befintlig förklaring, läsbara bildresurser, MathML-etiketter där de finns, avatar och källfigur. Flera frågor hör till samma lektion. Dessa är riktade kontrollfall, inte en fullständig ny bild-för-bild-ämnesattest av alla lektioner.

| Lektion / fråga | Kontrollerad representation / avgränsning |
|---|---|
| Kärnreaktioner / massdefekt | Synlig källfigur, inga dolda räkneled |
| Aktivitet och halveringstid / aktivitet becquerel | Befintlig aktivitetsrepresentation |
| Induktion / Lenz lag | Synlig modell med aktuellt tillstånd |
| Rätvinkliga trianglar / motstående katet | Givna mått, vinkel och x; MathML-etiketter |
| Enhetscirkeln / sinusekvationen | Koordinatfigur och synliga etiketter |
| Exakta trigonometriska värden / halva kvadraten | Ursprunglig geometri och MathML |
| Newtons andra lag / kraftlagen | Befintlig kraftfigur |
| Strålning möter materia / joniserar | Befintlig jonisationsfigur |
| Stråldoser / absorberad dos | Ingen fristående källfigur på denna bild; befintlig definition och formel är förklaringsunderlaget |
| Trigonometriska ekvationer / lös en sinusekvation | Befintlig trigonometrisk figur och etiketter |
| Areasatsen / areasatsen | Befintlig triangel, samma sid- och vinkelbeteckningar |
| Induktion / magnetiskt flöde | Befintlig flödesrepresentation |
| Ma5 Introduktion / diskret kontinuerligt | Befintliga illustrationer |
| Lådprincipen / lådprincipen | Aktuell fördelning av exakt tre föremål |
| Multiplikations- och additionsprincipen / additionsprincipen | Befintlig figur |
| Fusion och fission / kedjereaktion | Synliga lokala modellfigurer; startläget, inte utlöst facit |
| Medicinska metoder / magnetkamera | Befintlig medicinsk modell |
| Avslutning elektromagnetism / effektivvärde | Befintlig växelströmsrepresentation |
| Elektromagnetiska vågor / våglängd | Befintlig vågfigur |
| Sinussatsen / sinussatsen | Befintlig triangel med etiketter |
| Sinussatsens två fall / två lösningar | Befintliga två geometriska lägen |
| Cosinussatsen / cosinussatsen | Befintlig geometrisk figur |
| Permutationer / fakultet | Ingen fristående figur på denna begreppsbild; befintlig definition och produkt behålls |
| Kombinationer / kombination | Ingen fristående figur på denna begreppsbild; befintlig formel och förklaring behålls |
| Kombinatorik och sannolikhetslära / fyrfältstabell | Befintlig tabell, samtliga formler och rubriker |

## Utökad inventering av figurkopieringen

Alla 259 lektionsbilder i de 24 berörda lektionerna inventerade i faktisk Chromium-rendering vid 1280×800. 115 bilder hade synliga direkta SVG/bild/canvas/tabell-resurser enligt samma synlighets- och skyddsfilter; ingen sådan bild gav noll kopior. Totalt 122 bilder gav en kopia, inklusive HTML-lådmodellen och figurer i lokala inbäddade modeller. Detta kontrollerar kopieringsluckor, inte att varje befintlig ämnesfigur är nyskapad eller fullständigt omgranskad mot originalfilm.

84 faktiska källfigursskärmbilder från frågeguidens 21 fall med figur × fyra bredder granskade i kontaktkartor, med fullstorlek för triangelmått, areasats, fyrfältstabell, lådmodell och fission. Tre begreppsbilder saknar fristående källfigur; de är dokumenterade ovan. Induktion har två kontrollfall, så 25 frågor omfattar 24 lektioner.

## Nya regressionsprov och faktisk granskning

`local-figures.cjs`: fem fall × fyra bredder. Kontrollerar sena SVG-/MathML-ändringar utan klick, skyddat innehåll, separat källfokus, tabellens rubriker och formler, tre bevarade föremål vid lådändring, faktisk bildavkodning, förstoring/återställning och sidbredd. Förstoring ska kvarstå även när källfiguren uppdateras. Skärmbilder sparas med `jafla-figure-*`; den bredare frågeguiden sparar `jafla-guide-*`.

Lokalt Chromium: 20/20 nya figurfall PASS. Föregående omgång av frågeguiden efter observatörrättningen gav 100/100 PASS; slutlig kod inklusive tabell och läsbarhetsrättelser ska också köras i CI. 301 sök-/enhetsfall, navigation, dubbel kontextbekräftelse och alla tio lådfördelningar PASS. Vecka 3: 112 numeriska/vinkelfall PASS. Vecka 4: 456 numeriska/vinkelfall och 180 begreppsfall PASS. Befintliga versionbundna källkontroller PASS.

Faktiska lokala renderingar inspekterade för triangelmått, areasatsens bokstäver, fyrfältstabell, lådfördelning och fissionsmodell i mobil och bred vy. Tidig tabellkopia blev för liten i bred vy. En efterföljande kopia krävde sidrullning även på dator. Sluträttelsen radbryter den befintliga tabellen till högst 680 px och mäter höjden, med minst 18 px grundstorlek och intern rullning bara när bredden kräver det. Test verifierar att hela tabellen ryms från 768 px och att formlernas faktiskt skalade grundstorlek är minst 16 px. GitHub-artifakterna ska ge slutliga WebKit- och fyrbreddsbelägg. Lokal WebKit-körning saknar systembibliotek; CI använder installerade beroenden. CI-run 50467614757 på 8d9e724d gav PASS även i WebKit; den sista tabellradbrytningen kräver ny omkontroll. Ingen lokal WebKit-PASS hävdas.

## K01–K26 för den riktade ändringen

| Krav | Utfall / belägg inom ändringens avgränsning |
|---|---|
| K01 | PASS, riktad källkarta – Bas 7fb92a7, befintliga källkartor och webbversioner; ingen ny original-/bokattest. |
| K02 | PASS, bevarande – Samtliga sju paneler byteidentiska utanför den delade frågeguiden; ingen ny norm. |
| K03 | PASS, ändringens modellfall – Tre föremål i samtliga tio lådfördelningar; befintliga oberoende numeriska prov PASS. Ingen ny uppgift. |
| K04 | EJ TILLÄMPLIGT på ny ämnesproduktion – Inga nya definitioner, satser, bevis eller härledningar; samtliga befintliga bevarade. |
| K05 | PASS, bevarande – Elevmål, ordning, start och avslut byteidentiska. |
| K06 | PASS, bevarande – Elevaktiviteter och eget försök oförändrade; förstoring och aktuell figur underlättar tolkning. |
| K07 | PASS, riktat facitskydd – Befintliga skydd kvar; regression med dolt provobjekt utanför alla kopior. |
| K08 | PASS, bevarande – Samtliga lösningskedjor i de sju panelerna byteidentiska utanför teknisk guide. |
| K09 | PASS, riktad typografi – MathML-etiketter, fraktioner och tabellformler bevaras; inga dubbla beräknade teckenstorlekar i MathML-barn. |
| K10 | PASS, bevarande – Bokuppgifter, läxor och nivåkrav oförändrade; ingen ny bokattest. |
| K11 | PASS, bevarande – Demos, laborationer, Socrative och praktiska instruktioner ändras inte. |
| K12 | PASS inom frågeguidens 25 kontrollfall – Behov och befintlig representation i tabellen ovan. Saknad fyrfältstabell tillförd från exakt källa; ingen påstådd full ny inventering av alla äldre slides. |
| K13 | PASS, källkopiering – Geometri och etiketter hämtas från samma befintliga figur. Lådmodellens tre föremål kontrollerade. |
| K14 | PASS, synkron figur – Senare MathML- och modelländringar följs; tabellen behåller samma celler och formler. |
| K15 | PASS, bevarande – Inga nya lösningslager; skyddade dolda led kopieras inte. |
| K16 | PASS, riktad dynamik – Nya prov för uppdatering utan klick och lådfördelning; inbäddade källdokument observeras. |
| K17 | EJ TILLÄMPLIGT på ny animation – Ingen ny tidsstyrd animation; befintliga kontroller och modeller ändras inte. Canvas är ögonblicksbild vid händelse. |
| K18 | PASS, riktat fokusprov – Källans nedtoning bakas inte in; Jaflas självständiga fokusmotor och kontroller behålls. |
| K19 | Riktat granskat, CI-omkontroll återstår – Faktiska lokala figurer granskade; tabellens litenhet rättad med radbrytning, läsbar grundstorlek, full breddpassning på större skärm och intern rullning på mobil. |
| K20 | Riktat Chromium granskat; WebKit återstår – Nya skärmbilder i fyra bredder; CI-artifakter krävs för båda motorerna. Ingen fysisk projektor-/klassrumsprövning. |
| K21 | PASS, riktade funktioner – Navigation, generation/index, förstoring, återställning och bibehållet knappfokus vid ny kopia. |
| K22 | PASS, före/efter – Exakt panel- och startarjämförelse, 87/98 bildkopplingar och bytekontroller; källfigurer bevarade. |
| K23 | PASS lokalt; CI återstår – Sju tidigare digester verifierade innan uppdatering; inga kort/godkännanden ändrade; lokal synk PASS. |
| K24 | ÅTGÄRDAD, slutomkontroll återstår – JAF-LOCAL-FIG-001/002 i felloggen. Stäng först efter slutlig renderad verifiering. |
| K25 | VÄNTAR – Sammanhållet paket med kod/test; Actions och Pages ska verifieras för exakt slutrevision. |
| K26 | PÅGÅR – Detta protokoll, fellogg och PR-status; ingen generell färdigattest eller klassrumsattest. |

## Publicering

På arbetsgrenen. GitHub-run 50467614757 på 8d9e724d är godkänd i Chromium och WebKit för 100 frågefall och 20 nya figurfall per motor. Vecka 3/4 och sampublicering är också godkända på den revisionen. Slutlig omkontroll av den efterföljande tabellradbrytningen och Pages-verifiering återstår. Stäng fynd JAF-LOCAL-FIG-001/002 först när den relevanta rättelsen är verifierad. Skilj teknisk publicering från tidigare kvarstående original-/didaktik-/klassrumskontroller.
