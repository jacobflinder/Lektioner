# MathML del 10 – Fy1 kapitel 9

Arbetsgren qa/mathml-fy1-kap9-partikelfysik, PR #459. Historik: tidigare kontrollpunkter nedan är ersatta av slutleveransen längst ned.

- 9.1 Standardmodellen: tidigare riktad 47846837977 och full 47846838131 föll på innerText-assertion för semantiska kvarksymboler. Testet kontrollerar nu både partikelrubrik och exakt MathML-mi-sekvens, inte typografiska Unicode-glyfer. Ny CI krävs.
- 9.3 Isotoper och nuklider: inline Z/A/N, energinivåer, tre givna konstanter, energikedja, återkoppling och lärarstöd semantiska; kolmodellens fyra värden och båda nivådiagrammens sex etiketter använder SVG foreignObject med MathML. Befintliga geometrier, val, uppgifter, steg och lösningstid kvar. Befintliga tester behållna med semantiska värdeassertioner och nya SVG-gränstester i fyra bredder. Visuell QA och restinventering återstår.
- 9.2, 9.4–9.9: ej bearbetade i denna ändring. Ingen ny originalgranskning. Safari/WebKit i del 22.

- 9.2 Elektromagnetisk strålning: råa symboler, konstanter, enheter, beräkningsexempel och lärarstöd konverterade. Vågmodellens fyra SVG-etiketter, reglagevärde och båda beräknade värden semantiska, oförändrade skalor och visningsknapp. 923:s befintliga val och återkoppling renderas semantiskt i lokal kod efter gemensamt skal, inte ny aktivitet. Gamla tester har kompletterats med faktiska symbolvärden, SVG-gränser, val före facit och samma beräkningsvärden. Visuell QA, regression och restinventering återstår.

- 9.4 Kärnreaktioner: given massor, A/Z-balans, betasymboler, massdefekt, energiomvandling, elektronmassor, kedja och lärarstöd rättade i genererad elevdata. Dynamiska betaetiketter, alfalabel och bindningsdiagrammets A får MathML; composite msup och A−1-index strukturerade. Befintliga partikel-, geometri-, tänketids- och beräkningstester bevarade och utökade. Riktad/full QA och visuell kontroll återstår.

- 9.5: 32 distinkta beräkningsuttryck konverterade till semantisk MathML (samtliga e()-anrop), även fasta grafetiketter och identifierade inline-uttryck. Testassertioner anpassade till strukturen. Lärarstöd, återstående inline och tärningsmodellens dynamiska etiketter återstår; ej slutgranskad.
- Riktad kapitel-9-workflow kör samtliga åtta befintliga QA-program parallellt med skärmbildsartefakter, utan att ersätta full regression.

- 9.6: identifierade inline-formler, dämpningsmodellens värden, SVG-partikelsymboler, GM-demonstrationens käll- och displayetiketter samt lärarstöd bearbetade. Val → svar → återkoppling kvar. Kvarstående restinventering och renderad QA krävs.

## Kontrollpunkt
- 9.1 och 9.4: riktade befintliga Chromium-program gröna i körning 47888681368 (head 0d8639e, oförändrad lektionskod för dessa i e6313e7).
- 9.3: samma körning underkänd på gammal råtextassertion `fotonenergin för A`. Kravet på frågan bevarat och assertionen ändrad till att kräva A i MathML. Ny testkörning krävs.
- 9.2–9.6: kodarbete sparat, inte slutverifierat. 9.5 och 9.6 har uttryckligen kvar restinventering. 9.7–9.9 ej bearbetade i denna omgång. Ingen merge eller livepublicering av del 10.

## Slutlig kapitelbearbetning 7 december
- Samtliga nio lektioner kodbearbetade. 9.5 lärarstöd, tärningstabell och diagram, 9.7 dosmodell och tvåorgansexempel, 9.8 reaktionsmodell och energikedja, 9.9 PET-etiketter, djupdosmodell och dosåterkoppling. Riktad QA 47892230250 på bdba7ca: 8/8 jobb success, täcker nio lektioner i fyra bredder. Visuella stickprov från artefakter för 9.1–9.9 inklusive beräkningar, nukliddiagram, modeller och reglage. Efter dessa upptäcktes kvarvarande μ/x, I/I₀ i quizprompt och några inline-uttryck i halveringstid/dos/fusion; dessa rättas i denna commit. Ny regression och livekontroll krävs. Native select har textetiketter. Ingen ny originalgranskning eller metodändring avsedd.


## Verifierad publicering 2026-12-07
Testad head `15bfa9da74ee5569bbc671a529491d8f9eeb384a`, merge #459 `d8fd4b4c053472bf600dd0eccd82beb0af0e8d3f`. 40 ändrade filer, ingen ändring av kapitel 9 mellan testad head och merge. Riktad [47894649854](https://github.com/jacobflinder/Lektioner/actions/runs/47894649854) 8/8 success, full [47894649711](https://github.com/jacobflinder/Lektioner/actions/runs/47894649711) success, job 146893930386 (inklusive projektorlayout PASS och 9.1 extra 129 checks). [Pages](https://github.com/jacobflinder/Lektioner/actions/runs/47898765314) success, [live](https://github.com/jacobflinder/Lektioner/actions/runs/47898770137) success: 533 filer matchar, 189 sidor, 378 browserkontroller, 0 layoutvarningar. 18/18 live PASS för kapitel 9 i 390/1280 px, 102 lektionsbilder. Postmerge riktad 47898770220 7/8 success, 1 pågående vid dokumentation; full postmerge 47898770709 pågående vid dokumentation.

| Lektion | Rättningar och bevarad funktion | Slutartefakt (visuellt inspekterad) | QA / live |
|---|---|---|---|
| 9.1 Standardmodellen | Partikelsymboler, laddningsbråk, dynamisk kvarkfigur, energienheter och lärarstöd; övningar och facit bevarade | 16094171725 | PASS / 2/2 |
| 9.2 Elektromagnetisk strålning | Våglängd, frekvens, fotonenergi, diagram/reglage, beräkningskedja 923 och valåterkoppling | 16094660549 | PASS / 2/2 |
| 9.3 Isotoper och nuklider | Z/A/N, energinivåer, konstanter, isotopmodell, gammaberäkning och återkoppling | 16092169232 | PASS / 2/2 |
| 9.4 Kärnreaktioner | Reaktionsbalans, betaetiketter, massdefekt, energiomvandling, full deuterium- och urankedja | 16092582928 | PASS / 2/2 |
| 9.5 Aktivitet och halveringstid | Äkta MathML för e()-uttryck, tabell, diagram, dynamiska tärningsvärden och lärarstöd; Socrative och sex lösningsled bevarade | 16092369277 | PASS / 2/2 |
| 9.6 Strålning möter materia | Dämpningsmodell, grafens sju numeriska tickar, GM-demonstrationens dynamiska mätvärden, återkoppling | 16093551499 | PASS / 2/2 |
| 9.7 Stråldoser | Dosformler, tvåorgansexempel, stapelvärden, dynamiska dosvärden, modellåterkoppling | 16093912758 | PASS / 2/2 |
| 9.8 Fusion och fission | Kärnreaktionsmodell, nuklidsymboler och sexstegs massdefektberäkning | 16093009130 | PASS / 2/2 |
| 9.9 Medicinska metoder | PET-symbolik, fem bildmetoder, djupdosdiagram, dosåterkoppling | 16093009130 | PASS / 2/2 |

Projektorartefakt 16093264404 (fyra bredder, nio modellvyer), 1920-bilder inspekterade. Native select/ARIA har textetiketter som tekniskt nödvändig kontrolltext. Ingen ny fysisk metod, originalgranskning eller nytt stoff avsett; tidigare lektionsdata och källkartor är baslinje enligt lärarbeslut 2026-12-06. Safari/WebKit återstår i del 22, ingen separat schemaläggning eller del 11 påbörjad.
