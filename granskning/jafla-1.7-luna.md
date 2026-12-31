# Lunas granskning av Jafla 1.7

## Omfattning

PR #652 omfattar SI-systemet, Densitet och Exakta trigonometriska värden. Underlag är Astras arbetsorder, Sols protokoll, kursens instruktioner och tidigare källgranskningar. För Fy1 gäller Jacobs reservbeslut om tidigare originalkontroll. Originalfilm och bok har inte nykontrollerats här. Ma3c:s tidigare dokumenterade originalkontroll har begränsningar enligt källkartan.

## Rättelser

- J17-SOL-08: Ma3c:s figurhjälp visar nu kvadratens konstruktion och den liksidiga triangelns höjd stegvis. Diagonalen respektive höjden markeras när de införs. Texten följer respektive steg. Tidigare kopierades den aktuella lektionsbildens figur även när den ännu saknade de delar som förklaringen nämnde.
- Webbläsarproven fångade först textens felaktiga ordning. Den korrigerades. Ett följande prov jämförde ordet med fel skiftläge. Testet korrigerades med skiftlägesoberoende jämförelse. Geometrin och texten kontrolleras fortsatt i provet.
- Oberoende räknekontroll i .github/qa/jafla17-luna-math.py omfattar SI-dimensioner, avrundning, densitet och trigonometriska värden. 85 kontroller passerar. Det är ett begränsat matematiskt prov, inte ett fullständigt facit för alla befintliga lösningar.

- SI och Densitet visar nu sammansatta enheter med upprätta enhetssymboler och snedstreck. Matematiska kvoter och kvoter av mätvärden behåller bråkstreck. Ändringen gäller de två piloternas visning.

## Kontrollunderlag

Sols bildkarta och kravmatris finns i jafla-1.7-sol-protokoll.md. Ordinarie index-HTML är oförändrad från Astras bas. SI-systemet tränar bland annat längd, area och volym. Densitet skiljer massa = densitet · volym från densitet = massa/volym. För Ma3c följer härledningen Pythagoras och kvoter i de två trianglarna. Vid 90° saknar tangens värde.

Kontroller som körts lokalt omfattar 468 numeriska fall, begränsad ekvationskontroll, enheter och precision, genereringssynk samt publiceringsregister. Se PR för aktuell webbläsarkörning. Kontrollerna avser avgränsade elevvägar.

## Bedömningsgräns

Fullständig oberoende granskning av samtliga K01–26, J15-01–24 och J17-01–07 i alla tre lektioners samtliga visnings- och interaktionstillstånd är ännu inte belagd. Särskilt kvarstår visuell kontroll av övriga figurvägars exakta pekmål och samtliga lösningskedjor, bokhänvisningar och skyddade vyer. Ingen generell standardattest eller elevpublicering har gjorts. Förhandsvisningarna finns i PR-grenen och kan köras enligt Sols protokoll.

## Lunas kontrollmatris

P betyder kontrollerat inom det angivna beläggets omfattning. E betyder ej fullständigt kontrollerat. Å betyder att åtgärd återstår. Matrisen gäller SI, Densitet och Ma3c var för sig. Ett E kräver fortsatt granskning före färdigstatus. Fullständiga kravtexter finns i gemensam checklista och Jafla 1.5/1.7.

| Krav | SI | Densitet | Ma3c | Lunas belägg och återstående kontroll |
|---|---|---|---|---|
| K01 | E | E | E | Tidigare dokumenterade källkontroller och index jämförda. Ny original- och bokkontroll saknas. |
| K02 | E | E | E | Ordinarie index oförändrade mot Astra. Full metodjämförelse mot original återstår. |
| K03 | E | E | E | 85 oberoende räknekontroller och 468 generatorfall. Alla äldre lösningar återstår. |
| K04 | E | E | E | Kontrollerat kubomvandling, densitetens omskrivning och Pythagoras. Samtliga härledningar återstår. |
| K05 | P | P | P | Mål och slutkontroll bevarade i index jämfört med basen. |
| K06 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K07 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K08 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K09 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K10 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K11 | P | P | P | Ordinarie aktiviteter och bokanvisningar bevarade i oförändrade index. |
| K12 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K13 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K14 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K15 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K16 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K17 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K18 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K19 | E | E | E | Riktade webbläsarprov och tidigare skärmbilder. Full visuell granskning av alla tillstånd återstår. |
| K20 | E | E | E | Riktade webbläsarprov och tidigare skärmbilder. Full visuell granskning av alla tillstånd återstår. |
| K21 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K22 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K23 | P | P | P | Lokal byggkälla och versionsbindning kontrollerade med synk- och registerprov. |
| K24 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| K25 | E | E | E | PR är utkast. Ingen sammanslagning eller Pages-publicering. Slutgrind öppen. |
| K26 | E | E | E | PR är utkast. Ingen sammanslagning eller Pages-publicering. Slutgrind öppen. |
| J15-01 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-02 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-03 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-04 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-05 | E | E | E | Egna svar och riktade webbläsarprov. Alla gamla uppgiftsfall återstår. |
| J15-06 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-07 | E | E | E | Avgränsad ekvationskontroll och precision provade. Fri lösning och alla felvägar återstår. |
| J15-08 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-09 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-10 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-11 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-12 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-13 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-14 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-15 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-16 | E | E | E | Ma3c:s konstruktion rättad. Övriga figurers fullständiga granskning återstår. |
| J15-17 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-18 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-19 | E | E | E | 468 numeriska generatorfall kontrollerade. Full progression och alla elevvägar återstår. |
| J15-20 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-21 | P | P | P | Lokal byggkälla och versionsbindning kontrollerade med synk- och registerprov. |
| J15-22 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J15-23 | E | E | E | Riktade webbläsarprov och tidigare skärmbilder. Full visuell granskning av alla tillstånd återstår. |
| J15-24 | E | E | E | PR är utkast. Ingen sammanslagning eller Pages-publicering. Slutgrind öppen. |
| J17-01 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J17-02 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J17-03 | E | E | E | Kvadrat och triangel har stegbilder med markering. Övriga pekmål och rörelse återstår. |
| J17-04 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
| J17-05 | E | E | E | Avgränsad ekvationskontroll och precision provade. Fri lösning och alla felvägar återstår. |
| J17-06 | E | E | E | 468 numeriska generatorfall kontrollerade. Full progression och alla elevvägar återstår. |
| J17-07 | E | E | E | Fullständig kontroll enligt kravtexten återstår. |
