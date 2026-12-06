# Fy1 kapitel 8–9 – påbörjad ny djupgranskning 2026-12-05

Referens för denna inventering: main `367653a3690eab1b764df75793a4b2f6cb115b14`. Tidigare publicering/källkontroller är inte nya slutgodkännanden. Direkt tillgång till originalmaterial och renderad lektions-QA återstår. Ingen annan kurs eller kapitel 2–7 ändras.

## Lektionsregister (status vid inventering)

| Lektion | HTML-blob vid inventering | Ny granskning |
|---|---|---|
| 8.1 Coulombs lag | f761f405112cf9328e0b12790fe5ea0017ad4e10 | Inventerad |
| 8.2 Elektriska kretsar | b4d9f84ce007f9b138e9916bf296a71a7122f037 | Inventerad |
| 8.3 Serie- och parallellkoppling | 8f83df3cba264ac6ad5595d525dcc5fa6cc94257 | Inventerad |
| 8.4 Elektrisk effekt | 8865883d299cc961187a4401649d78ff61dcc020 | Inventerad |
| 8.5 Elektriska fält | 1ddb39de753c5df5604ed30592a7bd21c3f14c66 | Inventerad |
| 8.6 Potential | ae91fceb4e90a9daf8103d3ae759b6bcab7ff5c2 | Inventerad |
| 9.1 Standardmodellen | 53b94d59ab0fc5719898e37727bfd5d5d32cdfa1 | Inventerad, första källkodsläsning |
| 9.2 Elektromagnetisk strålning | e7c3cc5d1846574b41e71a9df6b5d6f016670997 | Inventerad, första källkodsläsning |
| 9.3 Isotoper och nuklider | dba62e28e30f429f23d36358599d5381d8aaf705 | Notationsfel åtgärdas i utkast, QA återstår |
| 9.4 Kärnreaktioner | 28464fbb60d893be61320c3e6993ce6706843dbe | Notationsfel åtgärdas i utkast, QA återstår |
| 9.5 Aktivitet och halveringstid | 7cc5b895e0018fb279d69b0b6cac2c38f9e9c26b | Inventerad, första källkodsläsning |
| 9.6 Strålning möter materia | 0ca77063f5c885ede03f6972f2403a527cbe5390 | Inventerad; separat komplett browser-QA behöver verifieras, saknas i aktuella workflow-listan |
| 9.7 Stråldoser | 4b7a0a03a73887a5f9ef8225b1c58334ba61cfef | Inventerad, första källkodsläsning |
| 9.8 Fusion och fission | a7f45277d5b625a32f1405ae8f02f401ad1e648d | Notationsfel åtgärdas i utkast, QA återstår |
| 9.9 Medicinska metoder | e58276d64e5e4e982111cf5eb44aedfec9bfcd9a | Inventerad, första källkodsläsning |

## Konkret fel i 9.3, 9.4 och 9.8
- 9.3 bild 2: nuklidsymbolen X samt kol-14 i återkopplingen använde msubsup (högerplacerade index).
- 9.4: gemensam nuc-helper använde msubsup för kärnreaktionerna. Masstal och atomnummer ska vara vänsterplacerade.
- 9.8 bild 8: samma fel för D+D → He-3+n. Rättat med mmultiscripts/mprescripts, utan ändrade tal eller metod.
- Lästa historiska källkartor för 9.3, 9.4, 9.8; inte en ny direkt kontroll av originalen. Befintliga browser-QA kompletteras med kontroll av faktisk renderad geometri i fyra storlekar. Befintliga testkrav bibehålls. Lokal Chromium-prototyp bekräftar stöd för vänsterindex, men är inte verifiering av lektionerna.
- Kapitel 9:s översikt märker 9.8–9.9 som teknisk slutgranskning. Källkartornas historiska klarmarkering och faktisk nuvarande status måste särskiljas.
- Fullständiga lektions- och modellversioner, samtliga bildnummer, fynd/åtgärder och skärmbilder ska loggas successivt; detta är en första avgränsad rättelse, inte fullständig granskning.

## 9.6 – konkreta nya fynd och rättelser
- Inbäddad GM-demo: skärmens vänsterkant varierar med tjockleken, men partiklar stoppades vid fast x=356. Stoppet följer nu faktisk skärmgeometri. Ingen skärm betyder full schematisk transmission, tjockleksreglaget är då inaktivt.
- Modellens animering lämnade partiklar frusna på skärmen efter tio sekunder och återställning av lektionsbilden återställde inte iframe-modellen. Rättat, inklusive stopp vid bildbyte och dynamisk iframe-höjd. Förväntad kvalitativ modellrespons skiljs från faktiskt simulerade pulser.
- Bild 3: ogiltig HTML med div i p i återkopplingen rättad. Bild 8: förtydligat att exponentiell dämpning avser primärstrålning utan bidrag från spridda fotoner. Inga givna tal, uppgifter eller lösningsled ändrade.
- Ny egen 9.6-suite i befintliga workflow: fyra storlekar, alla 10 bilder, alla svarsalternativ, fulla lösningssteg, GM-förutsägelse, stopp, komplett körning, reset, bildbyte och screenshots. Testresultat och faktisk bildinspektion kvarstår. Historisk KALLKONTROLL läst; originalen inte återlästa.

## Ny visuell och interaktiv vidareutveckling – 9.6 bild 8
Befintlig dämpningsberäkning har fått en skärm- och grafmodell som använder exakt samma μ=0,063 mm⁻¹. Reglage 0–30 mm, ändrad tjocklek döljer återkoppling tills eleven förutspått; efter aktiv visning motsvarar strålbredd, grafpunkt och procent samma e^(−μx). Ingen ny bild eller borttaget beräkningsled. Regressionen testar 0/10/20/30 mm, geometri och återställning i fyra storlekar. Faktisk visuell QA och Actions-resultat återstår.

## Lärarbeslut: direkt visuell respons
9.6 bild 8: stråle, skärmtjocklek och grafpunkt visas och ändras direkt vid varje reglageändring. Endast exakt beräknat procentvärde kräver aktiv visning. Regressionen verifierar synlig geometri innan klick på facit, samt återställning. Detta ersätter tidigare krav att dölja själva grafen. Browser-QA och bildinspektion kvarstår.

## 9.2 och 9.5 – ytterligare konkret visuell respons
9.2: efter teorin om fotonenergi, ny våglängdsmodell med våg på fast rumsskala, frekvens- och energistapel, gemensamt fysikaliskt tillstånd; värden separat. 9.5: befintliga tärningskast visas även direkt som observerade punkter i samma graf som förväntad sönderfallskurva, reset rensar utfallet. Inga nya lektionsbilder, inga ursprungliga uppgifter eller lösningssteg borttagna. 9.1 och 9.3:s befintliga valknappar ger redan direkt visuell respons i koden, men fullständig QA återstår. Ändringarna är inte slutverifierade.

## 9.1, 9.3, 9.7, 9.9 – riktade visuella rättelser
9.1 kvarkarnas färger följer vald proton/neutron. 9.3 vald energiövergång markeras direkt i båda figurerna. 9.7 tidigare normaliserade dosstaplar döljer ändringar av absorberad dos och strålslag; två fasta märkta skalor (0–100 mSv respektive 0–12 mSv) reagerar direkt och exakta beräkningar är dolda. Lektionsreset återställer dosmodellen. 9.9 vald doskurva betonas direkt medan återkoppling är dold. 9.5 tärningsgraf responsiv. Nya tester för visuella tillstånd. Fullständig original- och renderad bildkontroll återstår.

## 9.4, 9.8 och 9.9 – ytterligare metodtrogen vidareutveckling
9.4: direkt valbar partikelbokföring för beta-minus/beta-plus i befintlig teoribild. 9.8: val av relativ rörelseenergi syns i fusionens schematiska rörelsepilar utan att reaktionssvaret röjs. 9.9: PET-fotonerna slutar nu geometriskt på den ritade detektorringen; CT visar detektor mitt emot källan och rotationspil. Lektionsreset återställer inbäddade modeller. Nya QA kontrollerar betapartiklar, rörelsepilar och verkliga PET-geometrin. Alla nio lektioner har nu riktade kodändringar, men detta är inte en fullständig ämnes-/originalkontroll eller visuell slutgranskning.

## 9.8 – kärnornas förändring som eget interaktivt förlopp
Befintlig fissions-/fusionsdemo kompletterad med ett direktverkande trestegsreglage före–möte–efter för en enskild kärnreaktion. Fission: n + U-235 → U-236* → Kr-92 + Ba-141 + 3n (ett möjligt utfall, inte universellt). Fusion: två deuteriumkärnor → möte → He-3 + n i ett valt gynnsamt fall, annars två separata D. Energiinställning ändrar figuren direkt, separat förutsägelse/återkoppling kvar. Ingen originalbild eller lösningsrad borttagen. Test utökat med A/Z-bevarande i varje tillstånd, ändrat energiutfall och reset. Originalkontroll och faktisk bild-QA återstår.

## Rättelse efter testkörning 47544121043
9.6: det rapporterade felet `beam reacts without reveal` gällde en horisontell SVG-linje, som har geometrisk höjd noll trots synlig stroke. Utgående stråle ritas nu som en fylld rektangel med samma fysiska modell: höjd 16·exp(−0,063x), centrerad kring y=60, från skärmens bakkant x=135+3x till x=318. Reglaget ändrar både strålytan och grafen direkt; exakt numeriskt svar förblir dolt. Regressionen behåller synlighetskontrollen och kontrollerar dessutom positiv faktiskt renderad area, färg, centrering, tjocklek, start- och slutposition. Inga elevtexter, uppgifter, formler eller lösningsled har ändrats. JS-syntax godkänd. Ny browser-QA och visuell slutkontroll återstår.

## Layoutrevision 9.6
Dämpningsmodellens hela oförändrade HTML har flyttats från slutet av bild 8:s brödtext till en sidokolumn bredvid teorin. Reglage, stråle och graf ligger i samma modell och svarar fortfarande på samma fysikaliska samband. Alla tio bilder, givna värden, bokuppgifter, frågor, lösningssteg och lärarnoteringar bevarade; JS-lektionsdata jämförda. CSS anpassar modellens vertikala utrymme för dator och projektor. Regressionen kräver nu att reglaget, strålen och grafen ryms utan scroll vid 1280×800 och 1920×1080. Lokala resursversioner uppdaterade. Syntax verifierad; ny browser-QA och faktisk bildinspektion kvarstår.
