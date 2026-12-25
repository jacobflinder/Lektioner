# Rätvinkliga trianglar – överlämning VT 2027

Status: SLUTGRANSKAD – PUBLICERING BEGÄRD. Publicerad version ska verifieras efter sammanslagning. Ingen AI-attest.

Lektion: Trigonometri i rätvinkliga trianglar – repetition. Planerat datum: tisdag 12 januari 2027, verifierat i `mato1c/planering/planering-data.json`. Adress: `mato1c/kapitel-4/ratvinkliga-trianglar/`.

Arbetsgren: `draft/ma3c-ratvinkliga-pedagogik-vt27`. Utgångscommit: `4d0ef91a04073e161c15e5a78a32fb2fd472758d`. PR: [#622](https://github.com/jacobflinder/Lektioner/pull/622), utkast. Konstruktion och granskning: 25 december 2026.

## Styrning och originalkontroll

Läst: rotens AGENTS.md; K01–K26; figur-/interaktionsinstruktionen; före/efter-kraven; fokuskraven och registret; tidigare Ma3c-standardjournal; lektionsspecifik JAFLA-KALLKARTA; Jafla 1.0, Jafla 1.5/J15-01–24, vecka-2-protokoll och införandeplan; Jaflas publiceringsflöde; gemensamma lokala instruktioner; Ma3c:s didaktiska grund v1.5; befintlig kod, planering, stöd, övningar och tester.

Jacob har i detta uppdrag uttryckligen valt EN lektion och förbjudit publicering. Det har företräde framför referenspaketets äldre arbetsordning. Inget annat ämnesinnehåll i andra lektioner ändras.

Lokalt tillgängliga original i Kapitel 4 avser sinussatsens två fall, cosinussatsen och tillämpningar, inte denna lektion. Lokala filmer/transkript saknar denna genomgång. Aktuellt bokunderlag slutar före s.218. Därför används enligt uppdragets uttryckliga reservregel den befintliga tidigare granskade lektionen, utan påstående om ny kontroll av saknade original. Den historiska källkartan beskriver originalkontrollen 2026-12-15 och metodrättelsen; den är läst men inte en ny originalattest.

Boksidor och nivåintervall är bekräftade av Jacobs aktuella uppdrag och planeringen: s.218–220; nivå 1 4101–4106, nivå 2 4107–4109, nivå 3 4110–4111. Alla uppgifter och deluppgifter på minst två hela nivåer. Den faktiska bokens innehåll är EJ nyverifierat. Tidigare obestyrkta uppgift–mål-påståenden ersätts med kontrollerbara egna elevaktiviteter och individuell kontroll. Ingen gissning om vilka bokuppgifter som prövar ett visst mål.

## Bildkarta, före/efter och fyra elevperspektiv

A = svaga förkunskaper; B = följer genomgången; C = förstår redan; D = självstudier. Alla tio rubriker, ordning, tre mål, givna exempelvärden, definitioner och ursprungliga räkneled bevaras. Förändringarna är metodtrogen vidareutveckling.

| Bild | Bevarat → förbättrat/tillagt | A och D: förkunskap, missförstånd och återhämtning | B och C: elevhandling och fördjupning |
|---|---|---|---|
| 1 | Samma 3–4–5/6–8–10 och återblick. Befintligt reglage 1–3 utvecklat med samma faktor synlig i kvotens täljare/nämnare. | Bråk och likformighet. Jafla förklarar varför faktor 2 förkortas bort och varför storleken saknar betydelse. | Förutsäg längder/vinklar/kvot innan dragning; generalisera för positiv skalfaktor. |
| 2 | Befintligt vinkelbyte A/B och oförändrad geometri. Sidnamn dolda tills egna val kontrolleras eller visas. Omförsök. | Katet definieras som sidor vid räta vinkeln. Fel på hypotenusa respektive sidroll får olika ledtråd. Samma beteckningar a/b/c. | Välj alla tre roller själv. Jämför vinkel A/B; motivera varför c är oförändrad. |
| 3 | Samma tre definitioner och två härledningar, kumulativ visning. Numerator/denominator synkas med heldragen/streckad sida. | Bråk och sidroller ligger intill samma triangel. Namn och linjestil bär information även utan färg. | Välj sin/cos/tan efter eget förslag; öppna Härledning direkt. Nytt frivilligt geometriskt Bevis för komplementvinklar, med vinkelbyte i samma triangel. |
| 4 | 9,0 cm, 36°, tangens, samma x. Definition före insättning; full multiplikation i båda leden tillagd. | Jafla skiljer sidval från ekvationsalgebra med just 9,0 och 36°. | Förutsäg funktion, skriv nästa led; geometrisk kontroll mot 45° och basens längd. |
| 5 | 14 cm, 52°, cosinus, samma x. Samma multiplikationsmetod med ytterligare mellanled. | Jafla förklarar division med 14 och återställande multiplikation. | Eget funktionsval före visning; kontrollera katet kortare än hypotenusa. |
| 6 | 8,0 dm, 35°, sinus, x i nämnaren. Samma lösningsordning; x multipliceras i båda leden synligt. | Positiv längd x; först multiplicera med x, sedan dividera med positivt sinusvärde. Separat Jafla-algebra och tydligt märkt enklare nytt exempel. | Förutsäg rimlighet och funktion. Förklara varför multiplikation med 8,0 inte räcker. |
| 7 | Alla tre arcusoperationer, samma ordningsföljd och gradläge. Befintlig figur vidareutvecklad till en styrbar triangel med hypotenusa 10. | Sin går vinkel→kvot, arcsin kvot→vinkel. Räknarens sin⁻¹ förklaras, DEG kontrolleras med känt exempel. | Förutsäg kvotens ändring; pröva vinklar 10–80°, funktion och riktning, återställ. Skilj avrundad visning från faktisk geometri. |
| 8 | 12/20, cosinusekvation och full arccos-lösning bevarade. Val med förklarande återkoppling före lösningen. | Jafla identifierar samma 12 och 20, samt vilken vinkel som söks. | Välj funktion själv och kontrollera spetsig vinkel. |
| 9 | Samtliga 12 ursprungliga räkneled och hela ursprungliga HTML-bilden bevarade: AB, Pythagoras, arccos, mindre triangel, differens, vinkelsumma. | Samma AC=6 m, AD=8 m, DB=5 m i uppgift, figur, grundstöd och begreppsfigur. A är rät; BCD är inte rätvinklig. | Isolera stora/mindre triangeln eller hela figuren utan att flytta punkter. Automatisk koppling till aktuella beräkningssteg och markerad återstående vinkel vid C. Motivera subtraktionen. |
| 10 | Tre mål, nivåintervall, minst 20 min bokarbete och läxregel bevarade. Sidorna samordnade med uppdragets 218–220. | Utfällbart metodstöd. Individuell kontroll med separat dolt facit och självvärdering per mål. Ingen Jafla-lösningshjälp på slutkontrollen. | Kort tredje kontroll av vilka deltrianglar som används; eleven ritar representationen själv. Ingen dekorativ facitfigur som avslöjar strategin. |

## Jafla och beroenden

Alla 108 äldre övningsposter, svarsalternativ, ledtrådar, lösningar och återkopplingar bevaras objektmässigt. Grundförklaringar/alternativ/förkunskap/varför/sammanfattningar förbättras bildspecifikt. 14 granskade begrepp täcker uppdragets 15 elevfrågor (några frågor delar begrepp). Begreppssvar har figur och kontrollfråga; val i söklistan byter inte ofrivilligt lektionsbild. Aktuella lektionsfigurer återanvänds i stöd genom befintlig figuröverföring. Nya konceptfigurer använder samma tal och orientering som huvudexemplet; äldre parallellövningar är fortfarande tydligt enklare/nya exempel.

Avatar, minspel, lokala egenövningar, diagnostik, parser, återkoppling, stödordning, fokus, tangentbordsstöd, sandbox och CSP bevaras. Exakt källkontroll binder hela nya HTML-filen och visualiseringsfilen; historiska normaliseringsundantag har ersatts av exakt kontroll av samtliga HTML-bytes. Ingen skyddskontroll stängs av.

Panelbyggaren har en avgränsad konfiguration för just triangle-panelens lokala begrepp/figurer. Lokalt författat innehåll ligger utanför genererade block och överlever ombyggning. Övriga sex paneler och gemensam runtime/UI förblir identiska. Synkkontrollen körs på alla sju.

Den tidigare vecka-2-modulens automatiska extrafigurpaneler på bild 2/3/7 avaktiveras bara i denna lektionsvy, eftersom motsvarande funktion nu finns i respektive huvudfigur. Modulens kod och Jaflas tillgång till figurerna bevaras. Ingen parallell kopia av en fungerande modell införs.

Kunskapskorten omgranskas mot tillgänglig lektionskälla och uppdateras i samma ändringspaket, inklusive kompletterade katetexempel och dynamiskt visuellt stöd. Inga individuella slutkontrollfacit förs in i biblioteket. Källfingeravtryck/byggning är tekniska belägg, inte lärargodkännande. `approvals.json` ändras inte.

## Härledningar och bevis

| Samband | Plats | Typ och villkor | Ändring |
|---|---|---|---|
| Sidkvoter oberoende av storlek | Bild 3, `rat-likformighet`; bild 1 samma faktor i numerisk modell | Härledning; likformiga rätvinkliga trianglar, positiv skalfaktor och positiva sidlängder. Tre kvoter och alla mellanled kvar. | Bevarat, tydlig knappbenämning och stabilt id. |
| tan v = sin v / cos v | Bild 3, `rat-tangens` | Härledning ur definitioner; spetsig vinkel, cos v positiv. Division med bråk visas. | Bevarat, benämning/id tillagt. |
| sin v = cos(90°−v) | Bild 3, `rat-komplement` | Geometriskt bevis ur vinkelsumman och definitioner; v spetsig. Gemensam katet och hypotenusa. | Ny metodtrogen fördjupning, samma triangel och vinkelbyte. |

Definitionerna påstås inte vara bevis. Reglagens numeriska utfall påstås inte bevisa allmänna samband.

## Pedagogisk standard att återanvända

1. Utgå från befintlig huvudfigur. Låt givna värden och geometri finnas kvar när markering eller lösningsled tillkommer.
2. Eget sid-/funktionsval före facit, med olika ledtrådar för olika konstaterade fel.
3. Samma text/symbol/linjestil i figur, kvot och återkoppling; färg är ett komplement.
4. Fullständiga kumulativa räkneled, inklusive operation i båda ekvationsleden. Inga betydelsebärande steg ersätts.
5. Ett reglage ändrar verklig geometri och MathML samtidigt. Manuell styrning och återställning; ingen störande automatisk rörelse.
6. Allmänt bevis skilt från illustration; klickbart på samma bild och möjligt att fälla ihop.
7. Jafla använder aktuell uppgifts värden för grundstöd; nya exempel märks tydligt. Bevara individuella slutkontrollens självständighet.
8. Utfällbar slutkontroll och metodstöd, tre mål som faktiskt prövas, och skyddad tid för hela boknivåer.

## Kontroller och restlista

Den lokala matrisen passerade 30/30 körningar. Matematiktestet kontrollerade alla 108 äldre uppgifter; parser/diagnostik, källkort och synk passerade. Egeninmatning/diagnos/paus/ny uppgift samt native touch/tangentbord passerade i båda motorerna vid 390 px. Veckoregressionens fem moduler passerade i båda motorerna. Efter sista etikettflytten passerade hela nya VT27-matrisen 10/10 (7 700 kontroller). Se [fullt K01–K26/J15-protokoll och avgränsningar](ratvinkliga-trianglar-testprotokoll.md), [maskinella resultat](ratvinkliga-trianglar-testresultat.json) och [exakta källblobbar](ratvinkliga-trianglar-kallmanifest.json). Tre granskningsbilder sparas under bilder/. GitHub Actions redovisas separat; köat/pågående räknas inte som PASS.

Kända källluckor: aktuella boksidor/uppgiftsinnehåll och lektionsoriginal saknas lokalt. Ingen ny film-/PDF-attest. Fysisk projektor, verkliga elevresultat och Spotlight/mus är inte provade i detta uppdrag. Ingen verifiering av ändring på publicerad elevsida eftersom publicering uttryckligen är förbjuden.

Slutgranskning 2026-12-25. Bild 3 och 7, BCD:s samtliga steg samt algebran på bild 6 har kontrollerats på nytt mot tillgänglig källa. Metoden och elevuppgifterna bevaras. CI visade inaktuella förväntningar på begreppsantal, sidetiketter och MathML-mellanrum samt en äldre förevisningsvy som redan hade horisontell överrullning vid 320 px. Berörda tester har rättats. Eftervyn kontrolleras fortsatt för överrullning. Förhandsvisningens begränsning loggas i testprotokollet. Bok och original är fortfarande inte lokalt tillgängliga och reservregeln används.

Nästa steg efter sammanslagning är att verifiera GitHub Pages för den sammanslagna revisionen, inklusive elevnavigation, resurser och interaktioner. Se publicerad adress och slutligt resultat i denna överlämning. Lärarens AI-godkännande av kunskapskort är separat.


## GitHub- och versionsöverlämning

Git-transportens skrivinloggning saknades i denna miljö. Arbetet sparades därför genom den redan anslutna GitHub-funktionen. Alla uppladdade blobbar och hela källträdet jämfördes exakt med lokal Git. Första GitHub-commit `3b299f3b867c9cda093450e01531b087a7863d3b` är trädidentisk med lokala `73c952ce`; de lokala originalcommittarna finns kvar på lokal arkivgren. Den aktiva arbetsgrenen följer GitHub-grenen. Slutliga ändringar och protokoll ligger i efterföljande commit på samma utkast-PR. Publicering sker genom PR #622 efter gröna kontroller.

K01/K10:s fulla original-/bokkontroll återstår när källorna blir tillgängliga. Den uttryckliga reservregeln för befintlig granskad metod har följts. Fysisk projektor och elevprövning har inte genomförts.
