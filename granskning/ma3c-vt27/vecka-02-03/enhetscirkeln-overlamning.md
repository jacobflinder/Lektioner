# Enhetscirkeln – VT27

SLUTGRANSKAD PÅ TILLGÄNGLIG KÄLLA – PUBLICERAD I PR 623.

Lektion den 15 januari 2027, `mato1c/kapitel-4/enhetscirkeln/`. Arbetsgren `draft/ma3c-enhetscirkeln-vt27`. Bas `4d7188dde2e465ffeaae7dcaeb10cbecbacf679b`. Tidigare överlämningar har lästs. Lektion två ingår i samma slutgranskning.

## Metod och källor

Befintlig tidigare granskad webblektion används enligt grundinstruktionens reservregel. Ingen ny original- eller bokattest. Alla 15 bilder, ursprungliga MathML-uttryck, givna exempel, båda Socrative-momenten och Jaflas äldre uppgifter och svar bevaras. Kursplaneringens datum och uppgifter är oförändrade. Nivåerna är 4203–4208, 4209–4213 och 4214–4215, minst två hela nivåer med alla deluppgifter. Boksidor enligt uppdraget är 222–225.

## Bildkarta och elevperspektiv

A avser svaga förkunskaper, B klassgenomgång, C fördjupning och D självstudier.

| Bilder | Bevarat och tillagt | A–D |
|---|---|---|
| 1–3 | Pythagoras, cirkelns ekvation och radien 1. Termmarkering och öppningsbar härledning tillagd. Ritad punkt på bild 2 justerad exakt till radien 128. | A/D får koordinatskillnader och positiva avstånd förklarade. B kan markera varje term. C kan generalisera till andra centrum. |
| 4 | Tolv konstruktionssteg, konstant 40° vid skalning från radie 1,35 till 1, därefter andra kvadranten. Trigonometriska ettans befintliga härledning kvar. | A får ett steg i taget. B ser samtidig geometri och kvot. C får teckenutmaning. D kan gå tillbaka och återställa. |
| 5–6 | Befintlig modell och värden kvar. Lager för radie, hjälptriangel och projektioner, exakta vinkelval, pekarstyrning, föregående punkt och återställning tillagda. | A isolerar ett samband. B förutsäger tecken. C jämför kvadranter. D får koordinat- och tangensavläsning. |
| 7–8 | Befintliga speglingar och ursprungspunkt kvar. Geometriska bevis öppnas separat. | A/D kan följa koordinatbytet. B förutsäger före spegling. C motiverar sambanden. |
| 9 | −35° och 325° kvar. Väg, riktning och slutpunkt visas med egna klick. | Samma slutpunkt skiljs från olika rotationsvägar. |
| 10–11 | sin v=0,4 och cos v=−0,2, inklusive negativ arccos-vinkel plus 360°, kvar. Kumulativa lösningsled och skärningslinjer tillagda. | A följer ett mellanled. B gör eget försök. C motiverar andra vinkeln. D kan börja om. |
| 12 | Socrative 326 och bokarbete kvar. Naturlig stoppunkt och direkt återupptagning på bild 13 tillagd. | Elever antecknar aktuell bokuppgift och kan fortsätta utan att börja om. |
| 13–14 | 40°, 400°, −320°, perioden och båda lösningsserierna kvar. Återblick och styrda rotationsvyer tillagda. | n förklaras som helt antal varv med tecken. |
| 15 | Socrative 329, mål, kontroll, boknivåer och läxa kvar. | Befintlig individuell avstämning bevaras. |

## Jafla

Fjorton nya frågor har lektionsspecifika begrepp, alias, förklaring och kontrollfråga. De sex befintliga begreppen och deras figurer bevaras. Figurleverantör använder cirkel och projektioner, med aktuella exempelvärden för sinus- och cosinusekvationerna. Grundförklaringar utökade utan ändring av frågor, svar, facit, parser eller diagnostik. Begrepp är lokala källdata och synkbyggaren använder en avgränsad circle-adapter. Övriga sex panelers bytes återställs och synkkontrollen passerar.

Det tidigare extrafigurpaketets automatiska dubblering i elevvyn avaktiveras endast för denna lektion. Biblioteket finns kvar för Jafla. Exakt HTML och den nya visualiseringens blob kontrolleras av Jaflas källspärr.

## Konkret förslag om tid

Detta är ett förslag som kräver lärarbeslut om det ska ändra den schemalagda fördelningen.

- 15 januari kan fokusera på bilderna 1–12, Socrative 326 och sammanhängande bokarbete.
- 19 januari kan börja med återblick på bild 13, behandla periodicitet och båda serierna, därefter Socrative 329. Detta skulle ta tid från nästa planerade moment och måste beslutas av Jacob.
- 21 januari är redan planerad som Extra tid och kan i så fall ta återstående arbete med trigonometriska ekvationer. Detta förslag flyttar inte areasatsen den 22 januari.

Ingen sådan omfördelning är genomförd. Bild 12 är användbar som stoppunkt även inom samma lektion. Huvudspåret kan använda färre öppnade fördjupningar för att skydda boktiden. Nästa webblektion om trigonometriska ekvationer behåller sin befintliga återblick på samma sinus-/cosinusexempel.

## Faktiska kontroller

Den riktade matrisen passerade 10/10 körningar, Chromium och WebKit vid 320/390/768/1280/1920 px, 49 kontroller per körning. Geometri, kvadranter, odefinierad tangens, nollvisning, steg/reset, stoppunkt och Jaflas begrepp ingår. En efterföljande layoutjustering flyttar konstruktionens text och uttryck till samma spalt som beräkningen. Efter layoutjusteringen passerade den utökade matrisen 10/10 med 86 kontroller per körning, inklusive 20 begrepp (sex tidigare och fjorton nya), klassrumsvy och fokus. Senare typografiska rättelser och reaktioner följs upp i slutmatrisen.

Oberoende kontroll gav arcsin(0,4)≈23,58° och 180°−v≈156,42°, arccos(−0,2)≈101,54° och −v+360°≈258,46°. 40°, 400° och −320° har samma koordinater. Bild 2:s rättade punkt ligger exakt på cirkeln inom numerisk tolerans. Alla ursprungliga MathML-element och samtliga äldre Jafla-frågor och svar är oförändrade enligt maskinell jämförelse. Fem befintliga lösningssteg delar två kompletta ekvationer i separata MathML-block, med oförändrade symboler och tal verifierade som tokenföljd.

Statisk Jafla-regression passerade 1584 genererade svar, 804 avrundade felsvar, 12 tvetydiga svar, 1584 diagnosfall och 4688 kontrollfrågor. 265 äldre uppgifter strukturkontrollerades. Samtliga 57 äldre uppgifters korrektmarkerade svar och fulla lösningsled har därutöver genomlästs mot cirkelekvationen, koordinatdefinitionerna, symmetrierna och varvräkningen. Inga ändrade facit. Lektionsstandard och sju panelsynkar passerade. Mobil- och projektorbild av bild 4 har inspekterats och spaltplaceringen förbättrats därefter.

## Avslutad lokal kontroll

Huvudmodellens matematik, styrning, klassrumsvy och Jaflas begrepp har kontrollerats på tillgänglig källa. Ingen ny bok-, original-, projektor- eller elevattest. Källkort och granskningsposter är versionsbundna utan ny AI-attest. PR-CI och Pages har verifierats på slutlig revision enligt K25. Tidsfördelningen kräver lärarbeslut.

Fullt öppnade vyer passerade sidbreddskontroll på alla 15 bilder i Chromium/WebKit vid 320 och 1280 px, totalt 60 öppnade vyer. Skärmbilder finns i testmiljön under /tmp/circle-open-*.png. Individuell slutkontroll visar sinus och cosinus i separata MathML-block. Tal och metod är oförändrade.

Jaflas avatar har tre korta rörelser efter bedömda försök, med varierad uppmuntran och utan loopar. Reducerad rörelse ger stillbild. Rendererfunktionen provad för tre skilda reaktioner och reducerad rörelse, separat från bedömningsmotorns statiska tester. Kapitelregressionen passerade samtliga nio lektioner i Chromium 390 px. Vecka-2-regressionen passerade fem moduler i båda motorerna vid 390 px, inklusive fria begreppssökningar och navigation. Testernas tidigare förväntningar på dubbla extramodeller och alltid synliga projektioner har ersatts av prov på huvudmodellen och aktiva lager.

Se även enhetscirkeln-testprotokoll.md för K01–K26 och rättelsehistorik.

## Publiceringsbevis

[PR 623](https://github.com/jacobflinder/Lektioner/pull/623) sammanslagen som `c40a8f965a1f6dbad9e16dd10e53025a32d4761f`. Alla 12 PR-körningar passerade på `0c2717b14d4e0c8cba10c48f7a0a9145f63d7222`. [Publicerad Ma3c-kontroll](https://github.com/jacobflinder/Lektioner/actions/runs/51839796606) passerade. HTML, vidareutveckling, Jafla-data och Jafla-paneler matchade revisionen byte för byte över HTTPS. Navigation provades i Chromium och WebKit på båda publicerade adresserna utan JavaScript-fel. Den breda [webbkontrollen](https://github.com/jacobflinder/Lektioner/actions/runs/51839796496) kördes om efter HTTP 429.
