# Jafla – bildflöde och underlag för dataskyddsbedömning

Utkast 2026-12-13. Teknisk lärarpilot med syntetiska testdata. Inte ett beslut om GDPR, konsekvensbedömning, AI-förordningen eller elevlansering.

## Avsett flöde och dataminimering

1. Eleven väljer/fotograferar sin uträkning och beskär lokalt i webbläsaren. Förhandsvisning och uttrycklig kontroll av läsbarhet, namn, ansikten och annat som inte behövs. Originalbilden ska inte laddas upp. En isolerad lokal webbläsarprototyp (image-preview.html/.css/.js) finns i PR #554. Den använder lokala objekt-URL:er, beskär pixel för pixel, skapar ny PNG, tar bort alla andra PNG-block än IHDR/IDAT/IEND och kräver uttrycklig förhandsgranskning. CSP blockerar nätverksanslutningar. Ingen uppladdningsfunktion eller integration med elevlektionerna finns. Fysisk iOS-testning och HEIC-stöd återstår.
2. En omkodad bild kan först efter godkänd dataskydds- och åtkomstgrind skickas till den framtida backendtjänsten. Servern ska verifiera format/byte-/pixelgränser på nytt och rekonstruera en ren PNG. Den fristående offline-modulen image-sanitize.py är implementerad och testad för JPEG/PNG. Ingen nätverkskod, filpersistens eller OCR. Webbläsargränserna är inte en betrodd serverkontroll; serverns validering måste användas vid framtida uppladdning. Max 12 MiB input, 24 miljoner pixlar och 9000 px kant vid avkodning; max 3000 px kant, 6 miljoner pixlar och 4 MiB output. Ingen tyst nedskalning. Dessa är preliminära teknikval, inte godkända produktionsgränser eller prismodell. Avkodning ska köras med OS-isolering och minnes-/tidsgränser i verklig drift.
3. En eventuell AI-avläsning får endast ge radvis transkription med markerad osäkerhet. Ingen rättning i detta steg. Den separata tillståndsmaskinen transcription-review.mjs kräver uttrycklig bekräftelse eller rättelse, versionsbundet till samma granskning. Oklara rader blockerar rättning. Bilden ska inte skickas igen till rättningssteget; detta får bekräftad text och vald kurs. Ingen riktig modell, HTTP-session eller bildöverföring implementerad. Granskningens interna slump-ID och bildhash ska inte skickas till AI. Tillståndet måste bindas till behörig session, ha kort TTL och rensas vid avslut, avbrott och utgång. Syntetisk flagga är inte bevis att data saknar personuppgifter.
4. Rättningssteget använder endast bekräftad transkription och godkända källkort. Separata reservationer före eventuella modellsteg, med pris- och tokenkontroll. Inga elevprofiler, konton eller betygssättning i avsedd elevvy. Servern ska inte spara frågor/bilder eller AI-svar som standard. Detta är ett krav, inte en verifierad egenskap hos framtida värd eller AI-leverantör.
5. Ingen elevtrafik eller API-nyckel i nuvarande offlinepilot. Inga ordinarie lektioner ändrade. Riktiga elevbilder får inte användas som testdata.

## Risker och beslut som återstår

| Risk | Teknisk åtgärd / status | Beslut eller kontroll före drift |
|---|---|---|
| Namn, ansikten, handstil och annan information i pixlar | Metadata rensas, beskärning och förhandsgranskning i separat lokal webbprototyp | Behov av bilder, instruktioner, alternativ textinmatning; ingen automatisk anonymitetsgaranti |
| Skadliga eller mycket stora filer | Formatbegränsning, avkodningskontroll, ny PNG, gränstester | HTTP-gränser före avkodning, isolerad decoder, säkerhetsuppdateringar, faktisk enhetstestning |
| Oavsiktlig felavläsning | Separat bekräftelsegrind, osäkerhet blockerar | Verkliga modelltester på syntetiska bilder, även otydliga exponenter/tecken |
| Läckage i loggar, cache och leverantör | Inga elevdata i budgetdatabasen; offlinekod utan överföring | Värd, proxy/CDN, felrapportering, backup, loggning, gallring, åtkomst, modellvillkor |
| Obehöriga anrop och budgetmissbruk | Beständiga globala begränsningar testade | Faktisk autentisering för lärare; framtida godkänd elevåtkomst utan elevkonton, per-session/rate limits, incidentrutiner |
| Felaktiga svar, bedömningssekretess | Källgrind, pedagogiska regler och avgränsad SymPy-kontroll | Lärarattest, modelltester, verklig sekretess- och säkerhetsgranskning |
| Minderårigas personuppgifter | Dataminimering som designprincip | Huvudman fastställer ändamål, nödvändighet, rättslig grund, information och rättigheter; bedömer sannolik hög risk och behov av konsekvensbedömning |
| Leverantör och internationella överföringar | Ingen leverantör vald | Avtal, roller, underbiträden, lagring, behandlingsplats, överföringar och eventuell användning för träning; separat klassificering enligt AI-förordningen |

Metadatafri bild är inte samma sak som anonym bild. IP-adress, handstil, fritext och loggar kan fortfarande innebära personuppgiftsbehandling. Bekräftelsen i bildflödet avser avläsningen, inte samtycke som rättslig grund. IMY anger att huvudmannen ansvarar för personuppgiftsbehandlingen i skolan och att samtycke vanligtvis inte är lämplig rättslig grund där. Om en behandling sannolikt innebär hög risk behöver konsekvensbedömning göras före behandling. Detta dokument är ett tekniskt underlag, inte en färdig konsekvensbedömning.

## Myndighetsunderlag (kontrollerat 2026-12-13)

- IMY, För personuppgiftsansvariga inom skola och förskola: https://www.imy.se/verksamhet/dataskydd/dataskydd-pa-olika-omraden/skola-och-forskola/for-personuppgiftsansvariga-inom-skola-och-forskola/
- IMY, När ska en konsekvensbedömning genomföras?: https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/konsekvensbedomning/nar-ska-en-konsekvensbedomning-genomforas/
- IMY, Digital undervisning och personuppgifter: https://www.imy.se/verksamhet/dataskydd/dataskydd-pa-olika-omraden/skola-och-forskola/digital-undervisning/
- Skolverket, Råd om AI, chattbottar och liknande verktyg: https://www.skolverket.se/kompetensutveckling/stod-i-arbetet/rad-om-ai-chattbottar-och-liknande-verktyg

Lokala kommunala AI-regler, leverantörsvillkor och faktisk teknisk miljö har inte verifierats. Inget godkännande har begärts eller lämnats.

## Uppdatering – syntetisk bildtransport
Den interna bildpiloten har nu en lokal transport för nykodad PNG och separat bekräftad text. Den använder endast 127.0.0.1 och skickar inte originalfil, bildhash, internt gransknings-ID eller testfacit till modellen. En aktiv granskning i RAM, versionsgrind, utgångstid och explicit kassering; ingen sparad bild i pilotkoden. Inga påståenden om motorns egna loggar/cache, OS-isolering, verklig autentisering eller anonymisering. Ingen publik HTTP-uppladdning, inga riktiga elevdata och ingen elevlansering. Detta ersätter inte tidigare dataskyddsgrindar.

## Sammanhängande syntetisk lärarserver
Lokal HTTP Basic endast 127.0.0.1, exakt Host och Origin, CSRF för ändringar; inte godkänd fjärr-/elevautentisering. Ingen CORS, inget publikt API eller tunnel. Statistik sparar enbart aggregat för kända kataloglektioner, okänt ämne när underlag saknas, teststeg, tider och antal. Bild och text i RAM under anrop/granskning; webbläsaren visar testresultat utan persistent historik. Detta är inte bevis om OS-swap, oMLX-cache/loggar, webbläsarminne eller GDPR. Privat markör innehåller ingen begäran; ingen återspelning av kön. Endast syntetiska testdata tills skolans beslut och dataskyddskontroller genomförts.

## Ny överordnad åtkomst- och säkerhetskravspecifikation
Se [ACCESS-SECURITY.md](ACCESS-SECURITY.md). Den kompletterar detta historiska bild-/dataskyddsunderlag och skiljer testkomponenter från verifierad elevdrift. Ingen ny extern behandling eller ändrat källgodkännande.
