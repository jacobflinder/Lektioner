# Jafla v10–12 – påskpaketet

Status: integrerat utkast på PR #536; inte slutattesterat eller publicerat.

## Omfattning och upplägg

| Kurs | Lektioner | Bilder | Fasta frågor | Arbetsbilder med eget exempel |
|---|---:|---:|---:|---:|
| Ma4 | 8 | 80 | 88 | 8 |
| Ma5 | 8 | 73 | 81 | 8 |
| Fy2 | 3 | 34 | 38 | 4 |
| **Totalt** | **19** | **187** | **207** | **20** |

Varje ordinarie lektionsbild har en bildbunden fråga och tre steg. De 20 bilderna för bok-/NOKflex-arbete eller motsvarande har dessutom en egen talvariant med en fullständig stegvis lösning. Uppgifterna använder egna värden; de återger inte bokfacit eller bedömningsuppgifter. De fria frågorna finns kvar och kopplas till elevens aktuella lektionsinnehåll. Jafla visar den aktuella lektionsbildens figur när stödet öppnas.

Socrative- och självkontrollbilderna är skyddade. Deras författade stöd kräver ett eget försök innan stegen visas. Jafla innehåller inte faktiska Socrative-, Veckokoll- eller slutkontrollssvar.

## Versions- och kunskapssynk

Jafla följer samma lokala panel, bildkoppling, fria frågeläge, fokusfunktion och stegvisa visning som det befintliga v2–v4-upplägget. De nya frågorna kopplas till lektionsbild via exakt titel, ordning och bildantal. Samtliga 34 livekopplade lektionsvägar har dessutom en SHA-256-bindning till lektionens HTML och direktladdade JavaScriptfiler. Om en källfil ändras stoppas den gamla hjälpen tills bindningen har granskats och uppdaterats.

Avatarens tre befintliga uttryck ingår också i lägeskontrollen: grundläge vid ny bild, förklarande uttryck vid innehållsstöd och uppgiftsläge vid eget försök, självtest och utmaning. Webbläsartesterna kontrollerar både rätt posefil och att bilden faktiskt har laddats. Lektionsanimationer och interaktiva originalfigurer ska dessutom granskas i själva lektionen; Jaflas figurkopia är en lägesbild och ersätter inte originalets animation.

Ma4/Ma5-korten och omgranskningen av Fy2-korten är versionsbundna i `jafla/kunskap/publication-reviews.json`. Inga AI-godkännanden har ändrats. Katalogbyggaren och publiceringskontrollen passerar med noll ändrade godkända kort.

## Kontroller

- `check-pask-data.mjs`: PASS – 19 lektioner, 187 bildkopplingar, 207 frågor, 621 steg, egna arbetsuppgifter och skyddade kontrollbilder.
- `build-live-source-versions.mjs --check`: PASS – 34 livekopplade lektioner, 163 hashbundna HTML-/JavaScriptfiler.
- Jaflas aritmetik- och källkontroller: PASS – tidigare 98 explicita bildkopplingar och frysta äldre källor bevarade.
- Kunskapskatalog, sök-, publicerings- och synkkontroller: PASS.
- Avatar-/pose- och ändrad-källa-kontroller är tillagda i Chromium/WebKit-matrisen för alla åtta lägen i den responsiva basmatrisen samt grundläge, innehållsstöd och källförändring på alla 34 livekopplade lektionsvägar, där de 19 påsklektionerna ingår; exakt PR-körning återstår.
- Chromium/WebKit-körningar för livebilder, fria frågor, avatarposer och ändrad-källa-stopp: inväntar CI på exakt PR-revision. Playwright-paketet finns lokalt, men ingen körbar Chromium-installation finns i exekveringsmiljön.
- Detta tillägg är inte en ny fullständig original-/bokattest av alla 19 lektioner. Kursvisa källkartor och de öppna gränserna i `vecka10-12-ma4.md`, `vecka10-12-ma5.md` och `vecka10-12-fy2.md` gäller fortfarande.

## Grind före färdigstatus

Kör den fullständiga Jafla-matrisen i Chromium och WebKit på aktuell PR-revision. Inspektera faktiska vyer, bildkopior, lösningssteg, fri frågekoppling, skyddade bilder och mobil-/projektorbredd. Avstäm samtidigt alla öppna K01–K26-, käll- och uppgiftskontroller i de tre kursgranskningarna. Uppdatera denna status först efter verifierade resultat.
