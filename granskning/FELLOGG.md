# Gemensam fellogg – alla fem kurser

Lärarbeslut 2026-12-13: alla upptäckta fel och misstänkta brister ska sparas så att de kan åtgärdas senare. Gäller även Jaflas kunskapsinhämtning, inte enbart lektionsproduktion.

## Arbetsrutin
- Registrera fyndet direkt, innan granskningen går vidare. Sök efter tidigare poster och komplettera dem i stället för att dubblera.
- Spara stabilt ID, upptäcktsdatum, kurs, kapitel, lektion, exakt bild/position, källfil och version, belägg, konsekvens, föreslagen åtgärd, prioritet och status. Ange om felet finns i originalet, webblektionen, Jaflas kort eller extraktionen.
- Skilj verifierade fel från misstänkta brister och metodkonflikter. Gissa inte en rättelse när källorna är oklara. För aldrig in provuppgifter, bedömningsfacit, elevdata eller skyddade uppgiftstexter i felloggen.
- Status: Öppen (verifierat), Utreds (ej verifierat), Åtgärdad (ändring sparad, kontroll återstår), Verifierad och stängd (rättelse kontrollerad i relevant renderad vy och, vid publicering, på publicerad adress). Behåll historiken och länka rättelse-PR/commit samt kontrollbelägg.
- Prioritet P1: ämnesfel, centrala metodavvikelser, säkerhets-/sekretessrisker; P2: didaktiska eller funktionella brister; P3: mindre typografi/layout. Vid allvarlig avvikelse gäller befintlig STOPP-regel. Felaktiga/obekräftade kort får inte godkännas för AI. En loggpost ersätter inte rättelse före ny publicering när publiceringskraven kräver det.
- Använd samma gemensamma logg för Fy1, Fy2, Ma3c, Ma4 och Ma5. Vid ny granskning läs öppna poster och komplettera dem. Radera inte stängda poster.

## Öppna fynd

### FY1-009-101 – Kärnreaktioner: saknad visuell elektronmassbokföring
- Upptäckt 2026-12-15 vid K12–K16. Prioritet P2. Status: Åtgärdad (kontroll återstår). Bild 10, originaldata blob 6c1ed9f8d8ad3550a8fa08645f878ba8007faa89. Den tidigare tabellen förklarar formlerna men saknar visuell jämförelse av de två teckenriktiga bidragen. Ny reglerbar modell: β− (+1−1=0), β+ (−1−1=−2), elektroninfångning (−1+1=0) i elektronmassor. Grafik och MathML ändras samtidigt; ingen ny metod. Före/efter, fokus och faktisk rendering återstår.

### FY1-009-102 – Kärnreaktioner: räkneordningen A före Z saknar figur
- Upptäckt 2026-12-15 vid K12–K15. Prioritet P2. Status: Åtgärdad (kontroll återstår). Bild 12, samma källblob. Ny modell visar separata proportionella talaxlar för A och Z, tre lager synkade med befintliga tre lösningssteg; 8·4=32, 92−8·2=76, 82−76=6. Uttryckligen bokföringsordning, inte verklig tidsordning. Inga svarslager före elevens försök, återställning med ordinarie knapp. Ny visuell och funktionell kontroll återstår.


### MA3C-004-104 – Rätvinkliga trianglar: regressionsfel vid ny stegvis visning
- Upptäckt 2026-12-15 i PR #563, SHA e7693df271427ee1929e707b9fdeb6053111ad2c. Prioritet P2. Status: Åtgärdad (teständring sparad, omtest återstår).
- Belägg: 49478744810 mätte ännu dolda MathML-element (bredd 0); 49478744841 öppnade lärarens lägesknapp i elevvyn. Äldre Jafla-test passerade i samma jobb.
- Rättelse: endast medvetet dolda steg undantas från aktuell renderingsmätning; varje nytt steg öppnas och mäts därefter separat. Klassrumsprovet öppnar ?larare=1. Källjämförelsen bevarar samtliga andra bilder och tidigare kontrollkrav; avsiktlig metodrättelse på bild 9 jämförs separat. Sampubliceringsattest för nya bytes återstår.

### MA3C-004-101 – Rätvinkliga trianglar: metodkonflikt i sammansatt uppgift
- Upptäckt: 2026-12-15. Status: Åtgärdad (originalmetod återförd, visuell verifiering återstår). Prioritet: P1.
- Lektion/bild: Ma3c 4.1 bild 9, även Jafla. Källfil: `mato1c/kapitel-4/ratvinkliga-trianglar/index.html`, blob `04a4b23037ff4912127c83b54faede2128ef2799`.
- Belägg: Original-PDF 240124/29, sida 2, återrenderad och detaljgranskad: uppgiften ber om vinklarna i BCD; lärarens synliga räkneled beräknar CB med Pythagoras och använder cos/arccos. Webblektionen frågar enbart efter DCB och använder två arctan. Båda arctan-räkningarna är matematiskt korrekta, men samma metod har inte verifierats i originalet. Den äldre transkriptionen behandlar främst exakta värden, inte sammansatt uppgift.
- Konsekvens: en tidigare godkänd matematisk lösning är inte belagd som Jacobs metod. Jaflas kort beskriver webblösningen, inte originalets metod.
- Åtgärd 2026-12-15: originalets Pythagoras och arccos för stora triangeln är återförda med befintliga egna tal; samtliga tre BCD-vinklar beräknas. Den mindre triangeln med samma Pythagoras/cosinus och sista vinkeln via vinkelsumman är en dokumenterad metodtrogen komplettering eftersom originalets handskrift slutar efter stora triangeln. Samtliga 12 Jafla-varianter har samma metod. Ingen ny attest före full kontroll.

### MA3C-004-102 – Rätvinkliga trianglar: saknad dynamisk sidroll och likformighetsmodell
- Upptäckt: 2026-12-15. Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P2.
- Lektion/bild: 1–2. Källversion: `da8c2f58faaece7806385648acf7ea2319b326bc`. Startfrågan saknar konkret jämförelsefigur; bild 2 förklarar rollbytet med text men visar endast vinkeln vid A.
- Åtgärd: skalriktigt triangelpar före återblicken, styrbar skalfaktor 1–3 efter återblick, gemensam längdskala och synkroniserad MathML-kvot; val av vinkel vid A/B byter geometrisk markering, sidroller, aktuell fråga och döljer tidigare återkoppling. Återställning. Befintliga påståenden och räkneexempel kvar.
- Kvar: faktisk före/efter-rendering, fokus- och interaktionstest i två motorer och fyra storlekar, båda lägen. Ej publicerad.

### MA3C-004-103 – Rätvinkliga trianglar: återkoppling avslöjar hela lösningar samtidigt
- Upptäckt: 2026-12-15. Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P2.
- Lektion/bild: 3–9. Källversion: `da8c2f58faaece7806385648acf7ea2319b326bc`. Tidigare knappar öppnar samtliga formler/led på en gång; deltriangelberäkningen saknar successiva markeringar av ACD och ACB.
- Åtgärd: första steget, nästa steg, börja om, stäng; tidigare led kvar; två referensvinklar markeras först när respektive räkneled visas. Bevis/motiveringar och de tre definitionerna/arcusoperationerna byggs upp successivt. Inga räkneled borttagna.
- Kvar: visuell och funktionell verifiering, inklusive fullständiga slutkedjor och fokusläge. Bild 9 har separat blockerande metodkonflikt MA3C-004-101.


### FY1-005-001 – Effekt och verkningsgrad
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av Fy1 kapitel 5.
- Status: Öppen (verifierat). Prioritet: P1 – felaktig fysikalisk enhet i webblektionens räkneled.
- Lektion/bild: Effekt och verkningsgrad – Beräkna hissens verkningsgrad.
- Källfil: `fy1/kapitel-5/effekt-och-verkningsgrad/effekt-och-verkningsgrad.js` (blob `f3b1d49fb23aab2df1e6c557112f9475d5188657`).
- Belägg: Höjdfaktorn anges som 15 J i räkneledet för lägesenergi, medan figuren anger 15 m.
- Konsekvens: enhetskedjan i mgh blir dimensionsfelaktig och kan befästa en missuppfattning.
- Föreslagen åtgärd: byt höjdfaktorns enhet från J till m; kontrollera samtliga enheter i räkneledet och den renderade MathML-visningen. Kontrollera att värden och metod i övrigt är oförändrade.
- Jafla: det felaktiga ledet har utelämnats; generell metod med höjd i meter återges. Ingen lärarattest. Källavvikelsen finns även i knowledge.json/fy1Chapter5Backfill.sourceIssues.
- Rättelse och verifiering: återstår. Ingen ordinarie lektion har ändrats.

### FY1-005-002 – Extra övning – energi
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av Fy1 kapitel 5.
- Status: Öppen (verifierat). Prioritet: P1 – felaktig fysikalisk enhet i webblektionens räkneled.
- Lektion/bild: Extra övning – energi – Från motor till lyft.
- Källfil: `fy1/kapitel-5/extra-ovning-energi/extra-ovning-energi.js` (blob `1403aac5f045dae5d094b3c369d3887cec548519`).
- Belägg: Höjdfaktorn anges som 2,0 J i räkneledet för lägesenergi, medan figuren anger 2,0 m.
- Konsekvens: enhetskedjan i mgh blir dimensionsfelaktig och kan befästa en missuppfattning.
- Föreslagen åtgärd: byt höjdfaktorns enhet från J till m; kontrollera samtliga enheter i räkneledet och den renderade MathML-visningen. Kontrollera att värden och metod i övrigt är oförändrade.
- Jafla: det felaktiga ledet har utelämnats; generell metod med höjd i meter återges. Ingen lärarattest. Källavvikelsen finns även i knowledge.json/fy1Chapter5Backfill.sourceIssues.
- Rättelse och verifiering: återstår. Ingen ordinarie lektion har ändrats.

### FY1-005-003 – Extra övning – vinschens effekt
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av Fy1 kapitel 5.
- Status: Öppen (verifierat). Prioritet: P1 – felaktig fysikalisk enhet i webblektionens räkneled.
- Lektion/bild: Extra övning – vinschens effekt – Samma last, samma höjd.
- Källfil: `fy1/kapitel-5/extra-vinschens-effekt/extra-vinschens-effekt.js` (blob `1e7076e4f8097363c2345c5a137976b7394d78ac`).
- Belägg: Höjdfaktorn anges som 2,0 J i räkneledet för lägesenergi, medan figuren anger 2,0 m.
- Konsekvens: enhetskedjan i mgh blir dimensionsfelaktig och kan befästa en missuppfattning.
- Föreslagen åtgärd: byt höjdfaktorns enhet från J till m; kontrollera samtliga enheter i räkneledet och den renderade MathML-visningen. Kontrollera att värden och metod i övrigt är oförändrade.
- Jafla: det felaktiga ledet har utelämnats; generell metod med höjd i meter återges. Ingen lärarattest. Källavvikelsen finns även i knowledge.json/fy1Chapter5Backfill.sourceIssues.
- Rättelse och verifiering: återstår. Ingen ordinarie lektion har ändrats.

### FY2-003-001 – Induktion och räknestuga – handregel för elektronen
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av Fy2.
- Status: Utreds (metodkonflikt). Prioritet: P1.
- Lektion/bild: Kraften på elektronen.
- Källfil: `fy2/kapitel-3/induktion/index.html` (blob `f70fba4c2d8493a0d6ece12cc52f95bf2710238b`).
- Belägg och konsekvens: Lektionen instruerar först handregel för positiv laddning och sedan vändning av kraften. Laddade partiklar i magnetfält föreskriver i stället att tummen följer konventionell ström (motsatt elektronens v) och att ingen extra vändning ska göras. Fysikaliskt samma resultat, men olika arbetsgång. Samma konflikt återkommer i räknestuga-kraft-jordfalt/index.html, Återkalla innan boken och Utcheckning.
- Föreslagen åtgärd: Kontrollera mot Jacobs original. Samordna instruktionerna med beslutad metod utan att ändra fysiken; kontrollera handfigur och återkoppling. Jafla återger den uttryckliga handregeln i huvudlektionen, inte konkurrerande instruktion.
- Rättelse och verifiering: återstår; inga elevlektioner ändrade.

### FY2-004-001 – Interferens i spalt och gitter – färgbeteckning
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av Fy2.
- Status: Öppen (verifierat). Prioritet: P2.
- Lektion/bild: Vilken våglängd har det violetta ljuset?.
- Källfil: `fy2/kapitel-4/interferens-spalt-gitter/index.html` (blob `78f54737f758be66180770662c4c24bc95040224`).
- Belägg och konsekvens: Det beräknade värdet är cirka 470 nm, vilket ligger i det blå området snarare än violett. Räknevägen och resultatet kan vara korrekta även om färgbeteckningen är missvisande.
- Föreslagen åtgärd: Kontrollera originalets färgbeteckning, givna värden och avrundning. Ändra inte givna värden utan källkontroll. Färgexemplets tal/facit importeras inte.
- Rättelse och verifiering: återstår; inga elevlektioner ändrade.

### FY2-004-002 – CD-laboration – våglängd vid spårdjup
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av Fy2.
- Status: Utreds (modellvillkor). Prioritet: P2.
- Lektion/bild: Hur djupt är fördjupningen?.
- Källfil: `fy2/kapitel-4/cd-laboration/index.html` (blob `14a12303612adc1a20e771b876fdfc8211c3abf3`).
- Belägg och konsekvens: Källans förenklade modell använder angiven laservåglängd direkt i h=λ/4. För verklig avläsning genom material behöver våglängd i mediet och reflektionsfas kontrolleras; källan anger redan förenkling och samma reflektionsfas. Inte ett konstaterat fel i den uttalade idealmodellen.
- Föreslagen åtgärd: Verifiera om originalets 790 nm avser våglängden i material eller vakuum och om idealiseringen ska behållas. Jafla anger endast modellen och villkoret; ingen faktisk konstruktionsdimension.
- Rättelse och verifiering: återstår; inga elevlektioner ändrade.

### MA3C-003-001 – Växande och avtagande: hela uppgiftsnivåer
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av Ma3c.
- Status: Utreds (bokunderlag behövs). Prioritet: P1.
- Lektion/bild: Arbeta vidare och visa ditt tänkande.
- Källfil: `mato1c/kapitel-3/vaxande-och-avtagande/index.html` (blob `804ea726ad7af15054854d25dde8c06a1f302e88`).
- Belägg och konsekvens: Nivå 1 listar 3103, 3105, 3106; 3111 extra. Sammanfattningen säger urval på minst två nivåer. Projektregeln kräver alla uppgifter och deluppgifter på minst två hela nivåer.
- Föreslagen åtgärd: Kontrollera faktiska nivågränser i aktuell bok och förtydliga elevinstruktionen; lägg inte till gissade uppgiftsnummer. Jafla bevarar källans angivna nummer men markerar att nivåfördelningen är obekräftad.
- Rättelse och verifiering: återstår; ingen elevlektion ändrad.

### MA3C-003-002 – Extrempunkter och terrasspunkter: hela uppgiftsnivåer
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av Ma3c.
- Status: Utreds (bokunderlag behövs). Prioritet: P1.
- Lektion/bild: Öva, förklara och kontrollera.
- Källfil: `mato1c/kapitel-3/extrempunkter-och-terrasspunkter/index.html` (blob `300c4fc10848d6796d476b94400fcf79440879d9`).
- Belägg och konsekvens: Spåren listar vissa uppgifter, medan 3116 och 3121 anges som extra träning. Det framgår inte att samtliga uppgifter på två hela nivåer ingår. Projektregeln kräver alla uppgifter och deluppgifter på minst två hela nivåer.
- Föreslagen åtgärd: Kontrollera faktiska nivågränser i aktuell bok och förtydliga elevinstruktionen; lägg inte till gissade uppgiftsnummer. Jafla bevarar källans angivna nummer men markerar att nivåfördelningen är obekräftad.
- Rättelse och verifiering: återstår; ingen elevlektion ändrad.

### MA3C-003-003 – Andraderivatan: hela uppgiftsnivåer
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av Ma3c.
- Status: Utreds (bokunderlag behövs). Prioritet: P1.
- Lektion/bild: Arbeta vidare i boken.
- Källfil: `mato1c/kapitel-3/andraderivatan/index.html` (blob `30a7f53f84121288701d4726080d3ba5e89a4b32`).
- Belägg och konsekvens: Spåren anger delurval; 3128–3129 ligger separat som mer träning. Fullständig nivåindelning framgår inte. Projektregeln kräver alla uppgifter och deluppgifter på minst två hela nivåer.
- Föreslagen åtgärd: Kontrollera faktiska nivågränser i aktuell bok och förtydliga elevinstruktionen; lägg inte till gissade uppgiftsnummer. Jafla bevarar källans angivna nummer men markerar att nivåfördelningen är obekräftad.
- Rättelse och verifiering: återstår; ingen elevlektion ändrad.

### JAFLA-001-001 – Självtest och svarsalternativ i två pilotlektioner
- Upptäckt: 2026-12-14; källa: ny granskning av PR #558 och #560.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P2.
- Lektion/bild: Fy1 Kärnreaktioner, bild 1–13; Ma3c Rätvinkliga trianglar, bild 1–9.
- Källfiler: respektive jafla-panel.html (ursprungliga blobbar f255d10d937a7c50cf1c154d5004b46d96bdf465 respektive 3c376ab9e5b3875167c8256466bf7ffddccc65ab).
- Belägg: samtliga korrekta svar hade första positionen i databanken; öppning av ny bild gav variant 0 och korrekt alternativ först. Exempel, ordinarie uppgift och självtest kunde visa samma prompt och figur.
- Konsekvens: svarsmönster och upprepning kan ersätta matematiskt/fysikaliskt tänkande.
- Rättelse: lokal blandning av svar, jämförelse av prompt och figur för att byta variant, regressionskontroll av exempel → uppgift → självtest och samtliga svarsknappar. PR #558 commit 39d74b98d2950d26fbf7df22016e449cffdbcfd8; PR #560 commit 0c31dd0431d9bcc3913ac86271428d0fa4ee59d2. Webbläsarverifiering och publiceringskontroll återstår.

### JAFLA-001-002 – Stödnivåer och figurens ledtråd
- Upptäckt: 2026-12-14; källa: samma granskning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P2.
- Lektion/bild: Fy1 Kärnreaktioner, bild 7–11; Ma3c Rätvinkliga trianglar, bild 1.
- Källfiler: samma jafla-panel.html och blobbar som JAFLA-001-001.
- Belägg: enklaste fysikstödets uppgift låg för nära ordinarie träning. Triangelfigurens bildtext gav direkt slutsatsen som efterfrågades.
- Rättelse: enklaste fysikstödet inleds med delsteg, slutsatsen tas bort från triangelfigurens bildtext. Ordinarie lektionsinnehåll oförändrat. Samma rättelsecommits som JAFLA-001-001. Renderad verifiering återstår.

### JAFLA-001-003 – Långa fysikekvationer i mobilvyn
- Upptäckt: 2026-12-14; PR #558, run 49333311201, artifact 16783640963.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P2.
- Lektion/bild: Kärnreaktioner, bild 9–10 samt återanvända övningar på bild 13.
- Källfil: jafla-panel.html, blob ed6c2e074f2146b7f4a2abfe49f91d63cd7e7b1e.
- Belägg: SI-insättningens ljushastighetsfaktor och beta-plus-insättningens elektronmassa når utanför mobilens synliga panel.
- Rättelse: 19 radbrutna MathML-uttryck, alla enheter och mellanled kvar; commit 1cad965c432895e1f24630afddf2bec3d1028b34. Lokal Chromium-fixture godkänd; test av faktiskt renderad panel kvar.

## Stängda fynd

Inga av ovanstående fynd är stängda.

### FY1-004-INCLINE-001 – Lutande plan – friktionsbild och dynamisk geometri
- Upptäckt: 2026-12-15; källa: Jacobs feedback och Worldwise-demofilm.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P2 – didaktisk/visuell brist.
- Lektion/bilder: Lutande plan, bild 2–3. Källfil: `fy1/kapitel-4/lutande-plan/lutande-plan.js` (tidigare blob `5d2ca9a380ead7ef7c35031c0433b88d7467f1b6`, rättelseblob `701f14e377ac0e2daf9886de88a1ec5028187e4f`).
- Belägg: friktionsmodellen ritade en uttryckligen uträtad horisontell koordinataxel trots att klossen glider utför ett plan. Vinkelmodellen hade enbart tre val och saknade medroterande koordinataxlar och den andra α-vinkeln.
- Konsekvens: sambandet mellan den verkliga geometrin, komposanterna och beräkningen blir svårare att se.
- Åtgärd: faktisk 30°-ramp i friktionsmodellen, kontinuerligt vinkelreglage, samordnad kraft-/komposantgeometri, tydligt gränsläge och normalvillkor. [PR #561](https://github.com/jacobflinder/Lektioner/pull/561); [källkarta](fy1-lutande-plan-visualisering-20261215.md). Tidigare räkneexempel och uppgifter oförändrade.
- Verifiering: kodkontroll genomförd, browser-/fokus-/livekontroll återstår; stäng först efter belägg.
- Första rendering i Chromium/WebKit visade etikettkollisioner för friktion och komposanter. Dessa har korrigerats genom flyttning av etiketter och separat vinkellinje vid liten vinkel. Ny faktisk rendering krävs före stängning.
- Andra rendering visade rättade friktionsetiketter och komposanter. Vinkelvärdet tonades dock ned i fokusläge och små vinklar behövde friare etikettplacering. Korrigerat med fokusundantag för reglagevärdet, vinkelledare vid små vinklar och kompakt projektorlayout. Ny regression för vinkelvärdets faktiska färg/opacity.
- Slutlig etikettflytt: rampens α ska inte ligga på komposanttriangelns hjälplinje. Vid små lutningar används separat ledare. Fokusvärdet verifierat synligt i föregående WebKit-körning; ny exakt revisionskontroll krävs.


## Importerad historik från #551 (källgranskning 2026-12-13)
Följande är den bevarade granskningshistoriken från den äldre fördjupningsgrenen, inte en ny slutattest. Senare källrättelser i huvudversionen ovan har företräde. För lutande plan och rätvinkliga trianglar bevaras de åtta senare kortversionerna; äldre fördjupning på de två gamla källblobbarna är inte återinförd. Öppna ämnes-/originalfynd kvarstår.

### JAFLA-MA5-003-001 – Felaktig textutvinning av rottecken
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av implicit derivering.
- Status: Åtgärdad (källkontroll utförd, renderingskontroll återstår). Prioritet: P1.
- Lektion/bild: Implicit derivering, Exempel 4 – stöd till 5013.
- Källfil: `ma5/kapitel-3/implicit-derivering/index.html` (blob `703f0b64d6ed3c2aaed3596582990a0df476b974`).
- Belägg och konsekvens: Vid borttagning av HTML-taggar försvann den strukturella betydelsen av MathML-elementet msqrt. Därför uppstod ett felaktigt preliminärt fynd om att punkten inte låg på ellipsen. Kontroll av den faktiska MathML-strukturen och SVG-etiketten visar att originalpåståendet och tangentberäkningen är korrekta. Felet fanns i extraktionen, inte i webblektionens matematik. Inget uppgiftsfacit återges här.
- Åtgärd: Korrigerad källkarta i knowledge.json/ma5Chapter34Backfill; uppgiftsfacit fortsatt utelämnat. Före framtida ämnesfynd måste faktisk MathML-struktur, inklusive rötter, bråk, exponenter och index, kontrolleras; avplattad text är inte belägg.
- Rättelse och verifiering: källstrukturen verifierad på ovanstående blob; faktisk renderingskontroll återstår. Ingen ordinarie lektion ändrad.

### JAFLA-MA4-004-001 – Komplexa tal och i: ofullständig metodsammanfattning
- Upptäckt: 2026-12-13; källa: efterkontroll av Jaflas kapitel 4.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Lektion/bild: Komplexa tal och i, bild 3–4.
- Källfil: `ma4/kapitel-4/komplexa-tal-och-i/index.html` (blob `88eae70a5ad042e2275d1ff219be60b19e83f6a3`).
- Belägg och konsekvens: Jaflas kort i-standard återger rektangulär form men saknar pq-formeln och källans ekvationsexempel. Kortet i-exempel saknar den avslutande kvadreringen med i²=−1. Adressen är täckt men centrala räkneled saknas.
- Föreslagen åtgärd: Komplettera de befintliga metodkorten med källans ekvationer, pq-metod och kvadreringskedja; bevara ordning och notation. Ingen konkurrerande metod. Ingen ny elevlektion.
- Rättelse: metodkorten kompletterade i commit `57554cb41ae4a23ecaf7a19b90038a3f0930b97c`; regressionstest i `eb406ebe5ffb6eeff8b3336196c32c285b2e27de`. Källa och beräkningar kontrollerade; slutlig renderingsgranskning och lärarattest återstår.


### JAFLA-MA4-004-002 – Högre grad: ofullständiga divisioner och rötter
- Upptäckt: 2026-12-13; källa: efterkontroll av Jaflas kapitel 4.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Lektion/bild: Polynomekvationer av högre grad, bild 3 och 6.
- Källfil: `ma4/kapitel-4/hogre-grad/index.html` (blob `41916214f1d685c292cceedac75de9c91dad20fc`).
- Belägg och konsekvens: Metodkorten återger kvoter och vissa rötter men utelämnar viktiga multiplikations- och subtraktionsled i liggande stolen. Hela det andra, fjärdegradsexemplet på bild 6 saknas trots att bilden är markerad som täckt.
- Föreslagen åtgärd: Komplettera källbundna kort med de visade divisionsstegen, faktorform, pq-formel och kontroll av antal rötter. Den grafiska uppställningen måste granskas separat.
- Rättelse: metodkorten kompletterade i commit `57554cb41ae4a23ecaf7a19b90038a3f0930b97c`; regressionstest i `eb406ebe5ffb6eeff8b3336196c32c285b2e27de`. Källa och beräkningar kontrollerade; slutlig renderingsgranskning och lärarattest återstår.



### JAFLA-MA4-004-003 – Utelämnade bevis och villkor i komplexa tal
- Upptäckt: 2026-12-13; källa: efterkontroll av Ma4-kort mot publicerad lektionskod.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfiler: `ma4/kapitel-4/de-moivre/index.html` (blob `214b937e3a7775158f4312ad2e4d1c804c727048`), `ma4/kapitel-4/ekvationen-zn-a/index.html` (blob `df5b3eac377c04d47f3aed9b696a4aa00c5a797d`), `ma4/kapitel-4/polar-multiplikation-division/index.html` (blob `4110061e551c363b076328722b1040a24e72a091`), `ma4/kapitel-4/multiplicera-dividera-med-i/index.html` (blob `95541625f55d2db66887fd501f784ef81e0116b6`), `ma4/kapitel-4/hogre-grad/index.html` (blob `41916214f1d685c292cceedac75de9c91dad20fc`).
- Belägg: Jaflas kort för de Moivres formel (bild 3), potensekvationer (bild 6), polär multiplikation/division (bild 2–3), rotation med i (bild 3) och konjugatregeln (bild 5) saknade delar av källans motiveringar och villkor. Även nolltalets specialfall, inversen och kontrollen av kvoten var ofullständiga.
- Rättelse: sex befintliga kort kompletterade med källans uttryckliga villkor och motiveringar i commit `0052d383a8474793ff6f5bbf636b990a40afb753`. Två ursprungliga MathML-fragment för konjugatbeviset tillagda. Inga elevlektioner ändrade. Renderingskontroll och lärarattest återstår.

### JAFLA-MA4-004-004 – Polynomdivision: inledande metodexempel saknas
- Upptäckt: 2026-12-13; källa: efterkontroll av Ma4-kort.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-4/polynomdivision/index.html` (blob `b2c9ce0261e0486cf274264fd4b3e0c4fa482630`), bild 3.
- Belägg: endast divisionssamband och stoppvillkor återgavs, trots källans tre genomgångar i filmens ordning, inklusive heltalsdivisioner och två exakta polynomdivisioner.
- Rättelse: befintligt kort kompletterat med dessa räkneled och gradkolumner i commit `0052d383a8474793ff6f5bbf636b990a40afb753`. Algebraiska mellanled beräknade från källans givna uttryck; grafisk uppställning och originalfilm ej verifierade. Inga individuella slutkontroller eller bokfacit tillagda.

### JAFLA-TEKNIK-001 – Felaktigt regressionstest för pq-formeln
- Upptäckt: 2026-12-13; källa: GitHub Actions på commit `43d972b0b7d7dd788cea783cfe9c872d0b58373d`.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P2.
- Belägg: test-search.mjs förväntade en förkortad slutrad som inte finns sammanhängande i de fullständiga ekvationskedjorna. Båda arbetsflödena stoppades av detta; matematiken i kortet var korrekt.
- Rättelse: commit `577db23a18bdb1e6830d2096c8ebbbe2faf1dd84` testar hela pq-kedjorna. Fyra berörda textassertioner kontrollerade direkt. Fullständiga CI-resultat för aktuell revision återstår.

### JAFLA-MA4-004-005 – Andragradsekvationer: ofullständiga räkneled och bevis
- Upptäckt: 2026-12-13; källa: efterkontroll av Jaflas metodkort mot webblektionen.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-4/andragradsekvationer/index.html` (blob `d87d45589704209ce83eee85671dbb0796f64d2e`), bild 7, 8, 10.
- Belägg: kort 7 saknar båda exakta omvandlingskedjorna, kvadreringskontrollen och argumentperioden; kort 8 saknar avslutande rotbestämning; kort 10 saknar källans bevis med nollproduktmetoden för antalet rötter samt nollfallet. Bild 5–6 innehåller förberedande stöd och figur till samma frivilliga exempel. Ingen bedömningsuppgift berörs.
- Föreslagen åtgärd: komplettera befintliga kort och dokumentera bild 5–6 som stöd/figur till kort 7; bevara frivillig status och huvudmetoderna pq och ansats. Ingen ny standardmetod. Originalfilm och faktisk rendering återstår.
- Rättelse: tre befintliga kort och källkartan kompletterade i `dfc05f2b765e8c85d87204ec2fca1ef51f3d154d`; regressionstest i `f17c5dc94df4e86db0113ecea41d65b4a0026127`. Källans räknesteg och nollproduktbevis kontrollerade; CI, original- och visuell granskning samt lärarattest återstår.

### JAFLA-MA4-004-006 – Faktorsatsen: två genomgångsfall saknas
- Upptäckt: 2026-12-13; källa: webblektion samt 261119 4.4 Polynomekvationer Faktorsatsen.pdf, sida 3.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-4/faktorsatsen/index.html` (blob `c76cd1678cffe7fc745514ecc92baaaecab7ce19`), bild 3.
- Belägg: kort 3 återger fjärdegradsexemplet men saknar två genomgångsfall som visar skillnaden mellan nollrest och rest skild från noll, även belagda i PDF sida 3. Därmed uteblir en central jämförelse. PDF sida 4 och webbild 5 stöder även skalfaktormetoden, som redan finns i kort 5.
- Föreslagen åtgärd: återför båda genomgångskedjorna i befintligt kort 3, behåll första filmanknutna exemplet och källans ordning. Ta inte med elevens självständiga tredje försök eller slutkontroll. Dokumentera teckenvalet generellt.
- Rättelse: befintligt kort och källkarta kompletterade i `ba892d5f04966763b642388574647d456ebe2ec5`; regressionstest i `49ddce0905719e20a2350fcc2cebc95619449017`. Två undervisningsfall kontrollerade mot både PDF-text och webb. Individuellt försök ej importerat. Full originalfilm-, renderingskontroll och lärarattest återstår.

### JAFLA-MA4-004-007 – Konjugat och absolutbelopp: pilotkort saknar bevis och räkneled
- Upptäckt: 2026-12-13; källa: efterkontroll av det äldre pilotkortet complex.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfiler: `ma4/kapitel-4/konjugat-och-absolutbelopp/index.html` (blob `0af2571358cab4891655c2212b7cf377b2674a66`), bild 2–4; `math-solutions.js` i samma mapp (blob `39f7608f70e67d2c57e46feada89d0738af57e0a`), k-source-root-answer och k-modans.
- Belägg: pilotkortet nämner att blandtermerna tar ut varandra men saknar hela beviskedjan, det genomarbetade pq-exemplet och absolutbeloppets räkneled. Villkoret att reella tal är sina egna konjugat samt nollfallet saknas.
- Föreslagen åtgärd: komplettera befintligt kort med den visade metoden, de exakta mellanleden och versionskontroll för den separata lösningsfilen. Lämna slutkontrollen och självständiga försök utanför.
- Rättelse: kortet kompletterat i `b872d7e7c46b0b0d10f0b779f5f2c1ab59d841d0`; kompletterande källblob kontrolleras av byggaren (`0545a1c971d0c0e443ffcf4aa4d923617e926690`); regressionstest `6edd97482305f1f9df86ff5bb1b7c7d3772fcec1`. Källans bevis och två genomgångsfall kontrollerade, inte hela originalet. Renderingskontroll och lärarattest återstår.

### JAFLA-MA4-004-008 – Komplexa tal som vektorer: längd och geometrisk tolkning saknas
- Upptäckt: 2026-12-13; källa: Jaflas kunskapsinhämtning från webblektionen.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-4/komplexa-tal-som-vektorer/index.html` (blob `8b2fa02b0b2c9f6500a164c5c7a53c0993dca212`), bild 1–5.
- Belägg: Jaflas kort 3 saknar skillnaden mellan punkt och positionsvektor, flyttning av vektorer, fullständiga differensled och källans två längdberäkningar. Kort 4 saknar det visade cirkelexemplet. Kort 5 saknar den uttryckliga tolkningen av bandets olikhetstecken.
- Åtgärd: fördjupa Jaflas befintliga kunskapskort. Inga ändringar av ordinarie lektioner. Individuella kontroller, egna försök och facit till dessa ska inte importeras.
- Rättelse: tre befintliga Jafla-kort och källkarta kompletterade i `0f340851753bc1897c64638ddc244302fdfc253c`; regressionstest i `83f4d49c8c68e498bb9b31af049c4d18ab0eb64f`. Inga ordinarie lektioner ändrade. Webbkällans uttryck och räkneled kontrollerade; full originalgranskning, visuell kontroll och lärarattest återstår.

### JAFLA-MA4-004-009 – Multiplikation och division: konjugatbevis och kontroll
- Upptäckt: 2026-12-13; källa: Jaflas kunskapsinhämtning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfiler: `ma4/kapitel-4/multiplikation-division-komplexa/index.html` (blob `99c08866d69630de05dff0af728d35e5a3071057`), bild 1–3, 6; `math-solutions.js` (blob `b78ba086ee999e0f61b4e41a00358d22225eba72`), d-extraans.
- Belägg: Jaflas kort 2–3 saknar fyra delprodukter, fulla teckenled och multiplikationskontroll. Kort 6 saknar härledningen av 1/i och mellanled.
- Åtgärd: komplettera befintliga kort och versionsbind den kompletterande lösningsfilen. Inga självständiga försök eller slutkontroller importeras.
- Rättelse: Jaflas kort kompletterade i `ebb561a701df72c3200706f290d3dcd2a6452c41`; regressioner i `216dbd808af89b5904fa3d32f49e4178a3c2cf1d`. Webbkällans uttryck och metod kontrollerade; fullständig original- och visuell kontroll samt lärarattest återstår. Inga ordinarie elevlektioner ändrade.

### JAFLA-MA4-004-010 – Polär form: koordinatbyte och kvadrantkontroll
- Upptäckt: 2026-12-13; källa: Jaflas kunskapsinhämtning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-4/polar-form/index.html` (blob `f167159fc12562a375eafdaa10710e8a7e703153`), bild 2–5.
- Belägg: Jaflas kort 3–4 sammanfattar resultaten men tappar den fulla kedjan för koordinatbyte, heltalsvalet i argumentet och återomvandlingen. Kort 2 saknar r=0 för nolltalet.
- Åtgärd: återge fulla genomgångsled, figurens teckenkontroll och metodens villkor; utelämna egna försök och individuell kontroll.
- Rättelse: Jaflas kort kompletterade i `ebb561a701df72c3200706f290d3dcd2a6452c41`; regressioner i `216dbd808af89b5904fa3d32f49e4178a3c2cf1d`. Webbkällans uttryck och metod kontrollerade; fullständig original- och visuell kontroll samt lärarattest återstår. Inga ordinarie elevlektioner ändrade.

### JAFLA-MA4-004-011 – Eulers formel: saknade exempel, villkor och serieresonemang
- Upptäckt: 2026-12-13; källa: Jaflas kunskapsinhämtning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfiler: `ma4/kapitel-4/eulers-formel/index.html` (blob `bc6f65c0885547734faca79765211d372435008f`), bild 4–10, 12–13; `math-polish.js` (blob `65c33eff74d952ec786707a2842290e1ed289ea1`).
- Belägg: Kort 6 saknar radianvillkor och skillnad mellan illustration och bevis. Bild 8:s tangensmetod och återomvandling saknas; kort 13 saknar själva seriekedjan och dess förutsättningar. Frivilliga bild 5/7/12 innehåller innehåll som inte finns i biblioteket.
- Åtgärd: komplettera kort med källans metoder, hela räkneleden och explicita fördjupningsgränser; håll individuell utcheckning utanför. Ingen ny metod eller ändring av elevlektionen.
- Rättelse: Jaflas kort kompletterade i `ebb561a701df72c3200706f290d3dcd2a6452c41`; regressioner i `216dbd808af89b5904fa3d32f49e4178a3c2cf1d`. Webbkällans uttryck och metod kontrollerade; fullständig original- och visuell kontroll samt lärarattest återstår. Inga ordinarie elevlektioner ändrade.

### JAFLA-MA4-004-012 – Enhetscirkeln: äldre pilotkort saknar uttryckliga exakta värden
- Upptäckt: 2026-12-13; källa: Jaflas kunskapsinhämtning från repetitionsverkstaden.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfiler: `ma4/kapitel-4/enhetscirkeln/index.html` (blob `e8bd2bd5d783351ed504906ee67b71686b5d6b84`), Förstå från början steg 1–4 och Utforska; `understand.js` (blob `ea30529633177eb8040b17a47ca3e2062909ebc0`), AXIS_VALUES, triangleStages och återkopplingsprinciper.
- Belägg: pilotkorten beskriver trianglarna men anger inte uttryckligen alla tre cosinus-/sinusparen. Axelvinklarna, omräkningsmetoden och generellt stöd vid överföring till komplexa tal kan göras tydligare.
- Åtgärd: fördjupa befintliga fyra pilotkort med visade samband, exakta värden och generella pedagogiska ledtrådar. Inga svar på de individuella träningsuppgifterna importeras. Repetitionsstöd, inte nytt obligatoriskt stoff.
- Rättelse: fyra befintliga pilotkort kompletterade i `c85ef873e736f7818f021296817c5b8737810239`; regressionstest i `5f61c1b62fae74cea9afe16acf9c24d01dba621f`. Inga ordinarie elevlektioner ändrade. Källornas trianglar och exakta värden kontrollerade; fullständig original- och visuell kontroll samt lärarattest återstår.

### JAFLA-MA4-004-013 – De Moivre: räkneled och geometriska förklaringar i Jaflas bibliotek
- Upptäckt: 2026-12-13; källa: Jaflas kunskapsinhämtning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-4/de-moivre/index.html` (blob `214b937e3a7775158f4312ad2e4d1c804c727048`), bild 2–4, 6, 8 samt den filmanknutna metodjämförelsen på bild 5.
- Belägg: Befintliga kort har rätt huvudsamband men förkortar de exakta omvandlingskedjorna, saknar figurens exempel med belopp under 1 samt filmens jämförelse mellan två kvadreringar och de Moivre.
- Åtgärd: fördjupa Jaflas kort med källans räkneled, skilj huvudmetod från uttryckligt källbelagd metodjämförelse, bevara fördjupningens status. Ingen individuell utcheckning.
- Rättelse: Jaflas kunskapskort fördjupade i `e82ca0017ebe99349974a0c1a7b3d90d5dff7400`; regressionstest i `8548b90e4233330c77877581df0dae145ff4d50d`. Källans webbinnehåll och relevanta skript lästa; originalfilmer och verklig rendering ej verifierade. Inga ordinarie elevlektioner eller lärarattester ändrade.

### JAFLA-MA4-004-014 – Potensekvationer: fullständiga argumentled och polära rötter
- Upptäckt: 2026-12-13; källa: Jaflas kunskapsinhämtning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-4/ekvationen-zn-a/index.html` (blob `df5b3eac377c04d47f3aed9b696a4aa00c5a797d`), bild 3–6 och den stegvisa femtegradstillämpningen på bild 7.
- Belägg: Argumentkedjorna och de exakta trigonometriska insättningarna är förkortade. Den allmänna metoden behöver också stöd för svar som ska stanna i polär form. Kortens antal rötter är korrekt, men n=1 måste inte beskrivas som flera närliggande riktningar.
- Åtgärd: bevara alla undervisningsled i befintliga kort; återge den stegvisa femtegradstillämpningen som stödd tillämpning, utan den separata självständiga andragradsuppgiften eller slutkontrollen.
- Rättelse: Jaflas kunskapskort fördjupade i `e82ca0017ebe99349974a0c1a7b3d90d5dff7400`; regressionstest i `8548b90e4233330c77877581df0dae145ff4d50d`. Källans webbinnehåll och relevanta skript lästa; originalfilmer och verklig rendering ej verifierade. Inga ordinarie elevlektioner eller lärarattester ändrade.

### JAFLA-MA4-004-015 – Polär multiplikation och division: skala och rotation
- Upptäckt: 2026-12-13; källa: Jaflas kunskapsinhämtning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-4/polar-multiplikation-division/index.html` (blob `4110061e551c363b076328722b1040a24e72a091`), bild 2–4 inklusive skriptet för figurens återkoppling.
- Belägg: Figurkortet saknar den fulla numeriska jämförelsen av skalning/rotation och negativt argument. Huvudkortens beräkningar kan kompletteras med polär insättning och kontroll.
- Åtgärd: fördjupa tre befintliga kort, bevara algebraiskt bevis och villkor. Ingen import av individuella kontrollfacit.
- Rättelse: Jaflas kunskapskort fördjupade i `e82ca0017ebe99349974a0c1a7b3d90d5dff7400`; regressionstest i `8548b90e4233330c77877581df0dae145ff4d50d`. Källans webbinnehåll och relevanta skript lästa; originalfilmer och verklig rendering ej verifierade. Inga ordinarie elevlektioner eller lärarattester ändrade.

### JAFLA-MA4-004-016 – Polynomdivision: liggande stolens stoppvillkor och kontroll
- Upptäckt: 2026-12-13; källa: Jaflas kunskapsinhämtning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfiler: `ma4/kapitel-4/polynomdivision/index.html` (blob `b2c9ce0261e0486cf274264fd4b3e0c4fa482630`), bild 2–5, 7–8 och lärarens vägledningsprompter; `math-polish.js` (blob `da83cb420020510e5469e571956ab09b6d239b7a`).
- Belägg: Huvudexemplet saknar uttryckligt yttre minus med parenteser, koefficientvis kontroll samt kontrasten mellan en för hög restgrad och tillåten konstant rest. Den pedagogiska responsen vid fel kvotterm, teckenfel och saknad gradkolumn saknas.
- Åtgärd: fördjupa befintliga kort med lärarens faktiska uppställningsmetod och vägledning. Versionsbind den kompletterande lösningsfilen. Inga facit till självständiga övningar eller utcheckning.
- Rättelse: Jaflas kunskapskort fördjupade i `e82ca0017ebe99349974a0c1a7b3d90d5dff7400`; regressionstest i `8548b90e4233330c77877581df0dae145ff4d50d`. Källans webbinnehåll och relevanta skript lästa; originalfilmer och verklig rendering ej verifierade. Inga ordinarie elevlektioner eller lärarattester ändrade.

### JAFLA-MA4-004-017 – Imaginära enheten: fullständiga led och periodmotivering
- Upptäckt: 2026-12-13; källa: Jaflas kunskapsinhämtning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-4/komplexa-tal-och-i/index.html` (blob `88eae70a5ad042e2275d1ff219be60b19e83f6a3`), bild 1–4, 7.
- Belägg och åtgärd: motiveringen till utvidgat talområde, fullständiga distributiva led, förutsägelsefråga och den frivilliga periodkontrollen saknades i korten. Tre befintliga kort fördjupade; tidigare ekvationsmetoder bevarade. Inga självständiga försök eller individuella utcheckningar importerade.
- Rättelse: `fee1d83de1f1bdfe1e0d4ab56c9cbd378e6d2116`; regression `661d0afc078ccf18187f47011db9c43f9d5ec2ba`. Webbkällans uttryck lästa, originalfilm och rendering ej nyverifierade. Ingen lärarattest.

### JAFLA-MA4-004-018 – Rotation med i: konkret figur och skillnad mot konjugering
- Upptäckt: 2026-12-13; källa: Jaflas kunskapsinhämtning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-4/multiplicera-dividera-med-i/index.html` (blob `95541625f55d2db66887fd501f784ef81e0116b6`), bild 1–3, 5 och figurens inbäddade skript.
- Belägg och åtgärd: två befintliga kort kompletterade med figurens starttal, stegordning, riktning, gemensam längd och skillnaden mellan konjugering och rotation. Pedagogiskt stöd bevarat, inga individuella svar importerade.
- Rättelse: `fee1d83de1f1bdfe1e0d4ab56c9cbd378e6d2116`; regression `661d0afc078ccf18187f47011db9c43f9d5ec2ba`. Faktisk rendering och originalfilm ej nyverifierade. Ingen lärarattest.

### JAFLA-MA4-004-019 – Högre grad: utbrytning, väglett fjärdegradsexempel och multiplicitet
- Upptäckt: 2026-12-13; källa: Jaflas kunskapsinhämtning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfiler: `ma4/kapitel-4/hogre-grad/index.html` (blob `41916214f1d685c292cceedac75de9c91dad20fc`), bild 1–6, 8–9; `source-chairs.js` (blob `80d1ca7c99e55d16ae26323862803a75d517c9b2`), originalQuartic, originalComplex, known, higher3.
- Belägg och åtgärd: Jafla saknade bild 4:s vägledda exempel (utbrytning av x, faktorsats, liggande stol, pq-formel), grafens konkreta multiplicitet och metodöversikt. Tre befintliga kort kompletterade. Källkarta uppdaterad; skriptet versionsbundet. Bild 4:s självständiga försök, bild 7 och 10 samt läxfacit utelämnade. GeoGebra endast digital kontroll.
- Rättelse: `fee1d83de1f1bdfe1e0d4ab56c9cbd378e6d2116`; regression `661d0afc078ccf18187f47011db9c43f9d5ec2ba`. Webbens uttryckliga filmanknytning är inte ny kontroll av originalfilmen; tidigare noterad PDF/film-metodskillnad kvarstår som verifieringsgrind. Ingen ordinarie elevlektion ändrad, ingen lärarattest.


### JAFLA-MA4-001-001 – Trigonometri och trianglar: kvotval och oavrundade mellanled
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning av Ma4 kapitel 1.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/trigonometri-och-trianglar/index.html` (blob `5dfab7e7632d68c301508a937310e50f555e810e`), bild 1–7.
- Belägg och åtgärd: fyra befintliga kort fördjupade med sidornas roller relativt vinkeln, kvotval, rimlighetskontroll, arcusfunktioner och oavrundad vinkel. Metoden från bild 5–6 återges generellt utan facit till elevens försök. Hela boknivåerna uttryckliggjorda.
- Rättelse: `efb2ab1a4bad1e0f96f2d8f25a057e66e6a0cee1`; regression `df2df67ca18b62a9af4211d197868025265cc52d`. Originalfilm/PDF och rendering ej nyverifierade. Ingen lärarattest.

### JAFLA-MA4-001-002 – Enhetscirkeln: härledning, riktning och hela perioder
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/enhetscirkeln/index.html` (blob `e1865070254b64ef6a07485f0dc6b39335c52272`), bild 1–5, 7–8.
- Belägg och åtgärd: fyra kort fördjupade med radie 1, trigonometriska kvoter, positiva/negativa vridningar, figuren för hela varv, halvvarvets koordinater och den fullständiga olikhetskedjan. Boknivåkravet förtydligat. Bild 3–4 kartlagda till befintliga kort; självständigt försök och individuell kontroll ej importerade.
- Rättelse: `efb2ab1a4bad1e0f96f2d8f25a057e66e6a0cee1`; regression `df2df67ca18b62a9af4211d197868025265cc52d`. Originalfilm/PDF och rendering ej nyverifierade. Ingen lärarattest.

### JAFLA-MA4-001-003 – Symmetrier och exakta värden: härledning och vinkelfamiljer
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/enhetscirkeln-symmetrier/index.html` (blob `464811e506c4e4aadb178c545bea9724f78d3441`), bild 1–6, 8–9.
- Belägg och åtgärd: fem kort fördjupade med halvvarv, speglingar, Pythagoras i två grundtrianglar, exakta värden kontrollerade i strukturell MathML inklusive tan 30°=1/√3, perioddelning och båda lösningsfamiljerna. Bild 3 och 5 kartlagda. Självständigt försök och individuell kontroll utelämnade.
- Rättelse: `efb2ab1a4bad1e0f96f2d8f25a057e66e6a0cee1`; regression `df2df67ca18b62a9af4211d197868025265cc52d`. Originalfilm/PDF och rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-001-004 – Trigonometriska ekvationer: grundfall och sammansatt vinkel
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/trigonometriska-ekvationer/index.html` (blob `e0a7d4062446e9c58c712488d58a9fdc4adee42b`), bild 1–8.
- Belägg och åtgärd: fem kort fördjupade med geometrisk motivering och fulla grundexempel, sammansatt sinusvinkel x/2, fulla algebraiska led för cosinusargument samt generell intervallkontroll. Bild 5 kartlagd; bild 7:s självständiga facit ej importerat.
- Rättelse: `3679513a651543f8f62c1c2ff8211a84fe5d77b7`; regression `4120d392c58976433529595935733225106eb467`. Originalfilm/PDF och rendering ej nyverifierade. Ingen lärarattest.

### JAFLA-MA4-001-005 – Digitala verktyg: grafisk avläsning och värdemängd
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/trigonometriska-ekvationer-och-digitala-verktyg/index.html` (blob `31c85f4dbb1839e8f4d90004cd367d6976fef7f4`), bild 1–6, 8.
- Belägg och åtgärd: fyra kort fördjupade med skärningspunktens x-koordinat, gradtecken, ritfönstrets pedagogiska jämförelse, strikta olikheter och motivering av utebliven lösning via värdemängd. Bild 3 och 6 kartlagda. Självständigt försök och individuell kontroll ej importerade.
- Rättelse: `3679513a651543f8f62c1c2ff8211a84fe5d77b7`; regression `4120d392c58976433529595935733225106eb467`. Originalfilm/PDF och rendering ej nyverifierade. Ingen lärarattest.

### JAFLA-MA4-001-006 – Trigonometriska ettan: identiteter och frivilligt algebrastöd
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/trigonometriska-ettan/index.html` (blob `34d85c2d6b688f745a4796e9ca91cb073f982c5f`), bild 1–6, 8, 10–11.
- Belägg och åtgärd: fem kort fördjupade med Pythagoras i alla kvadranter, teckenval, sammanhängande VL=HL-led och V.S.V., villkor för division/förkortning samt källans uttryckliga båda-led-fall och frivilliga algebraexempel. Bild 4, 6, 10 och 11 kartlagda. Ingen konkurrerande standardmetod införd; bild 7:s självständiga facit utelämnat.
- Rättelse: `3679513a651543f8f62c1c2ff8211a84fe5d77b7`; regression `4120d392c58976433529595935733225106eb467`. Originalfilm/PDF och rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-001-007 – Additionsformler: härledningar, kordans beteckningar och exakta led
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/additions-och-subtraktionsformler/index.html` (blob `ddbd7d7083797cc0ca579461e627ec3220960666`), bild 1–7, 10.
- Belägg och åtgärd: fem kort fördjupade med alla fyra formler, skillnaden mellan vinkelsumma och summa av funktionsvärden, härledningarna i källans ordning, fullständiga teckenled och exakta insättningar. P och Q i äldre kort hade omvända namn relativt figuren; korrigerat utan metodbyte. Bild 2, 4 och 6 kartlagda. Självständigt försök, Socrative och individuell kontroll ej importerade.
- Rättelse: `98b33ec37e7551abbc691257b2bf7b3ed7c59ccb`, punktbeteckningar `7e67e036e22b9ac906cbb9f8bc9ad912a6824375`, regression `a78e5dfdf26f25c4f2cb7ae31640ac1b0138e598`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.

### JAFLA-MA4-001-008 – Dubbla vinkeln: härledning, formval och kvadranter
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/formler-for-dubbla-vinkeln/index.html` (blob `30126764a8b7fc85b3601d09a9033c2ee5d8e7d0`), bild 1–8, undervisningsrepetition i bild 10, bild 11.
- Belägg och åtgärd: fem kort fördjupade med de tre cosinusformerna och härledningarna, fullständigt exempel för sinus, cosinus och tangens, kvadrantjämförelse, båda möjliga rötter och källans öppna identitetsrepetition. Bild 2, 4 och 6 kartlagda. Socrative-frågor och självständiga facit ej importerade.
- Rättelse: `98b33ec37e7551abbc691257b2bf7b3ed7c59ccb`; regression `a78e5dfdf26f25c4f2cb7ae31640ac1b0138e598`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.

### JAFLA-MA4-001-009 – Ekvationer och formler: samtliga lösningsfamiljer och substitutionskontroll
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/ekvationer-och-formler/index.html` (blob `bb3244944ca370067cabc4224962505444160b15`), bild 1–7, 9.
- Belägg och åtgärd: fem kort fördjupade med divisionens nollfall, nollproduktens båda faktorer, fullständigt igenkänningsexempel för cosinus av dubbla vinkeln, pq-formelns mellanled samt kontroll mot sinus värdemängd. Bild 3 och 4 kartlagda. Självständigt försök och individuell kontroll ej importerade.
- Rättelse: `98b33ec37e7551abbc691257b2bf7b3ed7c59ccb`; regression `a78e5dfdf26f25c4f2cb7ae31640ac1b0138e598`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-001-010 – Sinus- och cosinusfunktioner: cirkelkoppling, period och skissmetod
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/sinus-och-cosinusfunktioner/index.html` (blob `53d658b231931ae43c639c5add9b91f862e56e51`), bild 1–9.
- Belägg och åtgärd: fem kort fördjupade med koordinatkoppling, perioddefinition, hela periodberäkningar, amplitud och avläsning samt grafreglagens förutsägelsefrågor. Äldre skisskort innehöll facit och tre MathML-fragment från självständigt försök på bild 8; ersatt med generell fempunktsmetod utan uppgiftens värden. Bild 1–3 och 6 kartlagda.
- Rättelse: `eb8675d33205dd5f68eb6e067e50cf2d32aa8e03`; regression `b81d6551714b05f5f08f4965be44e7e2964ce6ff`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.

### JAFLA-MA4-001-011 – Förskjutna kurvor: faktorutbrytning och mittlinje
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/forskjutna-kurvor/index.html` (blob `d4a35ff61d66e8d04c979b38f7f9442f0cb644ba`), bild 1–8, 10.
- Belägg och åtgärd: fyra kort fördjupade med fulla avläsnings- och omskrivningsled, parametertecken, mittlinje, extremvärden, interaktiv parameterjämförelse och generell skissmetod. Bild 2, 3 och 5 kartlagda. Självständigt skissfacit, Socrative och individuell kontroll ej importerade.
- Rättelse: `eb8675d33205dd5f68eb6e067e50cf2d32aa8e03`; regression `b81d6551714b05f5f08f4965be44e7e2964ce6ff`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.

### JAFLA-MA4-001-012 – Tangensfunktioner: asymptoter, period och sammansatt argument
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/tangensfunktioner/index.html` (blob `4ca1c0e1229dcdc917c81d7e46a31be8e6d23b83`), bild 1–6, 9.
- Belägg och åtgärd: fem kort fördjupade med lutning och division med noll, asymptotens ensidiga beteende, halvvarvsperiod, skillnad mellan vertikal skalning och vinkelfaktor samt fullständig intervallmetod. Bild 1–2 kartlagda. Självständigt försök och Socrative ej importerade.
- Rättelse: `eb8675d33205dd5f68eb6e067e50cf2d32aa8e03`; regression `b81d6551714b05f5f08f4965be44e7e2964ce6ff`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-001-013 – Summan av sinus och cosinus: härledning och fasvillkor
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/summan-av-sinus-och-cosinus/index.html` (blob `296e6be223dd81a651435a01f6a78808c97b2ee7`), bild 1–7, 9.
- Belägg och åtgärd: fem kort fördjupade med koefficientjämförelse, fullständig amplitud- och fashärledning, källans villkor a>0, oavrundad fas i grafverktyg, extremvärden och generell ekvationsmetod. Bild 1 och 5 kartlagda. Självständigt facit, Socrative och individuell kontroll ej importerade.
- Rättelse: `1e1b624efdd8fc9d3d89489b489112ea6639313c`; regression `187ee63985b3c77c6f5834e670189dd9122a47d0`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.

### JAFLA-MA4-001-014 – Radianer: båglängd, exakta värden och lösningsfamiljer
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/radianer-och-trigonometriska-ekvationer/index.html` (blob `d93612ecabcaecb7791879d52ce115d26362eb5f`), bild 1–8, 9.
- Belägg och åtgärd: fem kort fördjupade med radianmotivering, båglängd och reglage, omvandling, exakta värden, RAD-läge, två sinusfamiljer och halvöppet intervall. Bild 1, 4 och 6 kartlagda. Självständigt facit ej importerat.
- Rättelse: `1e1b624efdd8fc9d3d89489b489112ea6639313c`; regression `187ee63985b3c77c6f5834e670189dd9122a47d0`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.

### JAFLA-MA4-001-015 – Trigonometriska modeller: enheter, intervall och startfas
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-1/trigonometriska-modeller/index.html` (blob `0a16c7a28fcd115a024e5f84572141e05b6e79ef`), bild 1–9, 10.
- Belägg och åtgärd: sex kort fördjupade med modellens parametrar och enheter, temperaturens båda lösningsfamiljer, hela olikhetskedjan för mittlinjen, hjulets amplitud och vinkelhastighet samt startfas. Bild 1, 2 och 4 kartlagda. Självständigt facit ej importerat.
- Rättelse: `1e1b624efdd8fc9d3d89489b489112ea6639313c`; regression `187ee63985b3c77c6f5834e670189dd9122a47d0`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-002-001 – Derivatarepetition: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-2/deriveringsregler-repetition/index.html` (blob `199df8b546de496833ad2adeb96927cc71c645e4`), bild 1–7, 9.
- Belägg och åtgärd: 8 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Hela differenskvoten, termvisa mellanled, andra derivatan, parallell tangent och numerisk kontroll. Förklarar höjd kontra lutning. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `98457a4820eece3981be379645b931be0f25c7d3`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-002-002 – Sinus- och cosinusderivator: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-2/derivatan-av-sinus-och-cosinus/index.html` (blob `334be224227d9b40d3ebbf68742c3d7d3b9070d6`), bild 1–7, 9, 11.
- Belägg och åtgärd: 9 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Fullständig additionsformelbaserad härledning, radianvillkor, geometriska gränsvärden, deriveringscykel och båda lutningsfamiljerna. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `98457a4820eece3981be379645b931be0f25c7d3`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-002-003 – Kedjeregel: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-2/kedjeregeln/index.html` (blob `6d4e9a1b11dd097917fcf991ba79dfa6f75372ec`), bild 1–7, 9, 11.
- Belägg och åtgärd: 9 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Funktionsordning, inre/yttre faktorer, tre led, rotens villkor, h- och k-villkor i beviset. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `98457a4820eece3981be379645b931be0f25c7d3`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-002-004 – Produktregel: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-2/produktregeln/index.html` (blob `10adb983e72c2e58840224d48c1460ffbd1f92bd`), bild 1–7, 9, 11.
- Belägg och åtgärd: 9 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Rektangelmodellens båda remsor och hörn, båda produkttermerna och fullständigt gränsvärdesbevis. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `98457a4820eece3981be379645b931be0f25c7d3`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-002-005 – Kvotregel: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-2/kvotregeln/index.html` (blob `389f55635ed1ccb63cbd0678a4a4c491ed209ba3`), bild 1–7, 9, 11.
- Belägg och åtgärd: 9 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Täljare/nämnare, tecken och villkor, fullständigt kvotbevis och tangenshärledning; bibehållen produkt/kvot-uppdelning i bokarbetet. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `98457a4820eece3981be379645b931be0f25c7d3`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-002-006 – Exponential- och logaritmderivator: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-2/derivatan-av-exponential-och-logaritmfunktioner/index.html` (blob `1da7ddc23486fb3a3b69671e08c19a76dcfdb153`), bild 1–8, 10, 12.
- Belägg och åtgärd: 10 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Inversfigur, ln-härledning, logaritmlagar, basbyte, kedja och kvot; endast generell vägledning till självständigt tangentförsök. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `98457a4820eece3981be379645b931be0f25c7d3`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-002-007 – Derivator och grafer: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-2/derivator-och-grafer/index.html` (blob `57c89aafd56b63bf80176a71f00131fbfd5b86e2`), bild 1–7, 9, 11.
- Belägg och åtgärd: 9 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Fulla kandidat- och teckenled, terrasspunkt, globalt kontra lokalt extremvärde, ändpunkter och andraderivatatestets motivering. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `2b9a98711b04689c951fcc30c612e7549d8f6215`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-002-008 – Derivator och tillämpningar: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-2/derivator-och-tillampningar/index.html` (blob `a08d1408bdfbd7658f5114dcec9ed5166b1b3bde`), bild 1–7, 9.
- Belägg och åtgärd: 8 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Hastighet/fart, riktning, största värde kontra snabbaste ökning, fulla kandidatjämförelser och periodmodell. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `2b9a98711b04689c951fcc30c612e7549d8f6215`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-002-009 – Tillämpningar med kedjeregeln: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-2/tillampningar-med-kedjeregeln/index.html` (blob `fef000a5e9caadeaac79b9e40af1291ca9d176a2`), bild 1–7, 9, 11.
- Belägg och åtgärd: 9 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Beroendekedja, enhetsomvandlingar, lös ut derivatan, konstant radie och momentant värde. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `2b9a98711b04689c951fcc30c612e7549d8f6215`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-002-010 – Graftyper och dominerande term: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-2/olika-typer-av-grafer-och-dominerande-term/index.html` (blob `cf2a0dc3322767a0bcc3834f9b5cfb363d9056b5`), bild 1–7, 9, 11.
- Belägg och åtgärd: 9 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Stegfunktionens ändpunkter, värdemängder, ändbeteende, absolutbelopp och separat nollfall. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `2b9a98711b04689c951fcc30c612e7549d8f6215`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-002-011 – Asymptoter: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-2/asymptoter/index.html` (blob `2f17bd556ffac89d6782464abdf4bab0164465d2`), bild 1–7, 9, 11.
- Belägg och åtgärd: 9 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Ensidiga gränsvärden, nämnarnollställe som kandidat, vågrät/sned asymptot och vertikal höjdskillnad i figuren. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `2b9a98711b04689c951fcc30c612e7549d8f6215`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-002-012 – Grafskissning: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-2/skissa-grafer-med-derivata-och-asymptoter/index.html` (blob `4e5233e475749ea6eca408ffcae81fbb371eebd8`), bild 1–7, 9.
- Belägg och åtgärd: 8 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Ramen före kurvan, fullständiga derivatled, teckentabell, stödpunkter och separata grenar. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `2b9a98711b04689c951fcc30c612e7549d8f6215`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-003-001 – Primitiva funktioner: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-3/primitiva-funktioner/index.html` (blob `1016118e701f99df2b2ebf0571b0a13d0627f7da`), bild 1–7, 9.
- Belägg och åtgärd: 8 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Konstantens grafiska betydelse, potensregelns kontroll, inre faktor, dubbla vinkeln, logaritmvillkor och startvärde. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `9bf9c3f2b9f435865e7f82a03752b9b114199cf6`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-003-002 – Integralberäkningar: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-3/integralberakningar/index.html` (blob `f2d1dea163ad7e30f7bd9b71dea8845e246349be`), bild 1–7, 9.
- Belägg och åtgärd: 8 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Mittpunkter, huvudsatsen före algebraisk användning, fullständiga hakparenteser och motivering, grafisk och numerisk kontroll. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `9bf9c3f2b9f435865e7f82a03752b9b114199cf6`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-003-003 – Area under x-axeln: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-3/area-under-x-axeln/index.html` (blob `e7ffd56d066d98a7de8c033a172449ac1ada3ceb`), bild 1–7, 9.
- Belägg och åtgärd: 8 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Tecknad integral kontra geometrisk area, delintegraler, symmetri, triangelbalans och radianexempel. Endast generell medelvärdesmetod, inte uppgift 3144:s facit. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `9bf9c3f2b9f435865e7f82a03752b9b114199cf6`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-003-004 – Area mellan två kurvor: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-3/arean-mellan-tva-kurvor/index.html` (blob `7d61728931d4fd3529dacdfe33f7bf754372c5bb`), bild 1–7, 9.
- Belägg och åtgärd: 8 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Övre minus undre, förskjutningsinvarians, skärningsled och fullständiga tvådelade integraler. Paraktivitetens numeriska svar fortsatt uteslutet. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `9bf9c3f2b9f435865e7f82a03752b9b114199cf6`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-003-005 – Integraler och storheter: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-3/integraler-och-storheter/index.html` (blob `419ebc6e9dad02b0dcbf26294f6d67cf841f7461`), bild 1–7, 9.
- Belägg och åtgärd: 8 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Startvärde, tecknad förändring, väg/förflyttning, energienheter och fullständig ekvation för tid. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `9bf9c3f2b9f435865e7f82a03752b9b114199cf6`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-003-006 – Sannolikhetsfördelning: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-3/sannolikhetsfordelning/index.html` (blob `1e3f20ec8fce30891a06d53c1eb4722c952d8cde`), bild 1–7, 9.
- Belägg och åtgärd: 8 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Täthetsvillkor, triangelarea, normalfördelning, numeriska gränser, symmetri och exponentiell svans med fulla led. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `9bf9c3f2b9f435865e7f82a03752b9b114199cf6`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-MA4-003-007 – Rotationsvolymer: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `ma4/kapitel-3/rotationsvolymer/index.html` (blob `85a64a11e05adcfc5f8046d165f5c64e37e5b20c`), bild 1–7, 9.
- Belägg och åtgärd: 8 kort kompletterade där de tidigare sammandragen saknade hela undervisningskedjor eller didaktisk vägledning. Skivornas orientering, kvadrerad radie, samtliga mellanled kring x- och y-axeln och ringens hål. Individuella facit och kontrollsvar inte importerade.
- Rättelse: `9bf9c3f2b9f435865e7f82a03752b9b114199cf6`; regression `900c6c2926d3c9ec319a3635145a2c153a6a3390`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-FY1-002-001 – SI-systemet: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-2/si-systemet/si-systemet.js` (blob `ae8c32196339621285fcbfe338aa3129712a2faa`), Bild 1–8.
- Belägg och åtgärd: Fem kort kompletterade med värdesiffror, prefixets dubbla betydelse, enhetskontroll, modellval och dimensionsfigurens fullständiga led. Inga nya bedömningsfacit eller elevlektioner ändrade.
- Rättelse: `7b4520c42463167b00440b3e5d8b05210f153811`; regression `9c4a5b9503aafa4e9e87495ea3b9464ba81fe7cb`. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-FY1-002-002 – Densitet: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-2/densitet/densitet.js` (blob `2d0f39091d7882e073fbb4438ff24a726fd0c618`), Bild 1–9.
- Belägg och åtgärd: Tre kort kompletterade med fullständig formelomformning, enhetsled, jämförelse mellan proportionell graf och startavgift, förutsägelse i modellen samt mät- och regressionsmetod. Inga nya bedömningsfacit eller elevlektioner ändrade.
- Rättelse: `7b4520c42463167b00440b3e5d8b05210f153811`; regression `9c4a5b9503aafa4e9e87495ea3b9464ba81fe7cb`. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-FY1-002-003 – Mätnoggrannhet: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-2/matnoggrannhet/matnoggrannhet.js` (blob `d32f9da7c3940e6e17eaaac0a21a1c9357d1e0d4`), Bild 1–7.
- Belägg och åtgärd: Tre kort kompletterade med upplösning kontra noggrannhet, extremkombinationer, mittvärde/felmarginal och diagnostiska frågor. Uppgift 224, 225 och 230:s numeriska svar och individuella försök hålls utanför. Inga nya bedömningsfacit eller elevlektioner ändrade.
- Rättelse: `7b4520c42463167b00440b3e5d8b05210f153811`; regression `9c4a5b9503aafa4e9e87495ea3b9464ba81fe7cb`. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-FY1-002-004 – Storheter och enheter: fördjupning av metodkort
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-2/storheter-och-enheter/storheter-och-enheter.js` (blob `e4a7ce6d107c1b5b98375a6c319cd6e5397b0ada`), Bild 1–7.
- Belägg och åtgärd: Tre kort kompletterade med reproducerbar mätmetod, fysikens problemlösningsordning, enhetsanalys som ledtråd och hänvisning till aktuella planeringen. Inga nya bedömningsfacit eller elevlektioner ändrade.
- Rättelse: `7b4520c42463167b00440b3e5d8b05210f153811`; regression `9c4a5b9503aafa4e9e87495ea3b9464ba81fe7cb`. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-FY1-003-001 – Hastighet
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-3/hastighet/hastighet.js` (blob `4ca7e7c17e6a893e382564598bf849c424adb6cc`); källavsnitten anges i knowledge.json/fy1Chapter3Backfill.
- Belägg och åtgärd: 5 kort: tydligare referenssystem, proportionell graf, ljudmätningens härledning och enhetskontroll.
- Rättelse: `d6f11b5a57e35990195f9d73d9e848a2dd0bdc29`; regression `b013b9a38675146971ca62f6ff8b71a3ade08515`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-FY1-003-002 – s–t-graf
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-3/s-t-graf/s-t-graf.js` (blob `4d7ac1d43b7ffe3945b7b6501cd447a3d5f45ebe`); källavsnitten anges i knowledge.json/fy1Chapter3Backfill.
- Belägg och åtgärd: 3 kort: grafens höjd/lutning, tangentmetod och gångmodell. Ett tidigare kort innehöll tabellfacit till en enskild skiss. Numeriska svar borttagna, generell metod och ledtråd kvar.
- Rättelse: `d6f11b5a57e35990195f9d73d9e848a2dd0bdc29`; regression `b013b9a38675146971ca62f6ff8b71a3ade08515`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-FY1-003-003 – Vagnlaborationen
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-3/hastigheten-for-en-vagn/hastigheten-for-en-vagn.js` (blob `5952728ad113613d741d8b08fa3242775919930b`); källavsnitten anges i knowledge.json/fy1Chapter3Backfill.
- Belägg och åtgärd: 3 kort: testklipp, rollfördelning, sekantintervall, jämförelse av mätosäkerhet och samma körning i båda graferna.
- Rättelse: `d6f11b5a57e35990195f9d73d9e848a2dd0bdc29`; regression `b013b9a38675146971ca62f6ff8b71a3ade08515`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-FY1-003-004 – Acceleration
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-3/acceleration/acceleration.js` (blob `0a9bb4bf1dbcc5194acb95a065fe48086c46339b`); källavsnitten anges i knowledge.json/fy1Chapter3Backfill.
- Belägg och åtgärd: 3 kort: observationsvillkor, medelacceleration, teckenvägledning och fallmodell; självständigt bromsfacit uteslutet.
- Rättelse: `d6f11b5a57e35990195f9d73d9e848a2dd0bdc29`; regression `b013b9a38675146971ca62f6ff8b71a3ade08515`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-FY1-003-005 – Konstant acceleration
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-3/konstant-acceleration/konstant-acceleration.js` (blob `61494f12e5bb6d63b889c8b29347662c47718a1c`); källavsnitten anges i knowledge.json/fy1Chapter3Backfill.
- Belägg och åtgärd: 5 kort: starthastighet kontra ändring, areamodell, tecken, enhetskontroll och stegvis härledningsstöd. Bokuppgiftens värden och facit ej importerade.
- Rättelse: `d6f11b5a57e35990195f9d73d9e848a2dd0bdc29`; regression `b013b9a38675146971ca62f6ff8b71a3ade08515`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-FY1-003-006 – v–t- och a–t-grafer
- Upptäckt: 2026-12-13; källa: Jaflas fördjupning mot befintlig webblektion.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-3/v-t-och-a-t-grafer/v-t-och-a-t-grafer.js` (blob `9bf7d65cf371cd1f3cd5ed14960be74000e81db5`); källavsnitten anges i knowledge.json/fy1Chapter3Backfill.
- Belägg och åtgärd: 4 kort: skiljer idealiserad graf från lärarens mätvärde, tecknad area kontra sträcka, jämför tre uttryckliga metoder och två samtidiga grafer.
- Rättelse: `d6f11b5a57e35990195f9d73d9e848a2dd0bdc29`; regression `b013b9a38675146971ca62f6ff8b71a3ade08515`. Originalfilm/PDF och faktisk rendering ej nyverifierade. Ingen lärarattest.


### JAFLA-FY1-004-001 – newtons-forsta-lag
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/newtons-forsta-lag/newtons-forsta-lag.js` (blob `59b41d6121385bd80f9fb89f684a925052be4d2b`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 3 av 4 kort ändrade: `fy1-force-diagram`, `fy1-force-inertia`, `fy1-force-components`.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-004-002 – newtons-andra-lag
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/newtons-andra-lag/newtons-andra-lag.js` (blob `ea5ee47871142cd74cf82bffdff52b95b1d4ed80`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 4 av 5 kort ändrade: `newton2`, `fy1-force-newton2-model`, `fy1-force-newton2-vector`, `fy1-force-system-cart`.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-004-003 – newtons-tredje-lag
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/newtons-tredje-lag/newtons-tredje-lag.js` (blob `1a8b67c53234f44dfc90517578b22a1a8889d690`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 2 av 3 kort ändrade: `fy1-force-action-reaction`, `fy1-force-sensors`.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-004-004 – tyngdkraft-och-normalkraft
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/tyngdkraft-och-normalkraft/tyngdkraft-och-normalkraft.js` (blob `c759fee32b7d4b1f86f13aacef3af10acc0ad076`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 3 av 4 kort ändrade: `fy1-force-weight-normal`, `fy1-force-two-cars`, `fy1-force-elevator`. Självständigt numeriskt facit efter släpp ersatt med ekvationsstöd.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-004-005 – friktion
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/friktion/friktion.js` (blob `1d0d53a769eed1c8923fd72ac6c05476069faffb`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 3 av 4 kort ändrade: `fy1-force-friction`, `fy1-force-friction-horizontal`, `fy1-force-friction-oblique`.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-004-006 – lutande-plan
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/lutande-plan/lutande-plan.js` (blob `5d2ca9a380ead7ef7c35031c0433b88d7467f1b6`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 2 av 3 kort ändrade: `fy1-force-incline-components`, `fy1-force-incline-methods`.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-004-007 – kraftmoment-och-tyngdpunkt
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/kraftmoment-och-tyngdpunkt/kraftmoment-och-tyngdpunkt.js` (blob `4bcf8cfb6520768164f84d330d0c65235d26b214`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 3 av 4 kort ändrade: `fy1-force-torque`, `fy1-force-torque-balance`, `fy1-force-centre-of-gravity`.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-004-008 – hookes-lag-och-gravitationslagen
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/hookes-lag-och-gravitationslagen/hookes-lag-och-gravitationslagen.js` (blob `8d6e43f7534c24f9e575fd078063da194c21d711`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 4 av 5 kort ändrade: `fy1-force-hooke`, `fy1-force-spring-combinations`, `fy1-force-gravitation`, `fy1-force-gravity-g`.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-004-009 – olika-krafter
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/olika-krafter/olika-krafter.js` (blob `167e5eee4b39edb6cea326145ebddf21d60875a3`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 5 av 6 kort ändrade: `fy1-force-lab-force-protocol`, `fy1-force-lab-force-contact`, `fy1-force-lab-force-free`, `fy1-force-lab-force-slope-filter`, `fy1-force-lab-force-supports`.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-004-010 – vagn-och-vikt
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/vagn-och-vikt/vagn-och-vikt.js` (blob `600a48b1f01ebedf4d12216e85648afb647d4238`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 5 av 5 kort ändrade: `fy1-force-cart-setup`, `fy1-force-cart-acceleration`, `fy1-force-cart-tension`, `fy1-force-cart-measurement`, `fy1-force-cart-report`. Källans avrundade mellanled och oavrundad kontroll hålls isär.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-004-011 – phet-newtons-andra-lag
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/phet-newtons-andra-lag/phet-newtons-andra-lag.js` (blob `104159ab205cb4ad5283e064662cddbd73e83d10`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 3 av 4 kort ändrade: `fy1-force-phet-force-setup`, `fy1-force-phet-force-compare`, `fy1-force-phet-force-friction`.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-004-012 – extra-ovning-newtons-lagar
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/extra-ovning-newtons-lagar/extra-ovning-newtons-lagar.js` (blob `cafdc8cc6d618816f4f5503c94d316f1351a7a08`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 3 av 4 kort ändrade: `fy1-force-review-mass-weight`, `fy1-force-review-motion-graphs`, `fy1-force-review-force-law`.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-004-013 – extra-ovning-kraftkapitlet
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-4/extra-ovning-kraftkapitlet/extra-ovning-kraftkapitlet.js` (blob `e027d2e825e536499f97b0263c10bc80b27bd679`); befintlig källkarta i knowledge.json/fy1Chapter4Backfill. 3 av 4 kort ändrade: `fy1-force-review-force-system`, `fy1-force-review-sleds`, `fy1-force-review-equilibrium`.
- Rättelse: `fe6880151716ba5e485a76f274b54c19ee9ca0c7`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-005-001 – arbete-och-energi
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-5/arbete-och-energi/arbete-och-energi.js` (blob `27b700e579a9fd3e4bf9ff407c9af44c331c9e47`); befintlig källkarta i knowledge.json/fy1Chapter5Backfill. 6 av 7 kort ändrade: `fy1-energy-work-definition`, `fy1-energy-work-oblique`, `fy1-energy-work-graph`, `fy1-energy-work-potential`, `fy1-energy-work-energy-transfer`, `fy1-energy-work-golden-rule`.
- Rättelse: `e3202f55efce02f0809586b37bc20af4818bf75b`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-005-002 – lage-och-rorelseenergi
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-5/lage-och-rorelseenergi/lage-och-rorelseenergi.js` (blob `98590b3baf562bd988cebc62e9ebc32c493f370c`); befintlig källkarta i knowledge.json/fy1Chapter5Backfill. 5 av 6 kort ändrade: `fy1-energy-kinetic-derivation`, `fy1-energy-kinetic-car`, `fy1-energy-kinetic-square`, `fy1-energy-mechanical-fall`, `fy1-energy-mechanical-fall-example`. Självständiga fartkvotens svar ersatt med ledtråd.
- Rättelse: `e3202f55efce02f0809586b37bc20af4818bf75b`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-005-003 – effekt-och-verkningsgrad
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-5/effekt-och-verkningsgrad/effekt-och-verkningsgrad.js` (blob `f3b1d49fb23aab2df1e6c557112f9475d5188657`); befintlig källkarta i knowledge.json/fy1Chapter5Backfill. 6 av 7 kort ändrade: `fy1-energy-power-definition`, `fy1-energy-power-kwh`, `fy1-energy-power-cost`, `fy1-energy-power-efficiency`, `fy1-energy-power-lift-method`, `fy1-energy-power-uphill`. Tidigare noterade enhetsavvikelser i energikällorna kvarstår för originalgranskning.
- Rättelse: `e3202f55efce02f0809586b37bc20af4818bf75b`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-005-004 – rorelsemangd-och-impuls
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-5/rorelsemangd-och-impuls/rorelsemangd-och-impuls.js` (blob `0926790c5b113fe89e754a649597db742e9f08f2`); befintlig källkarta i knowledge.json/fy1Chapter5Backfill. 6 av 7 kort ändrade: `fy1-energy-momentum-definition`, `fy1-energy-impulse-graph`, `fy1-energy-impulse-derivation`, `fy1-energy-impulse-method`, `fy1-energy-momentum-conservation`, `fy1-energy-momentum-stick-method`.
- Rättelse: `e3202f55efce02f0809586b37bc20af4818bf75b`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-005-005 – elastiska-och-oelastiska-stotar
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-5/elastiska-och-oelastiska-stotar/elastiska-och-oelastiska-stotar.js` (blob `f7519ecf0b52518f29edb6df658def2770674362`); befintlig källkarta i knowledge.json/fy1Chapter5Backfill. 5 av 6 kort ändrade: `fy1-energy-collision-system`, `fy1-energy-collision-types`, `fy1-energy-collision-sticking`, `fy1-energy-collision-elastic`, `fy1-energy-collision-model`.
- Rättelse: `e3202f55efce02f0809586b37bc20af4818bf75b`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-005-006 – bokarbete-arbete-och-energi
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-5/bokarbete-arbete-och-energi/bokarbete-arbete-och-energi.js` (blob `33f689dd314953f4f8e00b4fa30dac1a8df1edb7`); befintlig källkarta i knowledge.json/fy1Chapter5Backfill. 4 av 4 kort ändrade: `fy1-energy-book-vector`, `fy1-energy-book-area`, `fy1-energy-book-height`, `fy1-energy-book-photo`.
- Rättelse: `e3202f55efce02f0809586b37bc20af4818bf75b`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-005-007 – extra-ovning-energi
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-5/extra-ovning-energi/extra-ovning-energi.js` (blob `1403aac5f045dae5d094b3c369d3887cec548519`); befintlig källkarta i knowledge.json/fy1Chapter5Backfill. 4 av 5 kort ändrade: `fy1-energy-extra-ramp`, `fy1-energy-extra-spring`, `fy1-energy-extra-pendulum`, `fy1-energy-extra-motor`. Tidigare noterade enhetsavvikelser i energikällorna kvarstår för originalgranskning.
- Rättelse: `e3202f55efce02f0809586b37bc20af4818bf75b`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-005-008 – extra-vagnens-energi
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-5/extra-vagnens-energi/extra-vagnens-energi.js` (blob `96d878e2b50d4638424a9eb1a2242e6cfced230f`); befintlig källkarta i knowledge.json/fy1Chapter5Backfill. 3 av 4 kort ändrade: `fy1-energy-cart-work-energy`, `fy1-energy-cart-work-speed`, `fy1-energy-cart-turn`.
- Rättelse: `e3202f55efce02f0809586b37bc20af4818bf75b`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-005-009 – extra-vinschens-effekt
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-5/extra-vinschens-effekt/extra-vinschens-effekt.js` (blob `1e7076e4f8097363c2345c5a137976b7394d78ac`); befintlig källkarta i knowledge.json/fy1Chapter5Backfill. 2 av 3 kort ändrade: `fy1-energy-winch-energy`, `fy1-energy-winch-power-time`. Tidigare noterade enhetsavvikelser i energikällorna kvarstår för originalgranskning.
- Rättelse: `e3202f55efce02f0809586b37bc20af4818bf75b`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-005-010 – laboration-impuls-och-rorelsemangd
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-5/laboration-impuls-och-rorelsemangd/laboration-impuls-och-rorelsemangd.js` (blob `fcdfff04d000cd495b7f0ef98885512715fd8033`); befintlig källkarta i knowledge.json/fy1Chapter5Backfill. 5 av 5 kort ändrade: `fy1-energy-lab-bag-measure`, `fy1-energy-lab-bag-mass`, `fy1-energy-lab-bag-error`, `fy1-energy-lab-collision-method`, `fy1-energy-lab-momentum-report`.
- Rättelse: `e3202f55efce02f0809586b37bc20af4818bf75b`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-005-011 – repetition-arbete-och-energi
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-5/repetition-arbete-och-energi/repetition-arbete-och-energi.js` (blob `c80f91f9062f88aad9cbd7df43962f66dc8bfaaa`); befintlig källkarta i knowledge.json/fy1Chapter5Backfill. 3 av 4 kort ändrade: `fy1-energy-repeat-work`, `fy1-energy-repeat-bounce-fall`, `fy1-energy-repeat-bounce-energy`.
- Rättelse: `e3202f55efce02f0809586b37bc20af4818bf75b`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-005-012 – repetition-effekt-och-verkningsgrad
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-5/repetition-effekt-och-verkningsgrad/repetition-effekt-och-verkningsgrad.js` (blob `64223fcbe4fbacb66d169b53b411b0b4b4b85ac0`); befintlig källkarta i knowledge.json/fy1Chapter5Backfill. 3 av 4 kort ändrade: `fy1-energy-repeat-power-time`, `fy1-energy-repeat-efficiency`, `fy1-energy-repeat-cost`. Tidigare noterade enhetsavvikelser i energikällorna kvarstår för originalgranskning.
- Rättelse: `e3202f55efce02f0809586b37bc20af4818bf75b`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-006-001 – tryck
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-6/tryck/tryck.js` (blob `963deeba04cba070a55d59cbb9f8b4be59c17986`); befintlig källkarta i knowledge.json/fy1Chapter6Backfill. 4 av 5 kort ändrade: `fy1-thermal-pressure`, `fy1-thermal-hydrostatic`, `fy1-thermal-hydraulics`, `fy1-thermal-barometer`.
- Rättelse: `fafa5fe9df3b2b2f653ab7af10937f00d57f52db`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-006-002 – arkimedes-princip
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-6/arkimedes-princip/arkimedes-princip.js` (blob `13cb4eb32020c8c25c2b5078d12a7a44bc8169f1`); befintlig källkarta i knowledge.json/fy1Chapter6Backfill. 4 av 5 kort ändrade: `fy1-thermal-buoyancy-demo`, `fy1-thermal-buoyancy-derivation`, `fy1-thermal-buoyancy-equilibrium`, `fy1-thermal-buoyancy-hull`.
- Rättelse: `fafa5fe9df3b2b2f653ab7af10937f00d57f52db`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-006-003 – ideala-gaslagen
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-6/ideala-gaslagen/ideala-gaslagen.js` (blob `aaa07a25da35db0715d9d1c7fe5149e51116f966`); befintlig källkarta i knowledge.json/fy1Chapter6Backfill. 5 av 6 kort ändrade: `fy1-thermal-gas-model`, `fy1-thermal-gas-boyle`, `fy1-thermal-gas-kelvin`, `fy1-thermal-gas-pressure-volume`, `fy1-thermal-gas-constraints`.
- Rättelse: `fafa5fe9df3b2b2f653ab7af10937f00d57f52db`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-006-004 – extra-tryck-och-gaser
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-6/extra-tryck-och-gaser/extra-tryck-och-gaser.js` (blob `3934721c757ff0ca8b2f95d0e9e9932a51be118b`); befintlig källkarta i knowledge.json/fy1Chapter6Backfill. 3 av 4 kort ändrade: `fy1-thermal-pressure-lab`, `fy1-thermal-pressure-slope`, `fy1-thermal-pressure-gas-link`.
- Rättelse: `fafa5fe9df3b2b2f653ab7af10937f00d57f52db`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-007-001 – varme-och-temperatur
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-7/varme-och-temperatur/varme-och-temperatur.js` (blob `b8ba8a628411d45fcab4c9c2d9b9f70cfb453a75`); befintlig källkarta i knowledge.json/fy1Chapter7Backfill. 4 av 5 kort ändrade: `fy1-thermal-heat-transfer`, `fy1-thermal-heat-calorie`, `fy1-thermal-heat-capacity`, `fy1-thermal-heat-volume-mass`.
- Rättelse: `fafa5fe9df3b2b2f653ab7af10937f00d57f52db`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-007-002 – smalta-och-stelna
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-7/smalta-och-stelna/smalta-och-stelna.js` (blob `c2efd4fb99ce71a8af7b42a98376029b4e85d4bc`); befintlig källkarta i knowledge.json/fy1Chapter7Backfill. 4 av 5 kort ändrade: `fy1-thermal-phase-curve`, `fy1-thermal-phase-energy`, `fy1-thermal-phase-balance`, `fy1-thermal-phase-three-steps`.
- Rättelse: `fafa5fe9df3b2b2f653ab7af10937f00d57f52db`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-007-003 – laboration-specifik-varmekapacitet
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-7/laboration-specifik-varmekapacitet/laboration-specifik-varmekapacitet.js` (blob `377055789c8265c6b26c9a5af8b481a83ae8f8d0`); befintlig källkarta i knowledge.json/fy1Chapter7Backfill. 4 av 4 kort ändrade: `fy1-thermal-calorimetry-setup`, `fy1-thermal-calorimetry-derive`, `fy1-thermal-calorimetry-errors`, `fy1-thermal-calorimetry-report`.
- Rättelse: `fafa5fe9df3b2b2f653ab7af10937f00d57f52db`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-007-004 – uppgifter-och-labbrapport
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-7/uppgifter-och-labbrapport/uppgifter-och-labbrapport.js` (blob `023ff4425add9c1172d8dfdd0727c64262a2cfea`); befintlig källkarta i knowledge.json/fy1Chapter7Backfill. 4 av 5 kort ändrade: `fy1-thermal-report-slope`, `fy1-thermal-report-calc`, `fy1-thermal-report-discussion`, `fy1-thermal-heat-coast`.
- Rättelse: `fafa5fe9df3b2b2f653ab7af10937f00d57f52db`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-007-005 – repetition-tryck-och-varme
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-7/repetition-tryck-och-varme/repetition-tryck-och-varme.js` (blob `a02f0060dfd4f0bdcfe59f44a2f27653fbd693c1`); befintlig källkarta i knowledge.json/fy1Chapter7Backfill. 4 av 5 kort ändrade: `fy1-thermal-repeat-pressure`, `fy1-thermal-repeat-gas-buoyancy`, `fy1-thermal-repeat-heating-curve`, `fy1-thermal-repeat-condensation`.
- Rättelse: `fafa5fe9df3b2b2f653ab7af10937f00d57f52db`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-008-001 – coulombs-lag
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-8/coulombs-lag/index.html` (blob `38af13e5b0f2b41bc76cc9042c65c704a080a94e`); befintlig källkarta i knowledge.json/fy1Chapter8Backfill. 5 av 6 kort ändrade: `fy1-electric-charge`, `fy1-electric-electroscope`, `fy1-electric-coulomb-law`, `fy1-electric-electron-number`, `fy1-electric-coulomb-proton`.
- Rättelse: `918babdb7462f3d5ed06050d8ab0560da376fb55`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-008-002 – elektriska-kretsar
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-8/elektriska-kretsar/index.html` (blob `e0ee119a012341c56e28f287029c9445b63a3ce7`); befintlig källkarta i knowledge.json/fy1Chapter8Backfill. 6 av 7 kort ändrade: `fy1-electric-current-voltage`, `fy1-electric-current-charge-energy`, `fy1-electric-kirchhoff-node`, `fy1-electric-wire-resistance`, `fy1-electric-wire-example`, `fy1-electric-circuit-support`.
- Rättelse: `918babdb7462f3d5ed06050d8ab0560da376fb55`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-008-003 – serie-parallell
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-8/serie-parallell/index.html` (blob `9811e56b30f95750d30bbb4bc50f1443687a3f7b`); befintlig källkarta i knowledge.json/fy1Chapter8Backfill. 6 av 7 kort ändrade: `fy1-electric-series`, `fy1-electric-parallel`, `fy1-electric-parallel-derive`, `fy1-electric-meter`, `fy1-electric-battery-series-parallel`, `fy1-electric-mixed-circuit`.
- Rättelse: `918babdb7462f3d5ed06050d8ab0560da376fb55`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-008-004 – effekt
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-8/effekt/index.html` (blob `54177e81f21d1d59571cbabb92001fd0f4058e09`); befintlig källkarta i knowledge.json/fy1Chapter8Backfill. 5 av 6 kort ändrade: `fy1-electric-power-energy`, `fy1-electric-power-derive`, `fy1-electric-power-load`, `fy1-electric-internal-resistance`, `fy1-electric-internal-heat`.
- Rättelse: `918babdb7462f3d5ed06050d8ab0560da376fb55`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-008-005 – elektriska-falt
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-8/elektriska-falt/index.html` (blob `6b5f8b6db8c6502d2d17e302b15972567356df31`); befintlig källkarta i knowledge.json/fy1Chapter8Backfill. 7 av 8 kort ändrade: `fy1-electric-field-definition`, `fy1-electric-field-force`, `fy1-electric-field-superposition`, `fy1-electric-field-plates`, `fy1-electric-field-electron-acceleration`, `fy1-electric-field-electron-energy`, `fy1-electric-faraday`.
- Rättelse: `918babdb7462f3d5ed06050d8ab0560da376fb55`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-008-006 – potential
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-8/potential/index.html` (blob `5a0fa33c7a976f0000dc9741f1b83a52d40615df`); befintlig källkarta i knowledge.json/fy1Chapter8Backfill. 6 av 7 kort ändrade: `fy1-electric-potential-difference`, `fy1-electric-potential-field`, `fy1-electric-potential-reference`, `fy1-electric-potential-walk`, `fy1-electric-potential-two-battery`, `fy1-electric-potential-node`.
- Rättelse: `918babdb7462f3d5ed06050d8ab0560da376fb55`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-009-001 – standardmodellen
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-9/standardmodellen/standardmodellen.js` (blob `2d5e512ce6b9d68bc366a72aa4995a1357b52d02`); befintlig källkarta i knowledge.json/fy1Chapter9Backfill. 5 av 6 kort ändrade: `fy1-nuclear-quarks`, `fy1-nuclear-matter`, `fy1-nuclear-forces`, `fy1-nuclear-higgs`, `fy1-nuclear-mass-energy`.
- Rättelse: `2dc7ed7c1fa444b254066b3df32eaf2d904656f1`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-009-002 – elektromagnetisk-stralning
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-9/elektromagnetisk-stralning/elektromagnetisk-stralning.js` (blob `d67c1972a3974054acb3f4f463a2c3fda86ef9b6`); befintlig källkarta i knowledge.json/fy1Chapter9Backfill. 7 av 8 kort ändrade: `fy1-nuclear-wave-photon`, `fy1-nuclear-frequency`, `fy1-nuclear-photon-energy`, `fy1-nuclear-ev`, `fy1-nuclear-ionizing`, `fy1-nuclear-wave-history`, `fy1-nuclear-uv-method`.
- Rättelse: `2dc7ed7c1fa444b254066b3df32eaf2d904656f1`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-009-003 – isotoper-och-nuklider
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-9/isotoper-och-nuklider/isotoper-och-nuklider.js` (blob `0d63cc870a2870cdac501a507bc4579de92c9646`); befintlig källkarta i knowledge.json/fy1Chapter9Backfill. 7 av 8 kort ändrade: `fy1-nuclear-nuclide`, `fy1-nuclear-nucleus`, `fy1-nuclear-isotope-tracing`, `fy1-nuclear-levels`, `fy1-nuclear-gamma-calc`, `fy1-nuclear-gamma-fingerprint`, `fy1-nuclear-gamma-derivation`.
- Rättelse: `2dc7ed7c1fa444b254066b3df32eaf2d904656f1`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-009-004 – karnreaktioner
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-9/karnreaktioner/karnreaktioner.js` (blob `6c1ed9f8d8ad3550a8fa08645f878ba8007faa89`); befintlig källkarta i knowledge.json/fy1Chapter9Backfill. 8 av 9 kort ändrade: `fy1-nuclear-stability`, `fy1-nuclear-alpha`, `fy1-nuclear-beta`, `fy1-nuclear-capture`, `fy1-nuclear-balance`, `fy1-nuclear-mass-defect`, `fy1-nuclear-deuterium`, `fy1-nuclear-atomic-mass`.
- Rättelse: `2dc7ed7c1fa444b254066b3df32eaf2d904656f1`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-009-005 – aktivitet-och-halveringstid
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-9/aktivitet-och-halveringstid/aktivitet-och-halveringstid.js` (blob `6d383e848dec0bea24d61e5efc3ce387d9666a3e`); befintlig källkarta i knowledge.json/fy1Chapter9Backfill. 8 av 9 kort ändrade: `fy1-nuclear-dice`, `fy1-nuclear-half-life`, `fy1-nuclear-activity`, `fy1-nuclear-decay-constant`, `fy1-nuclear-activity-calc`, `fy1-nuclear-decay-time`, `fy1-nuclear-carbon`, `fy1-nuclear-potassium`.
- Rättelse: `2dc7ed7c1fa444b254066b3df32eaf2d904656f1`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-009-006 – stralning-moter-materia
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-9/stralning-moter-materia/stralning-moter-materia.js` (blob `0db43ff6236c40664d49befd9a1a4c96834733d6`); befintlig källkarta i knowledge.json/fy1Chapter9Backfill. 6 av 7 kort ändrade: `fy1-nuclear-charged-radiation`, `fy1-nuclear-gamma-interaction`, `fy1-nuclear-neutrons`, `fy1-nuclear-gm`, `fy1-nuclear-gm-current`, `fy1-nuclear-attenuation`.
- Rättelse: `2dc7ed7c1fa444b254066b3df32eaf2d904656f1`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-009-007 – straldoser
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-9/straldoser/straldoser.js` (blob `6c98d8d80a35f52ba922116aa53957c4da4d3ee9`); befintlig källkarta i knowledge.json/fy1Chapter9Backfill. 4 av 5 kort ändrade: `fy1-nuclear-biological`, `fy1-nuclear-gray`, `fy1-nuclear-sievert`, `fy1-nuclear-effective`.
- Rättelse: `2dc7ed7c1fa444b254066b3df32eaf2d904656f1`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-009-008 – fusion-och-fission
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-9/fusion-och-fission/lektion.js` (blob `dbdf19b8ad433487f2ca092d1f417ee2750a0f9f`); befintlig källkarta i knowledge.json/fy1Chapter9Backfill. 4 av 5 kort ändrade: `fy1-nuclear-fission`, `fy1-nuclear-reactor`, `fy1-nuclear-fusion`, `fy1-nuclear-fusion-energy`.
- Rättelse: `2dc7ed7c1fa444b254066b3df32eaf2d904656f1`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.


### JAFLA-FY1-009-009 – medicinska-metoder
- Upptäckt: 2026-12-13; befintlig webblektion och Jaflas kunskapskort.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1.
- Källfil: `fy1/kapitel-9/medicinska-metoder/lektion.js` (blob `485fd830ba78fb2a29957cb93946eda8c9b214b5`); befintlig källkarta i knowledge.json/fy1Chapter9Backfill. 6 av 7 kort ändrade: `fy1-nuclear-xray`, `fy1-nuclear-ct`, `fy1-nuclear-mr`, `fy1-nuclear-pet`, `fy1-nuclear-gamma-camera`, `fy1-nuclear-therapy`.
- Rättelse: `2dc7ed7c1fa444b254066b3df32eaf2d904656f1`; regressionssvit `da194cee0d3de001937fa294e76607d4e5ed1787`. Inga ordinarie elevlektioner eller attester ändrade. Originalfilm/PDF, bok och faktisk rendering ej nyverifierade.



### JAFLA-FY1-006-005 – Arkimedes: beteckningar och systemgräns i metodkort
- Upptäckt: 2026-12-13; riktad efterkontroll efter Fy1:s fördjupningsrunda.
- Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1 – metod- och notationstrohet.
- Källfil: `fy1/kapitel-6/arkimedes-princip/arkimedes-princip.js` (blob `13cb4eb32020c8c25c2b5078d12a7a44bc8169f1`), Jämför två mätare samtidigt, Trycket under föremålet är större, Sänk ned olika stor del av klossen, Vilken volym tränger flotten undan?
- Belägg: Jaflas tre kort använde F_y och V_undanträngd där lektionskoden uttryckligen använder F_lyft och V_undan. Förtydligande behövdes också av vilken kropp varje kraft verkar på och hur tryckskillnaden ger nettokraft.
- Rättelse: tre befintliga kort (`fy1-thermal-buoyancy-demo`, `fy1-thermal-buoyancy-derivation`, `fy1-thermal-buoyancy-equilibrium`) anpassade till källans notation och diagnostiska stöd i commit `2459a13b07e07adade0585fa8e98e1ff20e3ba64`. Inga bokfacit, individuella svar eller nya metoder införda. Elevlektion och attester oförändrade. Original- och renderingskontroll samt CI för aktuell revision återstår.

### FY1-006-001 – Arkimedes: enhetsredovisning i två räkneled
- Upptäckt: 2026-12-13; riktad efterkontroll av webbkällan.
- Status: Utreds (enhetsnotation). Prioritet: P2, möjlig P1 om enheten avser enskild faktor.
- Källfil: `fy1/kapitel-6/arkimedes-princip/arkimedes-princip.js` (blob `13cb4eb32020c8c25c2b5078d12a7a44bc8169f1`), Stenen och kopparkulan samt Vilken volym tränger flotten undan?
- Belägg: Sista talfaktorn 9,82 sätts med enheten N i källans MathML-byggare, trots att g anges som m/s². Om N avser hela numeriska produkten efter insättning av SI-tal är resultatets enhet riktig, men grupperingen kan läsas som att g har enheten N. Detta är inte ett verifierat fysikaliskt räknefel.
- Föreslagen åtgärd: Kontrollera original och renderad kedja; gör tydlig skillnad mellan varje faktors enhet och den sammanlagda enheten. Bevara metod och tal. Inga bokuppgiftsvärden eller facit kopierade till loggen eller kunskapskort. Ingen elevlektion ändrad.



### JAFLA-FY2-001-001 – Cirkelrörelse: härledningar saknades i pilotkortet
- Upptäckt: 2026-12-13; källjämförelse för Jaflas fördjupningsrunda.
- Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `fy2/kapitel-1/cirkular-centralrorelse/index.html` (blob `bed66df43c2bba15229fe8cdd94b5bbea97e0552`), bilder 1–5.
- Belägg: kortet circle beskrev riktningarna men inte sambanden ur ett varv, likformighetshärledningen av centripetalaccelerationen, Newton II radiellt, satellitkopplingen eller de fyra kraftbilderna. Detta hindrar metodtrogen förklaring.
- Rättelse: befintligt kort och källkarta kompletterade med dessa led och källans exakta MathML, utan Socrative-, bokfacit eller individuell utcheckning. Commit `bb7d0cbe5d2dee1160f7a6d8a733e8f895c15a35`, regression `aae286e01b5297f60562f3c84d37fbbb67f67743`. Original- och renderingskontroll, CI och lärarattest återstår.

### JAFLA-FY2-001-002 – Fortsatt cirkelrörelse: genomarbetade exempel ofullständiga
- Upptäckt: 2026-12-13. Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P1.
- Källfil: `fy2/kapitel-1/fortsatt-cirkular-centralrorelse/index.html` (blob `dc755696a5e8b6fa12d823517799e7dfaf8f7fbd`), bilder 1–2 och 4–8.
- Belägg: korten utelämnade Nisses båda fullständiga kraftberäkningar, klossens båda beräkningskedjor och broexemplets normalkraft; källkartan saknade två av dessa undervisningsbilder.
- Rättelse: fyra befintliga kort och källkartan kompletterade med figurriktningar, metodordning, fullständiga exempel och originalets MathML. Socrative inklusive snörkraftens numeriska facit och individuell kontroll utelämnade. Samma kunskaps- och testcommit som JAFLA-FY2-001-001. Original- och renderingskontroll, CI och lärarattest återstår.

### JAFLA-FY2-002-001 – Grundton och klang: modellens villkor och elevaktivitet
- Upptäckt: 2026-12-13. Status: Åtgärdad (ändring sparad, kontroll återstår). Prioritet: P2.
- Källfil: `fy2/kapitel-2/grundton-overtoner-klang/index.html` (blob `bdc1711cd72c3676b2775a4a772f6f26d99c4f60`).
- Belägg: de två befintliga korten återgav huvudbegreppen men saknade bland annat skillnaden mellan strängarnas slow motion och ljudets frekvens samt kontrollernas betydelse.
- Rättelse: båda korten kompletterade med modellvillkor, elevens förutsägelse och jämförelser. Samma kunskaps- och testcommit som JAFLA-FY2-001-001. Ingen ordinarie elevlektion ändrad; faktisk ljud-/renderingskontroll, original och lärarattest återstår.


## Fy2 – återstående fördjupningsfynd i Jaflas webbkällbaserade runda (2026-12-13)

Dessa poster avser kunskapskortens fördjupningsbehov, inte påstådda nya fel i ordinarie elevlektioner. Befintliga P1/P2-källfynd förblir öppna. Inga lärarattester. Samtliga rättelser nedan: kunskapscommit `4855a072fa4d803706da4d1e6992bc8d1ee5bbe9`, MathML-kompletteringar `29404db91ceb6f0d919e0d84db35578e002c31a9`, `1bb4b4ef3fcdcec8e20e7fcd7a6d33a0e3b6d503`, `66e536826b7c80420a44eaffc88779d768549afa`, spoluppgift och historiska anknytningar `f5367fe58357ff72591193e485b276fa19f0cdbf`; regressioner `566c77aada784ba3438fde6b9ffd1d88e6d2a221` och `10dd0473fbb33f8ef56fe904d309343e7e68bcbc`. Status per post: åtgärdad i kunskapskort, slutlig original-/renderingskontroll och lärarattest återstår.

### JAFLA-FY2-003-001 – Fältets riktning och genomarbetade kedjor
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-3/elektriska-falt/index.html` (blob `b5a224282f85f5b76a0174b8e3b8838f7ac0aa7c`). Kort: `fy2-eforce`, `fy2-eenergy`, `fy2-edeflect`, `fy2-eproportion`.
- Belägg och åtgärd: Det tidigare kortet sammanfattade avböjningen men saknade flera talinsättningar och den samlade beroendekedjan. Fält-, kraft-, energi-, tids- och vinkelsteg kompletterade med enhets- och modellkontroll.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-003-002 – Materialrespons och flödesmodell
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-3/magnetism/index.html` (blob `624125d33b3539611ccfe02ed7767448a241129c`). Kort: `fy2-materials`, `fy2-domains`, `fy2-flux`, `fy2-fluxcalc`.
- Belägg och åtgärd: Korten saknade modellens skillnad mellan varierad area och symboltäthet samt hela flödestäthetens insättning. Kvalitativ domänmodell och exakta beräkningsled kompletterade.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-003-003 – Ledarfält och modellvillkor
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1 – metod- eller innehållslucka.
- Källfil: `fy2/kapitel-3/strom-ger-magnetfalt/content.js` (blob `97c160bb690e697df7e6a3901845ecdc5cdbdec9`). Kort: `fy2-wire-hand`, `fy2-wire-law`, `fy2-wire-calc`.
- Belägg och åtgärd: Tangentens riktning i tvärsnitt, sammanlagda kompassfält, jämförelsefaktorer och enhetskontroll för B förtydligade. Självständigt följdexempel ges inte som talfacit.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-003-004 – Val av spolmodell och självständigt exempel
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1 – metod- eller innehållslucka.
- Källfil: `fy2/kapitel-3/spolar-och-solenoider/content.js` (blob `00e397768b148c9c3ac21dc390e8551febef1b27`). Kort: `fy2-coil-hand`, `fy2-permeability`, `fy2-coil-model`.
- Belägg och åtgärd: Fullt genomarbetat solenoidexempel och val av geometri kompletterade. Vid efterkontroll konstaterades att det plana spolens startvärdesexempel är märkt LÖS SJÄLV OCH PRÖVA; dess talfacit och två numeriska MathML-led togs därför bort. Endast symboliskt samband och ledtråd bevaras.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-003-005 – Magnetkraftens riktning och banradie
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1 – metod- eller innehållslucka.
- Källfil: `fy2/kapitel-3/laddade-partiklar/index.html` (blob `7a68b6a5bcb0011617848a7b9f2b436a36fdefed`). Kort: `fy2-lorentz-hand`, `fy2-lorentz-size`, `fy2-radius`, `fy2-wireforce`.
- Belägg och åtgärd: Källans genomarbetade proton- och ledarexempel, radiehärledning och modellvillkor kompletterade. Huvudlektionens konventionella strömriktning för elektronen bevaras. Självständiga elektron- och ledarfacit utelämnade. Se även öppna FY2-003-001.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-003-006 – Komponenttrianglar och kraftens arbete
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1 – metod- eller innehållslucka.
- Källfil: `fy2/kapitel-3/jordens-magnetfalt/index.html` (blob `43242610abb7e0dcb03908e21c927d2f82c5e32e`). Kort: `fy2-earth`, `fy2-earth-component`, `fy2-compass`, `fy2-earth-inverse`.
- Belägg och åtgärd: Fullständig kompasskedja och rimlighetskontroll kompletterade; koppling till jordfältets ursprung och P=F·v=0. Endast symboliska led från det självständiga inversa exemplet.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-003-007 – Två induktionshärledningar, polaritet och graflutning
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1 – metod- eller innehållslucka.
- Källfil: `fy2/kapitel-3/induktion/index.html` (blob `f70fba4c2d8493a0d6ece12cc52f95bf2710238b`). Kort: `fy2-motional`, `fy2-faraday`, `fy2-lenz`, `fy2-indgraph`.
- Belägg och åtgärd: Laddningsseparation, flödes-/areahärledning, genomarbetad stav och medelspänning, samt tangentmodell kompletterade. Självständiga intervallgrafens talfacit utelämnade. Källkonflikten i FY2-003-001 kvarstår.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-003-008 – Generator och effektivvärde
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1 – metod- eller innehållslucka.
- Källfil: `fy2/kapitel-3/avslutning-elektromagnetism/index.html` (blob `dfe635873240e5af31eb8d0be8ed7a43f41f5404`). Kort: `fy2-generator`, `fy2-ac`, `fy2-rms`, `fy2-acbook`.
- Belägg och åtgärd: Generatorns fas och toppvärde, kvadratmedelvärdets fullständiga härledning, nätspänningens genomarbetade exempel och transformatorns villkor kompletterade. Ingen självständig slutkontroll importerad.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-003-009 – Demomodeller och faktisk observation
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-3/demonstrationer-elektromagnetism/index.html` (blob `65a78b67b91b79940e98c64551ae2dd97af6b236`). Kort: `fy2-demo-method`, `fy2-demo-force`, `fy2-demo-lenz`.
- Belägg och åtgärd: Skilj hypotes, observation, idealiserad voltmeterkurva, vändning av koppling och bromskraft. Ingen påhittad mätserie.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-003-010 – Räknestöd utan nytt facit
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-3/raknestuga/index.html` (blob `c2659763bdcc4f21f3bef13e7366b551edb8698d`). Kort: `fy2-review-work`.
- Belägg och åtgärd: Förtydligat stöd för energimodell och fält-/flödesmetod, eleven prövar själv igen efter hjälp.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-003-011 – Räknestöd och metodkonflikt
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-3/raknestuga-kraft-jordfalt/index.html` (blob `e069395c01a25efc781d9588a36113055f90d389`). Kort: `fy2-review-magnetic`.
- Belägg och åtgärd: Huvudlektionens handregel och två skilda komponentplan förtydligade. Öppet metodfynd FY2-003-001 bevarat.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-001 – Vågmodell och intensitetskedja
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-4/elektromagnetiska-vagor/index.html` (blob `3486b991f4e18b7369624f917856fa7a40a1b7bf`). Kort: `fy2-em-wave`, `fy2-em-intensity`, `fy2-em-speed`, `fy2-em-polarization`.
- Belägg och åtgärd: Maxwell/Huygens, sfärisk area, intensitet, prefix och polarisation förtydligade. Bokuppgifter 401–402:s facit ej importerat.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-002 – Gittergeometri och möjliga ordningar
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1 – metod- eller innehållslucka.
- Källfil: `fy2/kapitel-4/interferens-spalt-gitter/index.html` (blob `78f54737f758be66180770662c4c24bc95040224`). Kort: `fy2-interference`, `fy2-grating-proof`, `fy2-grating-screen`.
- Belägg och åtgärd: Källans vägskillnadshärledning, omvandling spalter/mm till d och skärmläge kompletterade. Färgbeteckningens öppna fynd FY2-004-001 kvarstår; dess talfacit utelämnat.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-003 – Mörka minima och hårstråets mätgeometri
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-4/diffraktion/index.html` (blob `c843f1e88f339696ee711076a3a51205a7072c3c`). Kort: `fy2-diffraction-minima`, `fy2-hair`.
- Belägg och åtgärd: Parning av punkter i spaltens delar och full symbolisk mätkedja kompletterade. Egna mätvärden och slutkontroll inte importerade.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-004 – Klassmätning, spårdjupsmodell och spårlängd
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-4/cd-laboration/index.html` (blob `14a12303612adc1a20e771b876fdfc8211c3abf3`). Kort: `fy2-cd-measure`, `fy2-cd-depth`, `fy2-cd-length`, `fy2-cd-report`.
- Belägg och åtgärd: Mätgeometri och symboliska kedjor för spåravstånd och spårlängd kompletterade. Öppet modellvillkor FY2-004-002 kvarstår; spårdjupets numeriska led och individuella mät-/rapportfacit utelämnade.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-005 – Brytningslagens härledningar
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1 – metod- eller innehållslucka.
- Källfil: `fy2/kapitel-4/brytningslagen/index.html` (blob `05f3113c5da9f38f9983170993a1100ce350d0d4`). Kort: `fy2-refraction`, `fy2-snell-proof`, `fy2-total-reflection`.
- Belägg och åtgärd: Brytningsindex, våglängd, Huygenshärledning och gränsvinkel med villkor kompletterade; motsvarande MathML bevarat.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-006 – Rätt optisk modell i räknestugan
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-4/raknestuga-v7-v8/index.html` (blob `3bef026cb7479ac36830ace915fbf8f82815ec64`). Kort: `fy2-optics-review`.
- Belägg och åtgärd: Skilj ljust maximum, mörkt minimum och bruten stråle före metodval. Ingen Kunskapsmatris- eller Veckokollslösning importerad.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-007 – Emittans och toppvåglängd
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-4/temperaturstralning/index.html` (blob `723596fd9e406a82f33e933bc2c7383088e1fadc`). Kort: `fy2-blackbody`, `fy2-stefan`, `fy2-wien`.
- Belägg och åtgärd: Skilj den normaliserade modellen från absolut emittans; exakta fysiksamband och jämförelsekedjor kompletterade.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-008 – Tröskel, energibalans och bromsgraf
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-4/fotoelektrisk-effekt/index.html` (blob `cdd991470c7c5602126ee31f2c21d798f3dc5b1c`). Kort: `fy2-threshold`, `fy2-photoenergy`, `fy2-stopping`.
- Belägg och åtgärd: Emissionsvillkor före beräkning, SI-enheter, lutningens betydelse beroende på y-axel och källans exakta MathML kompletterade.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-009 – Bevarandelagar och historisk anknytning
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-4/compton-parbildning-annihilation/index.html` (blob `ce9255316e78608740101b9c4d102e67cd98090e`). Kort: `fy2-compton`, `fy2-pair`.
- Belägg och åtgärd: Energi- och rörelsemängdsvektorer, viloenergi och rekyl, annihilation samt observationen vid solförmörkelsen 1919 kompletterade.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-010 – Röntgenrörets energikedja
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P1 – metod- eller innehållslucka.
- Källfil: `fy2/kapitel-4/rontgen/index.html` (blob `899ed6279b670ca0d692613eed0dadd89c765f0e`). Kort: `fy2-xray-spectrum`, `fy2-xray-limit`.
- Belägg och åtgärd: Historisk koppling till fotoelektrisk effekt, skillnad mellan två spektrumtyper och fullständig 33 kV-beräkning kompletterade.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-011 – Materievåg och modellutveckling
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-4/partiklars-vagegenskaper/index.html` (blob `f5d076fb83f37d0c28944d4857774aab20845dcc`). Kort: `fy2-matter-wave`, `fy2-atom-history`, `fy2-debroglie`.
- Belägg och åtgärd: Enskild träff kontra mönster, Rutherford/Bohr och de Broglies kvotkedja kompletterade.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-012 – Nivåskillnad, Balmer och spektrum
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-4/atomens-elektronstruktur/index.html` (blob `1114077cede716d0ef580dd124264e7683e7a32f`). Kort: `fy2-bohr`, `fy2-balmer`, `fy2-spectra`.
- Belägg och åtgärd: Full SI-kedja för genomarbetad Balmerövergång, absorption/emission och siktlinjefigur kompletterade.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-004-013 – Orbital, kvanttal och Pauli
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-4/kvanttal-pauliprincipen/index.html` (blob `4439b4bdbd30d8dee31fdbec0054670554081836`). Kort: `fy2-orbital`, `fy2-quantum-numbers`, `fy2-pauli`.
- Belägg och åtgärd: Skilj Bohrbana från orbital; motivering till högst två per orbital samt Schrödinger-/Solvayanknytningar kompletterade.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.

### JAFLA-FY2-005-001 – Egen inläsning och posterarbete
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort (verifiering återstår). Prioritet: P2 – didaktisk fördjupning.
- Källfil: `fy2/kapitel-5/grupparbete/index.html` (blob `df407e3e197aa22be1cad86dfe93be9ac6608a3c`). Kort: `fy2-astro-topics`, `fy2-astro-work`.
- Belägg och åtgärd: Förtydligat stöd för val av figur, symboler, källor och tvärgrupper, utan färdig redovisning åt eleverna.
- Rättelse: gemensamma commitreferenser ovan; inga ordinarie elevlektioner ändrade. Original och faktisk rendering ej fullständigt nyverifierade.


### JAFLA-FY2-TEKNIK-001 – Exakt MathML-källkontroll för JSON-renderade lektionsbilder
- Upptäckt: 2026-12-13. Status: Åtgärdad (ändring sparad, CI-verifiering återstår). Prioritet: P1 – källproveniens.
- Belägg: Jafla knowledge QA och publication sync på `10dd0473fbb33f8ef56fe904d309343e7e68bcbc` stoppade i build-catalog.mjs med "Non-exact math source fy2-coil-model". MathML finns i ett JSON-kodat HTML-fält i källan; råsträngsjämförelsen accepterade inte det exakt avkodade fragmentet.
- Rättelse: `8e6e3034fa7c175422ecdcdd18bca37cbb61349d` kontrollerar fortfarande pinnad blob och exakt MathML, men tolkar de fyra uttryckligen angivna Fy2-källornas JSON-array med JSON.parse utan eval. Exakt match i den avkodade lektionsbilden krävs; ett avsiktligt ändrat fragment måste underkännas. Ingen allmän normalisering eller avstängd källkontroll.
- Kontroll: samtliga 54 workedMath-fragment i de fyra berörda källorna jämförda direkt; noll avvikelser. Sex specifika talfacitsgränser kontrollerade och godkända. Full CI på aktuell revision återstår. Inga elevlektioner eller attester ändrade.


## Jafla – Ma5 fördjupning 2026-12-13

33 registrerade webblektioner, 186 befintliga kort, 157 fördjupade. Källkartor i knowledge.json: ma5Chapter1Backfill.deepening, ma5Chapter2Backfill.deepening, ma5Chapter34Backfill.deepening. Kunskapsrevisioner `4ad275116afbf49a00f5e0230d9593019a013d2d`, `706c29be76767279821312865f877dbf1fd3c1cb`, `ed3356d1f8d78ac9bec64e43d5fd42a24533802f`, `b76ce96ff4fe0f9139825ae5c9520a224c1826cb`. Regression `4718ff3c4e9219165e5312ae8d9bde122cbad068`. Inga elevlektioner, attester eller AI-anslutningar ändrade.

### JAFLA-MA5-001-001 – Tillräcklig placering är inte optimalitetsbevis
- Upptäckt: 2026-12-13. Status: Öppet källvillkor; kunskapskort avgränsat. Prioritet: P1.
- Källfil: `ma5/kapitel-1/ladprincipen/index.html` (blob `79c8e94f2b5940d5d6bb7f3d1ac0516f1eb628c0`), bildankare `geometri`. Kort: `ma5-komb-ladprincipen-geometri`.
- Belägg och åtgärd: Källans hörnplacering visar att 2 m räcker; den visar inte i sig att 2 m är globalt minsta sidlängd. Kortet skiljer tillräcklighet från optimalitet. Läraren behöver verifiera om frågan avser minsta möjliga sidlängd eller en tillräcklig placering. Ingen konkurrerande geometrisk metod introducerad.
- Rättelse: gemensamma kunskapsrevisioner ovan; original-PDF/filmer, faktisk rendering och aktuell CI ej slutverifierade.

### JAFLA-MA5-001-002 – NOKflex-kopplat festexempel
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort; CI återstår. Prioritet: P1.
- Källfil: `ma5/kapitel-1/kombinationer/index.html` (blob `e25fa894f0ed2f909fe3b228d66907538db6a089`), bildankare `fest`. Kort: `choose`.
- Belägg och åtgärd: Källan kopplar festexemplet till NOKflex 1159. Endast generell falluppdelning och komplementmetod bevaras; inget numeriskt facit. Kopplingen till 1159 föranleder konservativ spärr av både textfacit och MathML-facit. Allmän metod bevarad; kontrollera att kortet inte innehåller 540 eller 860728.
- Rättelse: gemensamma kunskapsrevisioner ovan; original-PDF/filmer, faktisk rendering och aktuell CI ej slutverifierade.

### JAFLA-MA5-004-001 – Ansättningstabellens giltighetsvillkor
- Upptäckt: 2026-12-13. Status: Öppet metodvillkor; kunskapskort avgränsat. Prioritet: P1.
- Källfil: `ma5/kapitel-4/inhomogena-forsta-ordningen/index.html` (blob `379597ea87a35e767763a21ef8212cdfe1bf7ec0`), bildankare `ansattning`. Kort: `ma5-analys-inhomogena-forsta-ordningen-ansattning`.
- Belägg och åtgärd: Ansättningstabellen har inget uttryckligt förfarande för överlapp med homogen lösning. Kortet anger att ansättningen måste verifieras; ej undervisade specialfall är inte införda. Ingen ny resonansmetod har införts. Vid misslyckad ansättning ska Jafla inte ge sken av att tabellen alltid fungerar. Originallektion och kursomfattning behöver kontrolleras av läraren.
- Rättelse: gemensamma kunskapsrevisioner ovan; original-PDF/filmer, faktisk rendering och aktuell CI ej slutverifierade.

### JAFLA-MA5-004-002 – Dubbelrotens utelämnade mellanled
- Upptäckt: 2026-12-13. Status: Åtgärdad i kunskapskort; originalgranskning återstår. Prioritet: P2.
- Källfil: `ma5/kapitel-4/homogena-andra-ordningen/index.html` (blob `6501a333d51eceff92268dbc52395ee6b2a4e318`), bildankare `ex2`. Kort: `ma5-analys-homogena-andra-ordningen-ex2`.
- Belägg och åtgärd: Källan anger y=u·e^(2x) och u=Cx+D utan utskriven mellanliggande derivering. Kortet kompletterar just den algebraiska kedjan. Utvecklad produktregel ger VL=e^(2x)u″, därefter u″=0 och u=Cx+D. Källans metod bevarad, algebraisk motivering härledd; regression kontrollerar VL=0.
- Rättelse: gemensamma kunskapsrevisioner ovan; original-PDF/filmer, faktisk rendering och aktuell CI ej slutverifierade.


## JAFLA-MA3C – källbunden fördjupningsrunda 2026-12-13

- Sparad i PR #551; ny CI-verifiering och original-/lärarattest kvarstår. 49/49 adresser, 180 kompletterade av 229 befintliga kort. Metodkedjor, härledningar, modell-/grafförklaringar och felsökningsstöd förtydligade. Ordinarie webblektioner oförändrade.
- Revisioner: `78979aa`, `c793be3`, `93137bf`, `74939c9`, `8d69330`, `6303597`; regression `660fdca`; utvalt exakt käll-MathML `576bb5f`.
- Källkarta, inte original-/renderingsattest:

| Lektion | Källblob | Ändrade kort |
| --- | --- | ---: |
| `mato1c/kapitel-1/introduktion/index.html` | `18909edc8239e098ee49828e54b0a224beea1a27` | 2 |
| `mato1c/kapitel-1/polynom-och-rakneregler/index.html` | `1f29021a91cf2b1b90156455f26ee79d91d7aee5` | 3 |
| `mato1c/kapitel-1/ekvationer/index.html` | `a32c053a4a893e6b4801842b7324ad218450e25a` | 4 |
| `mato1c/kapitel-1/ekvationer-och-faktorisering/index.html` | `f22c771b5c2bf8235c462a6cabc3893b8b941b97` | 3 |
| `mato1c/kapitel-1/absolutbelopp/index.html` | `0590f67137a6f7cad0f8a5b069e67da705715cc7` | 4 |
| `mato1c/kapitel-1/funktioner/index.html` | `743bf40fa1276414bb96b7e26d5375ce30079a69` | 3 |
| `mato1c/kapitel-1/polynomfunktioner/index.html` | `4311e1bee0644e0e6a88d6a8534032acad704746` | 4 |
| `mato1c/kapitel-1/rationella-uttryck/index.html` | `a1f8b6395488b88b6e0674b012c35bfea715a62e` | 3 |
| `mato1c/kapitel-1/forkorta-rationella-uttryck/index.html` | `9fd63932a6afbe1d83403dd0daeb43e0bd0de37a` | 4 |
| `mato1c/kapitel-1/ekvationer-och-rationella-uttryck/index.html` | `daae8823d114774188f6d8b4ad9c0f5f8cb12ec3` | 4 |
| `mato1c/kapitel-1/multiplicera-och-dividera-rationella-uttryck/index.html` | `fea3a68783de8daf89a3c64be87a28dc3bfe9db0` | 4 |
| `mato1c/kapitel-1/tangent-och-sekant/index.html` | `d333732c06b63c8269d5da8971493b1e14b0d866` | 3 |
| `mato1c/kapitel-1/gransvarde/index.html` | `eeb37d9642788b6c7fdb2d36e1fdfee14fbdc730` | 3 |
| `mato1c/kapitel-1/kontinuerliga-funktioner/index.html` | `db956f8e98a148ef68ac0b2eeb8edfcf0ee6b512` | 2 |
| `mato1c/kapitel-2/andringskvoter/index.html` | `8eb19d6b5563d0ddff093ccdcf49c72e55bb1e12` | 4 |
| `mato1c/kapitel-2/begreppet-derivata/index.html` | `9668b42e39266d43679f5ccd9631118a1ec1ed81` | 4 |
| `mato1c/kapitel-2/numerisk-derivering/index.html` | `56f77743612a38700e9753db12efc6deeff106ad` | 3 |
| `mato1c/kapitel-2/derivatans-definition/index.html` | `a85e082dcf4766e9d27284a379eef9216ee39028` | 3 |
| `mato1c/kapitel-2/deriveringsregler/index.html` | `2ab7c88a7b2ba492b619a07a8dfb23383f2039a1` | 5 |
| `mato1c/kapitel-2/mer-om-polynom/index.html` | `2160847f870d52c0695326368c528429340f1d11` | 5 |
| `mato1c/kapitel-2/potensfunktioner/index.html` | `c40c3ebecb9e95b171508a07c4ae83c48a10e7fb` | 4 |
| `mato1c/kapitel-2/tangenter-och-derivata/index.html` | `bdab6ebb483064e01a5244bbe6d7ccee7b1439ac` | 3 |
| `mato1c/kapitel-2/exponentialfunktioner-och-logaritmer/index.html` | `138d978c4a40502629c11dde6d0f8c6b80054575` | 6 |
| `mato1c/kapitel-2/tillampningar/index.html` | `9386604e54f0a5b40cd303819559881ea819d6ca` | 2 |
| `mato1c/kapitel-3/vaxande-och-avtagande/index.html` | `804ea726ad7af15054854d25dde8c06a1f302e88` | 2 |
| `mato1c/kapitel-3/extrempunkter-och-terrasspunkter/index.html` | `300c4fc10848d6796d476b94400fcf79440879d9` | 2 |
| `mato1c/kapitel-3/andraderivatan/index.html` | `30a7f53f84121288701d4726080d3ba5e89a4b32` | 2 |
| `mato1c/kapitel-3/andraderivatans-roll-for-grafen/index.html` | `f1a72b199b4f1606199413e2295b190166ca11e1` | 3 |
| `mato1c/kapitel-3/funktionens-graf-och-derivatornas-grafer/index.html` | `b5460fc75acfb84cf92fee9969eb40ffe7abd873` | 3 |
| `mato1c/kapitel-3/storsta-och-minsta-varde/index.html` | `f2b7cad64c1d46e0eba4bfa5b347695a74737028` | 1 |
| `mato1c/kapitel-3/extremvardesproblem-polynomfunktioner/index.html` | `777735b372dd4039f09bdb169d92102b50436f15` | 1 |
| `mato1c/kapitel-3/modellering-och-fler-extremvardesproblem/index.html` | `4862ff70161f45f532a61912de9623a51373e9eb` | 2 |
| `mato1c/kapitel-3/blandade-problem/index.html` | `6327ede712a2210e5aa0ffe2b13b181f14a2f1d9` | 2 |
| `mato1c/kapitel-3/deriverbarhet/index.html` | `c9e181c13dd9b140424df05da94a31e07a3ea8d7` | 3 |
| `mato1c/kapitel-3/primitiva-funktioner/index.html` | `0d57019445abc4612fe641717d7ce26ff578beca` | 8 |
| `mato1c/kapitel-3/primitiva-funktioner-med-villkor/index.html` | `9508c73fc145ba7978377fa4c210c7dfa5731327` | 4 |
| `mato1c/kapitel-3/integraler-och-area/index.html` | `2b050835b8b39098bd6c2160c8b0d2bf53cbdaf7` | 8 |
| `mato1c/kapitel-3/integralberakning-med-primitiv-funktion/index.html` | `e07a1fca2ff9c7dc6a3350f0f955dd3970ae2e13` | 4 |
| `mato1c/kapitel-3/mer-om-integraler/index.html` | `de81a3ab2b84813db941f97f2bac9932df29c188` | 8 |
| `mato1c/kapitel-3/tillampningar-av-integraler/index.html` | `725f83b495f4340011ee8b60bc0aae127926c572` | 12 |
| `mato1c/kapitel-4/ratvinkliga-trianglar/index.html` | `443f29c650a6c7303571038af454e20ef7e4c02c` | 4 |
| `mato1c/kapitel-4/exakta-trigonometriska-varden/index.html` | `b33acc01801815770804eac5243e6bd6d3f72755` | 3 |
| `mato1c/kapitel-4/enhetscirkeln/index.html` | `a370a67fcf693f401acdbcb5fbca489fc7194496` | 4 |
| `mato1c/kapitel-4/trigonometriska-ekvationer/index.html` | `6428c6338a8f2c75ba9bbdfad602ede54a333253` | 3 |
| `mato1c/kapitel-4/areasatsen/index.html` | `a6b215b2ac23237a866f3cc001bd74a30495ac5b` | 3 |
| `mato1c/kapitel-4/sinussatsen/index.html` | `6a5591aca1b2cbce4e677509faedb8e404069e14` | 2 |
| `mato1c/kapitel-4/sinussatsens-tva-fall/index.html` | `5e9417713adcfdbc7fbfebef11515f4facb16739` | 3 |
| `mato1c/kapitel-4/cosinussatsen/index.html` | `5a8d657313143854b1e4b71ea2dc3db2d5ecc207` | 5 |
| `mato1c/kapitel-4/tillampningar-och-problemlosning/index.html` | `648a6e5590a2eebfe5c06083c1c453fadc9e6d39` | 3 |

### JAFLA-MA3C-003-001 – Självständiga lösningar i tidigare kunskapskort
- Status: åtgärdad för identifierade kort; full CI återstår. P1.
- Metodstöd utan talfacit i `primitive-practice`, `integral-practice-chain`, `integral-two-curves-practice`, `signed-integral-extra`, `integral-vatten`; borttagna lösningsfält i `integral-bokarbete`. `ma3c-extrema-funktionens-graf-och-derivatornas-grafer-from-derivative` och `ma3c-extrema-blandade-problem-parameter` ersatta med symbolisk vägledning. Regression kontrollerar identifierade gränser.

### JAFLA-MA3C-003-002 – Bokens fullständiga nivåer
- Status: öppen bokkontroll. P1.
- Växande/avtagande, extrem-/terrasspunkter och andraderivatan: webbkällans uppgiftsurval/spår ger inte säkert samtliga uppgifter på hela nivåerna. Kravet på minst två hela nivåer bevarat; inga gissade nummer. Aktuell bok krävs för slutkontroll.

### JAFLA-MA3C-TEKNIK-001 – Återstående formel- och originalgranskning
- Status: öppen verifieringsgrind. 84 exakta käll-MathML-fragment före deduplicering i nio kort i kapitel 1–2. Andra nya mellanled huvudsakligen i textform. Originalfilmer/PDF, bok, mobil läsbarhet och interaktiva tillstånd inte fullständigt omgranskade. Ingen automatisk attest, merge eller elevlansering.


## Samordnad teknisk fellogg för Jafla 2.0
Tidigare granskningar och verifieringshistorik från server-/figurutkast bevarade; status i varje post är historisk tills omtest på samlad revision. Inga stängningar här.

### JAFLA-TECH-001 – Definitionsmängd vid symbolisk förenkling
- Upptäckt: 2026-12-13; alla fem kurser, teknisk lärarpilot (särskilt Ma3c integraler).
- Status: Serverpilotens rättelse tekniskt verifierad i CI; öppen i den tidigare lokala SymPy-piloten. Prioritet: P1 inför elevlansering.
- Källfil: `jafla/rosttest/engine.py` (blob `0d3b63e5ece9c36693e08238c6fd33fcfbe62f27`), parse/read och compute/integral.
- Belägg: AST-utvärderingen förenklar t/t till 1 före continuous_domain. Den ursprungliga definitionsluckan vid t=0 kan därmed försvinna.
- Konsekvens: kontinuitetsvillkoret för den undervisade tillämpningen av fundamentalsatsen kan felaktigt framstå som kontrollerat. Symbolisk residualkontroll intygar inte heller fullständig definitionsmängd.
- Åtgärd i PR #554: separat serveradapter begränsar integralgranskning till en syntaktiskt säker kontinuerlig delmängd (polynomoperationer, sin/cos/exp, icke-noll konstanta nämnare); t/t och andra ej verifierbara integrander avvisas före förenkling. Inga ordinarie lektioner eller metoder ändrade.
- Kontroll: regression för t/t över [-1,1], singularitet, godtagna integrander och tydligt avgränsad residualkontroll. CI PASS 34 SymPy-kontroller (körning 49122945067, kodcommit 9c13ee9096af8c9fe51a116d5ac68073e7e5c5ba). Den lokala webbmotorens motsvarande begränsning behöver fortfarande åtgärdas och webbläsartestas.


### JAFLA-TECH-002 – Beräkningspåstående och svarstext kan skilja sig
- Upptäckt: 2026-12-13; alla fem kurser, serverpilot.
- Status: Delrättelse implementerad för uttryckligt bundna syntetiska kontrollproblem; CI och generell bindning av fri elevfråga återstår. Prioritet: P1 inför elevlansering.
- Källfil: `.github/jafla-server/simulated-pipeline.mjs`, valfri calculation-kontroll, PR #554.
- Belägg: syntetiskt test där en korrekt strukturerad acceleration (2 m/s²) åtföljs av felaktig svarstext (99 m/s²). Beräkningskontrollen avser endast det strukturerade påståendet.
- Konsekvens: en lyckad SymPy-delkontroll får inte framställas som godkänt AI-svar, verifierad metod, enhet eller fysikmodell.
- Åtgärd: separat kontrollstatus med uttrycklig omfattning; vid fel eller utebliven föreslagen kontroll lämnas inget beräkningsverifierat svar. Före elevlansering krävs starkare bindning till faktiskt problem och renderade räkneled, samt pedagogiska och ämnesmässiga modelltester. Inga lärarattester.

- Delrättelse 2026-12-13: obundna påståenden och fria modellsvar vid en bunden kontroll avvisas. Den nya calculationBindings-grinden jämför exakt oberoende tillhandahållen fråga, kurs, lektionsposition och indata; endast motorberäknade kontrollrader kan visas med match-status i ett separat calculation-check-utfall. Regression för 99 m/s² trots korrekt lösryckt påstående, annan massa, ändrad fråga/position, saknad claim samt sju explicit bundna syntetiska operationer. Ingen verifiering av fri AI-text, full lösningskedja, fysikmodell, villkor eller metod. Fortsatt blockerare för elevlansering; generell bindning/återkoppling och faktisk modelltest återstår.


### JAFLA-TECH-003 – Test av lärarpanelens Host-kontroll
- Upptäckt: 2026-12-13; alla fem kurser, lokal syntetisk lärarpanel, PR #554.
- Status: Verifierad lokal regression, extern åtkomst inte godkänd. Prioritet: P1 inför extern åtkomst.
- Källfil: `.github/jafla-server/test-usage-panel.mjs`, första versionens commit 8a83033b52a3029e4c67affb21de500f8cde6732; CI 49131861432.
- Belägg: första CI-körningen underkände Host-rebinding-testet med fetch; kontrollera att testklienten verkligen skickar avvikande Host, inte normaliserar värdet. Ingen slutsats om verklig sårbarhet utan denna kontroll.
- Åtgärd: skicka explicit avvikande Host med node:http i regressionen (commit e5249e107c398b43fa05a327770fd81bb729a13b); behåll serverns strikta loopback-/Host-grind. Bekräftat 403 med avvikande Host i CI 49131942184, offline-policy PASS 36 statistik-/panelkontroller. Panelen är inte avsedd för extern åtkomst.
- Ingen elevdata eller publicering.


### JAFLA-TECH-004 – Driftformulär i riktiga webbläsare
- Upptäckt: 2026-12-13; alla fem kurser, lokal syntetisk livepanel, PR #554.
- Status: Åtgärdad (ändring sparad, slutkontroll återstår). Prioritet: P1 inför drift.
- Källfil: `.github/jafla-server/usage-panel.mjs`, commit ea70455c91a2c0c895f31da6dc28620ffdb4ed0c, samt `test-panel-browser.mjs`; CI 49133776736.
- Belägg: lokal HTTP-regression passerade, men Chromium i 390 och 1280 px underkände återgång från verklig POST till vald period med startat modelljobb. Misstänkt orsak är Referrer-Policy no-referrer (kan ge Origin: null vid formulär-POST) eller otillräcklig väntan på navigation i testet.
- Åtgärd: same-origin referrer-policy endast i livepanel, oförändrade exakta Origin- och CSRF-grindar; browserregression verifierar verklig POST 303 och navigering tillbaka till vald period. Kodcommit 384a286c5707513458d94c48a2f3d52a5ebf83ee och testcommit d6b1b5526a84fd89f6620d4de731df84cbb67ddd. Verifiera i Chromium och WebKit på mobil/dator.
- Ingen elevdata eller publicering.


### JAFLA-TECH-005 – Lektionsavgränsning saknas i metodhämtningen
- Upptäckt: 2026-12-13; alla fem kurser, serverpilot. Prioritet: P1 inför elevpilot.
- Status: Rättelse implementerad, CI och verklig modellkontroll återstår.
- Belägg: pilot-gate.mjs tog enbart course och question, och verified-library.mjs rangordnade hela kursens godkända kort. En metod från en annan lektion kan därför följa med, även om kursen är rätt (jfr dokumenterad konflikt om elektronens handregel i Fy2).
- Åtgärd: exakt lektionsadress krävs i versionsverifierat biblioteksläge; dubbel filtrering före rangordning och före reservation, ingen fallback, separat lektions- och elevdata i HTTP-anropet. Systeminstruktion kräver tillämplig källmetod och avstående vid otillräckligt eller motstridigt metodunderlag. Syntetiskt HTTP-test täcker faktisk transport, fel kurs/lektion/ankare och ogodkända kort. Ingen attestation eller elevåtkomst. Semantisk metodgranskning, stöd för godkända förkunskapsrelationer och originalgranskning kvarstår.


### JAFLA-TECH-006 – Verifierat bibliotek och lokal modelltransport var inte sammanbundna
- Upptäckt: 2026-12-13; alla fem kurser, serverpilot. Prioritet: P1.
- Status: Intern brygga implementerad, CI och riktig modellprovning återstår.
- Belägg: verified-library.mjs skapade godkännandegate medan local-benchmark.mjs använde separat syntetiskt bibliotek. Inget gemensamt anrop med den faktiska versionsverifierade kravspecifikationen och biblioteket.
- Åtgärd: createVerifiedLocalPilot återanvänder kontrollerad checkout, godkännandegate, verklig pedagogisk kravspecifikation, svarspipeline och lokal transport. Null approvals blockerar innan nätanrop. Syntetiska testkort förblir separata, ingen lärarattest. Fortfarande ingen elevserver, verklig autentisering, SymPy-svarskoppling eller modellkörning.
- Kvarvarande sökbegränsning: ren symbolfråga utan matchande ord kan avvisas trots rätt lektion; verifierad metod-/lektionsbildskontext behöver införas, ingen gissad standardmetod.


### JAFLA-TECH-007 – Symbolfråga utan sökord saknar kontext
- Upptäckt: 2026-12-13; alla fem kurser, serverpilot. Prioritet: P1.
- Status: Delrättelse implementerad, CI återstår.
- Åtgärd: exakt valfri källposition i lektionsadressen hämtar samtliga godkända kort där (max fyra, inga tysta storleksbortfall), utan att lita på klientstyrda godkännanden. Regression kontrollerar faktiskt HTTP-anrop, felaktig position, andra bilders kort, ogodkända kort och storleksgrind. Ingen fallback eller ny metod. 681 av 1132 kort i #551 saknar ankarlänk; fullständig metod- och källgranskning samt navigationsintegration återstår.


### JAFLA-TECH-008 – Bildavläsning och rättningskedja var inte sammanbundna
- Upptäckt: 2026-12-13; syntetisk serverpilot. Prioritet: P1.
- Status: Intern integration och regression implementerade; CI och faktisk modelltest återstår.
- Åtgärd: återanvänd sanering, lokal multimodal transport och versionsbunden granskning. Bekräftade rader skickas separat till befintlig källgrind, aldrig originalfoto eller internt ID. Osäkerhet, ogiltig output, övertrassering och uteblivet godkännande blockerar. En seriell kö i verifierat bildläge; inget publikt gränssnitt, inga riktiga elevdata. Testar syntetisk PNG och HTTP-mock; #553:s 15 bildfall och faktisk oMLX-modell återstår.


### JAFLA-TECH-009 – Kontextreservation kontrollerades inte före textgenerering
- Upptäckt: 2026-12-13 efter installationsöverlämning; prioritet P1.
- Status: Delrättelse kodimplementerad, CI och riktig oMLX-körning återstår.
- Åtgärd: operatörsvalt oMLX-kontexttak, verklig tokenizerförhandskontroll för text inklusive utdatareservation, ingen tyst förkortning, efterkontroll av rapporterad användning. Off/On kan provas med samma kontext. Versionens tokenizer avvisar bilddelar; exakt multimodal förhandskontroll saknas. Ingen elevgodkänd drift.


### JAFLA-TECH-010 – Verkligt M3-prov: motstridigt check-only-format
- Rapport 2026-12-14: PR #554 kommentar 7694601317, exakt math-check-free-text-not-allowed före verifier.
- Åtgärd: separat en-fältskontrakt med oMLX strict json_schema, serverbundna givna värden, inga fria svar. Rå modellutdata ej observerade. CI och omprov på verklig modell krävs; inte stängt som verkligt driftfel ännu.



## JAFLA-FIG-001 – figurläsbarhet i första 2.0-pilot
- Upptäckt 2026-12-15; alla kurser, teknisk syntetisk pilot, inte en ordinarie lektion. `jafla/figurer/engine.mjs` vid c2332add976e2b2eead9d1598e14247522f34e6a, Chromium 390-artefakt från körning 49481004006. Faktisk visuell inspektion: integralgränser a/b ligger för nära axelns ticktal, kraftpilar är små i förhållande till tom yta. P2. Konsekvens: risk för svårlästa givna storheter. Åtgärd i 70648b0c589518d8084b331baa4757b6985a943c: separat höjdyta för a/b med värden, större pilar/etiketter och separerad accelerationsriktning. Browserregression för gränsetiketter tillagd. Status: delverifierad i utkast – CI 49481457243, 9/9, och renderade parameter-4-vyer Chromium/WebKit 390 samt Chromium 1920 granskade; separata a/b-etiketter fungerar i dessa fall. Ny layoutrevision kräver slutomtest.


## JAFLA-FIG-002 – teckenkonvention i första 2.0-pilot
- Upptäckt 2026-12-15; Fy1 Newtons andra lag, syntetisk figurmotor, `jafla/figurer/engine.mjs` vid c2332add976e2b2eead9d1598e14247522f34e6a. P1 metodtrohet: resultanten och accelerationen längs vald positiv axel kunde återges som positiva belopp efter negativt tecken i föregående led. Newtonreferensen använder tecken i samma linje. Åtgärd i 70648b0c589518d8084b331baa4757b6985a943c: konsekvent tecken för F_res och a längs vald axel, separat positivt belopp i tekniskt resultat, explicit riktning; vinkelräta krafter fortsatt med Pythagoras. Regression för negativ horisontell/vertikal, noll och vinkelrät tillagd. Status: delverifierad i utkast – CI 49481457243 grönt inklusive regressionerna för tecken. Ämnesgranskning och kontroll av fler figurfall återstår, inget elevgodkännande.


## JAFLA-FIG-003 – upprepad figur vid varje lösningssteg
- Upptäckt 2026-12-15 i renderade Chromium/WebKit 390- och Chromium 1920-vyer (CI 49481457243). P2: tre liknande figurer tar uppmärksamhet och skärmyta från sammanhängande matematik. Åtgärd e5e90216 och d7414682: en uppdaterad figur, tidigare led kvar i DOM, tunna avdelare mellan matematiksteg. Regression 0f212f95. Status: åtgärdad i utkast; ny browser-CI och renderad kontroll återstår.


## JAFLA-FIG-004 – exakta heltal och nollresultant
- Upptäckt 2026-12-15 vid källgranskning av `figurer/engine.mjs`. P1: fem signifikanta siffror kan avrunda exakt radikand, t.ex. 999² + 998² = 1994005; P2: nollresultantens steg 1 hänvisade till frånvarande pil. Åtgärd f5a99783, regression 4304c422: exakta heltal bevaras, rätt bildtext vid noll. Status: åtgärdad i utkast, omtest krävs.


## JAFLA-FIG-005 – onödigt tomrum i horisontell kraftfigur
- Upptäckt 2026-12-15 genom faktisk WebKit 1280-rendering av lokala lärarprototypen (CI 49491810721, artefakt 16856457344; #567 45c3d02e84aa5885ae822572954571505294f03a), även mobilfigur 16855968795. P2. Horisontell figur reserverar höjd för vertikala pilar och lämnar stort tomrum mellan kraftfigur och givna/resultat. Föreslagen åtgärd: anpassad geometri och kompakt värdeplacering, med faktisk kontroll av samtliga orienteringar, etiketter och mobil/dator; bevara proportioner och teckenkonvention. Status: öppen. Ingen ny elevgodkänd version.


## JAFLA-TECH-011 – Följdfrågor saknade tidigare dialogkontext
- Upptäckt 2026-12-15: elevvyn har eget frågefält, men serverns `api/answer` tog enbart aktuell fråga, kurs, lektion och bild. P2 för syntetisk pilot; risk att en följdfråga blir obegriplig eller besvaras med fel metod. Åtgärd i 385fb80fc39ed8d74ae5419c81b0fa0ef7b6c99d: kortlivad intern frågekontext med enbart exakt samma bild, engångstoken, ny godkännandekontroll, bevarad budget-/kontextgrind och separat avgränsning av bunden SymPy-kontroll. Ingen elevtrafik eller ändrad pedagogisk norm. Regressioner för återanvändning, förfalskning, källbrist, kontextgräns, utgångstid och avstående. Status: åtgärdad i utkast, CI och verklig modellkontroll återstår.


## JAFLA-TECH-012 – Testfel i figurfrågans första integration
- CI 49507349817, jobb 152412830537, revision a485aa66: den utökade tjänstregressionen kunde inte starta på grund av två lokala variabler med namnet token i samma block (SyntaxError). Övriga befintliga offlinekontroller före detta steg passerade; Chromium 390-lärarwebbtestet passerade. Åtgärd: särskilt namn för figurtoken och synkroniserad knappaktivering vid återstående statusuppdatering. Omtest krävs på senaste revision. Ingen elevpublicering.


## JAFLA-TECH-013 – Felaktigt ankare i elevförhandsvisningens byggare
- CI 49507610026, fyra browserjobb underkända på samma Source insertion point changed för followup-elementet. Faktiskt versionslåst original använder class före id. Åtgärdat mot originalets exakta HTML, inte genom att slopa källversionsgrinden. Status: omtest krävs. Ingen ny elevpublicering.


### JAFLA-FIG-DECIMAL-20261215 – reglageprecision och mobilöverbredd i figurpilot
- Upptäckt 2026-12-15. P2. Status: Åtgärdad (ändring sparad, kontroll återstår). Gemensam Jafla 2.0-figurpilot, `jafla/figurer`, head 43a41da009e4aaa954b99576063d50efe0d216a3.
- Belägg: 49536011996, jobb 152512359561, WebKit 390; sidans scrollWidth större än clientWidth + 1 i halveringstidsmodell vid rad 102 i QA. Exakt överbrett element ej isolerat. Separat lärarvisad chattillustration hade x = −0,7999999999999998 i stället för −0,8; inte bevis för samma fel i repo.
- Åtgärd: begränsa MathML:s omslutande block utan klippning, dela långa räkneled vid ≈ med alla uttryck kvar, heltalsindexerad decimalgrid och svensk visning i ny generell graf. Ny browserregression. Omtest och visuell kontroll krävs före stängning. Ingen elevpublicering.


### JAFLA-SEC-20261215-01 – ingen fleranvändarisolering i befintlig lärarpilot
- Upptäckt 2026-12-15, P1 inför elevdrift, status Öppen (verifierat). Bas a6da7324fc77c3e881a05e4963820e8e2f969a39: dialogue-context.mjs knyter token till kurs/lektion/bild, inte elevsession; teacher-service.mjs använder en lokal lärarbehörighet, bildgranskning en aktiv granskning. Ingen elevåtkomst aktiv, alltså inte påstående om konstaterad elevläcka.
- Åtgärd: ny avstängd fristående access-komponent med slumpkod, sessionsägarskap för resurs-handle, rotation och gränser; offline regressioner. Riktig HTTP/session/kö/dialog/bild/figur/admin-routing, rensning och faktiska fleranvändar-/nätverksprov återstår. Dokumenterat i ACCESS-SECURITY.md; STOPP för elevdrift.

### JAFLA-SEC-20261215-02 – faktisk Mac-isolering, promptcache och gallring ej verifierade
- Upptäckt 2026-12-15, P1 inför elevdrift, status Utreds. Bas a6da7324fc77c3e881a05e4963820e8e2f969a39: local-provider.mjs loopback, usage-store.mjs syntetiskt aggregat, sympy-adapter.mjs allowlist och timeout. Inga belägg för isolerat macOS-konto, skrivskyddat källbibliotek, oMLX-cache/loggar, swap/backup eller genomförd GDPR/AI-förordningsbedömning. Ingen skarp elevtrafik. Åtgärd och tester specificerade i ACCESS-SECURITY.md. STOPP tills verifierat och godkänt.


### JAFLA-PREVIEW-20261215-02 – uttrycksmotorns import i klassiskt skript
- Upptäckt 2026-12-15. P2. Status Åtgärdad (omtest återstår). Bas ac9c6fae246ddde81945b2cfd49d4e8983008b24, student preview QA 49554674776, alla fyra jobb underkända; genererad HTML men kontextbild 5 saknas. Inspektion visar att byggaren bäddar in engine.mjs som klassiskt skript och endast tar bort export för figure; ny statisk import av expression.mjs kvarstår. Åtgärd: versionsbunden inbäddning av exakt hjälpmotor, tar bort kända import/export och avvisar obundlade moduldeklarationer. Inga originallektioner ändrade. Ny browser-QA krävs.


### JAFLA-CHAT-GRAPH-20261215 – yttre routning för reglagemoduler
P2, åtgärd sparad/omtest krävs. d56895ea, run 49574163099, Chromium 390 jobb 152647503828: väntan på reglage timeout. teacher-service hade två specifika modulvägar, usage-panel släppte inte igenom dem. Lägg till exakt dessa två vägar efter samma lokala autentisering; inga fria filvägar. Browser-QA verifierar modulernas HTTP-status, typ och avvisad annan modul innan reglaget testas.


### JAFLA-CI-20261215 – orelaterad Microsoft-paketkälla stoppar browserinstallation
Teknisk testinfrastruktur, P2, åtgärd sparad/omtest krävs. Bas 3c48d0aa, teacher pilot 49574997300 jobb 152650494087 (WebKit 1280) och knowledge 49574997372 jobb 152650494740 (Chromium 1280): HTTP 403 från packages.microsoft.com/ubuntu/24.04/prod, apt exit 100 före innehållstest. Tre omförsök räckte inte. Gemensamt CI-skript använder pinnad Playwright, isolerar endast separat verifierad orelaterad Microsoft-prod-källa på tillfällig Ubuntu-runner, återställer vid exit. Inga apt-signaturkontroller avstängda, inga ändringar på Mac eller skol-PC, alla innehållstester kvarstår. Ny komplett CI krävs.

### JAFLA-CHAT-20261215 – Qwens svar avvisas i femkursprov på Mac

Revision `09c015c`. Fy1 stoppades före inferens av 6 158 prompttoken plus 2 048 reserverade utdata mot gränsen 8 192. Fy2, Ma3c och Ma4 avvisades därefter vid valideringen. Syntetiskt omprov visade storhetsetiketter eller funktionsnotation i uttryckskontroller, för många ekvationer i ett steg samt en figur utan versionsfält. En tydligare instruktion och ett strikt svarsschema gav fem av fem faktiska svar i omprov på `b80d866`. Den ordinarie servervalideringen är kvar. Inga verktygsomgångar eller verifierade ekvationer i femkursbatchen. Separat derivataomprov bekräftade SymPy-kontrollen efter svaret. Fullständig matematikvisning och verktygsstyrning är fortfarande öppna i J2-03/05/06. Se [M3-testprotokollet](../.github/jafla-server/M3-TESTRESULTAT-20261215.md).
