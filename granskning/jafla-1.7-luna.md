# Lunas granskning av Jafla 1.7

## Omfattning

PR #652 omfattar SI-systemet, Densitet och Exakta trigonometriska värden. Underlag är Astras arbetsorder, Sols protokoll, kursens instruktioner och tidigare källgranskningar. För Fy1 gäller Jacobs reservbeslut om tidigare originalkontroll. Originalfilm och bok har inte nykontrollerats här. Ma3c:s tidigare dokumenterade originalkontroll har begränsningar enligt källkartan.

## Rättelser

- J17-SOL-08: Ma3c:s figurhjälp visar nu kvadratens konstruktion och den liksidiga triangelns höjd stegvis. Diagonalen respektive höjden markeras när de införs. Texten följer respektive steg. Tidigare kopierades den aktuella lektionsbildens figur även när den ännu saknade de delar som förklaringen nämnde.
- Webbläsarproven fångade först textens felaktiga ordning. Den korrigerades. Ett följande prov jämförde ordet med fel skiftläge. Testet korrigerades med skiftlägesoberoende jämförelse. Geometrin och texten kontrolleras fortsatt i provet.
- Oberoende räknekontroll i .github/qa/jafla17-luna-math.py omfattar SI-dimensioner, avrundning, densitet och trigonometriska värden. 85 kontroller passerar. Det är ett begränsat matematiskt prov, inte ett fullständigt facit för alla befintliga lösningar.

## Kontrollunderlag

Sols bildkarta och kravmatris finns i jafla-1.7-sol-protokoll.md. Ordinarie index-HTML är oförändrad från Astras bas. SI-systemet tränar bland annat längd, area och volym. Densitet skiljer massa = densitet · volym från densitet = massa/volym. För Ma3c följer härledningen Pythagoras och kvoter i de två trianglarna. Vid 90° saknar tangens värde.

Kontroller som körts lokalt omfattar 468 numeriska fall, begränsad ekvationskontroll, enheter och precision, genereringssynk samt publiceringsregister. Se PR för aktuell webbläsarkörning. Kontrollerna avser avgränsade elevvägar.

## Bedömningsgräns

Fullständig oberoende granskning av samtliga K01–26, J15-01–24 och J17-01–07 i alla tre lektioners samtliga visnings- och interaktionstillstånd är ännu inte belagd. Särskilt kvarstår visuell kontroll av övriga figurvägars exakta pekmål och samtliga lösningskedjor, bokhänvisningar och skyddade vyer. Ingen generell standardattest eller elevpublicering har gjorts. Förhandsvisningarna finns i PR-grenen och kan köras enligt Sols protokoll.
