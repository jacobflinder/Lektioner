# Källkarta – Vågor och interferens

## Underlag

- Boken `Lärobok/Gy25 Kap2.pdf`, s. 104–108 (exempel 2.8 och 2.9, uppgift 244–247, sammanfattningen). Uppgifterna 244–247 har kontrollerats på s. 106–107.
- Lärarens lektionsunderlag `Original-PDF/Na22 Kap2/241024 Interferens Na22.pdf` och transkription `Transkriptioner/231025 Interferens Fy2 2308.txt`.
- Lärarens nya Keynote `Interferens_lektion.key` (NaTe24), 34 bilder. Bildföljden granskad via presentationens inbäddade förhandsvisningsbilder.
- Befintliga PhET-länken till vågtanken och originalets video `https://youtu.be/4pYmaAFEXf0`.

## Spårning till lektionen

| Bild | Källa och metod | Genomförande |
|---|---|---|
| 1 | Keynote bild 1–2 och Huygens princip från föregående lektion | Startfråga om en stilla boj, klickbar återblick och mål. |
| 2 | Keynote bild 4–8, 25 | Utslag med tecken. Ställ in i fas, motfas och olika amplituder, följ en punkt i tiden och klicka fram summan. |
| 3 | Keynote bild 9–12 | Extra gångtid, period och fullständig härledning av fasförskjutningen. Tidsgrafer för halv och hel våglängds fördröjning. |
| 4–5 | Keynote bild 13–24 | Punkt A (6,0 och 8,0 cm) och punkt B (6,0 och 7,0 cm), våglängd 2,0 cm. En skalenlig kopia av den längre vägen vrids runt observationspunkten. Överskottet markeras som Δs i samma figur vid lösningen. |
| 6 | Keynote bild 3, 27 och originalets vågtank, nodlinjer | Beräknade cirkulära vågfronter, hyperboliska linjer och centralmaximum för samfasiga källor. Våglängd och tid kan varieras. |
| 7 | Keynote bild 28 och boken s. 108 | Max- och minvillkor med klickbar motivering. Vid motfas byter villkoren plats. |
| 8 | Keynote bild 25–27 | Nod kontra tillfällig nollpassage, två jämförbara tidsgrafer och klickbara summakurvor. |
| 9 | Bokens exempel 2.8 | Två öppningar, centralmaximum och första nod. Vägskillnad och våglängd räknas vid figuren. |
| 10 | Bokens exempel 2.9 och originalets beräkningsmetod | Eget exempel med Pythagoras sats för båda vägarna, första maximum och ljudets frekvens. Givna mått intill figuren. |
| 11 | Originalets demonstration och film | Befintlig PhET-vågtank och lärarens genomgång. |
| 12 | Keynote bild 29–32 | Eget arbete med C, ändrad våglängd i A, och en felaktig slutsats om fasen. Klickbar återkoppling. |
| 13–14 | Originalets Socrative samt bokens verifierade uppgifter | Bokens uppgift 244–247 och Socrative Fy2 205. Samma mål i början och slutet med uppgift per mål. |

## Metodbeslut

- Bevarat: originalets vågtank, superposition, vägskillnad, nodlinjer, maximumlinje, Socrative och tänketid. Bokens uppgifter 244–247 och planeringen är oförändrade.
- Förbättrat med Keynote: verkligt jämförda vägsträckor och Δs, tidsfördröjning, fasförskjutning i radianer, skillnaden mellan en nod och en tillfällig nollpassage samt successivt öppnade lösningar. Den lokala tankmodellen antar lika stora bidrag och samma frekvens; linjerna beräknas som konstant belopp av skillnaden mellan avstånden till två brännpunkter. Kurvornas matematiska form används endast i modellen, elevmetoden är fortfarande att jämföra vägskillnader.
- Exempel 2.9 används som metodförebild med egna tal så att eleverna kan arbeta med bokens uppgifter självständigt. Inga quizsvar visas.
- Jafla: 14 bildkopplingar med stöd för superposition, fas och vägskillnad. Manifestet `sources.json` kontrollerar lektionsversionen med hash, beräknad utan launcher-script-taggen. Jaflas kunskapskort och publiceringsgranskning är omgranskade mot den nya lektionsversionen. På GitHub Pages och lokal webbserver kontrolleras hash; vid `file://` visas status om att versionskontroll saknas.

## Överlämning till publicering

Ändrade filer relativt reporoten:

- `fy2/kapitel-2/vagor-och-interferens/index.html` och `KALLKARTA.md`
- `fy2/kapitel-2/qa/browser.cjs` (kontroller för summering, jämförelse av vägar, nodlinjer och fokus)
- `jafla/kapitel-2/data.js`, `support.js`, `support-map.json`, `sources.json`, `launcher.js`, `check-browser.mjs`, `panel.html`, `index.html`, `README.md`, `GRANSKNING.md`
- `jafla/vecka4/panel.js` (gemensam panel: stöd för lokalt filursprung och korrekt bildindex)
- `jafla/kunskap/knowledge.json` och `jafla/kunskap/publication-reviews.json` (kortkälla och granskningsfingeravtryck)

Lokala förkontroller: lektionsstandarden, Jaflas datakontroller, JavaScript-syntax och hashmatchningen mellan lektionen och manifestet. Den gemensamma panelen ändras också; därför är GitHub Actions-workflowen `fy2-kap2-qa.yml` slutkontrollen före publicering. Den kör lektionsstandarden, Jafla-mappningar och hashkontroll, lektions- och fokus-QA i Chromium och WebKit samt Jafla-integration vid flera skärmstorlekar och `file://`.

### Jafla – rättelse efter lokal förhandsvisning

- `jafla/kapitel-2/launcher.js` och `jafla/vecka4/panel.js`: lokal filvisning hanterar meddelanden med opakt ursprung från den redan identifierade föräldern eller iframen. HTTP/HTTPS behåller kontrollen av samma ursprung. Panelen sparar även indexet för den aktiva bilden, så att figurer, frågesökning och bildväxling fungerar.
- `jafla/kapitel-2/panel.html` och `index.html`: korrigerad avslutande apostrof i CSP-direktivet `base-uri`.
- `jafla/kapitel-2/check-browser.mjs`: regressionstest för lokal filvisning, figuråtergivning och frågesökning. Testservern svarar korrekt även vid en saknad fil.
- Hela kapitel 2-paketet godkänt i Chromium: 76 kontroller via lokal webbserver (390, 768 och 1280 px) samt direkt filöppning (1280 px). Kontrollerade samtliga nio lektioner, egen uppgift, sammanfattning, förklaring, skyddade bokbilder och i interferenslektionen även figuråtergivning och frågesökning. Ingen publicering genomförd.
