## Arbetsrutin
- Registrera fyndet direkt, innan granskningen går vidare. Sök efter tidigare poster och komplettera dem i stället för att dubblera.
- Spara stabilt ID, upptäcktsdatum, kurs, kapitel, lektion, exakt bild/position, källfil och version, belägg, konsekvens, föreslagen åtgärd, prioritet och status. Ange om felet finns i originalet, webblektionen, Jaflas kort eller extraktionen.
- Skilj verifierade fel från misstänkta brister och metodkonflikter. Gissa inte en rättelse när källorna är oklara. För aldrig in provuppgifter, bedömningsfacit, elevdata eller skyddade uppgiftstexter i felloggen.
- Status: Öppen (verifierat), Utreds (ej verifierat), Åtgärdad (ändring sparad, kontroll återstår), Verifierad och stängd (rättelse kontrollerad i relevant renderad vy och, vid publicering, på publicerad adress). Behåll historiken och länka rättelse-PR/commit samt kontrollbelägg.
- Prioritet P1: ämnesfel, centrala metodavvikelser, säkerhets-/sekretessrisker; P2: didaktiska eller funktionella brister; P3: mindre typografi/layout. Vid allvarlig avvikelse gäller befintlig STOPP-regel. Felaktiga/obekräftade kort får inte godkännas för AI. En loggpost ersätter inte rättelse före ny publicering när publiceringskraven kräver det.
- Använd samma gemensamma logg för Fy1, Fy2, Ma3c, Ma4 och Ma5. Vid ny granskning läs öppna poster och komplettera dem. Radera inte stängda poster.

## Öppna fynd

### J17-FY1-01 – Tal med tusentalsmellanrum och rotuttryck
2026-12-31 · P2 · Öppen (verifierat). Fy1 kapitel 2, SI-systemet bild 8 och gemensam inmatning i Densitet. Webbstöd fy1/kapitel-2/kursstart-jafla.js, 44978e985f9915a75f4976ff41e1b9a5b7807d62, readCalculation. 1 000 och √(4) ger NaN. Eleven kan inte återanvända visat tusentalsskrivsätt. Inför delad tolkning och prov enligt J17-04. Rotstöd är ett utökat krav.

### J17-FY1-02 – Ny uppgift upprepar samma omvandling
2026-12-31 · P2 · Öppen (verifierat). Fy1 kapitel 2, Densitet bild 5, webbstöd fy1/kapitel-2/kursstart-jafla.js, 44978e985f9915a75f4976ff41e1b9a5b7807d62, practiceSpec(4, round). Fyra på varandra följande anrop ger samma fråga om 2,7 g/cm³. Ny självständig kontroll uteblir. Variera mätetalen och kontrollera facit och enhet enligt J17-06.

### FY1-KURSSTART-001 – Svårtolkad volymmodell och densitetsgraf
- Upptäckt 2026-12-30 i Astras granskning av SI-systemet bild 8 och Densitet bild 8. Prioritet P2. Källfiler: kapitel-2/si-systemet/si-systemet.js och kapitel-2/densitet/densitet.js. Se PR #645.
- Belägg: rutnätet visar kubens utsida men inte lager inuti; grafens enpunktsmodell gjorde ändringskvoten svår att följa. Sol lade till expanderbar lagermodell, referenspunkt, lutningstriangel och jämförelselinje.
- CI visade att extra lager på projektor kunde hamna utanför skärmen. Lagervisningen gjordes frivilligt expanderbar. Ursprunglig modell och omvandlingskedja kvar.
- Status: Åtgärdad, ny browserkontroll och Lunas bildgranskning återstår.

### FY1-KURSSTART-002 – Begreppssökning och visuellt stöd behöver kompletteras
- Upptäckt 2026-12-30, båda kursstartlektionerna. Prioritet P2. PR #645. Kunskapskort fanns men lektionsspecifikt elevstöd behövde utökas.
- Rättelse: gemensam begreppssökning med aktuella bildankare, egna frågor och exempel, markeringar, steg, positiv avatar och skyddade kontrollbilder. Befintlig källbunden panel bevarad. CI-testets roll ändrades från searchbox till faktisk combobox via fält-ID. Källmanifest och kunskapssynk uppdaterade.
- Status: Åtgärdad, ny browserkontroll och Lunas granskning återstår.


### FY1-AK1-START-001 – SI-systemet pekade på obelagd föregångare
- Upptäckt 2026-12-22 vid källkontroll av första Fy1 Åk1-passet i vårpaketet. Prioritet P2. Källor: `fy1/planering/index.html` v. 3–4 och `gemensamt/start-brygga-vt.js`.
- Belägg: planeringen anger bara ”Fortfarande ht” före SI-systemet och namnger ingen lektion ”Fysikens mätstorheter”. Bryggan påstod ändå att detta var föregående lektion.
- Rättelse: markerat SI-systemet som första pass utan namngiven föregångare. Den synliga frågan aktiverar tidigare mätkunskaper; den dolda återblicken kopplar storhet, mätetal och enhet. Jafla-kort och granskningspost uppdaterade.
- Status: Åtgärdad; Chromium/WebKit-rendering och CI-omtest återstår.

### FY1-AK1-LAB-001 – minilabbet ändrade ”minst fyra” till ”fyra”
- Upptäckt 2026-12-22 vid källjämförelse av Fy1 Åk1, ”Konsten att lösa uppgifter – storheter och enheter”. Prioritet P2. Källor: originaltranskription/PDF 29 augusti 2022, `granskning/fy1-storheter-och-enheter-gy25.md` och `fy1/kapitel-2/storheter-och-enheter/storheter-och-enheter.js`.
- Belägg: originalets minilabb ber eleverna mäta minst fyra SI-storheter och välja vad samt instrument. Läraren pekar ut längd, tid, massa och temperatur som de praktiska exemplen och säger att ström, substansmängd och ljusstyrka är svårare att mäta i klassrummet. Webblektionen angav fyra och presenterade fyra mätuppställningar utan att markera dem som exempel.
- Rättelse: mål och instruktion anger nu minst fyra SI-storheter. De fyra illustrerade uppställningarna är exempel; elever väljer SI-storheter och instrument, och sidan bevarar originalets förbehåll om de tre svårare storheterna. Jaflas mätkort och sidgranskningen uppdateras.
- Status: Rättad i PR-grenen; automatiskt browserprov och visuell kontroll av den ändrade bilden väntar.

### JAFLA-V4-SOURCE-HASH-001 – CSS-bunden källhash lästes från JavaScript
- Upptäckt 2026-12-22 vid kontroll av `jafla/vecka4/live-source-versions.json` i PR #615. Prioritet P2. Källfil: `jafla/vecka4/build-live-source-versions.mjs`.
- Belägg: byggaren lade till `start-brygga-vt.css` och `start-brygga-ht.css` i respektive manifest men beräknade hash från JavaScript-filen. Därför fick CSS samma hash som `.js` trots olika bytes. `--check` godkände felet eftersom den återanvände samma felaktiga generatorlogik.
- Rättelse: hashberäkningen använder CSS-filens egen sökväg; manifestet har byggts om med CSS-bytenas faktiska SHA-256. En separat regressionstest jämför bindningarna mot CSS-filerna.
- Status: Kod, manifest och lokal källkontroll är rättade. CI, Chromium/WebKit och publicerad källkontroll återstår.

### FY2-004-201 – Fotoelektrisk effekt: avrundning döljer tröskelvillkoret
- Upptäckt 2026-12-17, bild 7, modellkod blob `124244c778047a811077ba2cb1af58c6fe892a57`, PR #536. P2. Vid 621 nm visades den motsägande avrundade jämförelsen 2,00 eV < 2,0 eV trots att modellen ger 1,9968 eV. Vid 619 nm doldes den positiva rörelseenergin. Rättelse: tre decimaler nära tröskeln, explicit likhetsfall 620 nm, befintlig figur och modell bevarade. Modellkoden har körts för samtliga 451 heltalsvärden med simulerad DOM; nya faktiska webbläsarkontroller för 619–621 nm tillagda. Status: Åtgärdad (rendering, webbläsare och livekontroll återstår).

- Komplettering i PR #536: energibalansbildens återkoppling preciseras, den sparade modellrättelsen får en exakt separat ändringsjournal, och historiska fokusregressioner återaktiveras före merge. Nya oberoende webbläsarprov för Wien, fotoeffekt och Compton. Omtest återstår.

### MA4-001-201 – Additionsformler: instabil bevispanel och otydlig vinkelmotivering
- Upptäckt 2026-12-17, bild 1 och bevisbild, PR #536, ursprunglig revision b07e8b4953a8b8ad0613d043921adae86ba1f5e0. P2. Bred klassrumsvy ändrar synliga syskonpaneler; dynamiska testindex pekade fel. Stabil DOM-ordning ersätter dynamiskt synlighetsindex utan borttagna assertions. Ordet komplement till 360° i den nya bevisförklaringen ersätts med att cosinus är jämn och periodisk. Samma beviskedja. Status: Åtgärdad (ny webbläsar- och publiceringskontroll återstår).

### MA4-001-202 – Trigonometriska ettan: äldre navigationstest besökte inte sista målbilden
- Upptäckt 2026-12-17, målbild och bokarbete, PR #536, revision b07e8b4953a8b8ad0613d043921adae86ba1f5e0. P2. Testet följer nu hela verkliga ordningen, verifierar sista Nästa-knappen, befintliga frivilliga stödvägar och direktlänk till mål. Elevkod bevarad. Status: Åtgärdad (ny körning och livekontroll återstår).

### MA5-002-201 – Geometriska talföljder: för bred härledning i mobilt klassrumsläge
- Upptäckt 2026-12-17, bild 5, PR #536, revision b07e8b4953a8b8ad0613d043921adae86ba1f5e0, körning 48998576894. P2. WebKit 390: högerkant 396,22 px. Lokal mobiltypografi i öppnade matematikblock, inga uttryck eller led borttagna. Status: Åtgärdad (ny faktisk rendering och livekontroll återstår).

### MA5-002-202 – Talföljdstillämpningar: för bred matematik i mobilt klassrumsläge
- Upptäckt 2026-12-17, bild 3, samma PR, revision och körning som MA5-002-201. P2. WebKit 390: högerkant 430,19 px. Lokal mobiltypografi i öppnade matematikblock, inga uttryck eller led borttagna. Status: Åtgärdad (ny faktisk rendering och livekontroll återstår).

### MA5-002-203 – Induktionsbevis: för bred matematik i mobilt klassrumsläge
- Upptäckt 2026-12-17, bild 5, samma PR, revision och körning som MA5-002-201. P2. WebKit 390: högerkant 392,20 px. Lokal mobiltypografi i öppnade matematikblock, inga uttryck eller led borttagna. Status: Åtgärdad (ny faktisk rendering och livekontroll återstår).

### JAFLA15-UNIT-001 – Rätt tal med angiven enhet tolkades inte
- Upptäckt 2026-12-18 på lärarens skärmbild av Fy1 kapitel 9, Kärnreaktioner, bild 8, Jafla 1.5 (även inbäddad i 1.6-piloten). Gäller sju moduler med samma svarsmotor. Prioritet P2. Status: Åtgärdad (ändring sparad, full kontroll återstår).
- Belägg: 2 u − 1,998 u = 0,002 u; svaret `0,002u` gav neutral tolkningsvarning trots korrekt tal och rätt enhet. Källfil `jafla/pedagogik/jafla15-runtime.js`, bas 5ddd9c14abfe7fe3155a933f5e437592f98d538e.
- Åtgärd: godta uttryck med eller utan exakt efterfrågad enhet, inklusive gradtecken och explicita exponentvarianter. Ingen automatisk enhetsomvandling; okänd/fel enhet bedöms inte. Samma regel för förhandsvisning, mellanled och Newton. Regression i befintlig testmatris; inga ändringar i övningarnas innehåll, facit eller metoder.

### JAFLA15-BASE-002 – Ämnesnotation, enheter och explicita villkor i nya basövningar
- Upptäckt vid genomläsning av de 201 nya uppgifternas frågor, facitalternativ och avslutande lösningsled. Prioritet P2. Status: Åtgärdad (ändring sparad, full kontroll återstår).
- Ändrad revision cee30b93d2c0185944a993ca2b235ff6faf05bf2: 47 uppgifter fördelade på exakta värden (13), enhetscirkeln (5), halveringstid (7), induktion (22). Längdsvar har cm; cos/sin-jämförelsen besvarar både storlek och skillnad; tan 30° rationaliseras; tydligare algebra vid omvänd höjdberäkning. Logaritmlösningar har tidsenhet i insättningen, sönderfallsindex renderas som text. Kraftbalansen använder laddningsbelopp |q| också i MathML, stavens tre vinkelräta riktningar anges, riktad normal skiljs från enbart parallellitet; positiv omloppsriktning och modellvillkor för Lenz lag anges. Oberoende beräkning av nya medelspänningsuppgifter (inte bara kontroll mot eget facit). Tidigare fasta exempel och 1.5-motor oförändrade. Ämnesgranskning av samtliga mellanled och faktiska figurer kvarstår.

### JAFLA15-FOCUS-001 – Gemensamt fokusläge når inte isolerad Jafla-panel
- Upptäckt vid kodgranskning. Prioritet P2. Status: Åtgärdad i kod (webbläsar- och visuell verifiering återstår).
- Tidigare uteslöts Jafla-drawern från lektionsfokus; iframe har sandbox allow-scripts och saknar åtkomst till värddokumentets fokusmotor. Ändring f3ac74966f349c21901c5135c651bde4ebd64c98: befintlig gemensam motor och CSS återanvänds i sju paneler via reproducerbar inline-synk, särskild opt-in för naturliga Jafla-innehållsblock. Lärarens befintliga fokusknapp och reglage styr panelens av/på, synlighet, visa alla/tona ned alla. Klick växlar block i panelen; nya lösningsled kan aktiveras med gemensam reveal-logik. Ingen separat synlig fokusknapp i inbäddad panel, inga ändrade sandbox-/CSP-villkor, inga elevsvar överförs, ingen lagring i isolerad panel. Meddelanden kontrolleras mot aktuell iframe respektive föräldrafönstrets ursprung. Syntax och synk kontrollerade; browser-QA tillagd för alla sju och befintliga storlekar. Ej verifierad faktisk rendering eller beröringsinteraktion. Samordna den gemensamma fokusfilen med parallellt Codex-arbete innan merge.

### JAFLA15-BASE-001 – Fyra referensmoduler har tunnare 1.0-grund än piloterna
- Upptäckt 2026-12-16 vid jämförelse av samtliga sju panelers faktiska kod, revision `e3f50466efe42d5ed1a8da197a00a1a302ae493a`. Prioritet P2. Status: Åtgärdad (ändring sparad, kontroll återstår).
- Berör exakta trigonometriska värden (11 bilder), enhetscirkeln (15), aktivitet och halveringstid (14) och induktion (24), respektive `jafla-v2-veckostart-utkast.html`. Samtliga 64 bildposter har basic/alt/why/prereq/summary och en fast övning i mellannivån (bank [0,1,0]). Menyerna har sex grundval, inte piloternas separata enklare exempel, egna övningar och utmaning. De fyra använder alltid level=1 i äldre uppgiftsvägen; 1.5-generering tillkommer på 26 av dessa 64 bilder (7+9+5+5). Resterande 38 bildposter har endast fast övning, även om några har särskilda modeller. Kärnreaktioner och rätvinkliga trianglar har däremot 4 varianter per nivå på respektive 13 och 9 ordinarie bilder; Newton har separata lägen och uppgiftsgenerering. Ingen jämförelse av kodvolym är i sig en kvalitetsattest.
- Konsekvens: 1.5 har tillförts innan en likvärdig pedagogisk 1.0-grund är säkerställd; ett visat exempel kan återkomma som kontrollfråga på bilder utan ny variant. Den befintliga återkopplingen anger ärligt om det är samma fråga, men det ger inte ett oberoende självtest.
- Åtgärdsinriktning: kartlägg varje bilds behov mot original och J15-01–04, J15-14, J15-19–20. Bygg ut förklaringar, verkligt enklare exempel, självständiga nya uppgifter och utmaningar där ämnet motiverar det, använd befintliga generatorer där lämpligt; ingen mekanisk kvot eller extra menytext, inget lösningsstöd på skyddad slutkontroll. Integrera 1.5 ovanpå denna grund; verifiera samtliga relevanta vägar i webbläsare. Samordna med Codex. Ingen ny publiceringsattest.
- Rättelse 2026-12-16: fyra moduler utbyggda på 57 undervisningsbilder, 201 nya uppgifter (33+42+39+87). 7 administrativa/avslutande bilders tidigare material lämnat oförändrat. Alla 64 tidigare exempel och fem förklaringsfält per bild bevarade byte-/objektmässigt; 1.5-runtime/UI oförändrad. De 30 utbyggda bilder som saknar 1.5-generator har två nya fristående kontrollfrågor utöver det äldre exemplet. V8: syntaxkompilering av fyra hela panelskript, strukturkontroll av 265 uppgifter, bevarandekontroll, samt körning av faktiska äldre choose-funktioner med mockad DOM: 57 bilder, 258 kumulativa lösningskedjor, 30 olika egenövnings-/självtestvägar, samma uppgift vid omförsök. Inte en verklig webbläsarkörning. Ma3c:s original-PDF 240124/29 s.1, 240130/31 s.1–2 och transkriptioner har kontrollerats avseende de aktuella metoderna. Fy1/Fy2: ordning jämförd mot befintlig webblektion, originalattest kvarstår. Ingen fullständig ämnes-, visuell eller publiceringsattest. Korrigering av tidigare inventering: 27 av de 64 bilderna har 1.5-generator, inte 26. PR #571. Status: Åtgärdad i kod; full kontroll återstår.

### JAFLA15-UI-001 – Upprepade inmatningsinstruktioner
- Upptäckt 2026-12-16. Prioritet P2. Status: Åtgärdad (kodändring sparad, webbläsarkontroll återstår).
- Position: egen svarsträning i sex gemensamma paneler; källmall `jafla/pedagogik/jafla15-ui-template.js`, blob `49434697d0630fdaa016f9eff503aaec76a3ae58`. Den generella instruktionen låg alltid synlig och tvåvinkelformatet upprepades.
- Rättelse: kort nödvändig uppgiftsspecifik etikett; frivillig öppningsbar inmatningshjälp intill svarsfältet. Uppgiftstext, figurer, svarsmotor, matematik och lösningsled oförändrade. Newtons adapter saknar den upprepade brödtexten och ändras inte. Samtliga sex kopior synkade; webbläsar-QA kompletterad med öppna/stäng-test. Faktisk rendering och slutgranskning återstår. PR #571.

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
- Status: Rättad i ändringsförslag; test och publicerad rendering återstår. Prioritet: P1 – felaktig fysikalisk enhet i webblektionens räkneled.
- Lektion/bild: Effekt och verkningsgrad – Beräkna hissens verkningsgrad.
- Källfil: `fy1/kapitel-5/effekt-och-verkningsgrad/effekt-och-verkningsgrad.js` (blob `f3b1d49fb23aab2df1e6c557112f9475d5188657`).
- Rättad källblob: `40fe2f67ee9d8ce6650eab5bafa2f40535af19e1`.
- Belägg: Höjdfaktorn anges som 15 J i räkneledet för lägesenergi, medan figuren anger 15 m.
- Konsekvens: enhetskedjan i mgh blir dimensionsfelaktig och kan befästa en missuppfattning.
- Föreslagen åtgärd: byt höjdfaktorns enhet från J till m; kontrollera samtliga enheter i räkneledet och den renderade MathML-visningen. Kontrollera att värden och metod i övrigt är oförändrade.
- Jafla: det felaktiga ledet har utelämnats; generell metod med höjd i meter återges. Ingen lärarattest. Källavvikelsen finns även i knowledge.json/fy1Chapter5Backfill.sourceIssues.
- Rättelse och verifiering: återstår. Ingen ordinarie lektion har ändrats.

### FY1-005-002 – Extra övning – energi
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av Fy1 kapitel 5.
- Status: Rättad i ändringsförslag; test och publicerad rendering återstår. Prioritet: P1 – felaktig fysikalisk enhet i webblektionens räkneled.
- Lektion/bild: Extra övning – energi – Från motor till lyft.
- Källfil: `fy1/kapitel-5/extra-ovning-energi/extra-ovning-energi.js` (blob `1403aac5f045dae5d094b3c369d3887cec548519`).
- Rättad källblob: `c06be8a328814cbe40659152c46d4235feac2d38`.
- Belägg: Höjdfaktorn anges som 2,0 J i räkneledet för lägesenergi, medan figuren anger 2,0 m.
- Konsekvens: enhetskedjan i mgh blir dimensionsfelaktig och kan befästa en missuppfattning.
- Föreslagen åtgärd: byt höjdfaktorns enhet från J till m; kontrollera samtliga enheter i räkneledet och den renderade MathML-visningen. Kontrollera att värden och metod i övrigt är oförändrade.
- Jafla: det felaktiga ledet har utelämnats; generell metod med höjd i meter återges. Ingen lärarattest. Källavvikelsen finns även i knowledge.json/fy1Chapter5Backfill.sourceIssues.
- Rättelse och verifiering: återstår. Ingen ordinarie lektion har ändrats.

### FY1-005-003 – Extra övning – vinschens effekt
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av Fy1 kapitel 5.
- Status: Rättad i ändringsförslag; test och publicerad rendering återstår. Prioritet: P1 – felaktig fysikalisk enhet i webblektionens räkneled.
- Lektion/bild: Extra övning – vinschens effekt – Samma last, samma höjd.
- Källfil: `fy1/kapitel-5/extra-vinschens-effekt/extra-vinschens-effekt.js` (blob `1e7076e4f8097363c2345c5a137976b7394d78ac`).
- Rättad källblob: `8430ea6d0f1b9cf5ce89ccd3953f6c1b14e133ae`.
- Belägg: Höjdfaktorn anges som 2,0 J i räkneledet för lägesenergi, medan figuren anger 2,0 m.
- Konsekvens: enhetskedjan i mgh blir dimensionsfelaktig och kan befästa en missuppfattning.
- Föreslagen åtgärd: byt höjdfaktorns enhet från J till m; kontrollera samtliga enheter i räkneledet och den renderade MathML-visningen. Kontrollera att värden och metod i övrigt är oförändrade.
- Jafla: det felaktiga ledet har utelämnats; generell metod med höjd i meter återges. Ingen lärarattest. Källavvikelsen finns även i knowledge.json/fy1Chapter5Backfill.sourceIssues.
- Rättelse och verifiering: återstår. Ingen ordinarie lektion har ändrats.

### FY2-003-001 – Induktion och räknestuga – handregel för elektronen
- Upptäckt: 2026-12-13; källa: Jaflas genomgång av Fy2.
- Status: Delvis rättad i induktion på huvudgrenen; kvarstående verifiering och räknestuga. Prioritet: P1.
- Lektion/bild: Kraften på elektronen.
- Källfil: `fy2/kapitel-3/induktion/index.html` (blob `f70fba4c2d8493a0d6ece12cc52f95bf2710238b`).
- Belägg och konsekvens: Lektionen instruerar först handregel för positiv laddning och sedan vändning av kraften. Laddade partiklar i magnetfält föreskriver i stället att tummen följer konventionell ström (motsatt elektronens v) och att ingen extra vändning ska göras. Fysikaliskt samma resultat, men olika arbetsgång. Samma konflikt återkommer i räknestuga-kraft-jordfalt/index.html, Återkalla innan boken och Utcheckning.
- Föreslagen åtgärd: Kontrollera mot Jacobs original. Samordna instruktionerna med beslutad metod utan att ändra fysiken; kontrollera handfigur och återkoppling. Jafla återger den uttryckliga handregeln i huvudlektionen, inte konkurrerande instruktion.
- Rättelse 2026-12-16: original-PDF 270112 Induktion (1).pdf s.2 och Fy2_Magnetisk_kraft.pdf s.11 verifierar konventionell ström som tumriktning, kraft direkt från långfingret. Induktionslektionens text och Jafla-panel rättade på arbetsgrenen i PR #571, ej publicerade. Ny interaktion tränar båda riktningsbesluten. Statisk kontroll passerad; browser/visuell verifiering och räknestuga-kraft-jordfalt återstår. Fyndet stängs inte.
- 2026-12-17, vecka 3-paketet. Induktionsbild 1–2 använder nu samma beslutade konventionella strömriktning som PR571 c0903d55. Återgivna texter finns i jafla/vecka3/reviewed-induction-start.json. Övriga 22 bilder, diagram och motor är bevarade enligt check-source.cjs. Jaflas fokusförklaring samordnad. Räknestugan ligger utanför detta paket och posten hålls öppen för den. Publicerad kontroll återstår.
- 2026-12-17, PR #571: båda grenarnas ordinarie induktionsinnehåll är identiskt. Induktionsrättelsen finns på huvudgrenen; räknestugans avvikelse och slutlig verifiering kvarstår. Denna post stängs inte.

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

## 2026-12-16 – Jafla 1.0, vecka 2 (endast arbetsutkast)

| ID | Fynd | Åtgärd/status |
|---|---|---|
| MA3C-004-JAFLA-V2-001 | Inledande utkast till triangelbilder hade otillräcklig proportionstrohet och otydligt h i den liksidiga triangeln. | Geometri och märkning rättade i utkast, senast a3e6c6cf63bc409834fb4d5803e5409bacabdcea. Visuell kontroll återstår. |
| FY1-009-JAFLA-V2-001 | Inledande utkast hade inkonsekvent avrundning i aktivitetsberäkning. | Rättad i utkast 9016ff33e723d51f93e9cd7cbf67cd244398c9f0. Oberoende slutkontroll återstår. |
| FY2-003-JAFLA-V2-001 | Inledande utkast använde en formel före dess plats i lektionsordningen. | Rättad i utkast 17c3c6167e4f73c32bad703aa31a7950e4a83c3f. Full metodkontroll återstår. Befintligt fynd FY2-003-001 är fortsatt öppet; ingen ny metod beslutad. |

Alla fyra utkast är blockerade för publicering tills K01–K26 är verifierade. Se granskning/jafla-v2027-02-utkast.md.

### JAF-V3-001 – WebKit, mobilbredd i övningsbanken
- Upptäckt 2026-12-17. Prioritet P2. Status Åtgärdad, omkontroll återstår. Källa Jafla vecka 3 på 7e9a96cb, GitHub-jobb 154205065022.
- Belägg WebKit/Linux gav horisontell överlöpning på multiplikationsprincipens första uppgift vid 390 px. Samma ordinarie prov passerade Chrome/Mac.
- Åtgärd Lektionsväljarens flexetikett får min-width 0 och max-width 100 procent. Native select får krympa i raden; långa texter kan brytas. Inget dolt innehåll eller borttagen breddkontroll. Överlöpningstestet sparar nu screenshot och faktiska elementmått vid fel. Full omkörning krävs i WebKit/Linux före publicering.

- Fortsatt kontroll på c84e43e6. Linux/WebKit rapporterar dokumentbredd 431 px vid 390 px, medan samtliga elementrektanglar håller sig inom vyn. Felbild 17101268697 visar en tom sidmarginal och en redan avkortad native-select med den längsta lektionsrubriken. Flexkrympning ensam räckte inte. Väljarens etikett begränsar nu anonym horisontell överlöpning med overflow-x clip; ingen matematikkontainer klipps. Fokusramen flyttas in i själva väljaren så att tangentbordsfokus förblir synligt. Ny Linux-kontroll krävs.

### JAF-V3-002 – Äldre regressionsregister saknade godkänd Jafla-integration
- Upptäckt 2026-12-17. Prioritet P2. Status Åtgärdad, CI-omkontroll återstår. På 67d3cebb passerar Jaflas båda webbläsarmotorer och 13 av 15 arbetsflöden. Fy2 browser-smoke avvisar de två nya lokala resursfilerna; Fy1 del22g7 hittar den avsiktligt tillagda laddningstaggen i stråldoser och strålning möter materia.
- Rättelse Fy2 kontrollerar exakt två specifika Jafla-resurser och avvisar övriga. Fy1:s redan befintliga jaflaAdditions-fält anger de två exakta förekomsterna. Källjämförelsens bytekrav, ämneskontroller och browserkontroller behålls. Ingen elevkod ändras i rättelsen.

### JAF-AILABB-001 – Fel ämnesområde i fri AI-fråga
- Upptäckt 2026-12-17, Ma5 kapitel 1 Lådprincipen bild 2, faktisk lärarprovning av PR #574. Prioritet P1 för elevanvändning. Status Åtgärdad (omkontroll återstår). Gemensam AI-komponent `jafla/ai-labb/context.mjs`, `lab.mjs` på bde05835.
- Belägg: frågan om derivatans definition fick en derivataförklaring trots lektionsgränsen. Svarstid 59,11 s. Modellnamnet framgår inte av skärmbilden. Enbart prompt räckte inte.
- Rättelse: lokal konservativ ämneskontroll före inferens och kontroll av svarets ämnesanknytning efter inferens; regressionsprov för båda modellerna på alla tre lektioner. Ingen elevpublicering. Semantisk avgränsning är inte garanterad; nya riktiga modellsvar och ytterligare gränsprov krävs före elevanvändning.

### JAF-AILABB-002 – Rå LaTeX i AI-panelen
- Upptäckt 2026-12-17 i samma lärarprovning, Ma5 Lådprincipen bild 2. Prioritet P2. Status Åtgärdad (omkontroll återstår). `jafla/ai-labb/lab.mjs` på bde05835 visade modelltext via textContent, inklusive råa LaTeX-kommandon.
- Rättelse: hämta synliga MathML-källformler, tillåt källreferenser samt exakt matchande enkla uttryck, rendera med begränsad MathML-DOM utan modellgenererad HTML. Okända formler spärras. Testa verklig MathML-rendering med kontrollerade modellsvar och blockera rå LaTeX. Ingen ändring av ordinarie lektionsmatematik. Se `jafla/ai-labb/README.md`.

### JAF-AILABB-003 – Naturliga hjälpfrågor felaktigt nekade i pilot 2
- Upptäckt 2026-12-17 i Jacobs faktiska test av Ma5 Lådprincipen bild 2, pilot 2 på 1737ae77. Prioritet P2. Status Åtgärdad (omkontroll återstår). Belägg: skärmbilden visar frågan ”Hjälp?” och besked om att frågan inte hör till lektionen. Modellen var inte laddad.
- Orsak: den lokala ämnesgränsen krävde ämnesord eller en för snäv lista med generiska formuleringar. En saknad ordträff betyder inte att frågan är orelaterad.
- Åtgärd: tillåt korta hjälpfrågor och följdfrågor på aktuell bild; oklara frågor får en förtydligandefråga, medan uttryckliga ämnesavvikelser och facitfrågor fortfarande spärras. Vid oladdad modell bekräftas frågan, ingen automatisk nedladdning; explicit laddningsklick fortsätter samma fråga om kontexten är oförändrad. Regression i alla sex testvyer, båda skärmbredder och motorer. Ingen ändring av ordinarie lektioner. Verkliga modellsvar återstår att granska.

### JAF-AILABB-004 – Ämnesordsfilter är inte lektionsförståelse
- 2026-12-17, lärarbeslut efter pilot 3: alla frågor ska först prövas av AI mot lektionsinnehållet; först när verklig koppling inte hittas ska detta sägas. Källor: JAF-AILABB-001 och JAF-AILABB-003, pilot 3 på 8d4fd86f. Prioritet P2 (P1 vid elevanvändning om facitläcka). Status Åtgärdad (kontroll återstår).
- Rättelse: ta bort nyckelordsbaserad förhandsklassning av ämnesrelevans; modell väljer faktiska käll-ID:n eller anger ingen koppling, förklarar från valda källavsnitt och granskar förklaringen separat. MathML och skydd för elevens arbete bibehålls. Explicit facitkrav prövas men lämnar inte ut lösning. Tekniskt kontrollfel skiljs från negativt kopplingsbeslut. 36 lärarfrågor per modell, råsvar/källor/tid loggas lokalt. Ingen elevpublicering. Faktiska modeller och liveadress återstår att kontrollera; källreferens och självgranskning är ingen semantisk garanti.

### JAF-AILABB-005 – Fråga Jafla kräver separat modellstart
- 2026-12-17, lärarens två skärmbilder från Pilot 4, Qwen3.5 4B, Lådprincipen bild 2. Klick på Fråga Jafla ger bara instruktion att ladda modellen. Prioritet P2. Status Åtgärdad (kontroll återstår).
- Rättelse: Fråga Jafla startar modellen direkt vid behov, med förhandsinformation om nedladdning; frågan fortsätter automatiskt efter laddning. Frivillig förladdning flyttas till lärarprotokoll. Laddningsfel och avbrott medger nytt försök utan att tappa frågan. Vid bildbyte skickas ingen gammal fråga. Gemensam komponent för alla sex testvyer; ordinarie lektioner orörda. Browserregression med mockad modell; verklig inferens återstår.

### JAF-AILABB-006 – Protokollfel och lång svarstid trots relevant analogi
- 2026-12-17, Jacobs faktiska test, Qwen3.5 4B, Lådprincipen bild 2, Pilot 4 (6933d6e). Prioritet P2/P1 inför elevanvändning. Status Åtgärdad i kod (verklig modellomkontroll återstår). Frågan ”Om det är fyra öl och tre glas då?” gav protokollfel efter 33,38 s och tre genererade tokens; laddning 10,8 s. Råsvar ej tillgängligt; exakt grundorsak ej fastställd.
- Rättelse: kortare instruktion och kombinerat kopplings-/förklaringssteg, flexibel parser för entydiga käll-ID och naturlig text med separat källverifiering, ett begränsat återförsök per steg. Ingen visning av okända formler eller overifierad förklaring. Diagnostik med sanerade modellsvar, testfråga i benchmark. Enklicksstart och skydd för elevens tänkande bevarade. Endast olänkad vuxenpilot, båda modellerna. Verklig inferens och latens återstår; ingen påstådd ämnesattest.

### JAF-AILABB-007 – Allmän hjälpfråga ger ingen användbar hjälp
- Lärarens skärmbild 2026-12-17, Pilot 7 (4e47e3c), Qwen3.5 0.8B, Lådprincipen bild 2. ”Jag fattar inte” gav ungrounded efter 28,47 s/162 tokens; laddning 36,7 s. Råsvar ej tillgängligt; exakt grundorsak ej fastställd. Prioritet P2; status delvis åtgärdad, verklig modellomkontroll återstår.
- Rättelse: efter underkänt svar separat förberedd orientering på aktuell tillåten bild, med verifierat källankare; inte modellgenererad och inte ett påstående om frågans koppling. Facitspärr, MathML, modellval och källkontroll oförändrade. Ingen reservhjälp vid facitkrav, skyddad bild eller explicit utebliven koppling. Testfall tillagt. Verklig modellkvalitet återstår; ingen elevpublicering.

### JAF-AILABB-008 – Vardagsrelevans underkänns av för snävt källkrav
- 2026-12-17, lärarens test av Pilot 7, Fy2 Induktion bild 7: ”Vad betyder detta för mig i min vardag?” gav ungrounded efter 65,75 s/113 tokens; laddning 2,3 s. Modellnamn och råsvar ej synliga. Exakt grundorsak ej fastställd; tidigare prompt förbjöd nya ämnesfakta. Status åtgärdad i instruktion (verklig modellomkontroll återstår).
- Rättelse enligt lärarbeslut: tillåt relevanta egna exempel, förkunskaper och vardagliga tillämpningar i både förklaring och verifiering. Käll-ID förankrar lektionsidén. Ämnesriktighet, metodtrohet, MathML och facitskydd kvar. Samtliga nio olänkade lärarvyer; ordinarie lektioner oförändrade. Verklig modellkvalitet ej verifierad.

### JAF-AILABB-009 – Långsam kontroll stoppar legitim förklaringsfråga
- 2026-12-17, Pilot 9, Induktion bild 7: ”Hur påverkar detta min vardag” gav facitspärr efter 118,62 s/186 tokens; laddning 2,5 s. Ingen explicit facitbegäran. Råsvar och modellnamn saknas. Status åtgärdsförsök i lärarpilot, ej verifierad modellkvalitet.
- Rättelse: en inferens som standard, kortare prompt, inga automatiska omförsök i snabbtestet, extra AI-granskning separat valbar för jämförelse. Synliga härledningar får förklaras. Giltigt käll-ID och formatkontroll är inte garanti för ämnesriktighet. Explicit facitspärr och skyddade bilder kvar. Ingen elevpublicering; faktiska svar och latens återstår att mäta.

### JAF-AILABB-010 – För lång väntan och avhuggen slutmening
- 2026-12-17, Pilot 10, Induktion bild 7: snabbtest 34,95 s, 112 tokens, relevant dynamoexempel men missvisande formulering och avhuggen slutmening. Jämförelseläget 110,22 s, 138 tokens, tre inferenser och felaktig facitspärr. Modellnamn saknas; ej kontrollerad jämförelse. Status åtgärdsförsök i lärarpilot, ej verifierad fysisk GPU.
- Rättelse: kort naturlig snabbprompt, mindre historik, meningsvis strömning med TextStreamer, avhuggen slutmening tas bort när taket nås, mätning av första token och första läsbara mening, mallsond för thinking=false. Direkta facitkrav och skyddade bilder kvar; ingen separat AI-granskning i snabbtest. Test med mockad strömning och bildbyte; verklig prestanda och ämnesriktighet återstår. Ingen elevpublicering.

### FY2-004-202 – Ljusbanan vid solen saknar rätt anslutning och fyllning
- Upptäckt 2026-12-17 i faktiska Chromium 1920- och WebKit 390-skärmbilder, körning 48998576606, artefakt 16627721744, Compton/parbildning/annihilation bild 9. Källrevision c95848e1dc900178d30523fad8f02aa46b4bf385. Prioritet P2. Status: Åtgärdad (kontroll återstår). Tidigare kurva börjar ovanför stjärnan och har oavsiktlig svart fyllning; jordetiketten överlappar jorden. Ny schematisk bana ansluter stjärna och jord, böjs mot solen, har ingen fyllning och separerade etiketter. Exakt journal och särskilt geometriprov. Lokal isolerad Chromium-kontroll, full lektionsrendering återstår.

### FY2-004-203 – Små figuretiketter i mobilens reglagefigurer
- Upptäckt 2026-12-17 i WebKit 390-skärmbilder från körning 48998576606, temperaturstrålning bild 8, fotoeffekt bild 7 och Compton bild 6. Prioritet P2. Status: Åtgärdad (kontroll återstår). SVG-text skalades ned till ungefär 7 CSS-px. Lokala mediaregler ökar texten och justerar placeringen så att den inte klipps eller ligger ovanpå närliggande etiketter. Ingen ändring av modellmatematik. Ny QA för mobil etikettstorlek och gränser vid representativa värden. Lokal isolerad Chromium-kontroll; full WebKit/Chromium-kontroll återstår.

### FY2-004-204 – Öppnad härledning tränger undan huvudbilden i projektorvy
- Upptäckt 2026-12-17 i äldre Chromium 1920-artefakt 16627925723, körning 48998576606. Berör tio motiverings-/härledningspaneler i temperaturstrålning, fotoeffekt och Compton. Prioritet P2. Status: Åtgärdad (kontroll återstår). Parbildning bild 7: fullsidesskärmbild 1542 px hög på 1080 px projektor. Lokal tvåspaltsvy när panel är öppen på bred skärm; samma huvudbild, samma samtliga led, stängd vy och mobilens ordning oförändrade. Lokalt isolerat Chromium-prov med faktisk parbildningsmarkup ryms i 1080 px respektive 800 px. Full kursmatris återstår.

### MA5-002-204 – Äldre talföljdstest blandar förklarande inline-matematik med ekvationsled
- 2026-12-17, körning 50153308327, revision 599c013c, rad 95 i ma5/kapitel-2/talfoljder/qa/browser.cjs. Förväntat 1, faktiskt 7 (en blockformel och sex inline-MathML i förklaringen). Prioritet P2. Status Åtgärdad (omtest återstår). Avgränsa ekvationsjämförelsen till blockformler; tidigare antal och exakta matematikinnehåll bevaras, separat verifiering av k≠1 i planering och lektion. Även summaformlernas gamla räkning av alla math i seq-math avgränsas till ekvationsled. Ingen ändring av elevkod eller kunskapskrav.

### MA5-002-205 – Hanoi-figuren under synlig klassrumsyta
- 2026-12-17, 50161310692, 8d26c75d, inledning 1280×800 klassrum, startbild. Prioritet P2. Status Åtgärdad (omtest återstår). Tvåspaltslayout med befintligt innehåll och spel bevarat. Exakt journal. Äldre fullständiga assertioner kvar.

### MA4-004-201 – Två polära uttryck för breda på mobil
- 2026-12-17, 50161311012, 8d26c75d, deep-review-ma4-07.cjs, självständigt arbete i polär multiplikation/division, 390 px. Prioritet P2. Status Åtgärdad (omtest återstår). w₁-rad 320/295 px och u₁-rad 312/298 px. Lokal mobilanpassning av just bildens marginaler och ekvationsblock, 16 px matematik. Inga uttryck, beräkningar eller interaktioner ändrade. Samma fullMath-krav och tidigare regressionskontroller kvar. Separat från påsklektionernas ämnesändringar.

### JAF-LOCAL-FIG-001 – Källfigur kan tas före matematisk etikettering
- Upptäckt 2026-12-19 på PR #598, källrevision 7fb92a7c9cc198aa2b875d9c0ed59f645ce81cac. Prioritet P2. Status: Verifierad och stängd, 2026-12-19. Rättelse och publicerad adress kontrollerade; se slutbelägg nedan.
- Belägg: Chromium-jobb 155700678880 underkänner 23 av 100 fall: synliga MathML-etiketter saknas i den tidigare tagna figuren. Lokal reproduktion visar att en ny capture innehåller foreignObject medan panelen behåller föregående SVG. Lektionsformateraren skapar etiketter i requestAnimationFrame efter bildbyte; Jafla tog en engångsbild före det steget.
- Berört: gemensam figurkopiering, sju referenspaneler och vecka 3–4. Synliga originalfigurer och lektionsmatematik ändras inte.
- Åtgärd: observera aktuell källbild och tillåtna inbäddade modeller; samordna uppdatering till nästa renderingsram. Koppla bort föregående observer vid ny bild/förklaring. Befintliga skydd för dolda lösningar, generation och bildindex behålls.
- Verifiering: befintliga enhetskontroller PASS; komplett Chromium/WebKit, nya regressioner, visuell kontroll och sampublicering återstår.

### JAF-LOCAL-FIG-002 – Synlig fyrfältstabell saknas i källförklaringen
- Upptäckt 2026-12-19, PR #598 på 7fb92a7. Prioritet P2. Status: Verifierad och stängd, 2026-12-19. Rättelse och publicerad adress kontrollerade; se slutbelägg nedan.
- Plats: Ma5 Kombinatorik och sannolikhetslära, bild 6. Belägg: lokal fyrbreddskontroll ger noll figurer trots att den synliga fyrfältstabellen är den centrala representationen.
- Orsak: gemensam capture hämtade endast svg/img/canvas. Åtgärd: återge även synliga befintliga HTML-tabeller med samma celler, MathML och layout i en inert SVG-kopia. Dolda facit fortsätter att undantas. Ingen ny tabell, formel, metod eller bokuppgift införs.
- Verifiering: aktuell fyrfältstabell samt regressionsprov för dolda tabellceller, fokus, förstoring och Chromium/WebKit återstår.

- JAF-LOCAL-FIG-002, fortsatt visuell rättelse: källstorlek ensam krävde sidrullning även på dator. Den befintliga tabellen radbryts nu till högst 680 px, minst 18 px grundstorlek; höjden mäts så inga rader klipps. Hela tabellen ska rymmas från 768 px och faktisk skalad formelgrundstorlek ska vara minst 16 px. Nya regressioner behåller sidbreddskontrollen och förstoring.

#### Slutbelägg för JAF-LOCAL-FIG-001 och JAF-LOCAL-FIG-002, 2026-12-19
- Rättelse: [PR #598](https://github.com/jacobflinder/Lektioner/pull/598), slutlig kodrevision `c0cd9e2fb71fdd5be1026ed40c54bcb8497881d1`, publicerad genom `f7ed2466203befd6b0fc62e52b2abe0654b8bc19`.
- Samtliga 17 PR-arbetsflöden godkända. Run `50468469370`: 100 frågefall och 20 riktade figurfall per motor, Chromium och WebKit, fyra skärmbredder. Tabellens fullständiga bredd och läsbara formelstorlek ingår.
- Pages-run `50471047653` godkänd. 31 ändrade publika resurser bytejämförda med den granskade koden; samtliga stämmer.
- Faktisk publicerad UI-kontroll: frågan fyrfältstabell öppnar Ma5 bild 6 med tabell och fungerande förstoring/återställning. Frågan motstående katet öppnar Ma3c bild 4 med korrekt figur, 36°, 9,0 cm och x; etiketter och förstoring kontrollerade visuellt. Avatar och ordinarie lektionsnavigation fungerar.
- Protokoll: [Jafla – figurstöd](jafla-figurstod-20261219.md). Riktad figur- och kopplingsgranskning; ingen ny fullständig original-/bok-/klassrumsattest. Övriga fynds status ändras inte.

### QA-FOCUS-001 – Fokuslägestestet lämnade panelen öppen före återblicksklick
- Upptäckt 2026-12-21 i `.github/qa/focus-pilot.cjs`, PR #611, test av Ma3c:s dynamiska startbrygga. P3. Chromium och WebKit visade att testet tonade ned blocken via inställningspanelen men inte stängde panelen före klicket på återblicken. Det gav klicktimeout i smal vy; ett senare reglageprov försökte också ändra reglaget när panelen var stängd.
- Belägg: arbetsflöde 50911552311, lokala piloter vid 390, 768, 1280 och 1920 px. Detta var ett testflödesfel; ingen felaktig lektionsfunktion verifierades.
- Åtgärd: stäng panelen och vänta tills den är dold före återblicksklicket; öppna panelen uttryckligen före reglageprovet. Status: Verifierad och stängd efter att Chromium och WebKit passerat alla fyra bredder i arbetsflöde 50912201908.

### FY2-003-IND-22 · Induktion, f4b918e, 2026-12-22
P2. Bild 20 och 22 tappar grafen. Virvelströmmar gav ingen träff i vecka 3. Långa genomgångar och upprepat 358–366 för varje mål. Åtgärd i arbetsversionen är sammanhållen graf, 14 huvudbilder och begreppsregister. Öppen för bokkontroll och verifiering av rendering före publicering.

Lokal kontroll av FY2-003-IND-22. Chrome passerade 672 kontroller av fysik och gränssnitt. Klassrum provat vid 390, 768, 1280 och 1920 px. Jafla provad i Fy2 och Fy1. Bokkontroll och Pages kvarstår.

### MA5-003-101 – Startfrågor saknar tydlig brygga till föregående lektion
- Upptäckt 2026-12-22 i genomgång av startfrågorna för vårpaketet. Prioritet P2. Källfil: `gemensamt/start-brygga-vt.js`.
- Belägg: startfrågan inför partiell integration frågade direkt efter valet av `u` och `dv`, trots att föregående lektion var implicit derivering. Frågorna inför repetitionslektionen och substitution gav inte heller eleven en tydlig koppling till den angivna föregående lektionen.
- Rättelse: skriv om de tre frågorna så att induktionsbevisets kontrolltanke, produktregeln från implicit derivering och metodvalet efter partiell integration uttryckligen leder in i nästa innehåll. Återblickarna kompletteras med stegen som motiverar sambanden.
- Status: Åtgärdad (källkoppling, visuell återkoppling och tester återstår).

### JAF-SPRING-CSP-001 – Inlineformat stoppades av panelens CSP
- Upptäckt 2026-12-22 i PR #615, `fy2/kapitel-3/qa/figure-interaction-magnetism-v2.cjs`. Prioritet P2. Den strikta `style-src 'self'`-policyn blockerade ett inbäddat `<style>`-block i `jafla/vecka4/panel.html`; kontrollen av noll JavaScript-fel underkändes.
- Åtgärd: tog bort det inbäddade blocket. Regeln finns redan i `jafla/vecka4/supplement.css`, som panelen läser från samma ursprung. Ingen lektionsmatematik eller figur ändrades.
- Status: rättad i PR-grenen `e2ab17d36a5cf80d72e0244738f0cc094eca6d64`; automatisk omkörning av CI saknas ännu. Stäng först när Chromium och WebKit-kontrollerna på den committen passerat.

### FY2-003-IND-FIG · 2026-12-22 · P2 · Öppen
18aed19, fy2/kapitel-3/induktion/index.html, huvudbilder 3–4, 6–7, 9–11 och 13. Vid genomgången saknades bland annat en bild av bromskrafterna och gemensam intervallmarkering. Begreppssvaren i Jaflas lokala guide gav enbart text. Visa orsak och följd stegvis i lektionen och återanvänd de granskade figurerna i svaren.
- Rättat i sol/induktion-figurer. Första körningen avslöjade även en ogiltig dokumentreferens när panelen importerade SVG. Korrigerad till svarsrutans ägardokument. Tidsaxlarnas marginaler gjordes lika.
- Verifierad och stängd lokalt. induktion-figurer.cjs godkänd i 390, 768, 1280 och 1440 px. 672 kontroller i deep-review-fy2-28.cjs godkända. Pages-kontroll överlämnas till Luna.

### V2-2027-FIG-001 · 2026-12-22 · P2
Fem lektioner på vecka 2, bas ef79c56. Stegvisa undervisningsfigurer saknades i delar av resonemangen, och endast ett startbegrepp per lektionsspecifik Jafla-panel var tillgängligt för förslag. Åtgärdat med gemensam figurkälla, 29 begrepp och frivilligt bildbyte. Testat i Chrome/WebKit på fyra bredder. Pekarklick efter panelens höjdanpassning verifierat i Chrome på mobil. Originalunderlag och full manuell omgranskning kvarstår enligt granskning/vecka2-figurer.md. Status Åtgärdad, publiceringskontroll återstår.

### FY1-009-JAFLA-003 – Ofullständiga svar i kärnstabilitet
- Upptäckt 2026-12-16 via lärarens skärmbild av Jafla, bild 2. Slutsvar i tolv övningsinstanser slutade med en lös etikett i stället för en fullständig ämnesförklaring.
- Källfil i PR #618: `fy1/kapitel-9/karnreaktioner/jafla-panel.html`, blob `473d4e800de4956124f49f9c0a806985f075b766`.
- Rättelsen ingår i PR #618: alla tolv instanser av de fyra frågetyperna har fullständiga, motiverade avslut. Samma PR:s `.github/qa/jafla-karnreaktioner.cjs` innehåller riktad regression för de fyra svaren.
- Status: rättad i PR-grenen; full CI, käll- och bildgranskning samt sampublicering återstår. Ingen AI-attest har förnyats.

### V2-2027-FIG-002 · 2026-12-22 · P2 · Rättad, browser-omtest återstår
- Jafla startade inte på Ma3c rätvinkliga trianglar efter att sidans arccos-rader fått en läsbarhetsklass och visualisering.js fått en CSS-regel. Två fail-closed kontrollsummor i jafla.js var gamla: den för sidans HTML och den separata Git-blobben för visualisering.js.
- Belägg: PR #618, run 51124249262, Chromium 390 px, timeout när #jafla-launch väntades. Rättelse: sidans SHA uppdaterades i dc73c357; visualiseringens SHA uppdaterades i 30c55b5. Exakta källhashar dokumenteras i versionsbunden granskningspost.
- Omtest för aktuell PR-revision ligger i Jafla 1.5 och triangellektionens browser-QA. Status stängs efter att båda motorerna passerat.

### JAFLA-CSP-001 · 2026-12-22 · P2 · Rättad, browser-omtest återstår
- Jafla-panelens inline style-block blockerades av dess egen CSP, style-src 'self', och gav konsolfel.
- Belägg: samma fel på main i Actions-run 51054554836/job 157634912482 och i PR #618-run 51125104729. Rättelse i f8c6519: de befintliga CSS-deklarationerna flyttade till samma-origin panel.css och panel.html länkar den filen. Inga frågor eller svar ändrades. Delade granskningsposter binder båda filerna.
- Aktuell Fy2- och Jafla-browser-QA måste passera innan status stängs.

### JAFLA-SMOKE-001 · 2026-12-22 · P3 · Rättad, browser-omtest återstår
- Rökprovet klassade ett korrekt begreppssvar som fel när guiden visade den befintliga knappen ”Visa i lektionen”. Testet klickade inte vidare till den redan erbjudna bildkopplingen.
- Belägg: Jafla local question guide-run 51114294749. Testet uppdaterades i ebfc6d7 för att känna igen och klicka på knappen innan det kontrollerar målbilden. Produktionskod och svarspolicy ändrades inte av denna rättelse.
- Aktuell Chromium/WebKit-körning 51126603740 ska passera innan status stängs.

### V2-2027-FIG-003 · 2026-12-22 · P2 · Rättad, browser-omtest återstår
- Jafla startade inte i Fy1 9.4 Kärnreaktioner. Den fail-closed kontrollen i `jafla.js` väntade på lektionsdatans äldre fingerprint `14cb3b42`; den nuvarande lektionsdatan, inklusive avgränsade MathML-rättelser och den interaktiva betamodellen, ger `607259ad`.
- Rättat genom att binda startkontrollen till den aktuella datan. Ingen lektionsfråga, uträkning, förklaring eller facit ändrades och detta skapar ingen ny innehållsattest.
- Belägg: Jafla 1.5-run 51124934141, Chromium 768 px, timeout när `#jafla-launch` väntades. Ny Chromium/WebKit-körning på aktuell PR-revision krävs innan fyndet stängs.

### JAFLA-V4-FIGUR-001 – effektivvärdet saknade begreppsfigur
- 2026-12-22, P2, växelströmslektionens bild 6. Den ursprungliga bildens innehåll saknar synligt grafiskt objekt för Jaflas skärmbild. Vid begreppet effektivvärde behövs en figur som skiljer toppvärdet cirka 325 V från effektivvärdet 230 V och visar att 230 V likspänning ger samma medeleffekt i samma resistor. Ny förklaringsfigur tillagd och integrationsprov väntar.

### JAFLA-V3-FIGUR-006 – givna värden, okänd vinkel och begrepp
- 2026-12-22, P2, #618 d634739. Strålning möter materia, uppgifter om skikt, visar alltid tre skikt. I Areasatsens övning med två okända vinklar står 30° i figuren. Bara induktionssidan har en egen figurleverantör för begrepp. Anpassa figuren efter givna data och komplettera begreppsstödet. Vid visuell granskning av vecka 2 låg även etiketten sin v över cirkeln. Rättat. V3-provet öppnar alla 55 nya begreppsfigurer och kontrollerar att samtliga SVG-etiketter ryms i bildytan. Chromium och WebKit: 87 bildkopplingar, åtta hjälplägen, SVG-etiketter, avatarens försöks-/rättposer, otillåtna lägen och återställning godkända.

### JAFLA-V2-BEGREPP-001 – begrepp hänvisar till bild utanför lektionen
- 2026-12-22, P2, Newtons andra lag. Begreppet System och omgivning pekade på bild 11 trots att lektionsserien har tio bilder. Kopplingen ändrad till bild 8, Välj system innan du räknar. Begreppsmenyn visar åter sju relevanta begrepp; webbläsarkontroll av menyn godkänd.

### JAFLA-V2-REAKTION-004 – äldre paneler saknar uppmuntran
- 2026-12-22, P2, #618 d634739. De sju inbäddade panelerna har tre poser. Vid försök och rätt svar i egen träning står avataren kvar i samma läge. Kopplat elevens försök till uppmuntran och rätt svar till tre varierande positiva miner/tecken. Testet kräver pose 5 vid försök och pose 3, 4 eller 6 efter rätt svar. Faktiskt mobiltryck/musklick och rätt återkoppling provat i kärnreaktioner; samtliga sju panelers fulla browsermatris körs efter PR-uppdateringen.

### JAFLA-V2-FIGUR-005 – jämförelse visar fel förklaring
- 2026-12-22, P2, #618 d634739. Kärnreaktioner bild 4 och Rätvinkliga trianglar bild 2 byter enbart SVG och hoppar till slutsteget. Eleven kan då se beta plus ihop med texten för beta minus. Specialtriangelns vänstra spets ligger utanför bilden och flera kvoter saknar räkneled i figuren. Samordnade figur, steg och text, förtydligade beräkningarna och gjorde reglagebyte/reset till en sammanhållen förklaring. Chromium/WebKit vid 390 px godkände samtliga fem figurlektioner och begreppssökningar.

### JAFLA-V3-AVATAR-003 – avbrutet prov av elevens återkoppling
- 2026-12-22, P2, PR #618. I jafla/vecka3/check-integrated.mjs på cdb8667 bröts en sträng mitt i kontrollen av avatarens bild. En dubblerad avslutning låg kvar på d634739. Båda motorerna stoppades före integrationsprovet.
- Rättat i provet för Strålning möter materia, bild 1. Övningen öppnar. Chromium och WebKit verifierar startpose, uppmuntran vid fel försök och alla tre korrekta poser. 87 lektionsbilder, åtta hjälplägen och återställning passerade integrationskontrollen.

## Tillagda V2/V3-fynd efter publicering

### JAFLA-V4-FIGUR-001 – effektivvärdet saknade begreppsfigur
- 2026-12-22, P2, växelströmslektionens bild 6. Den ursprungliga bildens innehåll saknar synligt grafiskt objekt för Jaflas skärmbild. Vid begreppet effektivvärde behövs en figur som skiljer toppvärdet cirka 325 V från effektivvärdet 230 V och visar att 230 V likspänning ger samma medeleffekt i samma resistor. Ny förklaringsfigur tillagd och integrationsprov väntar.

### JAFLA-V3-FIGUR-006 – givna värden, okänd vinkel och begrepp
- 2026-12-22, P2, #618 d634739. Strålning möter materia, uppgifter om skikt, visar alltid tre skikt. I Areasatsens övning med två okända vinklar står 30° i figuren. Bara induktionssidan har en egen figurleverantör för begrepp. Anpassa figuren efter givna data och komplettera begreppsstödet. Vid visuell granskning av vecka 2 låg även etiketten sin v över cirkeln. Rättat. V3-provet öppnar alla 55 nya begreppsfigurer och kontrollerar att samtliga SVG-etiketter ryms i bildytan. Chromium och WebKit: 87 bildkopplingar, åtta hjälplägen, SVG-etiketter, avatarens försöks-/rättposer, otillåtna lägen och återställning godkända.

### JAFLA-V2-BEGREPP-001 – begrepp hänvisar till bild utanför lektionen
- 2026-12-22, P2, Newtons andra lag. Begreppet System och omgivning pekade på bild 11 trots att lektionsserien har tio bilder. Kopplingen ändrad till bild 8, Välj system innan du räknar. Begreppsmenyn visar åter sju relevanta begrepp; webbläsarkontroll av menyn godkänd.

### JAFLA-V2-REAKTION-004 – äldre paneler saknar uppmuntran
- 2026-12-22, P2, #618 d634739. De sju inbäddade panelerna har tre poser. Vid försök och rätt svar i egen träning står avataren kvar i samma läge. Kopplat elevens försök till uppmuntran och rätt svar till tre varierande positiva miner/tecken. Testet kräver pose 5 vid försök och pose 3, 4 eller 6 efter rätt svar. Faktiskt mobiltryck/musklick och rätt återkoppling provat i kärnreaktioner; samtliga sju panelers fulla browsermatris körs efter PR-uppdateringen.

### JAFLA-V2-FIGUR-005 – jämförelse visar fel förklaring
- 2026-12-22, P2, #618 d634739. Kärnreaktioner bild 4 och Rätvinkliga trianglar bild 2 byter enbart SVG och hoppar till slutsteget. Eleven kan då se beta plus ihop med texten för beta minus. Specialtriangelns vänstra spets ligger utanför bilden och flera kvoter saknar räkneled i figuren. Samordnade figur, steg och text, förtydligade beräkningarna och gjorde reglagebyte/reset till en sammanhållen förklaring. Chromium/WebKit vid 390 px godkände samtliga fem figurlektioner och begreppssökningar.

### JAFLA-V3-AVATAR-003 – avbrutet prov av elevens återkoppling
- 2026-12-22, P2, PR #618. I jafla/vecka3/check-integrated.mjs på cdb8667 bröts en sträng mitt i kontrollen av avatarens bild. En dubblerad avslutning låg kvar på d634739. Båda motorerna stoppades före integrationsprovet.
- Rättat i provet för Strålning möter materia, bild 1. Övningen öppnar. Chromium och WebKit verifierar startpose, uppmuntran vid fel försök och alla tre korrekta poser. 87 lektionsbilder, åtta hjälplägen och återställning passerade integrationskontrollen.

### MA3C-VT27-RT-001 – pedagogiska luckor i referenslektionen
- Upptäckt 2026-12-25. Bas: 4d0ef91a. Prioritet P2. Omfattning bild 1–10 och Jafla.
- Belägg: sidroller namngavs före elevens försök; definitionerna saknade valbar figurkoppling; bild 7 hade ingen reglerbar framåt/bakåt-koppling; BCD saknade isoleringsval; slutkontrollen prövade inte deltrianglar; Jaflas bild 4–6 hade generiskt algebra-/förkunskapsstöd.
- Rättelse på arbetsgren: sidvalsformulär med felåterkoppling, täljar-/nämnarmarkering, komplementvinkelbevis, funktionsval, extra algebraiska led, arcusreglage och DEG-kontroll, geometriskt oförändrade BCD-vyer, individuell kontroll av tre mål, 14 lokala begrepp och stöd med samma uppgiftsvärden.
- Status: Åtgärdad och lokalt verifierad; 30/30 i huvudmatris och 10/10 efter sista etikettflytten. Se överlämningsprotokoll. Ingen publicering eller AI-attest.

### MA3C-VT27-RT-002 – layout, dubblering och saknad bokverifiering
- Upptäckt 2026-12-25 vid rendering i Chromium/WebKit 390 px. Bas: arbetsgren ovan. Prioritet P2.
- Belägg: nya sidval saknade sammanhållen layout; tidigare vecka-2-script skapade ytterligare figurer för redan förbättrade huvudfigurer; aktuell bok s.218–220 finns inte lokalt. Uppgift–mål-kopplingar hade tidigare markerats utan kontroll mot uppgifterna.
- Rättelse: grid och 44 px sidval, ingen automatisk extrakopia i denna lektion (figurmodulen och panelens stöd bevaras), mål kopplas till verifierbara egna aktiviteter/slutkontroll. Uppgiftsintervallen och sidorna följer Jacobs uttryckliga uppdrag och aktuell planering; ingen ny attest av bokinnehållet.
- Status: layout/överflödig dubblering åtgärdad och lokalt verifierad. Bokverifiering kvar som öppen källlucka för oberoende slutgranskning. Se överlämningsfil.

### MA3C-VT27-RT-003 – etikett och fokusknapp i ändlägen
- Upptäckt 2026-12-25 genom faktisk bildinspektion/test. Prioritet P2. Bild 7 samt fokusknapp i WebKit vid 1280/1920 px.
- Belägg: vid 80° korsade hypotenusans etikett den branta sidan. Fokusknappen hade i WebKit mätt högerkant 1285 px i 1280 px viewport; klick träffade rullningslisten och öppnade inte panelen.
- Rättelse: hypotenusans etikett flyttas med en normal till sidan och ges fri marginal; figurernas etiketter förstorade. Enbart denna lektions flytande fokusknapp får 24 px marginal; dockad mobilknapp och gemensam fokusmotor oförändrade. Inget force-klick eller avaktiverad kontroll.
- Verifiering: riktad WebKit 1280, båda lägen, 748 kontroller PASS efter rättelse. Slutlig matris och skärmbilder redovisas i VT27-protokollet. Inga publiceringspåståenden.

- RT-003 slutkontroll: hypotenusanamnet flyttat fritt från sidan även vid lång svensk etikett; geometriassertion. Interna arcus-textrutor breddade; separat MathML-mätning. Ny VT27-matris 10/10, 7 700 kontroller; huvudmatris 30/30. Alla 108 gamla uppgifter matematiskt kontrollerade. Ingen slutgodkänd/publicerad status; källluckorna kvarstår.

### MA3C-VT27-RT-004 – lokal parallell teststart
- Upptäckt 2026-12-25; prioritet P3, status: observationspunkt för oberoende slutgranskning. Två samtidiga Chromium-mobilstarter saknade Jafla-knapp, utan fastställd orsak. Filer/fingeravtryck kontrollerade; samma produktversion passerade separata omtester utan ändring. Slutmatris med separata mobilstarter 30/30 och efterföljande VT27-omtest 10/10. Ingen spärr avaktiverad, ingen automatisk omtestdöljning. Följ isolerade CI-jobb på slutlig PR-revision; hävda inte fastställd produktorsak eller felfrihet i alla parallella testmiljöer.

### MA3C-VT27-CI-001 – Äldre kontroller efter pedagogisk ändring

Upptäckt i PR #622, revision d3237132, 2026-12-25. Prioritet P2. Status åtgärdad i testkod, ny CI inväntas. Figurkollen sökte en ännu dold sidetikett, frågeguiden förväntade sex i stället för fjorton begrepp och väntade inte på renderad lista. Standardkontrollerna jämförde mellanrum i MathML som innehåll. Före/efter-testet krävde även att den historiska vyn saknade överrullning vid 320 px. Den nya vyn kontrolleras fortsatt strikt. Omtestresultat finns i lektionens testprotokoll.

### Ma3c VT27 – vecka 2, slutgranskning 2026-12-25

- Exakta värden: vinkelbyte uppdaterar sidroller och vinkelmarkering. Tabellens varför-funktion visar rätt figur och kvot för varje värde. Nya etiketter använder MathML.
- Enhetscirkeln: huvudfigurens punkt på bild 2 placerad på radien. Etiketter och beräkningsspalt justerade. Geometrin visar signerade koordinater och positiva sidlängder.
- Jafla behåller gemensamma begrepp och har lokala förklaringar samt varierade korta reaktioner. Reducerad rörelse respekteras. Äldre uppgifter och facit bevarade.
- Riktade webbläsarprov och källkontroller redovisas i respektive testprotokoll. Slutlig PR-CI och Pages ska verifieras efter publicering.

### MA3C-VT27-V2-CI-001 – 2026-12-25

PR #623, första CI. Ett filglob i den nya arbetsgången startade öppengranskningen i stället för matristestet. Jaflas gemensamma regression väntade fem begrepp för exakta värden trots att elva lokala begrepp lagts till. Båda är rättade. Kapiteltestets synlighetskontroll använder även webbläsarens checkVisibility för MathML utan renderad ruta. Ny CI på slutlig revision ska verifiera ändringarna.

### MA3C-VT27-TRIG-001 – samtidig information och otillräcklig koppling till geometri
- Upptäckt 2026-12-25. Prioritet P2. Lektion Trigonometriska ekvationer, bilder 2, 4–9. Bas motsvarande main 8492e8588426484863ea65fe886d8a38429b87cf.
- Belägg i befintlig webblektion och lektionsuppdrag 4. Sex samband visas samtidigt, cirkelsteg och uträkning styrs separat, och intervalluppgiften saknar tallinje.
- Rättelse på arbetsgrenen. Koordinatval före spegling, kumulativ lösning och cirkel, en symmetri åt gången och dynamisk tallinje med båda serierna. Befintliga exempel, MathML-led och tabell bevaras.
- Jaflas förenklade intervallfigur hade olika skala för intervallets färgfält och punkter. Skalan är samordnad och regressionen kontrollerar att 390° ligger utanför och 510° innanför.
- Linux-WebKit 320 px rapporterade senare horisontell skroll på bild 5. Svarsfältets box-sizing, width och max-width är nu explicit bundna till behållaren. Layoutdiagnostik visade därefter att det långa MathML-ledet på bild 5 var 284 px brett och nådde till x = 343 px i en 320 px-vy. Kedjan är uppdelad i två fullständiga MathML-rader med samma värden och metod. Omtest krävs på denna revision.
- Mobilinspektion visade för små tallinjeetiketter. ViewBox och labelstorlek rättade och ny bild inspekterad. Status Åtgärdad, oberoende slutgranskning och publicering återstår.

### MA3C-VT27-TRIG-002 – uppmuntran knöts till korrekt svar
- Upptäckt 2026-12-25. Prioritet P2. Jafla vecka 3, app.js, trig-grenen. Användarens förtydligande anger att försök, frågor och uthållighet ska uppmuntras.
- Rättelse i trig-grenen. Samma glada miner och näven upp vid försök och hjälpval oavsett resultat. Matematisk återkoppling är saklig. Inga nya avatarbilder skapade. Sju befintliga miner återanvänds.
- Status Åtgärdad. Riktat webbläsarprov och bredare vecka-3-regression dokumenteras i överlämningen. Inte publicerat.

### MA3C-VT27-AREA-001 – höjd, mellanled och jämförelse behövde utvecklas
- Upptäckt 2026-12-25 på basen för PR 625, 42da4d16. Prioritet P2. Areasatsen, bilder 1–7 och 9.
- Befintlig webblektion saknade styrbar fastsidig triangel och gemensam höjdjämförelse. Inverslösningen hoppade över likvärdiga operationer i båda leden. Vinklarna 37°/143° saknade tydlig avrundningsmarkering i de äldre skisserna.
- Rättelse på arbetsgrenen. Konstruktion av höjd, fullständiga mellanled, lagerstyrd geometri, exakt arcsin(0,6) utan mellanavrundning, överlagring och enhetscirkelkoppling. Äldre skisser bevaras under tydligt märkt stöd för avrundade vinklar.
- Linux-WebKit 320 px rapporterade senare överskridande i de äldre jämförelseskissernas areaformel. Båda fallen har delats i en insättningsrad och en separat svarsrad med oförändrade värden och metod. Linux-omtest krävs.
- Visuell inspektion visade för små figurer och överlappande etiketter. Dynamisk viewBox, enklare figurmarkeringar och läsbar värdelegend införda. Lokal matris Chromium/WebKit passerar fem bredder, inklusive öppnade lösningar. Status Åtgärdad, CI och oberoende slutgranskning återstår. Ingen publicering.

### MA3C-VT27-AREA-002 – antal värdesiffror i trubbigt exempel
- Upptäckt 2026-12-25. Prioritet P2. Bild 5, sidorna 5,0 cm och 11,0 cm, vinkel 120°. Befintlig återkoppling angav 23,8 cm² trots två värdesiffror i kortaste sidans mätetal.
- Rättelse. Det befintliga värdet bevaras som mellanvärde. Slutligt svar 24 cm² med två värdesiffror och en förklaring har lagts till. Exempel, givna värden och metod bevaras.
- Status Åtgärdad och lokalt renderad. Ingen ny original-/bokattest. Källkort och granskning uppdateras i samma ändringspaket.

### MA3C-VT27-TRIG-003 – koordinatövning och Jaflas referensfigurer

- Upptäckt vid slutgranskningen 2026-12-26. Prioritet P2. Bild 2 och Jaflas trigonometrifigurer.
- Koordinatövningen visade sinus med 35° samtidigt som elevfrågan gällde cosinus −0,6. Jaflas referensfigur använde samma standardvärde även för andra uppgifter.
- Rättelse. Bild 2 börjar med cosinus −0,6 och spegling i x-axeln efter elevens val. Byte till sinus visar sinus 0,35 och spegling i y-axeln. Jaflas figurer följer nu aktuellt värde, vald referensvinkel och speglingsaxel. Axellinjerna slutar före figurtexterna så att de inte korsar etiketterna.
- Verifiering. Riktade prov kontrollerar koordinater, tecken och punkter för båda ekvationstyperna och exakta värden. Chromium och WebKit vid fem bredder passerade. Ursprunglig beräkningsordning och innehåll är bevarade.

## Fy1 vecka 2–3, didaktisk bearbetning 2026-12-26

Bas: deb876e4730e5c14195c6fb5ecad05ed1f7464f8. Arbetsgren utan publicering. Alla nedanstående ändringar behöver bekräftas i renderad vy före stängning.

- **FY1-V23-FIG-001**, P2, 9.4 bild 4 (`gemensamt/lektionsfigurer-vecka2.js`, inline Jafla). Verifierat: Na-22 i stödfiguren trots F-18 i genomgången. Åtgärdad: F-18 → O-18, positron och elektronneutrino, separata A/Z-kontroller. Numerisk och källkodskontroll PASS; browser återstår.
- **FY1-V23-FIG-002**, P2, 9.4 bild 7. Verifierat: Am-241 i stödfiguren till Al-27-uppgiften. Åtgärdad: samma Al-27 + He-4 → P-30 + okänd partikel, ett steg för A och ett för Z. Test av steg PASS; browser återstår.
- **FY1-V23-FIG-003**, P2, 9.4 bild 8. Fyra nukleoner illustrerade ett sammanhang som övergår till deuterium. Åtgärdad: en proton och en neutron både fria och bundna. Figuren byter inte partiklar. Källkod PASS; browser återstår.
- **FY1-V23-GRAF-004**, P2, 9.5 bilder 4–5, 12. Verifierat: punktkoordinater avvek från exponentiell modell och korten hoppade över två halveringstider. Åtgärdad: exponentiellt beräknad kurva och kontrollpunkter, fjärdedelskort. Symbolbyten A/N och fysisk observation förtydligade. Kod och numerisk kontroll PASS; browser återstår.
- **FY1-V23-KOPPLING-005**, P2, 9.6 bild 8. Modellåterkoppling visade andel passerad, inte dämpad. Åtgärdad: båda andelarna och tydlig separation av olika övningsvärden. Källkod/numerik PASS; browser återstår.
- **FY1-V23-DOS-006**, P2, 9.7 bilder 5–8. Tre storheter med närliggande notation och två samma enheter; rubrik benämnde definitioner/vikter härledning. Åtgärdad: progressiv representation av D, H, ε och motivering, Eriklösning oförändrad. Källkod/numerik PASS; browser återstår.
- **FY1-V23-QA-007**, P2. Lokalt Chromium saknar binär; WebKit saknas. Browser och visuell före/efter-inspektion ej genomförda. Appens lokala URL kunde inte nås i molnwebbläsaren. Utreds via PR-QA. Ingen färdig-/publiceringsattest.

### FY2-IND-V23-20261226 · P2 · Åtgärdad, kontroll återstår
- 2026-12-26, Fy2 induktion, bas 0d967a0. Vecka 2 och 3 hade samma ingång; veckokollens notation blandade U och tidigare ε. Tydligare elevstyrd förklaring av Lenz-riktningar, momentan spänning och de två stavmodellerna behövdes.
- Åtgärd: fortsättningslänk, återkallning och mindmap, klickbara härledningar, riktningstest och grafkoppling i fordjupning-v23.js. Sammanfattningen och fem kunskapskort synkade. Se induktion/KALLKARTA.md.
- Lokal browserstart blockerad av saknad Chromium-binär. CI och original-/bokslutkontroll återstår; ingen publicering.

### MA5-V3-LADA · 2026-12-27 · öppen
Ma5 kapitel 1, ladprincipen/index.html#generell, b5f5bae7. Frågan godtar bara 10 trots att 12 också ger garantin. Sol preciserar minimum och testar 9, 10 och 12 före stängning.

MA5-V3-LADA · lokalt verifierad i Chromium och WebKit, 9 ger motexempel, 10 ger garanti, 12 bekräftas. Publik kontroll återstår.
MA5-V3-JAFLA · 2026-12-27 · Ma5 kapitel 1, geometri och binar, v3 mot b5f5bae7. Sol fann olika rubriker i panelens källa och HTML. Synkade support.js och support-map.json, därefter PASS 87 bilder i check-integrated. Publik kontroll återstår.

MA5-V3-JAFLA · 2026-12-27 · Ma5 kapitel 1, geometri och binar, v3 mot b5f5bae7. Sol fann olika rubriker i panelens källa och HTML. Synkade support.js och support-map.json, därefter PASS 87 bilder i check-integrated. Publik kontroll återstår.

- Luna 2026-12-27: MA5-V3-LADA och MA5-V3-JAFLA omkontrollerade i isolerad kopia av PR #632. 9/10/12 och Jaflas geometri- och binärbilder verifierade med Chromium och WebKit respektive integrerat Chromium-test. Lokal rättelse verifierad, publik kontroll återstår.

### MA3C-V45-20261227 – trigonometri, pedagogiska fynd
- Upptäckt 2026-12-27. Bas 70e3912e25fe144279bd45c160119e61154c1311. P2. Sinussatsen bild 4: rubriken antydde ett komplett motstående par innan C beräknats. Rättad rubrik och bildspecifikt stöd.
- Sinussatsens två fall bild 2–6: tidigare modell ritade endast giltiga träffar; kompletterad med markerade ogiltiga träffar och förklaring.
- Cosinussatsen bild 5: statiskt räta fallet kompletterat med kontinuerligt vinkelreglage och jämförelse. Tillämpningar bild 1–6: Jafla-frågan om arcsin förtydligad och fallmarkering tillagd.
- Status: Åtgärdad, käll- och numerisk kontroll passerad. Faktisk rendering och elevpanel återstår. Se granskning/ma3c-vt27/vecka-04-05/.

## Fy1 v4–5 · 2026-12-27 · bas 70e3912e25fe144279bd45c160119e61154c1311

- FY1-98-08-MASSOR · Hög. I fusion-och-fission/lektion.js bild 8 uppmanades eleven att själv beräkna massorna utan synliga ingångsvärden. Tre värden ligger nu före stegen och i Jaflas första ledtråd. Kontrollerat i lokal mobilvy. Åtgärdad, inväntar slutgranskning.
- FY1-99-01-HAND · Medel. I medicinska-metoder/lektion.js bild 1 angav lärartext och källkarta en handbild som saknades i elevvyn. Egen schematisk hand och koppling till CT på bild 4. Åtgärdad, inväntar slutgranskning.
- FY1-99-07-KANAL · Hög. På bild 7 slutade banorna vid kollimatorn och texten på detektorn hade låg kontrast. Ny schematisk geometri med en detekterad foton och en stoppad. Jämförelsen med PET låg före det egna försöket och visas nu på begäran. Kontrollerat i mobilvy och Jafla. Åtgärdad, inväntar slutgranskning.
- FY1-98-99-BEGREPP · Medel. Standardlistan för respektive vecka 4-panel erbjöd bara ett begrepp. Sju respektive nio begrepp är nu knutna till lektionsbilderna. Två sökvägar provade i webbläsare. Resterande ingår i slutgranskningen.

### Luna · Fy1 v4–5 · 2026-12-27

- FY1-98-08-JAFLA · Medel. Massstödet slutade före omräkning och svar. Sex steg med fullständiga värden och resultat. Långa rader delades efter mobilkontroll i WebKit. Åtgärdad och omtestad.
- FY1-99-09-GAMMA · Medel. Gammakamerans modell ritade strålar med skilda startpunkter. Nu utgår strålarna från samma källa och stoppas vid kollimatorn eller når detektorn. Åtgärdad och omtestad.
- FY1-98-99-SOK · Medel. En hel fråga från ett begreppskort kunde ge osäker träff. Exakt kortfråga leder nu till kortets förklaring. Alla 16 begrepp, navigering och figurzoom omtestade i Chromium och WebKit.
- FY1-V45-MAIN · Medel. Huvudgrenen hade ändrats efter PR-basen. Jaflas delade register och källkontroller förenades med huvudgrenens Ma3c-ändringar. Inga Ma3c-lektioner ändrades av Fy1-rättelsen.

**FY1-99 / JAF-LOCAL-SYNC-001, PR #636:** GitHub-kontrollen upptäckte att den gemensamma begreppsguiden inte var synkad till de sju genererade Jafla-panelerna. Synkroniserade kopiorna och kontrollerade källdigesterna. Undervisningsinnehåll och uppgiftsbanker är oförändrade. Ny kontroll på nästa revision krävs.

**FY1-99 / FY1-22G7-001, PR #636:** Den äldre fokusregressionen jämförde gammakamerans modell med en äldre version. Versionsbindningen för medicinsk modell har uppdaterats till den granskade rättelsen i 35a72519. Hela den äldre källjämförelsen passerar lokalt. Ingen lektionsändring i denna rättelse.

### MA5-45 · 2026-12-27 · öppen
Sol, 27f2a5a. Ma5 kapitel 1. Planering 28 och 29 januari delar start, falltabell 1158 har oklart startvillkor och tvasatt har fristående likhet efter 10. Skilj ingångarna, hänvisa till villkor och återuppta hela termen. Kontrollera elevvy och källor före stängning.

MA5-45 · 2026-12-28 · Sol · lokalt verifierat. Villkor och avgränsning före tabellen på falltabell, fem fall och oberoende summa 860 728. Inget krav på bok för beräkningen. Fyra termer vid kontroll av platsval ger ledfråga. Direktlänkar och omstart verifierade i båda motorerna. Separat högerled i tvasatt fick fullständigt vänsterled. Publicerad kontroll återstår.

### MA5-45-LUNA-01 · 2026-12-28 · PR 638

- Bas ae9ad6cb320c0bcebde22a4359af90bea37bc078. P2. Räknestugans frågor nästlades i föregående fråga. Stängde varje frågeblock och kontrollerade sex syskon med separata ledtrådar och lösningar i webbläsare.
- Jafla publication sync och knowledge QA stoppade på binomialsatsens sex kort. Källan var bunden till råfilens Git-blob i stället för källkontrollens normaliserade blob. Granskade kortens innehåll mot respektive ankare och rättade bindningen. Inga AI-godkännanden tillkom.
- De äldre planeringskontrollerna jämförde mot tidigare undervisningsrevisioner. De två dagslänkarna och räknestugan finns nu som exakta ändringar i granskningsjournalen. Kontrollerna använder direkta frågerubriker så att ledtråd och lösning kan ha egna rubriker.
- Status: Verifierad och stängd. PR #638, merge c1c159e32753de22966fbecb1f5968d16931509c. PR-kontrollerna passerade. Pages och Ma5-resurser kontrollerades efter merge. Chromium och WebKit vid 390 och 1440 pixlar: dagslänkar, modeller, sex frågor och fyra Jafla-vägar. Veckokoll 5 februari är identisk med basen.


### MA5-45-LUNA-02 · Pilottestet öppnade dold återkoppling

- Upptäckt 2026-12-28 efter PR #638, Ma5 kapitel 1, `ma5/kapitel-1/qa/pilot.cjs` i merge c1c159e32753de22966fbecb1f5968d16931509c. P2, teknisk kontroll.
- Belägg: [Ma5-pilottestet](https://github.com/jacobflinder/Lektioner/actions/runs/52271505218) försökte klicka på dolt stöd. Äldre kontrolltext för strumpor och dagstyrt uppgiftsstöd stämde också dåligt med aktuell visning.
- Konsekvens och åtgärd: Ett fungerande elevstöd gav ett falskt testfel. Testet öppnar synliga sammanfattningar, kontrollerar båda dagarnas uppgiftsstöd och använder aktuell strumpåterkoppling. Versionsbindningen uppdaterades. Pilottestet körs även vid relevanta PR-ändringar. Lektioner och Jafla-innehåll är oförändrade.
- Status: Verifierad och stängd. [PR #639](https://github.com/jacobflinder/Lektioner/pull/639), merge 7289b55bc56e622769f9bb9e1965b595199ba4a4. Fullständigt pilottest och publiceringskontroll gröna i PR och efter merge. [Pages](https://jacobflinder.github.io/Lektioner/ma5/) lyckades för samma commit. Den breda webbkontrollen fick först HTTP 429 och ett webbläsaravbrott på andra kurser. Senaste körningen passerade.


### FY2-V45-SOL-01 · Växelström

- 2026-12-28, bas fba4006f810f0d762603c929c3b4d96f8f5c4802. P2: flödesgraf saknade tangent/punkt, värmejämförelse behövde föregå kvoten, modellering saknade egen graf och slutkontroll saknade generatorfråga.
- Rättat i arbetsgren. Kontroll av syntax passerad; browser och extern demo återstår. Ej stängd. Se granskning/fy2-v4-v5/01-vaxelstrom.md.


### FY2-V45-SOL-02 · EM-vågor

- 2026-12-28, P2: samtidiga representationer och utebliven stegvis Huygensfront. Rättat i arbetsgren. Katalogtest i föregående revision upptäckte föråldrad backfill-bindning för AC; uppdaterad här. CI-omprov och visuell granskning kvar. Ej stängd.


### FY2-V45-SOL-03 · Interferens

- 2026-12-28, P2: FY2-004-001 – arbetsrättelse neutral rubrik och färgfråga; samma 66 cm, 136 cm, 2 µm och lösning. Skärmstatus skiljs i tre fall; halvbredden dold före eget försök. Slutkontroll utökad med befintliga värden och L=200 cm. Syntaxkontroll passerad; verifiering mot original och bildtest kvar, FY2-004-001 inte stängd.


### FY2-V45-SOL-04 · Diffraktion

- 2026-12-28 P2: valfritt digitalt mätstöd saknades; jämförelse mellan gitter och hårstrå behövde göras explicit. Tre tomma inmatningsfält med validering och omräkning, utan lagring. Tidigare test som krävde noll digitala mätfält har ersatts enligt nya arbetsordern av kontroll av tre tomma värden och negativt/tomt fall, inga fasta historiska elevdata. Syntax passerad; browser och originalgranskning kvar.

- Omprov FY2-V45-SOL-02: projektorbild 3 i [CI](https://github.com/jacobflinder/Lektioner/actions/runs/52285909643) var strax över 1080 px. Faktisk skärmbild granskad, kortare elevfråga och kompakt projektorlayout. Omprov kvar. AC: nya numeriska etiketter i MathML.

- Omprov FY2-V45-SOL-03/04: äldre Del22F3/F4/F5 jämförde byte för byte med tidigare undervisningsrevisioner. Ursprungliga referenser och reparationer behålls; ny exakt arbetsreferens 853e42edbcb4a3836c324d4eebafbd58ba04a373 anges separat för jämförelsen av fokus och geometri. Interferensens nya JS kopieras till jämförelseinstansen, övriga beroenden fortsatt låsta. Jafla isoleras i fokusprovet, provas i egna kontroller. Detta är inte en lärarattest. Omprov kvar.

### Fy2 v4–v5, Sol – återtest 2026-12-28

- EM: höjdspill vid full återkoppling på bild 10 (projektor). Utmaningen flyttad till självständigt arbete, överflödig upprepning borttagen där samma fysik behandlas på bild 4. Återtest krävs.
- Interferens: WebKit 390 visade lång MathML-rad utanför kortet. Samma beräkningskedja uppdelad i tre rader. Återtest krävs.
- Växelström: tillgänglig grafetikett för effektivvärdet synkroniserad med Jafla. Återtest krävs.
- Diffraktion: historiskt fokustest mötte tidigare, orelaterad fotoelektrisk avrundningsändring i delad modellfil. Jämförelse knuten till exakt förgreningskälla fba4006; sidornas och övriga beroendens jämförelser bevaras. Återtest krävs.
- Jafla: neutraliserade färgledtråd, skiljde mellan ordning som saknas och som ligger utanför skärmen, separerade övningstal från slutkontroll samt förtydligade hårstråets mätgeometri. Återtest krävs.

Ingen merge eller lärarattest. Kvar: full visuell genomgång och originalfilm/bokkontroll enligt uppdragsdokumentet.

- Interferens, CI 371dd28: projektorn blev 1096 px på bild 4. Artefakt 18050590019 visar Jaflas felbanner vid `file://` eftersom källkontrollen kräver HTTP. Alla tre manifesthashar matchar GitHub exakt. Browser-QA körs nu mot den redan startade HTTP-servern och kräver aktiv Jafla-knapp innan skärmbilder; höjdgränsen 1080 kvar. Omprov krävs. EM-vågornas fyra Chromium-vyer och diffraktionsbrowser passerade på 371dd28.

### Fy2 v4–v5, omtest 2026-12-29

- 15 av 17 arbetsflöden passerade på 70ec272 (däribland alla tre fulla fokusmatriserna, diffraktionsbrowser, Jafla vecka 4, härledningar). Interferensens bild 10 med alla svar öppna blev 1126 px i 1920×1080 (artefakt 18050107530). Jafla aktiv, ingen felbanner. Minskat tomrum, ej textstorlek; samma led. CSS jämförs mot explicit arbetsrevision också i fokusregressionen.
- Jafla publication sync krävde påverkanspost för QA-filen; teknisk post med exakt checksumma tillagd. Ingen ändring av skydd eller publiceringsgrind.
- Jacob 2026-12-29: tidigare originalkontroll vid skapande får användas om original inte återfinns. Saknade originalfiler är därför inte själva en ny blockerare; nya innehållsändringar granskas fortfarande mot befintlig metod och källkarta. Ingen ny fysisk demoattest.

- AC: vid stora öppna svar på bild 3, 5 och 6 låg sticky navigationsfält över innehåll i skärmbilder 18051157014 och 18050597374. Bytt till normalt dokumentflöde; bred projektor får mer arbetsyta, steg i bild 6 ordnas tvåkolumnigt i bibehållen läsordning. Inget fysikändrat. Omprov på ny arbetsrevision.
- Diffraktion: tidigare browserartefakt 18050191971 visade förväntad Jafla-felbanner vid file://. QA över HTTP kräver nu aktiv Jafla och sparar båda mätfallen, utan att försvaga gamla kontroller.

- Interferens: omprov ca6250d PASS, artefakt 18096707071, 1920×1080 med alla svar och Jafla aktiv. Lässtöd oförändrat.
- Diffraktion: omprov 2b81289 PASS med aktiv Jafla, men artefakt 18096173739 visade för högt utvikt mätstöd. Layout omgjord till modell och beräkning bredvid varandra på projektor, mobilheader får brytas utan att täcka innehåll. Explicit omvandling från nm till m, samt m till µm; fem matematikled, samma beräkningsmetod, ingen avrundning i mellanberäkning. Regression kräver korrekt höjd och MathML. Omprov på ny arbetsrevision.

### MA5-68-J-01–04 · 2026-12-29 · P1 metod och ämne
Bas 98af6bb, jafla/vecka4/live-lessons.js. Öppna vid jämförelse med lektionerna.
1. Kongruens bild 10 byter tolvtimmarsklockan från kl. 1 till dygn. Återställ start, 83 varv och fyra steg.
2. Kongruens bild 8 byter insättning mot addition. Visa båda uttrycken i b och utveckla parentesen.
3. Talsystem bild 9 påstår att entalet flyttar i 1401 i bas åtta. Rätta vilka siffror som byter platsvärde.
4. Venndiagram bild 3 talar om ”positiva mängder”. Använd förenliga villkor för att förklara överlapp.

### MA5-14-6-NOLLA · 2026-12-29 · P1
Även själva lektionen i `ma5/kapitel-2/talsystem-med-olika-baser/index.html`, 98af6bb, bild 6 efter omvandlingen av 769, påstår att nollan behövs för att behålla entalet. Det är de två siffrorna före nollan som byter platsvärden. Föreslagen rättelse med jämförelsen 141 i bas åtta och 97 i bas tio. Öppen vid fynd. Åtgärdad och lokalt verifierad i Chromium vid 1280×800, se sol-ma5-v78.md. Publik kontroll återstår.

### MA5-68-VENN · 2026-12-29 · P2
Bas 98af6bb, Venndiagram, bild 7 i 390 px. Linjen för P går genom etiketten ”P · Pelle”. Lagt läsbakgrund bakom cirkelnamnen i trecirkeldiagram. Det nya testet valde först även den inledande tvåmängdsformeln vid kontroll av tre mängder. Begränsat urvalet till beviset och verifierat alla tre leden i båda lägen. Omprov av läsbakgrunden i Sols V6-protokoll.

### MA5-68-J-05–07 · 2026-12-29 · P2
- 98af6bb, kongruens bild 7. Chromium och WebKit når inte Jaflas frågor eftersom live-lessons.js har mellanslag mellan minustecken och etta som saknas i rubrikens textContent. Rätta kortets rubrik utan att lätta på kontrollen.
- Arbetsgren, alla sju. Vid lokal filöppning med WebKit kan panelen inte nås över filgränsen. Ladda endast kopplingen över HTTP(S). Gör källvarningen läsbar på mörk sidhuvudsbakgrund.
- Arbetsgren, mängdlära bild 1. Mobilbild visade tom yta ovanför startfrågan vid pekning. Ta bort konstgjord marginal, håll även omgivande figur i bild när utrymmet medger det.

### MA5-68-VENN-2 · 2026-12-29 · P2
Vid omprov med ny Jafla-varning på arbetsgrenen gick figurens underkant till 801,72 px i 1280×800, klassrum, Venndiagram bild 7. Minskade diagrammets maxbredd från 26 till 24 rem i mellanbrett klassrum. Se Sols protokoll för omprov.
- MA5-68-J-08, P2, arbetsgren, mobil klassrum. Luna fann i WebKit att fokusregeln tonade ned utpekade objekt. Höj specificitet för aktuellt block, flytta fokushandtag från klassrumsknapp. Kontrollera återställning.

MA5-68-VENN och MA5-68-VENN-2 verifierade och stängda lokalt 2026-12-29. I båda V6-sviterna passerar nu alla bredder och lägen. Se sol-ma5-v6.md för visuell kontroll.
- MA5-68-J-09, P1, arbetsgren, 12.2, 12.4 samt arbetsbilder. Första pekning i stängd lösning öppnade svaret. Välj synligt första mål och vänta med att öppna stängda avsnitt tills eleven begär förklaringen.
MA5-68-J-01–09. Sol har rättat och omprovat kort, versioner, pekningar och stängda lösningar i arbetsgrenen. Se Sol-till-Luna-Ma5-v68.md. Oberoende slutkontroll återstår.

### FY1-KURSSTART-03–04 · 2026-12-30 · P2
CI fann horisontell klippning av lutningsformeln Densitet bild 8 vid 390 px och sidöverbredd på SI bild 2 vid 320 px med Jafla. Sol delade likheterna i fullständiga rader, anpassade SI-tabellen samt panelens flexkontroller och förbättrade testets feldiagnostik. Omprov återstår.

### FY1-KURSSTART-LUNA-01–04 · 2026-12-30
- P2, begreppssvar: saknade stegvis motivering och kontroll av vanlig feltolkning. Kompletterat lokalt med frivilliga steg och jämförelse. Hela frågor om ms, nollor, rå och lutning har riktade kopplingar.
- P2, pekning: ljusguiden behövde precisare mål och separata avslöjanden. Prefix och avstånd har egna ankare, omvandlingarna visas i följd. Omprov i PR #645.
- P2, graf: skillnaderna behövde separata pekmål och aluminiumlinjen saknades vid direkt vattenval. Två riktade ankare och namngiven jämförelselinje införda.
- P2, QA: testet väntade på ett fjärde steg i SI-kuben som har tre steg. Testet rättat. Nya tekniska testfiler registrerade i publiceringskontrollen. Omprov på aktuell revision krävs.

### FY1-KURSSTART-LUNA-05 · 2026-12-30
- P2, den gemensamma Jafla-ingången syntes på Socrative och individuell målkontroll trots att lokalt stöd var stängt. Ingång och öppet hjälpfönster stängs nu lokalt på skyddade bilder. Webbläsarprovet kontrollerar växling, återgång och tangentbord. Se fy1-luna-kursstart.md för omprov och publiceringskontroll.

### FY1-KURSSTART-JAFLA-06 · 2026-12-30 · P2
I 217c4c5 var hjälpvalen samtidiga, förklaringarna korta och pekfiguren olik avataren. SI-systemet och Densitet får stegvis stöd nära valt innehåll, lokala figurer och avatar, samt snedstreck i sammansatta enheter. Horisontella bråk i beräkningar behålls. Vid mobilprov rättades en klippt kub och sökfältets bredd. Se PR för testresultat.

### FY1-KURSSTART-JAFLA-07–12 · 2026-12-30 · Sol till Luna
- P1, SI bild 7: avrundad frågetext för milligram stämde inte med facit. Fyra decimaler i frågan och lösningen. Lokalt omprov på samtliga tre mätetal.
- P1, tiopotenser: unärt minus tolkades före potens. Gemensam prioritering i beräkning och förhandsvisning, diagnos beroende på exponentens tecken. Lokalt omprov av −2², (−2)² och 10⁻³.
- P2, hela elevfrågor: riktade avsikter för 15 frågor enligt Astra, bevarad versal i M/m. Sökning går till förklaring med nya steg. Lokalt omprov av alla avsikter, webbläsarprov för knapp och Enter tillagt.
- P2, steg och härledningar: ljusets sträcka med 300 · 0,10 och 10⁶ · 10⁻³, materialets densitet via två punkter, volymen ensam och literomvandling. Pekgest flyttas till nytt led i fråge- och figurhjälp. Tidigare steg behålls och separat fördjupning kan väljas.
- P2, notation: native MathML i hjälpen även för Densitet, upprätta symboler med snedstreck i sammansatta enheter, verkliga bråk för storhetskvoter. Opartisk slutgranskning av synlig notation och layout återstår.
- Status: rättelser föreslagna i Sols gren. Luna ska kontrollera de nya webbläsarproven, den faktiska pekpositionen och samtliga krav i Astras arbetsorder före godkännande. Publicering sker först efter Luna.

### FY1-KURSSTART-JAFLA-13–16 · Luna · 2026-12-30
- PR #650, 965b714. Densitetens pektest förväntade sammanhängande text trots MathML-radbrytning. Ändrat till radbrytningstålig kontroll av samma förklaring.
- SI: hel fråga om ms och m/s gav en allmän begreppsträff. Ny stegvis jämförelse med särskild figur. Tvetydigt m ger två val.
- SI: sista nollan får jämförelse med ledande och mellanliggande nollor. Densitet: frågan om tyngst material får exempel med olika volymer. Branthet visas med två linjer i samma skala.
- Syntaxkontroll godkänd. Webbläsarprov för de nya fallen och publiceringskontroll följer på aktuell revision. Se fy1-luna-jafla-650.md.

### J17-SOL-01–07 · 2026-12-31 · PR 652 · Sol
- 01 P2, Ma3c bild 8, 51e959d: andra lokala frågan saknade egen ingång när föregående exempel öppnats. Rättat; båda motorerna passerade det särskilda provet 52928458859 på 6827c40.
- 02 P2, äldre J15-regression, 6827c40: det kumulativa innehållsprovet räknade den avsiktligt flyttade avatarens DOM-element som lektionsinnehåll. Jämför fortsatt hela övriga DOM-innehållet och kräv separat rätt pekmål. Omprov på ny revision krävs.
- 03 P2, Fy1 på 6827c40, faktiska artefakter j17-chromium/j17-webkit: enheten stod på egen rad i förhandsvisningen, dubbla knappar för ny uppgift efter rätt svar, små fält. Enheten ingår nu i samma MathML, avslutad räkneuppgift har en ny-uppgift-knapp, större inmatningsfält. Rätt svar får pekning vid nytt matematiskt led.
- 04 P2, Ma3c på 6827c40: tidigare uppmuntran och många generella val följde med vid lokalt steg. Rensa gammal uppmuntran, dölj generella val i den lokala vägen och återställ dem efteråt. Ny fråga (bild 9, isolering av a) får egen hjälp inklusive matematiska mellanled.
- 05 P2, SI och Densitet: korrekt numeriskt värde utan tillräcklig precision behöver särskild kontroll. Lägg till avrundningsvariant med sista nollan och exakt tre värdesiffror. 468 oberoende numeriska provfall i .github/qa/jafla17-unit.cjs passerar.
- 06 P2, Fy1 på 049e9a5, körning 52961042924: elev som lämnade en pågående övning för en förklaring såg inte återgångsknappen. Inför explicit ”Tillbaka till min uppgift” med oförändrat värde/enhet och markering att hjälp har använts. Nytt webbläsarprov för återgång.
- 07 P2, Ma3c bild 9, lokal operation/ekvation: de två frågorna kräver olika stöd. Separat första ledtråd, symboliskt bråk och multiplikation av båda led; steg visa/rulla tillbaka kontrolleras. Avgränsning: ingen generell fri CAS.
- Status för 02–07: rättelser i Sols gren; omprov och visuell kontroll på slutrevisionen krävs, se J17-protokollet. Ingen publicering.
- 08 P2, Ma3c bild 2, funktions-SHA cae0de4: den lokala figurhjälpen visar den aktuella kvadraten före diagonalen, men texten beskriver diagonal/kateter som om de redan visats. Handen står vid text, inte exakt figurdetalj. Behöver tillståndstrogen stegvis förklaring med riktad markering; kontrollera samtidigt fast navigering vid scroll. Båda motorerna har grön riktad funktionell matris 52961911997, vilket inte ersätter visuell/didaktisk rättelse. Öppen vid överlämning, STOPP för färdigstatus.

### J17-LUNA-09 · 2026-12-31 · P2 · PR 652
Densitet bild 7: ordet startavgift låg över taxins linje i bildartefakten från fa7114886a37bf454b2e17d73c79675bcba1325d. Flyttat etiketten under linjen och ovanför x-axeln. Korrigerad SVG renderad och inspekterad separat. Nytt webbläsarprov kontrollerar etikettens läge. Lokal matematik- och synkkontroll PASS. Omprov på kodrevisionen följs i PR #652, körning 52978571230. Ingen elevpublicering.

### J17-LUNA-10 · 2026-12-31 · P2 · PR 652
WebKit 390, Densitet bild 5 i klassrum och repetition: långa enhetskedjor gav dokumentbredd 410 px. Bildartefakt 18334994185 i körning 52978220945 visar klippningen. Delade kedjorna i fullständiga likheter med bevarade enheter och lade till ett webbläsarprov av sidbredden efter öppning. Ny webbläsarkörning krävs på korrigerad kod.

### J17-LUNA-11 · 2026-12-31 · P2 · PR 652
SI och Densitet: ordinarie lektionsstöd använde matematiska bråk även för rena enhetskvoter. Ändrat dessa till upprätta enheter med snedstreck i MathML. Storhetskvoter och räknebråk behålls. Lokalt prov av genererade lektionsdata, även dolda steg och sammanfattningar, passerar med .github/qa/jafla17-units.cjs. Ny webbläsarkontroll av den ändrade visningen krävs.

### J17-LUNA-12 · 2026-12-31 · P2 · PR 652
Efter ändrad enhetsnotation var tio källbundna kort och två lektionsposter inaktuella. Granskade kortens innehåll mot ändrad kod och jämförde genererad matematik före/efter med enhetskvoter normaliserade. De 103 respektive 105 uttrycken är matematiskt oförändrade. Uppdaterade källblobbar och lektionsfingeravtryck med granskningsnotis. Katalog-, sök-, publicerings- och synkprov PASS lokalt, även publiceringskontroll mot Astras bas. Inga nya AI-godkännanden.

### J17-LUNA-13 · 2026-12-31 · P2 · PR 652
I WebKit 390 gick peklinjen genom sidetiketten i Ma3c:s figurhjälp. Flyttade etiketterna i kvadrat- och triangelkonstruktionen och lade till ett webbläsarprov för varje steg. Syntax-, katalog- och synkprov passerar lokalt. Webbläsaromprov på den nya kodrevisionen återstår.

### J17-LUNA-14 · 2026-12-31 · P2 · PR 652
WebKit 390, SI bild 11: slutkontrollens långa MathML-likheter klipptes i bildytan. Likheterna har delats i fullständiga led utan ändrade mätvärden. Bildprovet kontrollerar nu även matematikens gränser mot bildytan. Sex källkort och berörda revisionsbindningar omgranskades och synkades. Lokala struktur-, katalog-, matematik- och synkprov passerar. Omprov i webbläsare återstår.

### J17-LUNA-15 · 2026-12-31 · P2 · PR 652
Densitet bild 6: figurhjälpen består av MathML utan SVG. Jafla pekade på bildtexten i stället för det nya matematiska ledet. Markerar nu det senaste synliga uttrycket och använder samma pekanimation. Riktat webbläsarprov tillagt. Omprov på den nya kodrevisionen återstår.

### J17-LUNA-16 · 2026-12-31 · P3 · PR 652
Riktat webbläsarprov: samma bild valdes i två lägen utan återställning. När steget redan var öppet doldes nästa steg-knappen och testet fick timeout. Provet återställer nu bilden före varje öppning. Omprov krävs.

### J17-LUNA-17 · 2026-12-31 · P2 · PR 652
WebKit 390, Densitet bild 2: den sammanhängande omvandlingen från meter per minut till meter per timme överskred bildytan i tre tillstånd i körning 52983438184. Delade likheten i två fullständiga likheter med samma faktorer och enheter. Fyra källkort och lektionsbindningen omgranskade och uppdaterade. Lokala matematik- och publiceringsprov passerar. Omprov i WebKit återstår.

### J18-LUNA-01 · 2026-12-31 · P2 · Åtgärdad
- Ma3c Exakta trigonometriska värden, bild 4. Den statiska SVG-triangeln i index.html hade höjd 255 och bas 361 i stället för en liksidig proportion. Den dynamiska konstruktionen använde korrekta proportioner. Reservbilden har nu bas 290 och höjd 251,147, med flyttade etiketter. Kontrollera statisk och dynamisk geometri i browserprovet.
- De fyra källkorten och deras källkarta är återbundna efter granskning av att endast SVG-geometrin ändrades. Vid första CI-omprovet upptäcktes den saknade kortbindningen. Lokala katalog- och publiceringsprov passerar efter rättelsen. Slutlig webbläsar- och publiceringskontroll återstår.

### J18-LUNA-02 · 2026-12-31 · P1 · Blockerad

Ma3c Exakta trigonometriska värden hänvisar till s. 221 och 4113–4119. Lärarens plan anger s. 221, medan en extern plan för 5000+ 3c 2021 anger s. 219 och en annan uppgiftsfördelning. Planerna kan avse olika upplagor eller urval. Den aktuella bokens relevanta sidor och samtliga deluppgifter har inte kunnat verifieras. Fy1:s sid- och uppgiftsintervall stöds av kursplaneringen och tidigare källkartor, men fullständig kontroll av deluppgifterna saknas även där. Verifiera aktuell upplaga och aktuella sidor innan publiceringsgrinden K10 stängs. Ingen sid- eller metodändring görs utifrån en extern plan ensam.

### J18-LUNA-03 · 2026-12-31 · P2 · Åtgärdad

Webbläsarproven 53011888977 och 53011888974 upptäckte att Jaflas öppningsknapp saknades i Ma3c. Den statiska triangelrättelsen ändrade HTML-filens Git-blob, men Jaflas källskydd hade kvar det tidigare värdet. Uppdaterade källskyddet och granskningspostens digest. Ett enhetsprov binder nu skyddet till den faktiska HTML-filen. Ny webbläsarkörning krävs.
### J18-LUNA-04 · 2026-12-31 · P2 · Åtgärdad

Pilotproven i Chromium och WebKit i körning 53014004596 valde första triangelns SVG, som hör till kvadratbilden, när den liksidiga reservfiguren skulle mätas. Provet avgränsas nu till bilden ”Den halva liksidiga triangeln”. Ett lokalt geometriprov ger sidlängderna 290, 289,9997 och 289,9997. Ny körning i båda webbläsarna krävs.

Omprovet [53016567041](https://github.com/jacobflinder/Lektioner/actions/runs/53016567041) passerade i Chromium och WebKit. Rättelsen av testets urval är verifierad.

### JAF-ALL-01 · 2026-12-31 · P2 · Åtgärdad

Gemensamma generatorer kunde erbjuda ett felalternativ som sammanföll med facit. Magnetkraftens riktning var omvänd i två normfigurer och i tillhörande svar. Rättade kontrollen, figurerna och facit. Svarstolkningen hanterar nu tusentalsmellanrum och små tal med tiopotenser. Enhetsnotation och bråk återges strukturellt i MathML. Generatorprovet täcker 3 888 fall i tre kodkopior och 384 normfall. Det omfattar även magnetkraftens riktning. Lektionernas centrala metoder har inte omprövats genom dessa tekniska prov.

### JAF-ALL-02 · 2026-12-31 · P2 · Åtgärdad

Strukturkontroll av 8 063 MathML-uttryck i 232 registrerade lektionssidor fann en saknad sluttagg för bråket under rottecknet i stavpendelns periodformel. Taggen återställdes och villkoret små svängningar förtydligades. Kontroll av taggar och antal delar körs nu vid ändringar i lektionskatalogen. Kontrollen verifierar struktur och omfattar inte en fullständig ämnesgranskning av varje uttryck eller varje fritextsvar.

### J18-SOL-20270101 · slutlig pilotkvalitet
2027-01-01 · P1/P2 · Åtgärdad (kod- och lokala prov; ny webbrendering återstår). Bas main e45d497613497dc5c6f9b9473e3d249497978ce8. Bara de tre piloterna.
- 01 P1 SI bild 2/4: kontrollfrågan för medelfart frågade efter sträckans samband. Ändrad till v=s/t, separat s=vt. Prefixfrågor skiljer km och mg. Bild 8 skiljer numeriskt mätetal från oförändrad fysisk volym.
- 02 P2 SI bild 6–7: enklare exempel om värdesiffror respektive grundpotensform korrigerade; g→mg färdigställs innan m→km introduceras.
- 03 P1 Densitet bild 6: enklare exempel visade massberäkning när volym söktes. Nu delas massan med densiteten och figuren visar antal cm³. Generatorfall med densiteten 1 kunde inte skilja rätt operation från fel operation; konflikt borttagen.
- 04 P2 Densitet bild 2,3,5,6,7: frågeknappen öppnade en generell bildförklaring. Nu visas frågans egna räknesteg, värden och motivering. Literfrågan på bild 4 behåller separat kubförklaring. Egen fråga om massa får multiplikation, volym division. Återkoppling om små numeriska felkandidater har relativ tolerans i stället för en fast nedre gräns.
- 05 P2 Fy1: måtts hela täljare/nämnare i MathML, samt riktad pekgest även vid visat lokalt mellanled; tidigare led bevaras. Enheter upprätt med solidus.
- 06 P2 Ma3c bild 2–6 och 8: Pythagoras tydlig likhet med sökt längd, kvoter vid båda vinklarna, full symbolisk tangenshärledning, invers och förlängning med 1. Konstruktionens sista nya räknesteg får egen pekgest, figuren lämnas utan gammalt pekmål.
- 07 P2 J18 kursminne: nytt uttryckligt lärarbeslut. Separat lokalt kursminne Fy1/Ma3c för visade avsnitt, ingen elevaktivitet registreras där. Elevminne oförändrat separat. Enhetsprov kontrollerar avgränsning, radering, läge och otillåtna koder; browseromprov behövs.
Se granskning/jafla-1.8-sol-kvalitet-20270101.md.

## J18-20270101-FRÅGA · tre piloter efter #658
2027-01-01. Webbversion bbadeea1. Åtgärdad, renderat omprov i pilotmatrisen.
- P1 Fy1 kap 2 Densitet bild 4/6, kursstart-jafla.js. Fyra frågor om massa, volym och densitet gav fel förklaring när givna storheter eller ordet delar styrde valet. Koppla verb till sökt storhet, visa enhetskub och kontrollräkning, skilj fysisk delning från division. Återblick till liter vid massafel flyttad till enhetsbyte.
- P2 Fy1 kap 2 SI bild 1/8, samma fil. Omvänd ordföljd missade tiopotens eller kubikenhet. Visa divisioner från ett och värdet efter varje steg. Justera förhandsvisningens MathML så enheten följer bråket.
- P2 Ma3c kap 4 Exakta värden bild 3/5/6/8, jafla17-exact-local.js. Bråk i löptext och hopp i rotförlängning. Visa kvoter och hela multiplikationen i MathML. Metod och ordinarie bilder bevarade. Kontroll i jafla17-unit och jafla18-browser.
- Sol omprov PR #659: den tidigare kontrollen ”Är 10^-3 negativt?” underkändes eftersom första steget inte besvarade teckenfrågan. Nu visas positivt tal och exakt värde direkt med MathML, därefter en division per steg. Testet behåller sin tidigare förväntan och kontrollerar även innehåll och MathML. Sex negativa exponenter kontrolleras separat. Ingen ny funktion eller ändring av minneslägen.
- Luna PR #659: visuell granskning visade att ett tidigare sökmeddelande kunde ligga kvar under ett riktat svar. Rensa sökresultatet när riktad hjälp öppnas. Nytt webbläsarprov ska kontrollera detta.

## Piloter efter #659
- SI. Ordet två före frågetecken missades. Samma tolkning för svenska talord och siffror i de sex negativa exponenterna. Subtraktion och okända uttryck ska inte få ett påhittat exponentvärde.
- Densitet. Skilj definition och enhet från räknefrågor. Tolka grafen före generella beräkningsverb. Visa avläsning, ändringar och kvot. Öva vidare på densitet med den befintliga lutningsuppgiften.
- Alla tre. Återställ Jacobs beslut om lokalt elevminne i 30 dagar, skilt från klassens kursminne. Bara förklaringskod, steg och dag i historiken. Omprov av omstart, lägesbyte, radering och avstängning. Originalens metoder, uppgifter och ordinarie bilder är oförändrade.

## Fy1 · vecka 2–8 · 2027-01-01 · Astra

Bas ecfbe041556ff895cda36783b0eadffa25e3f148. [Arbetsorder och omprov](fy1-v2-v8-astra-18.md). Webbstickprov i publicerad Hastighet, bild 1 i klassrumsläge. Publik version har inte identifierats med separat commit.

- FY1-V28-01 · P2 · Öppen (verifierat). Kapitel 3, Hastighet, bild 1. Öppna Jafla, skriv ”Varför delar vi med 3,6 när vi går från km/h till m/s?” och välj Hitta förklaring. Panelen jafla/vecka4/panel.html för live-vt27-fy1-kapitel-3-hastighet hittar ingen säker koppling. hastighet.js ger räkneinstruktionen. Komplettera orsak och frågeträff i lektionsstödet, prova båda riktningar och närliggande frågor.
- FY1-V28-02 · P3 · Öppen (verifierat). Kapitel 3, Hastighet, bild 1. Fyra synliga mfrac för enheter i starttext och mål. Se fy1/kapitel-3/hastighet/hastighet.js och fy1/kapitel-3/rorelse.js rad 7, 20–21. Sätt enheter med snedstreck. Kontrollera alla fem rörelsesidor inklusive axlar och verkliga matematiska bråk.
- FY1-V28-03 · P2 · Utreds (ej verifierat som fel i samtliga flöden). Kapitel 3, Hastighet, index.html rad 23. Till kursplaneringen pekar på #v2026-6 från direktöppnad lektion. Pröva tur och retur från #v2027-7 och bevara historisk användning. Kontrollera övriga återbesök på motsvarande sätt.

### Sol · PR #662 · delrevision
- FY1-V28-01: riktad lokal frågematchning och tre explicita beräkningsled lagda till, inklusive omvänd riktning. Node-prov PASS, webbläsarprov och dynamisk felsvars-/uppföljningskedja återstår.
- FY1-V28-02: enhetsnotation i gemensam rörelsekod, hastighet och storheter/enheter korrigerad. Omprov av alla faktiska bilder och modeller återstår.
- FY1-V28-03: historiska länkar oförändrade; ingen generell omdirigering som kan förstöra äldre planeringar. Utreds.
- FY1-V28-04: P2, öppet. De äldre panelerna saknar verifierad komplett 1.8-minnesintegration. Fullständig kursgemensam vitlista, lägesisolering, återblickar och styrning behöver prövas.
- FY1-V28-05: P2, öppet. Publication sync på ff9cd944 underkänd; källkort måste omgranskas mot ändrade undervisningskällor och nya fingeravtryck. Se Sols protokoll.

#### Fy1 v2–8, omprov 2027-01-02
- FY1-V28-01: föregående webbläsarmatris 16/16 riktade frågor passerade i åtta kombinationer, inklusive Hastighets fråga och anpassad felsvarsuppföljning. Åtgärdad, omprov på ny revision återstår.
- FY1-V28-02: mobilbild visar kvarvarande hårdkodade enhetsbråk. 93 rena enhetskvoter rättade i åtta källfiler. Källjämförelse PASS. Åtgärdad, visuell kontroll av nya revisionen återstår.
- FY1-V28-04: P2, reproducerad lägesbytesrace i sex av åtta körningar (53191575204). Åtgärdad i kod: tokenkvittering, isolering även av stängt stöd, nytt test av utkast. Avvakta omprov innan stängning.
- FY1-V28-05: föregående CI-synk PASS (53191575286), lokalt PASS efter senaste ändring. Aktuell CI-synk återstår.
- FY1-V28-06: P2, delad Fy2-panel saknar Fy1-modulen. Villkorsstyrd åtkomst rättad, Fy2:s webbläsaromprov återstår.
- FY1-V28-07: P2, fullständig korpus 53191575187 rapporterar en pageerror vardera i SI och Densitet. Öppen, feltext krävs; diagnostik tillagd utan att sänka kravet på komplett render.

- FY1-V28-04 · P2 · Åtgärdad i kod, omprov krävs. Mobilbild från 5ae42797 (53255621341) visar intern scroll i 520px iframe på äldre vecka 4-paneler. CSS vinner över height-attributet. Launcher sätter nu inline style.height som vecka 3; browserprovet assertar att hela innehållshöjden ryms.

- FY1-V28-08 · P2 · Åtgärdad, omprov krävs. Begreppsuppgifter hade generell felsvarsfeedback oavsett vilket alternativ eleven valde. 50 specifika ledtrådar för 25 befintliga frågevarianter. Källprov PASS, browserprov utökat till alla 26 riktade frågekort.
- FY1-V28-09 · P2 · Åtgärdad, omprov krävs. I vissa riktade figurer visades sista ledets svar i första steget. Successiv figursynlighet, särskilt räkneled och rörelsegeometri, rättad utan att ta bort tidigare steg. Sex uttryckliga prov och synk PASS lokalt; aktuella renderingsprov kvarstår.
- FY1-V28-10 · P2 · Åtgärdad i kod, nytt visuellt omprov krävs. Fem konkreta instruktioner kunde få elever att använda egen dator under lärarledd genomgång (9.6 bild 8; 9.9 bild 9; s–t bild 2; acceleration bild 6; v–t/a–t bild 7). Förutsägelse, parresonemang och modellprov bevarade; i klassrummet styr läraren sin skärm; i repetition prövar eleven själv.
- FY1-V28-11 · P3 · Åtgärdad i kod, nytt visuellt omprov krävs. 9.7 bild 7: automatisk MathML-konvertering placerade ordets genitiv-s utanför MathML. Talet 0,005 förblir MathML; hela ordet procentenheters sätts som vanlig text. Detta ändrar inte riskmodellen.
- FY1-V28-12 · P1 · Korrigering av överföring krävs före sampublicering. CI 53267006422 underkände källdigester för Newton 2, 9.5 och 9.4. GitHub-blobkontroll visade korrupta offline-HTML-kopior (binära bytes mitt i JavaScript) trots korrekta lokala kopior. Jämförelse av samtliga 66 ändrade PR-filer visade exakt tre avvikelser. De tre giltiga lokala kopiorna godkändes i synkprov och JavaScript-syntaxkontroll; överförs på nytt med kontroll av varje Git-blob-SHA. Ny CI-granskning krävs.
- FY1-V28-13 · P1 · Åtgärdad, browseromprov krävs. Fy1 vecka 4–5 granskning 53267006423 gick inte vidare på grund av avstängd Jafla-knapp i 9.8/9.9. Två statiska källfingeravtryck i vecka4/launcher.js hade inte synkats efter lektionsrättelserna. Uppdaterat endast de två korrekta SHA-256-värdena. Ny regression verifierar alla 42 statiska källbindningar; dessutom 205 livebindningar oförändrat PASS. Versionsskyddet har inte avaktiverats.
- FY1-V28-12 och 13: på 1d597a6a godkända i GitHubs publiceringssynk 53272093578, korpus 53272093556 och vecka 4–5 53272093555. GitHub-filer byteverifierade (66/66).
- FY1-V28-14 · P2 · Åtgärdad, omprov krävs. I alla åtta webbläsarkombinationer på 53272093558 passerade frågeflöden, 372 bildbesök per kombination och minnesprov, men navigering från vecka 2 till vecka 3 misslyckades: direkt hashbyte på redan öppen planeringssida öppnade inte rätt veckodetalj. Samma öppningsfunktion vid start och hashchange, utan att förstöra övriga veckor.
- FY1-V28-15 · P2 · Åtgärdad, omprov krävs. Jafla 1.5:s figurprov 53272093626 fastnade på ett befintligt exakt begreppsval. Ett specifikt Fy1-frågekort kunde fånga själva begreppsordet före begreppsmenyn. Exakt begrepp/definitionsfråga har nu företräde vid konflikt; riktade varför-frågor behåller sitt frågekort. Alla sju lokala paneler synkade.
- FY1-V28-16 · P2 · Åtgärdad i regressionsunderlag, omprov krävs. Del22G7 53272093575 jämförde aktuell 9.4-sida med en äldre källkopia utan de tillåtna MathML-mellanrummen; den redan exakt jämförda typografirättelsen behövde tillämpas även på historiska visualiseringskopian. Week4 53272093588 saknade motsvarande exakta källtransformation och uppdaterad manifesthash för två tidigare granskade lektioner. Inga jämförelser av övrig DOM, geometri eller källbytes tas bort.
- FY1-V28-17 · P1 · Åtgärdad, omprov krävs. PR-head 9c181369: fem testsviter (Fy1 v2–8, Jafla week 4, normstöd, pilot 1.7, Ma5 v6–8) stoppade av stale live-source-versions.json före browserprov. Kapitel 2 separat timeout på återaktivering av den delade Jafla-knappen (lesson-luna-kursstart.cjs:203), förenligt med samma versionskonflikt. Generatorn uppdaterar exakt två SHA-256 för ändrad lokal begreppsguide (SI och Densitet). Inga avaktiverade hashkontroller. Huvudsakliga källtestet kör nu även live-manifest- och offline-synk samt jämför statiskt manifest med launcher. Omprov krävs för timeouten, ej förmodad PASS.
- FY1-V28-15/16: på 9c181369 godkända i Jafla 1.5 53287762747 respektive Del22G7 53287762707; Week4 återstår efter manifestreparation. Publiceringssynk 53287762677, korpus 53287762726 och Fy1 v4–5 53287762867 PASS.
- FY1-V28-17: på f3eb7d7e godkända GitHub-prov inkluderar publiceringssynk 53291317290, normstöd 53291317407, kapitel 2 53291317400, pilot 1.7 53291317246, korpus 53291317260, vecka 4–5 53291317384. Live-manifestet i synk.
- FY1-V28-18 · P2 · Åtgärdat i källtest, omprov krävs. Week4 53291317249 underkände 9.9:s data: typografihjälparen tillämpades även på 9.9 som inte ingår i dess explicita källmängd. Historiska 9.9-blob 54497562f8c364d24f8fe72653e2de80770a7d93, jämförd byteexakt efter endast godkänd klassrumsformulering, PASS. Hämtade och SHA-kontrollerade alla 24 unika historiska filer i testet; hela oförkortade check-source.cjs körd med dessa källor som git show-underlag: PASS 42 källfiler, 98 explicit mappade bilder, lika runtime/manifestfingeravtryck. Ingen ändring av lektionsdata, inget undantag från källjämförelsen.
- FY1-V28-19 · P2 · WebKit-planeringsomprov krävs. Matris 53291317263: Chromium 1920 och 1280 PASS inklusive alla 18 länkar och de tre frivilliga spåren; WebKit 768/1280/1920 passerade alla 16 specifika frågeflöden, 372 bildbesök och minnesprov men fick timeout i väntan på avslutad navigation till 9.6 från planeringen. Direktbesök av 9.6 PASS. Testet synkroniserar nu klick med uttrycklig destinations-URL och DOMContentLoaded; väntar fortfarande på synlig aktiv bild och kräver dessutom att GM-demonstrationens startknapp faktiskt finns i dess iframe. Full-load-direktproven kvarstår. Loggar aktuell rutt, pageerrors och misslyckade requests vid fel. Inte attest att Safari-problemet är löst förrän omprov godkänt.
