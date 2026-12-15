# Jafla 2.0 – verifiering på befintlig Mac, 15 december 2026

Bas `09c015c315cc9ae8b0e3f8581136d47582db61d1`, draft PR #570. Alla sju GitHub Actions-sviter godkända på basen. De nya lokala proven nedan gäller `b80d866d9a25441b7e236652762078f0f92657bc`. Endast syntetisk lärarpilot.

## Installation och bibliotek

Fortsatte från de rena tidigare checkouterna `c9fd1e3` och `ee9e66b7`. Den nya checkouten skapades versionslåst i separat Git-worktree. Node 22.24.0, Python 3.12.16, SymPy 1.14.0, mpmath 1.3.0 och Pillow 13.0.0 återanvändes. oMLX lyssnade endast på `127.0.0.1:8000`. `/health` visade en laddad modell och ingen MCP. Den autentiserade modellistan bekräftade `Qwen3.6-35B-A3B-4bit`. Ett oautentiserat modellanrop avvisades. oMLX-cache var avstängd enligt lokal konfiguration. WLAN-frånkoppling, fullständig processisolering och logg-/swapgallring är ännu inte praktiskt verifierade.

`verify-local-release.mjs` passerade med `ee9e66b7` som tidigare revision. Fingeravtryck `881d27b86348a0ffd5567deac9d5cce7ab5b52fb25a1eeee36273c62e0e0dc4f`. Fem kurser, 218 undervisningsadresser, 1 132 kort och noll godkända verkliga kort. Omfattningsrapporten visar 1 962 ännu öppna kombinationer av adress och funktionsområde. Den verkliga pilotdatabasen lästes för en isolerad kopia till nätverksprovet, där teststatistiken skrevs. Den gamla databasen och checkouterna kontrollerades utan att ersättas.

## Verkliga femkursprov

Körde `node .github/jafla-server/local-benchmark.mjs --run-local-structured-synthetic 8000 Qwen3.6-35B-A3B-4bit 5 1` med `JAFLA_OMLX_CONTEXT_TOKENS=8192`, `JAFLA_OMLX_REASONING=off`, `JAFLA_BENCHMARK_MAX_TOKENS=2048` och befintlig Python. Fem syntetiska frågor köades samtidigt och behandlades seriellt. Modellen fick syntetiskt källstöd och ingen facitdata.

| Revision | Faktiska svar | Verifierade ekvationer | Verktygsomgångar | Väggtid |
|---|---:|---:|---:|---:|
| `09c015c` | 1 av 5 | 0 | 0 | 36,41 s |
| `56305d3` | 3 av 5 | 0 | 0 | 45,61 s |
| `b80d866` | 5 av 5 | 0 | 0 | 43,53 s |

På basen blockerades Fy1 före inferens vid 6 158 prompttoken plus 2 048 reserverade utdata mot gränsen 8 192. En ren syntetisk felsökningskörning visade storhetsetiketter och funktionsnotation i uttryckskontroller, för många ekvationer i ett steg samt en figur utan versionsfält. Efter att dubbla formatinstruktioner tagits bort rymdes alla fem prompter. Qwen utelämnade fortfarande nullable `figure` eller lade `equations` på rotnivån. oMLX fick därefter separata strikta svarsformer för verktygsval och slutsvar. Serverns befintliga validering av dataverktyg, källor, uttryck och figurer gäller fortfarande.

| Kurs | Observerat innehåll på `b80d866` | Inferens | Kö |
|---|---|---:|---:|
| Fy1 | Ledtråd om motriktade krafter utan att ge rätt acceleration. Beskriver elevens tänkbara fel som en hypotes. | 9,44 s | 0,00 s |
| Fy2 | Centripetalacceleration 8 m/s² mot centrum. | 7,44 s | 9,49 s |
| Ma3c | Potensregeln och jämförelse mellan derivatan av förslaget och integranden. | 8,62 s | 16,95 s |
| Ma4 | Absolutbelopp 10, med Pythagoras och korrekta mellanled som rå LaTeX i textfältet. Full MathML-visning återstår för detta fall. | 11,62 s | 25,59 s |
| Ma5 | 21 kombinationer. Förklarar n och k och visar fakultetsformeln. | 6,06 s | 37,44 s |

De fem svaren kom från den verkliga modellen. Inga avståenden, kontextstopp eller schema-varningar i det omprovet. Den äldre lokala 1.0-batchen med fem fall tog 24,37 s vid en arbetare och en enklare svarskedja. Äldre 30-frågebatcher tog 154,17 s, 143,08 s respektive 118,30 s med en, två respektive fyra arbetare. Dessa siffror ger en tidigare jämförelsepunkt, utan verifierad 2.0-kapacitet. Full ämnes- och metodtäckning, verktygs- och layoutkvalitet och stegvis 2.0-last till 30 återstår.

## Jafla 2.0 över privat HTTPS

Verifierade den faktiska nätverksingången och lärarservern på Macen, från Macens egen privata anslutning. TLS-kedjan och certifikatets IP-adress validerades mot en separat lokal testrot. Anrop utan förtroende för testroten avvisades. Gatewayn krävde separat demoautentisering, avvisade läraruppgifterna, begränsade vägar och avvisade POST utan rätt Origin eller CSRF. API:er för sessionadministration, uppladdning och modellport gav ingen åtkomst. Den riktiga 2.0-vyn och grafmodulerna laddade. Fyra originalposer ingick i HTML.

Det bundna syntetiska fysikfallet kördes över HTTPS till verklig Qwen och SymPy 1.14.0. Resultat `calculation-check`, acceleration 2 m/s² och tre renderbara figurtillstånd. Ett uppmätt modellanrop tog 448 ms. Gateway och pilot avslutades normalt och testets driftmarkör togs bort av pilotens normala avstängning. Originalinstallationens port 8000 förblev på loopback. Fysisk iPad och Windows-klient har ännu inte provats. Testroten installerades inte på någon enhet.

Regressioner på `b80d866`: 34 strukturerade HTTP- och figurkontroller, 24 verktygskontroller med riktig SymPy och syntetisk HTTP-provider, 78 lokala transportkontroller, 16 sessionskontroller, 13 sessions-HTTP-kontroller, 30 LAN-kontroller och 12 bildbekräftelsekontroller med syntetisk modell. Figurmotorns och den oberoende SymPy-motorns teknikprov passerade under inventeringen. Verklig bildavläsning, klientisolering i faktisk elevdrift, kommunalt driftbeslut och den fysiska enhetens certifikattillit återstår.

## Originalavataren

Samtliga fyra JPEG-bilder i Jafla 2.0 är byte för byte identiska med `frames` i `jafla/rosttest/chat.html` (Git-blob `5a8b04900709c4474ef3ff17d33acdc74d02a9ef`). Bilderna jämfördes visuellt. Den fjärde originalminen används när ett kort svar visas utan full lösningssektion. Neutralt porträtt visas i gråskala vid paus. Fullt svar med steg eller figur använder den vägledande posen. Läget återspeglar serverns kö.

## Visuellt och interaktivt prov på Mac

Macens installerade Chrome användes i en tillfällig profil vid 390, 820 och 1 280 pixlar. Den verkliga lärarvyn körde det bundna Qwen/SymPy-fallet utan modellsimulering. Eleven såg först figuren och öppnade sedan räkneleden stegvis i MathML. Faktiska skärmbilder inspekterades på mobil- och datorbredd. Lärarens serverstyrda paus visade grå originalbild, paussymbol och text, spärrade nya frågor och behöll både tidigare räkneled och frågeutkastet. Återupptagning återställde porträttet och frågeknappen. Inga externa sidresurser begärdes. På `fabd2cb016a5981df9a6b8d5e178b20e05b973be` upprepades nätverksprovet (422 ms faktisk Qwen-inferens i det bundna fallet), steg, paus och tre skärmbredder. Absolutbeloppssvaret från det verkliga Ma4-provet kontrollerades också i Chrome. Avgränsade uttryck visades som MathML, inklusive rötter, potenser och bråk. Okänd syntax bevarades som läsbar text. Presentation ändrar inte status för oberoende kontroll. Skärmbredderna är en Mac-kontroll. Safari på fysisk iPad återstår.

## Obunden verktygsuppföljning

På `b80d866` gav en ny syntetisk Ma3c-fråga rätt derivata, 15x² − 2, med termvis tillämpning av potensregeln. Den strukturerade derivatan jämfördes oberoende med SymPy och matchade. Qwen gick direkt till slutsvar trots en uttrycklig begäran om ett separat deriveringsverktyg. Detta verifierar slutkontrollen i ett obundet fall. På `3153890` kördes den konkreta deriveringsfrågan i två Qwen-omgångar med ett faktiskt lokalt verktygsanrop. Slutsvaret visade rätt derivata i lösningsledet; modellen lämnade den valfria slutkontrollen i equations tom i just det omprovet. Femkursbatchen på `3153890` gav fem svar på 45,89 s, utan verktygsanrop i de fem standardfrågorna.
