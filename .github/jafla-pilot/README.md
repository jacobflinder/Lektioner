# Jafla – lokal privat lärarpilot (etapp 1)

Kör från repo-roten med Node 22. För SymPy-delen krävs även Python 3 med SymPy 1.14.0 installerat i den Python-miljö som `python3` använder (exempelvis en aktiverad virtuell miljö). Frågesimuleringen fungerar även utan SymPy.

`node .github/jafla-pilot/server.mjs`

Öppna http://127.0.0.1:8787 på samma dator. Standardläget är mock, inga API-anrop och ingen nyckel. Välj kurs och skriv en egen syntetisk fråga. Gränssnittet visar sökkandidater, inte AI-svar. Kör `node --test .github/jafla-pilot/test.mjs` för isolerade tester.

## Gjort i denna etapp

- Server med strikt lokalt gränssnitt, tillåtna JSON-fält, storleksgräns, same-origin och en samtidig fråga. Ingen godtycklig filserver, ingen extern åtkomst, inga elevuppgifter.
- Använder befintlig kursbunden sökning, men skickar aldrig ej lärargodkända kort till en modell. Live spärras vid tom attestlista. Vid faktisk aktivering krävs ren verifierad Git-revision och befintlig check-publication för versionsbundna kort; byggaren och övriga QA måste även köras före aktivering.
- Förberedd Responses API-transport (fast endpoint, store:false, strukturerade text-/MathML-block, timeout, inga verktyg eller automatiska omkörningar). Faktiskt API-anrop är inte testat. Modell och pris väljs inte här.
- Beständig budgetreservation i mikro-USD före anrop, dagsgräns, konservativ kostnad beräknad på hela konfigurerade modellkontexten och högsta utdata. Oklar användning lämnar full reservation; rapporterad användning över den konfigurerade gränsen låser budgeten beständigt till manuell granskning. Endast en serverprocess; låsfil måste kontrolleras manuellt efter en krasch. Detta är inte en garanti mot externa API-kostnader: modellens faktiska kontextgräns, aktuella priser och separat leverantörsbudget måste verifieras. Inga personuppgifter eller frågor lagras i budgetfilen.
- Ingen elevlansering, inga godkännanden skapade, inga befintliga lektioner ändrade. Modellsvarens strukturerade text- och MathML-block är förberedda, liksom oberoende SymPy-resultat. Verklig AI-bildtolkning, SymPy-koppling i AI-dialog, flerstegsdialog, riktig AI-säkerhet och offentlig drift återstår.

## Live är avsiktligt spärrat

Konfiguration först efter lärarens och skolans beslut om dataskydd för den syntetiska lärarpiloten. Endast privat lokal användning. Inte sätta någon elevuppgift i modellen. Inga hemligheter i repo, URL eller chatt. När ett verkligt live-test är godkänt behövs följande servermiljövariabler, **inte** klientparametrar:

- JAFLA_MODE=live; JAFLA_ENABLE_LIVE=yes; JAFLA_PRIVACY_REVIEW=approved-synthetic-teacher-pilot
- JAFLA_VERIFIED_REVISION (exakt verifierad Git HEAD); JAFLA_PILOT_TOKEN (minst 32 tecken, privat); OPENAI_API_KEY (serverhemlighet)
- JAFLA_MODEL, JAFLA_MODEL_CONTEXT_TOKENS (modellens hela verifierade kontextgräns), JAFLA_MAX_OUTPUT_TOKENS (max 4096)
- JAFLA_MONTHLY_MICROUSD, JAFLA_DAILY_CALLS, JAFLA_INPUT_RATE_MICROUSD_PER_MILLION, JAFLA_OUTPUT_RATE_MICROUSD_PER_MILLION (verifierade fullpriser), JAFLA_BUDGET_FILE (privat absolut fil utanför repo).

Månad och dag räknas UTC. Budgeten reserveras konservativt, inkluderar inte eventuell skatt eller valutaväxling. En tom eller föråldrad lärarattestlista stoppar uppstart; test-fixtures är aldrig riktiga attester. För en publik server krävs en annan drift- och autentiseringslösning, dataskydd, säkrare hemlighetshantering och oberoende granskning. Exponera inte denna lokala server mot nätet.

API-referens: https://developers.openai.com/api/reference/resources/responses/methods/create. store:false innebär inte i sig noll datalagring hos leverantören.

Nästa etapp: faktisk modellpilot, oberoende svarstest, godkänd visiontransport och verktygsintegrerad dialog. Kör aktuella browser- och serverkontroller före färdigstatus. Följ jafla/pedagogik/SVARSGRANSKNING.md. Ingen verklig AI-teststatus förrän verkliga svar är granskade.

## Etapp 2: oberoende SymPy-kontroll

Den lokala lärarvyn använder samma engine.py som den tidigare SymPy-prototypen. Sju avgränsade beräkningstyper: primitiv funktion, bestämd integral, komplext tal, verifiering av homogen differentialekvation av första ordningen, motriktade krafter, centripetalacceleration och kombinationer utan repetition. Kurs och exakt fältschema kontrolleras på servern. Python körs i en separat process utan shell, med tidsgräns och begränsat svar. Det är ingen fullständig sandlåda; använd endast lokalt. SymPy-resultat renderas med begränsad MathML eller textfallback. Ingen AI har själv valt en operation eller använt resultatet än. Felaktiga uttryck, ogiltiga villkor och avbrutna kontroller rapporteras som fel, inte verifierade svar.

GitHub QA omfattar 7 räkneexempel, avvisade uttryck, no-key HTTP-test och browserkontroller i Chromium/WebKit vid 390, 1024 och 1280 px. Faktisk status framgår av körningen på aktuell revision; testdefinition är inte ett godkänt resultat.

## När läraren behöver medverka

Inget konto eller nyckel krävs för mock- och SymPy-testerna. Innan en extern modell aktiveras behöver skolans ansvariga bedöma godkänd tjänst, avtal, ansvarig organisation, datahantering, åtkomst, eventuell personuppgiftsbehandling och finansiering. Läraren behöver välja och versionsbundet godkänna lämpliga syntetiska pilotkällor och besluta om budget. Separat beslut krävs före elevanvändning. Den här koden är inte en offentlig driftlösning och ingen hemlighet får skickas till utvecklarchatten.

## Etapp 3: lokal bildförberedelse och strukturerade AI-svar

- Egen syntetisk JPEG, PNG eller WebP förhandsvisas lokalt. Canvas omkodar pixeldata utan kopierade EXIF-fält, med en längsta sida på högst 1800 px. Kontrollera själv läsbarheten. Ingen bild lämnar webbläsaren. Det finns ingen automatisk bildtolkning än. Text måste skrivas av och bekräftas manuellt, och osäkra symboler markerade med frågetecken eller oläslighetsmarkeringar spärrar vidare användning. Endast en separat bekräftad text kan kopieras till frågefältet, och skickas inte automatiskt.
- Godkända kort lämnas som begränsat underlag med body, plats och hela relevanta MathML-kedjor när de ryms. OmittedEvidence anger fält som inte fick plats. Ingen formelsträng kapas mitt i. Högst fem källor, 32 000 byte totalt. Det är en konservativ pilotgräns, inte bevis på att tillräckligt underlag alltid hämtas.
- Responses API-transporten använder strict JSON-schema för separata text- och matematikblock och sourceIds. Servern avvisar obekanta käll-ID:n och felaktig struktur; webbläsaren tillåter endast en begränsad uppsättning MathML-taggar/attribut, med textfallback. Hänvisningar är modellens val av servergodkända ID:n, inte en oberoende verifiering av att källan faktiskt stödjer svaret. Modellsvar visas uttryckligen som ej lärargranskade.
- API-referens för schema: https://developers.openai.com/api/docs/guides/structured-outputs. Verkliga modell- och bildtester återstår. UI:s bildförberedelse och simulerad transport är inte bevis på avläsningskvalitet eller modellens pedagogik.
