# Jafla för vecka 4

Arbetsgren `codex/jafla-vecka4`. Bas: `592c6edd5fe49d9514fe96787304dff863ef68f9`.

Tio befintliga lektioner, 98 lektionsbilder, 53 träningsområden. Kombinatorik och sannolikhetslära används vid två pass. Inget Ma4-pass är registrerat vecka 4. Stödet visas som **Jafla** under den ordinarie lektionen: 1.0 förklarar och 1.5 ger egen svarsträning. Ordinarie genomgång, bokarbete, mål, läxa och Socrative bevaras. Start: `start.html`.

| Kurs | Lektioner |
|---|---|
| Fy1 | Fusion och fission; Medicinska metoder |
| Fy2 | Växelström; Elektromagnetiska vågor |
| Ma3c | Sinussatsen; Sinussatsens två fall; Cosinussatsen |
| Ma5 | Permutationer; Kombinationer; Kombinatorik och sannolikhetslära |

## Underlag och avgränsning

`sources.json` binder 26 offentliga lektions- och renderingsfiler till basens Git-blobbar och SHA-256. `support-map.json` redovisar varje bild, förklaringens fokus, begreppsmodell, övningsområde och skyddad kontroll. `support.js` innehåller 47 återanvända begreppsmodeller och uttryckliga bildförklaringar. Webbversionerna är lästa. PDF, originalfilm och aktuell bok är **inte nygranskade** för detta tillägg. Det är ingen ny fullständig originalattest av de äldre lektionerna.

Alla nya uppgifter är kompletterande, metodtrogna exempel med egna värden. Inga bok-/Socrative-/slutkontrollsvar har kopierats. Alla sista bilder samt Socrative-bilder har bara sammanfattning och förkunskapsstöd. Där bokarbete och slutkontroll delar bild gäller samma skydd för hela bilden.

## Funktion

- Åtta hjälplägen, stegvis förklaring och kumulativa lösningsled.
- Egen inmatning med MathML-förhandsvisning, exakta bråk, rötter, potenser och tvåvinkelsvar. Fakultetsuttryck utökas med en separat begränsad rationell BigInt-parser. Ingen `eval` eller extern algebra-/AI-tjänst.
- Fakultetsargument: heltal 0–100; högst 120 tecken, 80 token och 16 parentesnivåer. Reducerade resultat måste också rymmas inom den frysta grundmotorns gränser. Okänd syntax bedöms inte som ett felaktigt ämnessvar. Ingen generell symbolalgebra eller automatisk bedömning av fritextmotiveringar.
- Relevanta mellanledskontroller; riktad, försiktigt formulerad återkoppling för kända felsvar. En enda fråga undersöks åt gången; diagnostiken kan lämnas med ursprungssvaret kvar. Täckningen av möjliga felsätt är begränsad, inte en allmän diagnos av elevens tänkande.
- Nytt eget försök efter stöd. Tidigare visad identisk uppgift märks som repetition, inte som en ny oberoende kunskapsmätning. Ingen elevprofil eller påstådd behärskning från ett svar.
- Ämnesfigurer för bland annat höjd, sidroller, två triangelfall, sinusspänning och våglängd. Geometrin räknas från uppgiftens värden. Lektionsfiguren kopieras från synlig SVG, även ur lokal inbäddad demo, med dess bakgrund. Figurer kan förstoras. Canvas, externa iframes och animationers alla mellanlägen kopieras inte som nya figurer.
- Samma gemensamma fokusmotor som lektionerna. En synlig kontroll i Jafla styr den inbäddade motorn och dess övningar; inaktiva block är normalt 20 %. Befintliga vecka 2-/3-komponenter ändras inte.
- Exakt kontroll av lektionsversion vid laddning. Ändras en bunden HTML/JS-källa stoppas den gamla hjälpen tills dess koppling granskats. Detta är en versionskontroll, ingen automatisk ämnesgranskning eller AI-attest. Ren lokal HTTP på nätverket fungerar utan krav på SubtleCrypto.

## Körning och verifiering

Från reporoten: `python3 -m http.server 8874 --bind 127.0.0.1`. Öppna `http://127.0.0.1:8874/jafla/vecka4/start.html`.

```
node jafla/vecka4/check.cjs
node jafla/vecka4/check-source.cjs
node jafla/vecka4/check-lesson-structure.mjs
node jafla/vecka4/check-integrated.mjs
node jafla/vecka4/check-browser.mjs
node jafla/vecka4/check-ht-source.mjs
node jafla/vecka4/check-layout.mjs
node jafla/vecka4/check-state.mjs
node jafla/vecka4/check-geometry.mjs
node jafla/vecka4/check-view-modes.mjs
node jafla/vecka4/check-projector.mjs
```

Webbläsarprov använder Playwright 1.56.1, Chromium som standard och `ENGINE=webkit` för WebKit. `.github/workflows/jafla-vecka4.yml` återskapar proven. Lokalt på Mac användes installerad Chrome och Playwrights WebKit. Se `GRANSKNING.md` för vad som faktiskt kontrollerats och kvarstår.

Läraren beställde publicering 2026-12-17. Actions och Pages kontrolleras för publiceringsrevisionen före slutrapport. Ingen klassrumsprövning, ny originalattest eller ändring av den separata Jafla 2.0-servern ingår.


## Höstlektioner fram till höstlovet 2026

Jafla öppnas nu från alla 59 planerade lektioner i HT-sträckan: 51 sidor använder den källbundna livepanelen och Fy2 kapitel 2 behåller sina redan granskade kursstöd. Hjälpen följer den aktiva bilden och skickar dess synliga text, MathML och figur till panelen. Eleven skriver först ett eget försök; därefter visas beräkningsraderna en i taget med deras MathML. Figuren uppdateras när den synliga bilden ändras. På Ma3c, Ma4 och Fy1 finns dessutom en särskild startfråga med klickbar återblick till föregående lektion. Fem Fy2 kapitel 1-sidor behåller sina befintliga startfrågor och återblickar.


## HT-lektioner efter höstlovet fram till jullovet 2026

- 43 planerade webblektioner är anslutna: Ma3c 16, Ma4 9, Fy1 10 och Fy2 8. Extra tid, prov och veckokoll räknas inte som nya webblektioner; den planerade Fy1-laborationen ligger kvar som separat laborationsunderlag.
- Varje sida får en startfråga med återblick till föregående undervisningsmoment. Befintliga lektionsbilder, mål, aktiviteter och bokuppgifter behålls.
- Jafla hämtar synlig lektionsmatematik och figur från aktiv bild och kräver ett eget försök före stegvis stöd. Förklaringsstegen skiljer nu på derivata, integraler, komplexa tal, elektriska potentialer och fält, magnetiska fält, vågor och kärnfysik.
- Manifestet låser källversionen för alla 94 HT-rutter som använder den nya källbundna hjälpen. `check-ht-source.mjs` kör varje rutt i mobil- och desktopbredd; respektive ämnesarbetsflöde kör lektionsspecifika regressioner.
- Tillägget är en metod- och stödintegration. Det gör inte anspråk på en ny fullständig original-/bok-/klassrumsattest för samtliga 43 befintliga sidor.


För lektionerna efter höstlovet laddas startbrygga och Jafla via den gemensamma fokusmotorn på en uttrycklig lista med 43 rutter. Därmed ligger sidornas befintliga HTML orörd; Jafla-manifestet verifierar varje sådan HTML-fil med dess Git-blob och verifierar övriga skript med SHA-256. QA:n väntar tills de dynamiskt anslutna kontrollerna har startat.
