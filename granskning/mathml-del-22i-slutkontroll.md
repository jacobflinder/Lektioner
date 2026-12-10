# Del 22I – gemensam slutkontroll (förberedd, ej godkänd)

Baslinje 743f4b69cd417047d51271bb7e59d14122a01b75. Ingen elevkod ändrad. Starta inte slutmatrisen förrän 22G2–G7 och 22H har klarat sina respektive grindar och samtliga relevanta delar finns på main. G1 har passerat förhandsmatrisen 48411198351 (8/8), mergats i #490, men publicerad bytekontroll 48477201280 har misslyckats i hittills avslutade jobb. Diagnos separat i qa/del22g1-live-diagnos. Inga nya original- eller ämnesgodkännanden påstås.

Tidigare gemensam verifiering inkluderade bara fyra kurskataloger. Utvidgad verifiering omfattar nu fem kurskataloger, gemensamma fokusresurser, tre specialsidor, kursstartsidor och fem planeringar. Inventariet hämtas från låst git-commit, inte äldre summeringar. Kräv exact HTTPS-filer, åtta miljöer och verklig navigation, inklusive prov på 20 % standard, 5/100 %, visa/tona ned alla, bevarade stängda details och sparad inställning över fem kursgränser. Layoutvarning är fel i slutmatrisen. Ingen sänkning av tidigare testkrav. Slutmatrisen är kompletterande: återanvänd per-lektionsbevis för samtliga bilder och dynamiska tillstånd, kontrollera visuell evidens och registrera luckor per lektion; denna breda start-/slutbildskontroll ersätter inte detaljerade före/efter- eller interaktionsmatriser.

Kvar: syntax-/funktionsverifiering av ny testkod, färdigställa 22G/H, slutmatris på faktisk publicering, visuell kontroll och uppdatera register med oberoende MathML-/fokusstatus, samt separat fysisk Spotlight 2 och klassrumsprov. Publiceringsstopp vid oförklarade avvikelser.

## Förprovning av testkoden

Separat lokal förprovning på denna gren: en verifierat fokusansluten lektion per kurs, Chromium 390 och WebKit 1280, verklig navigering, oberoende val av två fokusblock via listan, återställning och sparat tillstånd över kursgränser. Kontrollerar start- och slutbildens dokumentbredd. Lokal körning har egen loggmarkör och kan aldrig godkänna den publika slutkontrollen. Den publika kontrollen använder oförändrat endast verklig HTTPS-webb och kräver hela inventariet. Slutkod `ffaec93dbce1b86e6403f0288e16805b657b9ac7`: [förprovning 48544226725](https://github.com/jacobflinder/Lektioner/actions/runs/48544226725) PASS. Chromium 390 och WebKit 1280: 597/597 exakta lokala filer vardera, 16+16 sidkontroller, noll layoutvarningar. Bytekontrollen kräver en fullständig ren kontrollomgång efter eventuella delomförsök. Detta är inte livegodkännande.

## Avstämning 2026-12-10 – fullständig lektionsinventering

Kontroll mot verkliga git-trädet `d8413e9f95dcba1dbf134d95584d3636b2a689d2` och den godkända deljournalen för Ma5 kapitel 2 visade att tidigare fasta sökvägsdjup gav 216 kandidater: nio faktiska bevis-/talföljdslektioner saknades och två rena navigationssidor räknades felaktigt som lektioner. Den korrigerade rekursiva inventeringen ger 223 lektions-/aktivitetssidor (Fy1 61, Fy2 29, Ma4 50, Ma3c 50, Ma5 33). Samtliga nio tidigare godkända djupa sökvägar krävs uttryckligen. Bevis- och talföljdsöversikterna kontrolleras som navigation, inte som fokuslektioner. Slutmatrisen inkluderar även kurs- och kapitelöversikter. Förprovningen utökad med alla nio djupa lektioner och båda översikterna; ingen publicerad elevkod ändrad. Tidigare förprovning 48518572446 PASS, ny utökad förprovning krävs. Ingen ny fullständig originalgranskning.


## Avstämning av äldre röda efterkontroller 2026-12-10

Samtliga 16 eftermatriser för 22F1–F7B på G6- och G7-mergarna (128 jobb) har granskats på stegnivå. Samtliga webbläsarsteg passerade; 68 jobb blev röda i steget `Verify published files exactly` (inte innehålls-, fokus- eller webbläsartester). De äldre låsta revisionerna ska inte omtestas mot en nyare publicerad fokusmotor. Tidigare per-lektionsbevis behålls; gemensam slutkontroll måste verifiera den senaste låsta revisionen.

| Del | G6-merge, browser PASS | G7-merge, browser PASS |
|---|---|---|
| 22F1 | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48523788029) | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48536890246) |
| 22F2 | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48523787923) | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48536890340) |
| 22F3 | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48523788130) | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48536890370) |
| 22F4 | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48523788034) | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48536890286) |
| 22F5 | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48523788149) | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48536890292) |
| 22F6 | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48523787837) | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48536890406) |
| 22F7A | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48523788071) | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48536890631) |
| 22F7B | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48523787869) | [8/8](https://github.com/jacobflinder/Lektioner/actions/runs/48536890347) |

G4 #502 live [48555496712](https://github.com/jacobflinder/Lektioner/actions/runs/48555496712) PASS 541/541 filer, 378 browserkontroller inklusive 26/26 G4; riktad efter-QA 48555496765 13/13. Full eftermatris 48555496760 och G5:s sista Chromium-omtest 48537927204 pågår vid denna avstämning. G7 48536890284 8/8 eftermerge PASS. Del 17 48079737558 8/8 efter riktat WebKit-omtest. #501 premerge 48537060796 8/8, tidigare visuell granskning bevarad. Publiceringsgrinden för #501 och #503 hålls tills återstående relevanta tester är verifierade. Inga nya original-, ämnes- eller hårdvarugodkännanden.


## Aktuell slutgrind – samtliga elevpaket mergade

G4 48555496760 och G5 48537927204 har nu 8/8 PASS inklusive exakt livebytefas. G4:s breda Fy1-regression 48555496736 PASS. H #501 är mergad i `bc04d0cabb3226b4231947b867ab5c9b25b43b57`; de elva avsedda filerna är identiska med den godkända publiceringskandidaten, inga oavsiktliga överlapp. H:s eftermatris [48559228350](https://github.com/jacobflinder/Lektioner/actions/runs/48559228350) och live [48559228603](https://github.com/jacobflinder/Lektioner/actions/runs/48559228603) är fortfarande i kö. Alla 26 push-workflows på H-mergen har kontrollerats avseende status. Ingen omstart av redan väntande jobb och ingen ny schemaläggning. Sluttestkod och workflows i #503 är exakt oförändrade sedan godkänd lokal förprovning `ffaec93d`; endast fyra granskningsdokument har ändrats. #503 ändrar ingen elevkod, och inga överlapp finns mot main.

Lärarbesked: Spotlight 2 tillsammans med vanlig Logitechmus fungerar redan i klassrummet. Ingen ny fysisk hårdvaruprovning är en releaseblockerare; bevara funktionerna. Förslaget om nya knappbindningar för Spotlight skjuts uttryckligen upp och ingår inte. Endast kvarvarande webbläsar-/livekrav gäller denna leverans. H:s efterkontroller måste passera före #503:s slutkontroll.


## Ytterligare visuell kontroll av 22H i åtta miljöer

Alla åtta faktiska ZIP-artefakter från den godkända huvudgrensbaserade förhandsmatrisen [48537060796](https://github.com/jacobflinder/Lektioner/actions/runs/48537060796) hämtade och resultatfilerna lästa. Varje miljö redovisar PASS för grupparbete (6 vyer, 5 interaktionssteg), tonmodell (1 vy, 38 interaktionssteg), Kombinera metoder (16 vyer, 85 interaktionssteg); totalt 184 vybesök och 1024 interaktionssteg. Ny riktad visuell inspektion av 48 renderade belägg (6 per miljö): öppnad polynomdivision med facit och graf; rotationsvolym med figur; komplexa potensekvationer i klassrumsläge; grupparbetets sju uppdrag och individuella avslutning; tonmodell vid 440 Hz med förklaring. Chromium/WebKit × 390, 768, 1280, 1920. Inga nya tydliga överlapp eller klippta uttryck i den riktade översikten; längre specialsidor är avsiktligt vertikalt rullbara som före ändring. Detta är en kompletterande stickprovsinspektion, inte ny manuell granskning av alla tillstånd eller bevis för publicerad HTTPS-version. Tidigare detaljerade före/efter-testbevis bevaras. Artefakt-ID per miljö: C390 16407695497, C768 16405482094, C1280 16406495458, C1920 16407945979, W390 16408081624, W768 16406165694, W1280 16404368803, W1920 16406296927. Eftermatris 48559228350 och live 48559228603 fortfarande i kö; ingen ny publicering av elevkod eller nytt testundantag. Skärmkravet kvar i alla fem kurser, inklusive faktiskt renderade bilder.


## Aktuell avstämning – live PASS och parallell slutverifiering

H:s gemensamma livekontroll [48559228603](https://github.com/jacobflinder/Lektioner/actions/runs/48559228603) PASS på exakt `bc04d0cabb3226b4231947b867ab5c9b25b43b57`: 541/541 filer vid första försöket, 378 browserkontroller (189 lektionssidor), noll layoutvarningar. Detta är den äldre inventeringen, inte femkurs-slutmatrisen. H:s egna efterjobb WebKit 1280 och Chromium 1280 PASS. WebKit 1920: grupparbete, tonmodell och Kombinera metoder PASS, endast efterföljande exakt bytefas röd före den dokumenterat färdiga Pages-versionen. Fem efterjobb kvar i kö vid avstämningen. Ma4:s kapitel-4-regression 48559228152, repetition 48559228525 och Fy2-grupparbete 48559228470 PASS.

Arbetsordningsbeslut för att undvika onödig seriell väntan: #503 får mergas och initiera den breda slutmatrisen medan H:s kvarvarande efterjobb slutförs, eftersom (1) H:s godkända huvudgrensbaserade förhandsmatris omfattar alla åtta miljöer och gemensam livebyteverifiering nu passerat, (2) #503 ändrar endast testkod och granskningsdokument, inte någon elevresurs, (3) testkoden är byteidentisk med godkänd lokal förprovning 48544226725, (4) aktuell main har inga överlappande ändringar. Verifiera efter merge att inga elevfiler ändrats. Det går därför att köra båda testsviterna mot samma elevbytesversion. Detta ersätter tidigare krav om att vänta med själva teststarten, inte kravet på godkända eftertester före slutgodkännande. H:s fulla eftermatris och 22I:s exakta HTTPS-kontroll, Chromium/WebKit × fyra storlekar, faktiska skärmbilder och individuell evidens måste fortfarande vara godkända. Riktat omtest av WebKit 1920 när det är möjligt; ingen sänkning av testgrindar. Ingen ny elevkod, ny schemaläggning eller Spotlight-funktion.
