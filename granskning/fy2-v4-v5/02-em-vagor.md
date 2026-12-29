# EM-vågor · Sols arbetsprotokoll

Bas: fba4006f810f0d762603c929c3b4d96f8f5c4802.

| Bilder | Bevarat | Förbättrat |
|---|---|---|
| 1–3 | Start, pennan, intensitet och eget exempel | Mottagarytor och modellvillkor |
| 4 | Våglängd, hastighet, frekvens, spektrum | Fasta mätpunkter och separat öppning av spektrum |
| 5–6 | Huygens, Maxwell, ficklampor, polarisation | Två kontrollerade steg i Huygensfront; intensitet skiljs från fältamplitud |
| 7–10 | 401–409, SOC-38419669, frekvensberäkningar | Begreppskontroll för medium och valbar fördjupning |

70 min: 5 start, 25 genomgång och modeller, 20 bok, 10 par, 10 uppföljning. Vid halvintensitetssvar: rita area för dubbelt r och räkna areafaktor; låt eleven förutsäga igen. n=2 ger v=c/2, λ=λ₀/2 och oförändrad f. 400 nm ≈750 THz, 750 nm≈400 THz. Polarisation relativt efter första filtret: 100/50/0 %. Syntax passerad. Faktisk visuell kontroll och nytt original-/bokunderlag kvar; ingen slutattest. K01–K26/J15 behöver kompletteras.

## Kontrollmatris – interim, 2026-12-28

Arbetsinnehållets verifierbara revision: [371dd28](https://github.com/jacobflinder/Lektioner/commit/371dd28d0c41501727170d7d527fa199fa041497). [Testkörningar](https://github.com/jacobflinder/Lektioner/actions?query=branch%3Asol%2Ffy2-v4-v5-20261228). De preliminära beläggen är inte PASS för hela kontrollpunkten. Inget överlämningsbeslut.

| Kontroll | Status | Bild/belägg och återstående omprov |
|---|---|---|
| K01 | PASS (tidigare originalkontroll) | Original-PDF 240124 4 Elektromagnetiska vågor NaTe21, s. 1–2: film, mindmap, 401–402, SOC-38419669, 401–409, s. 217–222, nästa 410–420. Äldre källkarta använd; ingen ny full filmattest. |
| K02 | EJ KONTROLLERAD | Kända metoder och exempel bevarade; fullständig oberoende originaljämförelse återstår. |
| K03 | EJ KONTROLLERAD | Utvalda kontrollvärden omräknade; samtliga modell- och elevfall återstår. Dubbel radie→1/4, tredubbel→1/9; n=2→v/c=λ/λ₀=0,5, f/f₀=1. 0°,45°,90°→100 %, 50 %, 0 % relativt första filtret. 400/750 nm→750/400 THz; 1 km/1 µm/1 pm→0,3 MHz/300 THz/300 EHz; 600 nm→500 THz; 36/4→9 W/m². |
| K04 | EJ KONTROLLERAD | Härledningskedjan bevarad och didaktiska mellanled kompletterade; fullständig käll- och renderingskontroll återstår. |
| K05 | PASS (mål–slutkontroll) | Tre mål och motsvarande individuella avslutsfrågor har jämförts i aktuell HTML; se ny kontroll nedan. |
| K06 | EJ KONTROLLERAD | Förutsägelse, eget papper, par och separat utmaning planerade; kontrollera alla återkopplingsvägar. |
| K07 | EJ KONTROLLERAD | Avslöjandesteg reviderade; full före/efter- och tangentbordsprovning kvar. |
| K08 | EJ KONTROLLERAD | Befintliga lösningsled bevarade; hela renderade kedjor ännu ej inspekterade. |
| K09 | EJ KONTROLLERAD | MathML kontrollerat via tidigare CI, ny revision kräver omprov. |
| K10 | PASS med avgränsning | Befintliga källkontrollerade bokintervall bevarade enligt lärarbeslut 2026-12-29. Enskilda nummer utan belägg har inte tilldelats nya mål; räknestugor och veckorytm oförändrade. Ingen ny attest av enskilda bokuppgifter. |
| K11 | EJ KONTROLLERAD | Originalaktiviteter och koder kartlagda; fysisk demo/extern uppspelning kvar. |
| K12 | EJ KONTROLLERAD | Se bildkartan; samtliga icke ändrade bilders visuella behov ej separat attesterade. 3 areafaktor; 4 två fasta punkter; 5 Huygenssteg; 6 filter; 7–8 räkneled; 10 utcheckning. Bild 1–10 projektorinspekterade översiktligt i artefakt 18045783180 på bfcdbe3. Bild 10 höjdfynd rättat, utmaning flyttad till bild 9. |
| K13 | EJ KONTROLLERAD | Utvalda figurer och modellvillkor bearbetade; samtliga geometrier och lägen återstår. |
| K14 | EJ KONTROLLERAD | Figurkopplingar reviderade; hela matrisen och Jaflas samtidiga läge återstår. |
| K15 | EJ KONTROLLERAD | Successiva steg införda enligt bildkarta; kontroll av dold information och bevarade tidigare led kvar. |
| K16 | EJ KONTROLLERAD | Värden och grafik uppdateras i modeller; ändlägen, kombinationer och UI måste återtestas. |
| K17 | EJ KONTROLLERAD | Befintliga kontroller och reset bevarade; paus/steg/reducerad rörelse kvar. |
| K18 | EJ KONTROLLERAD | Fokustestet behåller historiska källor och jämför aktuell arbetsrevision; fullständig omkörning krävs. |
| K19 | EJ KONTROLLERAD | Faktisk ny renderingsmatris kvar. 3 areafaktor; 4 två fasta punkter; 5 Huygenssteg; 6 filter; 7–8 räkneled; 10 utcheckning. Bild 1–10 projektorinspekterade översiktligt i artefakt 18045783180 på bfcdbe3. Bild 10 höjdfynd rättat, utmaning flyttad till bild 9. |
| K20 | BLOCKERAD | Full visuell genomgång på exakt slutrevision ej genomförd. Tidigare testbilder är inte slutbevis. |
| K21 | EJ KONTROLLERAD | Tangentbord, beröring, länkar, omstart och Jafla i alla kontexter kvar. |
| K22 | EJ KONTROLLERAD | Källkartan ovan visar berörda bilder; full före/efter-jämförelse kvar. |
| K23 | EJ KONTROLLERAD | Källfingeravtryck, kort, live-frågor och påverkansposter synkroniserade; CI och manuell Jafla-matris kvar. |
| K24 | ÅTGÄRD KRÄVS | Fynd dokumenterade i FELLOGG; rättelser sparade, omprov ännu ej färdigt. |
| K25 | EJ KONTROLLERAD | CI på 371dd28 inväntas; publiceringskontroll till Luna efter godkänd överlämning. Kapitel 4 browser brast bild 10 på bfcdbe3; korrigerad i ba376f3. Nytt omprov på 371dd28. |
| K26 | ÅTGÄRD KRÄVS | Interimprotokoll, ej slutattest. Kvarstående kontrollpunkter måste stängas. |

### Jafla 1.5 – status per krav

| Kontroll | Status | Belägg / återstående |
|---|---|---|
| J15-01 | EJ KONTROLLERAD | Original-PDF 240124 4 Elektromagnetiska vågor NaTe21, s. 1–2: film, mindmap, 401–402, SOC-38419669, 401–409, s. 217–222, nästa 410–420. Äldre källkarta använd; ingen ny full filmattest. |
| J15-02 | EJ KONTROLLERAD | Samma standardmetod; oberoende källjämförelse kvar. |
| J15-03 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-04 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-05 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-06 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-07 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-08 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-09 | EJ KONTROLLERAD | Vanligt felsvar finns i protokollet; full felsvarsmatris kvar. |
| J15-10 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-11 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-12 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-13 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-14 | EJ KONTROLLERAD | 3 areafaktor; 4 två fasta punkter; 5 Huygenssteg; 6 filter; 7–8 räkneled; 10 utcheckning. Bild 1–10 projektorinspekterade översiktligt i artefakt 18045783180 på bfcdbe3. Bild 10 höjdfynd rättat, utmaning flyttad till bild 9. |
| J15-15 | EJ KONTROLLERAD | 3 areafaktor; 4 två fasta punkter; 5 Huygenssteg; 6 filter; 7–8 räkneled; 10 utcheckning. Bild 1–10 projektorinspekterade översiktligt i artefakt 18045783180 på bfcdbe3. Bild 10 höjdfynd rättat, utmaning flyttad till bild 9. |
| J15-16 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-17 | EJ KONTROLLERAD | 3 areafaktor; 4 två fasta punkter; 5 Huygenssteg; 6 filter; 7–8 räkneled; 10 utcheckning. Bild 1–10 projektorinspekterade översiktligt i artefakt 18045783180 på bfcdbe3. Bild 10 höjdfynd rättat, utmaning flyttad till bild 9. |
| J15-18 | EJ KONTROLLERAD | 3 areafaktor; 4 två fasta punkter; 5 Huygenssteg; 6 filter; 7–8 räkneled; 10 utcheckning. Bild 1–10 projektorinspekterade översiktligt i artefakt 18045783180 på bfcdbe3. Bild 10 höjdfynd rättat, utmaning flyttad till bild 9. |
| J15-19 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-20 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-21 | EJ KONTROLLERAD | Källfingeravtryck och påverkansposter uppdaterade; synkprov kvar. |
| J15-22 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-23 | EJ KONTROLLERAD | Aktuell Chromium/WebKit-matris ej färdig. |
| J15-24 | EJ KONTROLLERAD | Ingen lärarattest eller merge; återtest och oberoende granskning kvar. |

## Omgranskning 2026-12-29 – lärarbeslut och erhållet belägg

Jacob har uttryckligen godkänt att den tidigare originalkontrollen vid skapande används när en originalfil inte återfinns. K01/K02: originalgrund enligt tidigare källkarta; kontroll av själva nyändringarna och metodbevarande kvarstår. K10: oförändrade, tidigare källkontrollerade bokintervall behålls; inget nytt individuellt uppgiftsnummer antas om belägg saknas. Fysisk utrustning och faktisk klassrumsprövning redovisas separat. Detta är inte en ny original- eller lärarattest.

På 70ec272 passerade [fokusmatrisen](https://github.com/jacobflinder/Lektioner/actions/runs/52294897028) med Chromium/WebKit i 390/768/1280/1920. Projektor- och mobilöversikterna för samtliga bilder och representativa öppnade lägen har inspekterats. Skärmbildsartefakter: [18051720445](https://github.com/jacobflinder/Lektioner/actions/runs/52294897028/artifacts/18051720445), [18051845421](https://github.com/jacobflinder/Lektioner/actions/runs/52294897028/artifacts/18051845421). K18 tekniskt verifierat på den revisionen, K19/K20 nya fynd/omprov nedan. Inte full manuell inspektion av varje enskild kombination.

Bild 3, 4, 5, 6 och 10: modellvärden och geometri syns i testbilderna. Intensitet 25 % vid 2r, medium n=2,5: 0,40/0,40/1, polarisation 50 % vid 45° och 0 % vid 90°. Projektor/mobil granskade översiktligt; inga nya ändringar i EM efter 70ec272.

[Jafla vecka 4](https://github.com/jacobflinder/Lektioner/actions/runs/52294897079) passerade båda motorerna på samma revision, inklusive lokal kontext, elevhjälp och återställning; Jafla öppet på AC/EM i mobil och dator har inspekterats. Ändrade källfingeravtryck kräver ny synk. J15/K23: detta är tekniskt belägg, inte oberoende pedagogisk slutattest. [Samlade testkörningar](https://github.com/jacobflinder/Lektioner/actions?query=branch%3Asol%2Ffy2-v4-v5-20261228). Ingen publicering.

## Kompletterande Sol-omprov 2026-12-29

K05: tre mål matchar bild 10:s fält, spektrum och filter, beräkning 600 nm samt areafaktor/intensitet. K03: kontrollvärden ovan. K18: [omprov 52406449375](https://github.com/jacobflinder/Lektioner/actions/runs/52406449375) grönt för åtta motor-/storlekskonfigurationer (EM:s innehåll oförändrat efter ba376f3). K19/K20: tidigare översikter och representativa öppna lägen inspekterade; kapitel 4-browser på b89fb37 är grön.

K23/J15-21/J15-23: tidigare Jafla-matris och synk gröna enligt ovan, men sista gemensamma mobilrättningen i f8d7df0 och slutligt synk-/browseromprov väntar. Kontrollen av publicerad webb är Lunas uppgift. Full oberoende granskning av alla K/J15-punkter och varje visningskombination har inte attesterats. Ingen merge, ingen ny lärarattest. Fysiska filmer/demonstrationer och bokuppgifter bevaras med lärarens godkännande av tidigare originalkontroll.
