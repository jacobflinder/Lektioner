# Granskning vecka 6–8, före sportlovet

Baslinje: `c1f3fc3abd9aa657877c6e2c868b51c89f13cc5f`. Omfattning: Ma5 lektion 8–14, Fy2 CD-lab och brytningslagen. Fy2 räknestuga, Veckokoll och Andra chansen finns redan i planeringen. Ma3c och Fy1 har repetition/bedömning; Ma4 avslutad. Inga nya bedömningsuppgifter, inga ändrade datum eller arbetsintervall. Källunderlag: tidigare faktiskt dokumenterade källkartor ma5-08, 09, 10, 11–14 och Fy2:s två KALLKARTA.md. De ursprungliga fullständiga filmerna och aktuella NOKflex-uppgiftstexterna kunde inte återöppnas i denna projektchatt. Befintliga exempel, numrerade uppgifter, figurer, modeller och svar bevaras; ingen ny fullständig originalverifiering hävdas. Veckokollens exakta innehåll är ej verifierat; repetitionskort placeras därför endast på räknestugorna.

## Innehållskarta för avsiktliga förändringar

| Lektion | Centralt samband / metod | Plats | Status |
|---|---|---|---|
| Mängder | Delmängder och Pascals rad | exempel-4 | Befintligt kombinatoriskt bevis märkt; modell kvar |
| Mängdoperatorer | PIE två ändliga mängder | begrepp | Allmänt bevis genom räkning av varje element; originalexempel kvar |
| Venndiagram | PIE tre ändliga mängder | exempel-2b | Befintligt exempel utvidgat till allmänt bevis via multiplicitet 1, 2, 3 |
| Delbarhet | Aritmetikens fundamentalsats, sex regler, kvadratrotsgräns | primtal, delbarhetsregler, kvadratrot | Motivation av existens, ärlig avgränsning av entydighetsbevis; fulla elementära regelbevis |
| Gemensamma faktorer | SGD/MGM för positiva heltal | begrepp | Bevis genom primfaktormatchning, ingen alternativ algoritm |
| Kongruens | Fyra lagar, siffersumma, jämn exponent, transitivitet | raknelagar, exempel-3/4/5 | Definition → differens som multipel; befintliga bevis märkta |
| Talsystem | Positionsvärden och kvarvarande värde | baser | Motivering genom platsvärden, ingen alternativ divisionsalgoritm |
| CD-lab | Gitter, vinkel, spårdjup, spårlängd | bild 4–6 | Befintlig modell, egna mätdata, kompletterade härledningar; gemensam mätning bevarad |
| Brytningslagen | vågsamband, brytningsindex, brytningslag | bild 7–8 | Metodtrogen härledning via Huygens geometri och gemensam tid; villkor och normalvinkel |

Startfråga och återblick är sammanförda med befintliga mål; slutmål återges ordagrant. Varje Ma5-mål kopplas till verifierat originalexempel/aktivitet, inte gissat enskilt NOKflex-nummer. Hela arbetsintervallet och 3-av-5-regeln anges; specifik uppgift-till-mål-kartläggning återstår tills uppgiftstexterna finns. Fy2:s Socrative-kod, demos och uppgifter oförändrade. Första och sista målstruktur justerad utan ändrad bildordning. Inget nytt obligatoriskt stoff. Exakta ändringar i vecka06-08-edits.json. Riktade tester samt befintliga regressionsprov krävs; samtliga bilder och öppnade bevis måste inspekteras före publicering. Fysisk klassrumsprövning återstår.

## Andra utkastet – riktade rättningar
- Mängdoperatorernas startfråga har faktisk frågeform. Kongruensens två specialbevis är preciserade till de påståenden de faktiskt bevisar.
- Huygens härledning får geometriskt konsekvent figur: två rätvinkliga trianglar, gemensam hypotenusa, samma tid, vågfronter vinkelräta mot utbredningsriktning. Gränsvinkel härleds efter brytningslagen. CD-labbens ursprungliga slutfrågor flyttade direkt under samma mål; ingen fråga försvunnen.
- Äldre test av brytningslagen förutsatte endast en stilmall; nu verifieras att båda stilmallarna verkligen är laddade. Del 22F1/F2 bevarar historisk föreversion och spelar endast upp den exakta, dokumenterade journalen för de två ändrade lektionerna; alla tidigare jämförelser kvar. Del 22C fortsätter kontrollera alla 73 planeringsrader samt de två nya repetitionsblocken. Nya tester är inte körverifierade än.

## Mobilrättning efter WebKit 390-testet
- Kongruens: räknelagstabellens cellmarginal och textstorlek anpassas på smala skärmar; inga uttryck eller kolumner tas bort.
- Talsystem: utvecklad form i exempel 2 behåller exakt samma MathML och får ordinarie textstorlek på smala skärmar, även i klassrumsläge. Inga dolda överflöden.
- Ny full kontroll krävs på senaste commit.

- Efter första mobilrättningen hittade den fortsatta WebKit-matrisen två ytterligare breda öppnade lösningar. Smala vyer för just kongruens och talsystem använder därför en krympbar enkelkolumn för svar och uträkningar, samt 0,92 rem för blockmatematik. Alla matematikuttryck, mellanled och tecken är ordagrant oförändrade. Inget överflöde döljs.
