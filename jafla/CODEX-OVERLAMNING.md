# Jafla 2.0 – överlämning till Codex på Jacobs befintliga Mac
2026-12-15 · samlings-PR #570 · syntetisk lokal lärarpilot, inte elevdrift.
Den här filen är en körinstruktion och ett kontrollunderlag. Den är inte ett färdigbesked. Börja från befintlig installation; ändra inte datorns grundkonfiguration och skapa inte en konkurrerande Jafla.

## 1. Exakt tidigare lokal hållpunkt (dokumenterad, inte nyinspekterad)
Läs hela installationsrapporten i PR #554:
- https://github.com/jacobflinder/Lektioner/pull/554#issuecomment-7695305319 (tidigare uppdateringskommando)
- https://github.com/jacobflinder/Lektioner/pull/554#issuecomment-7695507393 (verklig helkedja)
- https://github.com/jacobflinder/Lektioner/pull/554#issuecomment-7695920769 (drift och första pedagogiska test)
- https://github.com/jacobflinder/Lektioner/pull/554#issuecomment-7696023413 (fem kurser på riktig Qwen)
- https://github.com/jacobflinder/Lektioner/pull/554#issuecomment-7696913735 (absolut säkerhetskrav)

Senast exakt belagda lokala revision i dessa rapporter: ee9e66b7f347e799e2cbda029b5a849e7958ef1b, separat worktree för 1.0; föreslagen dåvarande sökväg HOME/.jafla-test-ee9e66b. Återanvänd privat state HOME/.jafla-local-pilot, usage.sqlite och venv/bin/python. Kontrollera faktiskt läge innan åtgärd; de här sökvägarna är rapporterade, inte bekräftade av direkt läsning från Mac i utvecklingschatten.
M3 Max 48 GB; oMLX 0.8.5 på 127.0.0.1:8000, auth på; exakt lokalt API-modell-ID Qwen3.6-35B-A3B-4bit (utan mlx-community-prefix); Node 22.24.0, Python 3.12.16, sympy 1.14.0, mpmath 1.3.0, Pillow 13.0.0 rapporterade. Tidigare 8192 kontext, Off, 2048 max_tokens; ingen ändrad GPU/systemgräns. Lärarserver på 127.0.0.1:8787, Basic jacob. Inga hemliga värden i detta dokument.
Fast kontroll F_res=8 N, a=2 m/s² gick på riktig Qwen och SymPy; faktiskt inferens 440 ms i det avgränsade fallet. Källgrind, betygsneutralitet, paus och återupptagning provade. Fem syntetiska kursfall svarade korrekt på de observerade uppgifterna (4,40 / 3,71 / 3,78 / 5,00 / 7,48 s). Jacob har därefter rapporterat genomfört 30-frågors lastprov; hämta de faktiska lokala rapporterna och inställningarna. Ingen påstådd ny 2.0-helklasskapacitet.
Ny kod: samlingsgrenen draft/jafla-2-samlad-testversion-20261215, PR #570. Revision f5a17290cf79c0d3980f29ed2e747769ac4a9c64 innehåller strukturerad lastbenchmark och konsekvent konfigurerad Python. GitHub compare mot ee9e66b7 visar ahead, 148/0, gemensam bas exakt ee9e66b7; samma kodhistoria. Föregående 1328319decb6e65b397fddcd436712363d5bbc81 har 7/7 godkända CI-workflows. Kontrollera nyare exakt revision och dess testresultat före körning; dokumentets tillkomst är inte ett testgodkännande.

## 2. Läs först och skydda det som redan fungerar
Läs AGENTS.md, jafla/HUVUDPLAN.md (enda arbetskön J2-01–10), omfattning/KRAV.md och reviews.json, kunskap/PUBLICERING.md, pedagogik/kravspecifikation.md, .github/jafla-server/ACCESS-SECURITY.md, LOCAL-AI.md, LAN-DEMO.md, PRIVACY.md, M3-DRIFTPLAN.md och tidigare testprotokoll. Huvudplanens senare tillägg går före äldre statusrader.
Inventera read-only: git worktree list, status för gamla checkouten, faktisk revision, pågående pilot/oMLX, befintlig venv, markerfil, testdata och loggar. Läs inte privata filer utanför Jafla. Visa aldrig API-nyckel, Basic-lösenord, miljödump, privata CA-nycklar eller sessionhemlighet i logg. Återanvänd den konfiguration som faktiskt finns. Bekräfta att gammal installation inte har ocommittade ändringar; bevara dem i så fall. Ändra inte gamla worktree, ordinarie lektionsgren, databas eller modellinstallation. Stoppa endast en pilot som Jacob tillåter att stoppas, normalt Ctrl-C när kön är tom. Radera aldrig pilot-running.lock automatiskt. Vid osäker inferens, stoppa nya jobb och stäm av faktisk motordrift innan återstart. Inga automatiska omstarter/replays.
Ingen publik port, tunnel, cloud fallback, ny extern tjänst, elevdata, installation, system-/brandväggs-/behörighetsändring utan uttryckligt tillstånd. Jafla är handledare, aldrig agent eller examinator. Ingen AI-styrd kod/terminal/filåtkomst. Före elevdrift krävs faktisk OS-isolering och kommunal bedömning, ej bara localhost.

## 3. Versionslåst uppgradering av samma installation
Förutsättning: Jacob godkänner testet; den senaste avsedda koden och alla sju CI-workflows är verifierade på exakt commit. Hämta endast rätt repo och gren, utan att byta befintlig checkout eller merge. Nedan är kommandon för Codex, inte något Jacob ska klistra in manuellt utan kontroll. Välj SHA från den verifierade överlämningen, inte bara senaste branch-head. Kontrollera att nyare ändringar inte redan finns lokalt.
```sh
git fetch origin draft/jafla-2-samlad-testversion-20261215
REV=f5a17290cf79c0d3980f29ed2e747769ac4a9c64
# REV ersätts enbart av en senare exakt, avsedd och verifierad revision.
git cat-file -e "$REV^{commit}"
git merge-base --is-ancestor ee9e66b7f347e799e2cbda029b5a849e7958ef1b "$REV"
NEW="$HOME/.jafla-test-$(printf '%s' "$REV" | cut -c1-8)"
# Om NEW redan finns: kontrollera registrerad worktree och dess SHA; skriv inte över.
git worktree add --detach "$NEW" "$REV"
cd "$NEW"
test "$(git rev-parse HEAD)" = "$REV"
test -z "$(git status --porcelain --untracked-files=no)"
node --version
STATE="$(cd "$HOME/.jafla-local-pilot" && pwd -P)"
test -f "$STATE/usage.sqlite"
test -x "$STATE/venv/bin/python"
export JAFLA_PYTHON="$STATE/venv/bin/python"
"$JAFLA_PYTHON" -B -c 'import sys,sympy,mpmath,PIL; print(sys.version.split()[0],sympy.__version__,mpmath.__version__,PIL.__version__)'
node jafla/kunskap/verify-local-release.mjs "$REV"
export JAFLA_LOCAL_MODEL='Qwen3.6-35B-A3B-4bit'
export JAFLA_OMLX_CONTEXT_TOKENS=8192
export JAFLA_OMLX_REASONING=off
export JAFLA_BENCHMARK_MAX_TOKENS=2048
# Behåll befintliga JAFLA_LOCAL_API_KEY och JAFLA_PANEL_PASSWORD privat.
# Ingen ny provision; ingen venv- eller oMLX-ominstallation.
```
Om gamla lokala worktree eller state har annan sökväg, använd verifierad faktisk sökväg i stället. Om shallow checkout saknar ancestry, hämta nödvändig betrodd historik innan kontrollen; hoppa inte över den. Kommandon är avsiktligt avgränsade. Vid saknad/avvikande dependency, portkonflikt, markör eller osäkerhet: rapportera och åtgärda endast med behörighet; byt inte modell eller Python tyst.

## 4. Prova först Qwen + nya motorer, utan verkliga kursattester
Kontrollera oMLX /health och autentiserad /v1/models på loopback; rapportera modell-ID, version, faktisk kontext, auth, cache/loggstatus, Memory Guard, inga externa verktyg. Använd befintlig privat API-nyckel. Kontrollera verkligt offline-prov utan att påverka ordinarie arbete eller installera något. Första lilla batchen använder samma riktiga strukturerade svarskedja och uttryckligt syntetiska testkort, inte falska kursgodkännanden:
```sh
umask 077
unset JAFLA_SYNTHETIC_USAGE_DB JAFLA_BENCHMARK_PANEL JAFLA_BENCHMARK_START_PAUSED
node .github/jafla-server/local-benchmark.mjs --run-local-structured-synthetic 8000 "$JAFLA_LOCAL_MODEL" 5 1
```
Kontrollera alla fem kursfallen, faktisk outcome=answer (avstående är inte framgång), alla givna värden, metod, fullständiga mellanled, verktygsomgång, SymPy-kontrollens avgränsning, MathML och figurer. Rapporten visar actualAnswers, abstentions, toolRounds, checkedEquations, queueMs, p50/p95 inklusive kö, per-anrops token och slutorsak. Inga förväntade svar skickas till modellen. Syntetiska testkort är inte undervisningsattester. Om Qwen inte begär verktyg där det är lämpligt, dokumentera/åtgärda i samma kod; inget fabricerat svar. Om ett steg tar slut på kontext: se faktisk /v1/tokenize och max_tokens. 8192 är per inferens; 16384 är den separata sammanlagda resursreservationen för högst två inferenser i denna nya testversion. Ändra inte motorns kontext eller minnesgräns bara för att kringgå ett fel. Testa Off/Auto jämförbart och först en fråga i taget. 
Efter godkänt femkursprov och säkert minnestryck: kör successivt 1, 5, 10, 20, 30 syntetiska inkommande frågor, först en arbetare, därefter kontrollerad 2/4 om det är motiverat; inget krav att 30 inferenser körs parallellt. Jämför gamla rapporter med nya; separera modelltid, kötid, total väggtid, tokens, avstående, fel, swap, minnestryck och påverkan på ordinarie undervisning. Ingen oövervakad maxlast. Ingen automatisk retry vid okänt jobb.

## 5. Riktig elevvy och lärarpanel, fortfarande lokal syntetisk test
Endast när tidigare pilot är stängd på ett säkert sätt och 8787 är ledig:
```sh
export JAFLA_STRUCTURED_CHAT=1
export JAFLA_SYNTHETIC_SESSION_TESTS=1
unset JAFLA_EXPERIMENTAL_SYNTHETIC_IMAGES
node .github/jafla-server/teacher-service.mjs serve-synthetic "$REV" "$STATE"
```
Öppna http://127.0.0.1:8787/pilot, /session-admin och /student-test enligt befintligt lokalt lärarskydd. Separata testsessioner med egen delad kod, inte en riktig elevbehörighetslösning. Testa fast kontrollfall igen, kursgrind, betygsneutralitet, sessionsstängning, paus och återuppta, driftpanel och visuell presentation. CLI är avsiktligt text-only; sessionsbildflödet finns bakom separat intern opt-in konstruktion och mocktester, ingen skarp bildåtkomst. Använd testbanken och de 15 konstruerade bilderna, inte riktiga elever. Testa faktiska modellavläsningar, kontrollera exakt symboler och bekräftelsegrind, dokumentera kvarvarande multimodal kontextspärr. 
Viktig blockerare: approvals.json innehåller vid överlämningen noll lärargodkända verkliga kort. Fri verklig kursfråga ska därför avvisas innan inferens. Inga fake cards/approvals i runtime. Första verkliga fria kursfrågan kräver ett avgränsat faktiskt lärargodkänt lektionspaket; utvecklingsprovet ovan får inte bero på att alla kort attesteras. Bekräfta avvisning om källor saknas. När Jacob i sin vanliga lektionsförberedelse godkänt kort: samma verifierade server, vanlig fri fråga i den kursen, klicka äldre lösningssteg och fråga om figurens faktiska reglageläge.
Pocket WiFi: AirPlay fungerar enligt Jacob, inte bevis på HTTPS. Använd befintlig begränsad LAN-demo först efter säkerhetsgranskning och faktiskt betrodd certifikatskedja. Se LAN-DEMO.md. Ingen elev-/admin-/bildroute exponeras, ingen publik port, inget certifikatförbiklick. iPad först; jobb-PC endast om kommunens IT tillåter det.

## 6. Löpande lektionscykel och förvaltning
Jacob godkänner kunskap vid respektive lektionsförberedelse, inte samlat i förväg. Kör read-only `node jafla/kunskap/lesson-cycle.mjs LEKTIONSSÖKVÄG`. Efter undervisningen, ändra befintliga kort och källor enligt hans återkoppling och jämför mot förberedelsens SHA. Bevara giltig oförändrad attest, ändrad källa/version måste kontrolleras/godkännas. Sampublicera och verifiera lokal ny revision. Stoppa gammal inaktuell elevkälla; inga autoattester. Inga elevfrågor används som träningsdata.
Versionsbyte görs med tom kö, normal stopp, oförändrad tidigare worktree och verifierad ny worktree. Behåll tidigare installation och testdatabas; kontrollera schemakompatibilitet innan återgång. Vid osäker schemaändring, gör ingen otestad nedgradering. Kontrollera att gammal revision fortfarande är godkänd innan den återaktiveras; återkallad/inaktuell undervisning får inte återgå som elevkälla. Automatisk distribution/reload, launchd och faktiskt vila/väckning/återhämtning är öppna krav.

## 7. Vad Codex ska återrapportera och vad som inte är klart
Spara ett lokalt syntetiskt testprotokoll med exakt SHA, faktiskt kommandon, program-/modellversioner, inställningar, resultat, observerade brister, minne och återhämtning; inga nycklar eller elevuppgifter. Uppdatera huvudplanens J2-ID och felloggen i samordnad utvecklingsgren, inte en ny produkt. Vid fel: åtgärda verklig orsak, kör regression och kontrollera på faktisk Mac. Inga uppgifter från Jacob utöver sådant som kräver hans lokala behörighet eller pedagogiska beslut.
Öppna krav kvar i J2-01–10: full original- och metodtäckning, återstående generella motorer (bl.a. rörelse/energi, elektriska/magnetiska fält, vågor/optik, kärnfysik, geometri och kombinatorik), bindning av hela fria lösningen till uppgift/metod, kontrollerad verktygskorrigering, pedagogisk och visuell kontroll, fullständig sessions-/bild-/nätverks- och OS-säkerhet, verklig 2.0-testbank och lastprov. CI grönt bevisar inte full täckning. Ingen merge, elevpublicering eller påstående om färdig Jafla 2.0 före dessa grindar. Jafla 1.0 och fungerande Mac-installation bevaras tills Jacob godkänner ändringen.

## 8. Senaste överlämningsbeslut – avatar och fortsatt arbete
Använd `03d9788ba8b497728de3e774d56b7c6ef6405a18` som senast uttryckligen verifierad 7/7-bas vid tillkomsten av detta tillägg. Den senare avatarrevisionen 85ecb785d8f7837f598b78de6a4b45cb3351fa65 har verklig pausstatus men fyra session-browserjobb föll på en testmock som försökte JSON-parsa ett tomt GET-anrop från driftpanelen. Korrigering: mocken skiljer GET-telemetri från POST-inferens. Läs nya exakta CI-resultat innan någon uppgradering, välj nyare grön revision när belagd. Ändra inte gamla Mac-installationen för att felsöka CI. Kodex kan fortsätta med lokala read-only-inventeringar och verifierad bas även om den nyare revisionen inte är grön. Originalavataren återanvänds; tre unika originalposer är lokaliserade, fjärde eftersöks i befintliga källor utan att fabricera en ersättning. Testa verklig paus/återaktivering och bevarad dialog på Mac. 
Jacob har bett Codex ta vid hela återstående arbetet, inte starta om installationen. Arbeta igenom J2-01–10 med befintliga krav, åtgärda verkliga fel, skriv tester, uppdatera handover/status för varje verifierad revision. Avsluta inte med endast en ny plan. Skilj teknisk testberedskap från elevdrift; lektionsvis lärargodkännande enligt beslut 15 december, kommunala säkerhetsbeslut och verklig modellkontroll får inte ersättas med syntetiska godkännanden. Rapportera blockerare som faktiskt kräver Jacob. 

## 9. Lokalt omprov på den befintliga Macen

CI på den ursprungliga samlade revisionen `09c015c` bekräftades i GitHub med 7/7 sviter. Fortsatt verifiering på `b80d866` finns i [Mac-protokollet](../.github/jafla-server/M3-TESTRESULTAT-20261215.md). Den tidigare installationen på `ee9e66b7` bevarades. Jafla 2.0 svarade över den riktiga HTTPS-ingången från Macen, använde den befintliga Qwen-modellen och visade tre figursteg med verklig SymPy-kontroll. De fyra originalposerna verifierades. Testgateway och testpilot stoppades normalt efter provet. För nästa fysiska prov behövs iPadens aktuella privata IPv4-adress på samma nät och uttrycklig TLS-tillit på testenheten. Arbets-PC provas endast med kommunens tillåtelse. Nätverksprovet är syntetiskt lärartest. Fri kursdialog med verkligt material förutsätter godkända kort på aktuell revision.
