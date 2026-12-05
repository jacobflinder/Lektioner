# Fy1 kapitel 3 – visa fysik, riktad vidareutveckling (2026-12-05)

## Uppdrag och underlag
Lärarens startpunkt är SI-systemet. Detta är etappen efter kapitel 2 (se separat PR #402). Befintliga webblektioner i kapitel 3 är huvudspåret; inga parallella lektioner. Läst gemensamma AGENTS.md, figur- och interaktionskraven, de sex aktuella lektionsskripten, tillhörande browser-QA och dokumenterade originalkartor [fy1-rorelse-fyra-lektioner-gy25.md](fy1-rorelse-fyra-lektioner-gy25.md) och [fy1-vagn-acceleration-newtons-lagar-gy25.md](fy1-vagn-acceleration-newtons-lagar-gy25.md). Dessa kartor dokumenterar tidigare jämförelser med PDF, film, transkription och bok. Original-PDF/filmer för dessa sex pass var inte direkt åtkomliga i detta arbetspass; nya kompletteringar har därför knutits till identifierade originalmoment och verifierats mot oförändrad webbtext och tidigare kartor. Det är inte en ny fullständig originalkällgranskning.

## Källkarta: bevarat och metodtrogen vidareutveckling
| Lektion | Bild | Åtgärd |
|---|---:|---|
| Hastighet | 2 | Befintlig 3–4–5-figur: tydlig riktning även på förflyttningens streckade pil. Inga svar före elevens beräkning. |
| Hastighet | 3 | Samma A=(5,10) och B=(10,−5), gemensam rutskala före PhET, ingen summa före tänketid. |
| Hastighet | 4 | Tågvagn och person med 15 respektive 5 m/s, välj riktning, visa relativt marken först efter eget försök. Pilar använder samma skala 6 figurenheter per m/s, 20 respektive 10 m/s framåt. |
| Hastighet | 6 | Två telefoner, klappar och mätavstånd d. Phyphox-demonstrationen och härledningen av 2d/Δt bevarade. |
| s–t-graf | 2 | Sensorns fysiska nollpunkt och personens position kopplas till befintlig målgraf med samma s(t), först efter avläsningsförutsägelse. Kontrollerad uppspelning kan pausas, reglaget kan användas stegvis. Återställning och bildbyte stoppar uppspelning. |
| s–t-graf | 4 | Radar och två mätplatser illustrerar befintlig fråga om momentan respektive medelhastighet. |
| Acceleration | 1 | Två föremål vid samma starthöjd, ingen visuell förhandsvisning av utfallet. |
| Acceleration | 4,5 | Före/efter-pilar i gemensam skala för 3→15 m/s och 12→4 m/s. Svarens accelerationer fortfarande dolda. |
| Acceleration | 6 | Fallobjekt och sekundmarkörer på meterskala kopplas till befintlig v–t-graf via s=9,82t²/2 och v=9,82t. Rörelse och markerade grafvärden först efter aktivt val. |
| v–t- och a–t-grafer | 2 | Konkret uppställning för originalets vagn på lutande bana, positiv uppför; v–t-grafen fortfarande i återkopplingen. |
| v–t- och a–t-grafer | 7 | Vagnens läge på rak bana följer samma tidsintervall och förflyttning som de två area-graferna. |
| Hastigheten för en vagn | 4 | Två avläsningspositioner på 0–120 cm-banan följer samma exempeldata som sekantens båda punkter. Visas först när eleverna begär mätpunkterna. |
| Konstant acceleration | 3 | Areans 21 m eller 9 m blir vagnens läge i samma modell; behåller val av v₀ och uträkning. |
| Konstant acceleration | 4 | Stup, startpunkt och teckenkonvention i befintliga fritt-fall-exemplet. |
| Konstant acceleration | 5 | Flygplanets start- och slutläge, givna hastigheter och sträcka i befintliga uppgiften. |

Totalt 16 av 57 befintliga lektionsbilder har fått ny eller förbättrad visuell representation. Ingen ny slide, laboration, Socrative, lösningsmetod eller uppgiftslista. Innehåll som bevaras inkluderar alla sex lektionsmålssatser, startfrågor, beräkningskedjor, Socrative-namn och koder, laborationer, bokuppgifter samt sammanfattnings- och navigeringslänkar. Ingen känd metodkonflikt införs.

## Ämneskontroll och teknisk status
- Genom att exekvera de faktiska lektionsskripten före/efter med begränsad DOM-stubb verifierades 11+10+9+9+8+10=57 bilder. Alla fält utom sidorepresentationerna är exakt lika, med ett undantag: i v–t-lektionens bild 7 infogades en SVG i den befintliga modellens body. Efter borttagning av denna SVG är även body identisk. Inga beräkningssteg eller texter borttagna.
- Oberoende räknefall: tåget 15±5=20/10 m/s; gångposition 0,9 m vid 2 s och 1,0 m vid 7 s; fritt fall 44,19 m och 29,46 m/s efter 3 s, 19,64 m och 19,64 m/s efter 2 s; grafareor 12 m respektive 36 m vid 2 och 4 s; samma sekantpositioner från befintlig exempeldata på 1,2 m-banan; konstant acceleration från 4 respektive 0 m/s ger 21 respektive 9 m efter 3 s.
- JavaScript-syntax verifierad. Befintliga sex browser-QA-sviter utökade med nya figurer, dolda svar, kontroll av geometrin, modellvärden, återställning och skärmbilder i fyra storlekar. Befintliga regressionskontroller kvar; enstaka generiska SVG-lokatorer har riktats mot sina ursprungliga element eftersom det nu finns fler figurer.
- Återstående: aktuell GitHub Actions-körning och faktisk visuell inspektion av renderade lektionsbilder (inklusive klassrumsvy), samt publiceringskontroll. Detta är en arbetsgren, inte slutgodkänd eller publicerad. Kapitel 4 ändras inte i denna PR.

## Rättelse efter testkörning 47529212049
Fem lektionssviter (hastighet, s–t, v–t/a–t, vagnlaborationen och konstant acceleration) passerade alla fyra visningsstorlekar. Accelerationstestet misslyckades eftersom testets check-callback börjar på slutbilden, medan den nya kontrollen av startfiguren inte först navigerade till bild 1. Rättat med go(1); samma synlighetskontroll kvarstår. Accelerationens grafuppdatering använder nu även de explicita ID:na fall-graph-line och fall-graph-point för att inte riskera att träffa andra SVG-element. Båda skripten syntaxkontrollerade. Samma 57 bilder och beräkningar kvarstår. Ny aktuell browser-QA och visuell slutkontroll krävs fortfarande före publicering.

## Slutkontroll av den riktade visuella revisionen
GitHub Actions 47532008878, kodcommit 9b83300e3c77c9f1500da91cc1f0d109e34b90eb, slutförd med success. Alla sex rörelselektioner passerade i 390×844, 768×1024, 1280×800 och 1920×1080 (24 av 24 lektions-/visningsstorlekskombinationer). Artifakt 15937523557 hämtad som ZIP. Visuellt granskat 136 faktiskt renderade PNG-vyer (34 per storlek) i kontaktkartor, inklusive de 16 ändrade lektionsbildernas startlägen och relevanta visade återkopplingslägen. Kontrollerat vektorriktningar, tågets relativa hastigheter, sensorns lägesskala, fallmodellen, sekantens mätpositioner och vagnarnas lägeskoppling till grafareor; ingen blockerande visuell avvikelse identifierad i de granskade vyerna. På mobil kräver långa bilder vertikal scroll. Några små skaletiketter är tätt placerade, särskilt vid högerkanten av lägesskalan, men enhet och värde är utläsbara. Denna riktade revision bygger på de tidigare dokumenterade originalkartorna och bevarad elevtext, metod och lösningskedja; inte en ny fullständig direkt granskning av originalfilmer eller PDF. Ingen ny metod eller ändring av centralt stoff. Publiceringskontroll efter merge återstår.
