# Jafla 1.5 – vecka 2 och tredje piloten

**UTKAST – STOPP för sammanslagning/publicering.** Gemensamt paket för sju lektioner: vecka 2 (sex) och Newtons andra lag (tredje piloten). Fyra nya paneler är kodmässigt anslutna; de två befintliga piloterna ingår nu också. Jafla 1.5 har tillförts på valda bilder i samtliga sex paneler. Ingen ny elevpublicering. Källgranskning, metodtrohet, K01–K26, mobil- och webbläsarkontroll, och sampublicering återstår. FY2-003-001 är fortfarande öppen. Källkort/godkännanden har inte uppdaterats.

## Beslut 2026-12-16: lektionsspecifik handledning först

Utveckla avgränsade, lektionsanknutna moduler med gemensam matematikmotor, inmatning, återkoppling och säkerhetsmodell. Utvärdera självständiga färdigheter inom varje område, inte förmågan att få rätt svar med stöd. Kunskapsbiblioteket och Jafla 2.0 behålls som separata framtida utvecklingsspår. Inga nya fria AI-frågor eller serverberoenden i 1.5. Ingen elevpublicering före gemensam granskning.

### Newtons andra lag
Webbkällan `fy1/kapitel-4/newtons-andra-lag/newtons-andra-lag.js` blob `ea5ee47871142cd74cf82bffdff52b95b1d4ed80`. Befintlig pilotpanel behålls; tillägg på bilder 1–8: vilofriktion, resultanten i demofallen, kraftlagen, tryck/friktion, krafter längs linje med gram→kg, vinkelräta olika/lika krafter, hela vagnsystemet och sedan vagnen ensam. Egna svar, matematikförhandsvisning, symbolknappar, ledtrådar, lokala uppgiftsvarianter och kumulativa lösningssteg med kraftfigurer. Lektionsmålens avstämning har inte öppnats för lösningshjälp. 288 generatorfall kontrollerade, samt nio fasta räknefall. Original-PDF/film kunde inte återfinnas i aktuell filåtkomst; befintlig webblektion och pilot utgör arbetsbaslinje, inte nytt källgodkännande. Fullständig ämnesgranskning och visuell kontroll kvarstår.

Totalt 41 bildkopplingar med egna svar i sju moduler; 1476 generatorfall (inte unika uppgifter). CortexJS är fortfarande en kandidat för kontrollerad bygggranskning, inte inkopplad i elevpanelen.

## Jafla 1.5, första implementationen (sex januarilektioner)

| Lektion | Bilder med egna svar | Antal |
|---|---|---:|
| nuclear | 1, 3, 8, 11, 12 | 5 |
| triangle | 4, 5, 6, 8 | 4 |
| exact | 2, 3, 5, 6, 7, 8, 9 | 7 |
| circle | 3, 4, 6, 7, 8, 9, 13 | 7 |
| decay | 4, 6, 7, 8, 10 | 5 |
| flux | 8, 19, 20, 21, 22 | 5 |

Totalt 33 bildkopplingar. Motorn hanterar rationella tal och enskilda rationella rotuttryck med begränsad grammatik; inte ett allmänt CAS eller fri texttolkning. Svenska decimaltecken, exakta värden, rationalisering, avgränsade numeriska svar och kända felsvar stöds. Inga elevsvar skickas eller lagras. Svårighetsgrad justeras i vissa generatorer; andra varierar främst uppgifternas parametrar. Hjälp, omtag och stegvis lösning finns, men detta är inte en fullständig kartläggning av elevens kunskap. Källa: `jafla/pedagogik/jafla15-runtime.js`; originalimplementation, inte kopierad från Gash. Inline-kopior i sandboxade paneler. Ingen generell algebraisk ekvivalenskontroll eller bildtolkning.

Maskinell kontroll i utvecklingsmiljön: 1188 genererade fall (12 index × 3 nivåer × 33 bildkopplingar, inte lika många unika uppgifter) med svarstest; parser- och aritmetikstickprov; alla sex panelskript syntaxkontrollerade. Samma runtime-källa verifierad i alla sex. Oberoende fullständig ämnesgranskning återstår. GitHub-workflow `jafla15-week.yml` är skapad men inget godkänt browserresultat hävdas. Äldre övningsbanker och modeller behöver fortfarande granskas, inklusive fler varianter på de fyra nya lektionernas övriga bilder.

## Diagnostisk kvalitet – gemensam granskning 2026-12-16

Alla sju Jafla 1.5-paneler är synkroniserade med gemensam runtime. Samtliga 41 bildkopplingar med egna svar får lektions- och variantspecifika följdfrågor vid fel. Okända felsvar leder till kontroll av mellanled; kända felsvar behandlas som hypoteser, inte som en säker slutsats om elevens tänkande. Vid tvetydiga träffar ställs kontrollfrågor i stället för att välja ett enskilt tankefel. Korrekt svar har företräde framför överlappande felsvar. Numeriska felsvar matchas med uppgiftens uttryckliga avrundningstolerans. Otolkbart svar räknas inte som matematikfel.

Eleven får paus/återgång till oförändrat originalsvar, eget försök på varje mellanled, förkunskapsstöd separat från det arbetade mellanledet, hjälp med relevant matematik/figur där den är kopplad till steget, samt ny uppgift. Slutsvaret visas inte via den diagnostiska stegbilden; uttrycklig visning av lösningen finns separat. Hjälp och överhoppade mellanled markeras som stöd, inte som självständigt visad kunskap. Ingen språkmodell eller elevdatainsamling har tillkommit.

### Verifierat
- 1476 generatorfall i sju moduler; 4220 diagnostiska kontrollfrågeinstanser. Detta är inte antalet unika frågor.
- 768 avrundade felsvarsinstanser (som efter avrundning fortfarande var fel) hanterades med känd eller tvetydig återkoppling. 12 tvetydiga träffar i de oavrundade felsvarsfallen; 108 överlapp med rätt värde eller formfel fick korrekt bedömning i stället för felsvarsetikett.
- Utökade statiska regressionskontroller i `.github/qa/jafla15-week.cjs` körda i V8 med motsvarande assertioner på hämtade filer: 28 844 godkända assertioner, inklusive syntax och fastställda räknefall. Inte en körning av Node/Playwright.
- Samtliga sju paneler byggda om med samma runtime. QA-commit `c82bc83a99d90adef74cf082744eb36c5555d753`.

### Kvar före godkännande
- Faktisk webbläsar- och bildkontroll (Chromium/WebKit i fyra bredder) inklusive paus, förkunskapsstöd, figurer och återgång. Ingen PASS för den kontrollen ännu.
- Oberoende ämnes- och källgranskning, vanliga fel utöver den aktuella uppgiftsbanken, metodtrohet, K01–K26 och sampublicering. FY2-003-001 kvarstår. Ingen ny elevpublicering eller AI-attest.
- Diagnostiken omfattar 41 valda bilder med egna svar; övriga bilders förklaringar och äldre uppgiftsbanker ska granskas separat. En statisk frågekedja kan inte tolka godtyckliga elevlösningar eller garantera att en missuppfattning är identifierad.

## Enhetscirkeln – utökad egen träning 2026-12-16

Tre ytterligare bildkopplingar (10, 11, 14) har lagts till. Källa: originaltranskription 240130, rader 343–415 (arcsin, 180°−v, ±arccos, −v+360°) samt 240131, rader 23–49 (n·360° för båda lösningsserierna). Aktuell webblektions motsvarande tre bilder kontrollerade. Samma lösningsordning som originalet, nya övningsvärden och inga ändringar i själva genomgångens exempel eller bedömningsuppgifter.

Eleven anger båda vinklarna med semikolon mellan; svensk decimalnotation stöds. Båda ordningsföljder godtas, en saknad eller dubblerad lösning och vinklar utanför intervallet ger särskild återkoppling. Okända fel leder till diagnostik av koordinat, arcus, symmetri och varv. Figurerna utvecklas stegvis från koordinatlinje till första och andra radien. För periodövningen är grundvinklarna givna och båda serierna bevaras. Förhandsvisningen återger enbart elevens inmatning. Ingen extern AI-tjänst.

Totalt nu 44 bildkopplingar med egna svar och diagnostik i sju moduler. 1584 generatorfall, 4688 diagnostiska frågeinstanser, 31594 godkända assertioner vid V8-körning av statiska regressionen på hämtade filer (QA-commit 90e9a9bbc6a7193c10769b141628650f4eff6698). Båda vinklarnas numeriska giltighet och intervall kontrollerade separat. Samtliga sju paneler synkroniserade. Detta ersätter tidigare totalsiffror 41/1476/4220, som gäller historiska versioner. Inte en verklig webbläsarkörning eller fullständig ämnesgranskning. Kvarstående publiceringsstopp, inklusive FY2-003-001, gäller fortfarande.

## Tidigare bildinventering – historiskt underlag, ej slutgodkännande

## Ma3c – Exakta trigonometriska värden

Webbkällans blob: `b33acc01801815770804eac5243e6bd6d3f72755`. Utkast: `mato1c/kapitel-4/exakta-trigonometriska-varden/jafla-v2-veckostart-utkast.html`. 11 bildkopplingar, 25 lösningssteg. JS-syntax och uppgiftsstruktur kontrollerade; inte körda i webbläsare.

| Bild | Rubrik i webblektion | Ny uppgift | Lösningssteg |
|---|---|---|---:|
| 1 | Start och mål | En likbent rätvinklig triangel har en katet 3 cm. Vad är den andra kateten? | 2 |
| 2 | Den halva kvadraten | Båda kateterna är 4. Vilket samband ska du börja med? | 3 |
| 3 | Värden för 45° | Kateterna är 2 och hypotenusan är 2√2. Vilken kvot ger sinus 45°? | 2 |
| 4 | Den halva liksidiga triangeln | En liksidig triangel har sidan 6. Vilket samband ger höjden h? | 3 |
| 5 | Värden för 30° och 60° | I en 30°–60°–90°-triangel: vilket värde är lika med sin 60°? | 2 |
| 6 | Tangens ur sinus och cosinus | Vilken kvot ger tan 60°? | 2 |
| 7 | Fyll din exakta tabell | Varför saknar tan 90° ett definierat värde? | 3 |
| 8 | Förläng bråk med rot | Hur förlänger du 2/√3 för att få heltal i nämnaren? | 2 |
| 9 | Exakt triangelberäkning | Hypotenusan är 16 cm och vinkeln 30°. Vilken formel ger motstående katet a? | 3 |
| 10 | Extra: minnesstöd | Vilket par är korrekt för 60°? | 2 |
| 11 | Bokarbete och mål | Vilket svar är exakt? | 1 |

## Ma3c – Enhetscirkeln

Webbkällans blob: `a370a67fcf693f401acdbcb5fbca489fc7194496`. Utkast: `mato1c/kapitel-4/enhetscirkeln/jafla-v2-veckostart-utkast.html`. 15 bildkopplingar, 31 lösningssteg. JS-syntax och uppgiftsstruktur kontrollerade; inte körda i webbläsare.

| Bild | Rubrik i webblektion | Ny uppgift | Lösningssteg |
|---|---|---|---:|
| 1 | Start och mål | En punkt ligger på en cirkel med centrum i origo och radie 2. Vilket samband gäller? | 2 |
| 2 | Från Pythagoras till en cirkel | Centrum är (2, −1) och radien 3. Vilken ekvation är rätt? | 2 |
| 3 | Enhetscirkeln från radien 1 | Ligger (0,8; 0,6) på enhetscirkeln? | 2 |
| 4 | Från triangeln till koordinater | P = (0,6; 0,8). Vilken koordinat ger cos v? | 2 |
| 5 | Flytta punkten runt hela cirkeln | Vilka tecken har cos och sin vid 220°? | 2 |
| 6 | Läs sin, cos och tan från en punkt | P = (0,8; −0,6). Vilket värde har tan v? | 2 |
| 7 | Symmetri i y-axeln | Vilken vinkel har samma sinus som 25° inom 0°–180°, förutom 25°? | 2 |
| 8 | Symmetri i x-axeln | Vilket samband gäller för −70°? | 2 |
| 9 | Vinklar som ger samma punkt | Vilken positiv vinkel under 360° motsvarar −65°? | 2 |
| 10 | Sinusekvationen: sin v = 0,4 | Lös sin v = 0,5 för 0°&lt;v&lt;360°. Vad gör du efter arcsin? | 3 |
| 11 | Cosinusekvationen: cos v = −0,2 | Lös cos v = −0,5 för 0°&lt;v&lt;360°. Vilken är andra lösningen om arccos ger 120°? | 3 |
| 12 | Socrative 326 och bokarbete | Vilken axel läser du av sinus på? | 1 |
| 13 | Ett helt varv ger samma punkt | Vilken vinkel har samma punkt som 50°? | 2 |
| 14 | Samma lösningar efter flera varv | Sinusekvationen har lösningarna 30° och 150° inom ett varv. Vilken är nästa lösning efter 360°? | 3 |
| 15 | Socrative 329, bokens nivåer och mål | Vad bevaras efter ett helt varv? | 1 |

## Fy1 – Aktivitet och halveringstid

Webbkällans blob: `6d383e848dec0bea24d61e5efc3ce387d9666a3e`. Utkast: `fy1/kapitel-9/aktivitet-och-halveringstid/jafla-v2-veckostart-utkast.html`. 14 bildkopplingar, 33 lösningssteg. JS-syntax och uppgiftsstruktur kontrollerade; inte körda i webbläsare.

| Bild | Rubrik i webblektion | Ny uppgift | Lösningssteg |
|---|---|---|---:|
| 1 | Vilken tärning sönderfaller först? | 40 tärningar kastas, jämna utfall tas bort. Hur många väntas finnas kvar? | 2 |
| 2 | Låt 20 tärningar vara 20 atomkärnor | Efter första kastet finns 14 tärningar kvar. Hur många väntas finnas kvar efter nästa? | 2 |
| 3 | En kärna eller många? Se det i PhET | Kan en enskild kärnas exakta sönderfallstid förutsägas från halveringstiden? | 1 |
| 4 | Antalet moderkärnor minskar | Ett prov har 640 moderkärnor. Vilket antal förväntas efter tre halveringstider? | 3 |
| 5 | Aktivitet: hur många sönderfall per sekund? | En källa har aktiviteten 125 Bq. Vad betyder det? | 2 |
| 6 | Ett samband från halvering till halvering | N₀ = 960, T½ = 5 min och t = 20 min. Vad blir exponenten? | 3 |
| 7 | Sönderfallskonstanten och talet e | T½ = 30 s. Vilken enhet får λ? | 2 |
| 8 | Från N till aktivitet: räkna hela vägen | N₀ = 8000, T½ = 20 s, t = 40 s. Vilken storhet ska du först räkna ut? | 6 |
| 9 | När söker vi tiden i stället? | A₀ = 120 kBq, A = 15 kBq, T½ = 3 h. Vilket förhållande logaritmeras? | 4 |
| 10 | Kol-14: varför kan ett fynd dateras? | En träbit har ungefär en åttondel av ursprunglig kol-14-halt kvar. Hur många halveringstider motsvarar det? | 2 |
| 11 | Kalium–argon: datera berg | Ett slutet mineral utan ursprungligt argon har 2180 bildade argonatomer. Hur många kaliumatomer har sönderfallit? | 2 |
| 12 | Socrative: läs av vad kurvan säger | Vad visar N-kurvan i denna lektion? | 1 |
| 13 | Bokarbete: alla 940–950 | Om N är känt och aktiviteten söks, vilket samband använder du? | 1 |
| 14 | Avslut: visa vad du kan | Vad halveras under en halveringstid för en och samma isotop? | 2 |

## Fy2 – Induktion

Webbkällans blob: `f70fba4c2d8493a0d6ece12cc52f95bf2710238b`. Utkast: `fy2/kapitel-3/induktion/jafla-v2-veckostart-utkast.html`. 24 bildkopplingar, 53 lösningssteg. JS-syntax och uppgiftsstruktur kontrollerade; inte körda i webbläsare.

| Bild | Rubrik i webblektion | Ny uppgift | Lösningssteg |
|---|---|---|---:|
| 1 | Åt vilket håll påverkas elektronen? | Elektronen rör sig åt vänster i ett fält in i bilden. Åt vilket håll verkar magnetkraften? | 2 |
| 2 | Kraften på elektronen | Om fältet vänds men elektronens hastighet är oförändrad, vad händer med magnetkraften? | 2 |
| 3 | Från mekanik till spänning | Kan en rörlig ledarstav få en spänning även när kretsen är öppen? | 2 |
| 4 | Demo – svetsen | Vad behövs för att ett magnetiskt flöde ska inducera spänning? | 1 |
| 5 | Vilken ände blir negativ? | Staven i figuren rör sig åt höger. Vilken ände blir negativ? | 2 |
| 6 | Följ hur spänningen byggs upp | Vad händer med polariteten i ny jämvikt om rörelsen vänds? | 2 |
| 7 | Laddningsseparationen når jämvikt | Vilket samband följer när v, B och L är parvis vinkelräta? | 3 |
| 8 | Hur stor blir spänningen? | B = 0,50 T, L = 30 cm, v = 2,0 m/s. Vilken längd ska du sätta in? | 3 |
| 9 | 0,24 V – övre änden positiv | Om endast farten fördubblas, hur ändras spänningens belopp? | 2 |
| 10 | PhET – när visar voltmetern utslag? | Vad visar en ideal voltmeter när magneten hålls stilla inne i en stilla spole? | 2 |
| 11 | Det är förändringen som avgör | Samma flödesändring sker på halva tiden. Hur ändras medelspänningens belopp? | 2 |
| 12 | Magnetiskt flöde genom en yta | B = 0,20 T, A = 0,10 m² och θ = 60°. Vilken faktor används för vinkeln? | 3 |
| 13 | Vad händer när arean växer? | En slinga har positivt flöde och växande area i konstant B. Vad händer med Φ? | 2 |
| 14 | Rörelse, flödesändring, spänning | En slinga med ett varv rör sig ut ur fältområdet; positivt flöde minskar. Vilket tecken får U? | 2 |
| 15 | Tre sätt att ändra flödet | B och A är konstanta men normalen vrids så cos θ minskar. Kan spänning induceras? | 2 |
| 16 | Lenz lag och energin | Ett yttre flöde in i bilden minskar. Vilken riktning får den inducerade strömmens fält? | 3 |
| 17 | Demo – ringen | Varför är det viktigt att skilja tillslag från konstant ström i demonstrationsspolen? | 2 |
| 18 | Demo – röret | Varifrån kommer den bromsande kraften? | 2 |
| 19 | Hur stor blir medelspänningen? | N = 100, flödet ökar från 5 till 25 mWb under 0,50 s. Vad är ΔΦ i Wb? | 3 |
| 20 | Flödesändring ger spänning | N = 50 och ΔΦ = −0,012 Wb under 0,20 s. Vilket tecken får U? | 3 |
| 21 | Läs lutningen – rita spänningen | En spole med 200 varv har en flödesökning med 4 mWb under 0,40 s. Vad ska du dividera med? | 3 |
| 22 | Olika lutningar | Flödet är konstant på 8 mWb. Vilken spänning induceras i 300 varv? | 2 |
| 23 | På en böjd graf – tangenten | Vid ett maximum i en deriverbar flödeskurva är tangenten horisontell. Vad är då U? | 2 |
| 24 | Visa vad du kan – nästa demo | Vad motverkar den inducerade strömmens magnetiska verkan? | 1 |

## Omfattning

64 bildkopplade övningsutkast, 142 lösningssteg. Noll nya publicerade Jafla-lektioner.

## Modernisering av Jafla 1.5 – 2026-12-16

Alla sex paneler har samma separerade syntax-, aritmetik- och presentationslager, samma gemensamma UI-mall och en reproducerbar kontroll av inline-kopior. MathML-förhandsvisning visar inmatat uttrycks struktur utan att avslöja resultat; åtta symbolknappar för mobil och tangentbord. Tvetydiga uttryck som 1/2√2 kräver parenteser och markeras inte som matematiskt fel. Stöd för negativa heltalsexponenter i avgränsat intervall, vetenskaplig notation, kvadratrötter ur positiva rationella tal och svenskt decimaltecken. Formfel sänker inte svårighetsnivån på samma sätt som två felaktiga värden; eleven uppmanas pröva på nytt utan hjälp. Ingen ändring av CSP, inget elevsvar skickas eller lagras. Maskinellt kontrollerat: 6/6 panelskript, gemensamma kopior, 1188 genererade svarskontroller samt 13 positiva och 14 negativa parserfall. Detta är inte oberoende ämnesgranskning eller webbläsarverifiering.

Modern bibliotekskandidat: CortexJS Compute Engine 0.224.0 (MIT enligt projektets LICENSE), låst version i separat byggtest. Adapter tar endast tillåtna aritmetiska uttrycksträd (MathJSON), kontrollerar deluttryckens giltighet och kräver exakt strukturell/symbolisk likhet; ingen numerisk stickprovsbaserad acceptans. Ny regressionsgrind prövar bl.a. blandade rotuttryck, division med noll och falsk likhet. Bibliotekets npm-installation kunde inte genomföras i den lokala utvecklingsmiljön på grund av DNS/nätåtkomst. Därför är kandidaten ännu inte verifierad eller inkopplad i elevpanelen. MathLive är utvärderat som framtida inmatningskomponent, inte installerat. Källkod från Gash har inte införlivats. Inga nya beroenden i den nuvarande elevpanelen. Före eventuell biblioteksmigrering krävs faktisk testkörning, licens-/beroendegranskning och lokal paketering utan externa elevanrop, samt full visuell och didaktisk kontroll. STOPP för publicering kvarstår.

## Fördjupning av sju referensmoduler – 2026-12-16

Se [erfarenhetsutbyte v2/v3](JAFLA-1.5-OVERLAMNING-V2-V3.md). Gemensam lokal svarshantering rättad för sandbox; alla sju kopior synkade. Flerlösningskontroll separerad från skalär CAS-kandidat. Självtest leder till egen uppgift där generator finns; fasta uppgifter märks korrekt. Rätvinklig trigonometri: tangent för motstående katet, arccos för vinkel, fullständigare hypotenusberäkning. Exakta trigonometriska värden: rätt markerad referensvinkel och sidroll. Halveringstid: slumpförsök med kvarvarande tärningar (20/100). Induktion: återställd originalmetod på bild 1–2 och i Jafla, tvåstegsmodell för elektronens riktning, samordnad flödes-/spänningsgraf. Källstöd 270112 Induktion (1).pdf s.2 och Fy2_Magnetisk_kraft.pdf s.11. Induktionskällans nya blob utan Jafla-tillägg: 1842a44228fa5865ae0734ba104528bd37492ae6. Fullständig ämnesgranskning och publiceringsattest inte klar.

Aktuell kodrevision 40daf91090c5faeace57028eb9b34c6c582b00f7: 32 249 statiska kontroller godkända i V8, inklusive 1 584 genererade svarskontrollfall och 4 688 diagnostiska frågeinstanser. Detta är inte browser-QA. 44 bildkopplingar med egen genererad träning. Fortsatt STOPP: webbläsarverifiering, fullständig käll-/metodkarta, visuella krav och publiceringsgrindar. 0/7 slutgodkända. Ingen publicering.


## Utbyggnad av 1.0-grunden före 1.5 – 2026-12-16
Källrevision för genomförda kodkontroller: e0447c86bd933904280dbd1b3db10d67742b16f0. Fellogg JAFLA15-BASE-001.

| Modul | Utbyggda undervisningsbilder | Nya uppgifter | Total äldre bank | Bilder utan generator med två nya oberoende kontrollfrågor |
|---|---:|---:|---:|---:|
| Exakta trigonometriska värden | 10 | 33 | 44 | 3 |
| Enhetscirkeln | 13 | 42 | 57 | 3 |
| Aktivitet och halveringstid | 11 | 39 | 53 | 6 |
| Induktion | 23 | 87 | 111 | 18 |
| Totalt | 57 | 201 | 265 | 30 |

Varje utbyggd bild: ett nytt enklare exempel, minst en ny egenövning och en ämnesspecifik utmaning. För bilder utan generator finns två nya kontrollfrågor. 7 bok-/Socrative-/avslutningsbilder får inte mekaniskt nya uppgifter; tidigare stöd kvar. Ingen faktisk Socrative-/bedömningsuppgift har tillförts. Ursprungligt genomräknat exempel behålls separat från egenövning; självtest använder 1.5-generator när sådan finns. Annars väljs en ännu inte visad kontrollfråga inom bildens aktuella visning. En redan visad fråga märks som sådan; omförsök behåller samma fråga. Enklare exempel nås efter exempel/fördjupningsval; inte ytterligare huvudmenyval. Lösningsled läggs kumulativt till och figuren utvecklas på samma plats. Beräkningar och figurer har egna värden; originalens metoder bevaras i de kontrollerade fallen. Ingen konkurrerande fokusfunktion.

**Genomfört:** samtliga 64 tidigare exempel samt bildförklaringarna är objektmässigt identiska med basrevision 799729be5b352ab2f5e344b069663d6aea857e84; den inbäddade 1.5-runtime/UI är också identisk. V8-syntaxkontroll av fyra faktiska panelskript, strukturkontroll av 265 uppgifter, körning av faktisk choose-kod i mockad DOM på alla 57 utbyggda bilder. 258 kumulativa kedjor, 30 oberoende egenövnings-/självtestpar och omförsök, väg till 1.5 på övriga 27. Kompletterad QA för faktiska browser-vägar i fyra paneler. Detta är inte browser-PASS. Originalmetodkontroll för Ma3c: PDF 240124/29 s.1 (två speciella trianglar, exakta värden, förlängning), PDF 240130/31 s.1–2 (cirkel, symmetri, ekvationer), motsvarande transkriptioner (sin/cos före tan, arcsin/arccos, andra lösning, perioder). Induktionslagens formella introduktion på webblektionens bild 15 bevarad; tidigare demo- och modellfrågor kvalitativa. |q|-notation i kraftbalansen. Fy1- och Fy2-original saknas i aktuell projektåtkomst; webbkällan är inte en ersättning för originalattest. Variationen på de fyra modulernas nivåer är inte samma antal som piloternas 4×3; kvalitet och nivåskillnad behöver fortsatt ämnes- och elevgranskning.

**STOPP kvar:** oberoende full ämnesgranskning, faktisk visuell och webbläsarverifiering, fokusläge, originalunderlag och sampublicering. Ingen merge eller ny elevpublicering. Inga kunskapskort har attesterats på ny revision. 0/7 slutgodkända.


## Ny ämnes- och fokusgranskning
- 47 av de nya basuppgifterna rättade i cee30b93d2c0185944a993ca2b235ff6faf05bf2. Se JAFLA15-BASE-002. Inga ändrade gamla övningar eller innehåll i 1.5-motorn.
- Fokusintegrering i f3ac74966f349c21901c5135c651bde4ebd64c98. Samma befintliga fokusmotor och reglage, inte parallell funktion. Alla sju paneler är kodsynkade. Sandbox/CSP oförändrade. Se JAFLA15-FOCUS-001. Webbläsartester för styrning från föräldradokument, klickväxling, 20/35 %, visa alla/tona ned alla, avaktivering och frånvaro av dubbla reglage har lagts till. Dessa tester är ännu inte körda i faktisk webbläsare.
- Faktisk statisk QA-körning i V8 på revision f3ac74966f349c21901c5135c651bde4ebd64c98, med in-memory filåtkomst och kompatibla assert/VM-adaptrar: 33 936 assertioner passerade, 1 584 generatorfall, 804 avrundade felsvar, 12 tvetydiga författade felmatchningar, 4 688 diagnostiska kontrollfrågor, strukturen för 265 äldre uppgifter. Inline-synkkontroll körd för sju kopior av runtime/UI och gemensam fokusmotor/CSS. Detta är inte browser-PASS eller full käll-/ämnesattest.
- Publiceringsgrind kvar: inga aktuella browserresultat; full visuell granskning, metod-/originalkontroll för samtliga sju och sampubliceringsattest krävs fortfarande. Fy1-/Fy2-original saknas i aktuell projektfilåtkomst. Ingen ny elevpublicering.


## 2026-12-17 – återfunna original och verkliga CI-resultat
- Revision 2aaacb55be14e15d407a23436751e3e4626ddda4, publiceringskontroll 49980680825: katalog 218 lektioner, 392 planeringsrubriker, 645 källbundna kort på denna äldre v2-gren; källkontroll, sökregression och publiceringsfixtures PASS. Det är inte Codex v3:s hela bibliotek. Inga nya AI-godkännanden. Slutgrinden stoppar på sju lektioners versionsbundna granskningsposter samt gemensam fokusresurs. Dessa får inte friskrivas utan faktisk granskning.
- Fy2 49980680967: laddningsnotationens tidigare fel rättat; kapitelkontroller går vidare genom samtliga tio lektionsadresser. Browser-smoke stoppar enbart på induktionens två nya lokala Jafla-resurser (två vyer). Testet kompletteras med snäv tillåtelse för exakt två taggar på just induktion, samma origin, faktisk öppning och sandbox=allow-scripts. Övriga resursrestriktioner bevaras. 75 varningar i tidigare körning, främst vertikal rullning; inte visuell attest.

### Originalkarta – ny delkontroll
**251112 Induktion på två sätt Na23.pdf, s.1, originalets bild granskad.** Svets → webbild 4; PhET → 10–11; Lenzhopp → 16–17 (ringens verkliga utfall får inte påstås utan demo); röret → 18; induktionslagen → 15,19–23. Tavlan anger 300 varv, 45−12 mWb, 1,7 s, omvandling 10⁻³, belopp 5,8 V och noten att minus anger riktning. Webbild 19–20 bevarar värden och räkneordning samt anger −5,8 V i vald orientering och 5,8 V som belopp. Original använder e för inducerad emk, webben U i linje med befintlig kursnotation; inte ny ändring i denna PR. Originalet anger 358–366 och s.173–182 utom 180 samt sid 181 för uppgifter; aktuell webbsida/kort anger läsning 171–182. Aktuellt bokunderlag krävs för att attestera skillnaden, ingen gissad ändring. Mindmap och genomgångsfilmer avsiktligt bortvalda enligt senare lärarbeslut. Originalet är en plan-/tavelsida, inte full film. Handregeln och stavens härledning kräver ytterligare originalunderlag för full attest.

**230905 Kärnreaktioner, massdefekt Na22.pdf, s.1, originalets bild granskad.** Tavlan visar U-238 till Pb-206: skillnad i A=32, åtta alfa, Z minskar 16 från 92 till 76, sex beta-minus för att nå 82. Webbild 12 och de tidigare kontrollerade A/Z-talaxlarna bevarar A före Z och exakt antal. Originalets äldre 1115–1122 (1122 tillsammans) är inte aktuell boks 930–939; aktuell bok måste styra. Mindmap och film bortvalda enligt senare beslut. PDF:n ger inte hela massdefektsgenomgången; ingen helhetsattest på denna källa ensam.

**230911 Aktivitet Fy1 2208.txt, första 260 raderna granskade.** Originalets tärningsmodell: 20 tärningar, jämna utfall tas bort, endast kvarvarande kastas, halveringstid ett kast, statistisk variation vid små antal, aktivitet sjunker när moderkärnorna minskar. Därefter PhET beta decay (en/många kärnor), grafer N och A, Bq, proportion mellan A och N, upprepad halvering följd av exponent t/T och därefter bas e. Jaflas första bilder 1–6 följer de centrala idéerna; originalets PhET, hela senare metodkedja, Socrative samt aktuellt bokarbete måste granskas separat. Transkriptionens osäkra Curie-siffra får inte tas som verifierad. Original-PDF 230911 Aktivitet Na22.pdf återfunnen i biblioteket men aktuell läsning av filen misslyckades; alternativ kopia kan prövas. Ingen helhetsattest.


## 2026-12-17 – fördjupad originalkontroll och figurrättelser i aktivitet
- Hela transkriptionen 230911 Aktivitet Fy1 2208.txt (403 rader) läst. Originalordningen tärningar → PhET → N och A, exponentiellt avtagande → y=C·a^x (0,97) → t/T½ → e, λ=ln2/T½ → N och A-formler, A=λN bevarad i webbild 1–8. Webbild 9:s längre logaritmräkning är dokumenterad som bokstyrd komplettering (originalgenomgången skjuter upp den). Kol-14 och kalium–argon ligger i nya bokens avsnitt enligt webbkällan; aktuella boksidor behöver fortfarande oberoende verifiering. Originalets fusion/fission finns redan i kärnreaktioner bild 11; ska inte mekaniskt upprepas. Originalets Socrative 1103 finns kvar på bild 12 med SOC-38350144, bokarbete följer efter. Ingen ny bedömningsuppgift. Transkriptionen 230912 Aktivitet forts läst (45 rader); den handlar i huvudsak om GM-rör, strålning och grupparbete, inte hela åldersbestämningsgenomgången. Båda original-PDF-varianterna för aktivitet saknar fungerande råbildsåtkomst; sökindex verifierar planerade moment, inte tavlans exakta matematik.
- Jafla aktivitet bild 6: rättat missvisande formulering att exponenten alltid anger antal faktorer som multipliceras; 2,5 halveringstider är tillåtet, bevarar lärarens exponentialmetod. Sex tidigare basexempels grafer rättade: bild 4 och 6 har proportionellt placerade mätpunkter och korrekt x-axel; bild 8 N mot tid i s; bild 9 aktivitet i kBq mot h (tidigare generisk N-graf); bild 10 kol-14-andel mot år; bild 12 generell avtagande kurva. Graferna på 4,6,8,9,10 utvecklas på samma plats efter relevanta lösningsled. Bild 8 och 9: förtydligat enheter, formel, division med startvärde, logaritm och utlöst tid. Frågor, facit, ny 201-uppgiftsbank, gemensam 1.5-motor och skyddad slutkontroll oförändrade. Oberoende kontroll av fem slutpunkter (80,60,2000,15,0,125) och deras tider, kontroll av bevarade uppgifter samt V8-syntax PASS. Faktisk rendering och full ämnesattest återstår.
- Kärnreaktioner: originaltranskription 230905 läst rader 1–450. Kontrollerat mot webbild 2–12: p/n-stabilitet, alfa (heliumkärna), beta−/beta+ (antineutrino/neutrino), gamma från exciterat till lägre energitillstånd, deuterium (fria nukleoner; neutral atommassa minus elektron; massdefekt i u; kg; joule; eV/MeV; först därefter 931,49 MeV per u·c²), 13,6 eV-jämförelsen och A före Z i urankedjan. Jaflas grundförklaringar och full SI-metod följer detta. Elektroninfångning och emission tillagda enligt tidigare bokstyrd webbkarta; boksidan inte nyverifierad. Transkriptionen innehåller osäkra sifferåtergivningar som inte används som exakta mätvärden. Ingen helhetsattest på basis av denna delkontroll.


## Induktion – kontroll mot nyare PDF och grafstöd
**270112 Induktion (1).pdf, samtliga 24 sidor lästa, utvalda sidor bildgranskade (1–8,15,20,23).** Detta är nyare lektionsunderlag, inte den äldre originalfilmen. Bild 1–2: tummen följer den konventionella strömriktningen, motsatt elektronens rörelse; elektron höger, B inåt, kraft nedåt. Webben/Jafla bevarar metoden och gör pek- och långfingrets roll tydlig. Bild 3–4 mål och svets; 5–9 stav, laddningsseparation, kraftbalans, U=BLv som belopp, 0,24 V med övre änden positiv; 10–11 PhET och förändring; 12–15 flöde och modell, area, B och vinkel samt ΔA=LvΔt och ΔΦ/Δt=BΔA/Δt=BLv. Webbild 15 har dessutom samma härledning i öppningsbart block, med tydligare åtskillnad av tecken och belopp. Bild 16 Lenz och mekaniskt arbete, 17 ringen och 18 röret; 19–20 300 varv, 12→45 mWb, 1,7 s, −5,8 V i vald orientering och 5,8 V belopp; 21–22 tre grafintervall; 23 tangent, 24 exit och nästa demonstration. Samma ordning och centrala metoder i aktuella 24 webbilder. PDF:n har tomma bokreferenser; den äldre 251112-planens 173–182 utom 180 står fortsatt mot webbreferens 171–182 och måste verifieras mot aktuell bok. Ej full visuell webbläsarattest. Originalfilmens övriga metodval ej verifierade.
**Åtgärder i Jafla:** Bild 12 skiljer samma riktning från enbart parallellitet mellan B och vald normal. Äldre basexempel på bild 14 följer modellen före induktionslagens formella introduktion på 15 (ingen ny algebraisk lag mitt i en påbörjad lösning). Bild 20–21 visar relativa flödesgrafer Φ−Φ₀ när endast flödesändringen är känd, med givna tidsintervall och lutningen i rätt steg; 22 har märkt konstant flöde 8 mWb; 23 har en kurva där den horisontella tangenten visas i lösningssteget, på samma plats. Oberoende lutning/spänning −60 mWb/s och +3,0 V respektive +10 mWb/s och −2,0 V verifierade, samtliga svarsalternativ och övriga uppgifter bevarade, V8-syntax PASS. Inga ändringar av ordinarie lektion, 1.5-runtime eller gemensam fokusfunktion. Ny browserverifiering återstår.


## Ma3c – käll- och grafkontroll 2026-12-17
- Original-PDF 240124/29 s.1, 240130/31 s.1–2 bildgranskade på nytt. Aktuell kursplanering Planering Fortsättning N1c(1).pdf s.3: repetition s.218, exakta värden s.221, enhetscirkeln s.222, samtliga uppgifter på minst två hela nivåer. Webblektionerna följer detta, enhetscirkelns bokarbete s.224–225 och båda ursprungliga Socrative-koderna (326 SOC-37277932, 329 SOC-37278098) bevarade. Exakta nya uppgiftsnummer behöver fortfarande kontrolleras mot boksidan, inte den äldre NOKflex-listan. Film- och mindmapbortval enligt lärarbeslut.
- Jafla exakta värden: originalets två trianglar och rationalisering bevarade, 0° och 90° ingår, tan 90° ej definierad. Samma 30/60-triangel visar nu båda referensvinklarna och markerar relevant katet i lösningen. Minnesstödet använder samma triangel. Ändläget (0;1) visas på enhetscirkeln.
- Jafla enhetscirkeln: cirkel med centrum i origo respektive (2;−1) får figur, och Pythagoras-triangeln byggs fram i första steget. Radie 1 och kontrollpunkten (0,8;0,6) visas utan att avslöja resultatet före lösning. Sinus- och cosinusekvationerna får vågrät respektive lodrät koordinatlinje och successivt framväxande radier, med båda lösningarna och korrekt negativ spegelvinkel. Flera varv visas som samma punkter. Samtliga 101 uppgifter i de två panelerna, svarsalternativ och inbäddade 1.5-funktioner bevarade; nio äldre exempel har nytt grafstöd. Oberoende trigonometrisk kontroll och V8-syntax PASS. Full faktisk rendering och aktuell bokattest återstår.


### Kompletterad Ma3c-metodkontroll
- 240124/29-transkriptionen (171 rader) i sin helhet samt original-PDF s.2: läraren utgår från 1,1,√2 respektive 1,√3,2; sinus/cosinus före tangens, förlängning av 1/√2, därefter minnesregeln. Originalets gemensamma uppgift med två rätvinkliga trianglar visar stora triangeln först, Pythagoras och cosinus. Jaflas motsvarande exempel med egna längder 9,5,12 cm följer samma metod. Oberoende kontroll utan mellanavrundning: ∠ACB=53.130102°, ∠ACD=29.054604°, ∠CBD=36.869898°, ∠DCB≈24,08°, ∠BDC≈119,05°. Inget behov av metodbyte.
- 240130-transkription rader 1–240 och 240131 (65 rader): hela enhetscirkeln, x=cos v, y=sin v, tan v=sin v/cos v, spegling och sinus/cosinusperiod 360°, n∈Z. Läraren betonar att periodicitetsstödet också omfattar negativa varv och att tangensperioden inte behandlas här. De kontrollerade basexemplen följer detta. Två cirkelfigurer i Jafla justerade så radie och centrum ligger kvar exakt på samma plats mellan frågan och första lösningssteget. Ingen ändring av uppgiftsfrågor, facit eller motorn. Ingen full attestation av alla 1.5-varianter, rendering eller boksidor ännu.


## Visuell delgranskning – stödmenyn 2026-12-17
- Faktiska skärmbilder från tidigare Chromium-körning 49918902362, artefakt 17064492971 (390 px): 60 av 63 bilder översiktligt granskade via kontaktkartor. Stödmenyn med åtta–tio stora knappar låg före den valda uppgiften och varje lösningskedja; onödig vertikal belastning. Detta är inte en full individuell läsbarhetsattest. Den fasta lektionsnavigeringen syns över delar av flera långa helsidesskärmbilder; dess faktiska scroll-/tillgänglighetsbeteende behöver kontrolleras i aktuell revision.
- Rättelse: gemensam, reproducerbart inbäddad stödordningsfunktion för alla sju (2371dc96). När ett stödval är aktivt kommer uppgiften/lösningen först; alla befintliga stödval finns kvar efter den. Knappen Byt stöd flyttar tangentbordsfokus och scrollar till valen utan att radera arbetet. Vid bildbyte återställs ordningen. Newtons valrubrik visas när inget stöd är valt. Inga ändrade frågor, svar, lösningssteg, säkerhetsgränser eller befintliga 1.5-/fokusfunktioner. V8-syntax för alla sju och reproducerbar inline-synk kontrollerade före commit. Samma nya funktion har körts i faktisk lokal Chromium på två representativa DOM-strukturer, fyra bredder (390,768,1280,1920), 76 godkända kontroller; detta är ett isolerat funktionstest, inte en fullständig webblektionskörning. Full panelregression tillagd för alla sju. Ingen ny elevpublicering.


### Fortsatt visuell granskning och kortare återkoppling
- Tidigare revision 2aaacb55be14e15d407a23436751e3e4626ddda4: workflow 49980680890 avslutad PASS för samtliga åtta browser-kombinationer (Chromium/WebKit × 390/768/1280/1920) och CAS-kandidat. Det omfattar de tidigare mobila fokusfixarna, inte de senare graf-/menyförbättringarna. Fy1 kärnreaktioner, Newtonpilot, Ma3c kapitelstandarder, kunskaps-QA och övriga noterade pilottester också PASS i den revisionen. Publiceringsgrinden kvar. Artefakt 17082523425 (WebKit 1920) nedladdad, översiktligt kontrollerad för enhetscirkelns nio bilder. De sista tre tidigare Chromium 390-bilderna också översiktligt granskade (totalt 63/63 kontaktkartor, inte detaljattest).
- Rättelse 0ad4e325fb588de9375d3e1e3a8cc6de79fe632b: generisk lång korrekt-feedback ersatt med Rätt!; för två vinklar behålls en kort intervallbekräftelse. Efter stöd: kort uppmaning att pröva ny uppgift utan ledtråd. Ämnesspecifik felåterkoppling, diagnostik, uppgifter, progression och stöd oförändrade. 6 804 jämförelser mellan gamla/nya assess-resultat över genererade fall, egna och författade felsvar, alla statusvärden samt feltexter identiska, endast rätt-texter ändrade. V8-syntax för samtliga paneler PASS. Inte en oberoende matematisk fullattest. Regression tillagd för kort korrekt-feedback och bevarad form-feedback.
- Inline-synkkontroll passerade på 35090c64cf019e4f91d3119731c9ff77587b63f8 efter stödordningsändringen. Senaste revisionens kompletta browserkörning krävs. Fast navigering på fem moduler har redan mätt scrollutrymme; de två Fy1-piloterna har annan, i flödet liggande navigering. Ingen navändring utan verifierat hinder. Original för Newton och aktuellt bokunderlag inte återfunnet vid ny sökning. Ingen slutgodkänd lektion/publicering.


## 2026-12-17 – slutgranskning, lärarbeslut om källor och två presentationsrättelser
- Lärarens uttryckliga beslut: kontrollera faktiskt tillgängligt original; där original eller aktuellt bokunderlag saknas används redan granskad webblektion som baslinje för detta sjulektionspaket. Detta är inte ett påstående att saknade original har lästs eller att boknummer har verifierats på nytt. Behåll kända metodkonflikter, ämnesfel och kvarstående visuella/tekniska kontroller som verkliga stopp. Dokumentera avgränsningen; ingen ny AI-kortattest.
- På basrevision d4326d4cd5695221564a8c12c0b7b13fbfbbd956 har 1 584 generatorfall räknats om från värdena i frågetexterna med separata matematiska formler (Ma3c 756, Fy1 kärnreaktioner 180, aktivitet 180, Newton 288, Fy2 induktion 180). Samtliga facit överensstämmer inom uppgiftens angivna precision. Kol-14 kontrollerades separat med andelsbråkets täljare/nämnare och halveringstid. Detta bevisar inte alla lösningsled, äldre basövningar eller faktisk rendering.
- Rättat rationaliseringen av 1/√2 i exakta värden: uttryckligt multiplikationsled i täljare och nämnare före förenkling, enligt original-PDF 240124/29 s.1 och motsvarande transkription. Induktionsgeneratorns figur visar nu relativt flöde Φ−Φ₀, inte ett obestämt absolut startvärde på 8 mWb. Samma flödesändring och tid, konsekvent nollinje, positiva/negativa/nollfall. Ingen ändring av ordinarie lektion, frågor, facit eller felåterkoppling.
- Före/efter: 1296 genererade fall i gemensam motor jämförda, 180 presentationsändringar (36 rationaliseringar och 144 relativa flödesgrafer), alla uppgiftstexter/facit/diagnostiska objekt och antal steg identiska. Figurens koordinater kontrollerade mot frågetext för samtliga 144 grafvarianter. Sju inline-kopior ersatta exakt och deras panelskript syntaxkontrollerade i V8. Regler för de två rättelserna tillagda i browserarbetsflödets statiska test. Ny fullständig CI och faktisk visuell slutkontroll återstår; inte slutgodkänt eller publicerat.

- Fortsatt innehållskontroll på 7b3977bb79c0f89d6991c59d81889c49d0823500: samtliga 265 äldre uppgiftstexter och markerade facit i de fyra senare panelerna (exakta värden, enhetscirkel, aktivitet, induktion) genomlästa; de numeriska svaren överensstämmer med givna värden och de kvalitativa svaren med respektive samband. Detta är inte en full steg-/visualiseringsattest. Två kalium–argonfrågor förutsatte dock att eleven redan sett förgreningsandelen i bildförklaringen. De är nu självständigt lösbara med 10,9 % angivet och korrekta isotopbeteckningar; oförändrade alternativ, facit och lösningskedjor. Alla fem frågor på bilden innehåller nu andelen. Oberoende räkning: 2180/0,109=20000 respektive 327/0,109+5000=8000. V8-syntax och objektjämförelse PASS; test för givna förgreningsandelen tillagt.
- Föregående revision 7b3977bb79c0f89d6991c59d81889c49d0823500: hela statiska delen i .github/qa/jafla15-week.cjs och sync-jafla15.mjs --check exekverad i V8 med kompatibla fs/VM/assert-adaptrar på faktiska filer hämtade från GitHub: 34 450 kontroller, 1 584 generatorfall, 804 avrundade felsvar, 12 tvetydiga felmatchningar, 4 688 kontrollfrågor, 265 äldre övningar i strukturkontroll, sju synkade paneler. Ingen faktisk browser-PASS hävdas på denna revision. 


## 2026-12-17 – äldre pilotbanker och självständigt omförsök
- På revision 3047907d31c7a987c885f53dc2428567c169dffb har de 108 äldre triangeluppgifterna kontrollerats från figurens värden och de 156 äldre kärnreaktionsuppgifternas facit kontrollerats mot givna nuklidtal/massor, bevarandelagar och kvalitativa samband. I Newtons äldre generator kontrollerades 432 instanser (9 bilder × 4 stödval × 12 index; inte unika uppgifter) från frågetexternas värden med separata formler. Facit stämmer. Ingen full renderings- eller dialogattest hävdas.
- Fem dubbletter inom äldre kärnreaktionsbanker på bild 2 och 5 ersatta med olika elevbeslut om elektrisk repulsion, stark kärnkraft och två alternativa, redan använda nuklider (Co-60 gamma och Ar-37 elektroninfångning). Samma stoff och antal varianter; nya förklaringar och felsvarsfeedback. För Newton undviker äldre quiz-/utmaningsvägen nu direkt repetition av senast visad uppgift där ny variant finns; frågan och lösningen i övrigt oförändrade. Inga nya funktioner i gemensam motor.
- Testkraven bevarade och utökade: tre nya stabilitetsförklaringar i kärnreaktionernas browser-QA; dubblettkontroll för äldre pilotbanker; omräkning av 432 Newtoninstanser från frågetext samt verifiering att alternativa uppgifter finns. V8-syntax och riktade tester PASS. Full browserkörning krävs fortfarande. Saknade original/böcker hanteras enligt tidigare dokumenterat lärarbeslut, inte som ny originalattest.


## 2026-12-17 – browser-matris och regressionsrättelser
- Revision 2926e656ae31c03c19543803a7b3448194426a34: Jafla 1.5-run 49998418462 PASS i Chromium och WebKit vid 390, 768, 1280, 1920 px, samt CAS. 14/17 arbetsflöden PASS. Specialtest kärnreaktioner 49998418391 blockerades av en gammal exakt panel/bankjämförelse. Ny exakt versionsbunden jämförelse bevarar historisk lektionskontroll, tolv explicita förklaringskompletteringar samt fem granskade ersättningar. Ingen försvagning av visualiseringens browserkrav.
- Fy2-run 49998418334: två fel. Handregeln testade den tidigare metoden, nu kontrolleras tummen i konventionell strömriktning, pekfinger, långfinger, nedåt och ingen dubbelvändning, med SVG-riktningskontroll kvar. Samvisningsprovet scrollade till hela dokumentets botten efter att Jafla lagt till innehåll under lektionen; scrollar nu till den faktiska formeln, med samma krav på synlighet och vertikal överlappning. Fristående content.js synkad med testad index.html: exakt bild 1–2, samtliga 24 sidobjekt nu identiska. Ingen ändring av testad elev-HTML-kod. Ny CI krävs.

- Sampublicering 49998418491: sju lektionsposter och två delade resursgranskningar saknades/var inaktuella. Alla sju källdigester beräknade enligt ordinarie SHA-256-algoritm över exakta filer i Git-trädet (testvektor och tidigare känd digest verifierade); kortlistorna hämtade från kunskapskatalogens ägarregler. Även tredje QA-resursen klassad. Regelkontroll av omfattning och kortlista passerad i V8; GitHub-kontroll av fullständiga digester återstår. Inga ändringar av approvals.json eller kontrollregler. Källgranskningsposter, inte slutgodkännande av visuella bilder.


## 2026-12-17 – faktiska mobilbilder och avhjälpt högerklipp
- Hämtat 63 faktiska PNG-bilder från WebKit 390 i godkänd Jafla-run 49998418462 (artifact 17093720031). Alla genomgångna i 16 kontaktkartor, med fullstorlek för circle-11-390.png. Positivt: synliga grafer, tecken, figurer, kumulativa steg, enheter och fokusläge i de avbildade tillstånden. Ett konkret fynd: långt arccos-led klipps i högerkant på bild 11. Fast lektionsnavigation ligger dessutom över delar av långbilderna som en viewportfast kontroll; fullständig rull-/fokusåtkomst ska kontrolleras, inte tolkas som automatiskt fel i innehållet.
- Rättat arccos-steget till två fullständiga MathML-rader (exakt formel respektive numeriskt mellanled); samma steg, figurer och facit. 36 cosinusvarianter av 1296 gemensamma generatorfall ändras enbart i presentationskroppen. Diagnostiska objekt identiska. Sju inline-kopior syntaxkontrollerade, källdigester omräknade. Ny statisk testregel för två rader och renderat breddprov för cosinus i alla åtta browserkombinationer. Kärnreaktionernas exakta paneltest uppdaterat enbart för detta uttryck i den gemensamma motorn. Ingen ny elevpublicering. Faktiska nya skärmbilder och desktopgranskning kvarstår.

- 50009401316: sampubliceringskontrollen PASS på 7f75c64c. 50009401311: handregelkontrollen nu godkänd; båda samvisningsfallen föll eftersom viewportcentrering gav formeln y≈361 medan figuren slutade y≈355–358. Scrollmålet korrigerat till y=200 i samma browsergeometriprov; oförändrade krav på faktisk synlighet/överlappning. Ingen elevkod ändrad. Ny CI krävs.


## 2026-12-17 – aktuell full CI och riktat Newton-omtest
- På elevrevision c0903d55ed30fad1245ffcdd3cd02afdc5f999e8 passerade 16/17 workflow, inklusive sampublicering 50011063225, Fy2-kvalitet 50011063303 och kärnreaktionernas åtta specialjobb 50011063181. Gemensam Jafla-matris 50011063278: sju av åtta browserjobb och CAS PASS. WebKit 1920 fallerade på Newtons negativa syntaxprov (tom återkoppling direkt efter klick); exakt samma SHA omkördes, jobb 154212787896 föll på samma assertion men efter olika antal sparade bilder. Därför inte avfärdat som engångsfel.
- Faktisk aktuell WebKit 390-bild circle-11-390.png (artifact 17098061819) inspekterad: hela arccos-kedjan är nu synlig i två rader. Ny Chromium 390-översikt samtliga 63 vyer granskad i tre kontaktkartor (artifact 17097639128). Samtliga åtta arkiv hämtade: 503 bilder inklusive 62 i det underkända WebKit 1920-jobbet. Inte en full individuell läsbarhetsattest för alla 503.
- Skillnad i testkod: sex paneler väntar på synlig återkoppling; Newton läste omedelbart efter klick. Rättat Newtons prov till att först invänta synlig inputpreview och två renderingsramar för iframe-höjd, sedan göra exakt ett verkligt klick och invänta synlig återkoppling (8 s max). Oförändrat krav på otolkbar-svarstext, ingen diagnos och elevens oförändrade svar; inget nytt klick vid utebliven återkoppling. Vid fel sparas pointerhändelser, kontrollens och iframens geometri samt skärmbild. Syntaxkontroll PASS. Ingen elevkod, facit, metod, publiceringsgrind eller källdigest ändrad. Ny browserkörning krävs innan det går att avgöra om problemet var testets synkronisering eller en faktisk tappad klickhändelse.


## 2026-12-17 – fokuskonflikt i Newton och bevarandekontroll
- På 884c35de34e5eec47be3b3143207466a83f2d78b: 15/17 workflow PASS inklusive sampublicering. Jafla WebKit 1280/1920 stannade före svarskontroll, när inputpreview förblev dold efter fill('x'). Newtons Chromium 390-specialprov föll på enbart det tomma class-attribut som skapas när en termtooltip avaktiveras; MathML och text identiska.
- Gemensam stödordning hade en fördröjd fokusflytt till rubriken två animation frames efter klick. Isolerat deterministiskt händelseprov av den exakta koden reproducerar fokusstöld om eleven redan har fokuserat input. Fokus flyttas nu synkront vid val, och den senare scrollningen sker bara om rubriken fortfarande har fokus. Samma normalbeteende, ingen ny fokusstöld. Detta är en verifierad kodbrist och en välgrundad hypotes för WebKit-felet, inte en bekräftad full browserorsak. Alla sju panelkopior uppdaterade och syntaxkontrollerade. Tidigare källdigester verifierade exakt innan ny beräkning. Ingen ändring av ämnesinnehåll.
- Newtons äldre bevarandekontroll jämför fortfarande full HTML för alla föregående steg och startfigur, men ignorerar enbart data-term-elementens tillfälliga tooltipklass active/tomt class och det specifika tooltip-attributet aria-describedby. Alla övriga attribut, SVG, MathML och text måste vara identiska. Ny browserregression av snabbt efterföljande inputfokus i Newton samt diagnostik även vid dold preview. Syntaxkontroll PASS. Ny full CI krävs, ingen publicering.
