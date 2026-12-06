# Fy1 kapitel 5 – riktad visualiseringsrevision 2026-12-06

Mandat: granska återstående lektioner efter föregående publiceringsomgång. Ändra fysikens representation direkt vid ändrat reglage; exakt beräkning ska fortfarande kräva elevens aktiva val. Bas 841a317e5c165d723a41677cce5c397ddcbabadc. Befintliga pulkamodeller i Arbete och energi och Bokarbete, Socrative och fotad uppgift (PR #414) ingår inte i denna ändring.

## Inventering och ändringskarta

| Lektion | Berörd representation | Riktad ändring |
| --- | --- | --- |
| Läges- och rörelseenergi | Bild 5 och 7 | Proportionella rörelseenergistaplar vid ändrad fart; läges-/rörelseenergi vid flyttad fallmarkör. Exakt energifaktor respektive procenttal döljs tills beräkning visas. |
| Effekt och verkningsgrad | Bild 6 | Effektfördelning ljus/värme, summa 10 W, visas direkt vid ändring; talvärden separat. |
| Extra övning – arbete, energi och effekt | Bild 2–4 | Kraftpil på ramp, fjädergrafens area och pendelns två energistaplar följer val/reglage. |
| Extra övning – vagnens energi | Bild 2 och 5 | Grafarea respektive vändpunkt följer toppkraften, beräknat arbete, fart och höjd separat. |
| Extra övning – vinschens effekt | Bild 4 | Lastposition och nyttig/övrig energi reagerar direkt på tid och verkningsgrad. |
| Repetition – arbete och mekanisk energi | Bild 5 | Energistapel följer studshöjden. Uppgiften att själv markera en fast grafarea på bild 3 kvar. |
| Repetition – effekt och verkningsgrad | Graf och areaval | Lästa modellkoden: effektlinjer reagerar direkt på tiden. Elevernas avsiktliga areaval och fast ljus/värmejämförelse behålls i denna etapp. |
| Rörelsemängd och impuls | Impulsgraf | Lästa modellkoden: pulsens bredd och höjd ändras direkt, med separat areauppgift. Ingen ändring i denna etapp. |
| Elastiska och oelastiska stötar | Bild 4 | Vald stöts fysiska utfall med hastighetspilar och energistapel blir synligt direkt, numeriska sluthastigheter först vid facit. |
| Laboration – impuls och rörelsemängd | Bild 6 | Digital stöts efterläge följer valet. Fysisk laboration, mätvärden, arbetsinstruktion och beräkningar kvar. |
| Repetition inför veckokoll rörelsemängd | Bild 3 | Impulsens slutpunkt följer valet, beräknat värde separat. |

## Kontroller och begränsningar
- Samtliga 11 återstående lektionslokala modellskript i kapitel 5 lästa. Översiktlig modellinventering även för fem lektioner i kapitel 6 och fem i kapitel 7. Inte en fullständig original- eller visuell slutgranskning.
- Befintlig källkarta `granskning/fy1-bokarbete-och-rorelseenergi-gy25.md` läst; originalexemplen 1 000 kg, 90 km/h, luftkuddefallet 342 fot, härledning och Socrative 502 ska bevaras. Förnyad sökning efter 221215-originalet i biblioteket gav ingen verifierbar fil i denna etapp. De övriga originalfilmerna/PDF:erna är inte nygranskade. Ändringarna är avsiktligt begränsade till befintlig modells presentation och motsvarande elevinstruktion.
- Direkta koddifferenser och exekverad lektionsdata kontrollerade för de första åtta ändrade lektionerna: antal bilder, mål, övriga data och samtliga lösningssteg oförändrade. Ändringar i body/side begränsade till tabellens berörda bilder. Den nionde lektionen måste kontrolleras på motsvarande sätt.
- Fysik: fast massa ger E_k proportionell mot v²; fall och pendel bevarar mekanisk energi i idealmodellen; 10 W fördelas utan ändrad total; rampkraft och färdsträcka ger samma arbete; fjäderarea är triangel; vagnens vändhöjd proportionell mot arbete; vinschens nyttiga energi oförändrad vid samma lyft; studshöjd motsvarar energiandel; tvåvagnsstöten bevarar total rörelsemängd; endast elastisk stöt bevarar rörelseenergi. Inga nya beräkningsmetoder eller ändrade givna värden.
- JS-syntax kontrollerad. Nio befintliga browserregressioner kompletterade med direkt visualisering före facit och dolda numeriska värden efter reglageändring. Separat bildpaket från gemensam workflow tillagt.
- **Status: riktade ändringar sparade. Browser-QA, faktisk visuell slutkontroll i fyra storlekar, kvarvarande källkontroll och verifierad publicering återstår.** Inget nytt godkännande i det övergripande granskningsregistret.

## Visuell kontroll, fortsättning
Jacob har klargjort att originalkontrollen redan gjordes när lektionerna skapades. Den ska inte göras om i denna riktade revision. Faktiska bildfiler öppnade från artefakt 15982029532 (run 47635976692). Tolv förändrade modeller, åtta lektioner, granskade i 390, 768, 1280 och 1920 px, 48 riktade skärmbilder. Figurer, reglage och återkoppling ryms på 1280×800; i vissa fall ligger navigeringen under vikningen och mobil/surfplatta kräver vertikal scroll. En verklig bildbrist: i rörelsemängdslaborationen hade två fartpilar ritats som två subpaths i samma SVG-path, så bara den sista fick pilspets. Rättat till två separata paths med marker-end, regression för båda. Ny skärmbild av rättelsen krävs. Stötmodellens test avbröts av flyttalsavrundning i energistapelns bredd; rättat med 1e-8 tolerans utan att ändra fysiken. Ny testkörning krävs för stötmodellen och rättade labben; inspektera faktiska bilder från båda i alla fyra storlekar. Ingen övrig visuell blockerare upptäckt i de 48 riktade bilderna. Uppföljning av de åtta oförändrade modelllektionerna sker separat vid behov, inte genom ny originalgranskning.

## Omkontroll 6 december
Full browser-QA 47639224251 godkänd på kodversion c800715717789ada600264bb0fa1c71f7802a439. Åtta faktiska PNG-filer öppnade från ZIP-artefakt 15983133795: elastisk-stot och datorlab-elastisk-stot i alla fyra storlekar. Labben visar nu båda pilspetsarna före stöten och korrekta riktningar efteråt; dess projektorbild är 1280×800 och fullständigt läsbar. Stötmodellens bilder är horisontellt läsbara, men vid 1280×800 är den fulla sidan 1013 px hög och facit delvis nedanför vikningen. Därför riktad CSS-ändring i lektionens index (6ac2e6d70d09434030a35bcda22884833f438812) och nytt strikt projektortest (63e9bf32e4a346f4b48cd314c7bcb199bc3e1791). Endast layout ändrad, ingen fysik eller lektionsdata. Separat snabb QA med bildpaket via .github/workflows/fy1-collision-visual-qa.yml (26fc61880098ce71d23585dadda4d8b20531e371). Sista kontroll: den nya körningen måste vara grön och faktiska nya projektorbilder inspekteras före merge. PR420 är mergad och eftermerge-kontroller, inklusive verifierad publicering, är godkända (47639006875, 47639006945, 47639006987). Tidigare originalkontroll gäller enligt läraren.
