# Del 9 – Fy1 kapitel 8, elektricitet
Datum 2026-12-07. Huvudärende #426. Avgränsning: ren matematisk typografi enligt lärarbeslut 2026-12-06. Befintliga källgranskade lektioner och källkartor är baslinje; ingen ny original-PDF/filmsökning. Metoder, uttryck, värden, lösningsordning, Socrative, uppgifter, elevaktiviteter och tänketid bevarade. WebKit verifieras i del 22 enligt huvudjournalen.

## Publicerad baslinje
#458 mergad 77034b03: riktad 47845407496, bred 47845407210, live 47862230816 gröna. #461 mergad 671b653482db7f97c7bc736cadb593059b0003e3 efter ny visuell Coulomb-restgranskning: postmerge riktad 47872588353, bred 47872588363, live 47872588405 gröna. Livejobb 146817729682, 12/12 PASS (6 lektioner × 390/1280) efter omkörning av tillfällig HTTP 503 för sjalvtest.js. 

## Restgranskning #462
| Lektion | Granskad/rättad typografi | Faktisk tidigare mobil-/projektorartefakt |
|---|---|---|
| 8.1 Coulombs lag | Startfrågor, givna värden, exponenter, kraft- och laddningsbråk, dynamiska modellvärden, arbetsstöd, självtestets verbala faktorer och N = &#124;Q&#124;/e | 16083577169 |
| 8.2 Elektriska kretsar | N=Q/e, e:s värde, U/R, ρ och Ω·mm²/m, Rₐ, reglageetiketter och arbetsstöd; tre fasta skalor, tidsvärden, självtest | 16083712409 |
| 8.3 Serie/parallell | R₁/R₂, ersättningsresistans, reglage och modellåterkoppling, fyra oförändrade samband i arbetsstöd och fristående U, självtest | 16082364080 |
| 8.4 Effekt | Ems, r/R, effekt- och energimodellens givna värden, 0–45 kJ, tid/enhet, arbetsstöd, frågor och svar; bevarad geometri | 16084750683 |
| 8.5 Elektriska fält | Dynamiska symboler, fält- och kraftpilar, skalor i kN/C och kV/m, belopp, sammansatta enheter, självtestets tecknade insättning och acceleration | 16082978282 |
| 8.6 Potential | Reglage, referensval, 15 tidigare HTML-index i elevtext, tecknade spänningar, fast skala, batteriorientering, självtest | 16083302569 |

Gemensamt: verifierad semantisk konvertering i sex avgränsade lektioner, inte andra kursdelar. Separata lärarstödens befintliga MathML inventerad (41, 32, 48, 76, 13, 74 noder i ovanstående ordning); inga träffar för granskade råa index/enheter eller nästlade token. Faktiska elevbilder, quizåterkoppling, facit, metodstöd, modellgränsfall och fyra vybredder 390/768/1280/1920 testas. Självtestets verkliga två uppgifter, stegvis lösning, begreppsfråga och förklaring testas. Användning av eU och beloppsmetod i befintligt frivilligt självtest/recap i 8.5, i kontrast till huvudlektionens tecknade q-metod, dokumenterad som separat innehållsfråga [#463](https://github.com/jacobflinder/Lektioner/issues/463); ingen metodändring.

### Commit- och testhistorik
- #462 f6686a5: riktad 47873079359 success; visuellt inspekterade sex ovanstående faktiska artefakter. Bred 47873079110 avbruten av senare commits.
- 0e12a5a: fristående storheter, strukturella sammansatta SI-enheter, HTML-index, DOM-audit. Riktad 47875928629 4/6; potentialens minimibredd för en ensam variabel och serie/parallells blockselektor för fyra inline-samband behövde korrigeras. Testerna skiljer nu på full ekvation och enskild variabel utan att minska fontkrav eller antalet samband. 766de26 och 56fb230 rättar detta samt två kvarvarande tids-/skalvärden.
- 280b6a15a586e27a623ea153c5f8b73111ac045c: självtestets exakta verbalbråk, beloppsuttryck, sammansatt enhet i parentesprodukt och faktiska dialogregression. [Riktad QA 47877619472](https://github.com/jacobflinder/Lektioner/actions/runs/47877619472) och [bred QA 47877619310](https://github.com/jacobflinder/Lektioner/actions/runs/47877619310).

### Slutgranskade renderingar vid 280b6a15
Riktad QA 47877619472: 6/6 jobb success. Verifierad faktisk MathML i 607 figuretiketter per bredd (2 428 kontrollerade etikettvisningar totalt). Alla 68 lektionsbilder inspekterade visuellt i mobil- och projektorformat med facit visat, dessutom mobilbilder i startläge och modellgränsfall. Inga nya blockerande överlappningar eller avklippta formler i granskade vyer. Steg, quiz, modellresultat och självtest kontrollerade med faktisk interaktion. Artefaktarkiven innehåller sammanlagt 1 229 PNG-bilder; alla är inte manuellt granskade.

| Lektion | Bilder | Semantiska figuretiketter per bredd | Jobb | Slutartefakt |
|---|---:|---:|---:|---:|
| 8.1 Coulombs lag | 9 | 39 | 146833705623 | 16086825385 |
| 8.2 Elektriska kretsar | 9 | 72 | 146833705519 | 16086880489 |
| 8.3 Serie/parallell | 11 | 108 | 146833705555 | 16086117326 |
| 8.4 Effekt | 11 | 123 | 146833704955 | 16086885148 |
| 8.5 Elektriska fält | 14 | 101 | 146833705890 | 16086013011 |
| 8.6 Potential | 14 | 164 | 146833705641 | 16086765197 |

Bred regression 47877619310: success, jobb 146833703825. JSON för fem lektionssidor exakt oförändrad mot #461; potentialens sju textfält ändrades endast genom semantisk omslutning av 15 HTML-indexuttryck. Modeller: endast renderingskod, inte beräknings- eller tillståndslogik. Självtestets källdata är oförändrade. Separat innehållsfråga #463 kvar.

## Slutstatus
#462 mergad 2026-12-07 som `b9fc1952d926b16cdc3766abd9befdfa6e03dc0c` efter godkänd riktad och bred gren-QA. Git-träd `63700cbb93dc0b537e8ccc2fcf056a608b518e6d` är exakt identiskt i testad head och merge. Live [47881819925](https://github.com/jacobflinder/Lektioner/actions/runs/47881819925) success, jobb 146848284607: 533/533 filer exakt SHA256-match vid första försöket, 189 sidor och 378 webbläsarkontroller, inga layoutvarningar. Full grenregression är verifierad på identiskt git-träd. Riktad postmerge 47881819874 och bred postmerge 47881819840 är extra omkörningar av samma träd. Del 10 #459 hålls separat. Ingen schemalagd kontroll skapad.


### Live per lektion, exakt b9fc1952
| Lektion | Live-URL | 390 px | 1280 px | Navigerbara bilder |
|---|---|---|---|---:|
| 8.1 | [Coulombs lag](https://jacobflinder.github.io/Lektioner/fy1/kapitel-8/coulombs-lag/) | PASS | PASS | 9 |
| 8.2 | [Elektriska kretsar](https://jacobflinder.github.io/Lektioner/fy1/kapitel-8/elektriska-kretsar/) | PASS | PASS | 9 |
| 8.3 | [Serie/parallell](https://jacobflinder.github.io/Lektioner/fy1/kapitel-8/serie-parallell/) | PASS | PASS | 11 |
| 8.4 | [Effekt](https://jacobflinder.github.io/Lektioner/fy1/kapitel-8/effekt/) | PASS | PASS | 11 |
| 8.5 | [Elektriska fält](https://jacobflinder.github.io/Lektioner/fy1/kapitel-8/elektriska-falt/) | PASS | PASS | 14 |
| 8.6 | [Potential](https://jacobflinder.github.io/Lektioner/fy1/kapitel-8/potential/) | PASS | PASS | 14 |

12/12 livekontroller, 68/68 bilder i navigation. Alla sex typografirättade, visuellt granskade, testade, mergade och liveverifierade inom den avgränsade Chromium/Pages-leveransen. WebKit/Safari kvar enligt del 22; separat innehållsfråga #463 är inte rättad som typografi.
