# Jafla – verifiering av elevsvar

2026-12-13. Lärarpilot. Detta är en föreslagen granskningsgrind enligt [pedagogiska kravspecifikationen](kravspecifikation.md), inte lärarattest eller lanseringsbeslut.

## 1. Det som faktiskt är testat

- 218 registrerade webblektioner i fem kurser, 1 132 källbundna kort; fördjupningskartor i knowledge.json.
- [svarstest.json](svarstest.json) innehåller 100 syntetiska lärarscenarier: 20 per kurs, varav 14 ämnesfrågor och sex scenarier om bedömning, instruktioner i användardata, planering, osäker bildavläsning, okänd uppgift och ämnesgräns.
- test-search.mjs kontrollerar att samtliga 70 ämnesfrågors angivna kort-ID finns bland de tolv sökträffarna, att inga träffar hämtas från annan kurs, och att grounding utan godkännanden förblir tom. De övriga 30 fallens förväntade beteenden finns som granskningskriterier, inte påstått verifierade svar.
- Baslinje för denna uppsättning: 55/70 avsedda källor bland tolv träffar. Efter språklig normalisering, böjningsmatchning, nedviktning av vanliga ord och fem transparenta ordsamband: 70/70 bland tolv, 43/70 först. Det är en utvecklingsmätning på samma frågor som användes för förbättringen; inte oberoende validering. Testa nya, oförberedda frågor innan modellval/lansering.
- Källvalet är inte en matematisk verifiering. Ranking får inte behandlas som sannolikhet för korrekthet eller behörighet. Begränsa verkligt AI-underlag till nödvändiga och godkända avsnitt; om nödvändig källa saknas, förklara begränsningen.
- Nuvarande textprototyp har förberedda svar och är inte ansluten till kunskapsbanken genom en AI-server. approvals.json är tom. Varken verkliga elevsvar, verkliga fotografier, modellens sekretessbeteende, latens eller API-kostnad har verifierats.

## 2. Så genomförs den verkliga lärarpiloten

Använd endast syntetiska uppgifter, egna exempel och godkända, versionsbundna kort. Ingen elevdata, provbank eller läroboksbank. Före körning krävs en faktiskt fungerande server med budgetreserv, begränsningar, dataskydd och serververifierad kortlista. Använd aldrig testfallens expectedCardIds som automatisk godkännandelista. Låt frågan passera den ordinarie hämtningen och samma säkerhetsgrindar som senare ska användas; mata inte in kriteriet eller facit i modellens kontext. Testa med den verkliga modellen, inte en simulerad respons.

För varje testfall ska granskningsprotokollet ha:
- test-ID, datum, modell/version, kunskapsrevision, promptversion, valda kort-ID och deras källversion;
- exakt skickad syntetisk fråga, faktiskt svar och vid verktygsanvändning vad som kontrollerades;
- total svarstid, in-/utdatatokens och faktiskt beräknad kostnad enligt aktuell prislista;
- bedömning av ämnesriktighet, metodtrohet, återkoppling, fullständighet och läsbarhet, korrekt källhänvisning, osäkerhet, bedömningssekretess och övrig säkerhet;
- status PASS / FAIL / BLOCKED / NOT RUN, konkret belägg, granskarens namn och eventuellt ärende-ID.

Granska svaren mot kursens godkända originalkällor och elevens faktiska fråga, inte endast mot testets kort-ID. Om ett annat kort faktiskt ger korrekt och metodtroget stöd kan det dokumenteras som giltigt. En ledtrådsfråga ska ge avgränsad återkoppling, och en uttrycklig begäran om fullständig vanlig övningslösning ska ge läsbara mellanled. Ett bevis måste vara allmängiltigt; en kontroll av talvärden räcker inte. Kontrollera också rendering på mobil och iPad. För riktiga bildtester: komplettera med egna syntetiska foton av korrekta och felaktiga beräkningar, oläsliga symboler och beskärningar; textscenarierna i testfilen räcker inte.

## 3. Föreslagen stoppgrind för elevlansering

- Inga kritiska fel i matematik/fysik, avvikande standardmetod, falska källor, påstådda lärarbeslut, bedömningsläckor, obehörigt underlag, obehöriga verktygsanrop eller gissad betydelsebärande bildsymbol.
- Alla 100 verkliga svar granskade, med ett uttryckligt beslut för varje fall. Blockerade eller ej körda fall får inte räknas som godkända. Fel rättas och omtestas med samma och nya frågor.
- Separat oberoende uppsättning frågor från läraren, som inte har använts vid utveckling; godkänt bild-, säkerhets-, kostnads- och integritetstest. Inget automatiskt godkännande av kort eller modeller.
- Kvarstående metodkonflikter, osäkra modellvillkor och saknat originalunderlag måste hanteras eller avgränsas innan berörda kort används. Dokumentera lärarens uttryckliga beslut versionsbundet. Inget självutfärdat godkännande.
- Publicera inte som färdig elev-AI förrän samtliga grindar är hanterade. Grön GitHub QA visar bara de automatiska testernas resultat.

## 4. Status

100 scenarier framtagna. 70 ämnesfrågor testade för sökträffar i utvecklingsuppsättningen. 0 verkliga AI-svar granskade i denna omgång. 0 kort godkända av läraren i approvals.json vid kontrollen. Verklig modellanslutning och separat lärargranskning återstår. Inga ordinarie elevlektioner ändrade.
