# Lunas granskning av Ma3c vecka 4–5

Utgångspunkt är PR #635, gren `sol/ma3c-v4-v5-pedagogik`, överlämnad revision `24f4acd56e885375a2355100214ee9b4978d4d2d`. Granskningen avser fyra lektioner och deras Jafla-stöd. Ändringar sparas på samma gren. Publicering och merge är avvaktande enligt lärarens beslut.

## Rättelser

| Område | Fynd | Åtgärd och kontroll |
|---|---|---|
| Sinussatsen, bild 4 | MathML-omvandlingen tog bort mellanrummet i rubrikens 4,0 m. Jaflas jämförelse av rubriker stoppade hjälpen. | Satt explicit MathML med mellanrum i rubriken. Uppdaterade källfingeravtryck och granskning. Kontrollerat bildbyte i Chromium. |
| Tillämpningar, bilder 3–6 | Den nya jämförelsefiguren saknade längden 13 cm vid de båda möjliga sträckorna. | Märkte båda sträckorna och flyttade måttetiketterna efter visuell kontroll. Uppdaterade versionsmanifest och källdigest. |
| Kunskapskatalog | Katalogens källkontroll upptäckte den ändrade MathML-rubriken. | Omgranskade de fyra berörda kortens källfingeravtryck. Katalogkontrollen jämför även rubrikens sammanfogade text. Full katalogkontroll passerar. |
| Webbläsartest | Testet försökte klicka på en lärarknapp i elevvyn och fick timeout. | Öppnar lärarvyn med `?larare=1` och kontrollerar växling åt båda håll. Testar även bildfrågor och lösningssteg. |
| Jafla-synk | Granskning saknades för två testfiler. Startarens och berörda lektionskällors fingeravtryck var inaktuella. | Uppdaterade granskningsposter efter kontroll av ändringarna. Synkkontrollen kördes om utan AI-attester. |

## Didaktisk genomgång

| Lektion | Granskad progression och särskild kontroll |
|---|---|
| Sinussatsen | Bild 1 aktiverar motstående par. Bild 2 skiljer deltrianglarnas hypotenusor från hela triangelns sidpar. Bild 3 bevarar höjdargumentet och den klickbara härledningen. Bild 4 kräver vinkelsumman före insättning, med C = 130° och a ≈ 1,79 m. Bilderna 5–6 minskar stödet. Bild 7 bevarar Socrative 331 och bild 8 bokarbete och kontroll. |
| Sinussatsens två fall | Bilderna 1–2 introducerar vridning kring C. Bilderna 3–5 jämför a med höjden och b samt prövar strålens riktning. Bild 6 behåller sex fall och klickbart bevis. Bild 7 prövar båda vinklarna och återstående vinkelsummor. Bilderna 8–9 bevarar Socrative 332 och egen kontroll. |
| Cosinussatsen | Bilderna 1–2 binder sidan till mellanliggande vinkel. Bilderna 3–4 behåller båda Pythagorasbevisen och tecknet på hjälplängden. Bild 5 visar den räta vinkeln. Bilderna 6–7 skiljer sidberäkning från vinkelberäkning. Bilderna 8–9 bevarar Socrative 333 och bokarbetet. |
| Tillämpningar | Bild 1 skiljer räknarens arcsin från den andra möjliga vinkeln. Bilderna 2–4 följer samma två trianglar med sinussatsen. Bild 5 använder cosinussatsen och pq-formeln. Bild 6 jämför metoderna. Bild 7 prövar metodval. Bilderna 8–9 bevarar bokarbete och självkontroll med andra tal. |

Den svagare eleven får börja med en figur, ett valt sidpar och ett mellanled. Eleven kan sedan följa hela kedjan eller be om en enklare förklaring i Jafla. Fördjupningen ligger i de klickbara bevisen och i jämförelsen av lösningsvägarna. Kontrollera i undervisningen om markeringarna faktiskt hjälper eleverna att förklara sina val.

## Oberoende räknekontroller

- Sinussatsen med 20°, 30° och 4,0 m ger C = 130° och a ≈ 1,79 m.
- För A = 30° och b = 10 är h = 5. Vid a = 4, 5, 7, 10, 12 blir antalet trianglar 0, 1, 2, 1, 1. Vid A = 120° och a = 8, 10, 12 blir det 0, 0, 1.
- Cosinussatsens exempel med sidorna 5 och 7 ger c² = 39, 74, 109 vid 60°, 90°, 120°.
- Huvuduppgiften med 20 cm, 13 cm och 30° ger x = 10√3 ± √69, cirka 25,63 cm och 9,01 cm. Vinklarna v är cirka 50,28° och 129,72°. Motsvarande w är cirka 99,72° och 20,28°.
- Självkontrollen med 12 cm, 8 cm och 30° ger x = 6√3 ± √28 cm. Den använder egna värden.

## K01–K26

| Punkt | Bedömning och belägg |
|---|---|
| K01 | Källorna 240207, 240212, 240213 och 240214 har jämförts via PDF, transkription och tidigare källkarta. Aktuell lärobok och fullständig ny filmgenomgång saknas. Tidigare godkännande för oförändrade bokuppgifter återanvänds enligt lärarbeslutet 11 december. |
| K02 | Metoderna med höjd, stråle, Pythagoras och pq-formel är kvar. Huvuduppgiftens tal följer lärarbeslutet 20, 13 och 30°. |
| K03 | Omräkningar ovan och `qa/v45-regression.cjs` kontrollerar centrala värden och 13 gränsfall. Alla enskilda bokuppgifter har inte räknats om. |
| K04 | Klickbara härledningar vid satserna. Spetsigt och trubbigt cosinusfall behåller var sin kedja. |
| K05 | Tre mål och återkoppling finns i respektive start- och slutbild. Bokarbete knyts till målen. |
| K06 | Förutsägelse, eget försök och parförklaring finns vid val av sidpar, fall och metod. Stödet minskar i tillämpningen. |
| K07 | Facit hålls stängt tills eleven öppnar det. Browserprovet öppnar och stänger återkoppling. Fullständig manuell prövning av varje felsvar återstår. |
| K08 | Regressionen jämför ursprungliga MathML-block och återkopplings-ID. Stegvis visning behåller tidigare led. |
| K09 | MathML bevaras och rubriken med 4,0 m rättades. Figurerna har objektnamn och längder. WebKit-bilder vid 390 och 1280 px har inspekterats i översikt. Måttetiketter i tillämpningens jämförelse har rättats och kontrollerats lokalt. |
| K10 | Bokintervall och nivåer är oförändrade. Minst två hela nivåer och läxa före nästa lektion framgår. Ny kontroll mot aktuell bokupplaga saknas. |
| K11 | Socrative 331, 332 och 333 samt bokarbete bevaras. Tillämpningen får ingen ny Socrative. |
| K12 | Sidpar, höjd, skärningar och vinkeländring har interaktiva stöd. Bok- och Socrative-bilderna behåller sin korta instruktion. |
| K13 | Modellens skärningar prövas mot strålens riktning. Tangering och sammanfallande punkter räknas en gång respektive utesluts när triangeln är degenererad. |
| K14 | De båda tillämpningsfallen använder samma 20 cm, 13 cm och 30°. De nya 13 cm-etiketterna knyter figuren till ekvationen. |
| K15 | Härledningarna öppnas vid sambandet. Stegknapparna visar successivt och kan startas om. |
| K16 | Cosinusmodellen testas vid 60°, 90° och 120°. SSA prövas vid sex förinställningar och numeriska gränsvärden. |
| K17 | Modeller och lösningar är klickstyrda. Återställning och stegning provas i webbläsaren. Ingen automatisk tidsstyrning införs. |
| K18 | Fokusverktyget är befintligt. Kontroll av alla fokusblock och nyöppnade led i båda webbläsarna återstår. |
| K19 | Fullsidiga Chromium-bilder av de fyra lektionerna vid 1280 px har inspekterats i översikt. Jämförelse av bas och ändrad version gjordes på en central bild per lektion. |
| K20 | Lokala Chromium-prov vid 320, 390, 768, 1280 och 1920 px. CI skapar elev-, återkopplings- och klassrumsbilder i Chromium och WebKit. WebKit-bilder vid 390 px i elevvy och 1280 px i klassrumsvy och återkopplingsvy har inspekterats i översikt. Övriga bredder kontrolleras automatiskt. Fysisk projektor och klassrumsprövning återstår. |
| K21 | Browserprovet prövar navigation, återkoppling, klassrumsväxling, modeller, Jafla och bildfrågor. Tangentbords- och beröringsprövning av varje kontroll i WebKit återstår. |
| K22 | Regressionen jämför alla 35 bilders MathML, återkopplings-ID, nivåer och Socrative med basrevisionen. Källkartan finns i de fyra lektionsprotokollen. |
| K23 | `check-source.cjs` och `check-publication.mjs` kontrollerar källfingeravtryck och synk. Jaflas bildfrågor och aktuella källor prövas i browserprovet. Inga AI-attester utfärdas. |
| K24 | Rättelserna ovan dokumenterar fynd och omprov. Ingen färdigmarkering före återstående kontroller. |
| K25 | CI på slutlig PR-revision måste avläsas. Merge och Pages-verifiering avvaktar uttryckligt publiceringsbeslut. |
| K26 | Detta protokoll kompletterar de fyra konstruktionsprotokollen. Lärarens egen klassrumsprövning och faktisk publiceringskontroll återstår. |

Lokalt provades även fokusläge med 20 och 40 procent, återställning, tangentbordsnavigering och stängning av Jafla med Escape i samtliga fyra lektioner. Testet `qa/v45-focus.cjs` körs i CI vid 1280 px.

## Testunderlag

- `node mato1c/kapitel-4/qa/v45-regression.cjs`
- `node jafla/vecka4/check-source.cjs`
- `node jafla/vecka4/check.cjs`
- `node jafla/kunskap/check-publication.mjs 70e3912e25fe144279bd45c160119e61154c1311`
- `QA_BROWSER=chromium QA_WIDTH=390 node mato1c/kapitel-4/qa/v45-browser.cjs` med lokal HTTP-server på port 8123.
- Arbetsflödet `Ma3c kapitel 4 – lektionsstandard hela kapitlet` skapar skärmbilder under `ma3c-chapter-standard/v45-*`.

## Status

Konstruktion och rättelser sparade i utkast. Lokal Chromium-kontroll och synkkontroll har genomförts. Slutlig CI för den senaste etikettjusteringen återstår. WebKit-bilder har inspekterats i översikt enligt K20. Ingen merge eller publicering har genomförts. Vänta med publicering tills Jacob har gett klartecken.
