# Del 2 – Fy2 kapitel 3: MathML

Baslinje: befintliga tidigare källgranskade lektioner, enligt uttryckligt lärarbeslut i #426. Ingen ny originalgranskning.

| Lektion | Status |
|---|---|
| elektriska-falt | Inventering av HTML och JS återstår/fortsätt från tidigare statisk lista |
| magnetism | Delrättad på #436, head `c3c9d7372fd5e2f783dceda23f41fa5bb7a6d72f`; QA/visuell kontroll och kvarvarande inline/lärarstöd återstår |
| raknestuga | Inventering av HTML och JS återstår/fortsätt från tidigare statisk lista |
| strom-ger-magnetfalt | Inventering av HTML och JS återstår/fortsätt från tidigare statisk lista |
| spolar-och-solenoider | Inventering av HTML och JS återstår/fortsätt från tidigare statisk lista |
| laddade-partiklar | Inventering av HTML och JS återstår/fortsätt från tidigare statisk lista |
| jordens-magnetfalt | Inventering av HTML och JS återstår/fortsätt från tidigare statisk lista |
| induktion | Inventering av HTML och JS återstår/fortsätt från tidigare statisk lista |
| avslutning-elektromagnetism | #433 mergad, PR-QA godkänd, renderade mobil- och projektorvyer inspekterade, live godkänd |
| raknestuga-kraft-jordfalt | #435 mergad, PR-QA godkänd, renderade mobil- och projektorvyer inspekterade, live godkänd |
| demonstrationer-elektromagnetism | Inventering av HTML och JS återstår/fortsätt från tidigare statisk lista |

#433, head 3d3dd3fa0d40bb9137ffa9f82b7061f07548dd33: växelström/effektivvärde, index, rotuttryck, enheter i löptext, svarsalternativ och återkoppling, fyra modellreglage och dynamiska SVG-etiketter. Oförändrade beräkningar, metoder, uppgifter och elevaktiviteter. Kontrollera QA och skärmdumpar; merga och verifiera live när grönt. Därefter fortsätt övriga tio sidor i del 2. Undersök även dynamiska content.js/lesson.js/interactions.js; antal befintliga MathML-element räcker inte som bevis för korrekt återgivning.

## 2026-12-07 – konkret publicering och ny rättning
- #433 exakt head `fe8737740d52be63c275cbd96b91ae4662aa6995`, PR-QA 47707253224 godkänd. Skärmdumpsartefakt 16012271019 nedladdad och faktiska 390/1920-vyer (inklusive fas, sinus, effektivvärde och sammanfattning) inspekterade. Mergad `20463f985164cd496dfb53fcbb4cf615a6ec5274`.
- #435 exakt head `74bc3b0d87bf6631b2d284865692828435d91d39`, PR-QA 47722273308 godkänd. Artefakt 16018301726 nedladdad; faktiska mobil-/projektorvyer, fälttrianglar, öppnade svar och 90°-modell inspekterade. Mergad `d083ff15fe2f087564ca0c694baa96e3256eeb70`.
- Live 47754263631 för exakt `d083ff15fe2f087564ca0c694baa96e3256eeb70` godkänd: 531 filer, 189 lektioner, 378 browserkontroller, 0 layoutvarningar; båda berörda URL:erna PASS vid 390 och 1280. Artefakt 16031691541. Postmerge för kapitlets interaktioner 47754263943 pågick vid kontroll. WebKit separat återstår i del 22. Inte ny originalgranskning.
- #436 Magnetism: commit `aabe413ca3a2b0e4106cfbd79ba436b775abd606` och citat-/regressionstestfix `c3c9d7372fd5e2f783dceda23f41fa5bb7a6d72f`. Före: Φ₀, cm² och m² som rå text i flödeskort, figurtexter, reglage och repetitionsfrågor. Efter: msub/msup, semantiska enheter och MathML i sex dynamiska etiketter; 14 statiska SVG-etiketter konverterade. Bevarade BA-värden, areageometri, elevaktivitet och reveal. QA utökad för faktiska etiketter, index och exponenter; bevarade numeriska och geometriska kontroller. Ej mergad; invänta PR-QA, inspektera skärmdumpar (särskilt SVG-etiketternas geometri och mobil), kontrollera kvarvarande inline, repetitionsfrågor och lärarstöd innan slutstatus. Fortsätt parallellt med oberoende lektioner (elektriska-falt, raknestuga, strom-ger-magnetfalt m.fl.).
