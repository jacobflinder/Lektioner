# Exakta trigonometriska värden VT27

SLUTGRANSKAD PÅ TILLGÄNGLIG KÄLLA – PUBLICERAD I PR 623.

Lektion två den 14 januari 2027. Arbetsgren `draft/ma3c-exakta-varden-vt27`, bas `4d7188dde2e465ffeaae7dcaeb10cbecbacf679b`. Publicering begärd av Jacob och genomförd i PR 623. Se publiceringsbevis nedan.

Grundinstruktionen och överlämningen från lektion ett har lästs. Den befintliga tidigare granskade lektionen används enligt reservregeln vid lokalt saknat original. Ingen ny original- eller bokattest. Boksida 221 och nivåerna 4113–4115, 4116–4118 och 4119 bevaras enligt uppdraget.

| Bild | Ändring | Elevperspektiv A–D |
|---|---|---|
| 1 | Befintlig kort återblick och tre mål kvar | Svaga förkunskaper får återblick. Klassen förutsäger. Starka elever motiverar. Självstudier får kvotdefinitionerna. |
| 2–3 | Klickstyrd kvadrat, diagonal och deltriangel. Ursprunglig Pythagoras och exakta kvoter kvar, stegvis visning | A får synlig konstruktion. B följer geometri och led. C förklarar likbenthet. D kan återställa och repetera. |
| 4–5 | Liksidig triangel med sidan 2, höjd och basdelar. Nytt kongruensbevis. Vinkelval och sidmarkering | A får delsteg. B ser halveringen. C kan öppna beviset. D får textförklaring och återställning. |
| 6 | Befintliga bråkberäkningar bevarade och stegade. Ny härledning med gemensam hypotenusa | A får bråkrepetition i Jafla. B förutsäger förkortningen. C motiverar villkoren. D läser full kedja. |
| 7 | Enstaka cell, rad, kolumn, hela tabellen, återställning och varför. Roterande radie med projektioner | Alla skriver först för hand. A/D kan kontrollera en del. B/C motiverar med figur och division med noll. |
| 8 | Befintlig algebra bevarad. Ny förklaring med multiplikation med 1 och kvadratens definition | A/D får mellanled. B jämför uttryck. C generaliserar till √3. |
| 9 | Samma exempel med hypotenusan 12 cm och 30°. Eleven skriver nästa led före visning | A får stöd. B gör mellanled. C motiverar exakthet. D kan repetera steg. |
| Frivilligt | Minnesstödet ligger kvar efter härledningarna. Utmaning att återskapa tabellen tillagd | Fördjupning utan att ersätta härledningen. |
| Slut | Befintliga mål, individuella kontroll och hela boknivåer kvar | Självständig avstämning och läxa. |

## Jafla

Elva lektionsspecifika begrepp med vanliga varför-frågor och kontrollfrågor. Förkunskapsstödet utökat bildspecifikt. Alla tidigare övningsobjekt, facit och svarsalternativ bevarade. Den gemensamma parsern och diagnostiken är oförändrade.

Lokala, korta reaktioner varierar mellan nickning, lyft och glad rörelse efter återkoppling. Texten uppmuntrar nytt försök eller ber eleven förklara ett korrekt svar. Ingen rangordning eller betyg. Reducerad rörelse stänger av animationerna. Reaktionerna använder befintliga avatarbilder. Synkbyggaren använder en avgränsad adapter för den här lektionens begrepp.

## Genomförda kontroller

Den riktade webbläsarmatrisen passerade 10/10 körningar, Chromium och WebKit vid 320, 390, 768, 1280 och 1920 px, 25 kontroller per körning. Den provar navigation, sidbredd, konstruktionernas steg/återställning, tabellens visningsval, radievärden och att Jafla öppnas. Efter sista tillägget av sidmarkeringar passerade WebKit 320 px igen. Detta är inte fullständig kontroll av alla nya tillstånd.

Syntax, lektionsstandard, sju panelsynkar, katalog, sökning och publiceringens policytester passerade lokalt. Faktisk mobilbild av konstruktionen har inspekterats och etiketter har förstorats. Inga prov på fysisk projektor eller med elever.

## Slutgranskning och avgränsningar

Eleven väljer först operationen som isolerar a i exempelberäkningen. Ett felaktigt val ger en ledtråd och lösningen öppnas efter rätt val. Vinkelvalet 30°/60° markerar nu rätt vinkel och byter sidroller. Varje tabellvärde har en egen geometrisk förklaring med rätt vinkel, sidor och kvot. Ändlägena använder en roterande radie och projektioner. Nya etiketter och beräkningar använder MathML. Den ursprungliga räkneordningen och samtliga äldre uppgifter och facit bevaras.

Jafla behåller gemensamma begrepp och kompletterar med tio unika lokala begrepp med frågor och figurer, samt gemensam förklaring av Pythagoras sats. Svarsåterkopplingen varierar mellan tre korta rörelser. Reducerad rörelse ger stillbild. Ingen ny AI-kortattest.

Chromium och WebKit har provats vid 320/390/768/1280/1920 px. Öppna vyer och alla 15 tabellförklaringar har provats vid 320 och 1280 px i båda motorerna. Jaflas 15 samlade begrepp och ett faktiskt svarsförsök har provats. Se exakta-varden-testprotokoll.md för kontroller och kvarstående begränsningar. Projektor och elever har inte deltagit. Originalfilm och aktuell boksida saknas lokalt, så bokuppgifternas innehåll har inte kunnat attesteras.

Publicerad adress och Pages har verifierats mot samma revision enligt K25. Se även enhetscirkelns överlämning för tidsförslaget och lärarens beslutspunkt.

## Publiceringsbevis

[PR 623](https://github.com/jacobflinder/Lektioner/pull/623) sammanslagen som `c40a8f965a1f6dbad9e16dd10e53025a32d4761f`. Alla 12 PR-körningar passerade på `0c2717b14d4e0c8cba10c48f7a0a9145f63d7222`. [Publicerad Ma3c-kontroll](https://github.com/jacobflinder/Lektioner/actions/runs/51839796606) passerade. HTML, vidareutveckling, Jafla-data och Jafla-paneler matchade revisionen byte för byte över HTTPS. Navigation provades i Chromium och WebKit på båda publicerade adresserna utan JavaScript-fel. Den breda [webbkontrollen](https://github.com/jacobflinder/Lektioner/actions/runs/51839796496) kördes om efter HTTP 429.
