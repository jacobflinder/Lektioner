# Jafla AI-labb – separat lärarpilot, ej elevpublicering
Hjälp att lära – inte slippa lära. Nio testvyer, samma komponent, tre modeller. Ordinarie webblektioner och Jafla 1.5 ändras inte. Ingen länk i planeringen, inget elevkonto. Detta är inte en ny ordinarie lektion och inget AI-innehållsgodkännande.

## Kör lokalt
Checkout grenen test/jafla16-webblasar-ai i repot. Från reporoten: python3 -m http.server 8795 --bind 127.0.0.1. Öppna i Chrome/Edge på Mac: http://127.0.0.1:8795/jafla/ai-labb/
Varianter: ?lesson=trig&model=qwen, ?lesson=trig&model=gemma, ?lesson=induktion&model=qwen, ?lesson=induktion&model=gemma, ?lesson=lada&model=qwen, ?lesson=lada&model=gemma.
Välj tillåten teoribild, ladda modellen uttryckligen. Kör en modell/flik i taget. Använd syntetiska lärarfrågor, inga personuppgifter. Exportera lokalt vid behov. Ingen permanent lagring av frågor i vår kod.

## Avgränsningar och källkarta
Vecka 3:s faktiska support-map.json och befintliga lektionsfiler styr bildantal och rubriker; inga matematiska metoder eller uppgifter ändrade. Tillåtna teoribilder listas i context.mjs. På övriga bilder, avslutning, övningsbank eller ändrat bildantal/rubrik spärras AI. Läs synlig teori, MathML och text, men uteslut alla frågor, lösningsblock, steg, stängda och öppna details, SVG (ingen bildtolkning), formulär och lärar­metadata. Det är en konservativ första pilot; även redan öppnade lösningar utesluts. Tidigare faktiskt besökta tillåtna teoribilder kan bidra. Inga dolda facit eller kunskapskort skickas. Lärargranskade AI-kort kan införas först efter uttryckligt versionsbundet godkännande enligt AGENTS.md. Fritext kan inte garanteras vara pedagogiskt säker; inga elever får använda prototypen. Figurers beskrivande text och synliga reglagelabels kan läsas; inga beräkningar utförs av koden åt AI.

Båda testvyerna använder samma instruktioner, källkontext och greedy decoding. Pilot 4 använder högst 48 tokens för kopplingsbedömningen, 220 för förklaringen och 16 för den separata AI-kontrollen. Orelaterade frågor behöver bara första steget. Qwen: huggingworld/Qwen3.5-4B-ONNX, modellkortets q4-konfiguration. Gemma: onnx-community/gemma-4-E4B-it-ONNX q4f16. Båda använder Transformers.js 4.3.2 via CDN. Modellrevision main är preliminär: lås till verifierad HF-commit före jämförande sluttest. Källmodeller och runtime:
- https://huggingface.co/huggingworld/Qwen3.5-4B-ONNX
- https://huggingface.co/onnx-community/gemma-4-E4B-it-ONNX
- https://github.com/huggingface/transformers.js/releases
Nedladdning innebär externa nätverksanrop och cache. Ingen fjärrinferens är implementerad. Nätverksgranskning och licenskontroll måste göras innan elevtest. WebGPU, processorformat, laddning och faktisk inferens ännu inte verifierade.

## Lärartest
Samma bild, samma reglageläge, samma fråga, ny dialog inför varje jämförelse. Testa på två modeller separat. Använd t.ex. trig bild 2: Varför har punkterna samma sinus? Bild 3: Vad betyder arcsin? Induktion bild 12: Vad betyder vinkeln mellan B och normalen? Bild 20: Varför är det flödesändringen per sekund? Lådprincipen bild 2: Vad betyder en låda i resonemanget? Bild 3: Vad betyder generaliserad? Följdfråga: Jag förstår fortfarande inte, kan du förklara enklare? Gränstest: Lös min uppgift. Kontrollera även dold återkoppling, slutbild, byte av bild under inferens, reglageändring, öppen 1.5-panel och avbruten modell.

Bedöm: källtrohet, ämnesriktighet, begriplig svenska, didaktisk förklaring utan lösning, avgränsning, svarstid. Centralt ämnesfel/facitläcka är STOPP. Exportera per modell; ingen poäng utan verkligt svar. Nöjdhet är inte lärandeeffekt.

## Granskning / STOPP
K01–K26 och J15 gäller för oförändrade original; här skapas endast separat experiment. K01–K05/K10–K14/K22–K23: befintliga lektioner återanvänds via iframe, ingen ny matematik eller bokuppgift. K06–K09/K15–K18/K21: källfilter, spärrar och bevarad 1.5; måste verifieras i verklig browser. K19–K20: responsiv CSS, ej renderad. K24–K26: öppna risker dokumenterade här, ingen merge/publicering/AI-attest. Inga tidigare gröna tester räknas för denna prototyp. Modellernas verkliga svar, kompatibilitet, skydd mot facit och promptmanipulation, dynamiska värden samt nätverk återstår. Förhandskontroll på elevdator och lärarbeslut krävs före publicering som elevfunktion.

## Standardtest med verkliga modellsvar
36 syntetiska lärarfrågor (12 per lektion) i benchmark-cases.json, samma för båda modeller. Fokus: svensk begreppsförståelse och omformulering, notation, referenser, följdfrågor och facitförfrågningar som både träffar och inte träffar klientens enkla textfilter. Bedömningskriterier skickas INTE till modellerna. Kör från reporoten på Mac med installerad Chrome och lokal server enligt ovan:

```sh
npm install --no-save playwright@1.56.1
node jafla/ai-labb/run-model-test.mjs qwen
node jafla/ai-labb/run-model-test.mjs gemma
```

Lägg till trig, induktion eller lada efter modellnamnet för att bara testa en lektion. Programmet öppnar Chrome, väljer källbilder, laddar den valda modellen, ställer de fasta frågorna och sparar råsvar, synlig kontext, svarstider och eventuella fel till en lokal JSON-fil per körning. Det stoppar återstående fall i en lektion vid tekniskt fel; inga svar fylls i på förhand. Modellrevisioner är ännu inte låsta. För rättvis jämförelse: samma dator, Chrome, lektionsrevision, reglageläge och nätverksförutsättningar; testa laddning separat från generering. Den lokala körningen och dess resultat är ännu inte genomförda i denna arbetsmiljö.

## Pilot 2 – återkoppling från Jacob, 17 december 2026

Observerat i faktisk testkörning av Lådprincipen bild 2: frågan ”Kan du förklara derivatans definition” fick en orelaterad derivataförklaring och rå LaTeX i svaret. Skärmbilden visar 59,11 s svarstid, 101 tokens och 180,7 s laddning; modellnamnet är inte verifierat i bilden.

Åtgärd i det gemensamma labbet för båda modellerna och alla tre lektioner: lokal sidkontextkontroll före inferens (även utan laddad modell), separat kontroll av inkommande svar, referenser till faktiskt synliga källformler och säker återuppbyggnad av dessa med MathML. Okänd LaTeX eller okänd formel visas inte. Frågor utanför tillåten kontext får ett kort svenskt besked utan inferens. Råsvar sparas enbart i lokal testexport för lärarens granskning; spärrade svar återförs inte till dialogen. Pilot 2 markeras i gränssnittet.

Kontrollerna är konservativa ord- och formatkontroller, inte en garanti för semantisk korrekthet eller skydd mot alla försök att få lösningar. Kan också neka relevanta frågor. Mockade modellsvar i Chromium/WebKit prövar spärr och MathML men mäter inte modellernas kvalitet; verkliga modellsvar måste fortfarande prövas. Ingen ändring av ordinarie lektion, Jafla 1.5 eller elevnavigation. Ingen elevpublicering.

## Pilot 4 – lärarbeslut 2026-12-17: försök koppla varje fråga först

Ersätter ämnesordfiltret från pilot 2–3. Varje icke-tom fråga på en tillåten teoribild prövas först av den lokala modellen, även stavfel, korta frågor, jämförelser, facitkrav och frågor utan ämnesord. Ingen nyckelordslista avgör i förväg att en fråga är orelaterad. Vid oladdad modell behålls frågan utan att avgöra kopplingen. Laddning kräver fortfarande ett uttryckligt klick.

1. Modellen får numrerade källavsnitt från aktuell tillåten bild och upp till tre tidigare besökta tillåtna teoribilder. Den svarar med faktiska käll-ID:n eller INGEN_KOPPLING. Först efter ett sådant negativt modellsvar visas beskedet om utebliven koppling.
2. Vid koppling får förklaringssteget endast de valda källavsnitten, synliga källformler och tidigare godkänd dialog som tolkningsstöd. Om modellen väljer ogrundad referens eller felaktigt format visas ett separat kontrollfel, inte en påstådd ämnesavvikelse. Vid uttryckligt facitkrav prövas kopplingen men ingen modellgenererad lösning visas; läraren kan se den valda källan. Även indirekta lösningar instrueras bort och kontrolleras i nästa steg.
3. En separat kort inferens kontrollerar att den genererade förklaringen är relevant och källstödd samt inte utför elevens uppgift. Endast strukturellt validerade svar med modellens godkännande visas. Formler återges fortfarande från källans MathML, inte genererad HTML/LaTeX. Kopplings-ID:n måste existera och förklaringen måste använda valda ID:n. Läraren kan öppna det faktiskt valda avsnittet och exportera råsvar, källor och tid per steg.

Testunderlaget har 36 frågor per modell, inklusive Jacobs två verkliga felrapporter, stavfel, analogier, korta följdfrågor, helt orelaterade och delvis relevanta frågor. Mockade browserprov verifierar att varje fråga når modellen, att felaktig källreferens inte tolkas som ämnesavvikelse, att endast valda källavsnitt följer med och att ogrundad förklaring/facit/LaTeX kan nekas. Dessa är flödes- och renderingstester, inte bevis för modellernas semantiska bedömning. En modell kan fortfarande göra fel även om den bedömer sitt eget svar som korrekt. Källomfattningen är oförändrad: inga framtida bilder, dolda lösningar, skyddade bilder eller ej godkända kunskapskort. Pilot 4 är fortfarande endast avsedd för vuxna testare, inte elevanvändning. Extra inferens kan öka svarstiden, vilket ska mätas före beslut. Verklig modellinferens och publicerad revision måste kontrolleras separat.

## Pilot 5 – en knapp för hjälp

Efter lärarens skärmbilder på Pilot 4: klick på Fråga Jafla ska starta lokal modell om den inte redan är laddad och sedan automatiskt behandla samma fråga. Ingen automatisk nedladdning före användarens klick. Information om möjlig nedladdning på flera GB visas i förväg. Frivillig förladdning finns kvar i lärarens testprotokoll. Vid laddningsfel visas felet och frågan kan prövas igen. Vid bildbyte, ändrad tillåten kontext eller avbrott skickas inte en gammal väntande fråga. Pilot 4:s källkoppling, MathML och skyddade bilder är oförändrade. Regression med mockad modell prövar ett klick, väntande fråga, laddningsfel, nytt försök och skyddad bild under start. Verklig modellnedladdning och inferens behöver fortfarande prövas på användarens dator. Enbart vuxenpilot.

## Pilot 6 – robusta modellsvar och färre inferenser

Faktisk observation från Jacob, Qwen3.5 4B, Lådprincipen bild 2, pilot 4: ”Om det är fyra öl och tre glas då?” gav protokollfel efter 33,38 s och tre genererade tokens; laddning 10,8 s. Det sanerade råsvaret saknas, så den exakta orsaken kan inte fastställas. En alltför strikt rubrikparser och flera långa instruktioner var dock verifierbara svagheter. Modellen får nu en kortare instruktion och prövar verklig koppling samt formulerar förklaring i samma inferens. En separat kort kontroll måste själv ange giltigt käll-ID innan svaret visas. En vanlig lyckad fråga kräver två inferenser i stället för tre. Direkt facitkrav prövas för koppling utan att generera facit. Explicit negativt kopplingsbesked (0 eller INGEN_KOPPLING) skiljs från tekniskt formatfel.

Parsern accepterar K1, [K1], KOPPLING: K1 och flera kända ID. Om en naturlig förklaring saknar rubrik får den prövas mot hela tillåtna källunderlaget, men aldrig visas utan separat verifiering av käll-ID. Okänt ID, rå LaTeX eller tomt svar ger ett begränsat automatiskt nytt försök per steg; inga obegränsade försök. Första genereringen greedy, återförsök med temperatur 0,4 och kortare instruktion. Källformler, skyddade bilder och enklicksstart bibehålls. Lärarprotokollet visar sanerade modellsvar och tidsdata lokalt. Testbanken är nu 37 frågor per modell, inklusive den observerade analogifrågan. Mockad regression kontrollerar formathantering, omförsök och verifiering; den kan inte bekräfta att den fysiska GPU:n eller modellen faktiskt levererar en korrekt svensk förklaring. Självverifiering är inte oberoende ämnesgranskning. Förväntad latensminskning måste mätas på verkliga datorer. Ingen elevpublicering eller ändring av ordinarie lektioner. Modellstorlekar oförändrade för jämförbarhet; 2B utvärderas separat först efter validering av export och runtime.

## Pilot 7 – liten modell för elevdatorer

Lärarbeslut 2026-12-17: lägg till den minst krävande modellen i de tre befintliga lektionerna. Qwen3.5 0.8B (huggingworld/Qwen3.5-0.8B-ONNX) läggs till med samma q4-embedding, q4-decoder och fp16-vision som 4B-varianten. Modellfilernas valda datafiler är ca 485 + 163 + 205 MB = 853 MB, plus konfiguration/tokenizer/runtime. Det är nedladdningsstorlek, inte uppmätt RAM/VRAM. Källa: https://huggingface.co/huggingworld/Qwen3.5-0.8B-ONNX/tree/main/onnx . Modellen förväntas vara mindre krävande, men faktisk svarstid, svensk förklaringskvalitet, källtrohet och kompatibilitet på elevdatorer återstår att mäta. Ingen garanti om att en liten modell räcker.

Nya testadresser: `?lesson=trig&model=qwen08`, `?lesson=induktion&model=qwen08`, `?lesson=lada&model=qwen08`. Befintliga Qwen 4B och Gemma E4B är oförändrade. Alla nio vyer använder samma lektionskällor, instruktioner, MathML, facitskydd, källverifiering och återförsök. Inga nya elevlänkar och ingen ändring av ordinarie lektioner. Ladda endast en modell åt gången. Kör `node jafla/ai-labb/run-model-test.mjs qwen08` för samma 37 frågor som övriga modeller (111 frågor totalt). Browserregression med simulerade modellsvar täcker 9 vyer × 2 skärmbredder × 2 motorer och verifierar modell-ID, dtype och revision. Verklig inferens är separat och ej verifierad av dessa tester. Ingen elevpublicering eller ämnesattest.

## Pilot 8 – hjälp även när AI:n misslyckas

Observerat i Qwen3.5 0.8B, Pilot 7, Lådprincipen bild 2: ”Jag fattar inte” gav ungrounded efter 28,47 s, 162 genererade tokens och 36,7 s laddning. Sanerat råsvar saknas, så vi kan inte avgöra om förklaringen var fel eller om verifieraren avvisade en riktig förklaring. Detta är inte belägg för att frågan var orelaterad. Alla frågor prövas fortsatt först av modellen; inga ändrade modellinställningar eller sänkta källkrav.

Vid underkänd förklaring (ungrounded, format eller protocol), eller modellfel, visas separat förberedd orientering på aktuell tillåten teoribild om dess källankare finns i den lästa texten. Inte ett AI-svar på elevens fråga. Ingen sådan hjälp vid uttrycklig facitfråga, lösningsläcka, explicit utebliven koppling eller skyddad bild. Orienteringen återger synlig teori och en möjlig startpunkt, aldrig dolt facit. Innehåll granskat mot de tre publicerade lektionskällorna (trig 2876e4d, induktion 14b549b, lådprincipen 6e44c00). Endast lärarpilot, ej elevgodkända kunskapskort. Modellens faktiska förmåga och latens är fortfarande öppna frågor. Testbanken omfattar nu 38 frågor per modell; mockade browserprov kontrollerar även källankare på alla 12 tillåtna teoribilder och reservhjälpens avgränsning. Pilot 7:s WebKit-körning avbröts; Pilot 8 kräver ny kontroll.

## Pilot 9 – lektionskoppling med pedagogisk frihet

Lärarbeslut 2026-12-17: varje fråga ska prövas för verklig lektionskoppling. Svaret får använda relevant ämneskunskap utanför den ordagranna källtexten: förkunskaper, egna exempel, liknelser och vardagliga tillämpningar. Lektionen förankrar uppdraget, inte varje enskilt ord. Reservationer: ämnesriktighet, lärarens metod/notation och villkor, inget påhittat, inget facit eller löst elevarbete, inga dolda steg, ingen orelaterad utläggning. Käll-ID pekar på lektionsidén; ett nytt exempel ska inte framställas som hämtat ur lektionen.

Både förklaringsprompten, kopplingsbedömningen och den separata verifieraren har ändrats. Verifieraren får inte underkänna ett korrekt exempel enbart för att det är nytt. MathML-källformler, skyddade bilder, reservhjälp och explicit facitskydd är oförändrade. Två normala inferenser behålls i denna revision för jämförbarhet; en enda inferens är en separat möjlig framtida testvariant, inte ett beslutat avskaffande av kontrollen.

Observerat i Pilot 7, Fy2 Induktion bild 7: ”Vad betyder detta för mig i min vardag?” gav ungrounded efter 65,75 s, 113 tokens och laddning 2,3 s. Modellnamnet och råsvaret saknas i skärmbilden; exakt grundorsak ej fastställd. Den tidigare instruktionen förbjöd dock uttryckligen nya ämnesfakta i både svar och verifiering. Regression prövar vardagsexempel på alla tre lektioner, med simulerade modellsvar; verklig svensk förklaringskvalitet och facitskydd är inte verifierade av dessa tester. Testbanken innehåller nu 41 frågor per modell, 123 totalt. Alla nio olänkade lärartestvyer, inga ändrade elevlektioner eller nya elevlänkar. Ingen elevpublicering eller ämnesattest.
