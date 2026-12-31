# Lunas oberoende slutgranskning · PR 653 · Jafla 1.8

## Beslut

**Publicering avvaktas.** Pilotkoden och minnesfunktionerna har kontrollerats riktat. K10 är blockerad och flera heltäckande kontrollkrav saknar ännu fullständigt belägg. Ingen sammanslagning eller Pages-publicering har gjorts. Denna rapport är en granskningsrapport, ingen färdigattest.

Granskad kodbas: `d2b5c54470065893332fb60eccc3f74a5fc1bd27`, med efterföljande rättelse J18-LUNA-03. Rapporten avser SI-systemet, Densitet och Exakta trigonometriska värden. Se [Sols överlämning](jafla-1.8-sol-overlamning.md), [tidigare Luna-kontroll](jafla-1.7-luna.md) och [K01–K26](gemensam-checklista.md). Ingen generell utrullning av 1.8 ingår.

## Källor och avgränsning

- Fy1:s tidigare kartor [SI](fy1-si-systemet-gy25.md) och [Densitet](fy1-densitet-gy25.md) dokumenterar kontroller mot original, filmer och planering. Jacobs tidigare reservbeslut används för originalkontrollen. Källornas fulla originalmaterial och samtliga bokuppgifter har inte nykontrollerats.
- Ma3c:s [tidigare överlämning](ma3c-vt27/vecka-02-03/exakta-varden-overlamning.md) använder tidigare granskad webblektion och anger uttryckligen att ny bok- och originalfilmskontroll saknas.
- Boksidan 221 och intervallen 4113–4115, 4116–4118 och 4119 står i befintlig Ma3c-lektion och äldre överlämning. Lärarens tillgängliga plan anger s. 221 och minst två nivåer. En extern plan för Matematik 5000+ 3c 2021 anger s. 219 för exakta värden, och en annan uppgiftsfördelning. Detta kan bero på upplaga eller planeringsskillnad. Varken den externa planen eller den lokala planen styrker alla deluppgifter i aktuell bok. Kontrollera aktuell upplaga och relevanta sidor före publicering. Ändra inte sidnummer utifrån den externa planen ensam.
- Jafla är lokalt, utan ny AI-attest. Inga elevsvar eller identifierare sparas i det beständiga minnet.

## Innehåll och rättelser

Sols [bildkarta](jafla-1.8-sol-overlamning.md) beskriver samtliga 33 bilder. Ordinarie struktur, aktiviteter och beräkningsordning har jämförts med tidigare pilotbas. I SI skiljs ms, m/s och Mm/s åt och volymens tre dimensioner visas. I Densitet skiljs literfrågan från kubfiguren och massan beräknas som densitet gånger volym. Ma3c:s kvadrat och liksidiga triangel behåller Pythagoras och de exakta kvoterna. En statisk triangel hade fel proportioner i reservbilden. Den korrigerades geometriskt och ett regressionstest för sidförhållandet lades till.
- Källbindningarna för den ändrade Ma3c-bilden uppdaterades efter att publiceringsprovet först upptäckt gamla hashvärden. Katalog- och synkprov passerar efter rättelsen.
- Jafla ger platsbunden hjälp, figursteg och återblick. Minnet är på i individuell repetition enligt Jacobs senaste beslut. Avstängning och radering finns. Klassrumsläge använder inte minnet. En delad webbläsarprofil delar också minne. Lagringen kan läsas av andra skript på samma origin. Huvudmannens dataskyddsbedömning är inte verifierad.

## Oberoende räkneprov

- SI bild 4: 300 · 10⁶ m/s · 0,10 · 10⁻³ s = 30 000 m = 30 km. Bild 8: 1 dm² = 100 cm² och 1 dm³ = 1 000 cm³.
- Densitet bild 4–6: 1 cm³ = 1 ml = 0,001 l. 2,7 g/cm³ = 2,7 kg/dm³ = 2 700 kg/m³. m = ρV och V = m/ρ. För 20 cm³ aluminium blir massan 54 g. Bild 8: (54 − 27) g / (20 − 10) cm³ = 2,7 g/cm³.
- Ma3c bild 2–6: diagonal i en enhetskvadrat √2. Halv liksidig triangel med sida 2 ger höjd √3. sin 30° = 1/2, cos 30° = √3/2 och tan 30° = √3/3. Vid 90° är tangens odefinierad. Bild 9: kateterna är 6 cm och 6√3 cm.
- 85 fristående matematikprov och 468 generatorfall passerar lokalt. Dessa täcker inte varje äldre lösningskedja eller alla möjliga elevsvar.

## Visuell kontroll och testbevis

- På föregående kodrevision har Chromium och WebKit riktade prov av navigering, hjälp, egna svar och återställning. Slutrevisionens körning länkas nedan. Minnesproven omfattar webbläsaromstart, SI→Densitet, frivillig återblick, klassrum, radering mellan flikar och Ma3c:s rotbråk. Se [pilotkörningen](https://github.com/jacobflinder/Lektioner/actions/runs/53010666933).
- Föregående kodrevision gav 107 tillstånd per bredd och motor, 856 totalt. Samtliga 32 kontaktkartor har inspekterats, kompletterat med förstorade start- och detaljvyer. Detta är inte en fullstorlekskontroll av varje tillstånd. Den ändrade statiska triangeln behöver jämföras med slutrevisionens bildartefakter.
- [Frågeguidens omprov](https://github.com/jacobflinder/Lektioner/actions/runs/53011888977) fann att Ma3c:s Jafla inte öppnades efter triangeländringen. Källskyddets Git-blob och granskningspostens digest har rättats. Ett enhetsprov binder skyddet till aktuell HTML. Nytt webbläsarprov krävs.
- [Jafla publicering](https://github.com/jacobflinder/Lektioner/actions/runs/53010667282) passerade på granskad kodrevision. Aktuell kursregression och bildjobb redovisas nedan. Fysisk projektor och faktisk elevprövning har inte genomförts.

## Kontrollmatris

Status avser alla tre piloter var för sig. EJ KONTROLLERAD betyder att ett delprov finns men att hela kravet saknar belägg. Tidigare prov och aktuella begränsningar redovisas i kolumnen för belägg. Ingen ej tillämplig markering används för saknade underlag.

### K

| Krav | SI | D | M | Belägg och begränsning |
|---|---|---|---|---|
| K01 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Källkarta och bas jämförda. Tidigare Fy1-beslut gäller; ny bokkontroll och direkt Ma3c-originalkontroll saknas. |
| K02 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Fy1-index är byteidentiska med basen. Ma3c:s ändring gäller triangelns proportioner och etiketter. Sambanden i stödet är riktade till de etablerade metoderna. Full originaljämförelse saknas. |
| K03 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Oberoende prov 85 och 468 generatorfall passerar. Samtliga äldre uppgifter och lösningar är inte omräknade. |
| K04 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Kubens tre dimensioner, densitetens omskrivning och de två specialtrianglarna omräknade. Alla äldre härledningar saknar nytt belägg. |
| K05 | PASS | PASS | PASS | Bild 1 och 11 i Fy1 visar tre mål och motsvarande kontroll. Ma3c har mål på bild 1 och uppgifter på bild 11; visas i bildproven. |
| K06 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Båda Fy1 har tänketid och gemensam modell. Ma3c har beslut före lösning. Alla lärar- och elevvägar återstår. |
| K07 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktade prov av felsvar och skyddad vy passerar. Alla svarsalternativ och återkopplingsvägar är inte provade. |
| K08 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Kub, densitet och rotbråk har sammanhängande steg. Äldre lösningskedjor är inte fullständigt omräknade. |
| K09 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Upprätta enheter och matematiska bråk kontrollerade i riktade fall. Alla etiketter, dynamiska värden och svar kräver inspektion. |
| K10 | BLOCKERAD | BLOCKERAD | BLOCKERAD | Fy1:s kursplan anger s. 18–23/201–207 respektive s. 26–28/214–223. Tidigare källkarta stöder intervallen. Alla deluppgifter har inte verifierats mot aktuell bok. Ma3c:s plan anger s. 221, medan en extern plan för 5000+ 2021 anger s. 219. Se bokfrågan nedan. |
| K11 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Socrative på SI 9, mätaktivitet på D 9 och bokarbete på M 11 bevarade. Aktivitetskod och originalens alla moment ej nyverifierade. |
| K12 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Startbilder och centrala figurer har inspekterats. Bildvis behovsprövning av samtliga interaktioner återstår. |
| K13 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Kvadratens diagonal, triangelns höjd och lika volymer kontrollerade. Övriga geometriska lägen behöver full kontroll. |
| K14 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Ljusets enheter, densitetens lutning och sidrollerna vid 30°/60° jämförda i riktade fall. Alla modellfall återstår. |
| K15 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Ma3c:s diagonal och höjd byggs stegvis; tidigare led finns kvar. Samtliga lösningsvägar är inte inspekterade. |
| K16 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Reglage och modeller bevarade. Alla ändlägen, mellanlägen och kombinationer har inte omprovats visuellt. |
| K17 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Återgång och stegning provas i riktad matris med reducerad rörelse. Normal rörelse och alla återställningar återstår. |
| K18 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Gemensam fokusfunktion är synkroniserad. Full visuell kontroll av 20/100-procentslägena och tangentbord återstår. |
| K19 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Bildurval i fyra bredder inspekterat. Taxietikettens överlappning rättad. Full inspektion i samtliga kombinationer återstår. |
| K20 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | 856 tillstånd från föregående kodrevision granskades i 32 kontaktkartor, med utvalda bilder även i full storlek. En statisk triangelbild ändrades därefter i Ma3c. Slutrevisionens bildjobb måste jämföras separat. |
| K21 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktad pilotmatris omfattar klick, hjälp, återgång och figursteg. Alla diskreta kontroller, länkar och inmatningssätt återstår. |
| K22 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Index identiska mot Astra; ändrade JS- och stödfiler jämförda. Full rendering av alla relevanta interaktioner återstår. |
| K23 | PASS | PASS | PASS | Sju genererade kopior, 205 versionsbindningar och 1 415 katalogposter kontrollerade. Efter triangelrättelsen uppdaterades fem hashbindningar och katalog-/publiceringsprov passerade lokalt. Ingen ny AI-attest. |
| K24 | ÅTGÄRD KRÄVS | ÅTGÄRD KRÄVS | ÅTGÄRD KRÄVS | Rättelser och kvarstående källgräns finns i felloggen. Bokuppgifter och den fulla slutgrinden är ännu inte styrkta. |
| K25 | BLOCKERAD | BLOCKERAD | BLOCKERAD | Ingen sammanslagning. K10 och övriga ofullständigt styrkta kontroller hindrar publicering enligt K-protokollet. Regressionsstatus redovisas separat. |
| K26 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Denna rapport och Sols 33-bildskarta finns. Slutlig publicerings- och Pages-verifiering saknas. |

### J15

| Krav | SI | D | M | Belägg och begränsning |
|---|---|---|---|---|
| J15-01 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | 33-bildskarta finns, med källbegränsningarna ovan. |
| J15-02 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Ordinarie index jämförda med basen. Ma3c:s statiska triangel har korrigerad geometri. Direkt originaljämförelse saknas. |
| J15-03 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Literomvandling, omskrivning och rotbråk förklaras med varför. Alla hjälpsvar ej lästa. |
| J15-04 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktade hjälpval och skyddade vyer testade. Alla hjälpval på varje bild återstår. |
| J15-05 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Egna svar provas i riktade pilotvägar och generatorfall. Full kontroll av alla svarsmängder återstår. |
| J15-06 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Parser och MathML-förhandsvisning kontrollerade. Beröring och samtliga renderade notationer återstår. |
| J15-07 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktade ekvations-, enhets- och precisionsprov passerar. Alla relevanta domän- och ekvivalensfall återstår. |
| J15-08 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Lokala prov av syntax, parentes och division med noll. Alla felvägar i renderad vy är inte provade. |
| J15-09 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Felmönster för densitet och trigonometriska kvoter finns. Full felsvarsmatris saknas. |
| J15-10 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Rätt svar prövas före felkandidat i lokala prov. Tvetydiga fall behöver fullständig genomgång. |
| J15-11 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Densitetens formelomskrivning och Ma3c:s sidroll har riktade följdfrågor. Alla oväntade fel återstår. |
| J15-12 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktad hjälp till mellanled och förkunskap finns. Alla stöd- och omförsöksvägar återstår. |
| J15-13 | PASS | PASS | EJ KONTROLLERAD | Återgång med bevarat svar och enhet prövad i Fy1. Ma3c och alla avbrottslägen återstår. |
| J15-14 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Tidigare steg behålls i de inspekterade förklaringarna. Samtliga kedjor återstår. |
| J15-15 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Skyddade uppföljningar jämförda med basen; facitdöljning i alla interaktionslägen återstår. |
| J15-16 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Kuber, graf och specialtrianglar har riktade figurer. Full behovsinventering per bild återstår. |
| J15-17 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Pythagoras och densitetsgrafens etikett kontrollerade. Alla figurers geometri återstår. |
| J15-18 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Gemensam modell och återställning finns. Ändlägen och kombinationer behöver full omkontroll. |
| J15-19 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | 468 Fy1-fall över 12 startvärden och tre nivåer passerar. Full progression i alla pilotvägar återstår. |
| J15-20 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Rätt med stöd skiljs från eget försök i riktade prov. Alla övergångar till ny uppgift återstår. |
| J15-21 | PASS | PASS | PASS | Sju genererade kopior, 205 versionsbindningar och 1 415 katalogposter kontrollerade. Efter triangelrättelsen uppdaterades fem hashbindningar och katalog-/publiceringsprov passerade lokalt. Ingen ny AI-attest. |
| J15-22 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Lokal begränsad parser och inga nya externa anrop i ändringarna. Full nätverks- och lagringskontroll återstår. |
| J15-23 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktad fyrbreddsmatris och inspekterade bildurval finns. Full K20-inspektion återstår. |
| J15-24 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Fellogg och kodprov finns. Slutgrind och lärarens beslut om standarden återstår. |

### J17

| Krav | SI | D | M | Belägg och begränsning |
|---|---|---|---|---|
| J17-01 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Lokala frågor, figurer och återgång har riktade webbläsarprov. Alla ingångar och fokuslägen återstår. |
| J17-02 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Riktade frågor om liter, prefix och rotbråk kontrollerade. Alla sök- och hjälpsvar är inte genomlästa. |
| J17-03 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Pekning till nya led och aktuell återblick har riktade webbläsarprov. Full kontroll av alla rullnings- och rörelselägen på slutrevisionen återstår. |
| J17-04 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Parser, symboler, precision och MathML prövade lokalt och i urval i webbläsare. Full visuell notation återstår. |
| J17-05 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Densitetens felaktiga omskrivning upptäcks i riktat prov. Alla felkategorier och mellanled återstår. |
| J17-06 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | 468 numeriska generatorfall passerar. Full elevprogression och Ma3c:s samtliga vägar återstår. |
| J17-07 | EJ KONTROLLERAD | EJ KONTROLLERAD | EJ KONTROLLERAD | Versionssynk och lokal kod kontrollerade. Fullt nätverks-, lagrings- och säkerhetsprov återstår. |

### J18

| Krav | SI | D | M | Belägg och begränsning |
|---|---|---|---|---|
| J18-01 | PASS | PASS | PASS | Lokal lagring per origin och profil, individuellt läge. Riktade omstartsprov. |
| J18-02 | PASS | PASS | PASS | Vitlistade ämneskoder, steg och dag, högst sex ämnen. Enhetsprov av validering och 30 dagars gallring. |
| J18-03 | PASS | PASS | PASS | SI→Densitet och Ma3c:s rotbråk provade efter eget svar. Stöd kan öppnas frivilligt. |
| J18-04 | PASS | PASS | PASS | Radering, avstängning och synkronisering mellan flikar provas. |
| J18-05 | PASS | PASS | PASS | Arbetsminne nollställs och personliga återblickar döljs i klassrum. Delad profil delar lagring. |
| J18-06 | PASS | PASS | PASS | Vitlista och hantering av nekad lagring provas lokalt. Ingen minnesserver eller överföring av råsvar i modulen. |
## Senaste rättelse av pilotprovet

Pilotkörning 53014004596 nådde Ma3c men testet mätte kvadratbildens triangel i stället för den liksidiga triangeln. Testet avgränsas nu till rätt bild. Det lokala geometriprovet passerar. Omkörning i Chromium och WebKit krävs före publicering.

## Omprov och sista inspektion

På kodrevision `ab097628582071b5f0ce5967cf9bd185fde22f5d` passerade [pilotproven](https://github.com/jacobflinder/Lektioner/actions/runs/53016567041), [frågeguiden](https://github.com/jacobflinder/Lektioner/actions/runs/53016567073) och [publiceringssynken](https://github.com/jacobflinder/Lektioner/actions/runs/53016566961). Pilotproven omfattar båda webbläsarna och fyra bredder. Den liksidiga triangeln kontrollerades i både reservbild och konstruktion. Det beständiga minnet och återblickarna provades i separata webbläsarprov.

Samtliga 856 aktuella JPEG-bilder jämfördes med de tidigare inspekterade kontaktkartornas originalbilder. Alla 856 var byteidentiska. De ändrade reservkoordinaterna kontrollerades dessutom numeriskt och figuren inspekterades i mobil- och projektorvy. Ingen fullstorleksinspektion av alla bilder har gjorts.

En genomläsning av alla 33 bilders synliga uppgifter, lösningar och återkoppling gav inga ytterligare påvisade räknefel. De 85 matematikproven och 468 generatorfallen passerade. Detta verifierar inte innehållet i de externa bokuppgifterna eller varje möjlig återkopplingsväg. SI- och densitetslektionernas HTML och innehålls-JavaScript samt Ma3c:s vidareutvecklingsskript är byteidentiska med PR-basen `9eb1cb44d18d967437f01461885761dd9732914e`. Ma3c:s HTML har endast den redovisade figurändringen. Jaflastödet har ändrats separat.

K10 förblir blockerad. K03, K04, K20 och K22 har delbelägg enligt matrisen och saknar fullständig verifiering av samtliga krav. Ingen publicering har genomförts.
