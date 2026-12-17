# Publiceringsgranskning för vecka 3

17 december 2026. Jacob har uttryckligen beställt publicering efter lokal jämförelse. Omfattningen är de åtta befintliga webblektionernas Jafla-tillägg. Ingen omläggning av ordinarie lektionsmotor, planering, bokarbete eller bedömning. Webblektionerna på main 9b5e92c är källbaslinje. Full originalfilm-/bokomgranskning och klassrumsutvärdering är inte utförda i detta tillägg. Lärarens publiceringsbeslut är inte en AI-attest eller ett påstående om uppmätt lärandeeffekt.

| Kontroll | Belägg och avgränsning |
|---|---|
| K01 | sources.json, support-map.json och check-source.cjs. Åtta versionsbundna webblektioner, 87 uttryckliga bildkopplingar. Två handregelstexter hämtade från lärarens beslutade metod i PR571 c0903d55, sparade i reviewed-induction-start.json. |
| K02 | Ordinarie innehåll bevaras. Konventionell strömriktning används på induktionsbild 1–2 och i motsvarande Jafla-hjälp. U för induktionsspänning och ε för effektiv dos. |
| K03 | check.cjs med 112 numeriska/vinkelkontroller och oberoende referensvärden. Kontrollmotorn byteidentisk med dokumenterad PR571-referens. |
| K04–K05 | Ordinarie definitioner, bevis, härledningar, lektionsbåge och mål bevaras genom källjämförelsen. Tillägget förklarar och tränar samma modeller, ersätter inte lektionsgenomgången. |
| K06–K08 | Åtta hjälplägen. Egna försök före jämförelse, kumulativa lösningssteg, skyddade slutbilder. Fritext bedöms inte automatiskt. check-integrated, check-state och check-browser. |
| K09 | MathML-förhandsvisning, rot/bråk/potens/vinkelsvar, svenska decimaltecken. check-browser och check-layout. |
| K10–K11 | Befintligt bokarbete, läxa, Socrative, aktiviteter och demonstrationer bevaras enligt check-source. Inga nya bedömningsuppgifter eller boktexter kopieras. |
| K12–K14 | Synlig käll-SVG kopieras till förklaringen. De 36 träningsområdena har ämnesanknutna exempel/figurer. Uttrycklig bildkoppling och titelkontroll, inte gissad bildkontext. Tidigare dokumenterade figurfel rättade i PROTOKOLL. |
| K15–K17 | Lösningar öppnas stegvis och tidigare led ligger kvar. Källans reglage uppdaterar figurkopian enligt check-dynamic. Tillägget introducerar inga tidsstyrda animationer och ändrar inte källans animationsmotor. |
| K18 | Fokusläge ändrar inte lektionen. Dess fasta flik döljs när hjälpen är i bild och återkommer vid återgång. Escape återför fokus till Jafla. |
| K19–K20 | Layoutkontroller vid 390, 768, 1280, 1920 px, 32 lektion/bredd-kombinationer med åtta hjälplägen; 24 särskilda prov av dokumentflöde och automatisk höjd. Faktiska Chrome-bilder av de åtta modulerna granskade under utvecklingen och den nya placeringen verifierad i öppna induktionsvyn. Full visuell inspektion av alla 87 bilder i varje möjligt tillstånd och fysisk projektor/iPad är inte gjord. Chromium/WebKit körs i publiceringsjobbet och ska vara gröna före merge. |
| K21 | Navigering, återställning, tangentbord, stängning, egen inmatning, rätt/fel/otolkbar syntax, bevarat svar, byte av bild och skydd mot ändrad källrubrik har riktade browserprov. Ingen extern AI eller sparade elevsvar. |
| K22 | check-source verifierar samtliga åtta lektionsfiler. Sju är exakt oförändrade efter borttagning av laddningstaggen. Induktion har exakt de två dokumenterade metodrättelserna; övriga 22 sidobjekt, figurer och motor är bevarade. |
| K23 | Katalogbyggare, test-search, test-publication och check-publication. Källkortsblobbar och täckningskartor är uppdaterade efter innehållsjämförelsen. Inga nya godkännanden för AI. |
| K24 | FY2-003-001 har kompletterats med rättelsen i induktion. Räknestugans separata metodkonflikt ligger utanför detta paket och hålls öppen. |
| K25–K26 | GitHub-jobb på samma publiceringsrevision, senaste main kontrolleras före merge, publicerade resurser och interaktioner kontrolleras efter Pages. Aktuellt utfall redovisas i slutrapporten. |

Detta är publicering av det beställda Jafla-tillägget, inte slutattest enligt varje punkt för hela de äldre webblektionerna eller för vecka 2-paketet i PR571. Ingen publicering eller överskrivning av den separata Jafla 2.0-servern ingår.
