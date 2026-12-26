# Areasatsen – kontrollprotokoll VT27

Konstruktionsbas PR 625, 42da4d16. Publiceringsbevis finns sist i protokollet.

## Utförda kontroller

Den riktade matrisen passerade Chromium och WebKit vid 320, 390, 768, 1280 och 1920 px. Samtliga tio bilder navigerades och skärmbilder sparades. Testet provar tio konstruktionssteg, sid-/vinkelval, inverslösningens sju led, referensvinklar, lager, sparad jämförelse, exakta tvåfall, Jaflas 20 begrepp och dess ansträngningsbaserade minspel. En efterföljande matris öppnar alla lösningar och bevis före layoutkontrollen. Fullt öppnade vyer passerade i båda motorerna vid alla fem bredder. Inga JavaScript-fel eller horisontell sidskroll i dessa provade vägar.

Oberoende kontroll jämför modellens h med 6 sin A och dess area med kända värden vid 30°,60°,90°,120°,150°. Fotpunkt och höjdlinje kontrolleras numeriskt. Testet inkluderar yttergränserna 15° och 165°. Matematisk härledning av maxarean använder sin A≤1, inte bara numeriska reglagefall. Oberoende Pythagoras ger tredje sidornas längder från (10∓4,8)²+3,6², alltså √40 och √232.

Bildinspektion av mobil och dator gav rättelser av figurernas viewBox, etikettplacering och värdelegend. Figurerna och beräkningen ligger tillsammans i bred vy och under varandra i mobil. Alla sparade bilder har inte genomgått en separat oberoende bildgranskning.

Lektionskällans bevarande, syntax, kunskapskatalog, sökning och publiceringspolicytester körs med samma ändringspaket. Den första breda kapitelkörningen rapporterade två Q-funktionsfel i den oförändrade lektionen Tillämpningar och problemlösning, som använder annan Jafla-panel. Inga rättelser i denna andra lektions innehåll har gjorts. Omtestets resultat redovisas i PR:n.

## K01–K26

| Kontroll | Status och belägg |
|---|---|
| K01 | PASS för tillgänglig källa. Befintlig tidigare granskad webblektion och uppdrag lästa. Bok/originalfilm saknas enligt reservregel. |
| K02 | PASS på webbkällan. Vanlig area → sinus och höjd → substitution → exempel → invers → två fall. |
| K03 | PASS för genomräknade exempel och provade modellfall. 12² sin110°/2≈67,66 m². 5·11 sin120°/2≈23,82 cm². |
| K04 | PASS. Full höjd- och satskedja, trubbig motivering, samma-area-bevis och maxareabevis. |
| K05 | PASS. Samma tre mål samt individuell kontroll av höjd, area, invers och två vinklar. |
| K06 | PASS i provade vägar. Val, förutsägelse, eget arbete och valbara lager. |
| K07 | PASS i riktad matris. Återkoppling efter avsiktligt val/visning. Slutkontroll hålls separat. |
| K08 | PASS. Ursprungliga kedjor bevaras. Multiplikation och division i båda leden kompletterade. |
| K09 | PASS i inspekterade vyer. Semantisk MathML, separata rader och MathML-etiketter. |
| K10 | EJ KONTROLLERAD mot faktisk bok. Hänvisningar enligt uppdrag, hela nivåer och läxa kvar. |
| K11 | PASS på tillgänglig källa. PhET och Socrative 330 med namn/kod kvar. |
| K12 | PASS. Bildvis behovskarta i överlämningen. |
| K13 | PASS för provade figurer. Exakt trigonometrisk konstruktion och orundade vinklar. |
| K14 | PASS i nya modeller. Samma b,c,A,h och T i figur och beräkning. |
| K15 | PASS. Steg, lager och kumulativ algebra. |
| K16 | PASS för diskreta val, referensvärden, ändlägen och sparad jämförelse. |
| K17 | PASS. Manuell styrning, tillbaka och reset. Ingen automatisk rörelse. |
| K18 | PASS i riktad kontroll i Chromium/WebKit. Visa alla öppnade inte inversfacit. |
| K19 | PASS i inspekterade vyer efter rättelser. Naturlig vertikal mobilscroll behövs. |
| K20 | EJ KONTROLLERAD i full oberoende omfattning. Matris och valda bilder inspekterade. Ingen fysisk projektor/elevprövning. |
| K21 | PASS i riktade vägar. Full hjälpmedels- och oberoende granskning återstår. |
| K22 | PASS för raw-källbevarande. Dokumenterade formateringsändringar och nya modeller. |
| K23 | Fyra kort omgranskade, nytt maxareakort och källmanifest uppdaterade. CI avläses separat. Ingen AI-attest. |
| K24 | PASS för dokumentation och rättelser. MA3C-VT27-AREA-001/002 i gemensam fellogg. |
| K25 | Lokala prov och CI redovisas på slutlig PR. Publicerad kontroll är EJ TILLÄMPLIG i denna fas enligt PUBLICERA INTE. |
| K26 | PASS. Bildkarta, tester, källbegränsningar och nästa steg finns på arbetsgrenen. |

## Reproduktion

Starta lokal HTTP-server på 127.0.0.1 port 8123. Använd Playwright 1.56.1 och Chromium/WebKit. Kör `node .github/qa/ma3c-vt27-areasatsen.cjs`, `node jafla/vecka3/check.cjs`, `node jafla/vecka3/check-source.cjs` och befintliga vecka-3-prov med JAFLA_V3_ORIGIN. Skärmbilder sparas som /tmp/area5-*.png och i den riktade CI-körningens artefakt.

Komplettering. Omtestet av kapitlet passerade 8 617 kontroller över nio lektioner och fyra bredder i Chromium. Den tidigare Q-avvikelsen återkom inte. Långa formelkedjor visas i fullständiga, separata MathML-rader. Referensarea och enhet är bevarade och det tillagda avrundade slutsvaret är tydligt avskilt från mellanvärdet.

Riktat Jafla- och fokusprov passerade i Chromium och WebKit vid 390 px. Halveringens parallellogramfigur och isolering av sinus provades via begreppsval. Begreppsval bytte inte lektionsbild automatiskt. Felaktigt och korrekt eget svar fick samma ansträngningsinriktade uppmuntran och saklig matematisk återkoppling. Trigonometriska ekvationers 18 begrepp bevarades.

Slutmatrisen för aktuell kod passerade 10/10 i Chromium/WebKit vid 320/390/768/1280/1920 px, inklusive alla öppnade lösningar och bevis. PhET-länken kontrollerades och omdirigerar till den aktuella [Trig Tour-sidan](https://phet.colorado.edu/en/simulations/trig-tour). Själva externa simuleringen har inte interaktionstestats i denna miljö.

Vecka-3-integrationen passerade 87 bildkopplingar, åtta hjälplägen, återställning och skyddade slutbilder i Chromium och WebKit. Ändlägena 15° och 165° samt 90° inspekterades i 390 och 1920 px. Vinkelbeteckningen flyttades för att undvika kollision med b vid 15°. De två givna sidorna får nu egna markeringar och enheter använder explicita MathML-mellanrum.

CI i Linux-WebKit rapporterade överskridande i det äldre jämförelsestödets långa areaformel vid 320 px, med högerkant cirka 364 px. Båda gamla fallens beräkning visas nu som en fullständig insättningsrad följd av en separat rad T≈18 cm². Värden, approximationstecken och metod bevaras. Den lokala macOS-matrisen ersätter inte detta Linux-omtest.

Övningsbankens fulla check-browser.mjs passerade 144 kombinationer av ämnesmoment och bredder i vardera Chromium och WebKit. Rätta och felaktiga svar, fulla lösningssteg, diagnos, återgång till elevens svar och ny uppgift ingår. Lektionsmodulen laddas före Jaflas launcher så att begreppen är tillgängliga före panelens start.

Figurernas standardmarginal har tagits bort i modellernas arbetslayout så att de använder hela den tillgängliga mobilbredden. Värdelegend och figurmarkeringar kontrolleras tillsammans. Detta ändrar varken geometri eller data.

## Publiceringsbevis 2026-12-26

[PR 626](https://github.com/jacobflinder/Lektioner/pull/626) är sammanslagen. Slutlig huvudrevision för båda lektionerna är `0dc88c2b08266a36c195627fd00de28a1eee2965`. [Webblektionen](https://jacobflinder.github.io/Lektioner/mato1c/kapitel-4/areasatsen/) svarade över HTTPS. HTML, vidareutvecklingsfil och Jaflas app/panel matchade granskad revision byte för byte. Navigation och Jaflas begreppslista provades i Chromium och WebKit. Reglaget provades vid 120° och gav rätt area. PR-kontrollerna passerade 12 av 12. [Jafla publication sync](https://github.com/jacobflinder/Lektioner/actions/runs/51986037126) och [kontroll av publicerade Ma3c-sidor](https://github.com/jacobflinder/Lektioner/actions/runs/51986037194) passerade på huvudrevisionen. Ingen ny bok-, original-, elev-, projektor- eller AI-attest.
