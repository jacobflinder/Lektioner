# Sol → Luna · Jafla 1.8 · slutlig pilotkvalitet
2027-01-01. Bas: e45d497613497dc5c6f9b9473e3d249497978ce8 (PR 655). Ingen merge/publicering i Sols arbete.

## Omfattning och beslut
Funktionsfrysning: rätta befintliga hjälpvägar, ämnesfel, notation, figurer och återkoppling. Enda tillkommande beslut: Jacob vill ha separat kursminne i klassrumsläge. Inga nya undervisningsmetoder, bokuppgifter, andra lektioner eller ny AI-integration. Samtliga tre ordinarie index och undervisningsskript är bevarade. Originalkontroll utgår från tidigare protokoll enligt Jacobs reservbeslut. Ingen ny direkt original-/bokkontroll. Äldre källkartor: fy1-si-systemet-gy25.md, fy1-densitet-gy25.md, ma3c-vt27/vecka-02-03/exakta-varden-overlamning.md; grunddokument Fy1 v2.5. Boknummer och metod inte gissade.

## Bildkarta: 33 huvud- och extrabilder
Källornas befintliga innehåll bevaras i alla rader. Kolumnerna anger lokal kontroll/rättelse; inte en ny renderingsattest.
| Bild | SI-systemet | Densitet | Exakta trigonometriska värden |
|---|---|---|---|
| 1 | Enkla tiopotenser utan enhet; invers | Jämför lika volymer; behåll startfråga | Lika vinklar → lika kateter |
| 2 | Sju grundenheter; medelfart v=s/t | Fråga: 1 m/s → 60 m/min → 3 600 m/h → 3,6 km/h, sedan 90/3,6 | Diagonalens kvadrat 1²+1² och positiv rot |
| 3 | Prefix km, ms, m/s, Mm/s; rätt km-kontroll | Fråga: 2,3456 → 2,35; 48 ns → 4,8·10⁻⁸ s | 45°: sidroll, exakt kvot, förlängning med 1 |
| 4 | Ljusets sträcka; multiplicera och kompensera prefix | Literfrågan separat från materialfiguren; 1 dm³ = (10 cm)³; kompletterad massförklaring | Liksidig triangel; bas 1, hypotenusa 2, h² = 3 |
| 5 | Storlek och fart; modellval bevarat | Fråga: 2,7 g/cm³ → 2 700 g/dm³ → 2,7 kg/dm³ → 2 700 kg/m³; vattenkontroll | 30°/60°; fyra explicita kvoter, sidroller |
| 6 | Värdesiffror; enklare exempel 0,040 och 0,04 | Fråga: lös ut V; konkret 6 g / (2 g/cm³); egna uppgifter och felanalys | Härled tan från a/c och b/c, invers, förkorta, förläng |
| 7 | 0,0052 g → 5,2·10⁻³ g → 5,2 mg; separat m→km | Fråga: potatis/taxi; nollpunkt och dubblering | Tabellen och ändpunkter oförändrade; tan 90° odefinierad |
| 8 | Längd, area och volym; mätetal, inte fysisk storlek | Lutning Δm/ΔV; gemensamma axlar | Förläng med √2/√2 eller √3/√3 = 1 |
| 9 | Socrative skyddad | Mätaktivitet; våg, linjal och nollställning | Triangel 12 cm, a=6 cm, b=6√3 cm; metod före facit |
| 10 | Bokarbete och läxa oförändrat | Bokarbete och läxa oförändrat | Extra minnesstöd efter härledning |
| 11 | Slutkontroll skyddad | Slutkontroll skyddad | Bokarbete och självkontroll oförändrade |

## Rättelser och resultat
Se fellogg J18-SOL-20270101-01–07. För svag elev: konkret fråga, precis operation, stegvis figur, kontroll av enhet, konkreta små värden, samma metod. För stark elev: befintliga utmaningar, härledning och varierade uppgifter; inget nytt stoff. Lärarledd genomgång och efterföljande enskild repetition bevaras. Kursminnet är en historik över visade lektionsavsnitt (inte förståelse eller närvaro). Registrerar endast vitlistad kod, dag och stegmarkör 0, separat per Fy1/Ma3c. 180 dagars gallring vid läsning är Sols arbetsval för kursminne; elevens 30 dagar kvarstår. Ingen server, inga elevdata i kursminnet. Insyn/radering/avstängning. Detaljer: JAFLA-1.8.md. Bara piloterna omfattas; bredare utrullning kräver Jacobs godkännande.

## Testbevis
- Lokalt PASS: J17-enhetstest inkl. 468 oberoende numeriska Fy1-fall, rätt storhet i kontrollfrågor, enhetslösa tal, precision, ekvationssteg, parser, frågeroutning och fem riktade Densitet-förklaringar.
- Lokalt PASS: 3 888 gemensamma generatorfall + 384 normfall, 85 oberoende matematikprov; SI och Densitet enhetstypografi; katalogens 232 lektioner och 8 063 statiska MathML-uttryck.
- Lokalt PASS: J18-minnesprov inklusive kurs-/elevseparation, kodvitlista, radering, 30-dagars gallring av elevminne, lagringsvägran och självständigt arbete. Nytt webbläsarprov för kursminne i båda lägen.
- Lokalt PASS: genereringssynk (sju inline-kopior), 205 källbindningar / 1 415 poster. Ingen ändring av ordinarie index.
- Browser: lokal Chromium-installation saknar binär; WebKit Playwright saknas också. CI-matrisen (Chromium/WebKit, 390/768/1280/1920) ska köras på PR-huvudet. Inga nya faktiska skärmbilder eller webbläsarpass intygas här.

## Sols kontrollstatus och Lunas grind
De 57 tidigare punkterna (K01–26, J15-01–24, J17-01–07) och J18-01–07 gäller för var och en av de tre piloterna. Belägg och begränsningar ovan ska användas; **OMPROV** är inte PASS. Nedan anges gruppernas evidens; alla punkter inom respektive intervall ska omprövas på exakt PR-huvud.

| Krav | Sols kod-/saklig kontroll | Luna – återstående verifiering |
|---|---|---|
| K01–02, J15-01–02 | Bevarad tidigare källkarta, index och metod | Reservbeslut, ingen ny obesvarad metodkonflikt |
| K03–04, K08–09, J15-03, J15-06–08 | Räkneprov, härledningar, matematikinmatning, rätt enhet | Räkna varje faktisk förklaring, dynamiskt MathML och gränsfall |
| K05–07, K10–11 | Mål, lektionstänk och aktivitet bevarade | Matcha målen mot avslut, läs alla frågor, bokkontroll om källan finns |
| K12–18, J15-14, J15-16–18, J17-03 | Rättade figurer och nya pekmål i riktat stöd; ordinarie modeller bevarade | Inspektera alla steg, koordinater, text, animationer, modellgränser, fokus |
| K19–22, J15-04–05, J15-13, J15-15, J15-23, J17-01–02, J17-04 | Riktad routning och språk, skydd och inmatning bevarade | Alla ingångar, fria frågor, skyddade vyer, dator/mobil, återställning, tangentbord |
| J15-09–12, J15-19–20, J17-05–06 | Generator- och felsvarsprov PASS | Korrekt, rimligt fel, oväntat fel, ogiltig syntax, hjälp→omförsök→ny uppgift |
| K23, J15-21–22, J17-07 | Synk och källbindningar; ingen ny AI-attest | Nätverk, versioner, inga elevdata ut, alla berörda regressioner |
| K24–26, J15-24 | Fellogg och överlämning, ingen publicering | Rätta och omprova, dokumentera alla kontrollpunkter, granska merge och publicerade adresser |
| J18-01–06 | Separat elevminne, tidigare lokala prov + nya enhetstest | Omstart, två flikar, radering, nekad lagring, klassrumsväxling, återblick |
| J18-07 | Kursminne utan elevdata, separata kursnycklar, insyn/radering | Fy1 SI→D och Ma3c, klassrum→elev och tvärtom, ingen elevaktivitet i kursminne |

Luna: gå igenom Astras fulla arbetsorder A–H och L01–17 i chatten, samtliga punkter i ovanstående protokoll och faktiska webbläsarresultat. Rätta även egna nyupptäckta fel; kontrollera att tidigare regressioner inte återkommit. Granska varje bild i båda motorerna och fyra bredder, jämför lokala hjälpknappar, figurer, alla visade mellanled och dynamiska elevsvar. Kontrollera kursminnet efter omstart och att elevens data aldrig läses i klassrumsläge. Om källa inte går att återfinna följ Jacobs reservbeslut och redovisa det, inte ny källattest. Vid sakfel, metodkonflikt eller rött relevant prov stopp. Publicera sedan på befintliga adresser enligt Jacobs uttryckliga beslut, verifiera Pages-revision och verkligt elevbeteende. Jacob granskar publicerade piloter innan standarden fastställs. Ingen automatisk utrullning.
