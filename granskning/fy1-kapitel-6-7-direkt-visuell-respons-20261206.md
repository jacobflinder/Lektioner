# Fy1 kapitel 6–7 – riktad visualiseringsrevision 2026-12-06

Bas 841a317e5c165d723a41677cce5c397ddcbabadc. Inventering av samtliga fem befintliga lektionsmodeller i respektive kapitel. Fokus på fysik som förändras direkt efter ett elevval. Ingen ny beräkningsmetod.

| Lektion | Resultat av modellinventering |
| --- | --- |
| 6 Tryck | Kontaktytans figur reagerar redan direkt. Kompletterat kärlmodellen med identiska tryckstaplar på fast skala 0–170 kPa, samma lufttryck och samma vätsketryck på samma djup. Talvärden visas separat. |
| 6 Arkimedes princip | Lyftkraftspilen och två mätarstaplar på samma 0–15 N-skala följer nedsänkt volym direkt. Sensorutslag minskar exakt lika mycket som vågens belastning ökar. |
| 6 Ideala gaslagen | Kolv, gaspartiklar, grafmarkör och luftpåse reagerar redan direkt. Oförändrad i denna riktade revision. |
| 6 Extra tryck och gaser | Modellpunkter ändras direkt vid vätskeval. Behåll avsiktlig aktivitet att själv bestämma grafens lutning före att linjen visas. |
| 6 Repetition tryck | Flytläge följer vald massa redan. Oförändrad. |
| 7 Värme och temperatur | Temperaturstaplar för 1 och 2 kg vatten följer energivalet direkt, talvärden visas separat. |
| 7 Smälta och stelna | Valt fasavsnitt och partikelbild ändras redan direkt. Oförändrad. |
| 7 Laboration specifik värmekapacitet | Modellgraf ändras direkt vid val av massa; behåll elevuppgiften att välja och beräkna lutningen. |
| 7 Uppgifter och labbrapport | Markeringar och lutningstriangel följer val av mätpunkter. Oförändrad. |
| 7 Repetition tryck och värme | Vätsketryckets del av totaltrycket följer djupreglaget direkt, fasta yttrycket oförändrat, exakta värden separat. |

Nya regressioner på fyra skärmstorlekar: tryckstaplarnas proportionalitet och identiska värden, sensor- och vågstaplarnas kraftbalans, temperaturstaplarnas förhållande 2:1, tryckstapelns direkta respons, dolt facit och reset. De befintliga beräkningsstegen, uppgifter, elevaktiviteter och modellernas givna värden har inte avsiktligt ändrats. JS-syntax godkänd.

Begränsning: detta är en första modellkodsinventering och riktad revision av befintligt publicerat material, inte en fullständig ny originalfilm-/PDF-granskning. Källkontroll, faktisk visuell slutkontroll, browser-QA och publiceringskontroll återstår. Inget slutgodkännande.

## Riktad slutkontroll
Jacob har klargjort att originalkontrollen utfördes vid skapandet; den upprepas inte i denna visualiseringsrevision. Tidigare källkontroll gäller, befintlig metod och uppgiftsstruktur bevaras. Riktad browser-QA 47636516919 godkänd. Faktiska bildfiler i artefakt 15982286880 öppnade och inspekterade: samma-djup-samma-tryck, kula-och-vag, samma-energi-olika-massa och tryck-vid-tio-meter i samtliga fyra storlekar 390×844, 768×1024, 1280×800 och 1920×1080 (16 riktade modellbilder), samt kontroll av kontaktyta och värmekurva på 1280. Samtliga centrala modeller, kontroller och numeriska återkopplingar ryms på 1280×800, navigation kan ligga under vikningen; vertikal scroll på mobil och surfplatta. Tryckstaplarna har samma längd vid samma djup, lyftkraft och mätarstaplar motsvarar samma kraftskala, temperaturstaplarna har 2:1, tryckets två delar visas med rätt proportion. Inga visuella blockerare i de inspekterade modellerna. Detta godkänner de fyra riktade ändringarna, inte en full ny bild-för-bild-granskning av alla tio lektioner. Publiceringskontroll efter merge återstår.

## Återstående oförändrade modeller – faktisk bildkontroll
Run 47679680089: samtliga åtta riktade lektionstester gröna. Faktiska modell-PNG öppnade i Python från åtta individuella ZIP-paket i fyra storlekar (390×844, 768×1024, 1280×800, 1920×1080). Resultat per återstående lektion:
- Ideala gaslagen (15999932722): kolv, 8 partiklar, 15 ml/240 kPa och korrekt grafpunkt. På 1280×800 hamnar reglage och facit delvis utanför vikningen (sida 1061 px), även 1920×1080 överskrids. Kompaktera de två SVG på bild 2; bevara proportioner. Påsen vid 10,3 m och 50,04 % volym läsbara och modellkort ryms redan; ingen ändring på bild 6.
- Extra tryck och gaser (16000406414): oljans linje, avläst 3,14 kPa vid 0,4 m och lutning 7,86 kPa/m korrekta; modell och facit ryms på 1280×800, navigation under vikningen. Oförändrad.
- Repetition tryck (16000107319): klossens flytläge vid 0,80 kg, 0,8 dm³ och 7,86 N läsbara och modellkortet ryms. Oförändrad.
- Smälta och stelna (16000840254): kokplatå 100 °C och partikelfigur synliga i alla fyra storlekar, men delar av knappgruppen och facit utanför 1280×800 (sida 979 px). Kompaktera kurva och kontrollgrupp utan att förändra klickytor eller fysik.
- Laboration specifik värmekapacitet (16000082250): linjen och lutningstriangeln vid 1 kg, 1,2 K/60 s = 0,02 K/s riktiga; facit går nedanför 1280×800 (sida 936 px). Riktad kompaktering av graf och kontroller.
- Uppgifter och labbrapport (16000172124): 30/90 s och lutningstriangeln läsbara; beräkningskedjan 2,4 K/60 s = 0,040 K/s hamnar nedanför vikningen på båda projektorstorlekarna (sidor 1175 och 1184 px). På breda projektorer placeras samma, oförändrade lösningsblock i vänster kolumn under frågan bredvid figuren. Behåll mobilordningen och alla mellanled.
Ingen observerad horisontell klippning i de inspekterade mobil-/surfplattebilderna; vertikal scroll behövs. Fem konkreta layoutjusteringar totalt i kapitel 5–7, fyra här. Ingen fysik, lektionsdata, uppgift, Socrative, demo eller beräkningsmetod ändras. Eftermerge-/Pages-kontroller för #420 gröna (47639006875, 47639006945, 47639006987). Ny riktad QA och faktisk slutbildkontroll av de fyra rättade modellerna krävs före publicering.
