# Granskning – Jafla vecka 40

## Granskad avgränsning

- De två nya lektionernas alla 21 bilder är mappade mot exakt rubrik och position.
- Bokarbets- och avslutsbilder är skyddade. På skyddade bilder är endast sammanfattning och förkunskaper tillgängliga.
- Övningarna i `data.js` har självständiga värden och är separerade från uppgift 154–169 och Socrative-koden. Mappningen täcker fjäderperiod, största fjäderfart, matematisk pendelperiod, periodmätning, resonansbegrepp, fysisk pendel och frekvens.
- Källbilder hashkontrolleras efter att Jaflas integrationsrad tagits bort. En ändrad lektionssida gör knappen otillgänglig tills manifestet uppdateras.
- Övningssvar är lokalt kontrollerade; inga elevsvar skickas till nätverk eller sparas.

## Kontroller

- `check.cjs`: source-hash, rubrik-/bildmappning, skyddsstatus och 12 genererade varianter per numeriskt övningsområde.
- `check-browser.mjs`: koppling mellan aktiv lektionsbild och Jafla, knapplägen, övning, stängt facit och skyddad bokbild.
- `fy2/kapitel-2/qa/browser.cjs`: Chromium och WebKit, fem viewportstorlekar, MathML, etikettkollisioner, beräkningarnas avstånd till figurerna, klickbara disclosures och fokusläge.

## Begränsning

Jafla är kompletterande stöd. Den kan inte avgöra om en grupp har gjort en fysisk mätning korrekt eller bedöma en öppen laborationsförklaring; sådana resonemang behöver jämföras med observationer och lärarens återkoppling.
