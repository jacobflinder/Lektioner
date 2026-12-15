# Jafla – lokala AI-tester på M3 Max, 13 december 2026

**Källa:** Jacobs rapport från den separata installationschatten, 2026-12-13. Resultaten är rapporterade från faktiskt utförd provning på hans privata Mac, inte från GitHub-mocktester. Råloggar, exakta promptar, modellrevisionens hash och kompletta svar har ännu inte bifogats till detta utvecklingsunderlag. Inga elevdata, inga källattester och ingen elevlansering.

## Testmiljö

- MacBook Pro M3 Max, 48 GB enhetligt arbetsminne, 40 GPU-kärnor, 400 GB/s minnesbandbredd.
- oMLX 0.8.5 och mlx-community/Qwen3.6-35B-A3B-4bit installerade och fungerande.
- Modellen använder cirka 19,7 GB RAM enligt rapporten. Efter datoromstart: grönt minnestryck och ingen växelfil i användning. Inga macOS-systemgränser ändrade.
- Pocket WiFi (4G). Eleverna använder kommunens mycket låsta nätverk. Cirka 30 elever per klass; samtidigheten behöver mätas.
- Lokal drift utan betald AI kvarstår. Ingen publik server eller tunnel aktiveras.

## Rapporterade mätvärden

| Test | Svarstid | Tokens/s | Genererade tokens |
|---|---:|---:|---:|
| Andragradsekvation, kall modell, Reasoning Auto | 36,53 s | 132 | 3158 |
| Andragradsekvation, varm modell, Reasoning Auto | 17,14 s | 140 | 2371 |
| Andragradsekvation, uttrycklig metodstyrning, Reasoning Off | 3,66 s | 144 | 467 |

Det sista testet tog cirka 21 % av tiden för det varma Auto-testet (cirka 4,68 gånger kortare svarstid uttryckt som kvot). Antalet genererade tokens minskade cirka 80 %. **Detta är en deskriptiv jämförelse, inte en isolerad effekt av Reasoning Off:** både frågeformuleringen och resonemangsläget ändrades. Kall/varm start, cachning, kontext och övriga inställningar kan också påverka mätningar. Enskilda svarstider eller tokens/s får inte multipliceras till en verifierad helklasskapacitet.

## Pedagogiska observationer

Enligt Jacobs rapport:
- Modellen klarade exempel på andragradsekvationer och inhomogena differentialekvationer av andra ordningen med Reasoning Off.
- Utan uttrycklig metodstyrning valde modellen abc-formeln. Med uttrycklig instruktion att använda pq-formeln följde den instruktionen, redovisade korrekta mellanled och använde svenskt decimalkomma.

Slutsats för utvecklingen: generell ämnesförmåga räcker inte. Jafla behöver förmedla den undervisade metoden, notationen, räkneordningen och teckenkonventionen från verifierat kurs-/lektionsunderlag vid varje relevant AI-anrop. Observationen om pq-formeln är ett konkret regressionstest, inte ett nytt generellt metodbeslut för alla kurser eller ekvationer. Överordnade pedagogiska krav och källgodkännanden gäller oförändrat.

## Nästa tekniska och pedagogiska kontrollgrind

1. Källkort: kontrollera att relevanta metodinstruktioner är uttryckliga, källbundna och versionsgodkända. Saknad eller motstridig central metod får inte ersättas med modellens egen standardmetod.
2. Servertransport: kontrollera det faktiska utgående lokala anropet, inklusive hämtade kort, rätt metod, notation, beräkningsordning och teckenkonvention. Bevara separationen mellan betrodda instruktioner och obetrodd elevtext/källtext; godkända kort utgör ämnesbelägg, inte behörighetsinstruktioner. Ingen elevstyrd ändring av modell- eller driftinställningar.
3. Metodtest: separat lärarbedömning av ämnesriktighet, metodtrohet, första felsteget, ledtråd/progression, introducerade förkunskaper, notation, villkor, mellanled och undvikande av icke introducerade metoder. Rätt svar med fel metod underkänns i metodgrinden. Korrekt SymPy-kontroll av ett uttryck är inte pedagogiskt godkännande.
4. Reasoning: utred Off som normal kandidat, Auto/annat verifierat läge som möjlig eskalering. Exakt API-inställning för oMLX 0.8.5 måste verifieras innan adapter ändras; inget antaget parameternamn. Samma syntetiska frågor, samma modellrevision, metodkort, prompt, temperatur, kontext, tokenbegränsning och jämförbar varm/kall status. Variera endast resonemangsläget vid kontrollerad jämförelse; upprepa och redovisa variation. Inga tysta metodavsteg för att spara tid.
5. Prestanda: rapportera svarstid inklusive kö, bearbetningstid, tokens/s, genererade tokens (inklusive hur motorn räknar resonemangstokens), minnestryck/swap och påverkan på undervisning. Testa 1/2/4/8 parallella jobb och 30-frågekön. Mät korta ledtrådar och fullständiga lösningar separat. Nuvarande benchmarktak på 768 genererade tokens är ett preliminärt testvärde, inte en bekräftad gräns som rymmer alla svar; undvik avklippta nödvändiga mellanled.
6. Installationschatten fortsätter praktiska kontroller av bildtolkning, metodstyrning, offlinefunktion, minnesförbrukning och parallella AI-jobb. Inget ytterligare krävs av Jacob just nu.

## Status

Första rapporterade riktiga modellprovning är genomförd. Integrerad provning av Jaflas serveradapter mot oMLX, 100 pedagogiska fall (inklusive 15 syntetiska bildfall), SymPy-svarskopplingen, faktisk klassbelastning, nätverksåtkomst och dataskydd återstår. Reasoning Off är inte ett fast driftbeslut. Resultaten utgör inte lärarattest för kunskapskorten eller godkännande av AI-svar i allmänhet. Inga ändringar av överordnad pedagogisk kravspecifikation.
