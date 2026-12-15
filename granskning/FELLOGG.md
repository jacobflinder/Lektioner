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
