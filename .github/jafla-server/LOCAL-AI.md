# Jafla – lokal AI på M3 Max 48 GB
2026-12-13 · syntetisk lärarpilot, inte elevtjänst.

Mål: utvärdera gratis lokal inferens innan hyrd server eller betalt AI-API. Datorns 4G/WiFi påverkar eventuell fjärråtkomst, inte beräkning på datorn. Inga nätverkstunnlar eller publik server behövs för detta test. Datorn är privatägd; privat syntetisk testning är skild från skolans godkännande av elevåtkomst och personuppgiftsbehandling.

## Arkitektur
Jafla använder samma pedagogiska instruktion och servergrind som tidigare. Ny adapter local-provider.mjs anropar endast 127.0.0.1 på ett operatörsvalt portnummer, fast sökväg /v1/chat/completions, ingen omdirigering, inga verktyg eller molnreserv. Modellnamn och eventuell lokal API-nyckel anges av operatör, aldrig av eleven. Output måste vara strikt JSON, med verifierad användningsstatistik och förväntat avslut. Modellens egna påståenden är inte godkännanden. Faktiska token räknas som lokala resursenheter, inte kronor. Max 768 genererade tokens per fråga i benchmarken; detta är ett testval, inte pedagogiskt slutbeslut.

**Viktigt:** loopback bevisar inte att modellservern själv saknar molnanslutning. Ladda ner modell och program först, stäng av moln-/webb-/MCP-funktioner, loggning av innehåll och persistent promptcache, verifiera att inferens fungerar med nätet frånkopplat. Modellservern ska endast lyssna på 127.0.0.1 och aldrig exponeras via tunnel eller LAN. Inga riktiga elevfrågor/bilder innan dataskydds- och säkerhetsbeslut.

## Test på Mac
Installera Node 22 och vald lokal motor endast med behörighet. Två kandidater:
- oMLX: https://github.com/jundot/omlx (Apple Silicon, lokal OpenAI-kompatibel API, standardport 8000). Välj en lokalt nedladdad fyrabitars Qwen3.6-35B-A3B-modell och kontrollera exakt modell-ID i motorns modellista. Begränsa modell- och processminne så att undervisningsprogram kan köras samtidigt. Börja med låg samtidighet, kort kontext. Stäng av persistent cache och externa integrationer; verifiera inställningarna i installerad version.
- Ollama: https://ollama.com/library/qwen3.6 ; lokal tagg qwen3.6:35b listas som 23 GB på disk vid kontrollen. Standardport 11434. Stäng av molnfunktioner enligt https://docs.ollama.com/faq (OLLAMA_NO_CLOUD=1 eller motsvarande inställning). Verifiera modellens faktiska lokala tagg, minne och körning utan internet.

När modellen är nedladdad och nätet frånkopplat, i den betrodda utkastgrenen av repot:
```sh
node .github/jafla-server/local-benchmark.mjs --run-local-synthetic 11434 qwen3.6:35b 5 1
node .github/jafla-server/local-benchmark.mjs --run-local-synthetic 11434 qwen3.6:35b 30 4
```
För oMLX: ersätt port och modell-ID. Om lokal API-nyckel behövs läses den ur miljövariabel JAFLA_LOCAL_API_KEY (inte terminalargument, inte i Git). Kör inte en offentlig server. Benchmarken använder fem egna syntetiska källkort och 30 varierade frågor, inte faktiska kurskort eller elevdata. Testkortens godkännande-ID gäller enbart testprocessen; riktiga godkännanden är oförändrade. Kör först 5 frågor med 1 arbetare, därefter 30 med 1/2/4/8 parallella arbetare. Samtidiga elever simuleras som en kö, inte 30 samtidiga modellsekvenser. Vid timeout/okänd användning avbryts nya uppdrag; pågående lokala modelljobb kan behöva stoppas i motorn.

Rapport: tekniskt accepterade svar, fel, kötid, svarstid, p50/p95, total genereringstid, genererade tokens och tokens/s samt fråga och svar för manuell lärarbedömning. Ingen automatisk ämnesattest. Mät dessutom minnestryck, swap, temperatur, påverkan på lektionsvisning och svarstid med kall/varm modell. Dessa mäts inte av nuvarande benchmark; använd Aktivitetskontroll och motorns verktyg. Förstagångstest utan cache; dokumentera motorversion, modellrevision/kvantisering, kontext, minnesgränser och inställningar.

## Kvalitets- och driftsgrindar
- Lokalt HTTP-mocktest i CI verifierar transport, begränsningar, outputvalidering och 30 syntetiska frågor. Det mäter inte modellkvalitet eller Mac-prestanda.
- Den befintliga testbanken med 100 lärartestfall och 15 syntetiska bildfall kräver separat kontrollerad integration och riktiga modelltester. Bildmodellanslutning återstår. Inga automatiska godkännanden.
- SymPy-kontrollens koppling till elevens faktiska svar är fortfarande en blockerare; denna benchmark använder därför inte verifieraren.
- Verklig server måste kräva beständig resursledger, timeout, autentisering, resursisolering och köbegränsning. Benchmarkens minnesledger är enbart för lokal testprocess. Administration, säker fjärråtkomst (4G/CGNAT), TLS, åtkomstkontroll, dataskydd och godkänd lärarpilot återstår.
- Ingen publicering, API-avgift eller serverhyra för denna kodtestfas. Verklig hårdvarubelastning, energikostnad och licensvillkor för vald modell måste bedömas separat.

## Uppdatering efter verkliga modelltester 2026-12-13
Se [Jacobs rapporterade M3-testresultat](M3-TESTRESULTAT-20261213.md). oMLX 0.8.5 och mlx-community/Qwen3.6-35B-A3B-4bit fungerar på den privata M3 Max-datorn. Uppmätt svarstid 3,66 s i testet med uttrycklig metodstyrning och Reasoning Off, men frågeformuleringen ändrades också. Ingen isolerad effekt eller helklasskapacitet är fastställd. Prioritera källbunden metodstyrning och separat metodtrohetsgrind. Reasoning Off är en testkandidat; verifiera API-inställning och jämför kontrollerat innan ändring. Ingen pedagogisk kravlättnad och ingen elevåtkomst. Serveradapterns integration med verklig oMLX återstår. Inga nya installationsuppgifter till Jacob nu.

## Lektionsavgränsad metodtransport (2026-12-13)
Den versionsverifierade biblioteksgaten kräver nu en exakt lektionsadress (course, lesson, question; lesson är katalogens relativa adress utan #ankare). Sök endast bland godkända kort inom samma lektion före rangordning; grinden kontrollerar även adressen efter sökning. Ingen fallback till annan lektion vid tomt underlag. Frågor utan lektionsadress stöds fortfarande av den isolerade syntetiska benchmarken, inte det verifierade biblioteksläget. Detta är en konservativ pilotbegränsning; verifierade förkunskapslänkar och kursövergripande frågor återstår. Kortens befintliga body och matematikfält skickas oförändrade som ämnesdata; betrodd systeminstruktion kräver metodtrohet och avstående när central metod är okänd eller motstridig. Ingen ny kortattest. HTTP-regression med två olika syntetiska metodkort, fel kurs, fel lektion och ogodkänt kort kontrollerar det faktiska utgående anropet. Den testar transport, inte modellens semantiska följsamhet. CI-resultat måste verifieras separat.

Inventering av #551 vid 754a2b276bbea47944cf45eff6d3e0f2c8a7b441: 1132/1132 kort har body, inget har separat method-fält; workedMath finns för Ma3c 123/229, Fy1 0/311, Fy2 47/98, Ma4 198/308, Ma5 151/186. Textbaserade kort kan innehålla fullständiga räkneled trots avsaknad av workedMath. Konkreta pq-metodbeskrivningar finns i Ma3c (ekvationer), Ma4 (komplexa andragradsekvationer) och Ma5 (karakteristisk ekvation). Ingen universell pq-regel införs. Fältinventering är inte innehållsgranskning; individuell metod- och originalgranskning samt godkännande återstår. #551 är ännu en separat draft; denna ändring förutsätter inte merge.
