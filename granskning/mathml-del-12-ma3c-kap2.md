# Del 12 – Ma3c kapitel 2, MathML och pedagogiskt fokusläge

Baslinje 23d1ddf7d42a798b7c30a1e145e9361d1c0bb10c. Testad lektionsversion 141661114ad7ea40e36b45ac6154233bfd80eb38. [PR #466](https://github.com/jacobflinder/Lektioner/pull/466). 10 lektioner, 102 bilder, 87 facitcykler per viewport. [QA 47996989731](https://github.com/jacobflinder/Lektioner/actions/runs/47996989731): 80/80 lektionsfall, 816 bildkontroller och 696 facitcykler i Chromium/WebKit vid 390, 768, 1280 och 1920 px. Samtliga åtta riktade matrixjobb och ordinarie kapitelregressioner godkända; full kursregression godkänd (13/13 jobb, samma lektionsversion). Källjournal i sju steg (mathml-del-12-andringar*.json), 273 konverterade ekvationsblock, inlineuttryck, tabeller, SVG-etiketter. Maskinell före/efter-jämförelse av innehåll, struktur, länkar, grafgeometri och lösningsordning på alla bilder och facit. Inga identifierade innehållsbortfall, metod- eller värdeändringar. Inga nya originalkällor sökta enligt beslutad typografiavgränsning.

Visuell granskning: alla 102 mobilbilder i Chromium via artefakt 16139826140 (öppet facit där sådant finns, annars avstängt läge); projektorstickprov från alla tio lektioner i WebKit via 16138759965. Tre för långa likhetskedjor i WebKit 390 rättade genom radbrytning vid likhetstecken utan att ändra uttryck. De tre rättningarna och Socrative-namnet inspekterade i slutversionens WebKit 390-artefakt 16139827792, samtliga godkända. Befintliga native select-etiketter och GeoGebra-inmatningskommandon bevarade som plattformstext respektive kod. Långa bilder kan kräva vertikal scroll som tidigare; fast navigering är oförändrad. Kapitel 2 har separat fokusadapter för självständiga facitrader och omedelbar full synlighet för framklickade grafdelar. Ingen ändring av andra motorers fokusgruppering. Fysisk Spotlight 2 provas separat.

| Lektion | Bilder | Facitcykler | MathML/fokus/före-efter QA | Pages |
|---|---:|---:|---|---|
| andringskvoter | 10 | 8 | 8/8 PASS | Live PASS |
| begreppet-derivata | 9 | 7 | 8/8 PASS | Live PASS |
| numerisk-derivering | 8 | 7 | 8/8 PASS | Live PASS |
| derivatans-definition | 8 | 7 | 8/8 PASS | Live PASS |
| deriveringsregler | 11 | 10 | 8/8 PASS | Live PASS |
| mer-om-polynom | 10 | 9 | 8/8 PASS | Live PASS |
| potensfunktioner | 12 | 10 | 8/8 PASS | Live PASS |
| tangenter-och-derivata | 11 | 9 | 8/8 PASS | Live PASS |
| exponentialfunktioner-och-logaritmer | 13 | 11 | 8/8 PASS | Live PASS |
| tillampningar | 10 | 9 | 8/8 PASS | Live PASS |

## Publicering och livebevis

PR #466 mergad fc042a50e08015c4b9f9115265dc2a0659dd94de. Merge-trädet är identiskt med PR-trädet 0a7ef50e910fb2efeb31129e83405d5b3387150b; efter testad lektionsversion tillkom endast dokumentation och live-byte-QA. [Pages 47998101307](https://github.com/jacobflinder/Lektioner/actions/runs/47998101307) success. [Live 47998102333](https://github.com/jacobflinder/Lektioner/actions/runs/47998102333) success, 15/15 filer byteexakta på försök 3 (10 lektions-HTML, kapitelöversikt, delad lektions-CSS/JS samt fokus-CSS/JS). Full premerge kursregression 47996989731 success. Samtliga tio lektioner publicerade och exakt matchande testad version. [Ordinarie webbplats-QA 47998102366](https://github.com/jacobflinder/Lektioner/actions/runs/47998102366) success: 533/533 filer, 189 lektioner, 378 browserkontroller, noll layoutvarningar. Del 12: 20/20 live navigation i 390 och 1280, 102 lektionsbilder per bredd. Postmerge kurs- och pilotregressioner följs separat. Ingen ny originalgranskning enligt lärarbeslut; fysisk Spotlight 2 provas separat.
