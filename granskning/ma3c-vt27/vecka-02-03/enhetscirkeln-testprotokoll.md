# Enhetscirkeln – kontrollprotokoll

Basrevision 4d7188dde2e465ffeaae7dcaeb10cbecbacf679b. Status KONSTRUERAD – GRANSKNING ÅTERSTÅR. Ingen publicering.

## Utförda kontroller

Den riktade matrisen passerade Chromium och WebKit vid 320, 390, 768, 1280 och 1920 px, 91 kontroller per körning. Testet inkluderar båda visningslägena, konstruktionens tolv steg, ändrad radie med konstant vinkel, koordinater och kvadranter, odefinierad tangens, nollvisning, direkt pekarstyrning, kumulativa lösningsled, befintliga varvknappar, stoppunkt, 20 begrepp med figurer, bevarat bildläge vid begreppsval, tre avatarreaktioner och reducerad rörelse. Fokus får inte öppna facit.

Efterföljande typografiska förbättringar omfattar fem lösningssteg med separerade ekvationer och läsbarare etiketter. Statisk källjämförelse verifierar samma symboler och tal i dessa steg. Ny CI kör riktade tester på PR-versionen.

Alla 15 bilder med öppnade lösningar, bevis och modellager passerade sidbreddskontroll i Chromium och WebKit på 320 och 1280 px. Detta ger 60 öppnade vyer. Skärmbilder sparades under /tmp/circle-open-*.png. Individuell granskning av mobil- och datorbilder gav rättelser av spaltplacering, överlappande koordinatetiketter och för långa decimaletiketter. Fysisk projektor och elevprövning har inte genomförts.

Kapiteltestet passerade nio lektioner i Chromium vid 390 px. Vecka-2-testet passerade fem moduler i båda motorerna vid 390 px. Det inkluderar begreppssökning, figurbyte och avsiktlig navigation. Sju panelsynkar, lektionsstandard, sökning, katalog och publiceringspolicytester passerade lokalt. Jaflas statiska motorprov passerade 1584 genererade svar, 804 felsvar, 12 tvetydiga svar, 1584 diagnosfall och 4688 kontrollfrågor.

Samtliga 57 äldre uppgifters korrektmarkerade svar och fulla lösningsled har genomlästs mot cirkelekvationen, koordinatdefinitionerna, symmetrierna och varvräkningen. Fem steg har endast fått separata MathML-block. Frågor, svar och matematiska metoder är bevarade. Oberoende räkning av nya modellfall och huvudexempel finns i källtestet.

## K01–K26

| Kontroll | Status | Belägg och avgränsning |
|---|---|---|
| K01 | EJ KONTROLLERAD i full omfattning | Befintlig webblektion, styrdokument, planering och tidigare överlämningar lästa. Original och faktisk bok saknas. Reservregeln används. |
| K02 | PASS | Pythagoras → radie 1 → koordinater → symmetrier → arcus → hela varv bevarat. |
| K03 | PASS för tillgängligt stoff | Huvudexempel omräknade, 57 uppgifters svar/led genomlästa, nya geometrier verifierade. |
| K04 | PASS | Cirkelekvationens härledning, trigonometriska ettan och speglingsbevis. |
| K05 | PASS | Tre ursprungliga mål och individuell tredelad kontroll kvar. |
| K06 | PASS med kvarstående lärarfråga | Stegvis huvudspår, valbara lager, återblick och stoppunkt. Passlängd saknas och tidsförslag kräver lärarbeslut. |
| K07 | PASS i provade vägar | Kumulativa led och avsiktlig återkoppling, Jaflas bedömningsmotor oförändrad. |
| K08 | PASS | Ursprungliga uttryck och lösningsordning bevarade. |
| K09 | PASS i granskade vyer | MathML i nya huvudmodeller, separata ekvationer och rättade figuretiketter. Oberoende visuell slutkontroll återstår. |
| K10 | EJ KONTROLLERAD mot bok | Sidor och samtliga nivåintervall enligt uppdrag och planering. Ingen gissad omfördelning. |
| K11 | PASS | Socrative 326 och 329 med fulla befintliga namn/koder, bokarbete och läxa kvar. |
| K12 | PASS | Figurbehov kartlagt i bildkartan. |
| K13 | PASS | Exakt cirkelradie, skalning, tecken och projektioner omräknade. |
| K14 | PASS | Samma givna exempel och koppling mellan uttryck och figurer. |
| K15 | PASS | Konstruktion och beräkning byggs kumulativt. |
| K16 | PASS | Reglage, pekarstyrning, lager och återställning provade. |
| K17 | PASS | Manuellt tempo, tillbaka/reset. Avatarrörelser är korta och stängs av vid reducerad rörelse. |
| K18 | PASS i riktad regression | Gemensam motor, fokus av som standard och Visa alla öppnar inte facit. |
| K19 | PASS i granskade vyer | Etiketter och spaltplacering rättade. Naturlig vertikal rullning behövs när allt öppnas. |
| K20 | EJ KONTROLLERAD i full oberoende omfattning | Två motorer och fem bredder, båda lägen. Öppnade vyer i två bredder. Separat oberoende slutgranskning och fysisk utrustning återstår. |
| K21 | PASS i provade vägar | Navigation, tangentbord, pekare, lager, reset och Jafla. |
| K22 | PASS | Maskinell före/efter-jämförelse och dokumenterade formateringsändringar. |
| K23 | LOKALT PASS | Källkort, digest, katalog och policytester uppdaterade. CI avläses separat. Inga AI-godkännanden. |
| K24 | PASS lokalt | Fynd och rättelser dokumenterade nedan och i överlämningen. Gemensam fellogg uppdateras efter lärarens godkännande. |
| K25 | PUBLICERING BEGÄRD | Läraren har begärt publicering. PR-CI och Pages verifieras på slutlig revision. |
| K26 | PASS | Beständig bildkarta, tester, källmanifest, tidsförslag och nästa steg. |

## Fynd och rättelser

- Cirkelns punkt på bild 2 låg något innanför den ritade radien. Koordinaterna rättade till exakt avstånd 128.
- Koordinatetiketterna C och P överlappade eller klipptes. Placering och etikettutrymme justerade.
- Konstruktionens förklaringar hamnade långt under figuren. De ligger nu i beräkningsspalten.
- Fullprecisionsvinklar blev för långa och klipptes. Figurtext avrundas och använder approximationstecken, medan geometrin behåller full precision.
- SVG-attributet för vinkel kolliderade med befintliga vinkelknappar. Det heter nu data-unit-angle.
- Äldre tester förutsatte alltid synliga projektioner och dubbla extramodeller. De provar nu aktiva lager och huvudmodellens geometri med oförändrad matematisk tolerans.
- Pekartestet tillåter en grads avvikelse vid fysisk pixelupplösning. Modellens koordinater kontrolleras fortfarande numeriskt mot den faktiskt valda vinkeln.

## Reproduktion

Starta lokal server på port 8123. Installera Playwright 1.56.1 och aktuell Chromium/WebKit. Kör källtestet med Python och webbläsartestet med ENGINE och WIDTH.

```sh
python3 .github/qa/ma3c-vt27-enhetscirkeln-source.py
ENGINE=chromium WIDTH=390 node .github/qa/ma3c-vt27-enhetscirkeln.cjs
ENGINE=webkit WIDTH=320 node .github/qa/ma3c-vt27-enhetscirkeln.cjs
node .github/qa/jafla15-week.cjs --static
node jafla/pedagogik/sync-jafla15.mjs --check
node jafla/kunskap/build-catalog.mjs
node jafla/kunskap/test-search.mjs
node jafla/kunskap/test-publication.mjs
```
