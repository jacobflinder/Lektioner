# Fy1 vecka 4–5 · Lunas slutgranskning

Granskad PR #636 med utgångspunkt i da0bbe620f950b0795af7726712bad512a052da2. Jämförelsebas 70e3912e25fe144279bd45c160119e61154c1311. Huvudgrenens a7bf21bc3afbd08505333808b6accb739c4ebc8a har förenats med förslaget. Se [Sols protokoll](fy1-v4-v5-20261227.md), [checklistan](gemensam-checklista.md) och [felloggen](FELLOGG.md).

**Publiceringsbeslut återstår hos Jacob.** Ingen sammanfogning till huvudgrenen eller Pages-publicering har gjorts. Vecka 4 innehåller 9.8 och 9.9. Vecka 5 innehåller studiedag och frågestund med valfritt repetitionsstöd.

## Granskningspunkter

| Punkt | Status | Belägg och resultat |
|---|---|---|
| K01 | PASS | Lästa original-PDF:er och fulla transkriptioner för fission, fusion och medicinska metoder, kursgrunden, planeringen och bokfoton s. 370–375 och 376–381. Äldre film har tidigare granskats stickprovsvis enligt KALLKONTROLL. Ingen ny fullständig filmgranskning. |
| K02 | PASS | Massan före minus efter med atommassor och elektronbalans, fissionskedjan, avbildningsmetodernas signaler och dosbegreppen följer förlagorna. Tidigare dokumenterad felaktig uppgift om anrikning har inte återinförts. |
| K03 | PASS | [Separat ämneskontroll av samtliga bokuppgifter](fy1-v4-v5-amneskontroll-20261227.md) och oberoende räknekontroll i [fysiktestet](../.github/qa/fy1-v4-v5-physics.cjs) av massdefekt, generationsmodellen och numeriska bokfall 978, 980, 985, 987, 992–994, 996–998. För 996 används bokens protonfaktor 5 enligt tidigare källkontroll av 9.7. För 997 antas sfär och densitet 1 000 kg/m³. |
| K04 | PASS | Sambandet för massenergi och omräkningsfaktorn presenteras före tillämpning. Härledningen finns separat på 9.8 bild 8 och PET-härledningen på 9.9 bild 6. |
| K05 | PASS | Tre mål på bild 2 och återkoppling till samma mål på sista bilden i båda lektionerna. Tiderna summerar till 70 minuter per lektion. |
| K06 | PASS | Egen förutsägelse före parjämförelse och återkoppling. Bokarbete och självkontroll har avsatt tid. Frågestunden har valfri struktur. |
| K07 | PASS | Svarsalternativ och återkopplingsvägar i modellerna prövade. Självkontroll och skyddad slutbild visar inte facit via Jaflas fördjupning eller fokusläge. |
| K08 | PASS | 9.8 bild 8 har sex lösningsled. Jaflas stöd rättat med massummor, elektronbalans, masskillnad, omräkning och slutvärde. Långa matematikrader delade för läsbarhet. |
| K09 | PASS | MathML för kärnnotation, massor, enheter och steg. Kontrollerat i båda motorerna, även Jaflas steg på mobil. |
| K10 | PASS | Bokfoton 6549 och 6555 visar s. 375 och 381. Alla 14 respektive 11 uppgifter och deras teorihänvisningar finns kvar. Uppgifter som inte hinns med blir läxa. |
| K11 | PASS | Veritasium-klippet och modellerna finns kvar. Mindmap och äldre videolänkar återinförs inte enligt tidigare lärarbeslut. Ingen ny Socrative eller laboration. |
| K12 | PASS | Handprojektion, neutronkedja, kärnmöte, bildmetoder, kollimator och djupdos visas där de behövs. Mål och bokarbete använder läsbar text. |
| K13 | PASS | Kollimatorns stoppade och passerande banor granskade. Jaflas gammakameramodell rättad så att strålar utgår från samma källa och stoppas vid väggen eller når detektorn. |
| K14 | PASS | Massvärden och enheter vid beräkningen. PET-par ger en linje, och doskurvornas målmarkering följer valt djup. |
| K15 | PASS | Stegvis lösning behåller tidigare led. Figur- och modellsteg kan visas efter eget försök och återställas. |
| K16 | PASS | Samtliga tre kedjelägen, båda fusionslägena, tre kärnreaktionssteg, fem bildmetoder och två gånger tre dosval kontrollerade i [modelltestet](../.github/qa/fy1-v4-v5-models.cjs). |
| K17 | PASS | Egna modeller styrs med val, steg och återställning. Inget automatiskt tidsförlopp krävs för förklaringen. Extern film behåller sin egen spelare. |
| K18 | PASS | Fokus av vid start. 20 % vid aktivering, reglage till 40 %, återställning till 20 %. Visningsläge och navigering prövade i båda lektionerna. |
| K19 | PASS | Massled och Jafla-matematik inspekterade i mobil och datorvy. Rader som blev för breda i WebKit delades och kontrollerades på nytt. |
| K20 | PASS | Faktiska före/efter-skärmbilder för samtliga 21 bilder inspekterade i översikter i klassrums- och repetitionsvy vid 390, 768, 1280 och 1920 px i Chromium och WebKit. Ändrade bilder och representativa fokusvyer granskade även i större format. Fysisk projektor och lärarprövning återstår separat. |
| K21 | PASS | [Webbläsartest](../.github/qa/fy1-v4-v5.cjs), [Jafla-test](../.github/qa/fy1-v4-v5-jafla.cjs) och modelltest täcker navigering, knappar, tangentbord, återställning och mobil beröring. Alla 16 begrepp och sju stödsekvenser prövade. |
| K22 | PASS | Käll- och renderingsjämförelse mot basen. 9.8 bild 2, 4, 7–9 och 9.9 bild 1, 4–5, 7–8, 10 ändrade. Övriga bildfält bevarade. Inga nya centrala metoder. |
| K23 | PASS | Jaflas källfingeravtryck, bildkarta och stöddata synkade. 36 källfiler och 98 bildkopplingar kontrollerade. Katalog och publiceringskontroll körda. Ingen ny lärarattest. |
| K24 | PASS | Masssteg, kollimatorgeometri, begreppsfrågor och mobil radlängd loggade och omtestade. Se FELLOGG. |
| K25 | PASS | Huvudgrenens parallella Ma3c-ändringar bevarade. Delade Jafla-filer och fingeravtryck förenade och kontrollerade. PR-kontroller körs på ny revision. Pages-kontroll görs efter separat publiceringsbeslut. |
| K26 | PASS | Denna rapport, Sols bildkarta och felloggen dokumenterar förändringar, tester och kvarstående granskning. |

## Bildvis jämförelse

| Lektion och bild | Bevarat eller förbättrat |
|---|---|
| 9.8 · 1 | Återblick och första egna förutsägelse. |
| 9.8 · 2 | Tre mål, tydlig koppling till bok och slutkontroll. |
| 9.8 · 3 | Neutron, fission och energi med schematisk bild och återkoppling. |
| 9.8 · 4 | Kedjemodell, egna val och jämförelse av två försök. |
| 9.8 · 5 | Moderator, styrstavar och kvarvarande värme. |
| 9.8 · 6 | Veritasium-klipp och solens fusion. |
| 9.8 · 7 | Repulsion och närhet, prövning med reglage. |
| 9.8 · 8 | Atommassor synliga före egen beräkning och klicksteg. Jafla har fullständig räknekedja. |
| 9.8 · 9 | Uppgifter 974–987 och läxa. Startuppgifter och öppningsbart teoristöd. |
| 9.8 · 10 | Tre mål med fördröjd egen avstämning. |
| 9.9 · 1 | Egen schematisk hand och fråga före jämförelsen med CT. |
| 9.9 · 2 | Tre mål och återblick. |
| 9.9 · 3 | Röntgenkälla, dämpning och projektion. |
| 9.9 · 4 | CT med nya vinklar och snittbild. |
| 9.9 · 5 | MR, magnetfält och radiosignaler. |
| 9.9 · 6 | PET, annihilation och två registreringar. |
| 9.9 · 7 | Gammakamera, stoppad respektive passerande foton och dold jämförelse med PET. |
| 9.9 · 8 | Djupdos, tre strålslag och två målområden. |
| 9.9 · 9 | Fem metoder med eget försök och stegvis återkoppling. |
| 9.9 · 10 | Uppgifter 988–998, teoristöd och läxa. |
| 9.9 · 11 | Tre mål med egen avstämning. |
| Vecka 5 | 1 februari studiedag. 3 februari frågestund med tre frivilliga startfrågor, följdfrågor och öppningsbara svar. Inga nya läxor eller bedömningsuppgifter. |

## Kontroll och återstående arbete

Jafla har 7 respektive 9 begrepp. Sökning, hela begreppsfrågor och navigering kontrollerades i båda motorerna vid 390 och 1280 px. Sju stödsekvenser, figurzoom, avatar, egna uppgifter, skydd och återställning kontrollerades. Modell- och layouttesterna kördes i båda motorerna vid 390, 768, 1280 och 1920 px. Se arbetsflödet [Fy1 vecka 4–5](../.github/workflows/fy1-v4-v5-review.yml).

De renderade vyerna har jämförts i webbläsare. Fysisk projektor och elevprövning återstår. Bildkontrollen avser digitala vyer. Fysisk utrustning och faktisk elevrespons är ännu oprövade. Ingen publik Pages-version av dessa rättelser har verifierats. Efter ett separat publiceringsbeslut kontrolleras båda lektionsadresserna, planeringen och Jafla mot den publicerade revisionen.

Den första GitHub-körningen upptäckte en osynkad gemensam Jafla-guide i sju genererade paneler. Kopior och källdigester har därefter synkats. Kontrollera GitHub-körningen för den nya revisionen före publicering.

Fy1-kontrollen och Jaflas publiceringssynk, lokala frågeguide och korpuskontroll passerade på 0681b984. Den äldre fokusregressionen behövde en uppdaterad källbindning för den granskade gammakameramodellen. Källjämförelsen passerar lokalt efter rättelsen. Kontrollera även den nya GitHub-revisionen.
