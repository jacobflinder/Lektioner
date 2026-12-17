# Jafla 1.5 – pedagogisk och teknisk kravspecifikation

**Version:** 0.9, 2026-12-16. **Status:** kravbas för utveckling och granskning av sju referenslektioner; ännu inte slutgodkänd standard för alla kurser. Lärarens beslut om att fastställa standarden kommer efter granskning och elevprövning. Inget i detta dokument är en attest om att en funktion redan är färdig.

## Uppdrag, omfattning och källhierarki

Jafla ska hjälpa eleven att bli så kunnig och självständig att eleven till slut kan lösa uppgiften utan Jafla. Lektionsspecifik handledning först, inte en generell AI som svarar på allt. Gemensamt gränssnitt, matematikmotor, diagnostik och säkerhetsmodell; ämnesspecifika uppgifter, förklaringar, figurer och missuppfattningar. Jafla 2.0 och kunskapsbiblioteket behålls som separata utvecklingsspår.

Läs [AGENTS.md](../../AGENTS.md), [pedagogiska grundkrav](kravspecifikation.md), [K01–K26](../../granskning/gemensam-checklista.md), [figurkrav](../../granskning/figurer-interaktioner-instruktion.md), [fokuskrav](../../granskning/fokuslage-kravspecifikation.md) och [sampublicering](../kunskap/PUBLICERING.md). Dessa krav gäller parallellt. AI-specifika drift- och modellkrav i grunddokumentet tillämpas när AI faktiskt ansluts; 1.5 är avsiktligt deterministisk och lokal. Originallektion och senare uttryckliga lärarbeslut styr metod, innehåll, notation, ordning, villkor och aktiviteter. Vid konflikt: STOPP, dokumentera och lös med läraren. Ingen gissning eller alternativ matematisk norm.

Referenspaketet är Newtons andra lag, Kärnreaktioner, Rätvinkliga trianglar, Exakta trigonometriska värden, Enhetscirkeln, Aktivitet och halveringstid samt Induktion. Sex av dem tillhör vecka 2, 11–15 januari 2027; Newton är tredje piloten. Utveckla alla sju sammanhållet, granska alla, åtgärda gemensamma fel i alla berörda moduler och först därefter publicera. Denna arbetsordning är ett uttryckligt undantag för referenspaketet från den äldre regeln om en lektion i taget. Utöka inte utrullningen innan referenspaketet är granskat och läraren fastställt standarden.

## Kontrollerbara krav för 1.5

Varje krav ska redovisas per lektion med konkret belägg på aktuell revision. ID J15-01–J15-24 är nya gransknings-ID:n, inte en ersättning för K01–K26.

| ID | Krav | Godtagbart kontrollbevis |
|---|---|---|
| J15-01 | Lektionsspecifik källkarta, bild för bild: varje central definition, sats, härledning, metod, representation och elevaktivitet får rätt stöd eller motiverad ej tillämplighet. | Källplats, version, bild, stödfunktion och luckor dokumenterade. |
| J15-02 | Metodtrohet: lärarens etablerade ordning, notation och teckenkonventioner. Centrala samband före tillämpning; inga ogrundade specialfall eller konkurrerande metoder. | Oberoende jämförelse med original och aktuellt kursunderlag. |
| J15-03 | Tydliga fullständiga förklaringar på elevspråk. Besvara varför, inte bara hur. Inga avbrutna meningar, vaga standardsvar eller irrelevant text. | Läs samtliga bildförklaringar och återkopplingsvägar; kontrollera renderad slutsats. |
| J15-04 | Stöd vid svårighet, sammanfattning, förkunskap, enklare exempel, egen uppgift, självtest och utmaning där ämnesinnehållet motiverar det. Inte lösningshjälp på skyddad slutkontroll eller bedömning. | Prova varje erbjuden väg på varje relevant bild. |
| J15-05 | Egna matematiska elevsvar där uppgiften lämpar sig; komplettera flervalsfrågor med egna svar, även flera lösningar när uppgiften kräver det. | Testa korrekta och felaktiga skrivsätt, ordning, dubletter, saknade lösningar, intervall och återställning. |
| J15-06 | Läsbar matematikinmatning: svenska decimaltecken, bråk, rötter, potenser, parenteser och relevanta symboler; förhandsvisning återger inmatning, inte facit. | Mobil, tangentbord och beröring; MathML granskas visuellt. |
| J15-07 | Svarskontroll skiljer exakt värde, begärd form, avrundning, enhet, domän/villkor och samtliga lösningar där relevant. Godta likvärdiga uttryck inom motorns verifierade område. | Oberoende matematiska testfall, gränsfall och otillåtna uttryck. Inget numeriskt stickprov som bevis för generell algebraisk ekvivalens. |
| J15-08 | Okänd syntax eller osäker matematisk jämförelse bedöms inte som fel eller rätt utan tydligt besked och väg vidare. | Testa tvetydiga uttryck, noll i nämnare, otillåten syntax och icke stödda uttryck. |
| J15-09 | Kartlägg vanliga missuppfattningar per central uppgiftstyp, inklusive fel metod, sidroll, riktning, tecken, enhet, algebra och avrundning där relevant. | Felsvarsmatris med exempel, feedback och oberoende kontroll; redovisa täckningsluckor. |
| J15-10 | Riktad återkoppling vid kända felsvar utan att påstå sig veta hur eleven tänkte. Korrekt svar går före överlappande felkandidat; flera möjliga fel leder till diagnostik. | Testa kända, avrundade, överlappande och tvetydiga felsvar. |
| J15-11 | Vid oväntade fel: fråga om relevanta mellanled, en fråga i taget. Undersök faktiska elevbeslut, inte bara slutsvar. | Avsiktligt oväntat fel i varje uppgiftstyp; rätt, fel och otolkbart mellanled prövas. |
| J15-12 | Ge ämnesspecifik hjälp på mellanledet som eleven har svårt med; backa till förkunskap med enklare exempel, vid behov figur eller modell. | Pröva fel mellanled, hjälp, omförsök och uttrycklig överhoppning med stöd. |
| J15-13 | Eleven kan pausa diagnostiken och återgå till sitt oförändrade ursprungssvar. Stöd får inte ersätta elevens svar eller automatiskt markera kunskap som behärskad. | Webbläsartest av paus, återgång, omförsök och nytt uppgiftstillstånd. |
| J15-14 | Fullständiga, kumulativa lösningsled; ett betydelsebärande elevbeslut i taget där lämpligt. Varje nytt steg läggs till de tidigare; det ersätter aldrig ett redan visat steg. Hela lösningen växer fram och finns sammanhängande tillgänglig när sista steget visas. Figuren utvecklas på samma plats. Avsluta med motiverat svar, enhet och tolkning där relevant. | Kontrollera hela lösningskedjan och att alla tidigare led finns kvar efter varje nytt steg, inte bara slutvärdet. |
| J15-15 | Inga förtida facit i figur, förhandsvisning, etikett, ledtråd eller annan visning. Fullständig lösning kan öppnas avsiktligt vid vanlig övning. | Granska före/efter varje betydelsebärande visningssteg. |
| J15-16 | Visuellt behov bedöms på varje bild. Figurer, grafer, simuleringar och interaktivitet används där de stärker förståelsen, inte som dekoration. | Bildvis behovsinventering och motiverade val. |
| J15-17 | Ämneskorrekt geometri, skala, riktningar, etiketter och axlar. Figur och matematik använder samma värden och notation. Figuren byggs vidare på samma plats när lösningen utvecklas. | Oberoende beräkning, faktiska skärmbilder i varje relevant steg. |
| J15-18 | Interaktion har ett tydligt elevsyfte: förutsäg, förändra, observera, förklara. Reglage uppdaterar relevant grafik och matematik synkront; start/paus/reset där lämpligt. | Testa ändlägen, mellanlägen och kombinationer; inspektera resultat. |
| J15-19 | Varierade uppgifter med samma centrala färdighet och verkligt varierad svårighetsgrad där progression erbjuds. Stöd minskar efter visad förståelse. | Testa generatorernas variation, nivåskillnader, dubbletter och rimliga uppgiftsvärden. |
| J15-20 | Efter stöd: erbjud ny självständig uppgift. Skilj rätt med hjälp från rätt vid eget försök; undvik säker kunskapsdiagnos från få svar. | Testa övergång från stöd till ny uppgift och oberoende försök. |
| J15-21 | Gemensam återanvändbar kod, lokala ämnesmoduler, reproducerbar byggning och synkkontroll. Modern matematikmotor får användas först efter avgränsad korrekthets-, säkerhets-, licens- och kompatibilitetsgranskning. | Synkdiff, beroendeversioner och tester; inget påstående om infört CortexJS före faktisk verifiering. |
| J15-22 | Lokal webbläsarkörning utan generativ AI, API-anrop, elevinloggning, elevsvar till server, extern kodladdning eller persistent elevprofil. Säker parser, inga godtyckliga koduttryck. Bedömningssekretess och huvudmannens dataskyddskrav gäller. | Nätverks-/lagringskontroll, säkerhetstest, CSP/sandbox och granskning av publicerat innehåll. |
| J15-23 | Faktisk webbläsarfunktion och visuell läsbarhet: Chromium/WebKit, 390/768/1280/1920 px, relevanta klassrums- och repetitionsvyer. Fokusläge enligt K18 där tillämpligt. | Körd testmatris, inspekterade skärmbilder, alla relevanta tillstånd, tangentbord, mobil och återställning. |
| J15-24 | Gemensam felrättning, fullständig ämnesgranskning, regression, versionsbunden sampublicering och slutrapport. Elevprövning och självständig kunskap mäts separat från användning/nöjdhet. | Fellogg, K01–K26 och J15-protokoll, publicerad revision och lärarens beslut om ny standard. |

## Elevens läsbelastning – förtydligande 2026-12-16

Lärarens uttryckliga förtydligande: eleverna ska läsa mindre på rätt sätt. Det är den onödiga informationsmängden, inte textlängden i sig, som ska minska. En uppgift kan behöva mer text för att få ett meningsfullt sammanhang, tydliga villkor och matematiskt djup. Tillämpa detta inom J15-03, J15-11–15, J15-16 och J15-23 samt fokuskraven K18.

- Granska text efter funktion. Bevara och vid behov utveckla uppgiftstext, ämnesförklaringar, resonemang, villkor, notation och fullständiga lösningar. Ingen mekanisk ordgräns eller förkortning som gör uppgiften mindre begriplig eller mindre utmanande.
- Första vyn visar den fullständiga uppgiften, relevant figur/matematik och nästa möjliga elevhandling. Minska framför allt upprepade inmatningsinstruktioner, generella metakommentarer, överflödiga rubriker och annan information som inte hjälper eleven i det aktuella läget.
- Vid felsvar: riktad återkoppling och en diagnostisk fråga åt gången. Följdfrågan upprepar inte återkopplingen. Längre motivering och förkunskapsstöd finns tillgängliga vid behov.
- Matematik och figurer bär information där de är tydligare än löptext. Undvik upprepning utan didaktisk anledning. Bevara komplett lösningskedja och motiveringar; tidigare mellanled finns kvar.
- Fokusläget ska även kunna användas i Jafla när läraren visar Jafla under lektionen. Följ befintlig fokusstandard enligt K18 (20 % synlighet som standard för inaktiva block, justerbart reglage, klickbar växling, inklusive matematik och grafik). Kontrollera befintligt stöd innan tekniska ändringar; ingen konkurrerande fokusfunktion.
- Vid självständigt elevarbete är en naturligt begriplig grundvy en pedagogisk ambition, inte ett separat obligatoriskt godkännandekrav. Om fokusläget verkar behövas för att förstå ett enskilt steg i en stegvis lösning är det en signal att bedöma informationsmängd, upprepningar och stegets avgränsning. Det är inte automatiskt ett fel eller publiceringsstopp.
- Bedöm läsbelastningen i respektive sammanhang. Bevara fullständig uppgiftstext, nödvändiga motiveringar och kumulativa matematiska mellanled; dela inte upp en sammanhängande lösning mekaniskt. Lärarens användning av fokus i Jafla är önskvärd även när elevvyn redan är väl utformad.

Första kodgranskningsfynd: `jafla15-ui-template.js` visar en längre generell inmatningsinstruktion före första svaret; semikoloninstruktionen för två vinklar upprepas i etikett, platshållare och brödtext. Föreslagen åtgärd: kort instruktion nära svarsfältet; detaljer på begäran. Granska gemensamma och Newton-specifika UI-varianter samt synkade paneler. Fyndet är ännu inte visuellt verifierat eller åtgärdat. Samordna UI-ändringar med Codex före synk.

## Granskningsrutin och stoppregler

1. Källkarta och bildinventering först. För varje bild: vilket stöd behövs, vilka beslut ska eleven kunna fatta, vilka missuppfattningar kan uppstå, vilken representation hjälper? Markera motiverad ej tillämplighet; egna svar eller animation krävs inte mekaniskt på samtliga bilder.
2. Förbättra gemensam motor och berörda lektionsmoduler tillsammans. Varje generellt fel leder till motsvarande kontroll i alla sju. Bevara ordinarie lektion, tidigare elevaktiviteter och godkända metoder.
3. Kör oberoende ämneskontroller av uppgiftsgeneratorer, svar, felsvar, mellanled och modellvärden. Självtest av generatorns eget facit är inte tillräckligt som oberoende verifiering.
4. Inspektera faktiska skärmbilder och prova elevdialoger. Testresultat, innehållskvalitet och elevnytta redovisas separat. Källkod, syntax och gröna statiska tester räcker inte.
5. För varje krav: PASS med belägg, ÅTGÄRD KRÄVS, BLOCKERAD, EJ KONTROLLERAD eller EJ TILLÄMPLIG med motivering. En enda blockerande brist stoppar ny publicering. Registrera alla fynd i [FELLOGG](../../granskning/FELLOGG.md). Publicera referenspaketet först efter godkänd gemensam granskning och lärarens klartecken; kontrollera sedan den faktiskt publicerade versionen.
6. Utvärdera med elever: begriplighet, användbarhet, självständigt genomförda nya uppgifter och i möjligaste mån ordinarie Veckokoll utan Jafla. Positiva elevomdömen är viktig återkoppling men inte bevis för lärandeeffekt. Ingen obligatorisk elevdatainsamling eller ändrad bedömning utan beslut och dataskyddsprövning.
7. Om läraren efter detta godkänner resultatet, fastställ version 1.0 av denna kravspecifikation som gemensam produktionsstandard för framtida Jafla 1.5-moduler i alla fem kurser. Inga nya moduler betraktas som godkända genom att bara ärva motorn.

## Aktuell status, inte del av kravuppfyllelsen

Se [veckans arbetsprotokoll](../../granskning/jafla-v2027-02-utkast.md) och [PR #571](https://github.com/jacobflinder/Lektioner/pull/571). Vid dokumentets upprättande finns 7/7 arbetsmoduler, 44 bildkopplingar med egna svar och diagnostik, 1584 generatorfall och 4688 diagnostiska frågeinstanser. Detta är inte 7 slutgodkända lektioner. Full ämnes- och visuell granskning, webbläsarverifiering, FY2-003-001 och sampublicering kvarstår. Ingen ny elevpublicering eller AI-attest. CortexJS är en kandidat, inte en verifierat införd komponent. 
