# Fy1 nivå 1b · vecka 2–8 våren 2027
## Astras arbetsorder till Sol och Luna

**Börja med 9.4 och 9.5.** Arbeta i veckoordning genom vecka 8. Behåll befintliga adresser. Sol genomför och provar, Luna granskar oberoende och ansvarar för publicering efter godkänt resultat och publiceringsuppdrag. Lämna första veckan granskningsbar så snart den är klar. Vänta inte in februari för att få återkoppling från januari.

Bas för analysen är ecfbe041556ff895cda36783b0eadffa25e3f148. Kontrollera mot aktuell huvudgren innan ni ändrar något. Följ [kursreglerna](../AGENTS.md), Fy1:s didaktiska grund 2.5, [standarden](lektionsstandard-1.8.md) och [hela Jafla](../jafla/pedagogik/JAFLA-1.8.md). Kopiera [64-punktsprotokollet](lektionsmall-1.8.md) per lektion. Uppdatera befintliga protokoll där de redan innehåller samma belägg. Länkarna nedan leder till källkoden. Börja och sluta elevprovet i [den publicerade planeringen](https://jacobflinder.github.io/Lektioner/fy1/planering/#v2027-2).

### Vad som är kontrollerat

- Planeringen innehåller sex genomgångar, en frågestund med tre frivilliga spår och tolv länkade repetitionslektioner. De senare är redan befintliga sidor. Behåll studiedagen, eventuellt prov och Andra chansen som planeringsposter. Skapa inga prov, nya genomgångar eller parallella lektionsversioner.
- Jag har jämfört planering, lektionsfiler, tidigare protokoll och hur Jafla ansluts. I publicerad Hastighet provade jag startbild och fritextfråga. Se [FY1-V28-01–03](FELLOGG.md). Övriga elevfall nedan är beställda tester. Rätta bara det som saknas eller brister och dokumentera det som redan fungerar.
- Lokalt godkända basprov med Node är [9.4–9.7](../.github/qa/fy1-v2-v3-didaktik.cjs) med 48 bilder och 280 minuter, [fysikkontroll 9.8–9.9](../.github/qa/fy1-v4-v5-physics.cjs) samt [minnesprov](../.github/qa/jafla18-unit.cjs). De prövar inte alla elevvägar. Full visuell kontroll och full ny granskning av original och bok återstår för respektive revision. Tidigare dokumenterad originalkontroll får användas enligt Jacob. Markera vad som är återanvänt.
- Läs [bildkartan för 9.4–9.7](fy1-v2-v3-didaktik-20261226.md), [9.8–9.9 och frågestunden](fy1-v4-v5-20261227.md), [ämneskontrollen](fy1-v4-v5-amneskontroll-20261227.md) och varje lektions KALLKONTROLL.md där den finns. Följ senare lärarbeslut. Hämta exakta källställen, bevara originalets exempel och visa före och efter. Vid verklig konflikt om metod eller centralt stoff, stoppa berörd lektion och fortsätt med de andra.

### Så arbetar Sol på varje sida

1. Öppna först sidan från rätt vecka i båda lägen. Dokumentera faktiskt synliga mål, knappar, frågor och svar. Följ även innehåll som laddas i efterhand. Spara basbilder. Koppla varje mål till original, elevhandling, bokarbete, slutfråga och vad Jacob lyssnar efter.
2. Börja varje viktig förklaring med en sak eleven kan urskilja. Låt alla tänka själva på papper eller muntligt innan ni testar på Jacobs skärm. Jacob styr demonstrationen. Behåll Socrative, PhET, laborationer, pararbete och andra särskilda originalmoment. I repetition kan eleven själv styra. Bevara boktid, gröna rutor, läsanvisningar och individuell återkallning. Använd befintliga stopp för frågorna nedan.
3. Skriv frågan i elevens ord och prova även en omskrivning. Hjälp mig här ska lösa den lokala tankeknuten. Förklara figuren ska börja i det synliga objektet och aktuella värden. Översikten ska samla bildens idé. Visa varför, ett betydelsebärande led i taget. Låt den animerade originalavataren följa det nya ledet, även svar och enhet. Behåll en panel, positiva miner, lugnt stöd och stilla pekning vid reducerad rörelse.
4. Vid fortsatt svårighet, byt representation och återvänd till frågan. Vid framgång, låt eleven motivera en förändring i samma exempel. Prova fel, delvis rätt och rätt svar med egna värden. Fråga efter ett mellanled vid osäkerhet. Bevara elevens utkast, dölj facit till eget försök och låt nästa uppgift ha nya men kontrollerade värden. Exemplen nedan är interna kontrollfall, inte nya obligatoriska moment.

## Vecka 2 · vad är det vi räknar?

### 11 januari · [9.4 Kärnreaktioner och massdefekt](../fy1/kapitel-9/karnreaktioner/) · fortsättning

- Bevara återblicken och den befintliga vägen från kärnnotation till energin. Bild 4, växla mellan kol-14 och fluor-18. ”Varför ökar atomnumret när något negativt lämnar kärnan?” Visa hur en neutron omvandlas till en proton vid β⁻. Peka sedan på laddningsbalansen 0 = 1 − 1. Behåll elektronantineutrinon. Vid β⁺ ska figur, fråga och reaktion tillsammans byta till fluor-18 och syre-18 med positron och elektronneutrino.
- Bild 7, låt eleven först bestämma okänd partikels masstal och därefter laddning i aluminiumexemplet. Vid svaret proton, be eleven pröva om 13 + 2 = 15 + 1. Visa varför A = 1 inte räcker. Figurhjälpen pekar på de två raderna i rätt tur. Kontrollera att eleven kan identifiera neutronen utan markering.
- Bild 8–10, ”Varför tar vi bort en elektron?” Visa exakt vilken tabellmassa som avser neutral atom och vilka fria partiklar som jämförs. Behåll hela kedjan till kg, J och MeV för deuterium. Kontrollera cirka 2,22 MeV. Bild 12, skilj räknekontrollen från verklig sönderfallsordning. Fördjupa med frågan om lika masstal alltid innebär lika massa.

### 13 januari · [9.5 Aktivitet och halveringstid](../fy1/kapitel-9/aktivitet-och-halveringstid/)

- Bild 1–3, ”Om 13 av 20 är kvar, gjorde vi fel?” Lägg observation och förväntat antal bredvid varandra. Visa att tio är medelvärdet över många försök. Håll klassens faktiska kast skilda från modellen. Låt eleven förutsäga nästa kast med utgångspunkt i vad som faktiskt finns kvar.
- Bild 4–5, markera när N går från neutronantal till kvarvarande moderkärnor och A från masstal till aktivitet. Följ samma tidpunkt på båda kurvorna. Efter två halveringstider återstår i modellen en fjärdedel. Vid svaret noll, låt eleven halvera den kvarvarande halvan. Fördjupa med varför A och N följs åt när sönderfallskonstanten är densamma.
- Bild 6–9, ”Varför är exponenten tre?” Visa tre intervall om 6 min på 18 min. Följ 2 400 → 1 200 → 600 → 300. Vid svaret 600, fråga vilken tid den raden motsvarar. Bevara Jacobs ordning före exponentialform och logaritmer, båda härledningarna, dateringen och Socrative. Avsluta med vad 50 Bq säger om källan.

## Vecka 3 · från källa till detektor och dos

### 18 januari · [9.6 Strålning möter materia](../fy1/kapitel-9/stralning-moter-materia/)

Bild 3–5, låt eleven följa vad som händer med den inkommande partikeln eller fotonen i vald växelverkan. Dölj övriga förlopp tills jämförelsen behövs. Bild 6–8, ”Betyder 50 Bq att vi hör 50 klick varje sekund?” Skilj sönderfall i källan från pulser i detektorn. Följ källa, väg och detektor. Peka på skärmen när den ändras och på mättiden när antal jämförs. Vid färre klick, fråga vad vi ändrade innan någon drar slutsatsen att aktiviteten minskat. Markera modellvärden. Låt eleven själv förklara hur olika långa mätningar kan jämföras. Behåll 951–961 som instuderingsfrågor.

### 20 januari · [9.7 Stråldoser](../fy1/kapitel-9/straldoser/)

Bild 5–8, ”Varför delar vi med massan?” Fördela samma absorberade energi över dubbla massan. Visa att varje kilogram då får hälften så mycket energi. Vid svaret dubbel dos, låt eleven markera vad som hölls konstant. Knyt tillbaka till Erik och hans syster. Visa absorberad dos i Gy, därefter strålslagets viktning och till sist vävnadens bidrag till effektiv dos. ”Hur vet jag vilken dos det är när båda står i Sv?” Peka på vad som viktats och summerats. Godkänn när eleven kan motivera valet av storhet utan att gissa från enheten. Bevara film och originalets räkneled.

## Vecka 4 · från modell till slutsats

### 25 januari · [9.8 Fusion och fission](../fy1/kapitel-9/fusion-och-fission/)

Bild 3–5, ”Hur kan kedjan vara oförändrad om flera neutroner frigörs?” Låt klassen rita nästa led. Följ en pil som ger ny klyvning och en som inte gör det. Vid sammanblandning, räkna klyvningar i nästa generation separat från utsända neutroner. Låt eleven motivera hur kedjan kan vara stabil i medeltal. Bild 6–8, skilj förutsättningar för att kärnorna ska närma sig från energiberäkningen. Markera före och efter, stäm av elektronerna i atommassorna och visa masskillnad, energisamband och omvandling i Jacobs ordning. Vid negativt svar i det energiavgivande exemplet, kontrollera först vilken massa eleven subtraherat.

### 27 januari · [9.9 Medicinska metoder](../fy1/kapitel-9/medicinska-metoder/)

Bild 3–5, återvänd till samma hand och fråga vad en enda projektion döljer. Visa hur flera riktningar bidrar till ett CT-snitt. Skilj MR från röntgen. Bild 6–8, ”Varför vet vi inte exakt var det hände?” Markera två samtidiga PET-träffar och låt eleven föreslå två möjliga platser längs linjen. Visa sedan hur fler händelser bygger upp bilden. Vid svaret gammakamera, jämför med enskilda fotoner och kollimatorns riktning. Behåll PET-härledningen och avgränsa extrabilden om behandling. Prova alla fem metodval med Jafla öppen. Kontrollera att föregående metods pilar och text försvinner.

## Vecka 5 · [frågestund 3 februari](../fy1/planering/index.html#v2027-5)

1 februari är studiedag. Utgå den 3 februari från vad eleven redan har prövat. Prova alla tre frivilliga spår i planeringen, även nästlade ledtrådar och följdfrågor. Eleven ska kunna nå halveringen i 9.5, kedjan i 9.8 bild 4 och PET i 9.9 bild 6–7, återvända och svara utan stöd. Kontrollera även kapitellänken. Inget extra lektionspaket eller ny läxa.

## Vecka 6–8 · tidigare lektioner i eget arbete

Behåll valfriheten att välja tidigare bokuppgifter. Kontrollera återvägen till rätt vecka även när samma sida används i en tidigare kursomgång. Ändra inte gamla länkar urskillningslöst. Ingen ny elevproduktion för eventuellt prov 8 februari eller Andra chansen 15 och 22 februari. Läs [kapitel 2](fy1-kapitel-1-2-visa-fysik-20261205.md), [kapitel 3](fy1-kapitel-3-visa-fysik-20261205.md) och [kapitel 4](fy1-kapitel-4-visa-fysik-20261205.md) före ingrepp.

### Vecka 6 · 10 februari · mätningar och enheter

| Sida | Fråga och hjälp | Kontroll utan stöd |
|---|---|---|
| [SI-systemet](../fy1/kapitel-2/si-systemet/) | ”Varför är tio upphöjt till tre inte hundra?” Visa faktorerna en i taget. Håll isär exponent, värde och enhet. | Byt från volym till ett rent tal. Vid 100 ska tredje faktorn efterfrågas. Inget enhetsval. Prova även negativ exponent och tusentalsmellanrum. |
| [Densitet](../fy1/kapitel-2/densitet/) | ”Hur stor del av en liter är 1 cm³?” Visa 10 per kant, 100 per lager, 1 000 per dm³ och en tusendel av en liter. Figurknappen jämför lika volymer vatten och aluminium. | Byt sökt storhet. För 20 cm³ och 2,7 g/cm³ ger multiplikation 54 g. Vid division fråga hur många lika stora kuber som bidrar. Nästa uppgift ska ändra värden och facit. |
| [Mätnoggrannhet](../fy1/kapitel-2/matnoggrannhet/) | ”Varför är ena punkten tom?” Pröva 15,50 och 16,50 kg mot hantelns märkning enligt lektionens avrundning. Koppla fylld punkt till inkluderad gräns. | Eleven motiverar varför 16,49 kg ingår. I fotbollsexemplet ska lägsta massa och största volym ge lägst densitet. Undvik förtida avrundning. |
| [Storheter och enheter](../fy1/kapitel-2/storheter-och-enheter/) | ”Hur märker jag att jag vänt på divisionen?” Knyt verktyg och mätvärde till sökt storhet. Visa vilken enhet vardera kvoten ger. | Vid 1,2 m på 0,40 s ger rätt kvot 3 m/s. Låt eleven förklara vad s/m skulle betyda och varför rätt enhet ensam inte bevisar rätt svar. |

Behåll möjligheten att repetera kapitel 9. De två piloternas befintliga stöd ska regressionstestas. Följ upp äldre loggposter om inmatning och varierade uppgifter med färska belägg före stängning.

### Vecka 7 · 17 februari · rörelse

| Sida | Fråga och hjälp | Kontroll utan stöd |
|---|---|---|
| [Hastighet](../fy1/kapitel-3/hastighet/) | Bild 1, se omvandlingen nedan. Bild 2, ”Varför blir det både 7 och 5?” Följ 3 m och 4 m längs vägen, sedan diagonalen. | Eleven skiljer sträckan 7 m från förflyttningens belopp 5 m och anger riktning. Bevara tågets referenssystem och ljudmätningens härledning. |
| [s–t-graf](../fy1/kapitel-3/s-t-graf/) | ”Står jag vid noll när linjen är vågrät?” Markera 0,4 m på höjdaxeln och följ ett tidsintervall. | Eleven förklarar stillastående vid ett annat läge än noll. Vid 5,0 s ska figurhjälpen följa tangenten och skilja den från sekanten. |
| [Acceleration](../fy1/kapitel-3/acceleration/) | ”Är det negativ hastighet när jag bromsar?” Följ 12 till 4 m/s i positiv riktning. Visa slutvärde minus startvärde. | Vid −8 m/s², fråga först efter tiden. −8 m/s är ändringen i hastighet. Låt eleven sedan använda visad tid och motivera tecknet. |
| [v–t- och a–t-grafer](../fy1/kapitel-3/v-t-och-a-t-grafer/) | ”Varför blir det meter av en area?” Markera 3 m/s under 10 s. Visa hur sekunderna förkortas bort. | Eleven får 30 m och kan skilja lutning från area. I a–t-grafen ger arean en hastighetsändring. Behåll riktningstecken i vagnsfallet och skilj förflyttning från tillryggalagd sträcka. |
| [Konstant acceleration](../fy1/kapitel-3/konstant-acceleration/) | ”Var kommer halvan ifrån?” Visa rektangeln och triangeln i samma graf som uträkningen. Markera bas och höjd innan arean skrivs. | Eleven kan visa vilken term som faller bort vid start från vila. Bevara uppåt som plus i fallbilden och fullständig härledning när tiden saknas. |

**Obligatoriskt omprov FY1-V28-01.** Skriv ”Varför delar vi med 3,6 när vi går från km/h till m/s?” i Jafla. Godtagbar förklaring med korta, öppningsbara led är ”Tänk att du kör 36 km på en timme. Det är 36 000 meter på 3 600 sekunder. På en sekund hinner du då 10 meter i jämn fart. Vi multiplicerade antalet kilometer med 1 000 och delade med 3 600. Det är samma sak som att dela med 3,6.” Visa kvoten i MathML. Prova ”varifrån kommer 3,6?”, motsatt riktning och en fråga om tågets hastighet. Vid 129,6 m/s för 36 km/h, låt eleven kontrollera vilken tidsenhet som står under bråkstrecket. Följ upp med 72 km/h utan visat svar.

### Vecka 8 · 24 februari · Newtons lagar

| Sida | Fråga och hjälp | Kontroll utan stöd |
|---|---|---|
| [Första lagen](../fy1/kapitel-4/newtons-forsta-lag/) | ”Hur kan klossen röra sig när summan är noll?” Markera krafter på samma kloss, jämför vila med likformig rörelse och knyt till dynamometern. | Eleven kan förklara varför konstant hastighet är möjlig. Låt eleven pröva samma resonemang på den flytande personen. |
| [Andra lagen](../fy1/kapitel-4/newtons-andra-lag/) | ”Varför får jag inte använda dragkraften direkt?” Välj lådan som system, markera krafterna med tecken och beräkna resultanten före division med massan. | Kontrollera mot filmens mätfall och PhET. Vid oförändrad resultant och dubblerad massa ska eleven förutsäga halverad acceleration. Byt sedan till vinkelräta krafter och kontrollera att figurhjälpen växlar. |
| [Tredje lagen](../fy1/kapitel-4/newtons-tredje-lag/) | ”Varför tar krafterna inte ut varandra?” Peka först på Kim och sedan Robin. Säg vem som påverkar vem. Knyt varje pil till rätt kropp och samma ögonblick. | Vid påståendet att den tyngre påverkar mer, jämför samtidiga mätvärden och låt eleven skilja lika kraftbelopp från olika accelerationer. Jämför med jämvikt på en kropp. |

## Teknik och överlämning

- Kontrollera vilken panel som faktiskt öppnas. 9.4–9.5 och Newton 2 har lokala skript. 9.6–9.7 använder vecka 3, 9.8–9.9 och Newton 3 vecka 4. SI och Densitet har kursstartsstödet. För övriga åtta repetitionssidor finns [gemensam laddning](../gemensamt/fokuslage.js) och [versionsregister](../jafla/vecka4/live-source-versions.json). En knapp räcker inte som belägg för hela 1.8. Prova särskilt laddningsordning, dubbla paneler, stängning, bildbyte och återställning.
- Använd befintlig byggkedja och synka källkort, begrepp, symboler, vardagsfrågor, figurer och versionskontroller. Undvik att redigera enbart genererade filer. Begränsa ändringar till Fy1 och regressionstesta andra användare av delad kod. Ingen ny motor, datainsamling eller funktionsutveckling.
- Testa matematiktangentbord och fysisk inmatning, decimalkomma, mellanrum, potenser, rötter, likvärdiga uttryck, enheter och oklar syntax. Separera matematiska bråk från upprätta enheter med snedstreck även i grafer och återkoppling. Ändra inte den allmänna bråkfunktionen i kapitel 2 för att rätta kapitel 3.
- Kursminne och elevminne är på och hålls åtskilda. Kontrollera att en gemensam ämneslista validerar koder över hela Fy1 så att ett sidbyte inte raderar tidigare avsnitt. Prova 9.5 → 9.6 → 9.5 och Newton 1 → 2 → 3. Skilj öppnat från lärarmarkerat. Ingen påhittad återblick i tom profil. Personlig återblick efter eget försök, aldrig på projektorn. Testa 30 respektive 365 dagar, avstängning, radering, nekad lagring och byte mellan flikar. Inga elevsvar eller fria frågor i beständig lagring.
- **Sol** lämnar ändringar per vecka, källkarta, testfall och resultat, bilder före och efter, versionsnummer, berörda gemensamma filer, fellogg och kvarstående osäkerheter i PR. Publicera inte. Arbeta vidare på oberoende delar vid hinder.
- **Luna** räknar själv, väljer egna omskrivningar och felvägar och provar från planeringen. Inspektera alla bilder och utbyggda steg i Chromium och WebKit vid 390, 768, 1280 och 1920 px. Kontrollera särskilt pekmål, matematik, fokus, tangentbord och dolda facit. Rätta fynd och kör om tester på senaste revision. Ingen publicering vid öppna tillämpliga krav. Verifiera synk, befintliga adresser och elevflöden efter godkänd publicering.
- **Efter första användning** fångar Jacob var klassen fastnade, vilket mellanled som hjälpte och om nästa liknande uppgift löstes självständigt. För över en anonym observation till nästa veckas protokoll. Ändra den lokala förklaringen när felet är lokalt.
