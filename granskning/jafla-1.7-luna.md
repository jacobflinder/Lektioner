# Lunas oberoende granskning av Jafla 1.7

## Omfattning och beslut

PR #652 innehåller SI-systemet, Densitet och Exakta trigonometriska värden. Granskningen omfattar kodrevisionen med rättade enheter, peketiketter och markering av aktuellt matematiskt led i Densitet. Riktade webbläsarprov och bildinsamling passerade på kodrevision bdaa1c4622f0cf0db4bc3764a476cab5c9f6e96b. Fullständig manuell bild- och källkontroll återstår. Se [Sols protokoll](jafla-1.7-sol-protokoll.md), [granskningsrutinen](jafla-1.7-protokoll.md) och [K01–K26](gemensam-checklista.md).

**Beslut: piloterna publiceras på ordinarie adresser för Jacobs granskning. Ingen generell standardattest.** Full färdigstatus är ännu inte styrkt. Särskilt saknas full oberoende kontroll av samtliga äldre lösningar och bokuppgifter samt avslutad bildinspektion enligt K20/K22. Se matrisen. Ingen ändring av ordinarie metod eller skyddade uppföljningar är avsedd.

## Källor och avgränsning

- Fy1: Jacobs tidigare medgivande till tidigare originalkontroll gäller SI-systemet och Densitet. Se fy1-si-systemet-gy25.md, fy1-densitet-gy25.md och fy1-luna-jafla-650.md. Originalfilm och aktuell bokupplaga har inte nykontrollerats här.
- Ma3c: tidigare dokumenterad innehållskarta i ma3c-vt27/vecka-02-03/exakta-varden-overlamning.md. Ingen ny direkt originalfilm eller bokkontroll. Historisk bas 4d7188dde2e465ffeaae7dcaeb10cbecbacf679b hämtades och jämfördes separat. Alla 11 bildtitlar, 57 MathML-uttryck och sparade övningsobjekt överensstämmer. Beslut om ny metodavvikelse krävs om en konflikt upptäcks.
- De tre ordinarie index-HTML-filerna är identiska med Astras bas 34d1b4884a10cdfa097260188f8dde7157a55ffc. Det styrker att grundtexten bevarats, men räcker inte ensamt för att verifiera alla ursprungliga källor eller interaktioner.

## Oberoende räkneprov

- SI bild 4: 300 Mm/s · 0,10 ms = 300 · 10⁶ m/s · 0,10 · 10⁻³ s = 30 000 m = 30 km. Prefixen måste omvandlas innan talen multipliceras.
- SI bild 8 och Densitet bild 4: 1 dm³ = (10 cm)³ = 1 000 cm³ = 1 l. Därför är 1 cm³ = 0,001 l = 1 ml. Längd, area och volym har faktorerna 10, 100 och 1 000.
- Densitet bild 5: 2,7 g/cm³ = 2,7 kg/dm³ = 2 700 kg/m³. Bild 6: ρ = m/V ger ρV = m och V = m/ρ när V och ρ är positiva. 2,7 g/cm³ · 20 cm³ = 54 g. Bild 8: 54 g/20 cm³ = 2,7 g/cm³.
- Ma3c bild 2: kvadrat med sida 1 ger diagonal √2. Bild 4: liksidig triangel med sida 2 ger höjd √(2² − 1²) = √3. Bild 5: sin 30° = 1/2, cos 30° = √3/2, och rollerna byts vid 60°. Bild 6: tan 30° = (1/2)/(√3/2) = √3/3. Vid 90° är cos 90° = 0, så tangens är odefinierad. Bild 9: kateterna är 12 · 1/2 = 6 cm och 12 · √3/2 = 6√3 cm.
- `python .github/qa/jafla17-luna-math.py` ger 85 kontroller. `node .github/qa/jafla17-unit.cjs` ger 468 oberoende numeriska Fy1-fall samt parser-, precisions- och begränsade ekvationsprov. Dessa ersätter inte omräkning av varje äldre lösning.

## Rättelser och före/efter

1. Ma3c bild 2, J17-SOL-08. Före beskrev figurhjälpen diagonalen innan den syntes. Efter byggs kvadrat och diagonal stegvis med markering av det nya objektet. Motsvarande höjd i den liksidiga triangeln visas när den införs. Riktade prov kontrollerar nästa/föregående steg och markerat objekt.
2. Densitet bild 7, J17-LUNA-09. På den inspekterade bilden låg ordet startavgift över taxins linje. Etiketten flyttades under linjen och ovanför x-axeln i densitet.js. Den korrigerade SVG:n renderades separat och inspekterades. Ett webbläsarprov för etikettens läge har lagts till. Omprov genomfört i slutkörningen nedan.
3. Densitet bild 5, J17-LUNA-10. WebKit 390 visade två för breda enhetskedjor. Varje omvandling är nu delad i två fullständiga likheter med bibehållna enheter. Nytt webbläsarprov kontrollerar sidbredden efter öppning.
4. SI och Densitet, J17-LUNA-11. Även den ordinarie lektionens enhetsuttryck hade kvar lodräta bråk. Enhetskvoterna återges nu med upprätta symboler och snedstreck i MathML. Storhetskvoter och matematiska bråk behåller bråkstreck. Ett prov granskar även dolda steg och sammanfattningar.
5. Ma3c, J17-LUNA-13. I den renderade figurhjälpen kunde peklinjen passera genom en sidetikett. Etiketterna har flyttats och ett webbläsarprov för samtliga konstruktionssteg har lagts till. Omprov genomfört i slutkörningen nedan.
6. SI bild 11, J17-LUNA-14. WebKit 390 klippte slutkontrollens likheter i bildytan. Likheterna visas nu på separata rader med samma räkneordning. Bildprovet kontrollerar även MathML-rader mot bildytans gränser.
7. SI och Densitet. Sammansatta enheter visas upprätt på samma rad med snedstreck. Storhetskvoter behåller bråkstreck. Hjälpen för literfrågan visar kubens tre dimensioner och följs av en egen fråga. Se Sols protokoll för tidigare rättelser och testbevis.

## Bildvis kontroll

Startvyer och öppnade steg jämfördes i de insamlade skärmbilderna. Tabellen beskriver de centrala innehållspunkterna och vad som kontrollerades. Bok- och originalanknytning har den begränsning som anges ovan. K betyder klassrum och R repetition. Ordinarie aktiviteter och skyddade uppföljningar har jämförts i index mot basen.

| Bild | SI-systemet | Densitet | Exakta trigonometriska värden |
|---|---|---|---|
| 1 | K/R startfråga och tre mål; negativ exponent i stöd. | K/R lika volym, olika massa; förutsägelse före stöd. | Två lika vinklar och kateter; start och mål. |
| 2 | Sju grundenheter; fartens kvot och enhet. | Fart med meter och sekunder; omvandling 3,6. | Kvadrat, diagonal och Pythagoras; riktat konstruktionsprov. |
| 3 | Prefix, ms och m/s, skillnad på M och m. | Värdesiffror och betydelsen av avslutande noll. | Sinus och cosinus vid 45°, exakt kvot. |
| 4 | Ljusets sträcka, s = vt; dimensionskontroll. | Literfrågan skild från materialkuberna. | Halv liksidig triangel, höjd √3. |
| 5 | Storlek och fart i modellval. | Omvandling av densitet med volymenhet. | Sidroller vid 30° och 60°. |
| 6 | Värdesiffror och eget svar. | Multiplikation ger massa, division ger volym. | Tangens som sinus delat med cosinus. |
| 7 | Grundpotensform och prefix. | Proportionalitet och taxins startavgift; etikett rättad. | Tabell, 0° och 90° samt odefinierad tangens. |
| 8 | Längd, area, volym och faktor per dimension. | Lutning Δm/ΔV och jämförbara axlar. | Förlängning av rotbråk i separata stödfrågor. |
| 9 | Socrative, ingen automatisk facitvisning. | Mätaktivitet med våg och linjal. | Exakta sidlängder och elevens metodval. |
| 10 | Bokarbete och läxa. | Bokarbete och läxa. | Frivilligt minnesstöd. |
| 11 | Individuell målkontroll med tre mål. | Individuell målkontroll med tre mål. | Bokarbete och mål. |

## Test och faktisk bildinspektion

- De 106 respektive 105 genererade MathML-uttrycken i SI och Densitet är välformade. Före uppdelningen av SI:s slutkontroll jämfördes de 103 respektive 105 uttrycken matematiskt efter normalisering av enhetsnotationen. Slutkontrollens likheter har därefter delats med bevarade värden och räkneordning. Tio källbundna kort och två granskningsposter uppdaterades efter kontroll, utan ny AI-attest. Katalog-, sök- och publiceringsprov passerar lokalt även mot Astras bas. Se J17-LUNA-12.
- Lokalt passerar även `node .github/qa/jafla17-units.cjs` för båda lektionernas genererade innehåll. Därutöver passerar parser- och räkneproven, sju genererade kopior och 205 versionsbindningar över 1 415 poster.
- [Riktad pilotmatris](https://github.com/jacobflinder/Lektioner/actions/runs/52978220945) på fa7114886a37bf454b2e17d73c79675bcba1325d: Chromium och WebKit PASS. Den prövar fyra bredder, elevsvar, återgång, ekvationsfel, figurens nästa/föregående steg och lokala frågor. Den nya grafetiketten ingick inte i den revisionen.
- Samma körnings bildartefakter innehåller 107 tillstånd per avslutad kombination, med start, steg, detalj och vissa avslöjanden. Chromium 390/768/1280/1920 och WebKit 390/768/1280 var klara vid granskningen. Bilder i klassrum och repetition samt Ma3c:s lektion har inspekterats i urval. Särskilt granskades konstruktionssteg, kuber, enheter och taxigraf. WebKit 390 visade ett överflöde på Densitet bild 5 som rättats efter insamlingen. Inspektionen täcker inte varje bild och representativt tillstånd i alla åtta kombinationer.
- [Omprov på taxigrafens kodrevision](https://github.com/jacobflinder/Lektioner/actions/runs/52978571230), c8812634c230501adbcd4ba1f62eb1da4715753c, passerade i båda motorerna. Samtliga åtta bildartefakter innehåller 107 tillstånd vardera utan trasig MathML eller sidfel. Bildmåtten visar ännu mobilöverskridandet på Densitet bild 5, som därefter rättats. Taxietiketten har inspekterats i WebKit 390. Nytt omprov på den senaste kodrevisionen krävs.
- Storlek mot Astras bas, direktrefererade HTML-, skript-, bild- och CSS-filer, summerade var för sig med gzip. SI: 313 800 → 404 053 råa byte och 106 731 → 136 332 gzip-byte. Densitet: 319 378 → 409 811 och 107 378 → 137 006 byte. Ma3c: 278 757 → 279 982 och 129 738 → 130 212 byte. Detta är en filberäkning, inte uppmätt nätverkstrafik. Reproducera med `python .github/qa/jafla17-size.py 34d1b4884a10cdfa097260188f8dde7157a55ffc`. Webbläsarprovet kontrollerar även externa anrop under elevvägarna.
- Ingen fysisk projektor, verklig elevprövning eller verifiering av nya Pages-resurser har gjorts. Klassrumsprövning och lärarens beslut om standarden redovisas separat.

## Kontrollmatris

Statusarna följer protokollets ord. PASS gäller endast när det angivna belägget täcker kravet. EJ KONTROLLERAD anger att delprov finns men att hela kravet saknar belägg. Förkortningarna SI, D och M avser respektive pilot.

### K

| Krav | SI | D | M | Belägg och begränsning |
|---|---|---|---|---|
| K01 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Källkarta och bas jämförda. Tidigare Fy1-beslut gäller; ny bokkontroll och direkt Ma3c-originalkontroll saknas. |
| K02 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Index är byteidentiska med basen. Sambanden i stödet är riktade till de etablerade metoderna. Full originaljämförelse saknas. |
| K03 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Oberoende prov 85 och 468 generatorfall passerar. Samtliga äldre uppgifter och lösningar är inte omräknade. |
| K04 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Kubens tre dimensioner, densitetens omskrivning och de två specialtrianglarna omräknade. Alla äldre härledningar saknar nytt belägg. |
| K05 | PASS | PASS | PASS | Bild 1 och 11 i Fy1 visar tre mål och motsvarande kontroll. Ma3c har mål på bild 1 och uppgifter på bild 11; visas i bildproven. |
| K06 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Båda Fy1 har tänketid och gemensam modell. Ma3c har beslut före lösning. Alla lärar- och elevvägar återstår. |
| K07 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktade prov av felsvar och skyddad vy passerar. Alla svarsalternativ och återkopplingsvägar är inte provade. |
| K08 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Kub, densitet och rotbråk har sammanhängande steg. Äldre lösningskedjor är inte fullständigt omräknade. |
| K09 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Upprätta enheter och matematiska bråk kontrollerade i riktade fall. Alla etiketter, dynamiska värden och svar kräver inspektion. |
| K10 | BLOCKERAD | BLOCKERAD | BLOCKERAD | Bokhänvisningar är bevarade från basen. Aktuell upplaga och samtliga uppgifter har inte verifierats mot boken. |
| K11 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Socrative på SI 9, mätaktivitet på D 9 och bokarbete på M 11 bevarade. Aktivitetskod och originalens alla moment ej nyverifierade. |
| K12 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Startbilder och centrala figurer har inspekterats. Bildvis behovsprövning av samtliga interaktioner återstår. |
| K13 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Kvadratens diagonal, triangelns höjd och lika volymer kontrollerade. Övriga geometriska lägen behöver full kontroll. |
| K14 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Ljusets enheter, densitetens lutning och sidrollerna vid 30°/60° jämförda i riktade fall. Alla modellfall återstår. |
| K15 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Ma3c:s diagonal och höjd byggs stegvis; tidigare led finns kvar. Samtliga lösningsvägar är inte inspekterade. |
| K16 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Reglage och modeller bevarade. Alla ändlägen, mellanlägen och kombinationer har inte omprovats visuellt. |
| K17 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Återgång och stegning provas i riktad matris med reducerad rörelse. Normal rörelse och alla återställningar återstår. |
| K18 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Gemensam fokusfunktion är synkroniserad. Full visuell kontroll av 20/100-procentslägena och tangentbord återstår. |
| K19 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Bildurval i fyra bredder inspekterat. Taxietikettens överlappning rättad. Full inspektion i samtliga kombinationer återstår. |
| K20 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Bildinsamling omfattar 107 tillstånd per bredd och motor. Inspektion gjord i urval. Alla åtta kombinationer och representativa tillstånd är ännu inte färdiggranskade. |
| K21 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktad pilotmatris omfattar klick, hjälp, återgång och figursteg. Alla diskreta kontroller, länkar och inmatningssätt återstår. |
| K22 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Index identiska mot Astra; ändrade JS- och stödfiler jämförda. Full rendering av alla relevanta interaktioner återstår. |
| K23 | PASS | PASS | PASS | Versionsbindning och synk kontrollerade lokalt, 205 bindningar över 1 415 poster och sju genererade kopior. Ingen ny AI-attest. |
| K24 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | J17-SOL-08 och J17-LUNA-09 loggade. Kvarstående kontrollgränser redovisas här; slutrevisionens omprov krävs. |
| K25 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | PR är utkast. Relevant full regression på slutrevisionen, main och Pages återstår. Ingen sammanslagning. |
| K26 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Denna rapport och Sols karta finns. Fullständig slutgrind, publicerad revision och lärarens beslut återstår. |

### J15-

| Krav | SI | D | M | Belägg och begränsning |
|---|---|---|---|---|
| J15-01 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | 33-bildskarta finns, med källbegränsningarna ovan. |
| J15-02 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Ordinarie index oförändrade. Nya steg använder etablerade samband. Direkt originaljämförelse saknas. |
| J15-03 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Literomvandling, omskrivning och rotbråk förklaras med varför. Alla hjälpsvar ej lästa. |
| J15-04 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktade hjälpval och skyddade vyer testade. Alla hjälpval på varje bild återstår. |
| J15-05 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Egna svar provas i riktade pilotvägar och generatorfall. Full kontroll av alla svarsmängder återstår. |
| J15-06 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Parser och MathML-förhandsvisning kontrollerade. Beröring och samtliga renderade notationer återstår. |
| J15-07 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktade ekvations-, enhets- och precisionsprov passerar. Alla relevanta domän- och ekvivalensfall återstår. |
| J15-08 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Lokala prov av syntax, parentes och division med noll. Alla felvägar i renderad vy är inte provade. |
| J15-09 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Felmönster för densitet och trigonometriska kvoter finns. Full felsvarsmatris saknas. |
| J15-10 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Rätt svar prövas före felkandidat i lokala prov. Tvetydiga fall behöver fullständig genomgång. |
| J15-11 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Densitetens formelomskrivning och Ma3c:s sidroll har riktade följdfrågor. Alla oväntade fel återstår. |
| J15-12 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktad hjälp till mellanled och förkunskap finns. Alla stöd- och omförsöksvägar återstår. |
| J15-13 | PASS | PASS | EJ KONTROLLERAD | Återgång med bevarat svar och enhet prövad i Fy1. Ma3c och alla avbrottslägen återstår. |
| J15-14 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Tidigare steg behålls i de inspekterade förklaringarna. Samtliga kedjor återstår. |
| J15-15 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Skyddade uppföljningar jämförda med basen; facitdöljning i alla interaktionslägen återstår. |
| J15-16 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Kuber, graf och specialtrianglar har riktade figurer. Full behovsinventering per bild återstår. |
| J15-17 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Pythagoras och densitetsgrafens etikett kontrollerade. Alla figurers geometri återstår. |
| J15-18 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Gemensam modell och återställning finns. Ändlägen och kombinationer behöver full omkontroll. |
| J15-19 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | 468 Fy1-fall över 12 startvärden och tre nivåer passerar. Full progression i alla pilotvägar återstår. |
| J15-20 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Rätt med stöd skiljs från eget försök i riktade prov. Alla övergångar till ny uppgift återstår. |
| J15-21 | PASS | PASS | PASS | Sju genererade kopior och källbindning kontrollerade med synk- och registerprov. |
| J15-22 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Lokal begränsad parser och inga nya externa anrop i ändringarna. Full nätverks- och lagringskontroll återstår. |
| J15-23 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktad fyrbreddsmatris och inspekterade bildurval finns. Full K20-inspektion återstår. |
| J15-24 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Fellogg och kodprov finns. Slutgrind och lärarens beslut om standarden återstår. |

### J17-

| Krav | SI | D | M | Belägg och begränsning |
|---|---|---|---|---|
| J17-01 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Lokala frågor, figurer och återgång har riktade webbläsarprov. Alla ingångar och fokuslägen återstår. |
| J17-02 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktade frågor om liter, prefix och rotbråk kontrollerade. Alla sök- och hjälpsvar är inte genomlästa. |
| J17-03 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Ma3c:s konstruktionssteg har särskilda markeringar. Pekmål efter all rullning, ändrad bredd och reducerad rörelse återstår. Ma3c:s tidigare brist är rättad i kod. |
| J17-04 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Parser, symboler, precision och MathML prövade lokalt och i urval i webbläsare. Full visuell notation återstår. |
| J17-05 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Densitetens felaktiga omskrivning upptäcks i riktat prov. Alla felkategorier och mellanled återstår. |
| J17-06 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | 468 numeriska generatorfall passerar. Full elevprogression och Ma3c:s samtliga vägar återstår. |
| J17-07 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Versionssynk och lokal kod kontrollerade. Fullt nätverks-, lagrings- och säkerhetsprov återstår. |

## Senaste rättelsen

Densitet bild 6 har en figurhjälp med enbart MathML. Jafla markerar nu det senaste matematiska ledet och riktar pekanimationen dit när utrymmet medger det. Ett riktat webbläsarprov har lagts till. Omprovet passerade i slutkörningen nedan. Se J17-LUNA-15 i felloggen.

WebKit 390 i körning 52983438184 hittade även en för lång hastighetsomvandling på Densitet bild 2. Den är delad i två fullständiga likheter. Fyra källkort och lektionsbindningen har uppdaterats efter kontroll. De båda riktade webbläsarproven fick timeout när samma bild återvaldes utan återställning. Testet återställer nu bilden mellan lägena. Båda rättelserna passerade omprovet nedan. Se J17-LUNA-16–17.

## Slutomprov av kodrevisionen

- [Jafla 1.7 pilot QA](https://github.com/jacobflinder/Lektioner/actions/runs/52986158072) på bdaa1c4622f0cf0db4bc3764a476cab5c9f6e96b slutfördes med 10 av 10 godkända jobb. Riktade prov passerade i Chromium och WebKit. De åtta bildjobben gav 107 tillstånd vardera vid 390, 768, 1280 och 1920 px, totalt 856. Bildmått, MathML och sidfel kontrollerades automatiskt utan kvarstående fel.
- Faktiska bilder granskades i urval, däribland WebKit 390 för start och steg, WebKit 768 för Densitets klassrumsbilder, WebKit 1920 för Ma3c:s klassrumsbilder samt jämförande vyer i WebKit 1280 och Chromium 1920. Detta är inte fullständig manuell inspektion av alla 856 tillstånd. K20 förblir därför öppen.
- [Riktad Fy1 MathML-QA](https://github.com/jacobflinder/Lektioner/actions/runs/52986158006) passerade. [Bred Fy1-kurskontroll](https://github.com/jacobflinder/Lektioner/actions/runs/52986158034) pågick vid rapporteringen. Kontrollera dess slutresultat före ett publiceringsbeslut.
- Tre lokala interaktiva förhandsvisningar kan köras från det separata förhandsvisningspaketet. PR-diffen innehåller de ursprungliga lektionsfilerna. Ingen Pages-publicering eller generell standardattest har gjorts.

## Publiceringskontroll

Jacob bad att få granska efter publicering. [PR #652](https://github.com/jacobflinder/Lektioner/pull/652) sammanslogs som `13173275e40755877c4986402a3456a90efa32f5`. Följande ordinarie Pages-adresser svarade med filer som byte för byte överensstämde med den granskade revisionen.

- [SI-systemet](https://jacobflinder.github.io/Lektioner/fy1/kapitel-2/si-systemet/)
- [Densitet](https://jacobflinder.github.io/Lektioner/fy1/kapitel-2/densitet/)
- [Exakta trigonometriska värden](https://jacobflinder.github.io/Lektioner/mato1c/kapitel-4/exakta-trigonometriska-varden/)

Kontrollen omfattade de tre indexfilerna, SI- och densitetsskripten, kursstartens Jafla och uppgiftsdata, Ma3c:s Jafla och lektionsutkast samt tre gemensamma Jafla 1.7-skript. Publicering för lärargranskning innebär att återstående manuella kontroller och beslut om generell standard kvarstår.
