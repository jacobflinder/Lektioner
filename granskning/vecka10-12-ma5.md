# Ma5 v10–12 – ändringsgranskning före påsklovet

Baslinje: 8973c5e635e7badb75f3d5516382b163fd412dfe. Tidigare källkartor för talföljder och bevis återanvänds; filmer och aktuella bokuppgifter har inte återöppnats här. Samtliga befintliga bild-ID, elevaktiviteter, exempel, lösningskedjor, figurer, uppgiftsintervall och länkar ska bevaras; exakt ändringsjournal: vecka10-12-ma5-edits.json.

| Lektion | Förbättring |
|---|---|
| talfoljder/inledning | Startåterblick, mål och avslutning; 2201–2215, minst tre av fem nivåer |
| talfoljder/rekursionsformler | Startåterblick, mål och avslutning; 2216–2234, minst tre av fem nivåer |
| talfoljder/aritmetiska | Startåterblick, mål och avslutning; 2235–2246, minst tre av fem nivåer |
| talfoljder/geometriska | Startåterblick, mål och avslutning; 2247–2261, minst tre av fem nivåer |
| talfoljder/tillampningar | Startåterblick, mål och avslutning; 2262–2276, minst tre av fem nivåer |
| bevis/direkta | Startåterblick, mål och avslutning; 2301–2311, minst tre av fem nivåer |
| bevis/indirekta | Startåterblick, mål och avslutning; 2312–2324, minst tre av fem nivåer |
| bevis/induktion | Startåterblick, mål och avslutning; 2401–2413, minst tre av fem nivåer |

Hanoi: fysisk aktivitet och spel kvar; motivering av minsta antal drag genom två n−1-flyttar. Rekursion: motivering av fakultet, triangeltal och kaninmodell. Aritmetiska/geometriska följder: härledningar från antalet övergångar, befintliga summaformler märkta. Tillämpningar: återblick på summaformel, befintlig räkneordning och betalningsmodell. Direkta/indirekta/induktionsbevis: befintliga fullständiga bevis markerade, ingen metod ersatt. Avslutningen behåller tidigare frågor och svar och länkar till rätt exempel; exakta individuella uppgiftsnummer per mål saknar verifierat underlag. Veckokoll: befintligt repetitionsstöd oförändrat, ingen ny provinformation.

Status: utkast, inte publicerat eller slutgodkänt. Ny kontroll i Chromium/WebKit vid 390, 768, 1280, 1920 px, i repetition och klassrum, inklusive ursprunglig MathML, SVG, länkar, fokus och återblick. Kontrollera alla befintliga specialinteraktioner i äldre regressionsflöden. Visuell och ämnesmässig slutgranskning återstår.

## Återupptagen granskning 2026-12-17
- Revision b07e8b4953a8b8ad0613d043921adae86ba1f5e0, körning 48998576894: 7/8 miljöer godkända. WebKit 390 klassrum: geometriska talföljder bild 5 (högerkant 396,22 px), tillämpningar bild 3 (430,19 px), induktionsbevis bild 5 (392,20 px). Lokal mobiltypografi för öppnade matematikblock i de tre berörda lektionerna, 0,92 rem i klassrum under 480 px; inga uttryck, mellanled eller figurer ändras. Ingen dold overflow. Exakt journal kompletterad. Ny faktisk rendering, läsbarhetskontroll och regression krävs.

## Källavstämning och pedagogisk förbättring 2026-12-17
- Faktiskt öppnade och lästa original: 260303 Rekursionsformler NaTe23.pdf (s. 1–3), 260304 Aritmetiska talföljder NaTe23.pdf (s. 1–2), 260306 Geometriska talföljder NaTe23.pdf (s. 1–4, sida 3 tom), 260309 tillämpningar NaTe23.pdf (s. 1) och tillgänglig del av 240304 Talföljd intro Ma5 2401.txt. De fyra PDF:ernas uppgiftsintervall stämmer med webben. Ingen ny kontroll av samtliga individuella uppgiftstexter. Äldre Veckokoll-datum är inte aktuella kursdatum.
- Rekursion: sluten form, startvärden, steg +3, fakultet, kvadrat plus ett, triangeltal och kaninmodell återfinns i befintliga bilder. Hanoi: fysiskt torn, spel, udda/jämnt första drag och sluten form bevarade. Inget nytt metodval.
- Aritmetisk summa: originalets Gauss-parning bevaras; befintlig allmän härledning får fyra kumulativa led med förutsägelsefrågor. Geometrisk summa: originalets båda skrivsätt, exempel på element/kvot, gränsvärde och sigma med startindex bevaras. Befintlig härledning får fem kumulativa led med förutsägelsefrågor. Varje MathML-uttryck oförändrat. Återställ och visa hela härledningen för självständig repetition. Kort motivering används fortsatt där full stegning inte behövs. Tillämpningar: samma tre modelltyper och jämförelsetidpunkt som originalet, befintliga beräkningskedjor bevaras.
- Riktad QA verifierar varje leds synlighet, kumulativitet, reset, visa hela och bredd i båda lägen. Äldre talföljds-/planeringsregression aktiverad också före merge. Den nya renderingen och fysisk klassrumsprövning är inte verifierade ännu. Ingen Jafla-kod ändrad.

## Regression efter återupptagen körning
- 50153308327 på 599c013c: äldre planeringstest stannade vid 7 i stället för 1 eftersom förklarande inline-MathML nu också ingår i repetitionspunkterna. Avgränsning till de faktiska blockformlerna i både planering och lektion. Oförändrade förväntade 1/4/1/5 ekvationsled och exakt jämförelse av innehållet; dessutom separat kontroll att villkoret k≠1 finns med samma matematiska innehåll i båda. Ingen elevkod ändrad i denna rättelse. Ny körning krävs.

## 2026-12-17 – full regression, Hanoi
Riktad påskmatris 50161311111: 8/8 konfigurationer godkända på 8d26c75d. Ordinarie talföljdstest 50161310692 passerade repetitionsstödets korrigerade formelkontroll och inledning 390/768. Nytt verkligt fynd: Hanoi-modellen hamnar under 800 px i klassrumsläge på 1280 px. Startbilden får två spalter i brett klassrumsläge: återblick och mål till vänster, uppgift och spel till höger. Samtliga texter, kontroller, matematik och länkar oförändrade; vanlig läsordning på mobil. Exakt journal kompletterad. Ny faktisk rendering krävs.
