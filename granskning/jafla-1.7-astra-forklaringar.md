# Astra till Sol och Luna · Jafla 1.7 · Förklaringar i tre publicerade piloter

Utgå från main 9eb1cb44 efter PR #652. Uppdatera SI-systemet, Densitet och Exakta trigonometriska värden på befintliga adresser. Behåll Jacobs metoder och uppgifter. Läs [grundprotokollet](jafla-1.7-protokoll.md), [Sols tidigare prov](jafla-1.7-sol-protokoll.md) och [Lunas öppna punkter](jafla-1.7-luna.md). Jacobs senare beslut gäller för dessa piloter. Luna publicerar efter sin kontroll. Jacob granskar på webben därefter och avgör separat om standarden ska fastställas.

## Sol · genomför och testa

Börja med en genomgång av alla 33 bilder. Skriv upp vad eleven sannolikt frågar om vid varje hjälpknapp och vilket mellanled som löser svårigheten. Prova dagens beteende först. Bevara fungerande vägar. Ändra förklaringar som svarar på fel fråga, hoppar över varför eller röjer nästa beslut. Följande prov gäller även när funktionen redan finns.

- **SI 3 och 6.** ”Är m alltid meter?” Visa var m sitter i ms och m/s, vad snedstrecket betyder och hur Mm/s skiljer sig. Be om sammanhang för ett ensamt m. ”Är 0,00520 g större än 0,0052 g?” Visa samma värde i mg och markera hur den sista nollan ändrar angiven precision. Låt eleven förklara skillnaden.
- **SI 8 och Densitet 4.** ”Varför blir det tusen när det går tio centimeter på en decimeter?” Bygg en rad med 10 små kuber, ett lager med 100 och 10 lager med 1 000. Koppla varje faktor till en kant. Visa 1 dm³ = (10 cm)³ = 1 000 cm³. Vänd frågan och visa varför 1 cm³ är en tusendels liter, alltså 1 mL. Vid svar 10 eller 100, fråga om eleven räknat en kant respektive ett lager. Ge ett nytt försök. Figurknappen i Densitet förklarar i stället varför två lika stora kuber kan ha olika massa.
- **Densitet 5, 6 och 8.** Låt eleven följa mass- och volymenheterna var för sig. Utgå från ρ = m/V för positiv volym. Vid m = ρ/V, fråga vilken operation som tar bort nämnaren. Visa på begäran multiplikation med V i båda led och förkortningen. Knyt 2,7 g per cm³ till 20 lika stora delar. Facit för kontroll är 54 g. Skilj rätt tal med fel enhet från 22,7 g, 0,135 g och 7,41 g. Fråga hur eleven tänkte när flera förklaringar är möjliga. Utmana med varför massan fördubblas men linjens lutning är densamma när volymen fördubblas för samma homogena material. Visa förändringarna på båda axlarna.
- **Ma3c 2–9.** Förklara endast synliga konstruktionssteg, även efter bakåtsteg. Vid sin 45° ska 1/√2 bekräftas som exakt. Visa varför multiplikation med √2/√2 bevarar värdet när heltal i nämnaren efterfrågas. Skilj avrundning 0,7071 från ett möjligt vinkelbyte vid 1/2. Visa hur samma sida byter roll vid 30° och 60°. Låt eleven motivera varför sinus och cosinus byter plats. Prova alla 15 tabellförklaringar, särskilt division med noll för tan 90°. Bevara metodval före lösning på bild 9.

## Gemensamma krav på elevens väg

1. Under genomgången ger läraren tänketid och styr modellen på projektorn. Eleven kan svara på papper och i par. Egen dator hör till efterföljande arbete. Jafla ska kunna visas i klassrummet.
2. En panel. Visa en kort första ledtråd och därefter en annan representation vid fortsatt svårighet. Låt tidigare led stå kvar. Flytta den befintliga animerade handen till den nya detaljen, även i text och MathML. Prova rullning, ändrad bredd, minskad rörelse, stängning och återgång.
3. Bevara begreppslista, fria frågor, matematikinmatning via skript och förhandsvisning. Storheter, upprätta enheter med snedstreck, riktiga bråk och exponenter återges i MathML. Prova samtliga inmatningsfall i J17-04.
4. Prova känt, tvetydigt och oväntat fel, ogiltig syntax, upprepat fel, rätt med stöd och två självständiga lösningar. Bevara elevens svar under hjälp. Minska stöd vid framsteg. Nästa utmaning ska kräva motivering eller överföring till en annan situation. Låt stödet vara tillgängligt.
5. Utred [SI-kontrollen](https://github.com/jacobflinder/Lektioner/actions/runs/52991635374) mot basen. Den förväntade HTML-filen saknar tre Jafla-resurser. Verifiera avsikten och testa deras närvaro, antal och ordning med bibehållet skydd av övrig källa. Utred även [webbkontrollen](https://github.com/jacobflinder/Lektioner/actions/runs/52991635192) separat. Felet gällde Fy2 Brytningslagen. Alla tre piloternas navigation passerade. Ändra inte Fy2 inom denna order.

## Jafla 1.7 · Sol genomför tillfälligt minne i alla tre piloter

Komplettera J17-05–07. Låt Jafla ibland återkomma till något eleven övat på tidigare under samma arbetspass. Följ både svårigheter och framsteg. Behåll nuvarande matematikskript och elevens möjlighet att välja stöd eller utmaning.

- [ ] Använd endast arbetsminnet på den öppna lektionssidan i individuellt arbetsläge. Behåll sammanhanget mellan uppgifter, bildbyten och när panelen stängs och öppnas igen. Visa en kort förklaring och ett val att nollställa minnet. Rensa vid avslutat pass, omladdning, sidutträde även vid bakåtnavigering och byte till klassrumsläge. Inga personliga påminnelser eller insamling i klassrumsläget.
- [ ] Håll endast reda på delmoment, återkommande felmönster, använt stöd och självständiga framsteg. Spara inga namn, identifierare, fritextfrågor eller svarskopior i minnet. Ingen webbläsarlagring, inga uppgifter i URL, loggar eller nätverksanrop. Använd aldrig historiken för betyg eller omdömen om elevens förmåga.
- [ ] Efter ett enstaka eller tvetydigt fel, fråga hur eleven tänkte. Vid ett återkommande tydligt mönster, erbjud en kort ledtråd nästa gång samma mellanled behövs. Låt eleven först försöka själv. Erbjud en frivillig återblick efter en annan uppgift. Avstå vid orelaterade frågor, upprepa inte samma påminnelse och respektera ett nej.
- [ ] Skilj lösning med hjälp från självständig lösning på en ny, likvärdig uppgift. Ge ibland konkret positiv återkoppling på det eleven nu klarar. Efter två självständiga korrekta förstaförsök i följd inom delmomentet, tona ned stödet, sluta påminna om det gamla felet och erbjud fördjupning. Behåll hjälp på begäran.

### Sol testar och Luna verifierar oberoende

| Pilot | Händelse under samma pass | Förväntad återkoppling vid en senare uppgift |
|---|---|---|
| SI-systemet | Eleven har räknat ett lager i stället för hela kuben och fått hjälp. | ”Du räknade nyss hur många små kuber som ryms i ett lager. Hur många lager ryms på höjden?” Visa lagren på begäran. |
| Densitet | Eleven har behövt hjälp att lösa ut massan och klarar sedan en ny uppgift själv. | ”Nu multiplicerade du densiteten med volymen på egen hand. Hur kan du se på enheten att svaret är en massa?” |
| Exakta trigonometriska värden | Eleven har tidigare behövt stöd för att få ett heltal i nämnaren. | Bekräfta först ett korrekt exakt värde. När uppgiften kräver omskrivning, erbjud ”Vill du se igen varför vi får förlänga med roten ur tre?” Anpassa roten till den aktuella nämnaren. |

Använd exemplen endast när elevens faktiska steg ger stöd för formuleringen. Prova även en elev som klarar allt från början. Dokumentera både när Jafla ska återkoppla och när Jafla ska vara tyst. Testa nytt pass på delad dator, byte till projektor och tillbaka, omladdning, återställning, bakåtnavigering och två flikar. Kontrollera att inget följer med till nästa elev efter nollställning och att minnesfunktionen inte skriver eller skickar elevdata. Lägg bevisen i överlämningen.

## Jafla 1.8 · separat planeringspunkt för Sol

- [ ] Beskriv hur ett lokalt minne mellan lektioner och kapitel skulle kunna erbjuda repetition efter några dagar eller veckor och uppmärksamma framsteg. Exempelvis kan eleven återanvända SI-lektionens volymomvandling i Densitet. Beskriv även hur eleven kan se, rätta, stänga av och radera minnet, hur automatisk gallring ska fungera och hur delade enheter skyddas.
- [ ] Dokumentera ändamål, minsta datamängd, åtkomst, lagringstid och risker. Låt huvudmannen med dataskyddsombudets stöd bedöma rättslig grund, regler för lokal lagring och behov av konsekvensbedömning före aktivering. Ingen beständig historik, elevinloggning eller synk mellan lektioner i denna PR. J17-07 gäller fortsatt. Beslut om 1.8 hanteras separat från publiceringen av 1.7.

## Överlämning och publicering

Sol dokumenterar före och efter per bild, konkret elevsvar, förväntad och faktisk återkoppling, pekmål, nytt försök, revision och testbevis. Redovisa samtliga 57 punkter per pilot enligt protokollet, även öppna punkter. Uppdatera fellogg, synk och berörda källkort. Lämna PR till Luna och meddela Jacob när det är dags att byta.

Luna räknar själv, väljer andra svar och granskar skärmbilder samt elevvägar i båda motorerna och alla fyra bredder. Pröva särskilt om en elev kan förklara varför och sedan lösa ett nytt exempel själv. Redovisa skillnaden mellan simulerade elevsvar och verklig elevprövning. Rätta fynd, kör om berörda tester och kontrollera källor enligt Jacobs beslut. Stoppa vid oavgjord metodkonflikt eller annan blockerande brist enligt protokollet. Efter godkänd kontroll publicerar Luna på ordinarie adresser, verifierar faktiska resurser och interaktioner och lämnar tre direktlänkar till Jacob. Ingen generell utrullning ingår.
