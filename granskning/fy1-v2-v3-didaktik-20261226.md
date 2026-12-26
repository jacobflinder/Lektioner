# Fy1 vecka 2–3 · arbetsöverlämning 2026-12-26

**ARBETSGREN – INGEN MERGE ELLER PUBLICERING.** Bas deb876e4730e5c14195c6fb5ecad05ed1f7464f8. Källstöd: Jacobs didaktiska grund 2.5 och arbetsinstruktionen från 25 december. Tidigare analys läste PDF-text och transkriptioner 230905, 230911, 230912 och 230918, lärarstöd och de 48 webbilderna. Källkartorna i respektive KALLKONTROLL.md är bevarade. Fullständig direkt kontroll mot nya bokuppgifter och originalfilmens visuella innehåll återstår. Alla tider, slides, steg, lärarnotiser, uppgifter och aktiviteter är oförändrade i lektionsdatans övriga fält.

## Ändringar bild för bild
| Lektion | Bild | Åtgärd |
|---|---|---|
| 9.4 | 1–3, 5–6, 10–11, 13–14 | Bevarade. |
| 9.4 | 4 | Samma β⁻/β⁺-nuklider som huvudexemplet i figuren. |
| 9.4 | 7 | Aluminiumuppgiftens okända partikel i två kontroller. |
| 9.4 | 8–9 | Två deuterium-nukleoner, tydlig omvandlingsrubrik och fråga om elektronmassan. |
| 9.4 | 12 | Förtydligad räkneordning och naturens sönderfallsordning. |
| 9.5 | 1, 3, 7, 9–11, 13–14 | Bevarade, inklusive PhET, logaritmer, datering och mål. |
| 9.5 | 2 | Förutsäg avvikande utfall och anteckna klassdata lokalt, skilt från digital reserv. |
| 9.5 | 4–6 | Symbolbyte A/N, korrekt exponentiell kurva, fjärdedelskort, exponentfråga. |
| 9.5 | 8 | Bq kräver invers sekund. |
| 9.5 | 12 | Samma korrigerade graf. Socrative bevarad. |
| 9.6 | 1, 3–6 | Källa–skärm–detektor, följ en process, observation och förutsägelse. |
| 9.6 | 2, 7, 9 | Bevarade. |
| 9.6 | 8, 10 | Exponentiell dämpning och tolkningsfråga. |
| 9.7 | 1–2, 9 | Bevarade. |
| 9.7 | 3–4 | Doshastighet under filmen, bearbeta cellutfall. |
| 9.7 | 5–7 | D, H och ε i samma växande representation. |
| 9.7 | 8, 10 | Välj sökt storhet före Eriklösningen, skilj H och ε i slutkontrollen. |

## Kontroller och versioner

Lokalt `node .github/qa/fy1-v2-v3-didaktik.cjs` PASS. 48 slides, 280 minuter, givna beräkningar, A/Z-balans, figursynk, lektionsdata, båda Jaflas källversioner och målområden kontrollerade. Jämförelse mot låst bas: alla lektionsdatafält utom body byteidentiska, samma lösningssteg på alla bilder. 30 befintliga ämneskort lästa; deras källblobbar verifierade och berörda versioner samordnade, inga AI-godkännanden. 50 ursprungliga källblobbar verifierade mot träd, sju tidigare källdigester återskapade exakt innan ändring. Ma3c:s inbäddade paneler får bara identisk uppdaterad delad figurkod och behåller sina uppgifter. För deras ämnesfunktioner krävs fortsatt regression i PR.

| Kontroll | Status | Belägg / kvarstående |
|---|---|---|
| K01 | BLOCKERAD | Befintliga källkartor, original-PDF/text. Aktuella bokuppgifter och film ej direkt verifierade. |
| K02 | PASS (källjämförelse) | Samma titlar, steg, metoder, tider och symboler; källkartor bevarade. |
| K03 | ÅTGÄRD KRÄVS | Riktade numeriska kontrollfall PASS; hela uppgiftsbanken återstår. |
| K04 | PASS (källkod) | Befintliga härledningar kvar; dosrubrik anger motivering; renderat klick återstår. |
| K05 | PASS (källkod) | Tre mål och slutkontroll bevarade, övergångar förstärkta. |
| K06 | PASS (design) | Förutsägelse före modell, individuell fråga; ingen extra obligatorisk tid. |
| K07 | EJ KONTROLLERAD | Befintligt facitdöljande oförändrat; klick och återkoppling behöver test. |
| K08 | PASS (källkod) | Samtliga steps oförändrade. |
| K09 | ÅTGÄRD KRÄVS | Nya centrala uttryck i MathML; renderad kontroll kvar. |
| K10 | BLOCKERAD | Uppgiftsintervall bevarade; aktuella bokuppgifter ej direkt kontrollerade. |
| K11 | PASS (källkod) | Tärningar, PhET, Socrative, GM-rör, film, bokarbete kvar. |
| K12 | PASS (design) | Samtliga 48 bildposter inventerade och selektivt förtydligade. |
| K13 | ÅTGÄRD KRÄVS | A/Z och kurvpunkter numeriskt kontrollerade; faktiska figurer kvar. |
| K14 | ÅTGÄRD KRÄVS | Reaktionsvärden och dämpning samordnade; visuellt prov kvar. |
| K15 | ÅTGÄRD KRÄVS | A/Z samt dosstöd stegvis; alla klick behöver provas. |
| K16 | ÅTGÄRD KRÄVS | 53,3 %/46,7 % kontrollerat; dynamisk browserkontroll återstår. |
| K17 | EJ KONTROLLERAD | Befintliga modellanimationer bevarade; funktionstest återstår. |
| K18 | EJ KONTROLLERAD | Gemensamt fokusläge ej ändrat; browserkontroll återstår. |
| K19 | BLOCKERAD | Lokal Chromium-binär och WebKit saknas. |
| K20 | BLOCKERAD | Inga renderade skärmbilder i aktuell miljö. |
| K21 | EJ KONTROLLERAD | Dataeval och JS-syntax PASS; verkliga användarkontroller kvar. |
| K22 | ÅTGÄRD KRÄVS | Full källjämförelse genomförd; visuella tillstånd återstår. |
| K23 | ÅTGÄRD KRÄVS | Källkort, versionsgrindar och inline-figurer samordnade; verklig Jafla och full CI krävs. |
| K24 | PASS (logg) | FELLOGG poster FY1-V23-001–007 öppna för återkontroll. |
| K25 | ÅTGÄRD KRÄVS | Riktat Node-test PASS; full CI och regression återstår. |
| K26 | ÅTGÄRD KRÄVS | Denna överlämning. Ingen grön signal utan samtliga avgörande kontroller. |

Fysik: Δm=0,00238758 u, E≈2,22 MeV; N=2 400→300; A=50 Bq; dämpning 46,7 %, passerar 53,3 %; Erik E=0,273 J; organexempel 0,05 mSv. Allt i den riktade kontrollen.

**Publicering spärrad tills** verklig browser-QA och före/efter-inspektion, original-/bokkontroll och sampubliceringskontroll är genomförda. Ingen ändring på huvudgrenen. Återställ vid behov enbart arbetsgrenen eller återställ berörd commit; skriv aldrig över huvudgrenen.

## Versionsöverlämning för QA

Innehållscommit `2519e0cb51b7f06d60153fffac6651744d82aa5d`. Historiska fokus-/härledningstester jämför fortfarande oförändrade delar mot sina tidigare baser. Avsiktligt ändrade källor/bilder är separat låsta mot just denna innehållscommit för teknisk regression, utan ny lärarattest. Den riktade PR-matrisen kör Chromium/WebKit vid 390, 768, 1280 och 1920 px, inklusive modellkontroller och skärmbilder. Resultaten måste inspekteras innan färdigbesked.

## Fortsatt teknisk granskning

GitHub Actions 52004978594: samtliga åtta kombinationer av Chromium/WebKit och 390/768/1280/1920 px godkända. Fy1 vecka 2 och 3–4, Jafla vecka 3, kunskapsbibliotek och publiceringssynk godkända på `54821a9b12a0e6d9a07e8e4cbd94030b7b55cd52`. Sistnämnda commit underkändes av två äldre versionskontroller. Live-manifestet i vecka 4 har därför fått tre kontrollerade SHA-256-värden för kärnreaktionernas ändrade skript; samtliga tre tidigare värden återskapades exakt före uppdatering. Historisk visualiseringskontroll behåller innehållsjämförelserna, med uttrycklig uppdatering av lektionsfingeravtrycket och exakt ersättning av den gemensamma figuren mot innehållscommit `2519e0cb51b7f06d60153fffac6651744d82aa5d`. Inga nya elev- eller lärarbeslut görs i denna tekniska rättning. Ny CI och manuell bildgranskning återstår. Originalfilm och bokunderlag är fortfarande inte direkt tillgängliga.
