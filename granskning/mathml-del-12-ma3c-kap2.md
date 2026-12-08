# Del 12 – Ma3c kapitel 2, MathML och pedagogiskt fokusläge

Baslinje 23d1ddf7d42a798b7c30a1e145e9361d1c0bb10c. Testad lektionsversion 141661114ad7ea40e36b45ac6154233bfd80eb38. [PR #466](https://github.com/jacobflinder/Lektioner/pull/466). 10 lektioner, 102 bilder, 87 facitcykler per viewport. [QA 47996989731](https://github.com/jacobflinder/Lektioner/actions/runs/47996989731): 80/80 lektionsfall, 816 bildkontroller och 696 facitcykler i Chromium/WebKit vid 390, 768, 1280 och 1920 px. Samtliga åtta riktade matrixjobb och ordinarie kapitelregressioner godkända; full kursregression inväntas före merge. Källjournal i sju steg (mathml-del-12-andringar*.json), 273 konverterade ekvationsblock, inlineuttryck, tabeller, SVG-etiketter. Maskinell före/efter-jämförelse av innehåll, struktur, länkar, grafgeometri och lösningsordning på alla bilder och facit. Inga identifierade innehållsbortfall, metod- eller värdeändringar. Inga nya originalkällor sökta enligt beslutad typografiavgränsning.

Visuell granskning: alla 102 mobilbilder i Chromium via artefakt 16139826140 (öppet facit där sådant finns, annars avstängt läge); projektorstickprov från alla tio lektioner i WebKit via 16138759965. Tre för långa likhetskedjor i WebKit 390 rättade genom radbrytning vid likhetstecken utan att ändra uttryck. De tre rättningarna och Socrative-namnet inspekterade i slutversionens WebKit 390-artefakt 16139827792, samtliga godkända. Befintliga native select-etiketter och GeoGebra-inmatningskommandon bevarade som plattformstext respektive kod. Långa bilder kan kräva vertikal scroll som tidigare; fast navigering är oförändrad. Kapitel 2 har separat fokusadapter för självständiga facitrader och omedelbar full synlighet för framklickade grafdelar. Ingen ändring av andra motorers fokusgruppering. Fysisk Spotlight 2 provas separat.

| Lektion | Bilder | Facitcykler | MathML/fokus/före-efter QA | Pages |
|---|---:|---:|---|---|
| andringskvoter | 10 | 8 | 8/8 PASS | Inväntas |
| begreppet-derivata | 9 | 7 | 8/8 PASS | Inväntas |
| numerisk-derivering | 8 | 7 | 8/8 PASS | Inväntas |
| derivatans-definition | 8 | 7 | 8/8 PASS | Inväntas |
| deriveringsregler | 11 | 10 | 8/8 PASS | Inväntas |
| mer-om-polynom | 10 | 9 | 8/8 PASS | Inväntas |
| potensfunktioner | 12 | 10 | 8/8 PASS | Inväntas |
| tangenter-och-derivata | 11 | 9 | 8/8 PASS | Inväntas |
| exponentialfunktioner-och-logaritmer | 13 | 11 | 8/8 PASS | Inväntas |
| tillampningar | 10 | 9 | 8/8 PASS | Inväntas |

Ingen slutstatus före verifierad publicering. Livekontroll jämför 15 filer exakt (10 lektions-HTML, kapitelöversikt, delad lektions-CSS/JS samt fokus-CSS/JS).
