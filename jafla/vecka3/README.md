# Jafla 1.5 för vecka 3

Sammanhållet lokalt jämförelsepaket för 18–22 januari 2027. Starta på start.html och öppna en av de åtta lektionerna. Jafla-knappen i lektionen öppnar hjälpen till aktuell bild. index.html är också kvar som fristående övningsbank och används inbäddad av panelen.

## Sammanförda funktioner

87 webblektionsbilder har en uttrycklig koppling i support-map.json. Samma panel innehåller det tidigare 1.0-stödet och de nya 1.5-funktionerna. Det här är svårt, förklara bilden, sammanfatta och förkunskaper ger lektionsanknuten hjälp. Enklare exempel och egen uppgift använder den gemensamma matematikmotorn där numeriska svar passar. Testa mig börjar med stängd hjälp. Utmaning ber eleven motivera en vidare konsekvens av samma modell. Där ett tal inte lämpar sig skriver eleven ett resonemang och jämför med en förklaring. En lärare eller eleven själv bedömer resonemanget.

Förklaringen och hjälpen följer lektionens riktiga bildväljare. Övningen bevaras vid växling till en förklaring och tillbaka, och när panelen stängs/öppnas på samma bild. Vid bildbyte eller återställning tas den gamla bildens övning bort. Numeriska övningar kan få flera varianter. Redan visade varianter markeras som återkallning. Inget rätt svar upphöjs till en allmän kunskapsattest.

De avslutande självkontrollerna får endast sammanfattning och förkunskaper. Ursprungligt bokarbete, aktiviteter och dolda lösningar ligger kvar i lektionsfilerna. De nya övningarna kompletterar undervisningen och ersätter inte dessa uppgifter.

## Matematik och figurer

Inmatning med svenska decimaltecken, bråk, rötter, potenser och vinkelsvar. Symbolknappar och MathML-förhandsvisning visar det skrivna uttrycket. Kontroll av exakta värden, avrundning, dubbla/saknade vinklar och okänd syntax använder en byteidentisk kopia av PR 571:s 1.5-motor på 899fa17. Egna mellanled och kumulativa lösningar hör till samma övning. Induktionsstödet följer webblektionens U för spänning; stråldosernas ε behålls för effektiv dos.

Förklaringen kan visa en kopia av den faktiskt synliga SVG-figuren i aktuell lektionsbild. Reglage i lektionen uppdaterar kopian. Dolda facit tas inte fram av kopieringen. Jafla öppnas under lektionsinnehållet i samma sidflöde på alla skärmstorlekar. Panelen växer med innehållet. Eleven scrollar mellan lektionen och hjälpen eller använder knappen Till lektionsbilden. Övningen behålls när eleven återvänder till samma bild. Elevvyn visar namnet Jafla utan versionsnummer. Övningar visar egna figurer och uträkningar tillsammans.

## Källor och kvarvarande granskning

sources.json låser de använda webbkällorna till exakta blobbar. support-map.json kopplar samtliga 87 bilder till ämnesmodell, bildspecifik förklaring och skydd för självkontroll. Sju ursprungliga HTML-filer skiljer sig från main 9b5e92c enbart genom laddningen av Jafla-paketet. Induktion har dessutom två dokumenterade metodrättelser från PR571 c0903d55, med konventionell strömriktning enligt lärarens beslut. Vecka 2-grenen och Newtons andra lag har inte ändrats.

Full ny granskning av original-PDF/filmer, K01–K26, Safari och klassrumsprövning är inte genomförd. Källkort och godkännanden har inte ändrats. Paketet förbereds för publicering efter Jacobs uttryckliga beslut den 17 december. Se PUBLICERINGSGRANSKNING.md för utförda kontroller och avgränsningar. Induktion delar adress med vecka 2 och behöver samordnas med den pågående PR 571 före gemensam publicering. Inga pågående andra grenar har skrivits över.

## Kontroller

node check.cjs kontrollerar 112 numeriska/vinkelkontroller och oberoende referensvärden. check-browser.mjs provar den fristående banken över alla 36 träningsområden och fyra bredder. check-integrated.mjs provar de 87 bildkopplingarna och de åtta hjälplägena. check-layout.mjs provar alla åtta lägen vid fyra skärmbredder. check-state.mjs provar bevarat svar mellan hjälplägen, stängning, eget försök och bildbyte. check-dynamic.mjs provar levande figurkoppling, tangentbordsstängning och jämförelse efter eget fritextförsök. Webbläsartesterna använder Playwright och en server vars rot är repot. Adressen kan anges i JAFLA_V3_ORIGIN, med http://127.0.0.1:8790 som standard.

check-inline-layout.mjs provar placering under lektionen, automatisk höjd, återgång till bilden och bevarat övningssvar i åtta lektioner vid tre skärmbredder.

Se PROTOKOLL.md för faktiskt genomförda kontroller och kvarstående begränsningar.
