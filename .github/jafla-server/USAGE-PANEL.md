# Jafla – lokal lärarpanel, första körbara testversion
2026-12-13. Endast syntetisk lärarpilot. Inte elevklar.

## Vad fungerar
- Beständig SQLite-statistik från det befintliga lokala belastningsprogrammet: antal inkomna testfrågor (hela kön vid start), slutrapporterade, tekniskt accepterade, avvisade, ej slutrapporterade, bildräknare, genomsnittlig bearbetnings- och kötid.
- Separata summeringar per kalenderdag/timme (alla kurser tillsammans), dag/kurs, dag/syntetiskt ämnesområde. Inga enskilda händelser, fritext, fotografier, IP-adresser, elevnamn eller användar-ID i databasen. Testämnen är fasta förhandsdefinierade etiketter. Inte verklig lektionsklassificering.
- Dagens datum, senaste 7 respektive 30 kalenderdagar inklusive idag, läsår (1 augusti i testversionen, föreslagen gräns). Stockholmstid; övergången till vintertid slår ihop upprepade timmar. Svar efter midnatt hänförs till ankomstdagen. Avbruten process ger ej slutrapporterade frågor, inte påhittade svar eller livekö.
- Lösenordsskyddad lokal läsvy på 127.0.0.1:8787, endast GET, Host-kontroll, ingen extern telemetri, inga externa skript och ingen elevåtkomst. Periodlänkar och manuell uppdatering. Saknade driftsignaler visas som ej anslutna.

## Kör på Mac (Node 22)
Skapa privat katalog och separat syntetisk databas utanför Git. Ingen automatisk återskapning av saknad databas:
```sh
umask 077
mkdir -p "$HOME/Library/Application Support/Jafla"
chmod 700 "$HOME/Library/Application Support/Jafla"
export JAFLA_SYNTHETIC_USAGE_DB="$HOME/Library/Application Support/Jafla/synthetic-usage.sqlite"
node .github/jafla-server/usage-panel.mjs provision "$JAFLA_SYNTHETIC_USAGE_DB"
```
Provisionera en gång. Starta sedan läsvyn med en egen slumpmässig lång hemlighet i miljön (minst 24 tecken; inte i Git, kommandoradsargument eller delade loggar). Exempel för zsh, lösenordet skrivs dolt:
```sh
read -s "JAFLA_PANEL_PASSWORD?Lokalt panellösenord: "
export JAFLA_PANEL_PASSWORD
node .github/jafla-server/usage-panel.mjs serve "$JAFLA_SYNTHETIC_USAGE_DB"
```
Öppna http://127.0.0.1:8787/ i webbläsaren. Användarnamn jacob. Stanna på loopback; **ingen tunnel eller portvidarebefordran**. Lösenordet är avsett för den lokala testvyn, inte en framtida elevserver.

Kör benchmark i en annan terminal med samma JAFLA_SYNTHETIC_USAGE_DB och verifierat lokalt modell-ID enligt LOCAL-AI.md. Uppdatera panelen för att se faktiskt registrerade testfrågor. Inget lösenord eller riktig elevdata skickas till modellen. Benchmarkens terminalrapport innehåller syntetiska frågor och svar; den aggregerade databasen gör inte det.

## Avgränsningar och nästa arbete
Bildräknaren har testats med syntetiska metadata, men den nuvarande textbenchmarken registrerar alltid image=false. Verklig modell- och bildintegration, användning per faktisk godkänd lektion/ämne, aktiva jobb, livekö, minnestryck, GPU, nätstatus, paus/driftlägen och automatisk start återstår. Nuvarande läsvy använder manuell uppdatering. Ingen ekonomisk budget visas som uppmätt kostnad; lokal modellens isolering måste verifieras separat. Ingen verklig elevtelemetri får anslutas innan behörighet, retention, smågruppsskydd, dataskydd och autentisering beslutas/testas. Lärarens panel är inte en elevprofil eller ett mått på elevens kunskap. Lägg inte till faktisk elevdata i denna syntetiska databas.

Verifiera kod med test-usage-panel.mjs och test-local-provider.mjs. CI använder en lokal HTTP-mock, inte verklig modell. Faktisk macOS-provning och visuell browser-/tillgänglighetsgranskning återstår.


## Livepanel under ett syntetiskt modelltest
Den fristående läsvyn ovan är oförändrad. Benchmarken kan också starta en separat lokal panel **i samma process som frågekön**, normalt på 127.0.0.1:8788. Kräver den redan provisionerade syntetiska databasen och lokal panelhemlighet i miljön. Använd verifierat modell-ID och port enligt LOCAL-AI.md, inte dessa exempel om en annan modell valts.

```sh
export JAFLA_SYNTHETIC_USAGE_DB="$HOME/Library/Application Support/Jafla/synthetic-usage.sqlite"
read -s "JAFLA_PANEL_PASSWORD?Lokalt panellösenord: "
export JAFLA_PANEL_PASSWORD
JAFLA_BENCHMARK_PANEL=1 JAFLA_BENCHMARK_START_PAUSED=1 node .github/jafla-server/local-benchmark.mjs --run-local-synthetic 8000 LOKALT_MODELL_ID 30 4
```
Öppna adressen som processen skriver till stderr, logga in som jacob och välj driftläge. Start-paused är frivilligt och kräver aktivt val i panelen. Utan den flaggan startar testet omedelbart. Panelen upphör när benchmarken avslutas; använd den fristående läsvyn efteråt för historiken.

- Sparläge: ett samtidigt modelljobb. Normal: högst fyra, begränsat av testets valda tak. Maximal: testets valda tak, högst åtta. Dessa är preliminära testlägen, inte verifierade prestandanivåer på M3.
- Paus: sluta starta nya jobb, låt pågående jobb avslutas, behåll väntande jobb i RAM. Återuppta via val av driftläge. Paus frigör inte modellens laddade vikter eller garanterar visst minnesutrymme.
- Vid timeout/okänd modellstatus: blockera kön och returnera väntande jobb som ej startade; aldrig automatisk återkörning. Pågående anrop kan fortfarande finnas i motorn. Kontrollera och stoppa dessa innan ny körning. Det går inte att häva spärren via panelen.
- Högst 30 väntande och åtta aktiva i den generella kön; benchmarken begränsar hela testet till 30. Inga kostnadsbaserade dags-/månadsgränser i kön. Befintliga syntetiska token-/anropsreservationer i lärarpiloten är inte ekonomiska elevkvoter.
- Livevärden: aktivt/valt tak, väntande jobb, konfigurerat modell-ID, OS-rapporterad total/ledig RAM, Jaflas process-RSS och processens drifttid. Inte mätning av AI-motorns minne, GPU, temperatur, minnestryck eller anslutning. Manuell uppdatering.
- Driftlägesändring via autentiserad lokal POST med exakt Origin, CSRF-token, tillåtna värden och storleksgräns. Ingen tunnel. Inga riktiga elevuppgifter.
- Kön är inte beständig vid krasch/omstart; aggregerad statistik är beständig. Ingen automatisk uppstart, GPU-/minnestryckstyrning, modellavlastning, verklig elevserver eller skarp drift ännu.

Kör endast en benchmarkprocess i taget. Kögränserna gäller per process och är ännu inte gemensamma för flera processer. Syntetisk testpaus är inte ett produktionsläge med beständiga väntande elevfrågor. Inget automatiskt återställande av gamla frågor efter krasch. För framtida drift ska en ensam serverprocess med operatörskontroll vara den enda vägen till modellmotorn.
