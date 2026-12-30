# Sol → Luna · SI-systemet och Densitet
30 december 2026. **Granskningsutkast – ej publiceringsklart.**

## Underlag
Astra: Fy1_SI-systemet_och_Densitet_Astra_Sol_Luna.md. Utgångspunkt huvudgrenen 8127e7e2fec609cab073f0cc509f1c16ce9daed1.
Lästa tidigare källkartor: granskning/fy1-si-systemet-gy25.md och granskning/fy1-densitet-gy25.md. De dokumenterar faktiska original-PDF:er, tidsstämplade filmrutor, bok och planering vid tidigare granskning. Sol har inte haft direkt tillgång till originalfilmerna, PDF:erna eller aktuella bokuppslag. Jacob har den 30 december uttryckligen godkänt att tidigare dokumenterad originalkontroll får användas om källorna inte hittas. De två tidigare källkartorna utgör därför originalbelägget. Ingen ny direkt kontroll påstås. Ingen ändring av uppgiftsnummer, Socrative-kod eller kursplanering.

## Bildkarta före och efter
| Bild | SI-systemet | Densitet |
|---|---|---|
| 1 | Startfråga + mål kvar, lärarnotis om negativ exponent | Klossarna + mål kvar, lärarnotis lika volym |
| 2 | Tabellen och härledda enheter kvar, lärarnotis om s | Hastighetskedja kvar, lärarnotis om riktning |
| 3 | Prefixlistor kvar, stöd för ms/m/s/Mm/s | Avrundning och ns kvar, återkallning |
| 4 | Ljusfigur, givna värden och räkneled kvar, guidning mellan delarna | Definition och kuber kvar, återkoppling till öppningen |
| 5 | Modeller och historik kvar, två skäl | Omvandlingskedja kvar, återblick på SI-kuben |
| 6 | Värdesiffror och mätvärde kvar | Algebra m och V kvar, fråga före visning, definition synlig |
| 7 | Exempelkedjor kvar, faktorintervallet förtydligat | Potatis och taxi kvar, origo |
| 8 | Befintlig modell kvar, lagerväljare tillagd | Graf och reglage kvar, referenspunkt, triangel, jämförelselinje |
| 9 | Socrative kvar, individuell återkontroll; Jafla stängd | Laboration kvar, mätinstruktion och materialjämförelse |
| 10 | Bokuppgifter och film kvar, gröna bokrutor | Bokuppgifter och film kvar, gröna bokrutor |
| 11 | Tre mål och lösningar kvar, individuellt först; Jafla stängd | Tre mål och lösningar kvar; Jafla stängd |

Lokal Jafla kopplar in gemensam begreppssökning. Avgränsade frågor och begrepp är författade i kursstart-jafla.js. Befintliga avatarbilder används. Markeringar, valbara guidningssteg och återställning är införda. Fortsatt Sol-arbete: två konkreta exempel med olika svårighetsgrad, förkunskapsstöd, sammanfattning, varför, egen övning, jämförelse med förklaring och självbedömd återkoppling samt fördjupning per ordinarie bild. Jaflas befintliga ansikten används för olika tillstånd och en återanvänd kropp/hand från den gemensamma visa-funktionen markerar objekt när det finns plats. På små skärmar används kontur och text. Det finns en separat lokal visuell handledning; den befintliga källbundna Jafla-panelen och dynamiska startbryggan bevaras. Figurvalet är selektivt: tre begreppsområden har egna figurer och övriga går tillbaka till rätt lektionsbild. Inget automatiskt rättpåstående om elevens fritext. Böckerna har kunskapsstöd men ingen kopierad lösningsbank. Inget AI- eller videoanrop behövs för den lokala funktionen.

## Egenkontroll
Node syntaxkontroll PASS för tre JS-filer. Node-inläsning av lektionsdata gav 11 bilder per lektion, tre lösningssteg för vardera slutkontroll och tidigare rubriker bevarade. Oberoende räkning PASS, 300e6 × 0,10e−3 = 30 000 m, 90/3,6 = 25 m/s, 81/30 = 2,7 g/cm³. Chromium kunde inte starta då binären saknas. CI har kört webbläsarkontroller; två mobilfel upptäcktes och har rättats, omprov krävs. Ingen full UI-, mobil-, tillgänglighets- eller regressionskontroll att attestera.
K01–K26 samtliga är EJ SLUTVERIFIERADE. K01–K04 och K10–K11 ska jämföras mot de tidigare dokumenterade originalkontrollerna och aktuell webb. K05–K09 och K12–K22 kräver körning av de ändrade bilderna samt jämförelse med original. K23–K24 kräver kunskapssynk och fellogg. K25–K26 kräver full CI och verifierad publicering. J15-kontroller återstår.
Kunskapskort, källfingeravtryck, publication-reviews och live-source-versions har synkats med de ändrade källorna. Katalogens planerings- och registerkällor är oförändrade. Inga AI-godkännanden har lagts till. Jafla publication sync och knowledge QA passerade på tidigare mellanrevision 86db958; senaste revision kräver ny kontroll. Browser-QA fann felaktig sökbordsselektor (fältet är en combobox) och för hög modell vid projektorvisning. Rättat genom direkt fält-ID och frivilligt expanderbara kub-lager, samt bevarad geometriassertion på rätt SVG. Ny browser-QA fann horisontell klippning i grafens lutningsberäkning samt överbredd vid 320 px på SI-bild 2. Sol har delat beräkningen i tre fullständiga likheter, anpassat tabell och Jafla-panelens bredd och utökat felrapporteringen. Omprov krävs.

## Lunas uppdrag
Läs hela Astras arbetsorder. Åtgärda kvarstående brister i implementationen, särskilt exakta pekankare, minspel och återkoppling, skydd mot facit och begreppens täckning. Verifiera både A–C och varje enskild punkt i arbetsordern. Använd befintlig gemensam visuell handledning i den mån den kan anpassas utan regression i andra kurser. Kontrollera direkt originalkällor och fullständiga lösningskedjor. Provspela på mobil och dator i båda lägen. Kör kapitel-2 QA, gemensamma Jafla-tester och kunskapspubliceringens kontroller. Registrera alla aktuella fel i felloggen. Korrigera, testa igen och publicera endast efter full och oberoende granskning. Använd tidigare dokumenterad originalkontroll enligt Jacobs uttryckliga beslut när källorna inte kan hittas. Redovisa metodkonflikter om sådana påträffas. Publicera inte detta utkast direkt.
