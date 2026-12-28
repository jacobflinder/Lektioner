# Växelström · Sols arbetsprotokoll

Bas: fba4006f810f0d762603c929c3b4d96f8f5c4802. Inga publicerings- eller lärarattester.

| Bilder | Bevarat | Förbättrat |
|---|---|---|
| 1–3 | Start, generatorlänkar, Faraday och sinus | Tangent och synkroniserade punkter, vald fas |
| 4–5 | Sinus, resistor, effektivvärde och härledning | Lika värme före kvot, medeleffekt visas efter eget försök |
| 6 | 230 V/50 Hz, 120 V/25 Hz, alla lösningsled | Stegvis graf, topp och period |
| 7–10 | Mindmap, SOC-38259952, 373–379, 170 V | Elevspråk och generatorutcheckning; nästa läsning särskild |

70 min: 5 min start, 25 min genomgång/demo och egna förutsägelser, 20 min bok, 10 min par, 10 min Socrative/återkoppling. Vid felsvar om flöde: jämför två vinklar runt maximum och låt eleven försöka igen. 10 V topp/10 Ω: 10 W topp, 5 W medel, 7,07 V effektivvärde. 230√2 ≈ 325,27 V; 1/50 = 20 ms.

Syntax kontrollerad med node --check. Lokal Chromium saknar verklig binär; CI och visuell granskning kvar. Bokuppgifter per mål, extern uppspelning och originalfilm ej nyverifierade. K01–K26/J15 inte slutattesterade. Arbetsrevision – inte redo för Luna ännu.

## Kontrollmatris – interim, 2026-12-28

Arbetsinnehållets verifierbara revision: [371dd28](https://github.com/jacobflinder/Lektioner/commit/371dd28d0c41501727170d7d527fa199fa041497). [Testkörningar](https://github.com/jacobflinder/Lektioner/actions?query=branch%3Asol%2Ffy2-v4-v5-20261228). De preliminära beläggen är inte PASS för hela kontrollpunkten. Inget överlämningsbeslut.

| Kontroll | Status | Bild/belägg och återstående omprov |
|---|---|---|
| K01 | PASS (tidigare originalkontroll) | Original-PDF 230123 Växelström effektivvärde NaTe20, s. 1: PhET/Fendt, mindmap, SOC-38259952, 373–379, nästa 401–409. Anteckning 374 f ej omtolkad; film och bokuppgifter per mål kvar. |
| K02 | EJ KONTROLLERAD | Kända metoder och exempel bevarade; fullständig oberoende originaljämförelse återstår. |
| K03 | EJ KONTROLLERAD | Utvalda kontrollvärden omräknade; samtliga modell- och elevfall återstår. 10 V/10 Ω: 10 W topp, 5 W medel; 7,07 V effektivvärde. 230√2≈325,27 V; 50 Hz→20 ms; 120/√2≈84,85 V; 25 Hz→40 ms; 170/√2≈120,21 V. |
| K04 | EJ KONTROLLERAD | Härledningskedjan bevarad och didaktiska mellanled kompletterade; fullständig käll- och renderingskontroll återstår. |
| K05 | PASS (mål–slutkontroll) | Tre mål och motsvarande individuella avslutsfrågor har jämförts i aktuell HTML; se ny kontroll nedan. |
| K06 | EJ KONTROLLERAD | Förutsägelse, eget papper, par och separat utmaning planerade; kontrollera alla återkopplingsvägar. |
| K07 | EJ KONTROLLERAD | Avslöjandesteg reviderade; full före/efter- och tangentbordsprovning kvar. |
| K08 | EJ KONTROLLERAD | Befintliga lösningsled bevarade; hela renderade kedjor ännu ej inspekterade. |
| K09 | EJ KONTROLLERAD | MathML kontrollerat via tidigare CI, ny revision kräver omprov. |
| K10 | PASS med avgränsning | Befintliga källkontrollerade bokintervall bevarade enligt lärarbeslut 2026-12-29. Enskilda nummer utan belägg har inte tilldelats nya mål; räknestugor och veckorytm oförändrade. Ingen ny attest av enskilda bokuppgifter. |
| K11 | EJ KONTROLLERAD | Originalaktiviteter och koder kartlagda; fysisk demo/extern uppspelning kvar. |
| K12 | EJ KONTROLLERAD | Se bildkartan; samtliga icke ändrade bilders visuella behov ej separat attesterade. 1–3 generatorns fas/tangent; 4–5 lika värme och kvadrerat värde; 6 tidskurva och led; 10 individuell kontroll. |
| K13 | EJ KONTROLLERAD | Utvalda figurer och modellvillkor bearbetade; samtliga geometrier och lägen återstår. |
| K14 | EJ KONTROLLERAD | Figurkopplingar reviderade; hela matrisen och Jaflas samtidiga läge återstår. |
| K15 | EJ KONTROLLERAD | Successiva steg införda enligt bildkarta; kontroll av dold information och bevarade tidigare led kvar. |
| K16 | EJ KONTROLLERAD | Värden och grafik uppdateras i modeller; ändlägen, kombinationer och UI måste återtestas. |
| K17 | EJ KONTROLLERAD | Befintliga kontroller och reset bevarade; paus/steg/reducerad rörelse kvar. |
| K18 | EJ KONTROLLERAD | Fokustestet behåller historiska källor och jämför aktuell arbetsrevision; fullständig omkörning krävs. |
| K19 | EJ KONTROLLERAD | Faktisk ny renderingsmatris kvar. 1–3 generatorns fas/tangent; 4–5 lika värme och kvadrerat värde; 6 tidskurva och led; 10 individuell kontroll. |
| K20 | BLOCKERAD | Full visuell genomgång på exakt slutrevision ej genomförd. Tidigare testbilder är inte slutbevis. |
| K21 | EJ KONTROLLERAD | Tangentbord, beröring, länkar, omstart och Jafla i alla kontexter kvar. |
| K22 | EJ KONTROLLERAD | Källkartan ovan visar berörda bilder; full före/efter-jämförelse kvar. |
| K23 | EJ KONTROLLERAD | Källfingeravtryck, kort, live-frågor och påverkansposter synkroniserade; CI och manuell Jafla-matris kvar. |
| K24 | ÅTGÄRD KRÄVS | Fynd dokumenterade i FELLOGG; rättelser sparade, omprov ännu ej färdigt. |
| K25 | EJ KONTROLLERAD | CI på 371dd28 inväntas; publiceringskontroll till Luna efter godkänd överlämning. Del22F5 passerade på bfcdbe3; grafetikett korrigerad i ba376f3. Nytt omprov på 371dd28. |
| K26 | ÅTGÄRD KRÄVS | Interimprotokoll, ej slutattest. Kvarstående kontrollpunkter måste stängas. |

### Jafla 1.5 – status per krav

| Kontroll | Status | Belägg / återstående |
|---|---|---|
| J15-01 | EJ KONTROLLERAD | Original-PDF 230123 Växelström effektivvärde NaTe20, s. 1: PhET/Fendt, mindmap, SOC-38259952, 373–379, nästa 401–409. Anteckning 374 f ej omtolkad; film och bokuppgifter per mål kvar. |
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
| J15-14 | EJ KONTROLLERAD | 1–3 generatorns fas/tangent; 4–5 lika värme och kvadrerat värde; 6 tidskurva och led; 10 individuell kontroll. |
| J15-15 | EJ KONTROLLERAD | 1–3 generatorns fas/tangent; 4–5 lika värme och kvadrerat värde; 6 tidskurva och led; 10 individuell kontroll. |
| J15-16 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-17 | EJ KONTROLLERAD | 1–3 generatorns fas/tangent; 4–5 lika värme och kvadrerat värde; 6 tidskurva och led; 10 individuell kontroll. |
| J15-18 | EJ KONTROLLERAD | 1–3 generatorns fas/tangent; 4–5 lika värme och kvadrerat värde; 6 tidskurva och led; 10 individuell kontroll. |
| J15-19 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-20 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-21 | EJ KONTROLLERAD | Källfingeravtryck och påverkansposter uppdaterade; synkprov kvar. |
| J15-22 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-23 | EJ KONTROLLERAD | Aktuell Chromium/WebKit-matris ej färdig. |
| J15-24 | EJ KONTROLLERAD | Ingen lärarattest eller merge; återtest och oberoende granskning kvar. |

## Omgranskning 2026-12-29 – lärarbeslut och erhållet belägg

Jacob har uttryckligen godkänt att den tidigare originalkontrollen vid skapande används när en originalfil inte återfinns. K01/K02: originalgrund enligt tidigare källkarta; kontroll av själva nyändringarna och metodbevarande kvarstår. K10: oförändrade, tidigare källkontrollerade bokintervall behålls; inget nytt individuellt uppgiftsnummer antas om belägg saknas. Fysisk utrustning och faktisk klassrumsprövning redovisas separat. Detta är inte en ny original- eller lärarattest.

På 70ec272 passerade [fokusmatrisen](https://github.com/jacobflinder/Lektioner/actions/runs/52294896922) med Chromium/WebKit i 390/768/1280/1920. Projektor- och mobilöversikterna för samtliga bilder och representativa öppnade lägen har inspekterats. Skärmbildsartefakter: [18051157014](https://github.com/jacobflinder/Lektioner/actions/runs/52294896922/artifacts/18051157014), [18050597374](https://github.com/jacobflinder/Lektioner/actions/runs/52294896922/artifacts/18050597374). K18 tekniskt verifierat på den revisionen, K19/K20 nya fynd/omprov nedan. Inte full manuell inspektion av varje enskild kombination.

Projektor bild 3, 5 och 6: sticky navigationsfält låg över delar av öppnade svar vid scroll. Flyttat till normalt flöde och komprimerat mellanrum på bred duk; bild 6 visar fyra steg i läsordning två kolumner. Nya skärmbilder krävs.

[Jafla vecka 4](https://github.com/jacobflinder/Lektioner/actions/runs/52294897079) passerade båda motorerna på samma revision, inklusive lokal kontext, elevhjälp och återställning; Jafla öppet på AC/EM i mobil och dator har inspekterats. Ändrade källfingeravtryck kräver ny synk. J15/K23: detta är tekniskt belägg, inte oberoende pedagogisk slutattest. [Samlade testkörningar](https://github.com/jacobflinder/Lektioner/actions?query=branch%3Asol%2Ffy2-v4-v5-20261228). Ingen publicering.

## Kompletterande Sol-omprov 2026-12-29

K05: tre mål matchar slutbildens generatorpunkt, 170 V/50 Hz samt värmeförklaring. K03: tal och enheter omräknade enligt ovan. K18: [omprov 52406605031](https://github.com/jacobflinder/Lektioner/actions/runs/52406605031), samtliga åtta motor-/storlekskonfigurationer gröna på 782e18c. K19/K20: öppna fas-/effektlägen och samtliga fyra led på bild 6 inspekterade i [projektorartefakt](https://github.com/jacobflinder/Lektioner/actions/runs/52406605031/artifacts/18098425253) och [mobilartefakt](https://github.com/jacobflinder/Lektioner/actions/runs/52406605031/artifacts/18097750663). Navigeringen täcker inte längre lösningen; längre frivillig härledning får avsiktligt rullas. Fokusartefakterna har inte aktiv Jafla.

K23/J15-21/J15-23: tidigare Jafla-matris och synk gröna enligt ovan, men sista gemensamma mobilrättningen i f8d7df0 och slutligt synk-/browseromprov väntar. Kontrollen av publicerad webb är Lunas uppgift. Full oberoende granskning av alla K/J15-punkter och varje visningskombination har inte attesterats. Ingen merge, ingen ny lärarattest. Fysiska filmer/demonstrationer och bokuppgifter bevaras med lärarens godkännande av tidigare originalkontroll.
