# Trigonometriska ekvationer – testprotokoll

Bas motsvarar main 8492e8588426484863ea65fe886d8a38429b87cf. Ej publicerad. Befintlig webblektion och lärarens uppdrag utgör tillgänglig källa. Originalfilm och faktisk bok saknas.

## Genomförda kontroller

Den riktade matrisen passerade Chromium och WebKit vid 320, 390, 768, 1280 och 1920 px. Samtliga elva bilder navigerades och skärmbilder sparades. Testet öppnar kumulativa lösningar, fyller ett eget försök, väljer koordinat, visar symmetristarter, provar n från −1 till 4 och öppnar Jafla. Ingen JavaScript-avvikelse eller horisontell sidskroll i matrisen. Slutlig matris efter korrigering av fullösningsknapp och frivilligt reglage passerade 10/10.

Vecka-3-regressionen check-browser.mjs passerade 144 kombinationer av övningar och bredder i Chromium. Den testar både felaktiga och korrekta svar, lösningssteg, diagnos, återgång till elevens svar och ny uppgift. check.cjs passerade 112 numeriska/vinkelkontroller. check-source.cjs passerade 87 explicita bildkopplingar med exakt bevarande av befintlig HTML efter avlägsnande av dokumenterade scriptreferenser. Syntaxkontroll, lektionsstandard, kunskapssökning och publiceringspolicytester kördes. Katalogens källkartor passerade för alla fyra Ma3c-kapitel.

Oberoende kontroll gav arcsin(0,35)≈20,49°, spegling≈159,51°, arcsin(0,55)≈33,37°, spegling≈146,63°, arccos(−0,6)≈126,87° och negativ vinkel plus 360°≈233,13°. Symmetripunkterna konstrueras med cos/sin av aktuell vinkel. Tallinjens kandidater 30+360n och 150+360n jämförs med båda inklusiva gränserna. Endast 510°,750°,870° ingår. Alla n≤0 ligger under och alla n≥3 över intervallet. Exemplen för exakta värden behåller samma referensvinklar och tecken.

Renderade bilder inspekterades på smal mobil, dator och 1920 px. Inspektionen gav större etiketter i tallinjen och en kompaktare symmetribild med figur och beräkning intill varandra. Den fullständiga sexsambandssammanställningen finns i utfällbart stöd. Alla automatiskt sparade bilder har inte genomgått en separat oberoende bildinspektion. Fysisk projektor och elevprövning har inte genomförts.

## K01–K26

| Kontroll | Status och belägg |
|---|---|
| K01 | PASS för tillgänglig källa. Original och bok saknas, reservregeln används. |
| K02 | PASS på webbkällan. Arcus, spegling, hela varv och intervall i samma ordning. |
| K03 | PASS för huvudexempel och provade modellfall enligt numeriska kontroller ovan. |
| K04 | PASS för nya bevis med koordinater och fullständighetsargument. |
| K05 | PASS. Samma tre mål i början och slutet, individuell kontroll kompletterad. |
| K06 | PASS i provade vägar. Koordinatval, eget försök, teckenval och förutsägelse. |
| K07 | PASS i riktad matris. Inget fullständigt facit före aktiv visning. |
| K08 | PASS. Ursprungliga MathML-led och ordning bevaras, kumulativ visning. |
| K09 | PASS i inspekterade vyer. Befintlig MathML och automatisk MathML-formatering. |
| K10 | EJ KONTROLLERAD mot bok. Hänvisningar följer uppdraget, hela nivåer och läxa kvar. |
| K11 | PASS på webbkällan. Ingen separat Socrative fanns i denna lektion. |
| K12 | PASS. Bildvis behovsinventering i överlämningen. |
| K13 | PASS för provade cirkel- och tallinjefall. |
| K14 | PASS i nya huvudmodeller med samma värden och tecken. |
| K15 | PASS. Kumulativa steg, en symmetri åt gången. |
| K16 | PASS i provade diskreta val och n-reglagets ändlägen/mellanlägen. |
| K17 | PASS. Manuell stegning och återställning, ingen automatisk rörelse. |
| K18 | Riktad fokus- och facitkontroll, se komplettering nedan. |
| K19 | PASS i inspekterade vyer. Tallinjeetiketter förstoras efter fynd. |
| K20 | EJ KONTROLLERAD i full oberoende omfattning. Matris och urval av bilder inspekterade. |
| K21 | PASS i riktad funktionell matris. Full hjälpvägs- och hjälpmedelsgranskning återstår. |
| K22 | PASS för källbevarande. Samtliga ursprungliga HTML- och MathML-led kvar. |
| K23 | Källkort, manifest och granskningsposter uppdaterade. Ingen ny AI-attest. |
| K24 | PASS för dokumentation och rättelser, gemensam fellogg uppdaterad. |
| K25 | Lokal regression och CI dokumenteras på PR. Publicerad kontroll är EJ TILLÄMPLIG i konstruktionsfasen enligt PUBLICERA INTE. |
| K26 | PASS. Bildkarta, tester, källbegränsningar och nästa steg finns på arbetsgrenen. |

## Reproduktion

Starta lokal HTTP-server på 127.0.0.1 port 8123. Installera Playwright 1.56.1 och Chromium/WebKit. Kör `node .github/qa/ma3c-vt27-trigekvationer.cjs`, `node jafla/vecka3/check.cjs`, `node jafla/vecka3/check-source.cjs` och de befintliga vecka-3-webbläsartesterna med JAFLA_V3_ORIGIN angiven. Skärmbilder finns som /tmp/trig4-*.png i testmiljön och som artefakt i den riktade CI-körningen.

Kompletterande riktad kontroll passerade i Chromium och WebKit vid 390 px. Fokus aktiverades med Visa alla utan att öppna intervallfacit. n = 1 uppdaterade båda kandidaterna. Jafla öppnades med elva begrepp och visade näven upp vid hjälpval. Felaktigt och korrekt eget svar fick samma ansträngningsinriktade uppmuntran, medan matematisk återkoppling och spärr efter korrekt svar fungerade. K18 PASS i denna provade väg.

Slutlig kapitelregression passerade 8 425 kontroller, nio lektioner och fyra bredder i Chromium. Den nya huvudmodellen kontrolleras genom antal framväxande punkter och numerisk jämförelse av den gemensamma koordinaten. Sammanställningen öppnas före prov på ursprungliga sex samband. Jaflas elva begrepp provades via listan och helfrågealias i Chromium/WebKit. Tallinjen visar båda serierna även innan elevlektionens kandidater öppnats. Cosinusförklaringen visar samma −0,6 och spegling som uppgiften. Ingen oavsiktlig navigation vid begreppsval.

De åtta äldre begreppens namn och alias bevaras. Arcusoperation slås ihop med Arcus, med samtliga äldre alias kvar. Totalt 18 unika begrepp ger både befintligt stöd och de elva nya frågeområdena. Sammanslagen lista samt intervall- och cosinusfigurer provade i Chromium och WebKit.

CI:s befintliga begreppstest förväntade åtta begrepp från den äldre listan. Förväntningen är uppdaterad till 18 efter den granskade utökningen. Testet behåller sina funktionsprov för sökning, figur och navigation. Testerna ska läsas av på senaste PR-revision, inte på den äldre listans revision.

CI på e508260 rapporterade samma äldre åttabegreppsförväntning även i vecka-3-integrationsprovet. Både detta prov och local-guide-smoke är korrigerade till den utökade listan. Den breda Fy2-körningen 51845691126 rapporterade ett separat fel i den oförändrade lektionen pendlar-och-resonans vid 768 px, en kvalitativ fråga saknade synligt matematiskt slutled enligt det testet. Detta är inte ett godkänt resultat och ingen ny granskning av Fy2 har genomförts inom lektionsuppdraget. Lokal tvärkursrökprovning passerade 25 lektioner i WebKit. Chromium hade ett timeoutfall i oförändrade Rätvinkliga trianglar, medan den ändrade lektionen passerade i båda motorerna.

CI i Linux-WebKit upptäckte horisontell skroll på bild 5 vid 320 px trots passerad lokal macOS-WebKit-matris. Svarsfältet har fått explicit width/max-width och border-box. Testskriptet stänger nu webbläsaren i finally även vid fel. Denna skillnad i plattformsrendering kräver grönt Linux-omtest innan färdigstatus.

Jaflas förenklade tallinje har fått samma koordinatskala för intervallmarkering, gränsetiketter och lösningspunkter. Regressionen undersöker figurens faktiska koordinater efter återställning och kräver att 390° är utanför färgfältet och 510° innanför.

Layoutdiagnostik i Linux-WebKit isolerade det långa ledet på bild 5, v₂≈180°−33,37°=146,63°. Det nådde x=343 px i en 320 px-vy. Kedjan visas nu som två fullständiga MathML-rader, v₂≈180°−33,37° och v₂≈146,63°, med samma tal och metod. Tidigare rader och oavrundat arcusarbete bevaras. Detta är en dokumenterad formateringsändring i den renderade lösningen. Den ursprungliga HTML-källan finns kvar oförändrad.

## Slutgranskning 2026-12-26

Koordinatövningen använder nu cosinus −0,6 från elevfrågan. Jaflas figurer följer uppgiftens värde och referensvinkel. Riktade prov kontrollerar båda ekvationstyperna och exakta värden. Chromium och WebKit passerade vid 320, 390, 768, 1280 och 1920 px. Renderade bildöversikter granskades. Fysisk projektor och elevprövning saknas. Se MA3C-VT27-TRIG-003.

## Publiceringsbevis 2026-12-26

[PR 625](https://github.com/jacobflinder/Lektioner/pull/625) är sammanslagen. Slutlig huvudrevision för båda lektionerna är `0dc88c2b08266a36c195627fd00de28a1eee2965`. [Webblektionen](https://jacobflinder.github.io/Lektioner/mato1c/kapitel-4/trigonometriska-ekvationer/) svarade över HTTPS. HTML, vidareutvecklingsfil och Jaflas app/panel matchade granskad revision byte för byte. Navigation och Jaflas begreppslista provades i Chromium och WebKit. Koordinatvalet provades. PR-kontrollerna passerade 10 av 10. [Jafla publication sync](https://github.com/jacobflinder/Lektioner/actions/runs/51986037126) och [kontroll av publicerade Ma3c-sidor](https://github.com/jacobflinder/Lektioner/actions/runs/51986037194) passerade på huvudrevisionen. Ingen ny bok-, original-, elev-, projektor- eller AI-attest.
