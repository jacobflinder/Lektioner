# Sol · Jafla 1.7 piloter

Utgångspunkt Astras arbetsversion PR 651, 34d1b4884a10cdfa097260188f8dde7157a55ffc. Ingen ändring på main. Denna rapport är en delgranskning. K01–26 och J15/J17 fullständiga slutkontroll återstår.

## Innehållskarta

Fy1 bygger på tidigare dokumenterade originalkontroller i fy1-si-systemet-gy25.md, fy1-densitet-gy25.md, fy1-luna-jafla-650.md. Ma3c bygger på ma3c-vt27/vecka-02-03/exakta-varden-overlamning.md. Ingen ny direkt originalfilm har kontrollerats. Ordinarie index-HTML och matematik i genomgångarna är byte-identiska med Astras bas. Förtydliganden nedan sker i övningsstödet.

| Bild | SI-systemet | Densitet | Exakta värden |
|---|---|---|---|
| 1 | Negativ exponent, invers; självtest och mål | Lika volym, olika massa; förutsäg | Lika vinklar/kateter; lokal fråga |
| 2 | Grundenheter och härledd fart, kvot | Fart, 3600 s och 1000 m; ny uppgift | Kvadrat, diagonal och Pythagoras; lokal fråga |
| 3 | Prefix, ms och m/s, kilo; nya varianter | Värdesiffror; egna svar | 45°, exakt kvot; skilj 30°/45° |
| 4 | Ljusets sträcka, s = vt; nya varianter | Literfråga separat från lika kuber; massa och enhet | Halv liksidig triangel, höjd; lokal fråga |
| 5 | Storlek och fart; befintlig begreppsövning | Omvandling g/cm³ till kg/dm³ och kg/m³; flera varianter | 30°/60°, sidroll och komplement; två frågeingångar |
| 6 | Värdesiffror; egna svar | Omskrivning ρV=m, sökt volym; mellanfrågor | Tangens som kvot av sinus/cosinus; lokal fråga |
| 7 | Prefix och tiopotens, egna svar | Proportionalitet/taxi; befintlig förklaring | Tabell, 0°/90°, 15 figurförklaringar bevarade |
| 8 | Längd, area, volym; kontrollfrågor för tre riktningar | Lutning Δm/ΔV, gemensamma axlar; nya varianter | Förlängning med √2 eller √3; separata frågeingångar |
| 9 | Socrative, ingen Jafla-facitvisning | Gruppaktivitet, våg och linjal; befintlig förklaring | Exakta sidlängder och elevens metodval före lösning |
| 10 | Bokarbete och läxa; befintligt stöd | Bokarbete och läxa; befintligt stöd | Minnesstöd; härleda med trianglar |
| 11 | Slutkontroll skyddad | Slutkontroll skyddad | Bokarbete och mål skyddade |

## Ändringar och prov

| Krav | Sols ändring/prov | Status | Luna |
|---|---|---|---|
| J17-01–02 | Ma3c fråge- och figuringångar, lokalt innehåll. Fy1:s befintliga bildkoppling bevarad. | Browserprov återstår | EJ KONTROLLERAD |
| J17-03 | Samma sprite i Ma3c, flyttas till nytt steg, reducerad rörelse. Fy1:s arm bevarad. | Browserprov återstår | EJ KONTROLLERAD |
| J17-04 | Genererat pilotruntime från J15, gemensam tangentbordsfunktion, tusentalsmellanrum och rötter, större exponentintervall. Enhet väljs i Fy1. | Enhetsprov PASS, visuell kontroll återstår | EJ KONTROLLERAD |
| J17-05 | J15:s kontroll av exakta uttryck, Fy1-mellanfrågor, felmönster och bevarat eget tal vid paus. Avgränsad radvis ekvationskontroll för positiva ρ, m och V kontrollerar likvärdighet och isolering. Ingen generell CAS. | DELVIS | EJ KONTROLLERAD |
| J17-06 | Varianter, upprepat fel ger diagnostik, två självständiga förstaförsök höjer nivån. Fördjupningsvägar och befintliga öppna uppgifter bevarade. | Enhetsprov PASS, täckning och UI återstår | EJ KONTROLLERAD |
| J17-07 | En byggkälla och pilotkopia, övriga J15-paneler oförändrade. | Genererings- och synkprov PASS, webbläsarprov återstår | EJ KONTROLLERAD |

Lokalt: node .github/qa/jafla17-unit.cjs; node jafla/pedagogik/sync-jafla15.mjs --check; node jafla/vecka4/build-live-source-versions.mjs --check; node jafla/kunskap/build-catalog.mjs --write; node jafla/kunskap/check-publication.mjs; node jafla/kunskap/test-search.mjs; node jafla/kunskap/test-publication.mjs. Alla passerade efter uppdatering av källfingeravtryck. Inga nya AI-attester. Lokal Chromium går inte att starta eftersom binären saknas. Playwright-nedladdningen ger HTTP 403. GitHub Actions har nytillkommet pilotprov med båda motorerna, fyra bredder och skärmbilder som artefakter. Befintliga kurs- och Jaflaprov behålls.

## Öppen utveckling

Avgränsad ekvationskontroll och bevarat pågående räknesvar vid tillfälligt stöd har lagts till. Ma3c:s lokala stöd hämtar nu den aktuella lektionsfiguren från föräldrasidan. Den första Chromium-körningen identifierade en dold frågeingång på bild 8; fix och regressionstest ingår i nästa revision. Fler verkliga nivåvarianter och visuell kontroll av varje fråga krävs innan paketet får godkännas. Bevara samtliga tidigare kontroller. Ingen generell utrullning eller elevpublicering. Rapporten är underlag för fortsatt Sol-arbete och därefter Luna.
