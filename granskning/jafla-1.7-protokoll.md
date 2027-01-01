# Sols och Lunas granskningsprotokoll · Jafla 1.7

> För aktuellt arbete gäller [lektionsstandard 1.8](lektionsstandard-1.8.md) och [den gemensamma arbetsmallen](lektionsmall-1.8.md). Använd detaljkraven nedan inom den ramen.

Arbetsversion. Kopiera per lektion och revision. Fyll i [bildkartan](lektionsstandard-1.7.md), varje [K01–K26](gemensam-checklista.md), varje [J15-01–24](../jafla/pedagogik/JAFLA-1.5-KRAVSPECIFIKATION.md) och varje [J17-krav](../jafla/pedagogik/JAFLA-1.7.md). Sol dokumenterar först. Luna räknar själv, väljer även andra elevsvar och kontrollerar i webbläsare utan att ärva Sols status.

| Lektion, bild, steg och krav-ID | Revision, källa och provdata | Förväntat och observerat | Sol och belägg | Luna och belägg | Fellogg och omprov |
|---|---|---|---|---|---|
| | | | EJ KONTROLLERAD | EJ KONTROLLERAD | |

Använd statusorden i K-protokollet. PASS kräver konkret belägg. Motivera EJ TILLÄMPLIG per punkt. Saknad funktion får aldrig hoppas över med den märkningen. Dokumentera både före och efter rättelser.

## Gemensamma prov i varje pilot

| Krav | Elevhandling | Kontrollera |
|---|---|---|
| J17-01 | Öppna lokal fråga, figur och huvudknapp i följd. Byt bild, återvänd och stäng med Escape. | En panel, korrekt ämne och steg, inga gamla pekmål eller förlorade utkast. |
| J17-02 | Pröva vardagsfråga, symbol, tvetydig fråga, orelaterad fråga och begreppslista. Följ en hänvisning. | Rätt förklaring eller klargörande, ingen gissning. Kontrollera alla befintliga hjälpval och dolda lösningar. |
| J17-03 | Visa nästa led, gå tillbaka, rulla, byt bredd och prova reducerad rörelse. | Dokumentera pekmål och skärmbild före och efter. Handen riktas mot ny information. Ingen överlappning eller kvarhängande gest. |
| J17-04 | Skriv med knappar och fysiskt tangentbord. Redigera markerad text. | Prova 1 000, 1 000, 1 000, 2,7 × 5, 10^(-3), √(4), sqrt(4), 1/2 och ofullständig parentes. Kontrollera bråk, decimaler, exponenter, enheter och att 1 00 inte gissas till 100. |
| J17-05 | Prova korrekt, ekvivalent, känt fel, oväntat fel, ogiltig syntax, division med noll och fel mellanled. | Oberoende facit, olika återkoppling, inget avslöjat svar före eget försök eller aktivt lösningsval. Återgå till samma svar. |
| J17-06 | Upprepa felet, begär hjälp, lös med stöd och välj ny uppgift. Lös sedan två självständigt och välj utmaning. | Prova hela den ändliga banken eller dokumenterade startvärden och gränsfall. Kontrollera variation, återställning, minskat stöd och faktisk fördjupning. |
| J17-07 | Kör om byggningen, kontrollera synk, nätverk, lagring, tangentbord och fokus. | Identisk generering, inga elevdata ut, ingen automatisk facitvisning. Ordinarie genomgång fungerar även om stödet inte öppnas. |

## Ämnesprov med förväntad respons

- SI bild 3. ”Varför betyder m olika i ms och m/s?” Jämför millisekund, meter per sekund och Mm/s. Ensamt m ger val efter sammanhang. Bild 6 skiljer 0,0052 g och 0,00520 g åt i precision. Bild 8 ger 10 respektive 100 vid omvandling av 1 dm³ olika ledtrådar om kant och lager. Visa 10 · 10 · 10 = 1 000 och låt eleven pröva med ny volym.
- Densitet bild 4. Lokal literfråga visar 1 dm³ = (10 cm)³ = 1 000 cm³ och varför 1 cm³ är en tusendels liter, alltså 1 mL. Figurknappen jämför lika volymer vatten och aluminium. Bild 5 ska ge annan uppgift efter enhetsbytet. Bild 6 utgår från ρ = m/V för V > 0. Vid m = ρ/V frågar Jafla vad som tar bort nämnaren, visar multiplikation av båda led och låter eleven försöka igen. Testa 2,7 g/cm³ och 20 cm³ med 54 g, 54 g/cm³, 22,7 g, 0,135 g och 7,41 g. Skilj avrundat felmönster från tolerans för rätt svar. Bild 8 visar samma axelskalor och att Δm/ΔV är lutningen.
- Ma3c bild 3. För sin 45° med heltal i nämnaren godtas √2/2. För 1/√2 bekräftas värdet och förlängning förklaras. För 0,7071 behövs exakt form. Vid 1/2 undersök om eleven läste av 30° genom att jämföra trianglarna. Bild 5 byter sidroller korrekt vid vinkelbyte. Bild 7 ska behålla alla 15 tabellförklaringar och visa varför tan 90° är odefinierad. Bild 9 behåller elevens beslut före lösningen.

## Före överlämning och publicering

Sol testar alla bilder i klassrum och repetition med Chromium och WebKit vid 390, 768, 1280 och 1920 px. Ta med 1280 × 800 och behåll befintliga smalare tester. Kontrollera start, varje öppnat steg, facit, modeller, fokus och återställning. Luna granskar rendering, matematik och interaktioner, även i verklig elevvy. Redovisa vad som endast simulerats. Bevara befintliga tester och lägg till automatiska prov för varje rättat fel.

Bokför fynd i [felloggen](FELLOGG.md). Stoppa vid olöst metodkonflikt, ämnesfel, regressionsfel, blockerande visuell brist eller krav utan belägg. Utred röda kursprov mot basrevisionen. Redovisa avgränsning och följ befintliga publiceringsregler. Kör relevanta kurstester, strukturkontroll, register och Jafla publication sync på slutrevisionen. Efter rättelse görs berörda prov om.

Luna lämnar tre granskningsbara förhandsvisningar, ändringslista och återstående risker till Jacob. Ingen ny elevpublicering i pilotsteget. Efter Jacobs publiceringsbeslut verifieras main, Pages, faktiska resurser och interaktioner på liveadresserna enligt K25–26. Separera teknisk kontroll, klassrumsprövning och Jacobs godkännande av generell standard.
