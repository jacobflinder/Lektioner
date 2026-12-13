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

## Stängda fynd

Inga av ovanstående fynd är stängda.
