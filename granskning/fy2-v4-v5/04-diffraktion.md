# Diffraktion · Sols arbetsprotokoll

Bas: fba4006f810f0d762603c929c3b4d96f8f5c4802.

| Bilder | Bevarat | Förbättrat |
|---|---|---|
| 1–3 | Verklig laserundersökning med två hårstrån | Skiss och kamratkontroll före mätning |
| 4–5 | Babinet, parvis utsläckning, härledning och mättriangel | Gitter/diffraktion och ljus mittpunkt förtydligas |
| 6 | Dagens data, symbolisk tavellösning | Valfritt stöd med tre tomma fält, stegvis kontroll, reset och validering |
| 7–9 | 421–423, Doppler uteslutet, modell, slutkontroll | Andra hårstrået själv, utmaning om skärmavstånd |

70 min: 5 start, 25 demo och gemensam beräkning, 20 egen räkning/bok, 10 par, 10 avslut. Vid 2y som katet: låt eleven markera båda minima och centrum innan nytt försök. Regression: 123 cm, 650 nm och 2,6 cm / 2,0 cm ger cirka 61,5 / 80,0 µm. Inga historiska värden finns förifyllda. Syntax passerad. Browser, K01–K26/J15, original och bokunderlag kvar; ingen slutattest.

## Kontrollmatris – interim, 2026-12-28

Arbetsinnehållets verifierbara revision: [371dd28](https://github.com/jacobflinder/Lektioner/commit/371dd28d0c41501727170d7d527fa199fa041497). [Testkörningar](https://github.com/jacobflinder/Lektioner/actions?query=branch%3Asol%2Ffy2-v4-v5-20261228). De preliminära beläggen är inte PASS för hela kontrollpunkten. Inget överlämningsbeslut.

| Kontroll | Status | Bild/belägg och återstående omprov |
|---|---|---|
| K01 | PASS (tidigare originalkontroll) | Tidigare originalgranskning enligt KALLKARTA.md (240131 Diffraktion NaTe21). Ingen ny PDF tillgänglig vid denna omgång. Modellvärden är inte klassens mätdata. 421–423, Doppler undantaget och ingen Socrative. |
| K02 | EJ KONTROLLERAD | Kända metoder och exempel bevarade; fullständig oberoende originaljämförelse återstår. |
| K03 | EJ KONTROLLERAD | Utvalda kontrollvärden omräknade; samtliga modell- och elevfall återstår. 650 nm, 65 µm, L=123 cm→y≈1,230 cm. Dagens fält tomma. Interna 2y=2,6 cm/2,0 cm vid 123 cm och 650 nm→d≈61,50/79,95 µm. Dubbel L→dubbel y, samma α och d. |
| K04 | EJ KONTROLLERAD | Härledningskedjan bevarad och didaktiska mellanled kompletterade; fullständig käll- och renderingskontroll återstår. |
| K05 | PASS (mål–slutkontroll) | Tre mål och motsvarande individuella avslutsfrågor har jämförts i aktuell HTML; se ny kontroll nedan. |
| K06 | EJ KONTROLLERAD | Förutsägelse, eget papper, par och separat utmaning planerade; kontrollera alla återkopplingsvägar. |
| K07 | EJ KONTROLLERAD | Avslöjandesteg reviderade; full före/efter- och tangentbordsprovning kvar. |
| K08 | EJ KONTROLLERAD | Befintliga lösningsled bevarade; hela renderade kedjor ännu ej inspekterade. |
| K09 | EJ KONTROLLERAD | MathML kontrollerat via tidigare CI, ny revision kräver omprov. |
| K10 | PASS med avgränsning | Befintliga källkontrollerade bokintervall bevarade enligt lärarbeslut 2026-12-29. Enskilda nummer utan belägg har inte tilldelats nya mål; räknestugor och veckorytm oförändrade. Ingen ny attest av enskilda bokuppgifter. |
| K11 | EJ KONTROLLERAD | Originalaktiviteter och koder kartlagda; fysisk demo/extern uppspelning kvar. |
| K12 | EJ KONTROLLERAD | Se bildkartan; samtliga icke ändrade bilders visuella behov ej separat attesterade. 2–3 centrum/minima/skiss; 4 parvis motfas; 5–6 mättriangel och tre tomma värden; 8 förändring av skärmavstånd; 9 självständig andra mätning. |
| K13 | EJ KONTROLLERAD | Utvalda figurer och modellvillkor bearbetade; samtliga geometrier och lägen återstår. |
| K14 | EJ KONTROLLERAD | Figurkopplingar reviderade; hela matrisen och Jaflas samtidiga läge återstår. |
| K15 | EJ KONTROLLERAD | Successiva steg införda enligt bildkarta; kontroll av dold information och bevarade tidigare led kvar. |
| K16 | EJ KONTROLLERAD | Värden och grafik uppdateras i modeller; ändlägen, kombinationer och UI måste återtestas. |
| K17 | EJ KONTROLLERAD | Befintliga kontroller och reset bevarade; paus/steg/reducerad rörelse kvar. |
| K18 | EJ KONTROLLERAD | Fokustestet behåller historiska källor och jämför aktuell arbetsrevision; fullständig omkörning krävs. |
| K19 | EJ KONTROLLERAD | Faktisk ny renderingsmatris kvar. 2–3 centrum/minima/skiss; 4 parvis motfas; 5–6 mättriangel och tre tomma värden; 8 förändring av skärmavstånd; 9 självständig andra mätning. |
| K20 | BLOCKERAD | Full visuell genomgång på exakt slutrevision ej genomförd. Tidigare testbilder är inte slutbevis. |
| K21 | EJ KONTROLLERAD | Tangentbord, beröring, länkar, omstart och Jafla i alla kontexter kvar. |
| K22 | EJ KONTROLLERAD | Källkartan ovan visar berörda bilder; full före/efter-jämförelse kvar. |
| K23 | EJ KONTROLLERAD | Källfingeravtryck, kort, live-frågor och påverkansposter synkroniserade; CI och manuell Jafla-matris kvar. |
| K24 | ÅTGÄRD KRÄVS | Fynd dokumenterade i FELLOGG; rättelser sparade, omprov ännu ej färdigt. |
| K25 | EJ KONTROLLERAD | CI på 371dd28 inväntas; publiceringskontroll till Luna efter godkänd överlämning. Diffraktionsbrowser och v5-härledningar gröna på bfcdbe3. Del22F3 brast på äldre delad modellfil; exakta beroendekällan från main fba4006 används utan att ändra modellen. Nytt omprov på 371dd28. |
| K26 | ÅTGÄRD KRÄVS | Interimprotokoll, ej slutattest. Kvarstående kontrollpunkter måste stängas. |

### Jafla 1.5 – status per krav

| Kontroll | Status | Belägg / återstående |
|---|---|---|
| J15-01 | EJ KONTROLLERAD | Tidigare originalgranskning enligt KALLKARTA.md (240131 Diffraktion NaTe21). Ingen ny PDF tillgänglig vid denna omgång. Modellvärden är inte klassens mätdata. 421–423, Doppler undantaget och ingen Socrative. |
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
| J15-14 | EJ KONTROLLERAD | 2–3 centrum/minima/skiss; 4 parvis motfas; 5–6 mättriangel och tre tomma värden; 8 förändring av skärmavstånd; 9 självständig andra mätning. |
| J15-15 | EJ KONTROLLERAD | 2–3 centrum/minima/skiss; 4 parvis motfas; 5–6 mättriangel och tre tomma värden; 8 förändring av skärmavstånd; 9 självständig andra mätning. |
| J15-16 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-17 | EJ KONTROLLERAD | 2–3 centrum/minima/skiss; 4 parvis motfas; 5–6 mättriangel och tre tomma värden; 8 förändring av skärmavstånd; 9 självständig andra mätning. |
| J15-18 | EJ KONTROLLERAD | 2–3 centrum/minima/skiss; 4 parvis motfas; 5–6 mättriangel och tre tomma värden; 8 förändring av skärmavstånd; 9 självständig andra mätning. |
| J15-19 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-20 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-21 | EJ KONTROLLERAD | Källfingeravtryck och påverkansposter uppdaterade; synkprov kvar. |
| J15-22 | EJ KONTROLLERAD | Berörd Jafla-funktion ännu inte fullständigt testad på varje bild och visningsläge; ingen passattest. |
| J15-23 | EJ KONTROLLERAD | Aktuell Chromium/WebKit-matris ej färdig. |
| J15-24 | EJ KONTROLLERAD | Ingen lärarattest eller merge; återtest och oberoende granskning kvar. |

## Omgranskning 2026-12-29 – lärarbeslut och erhållet belägg

Jacob har uttryckligen godkänt att den tidigare originalkontrollen vid skapande används när en originalfil inte återfinns. K01/K02: originalgrund enligt tidigare källkarta; kontroll av själva nyändringarna och metodbevarande kvarstår. K10: oförändrade, tidigare källkontrollerade bokintervall behålls; inget nytt individuellt uppgiftsnummer antas om belägg saknas. Fysisk utrustning och faktisk klassrumsprövning redovisas separat. Detta är inte en ny original- eller lärarattest.

På 70ec272 passerade [fokusmatrisen](https://github.com/jacobflinder/Lektioner/actions/runs/52294896907) med Chromium/WebKit i 390/768/1280/1920. Projektor- och mobilöversikterna för samtliga bilder och representativa öppnade lägen har inspekterats. Skärmbildsartefakter: [18049894422](https://github.com/jacobflinder/Lektioner/actions/runs/52294896907/artifacts/18049894422), [18050787482](https://github.com/jacobflinder/Lektioner/actions/runs/52294896907/artifacts/18050787482), [18050191971](https://github.com/jacobflinder/Lektioner/actions/runs/52294896969/artifacts/18050191971). K18 tekniskt verifierat på den revisionen, K19/K20 nya fynd/omprov nedan. Inte full manuell inspektion av varje enskild kombination.

Skärmgeometrin (L, y, 2y), första minimum och modellens stabila skala inspekterade. Det äldre file://-testet visar Jafla-felbannern; Jafla week4 på HTTP passerade däremot. Nytt QA-test över HTTP med aktiv knapp och två skärmbilder av dagens mätvärdesstöd.

[Jafla vecka 4](https://github.com/jacobflinder/Lektioner/actions/runs/52294897079) passerade båda motorerna på samma revision, inklusive lokal kontext, elevhjälp och återställning; Jafla öppet på AC/EM i mobil och dator har inspekterats. Ändrade källfingeravtryck kräver ny synk. J15/K23: detta är tekniskt belägg, inte oberoende pedagogisk slutattest. [Samlade testkörningar](https://github.com/jacobflinder/Lektioner/actions?query=branch%3Asol%2Ffy2-v4-v5-20261228). Ingen publicering.

**Omprov:** [diffraktionsbrowser på 2b81289](https://github.com/jacobflinder/Lektioner/actions/runs/52406449500) PASS med aktiv Jafla, två mätfall; [artefakt](https://github.com/jacobflinder/Lektioner/actions/runs/52406449500/artifacts/18096173739). Bildinspektionen visade 1183 px med fullt mätstöd och header över mobilinnehållet. Ändrat till två kolumner på projektor, normal mobilheader och explicit enhetsomvandling. Nya regressioner för maxhöjd, fem MathML-led och horisontellt spill. Omtest krävs på senaste koden.

## Kompletterande Sol-omprov 2026-12-29

K05: tre mål matchar skiss med L/y/2y/α, våglängd och självständig andra mätning. K03/K08/K15: två oberoende provberäkningar och fem kvarstående MathML-led, dagens fält tomma vid start. [Browseromprov 52407160502](https://github.com/jacobflinder/Lektioner/actions/runs/52407160502) och [52407250310](https://github.com/jacobflinder/Lektioner/actions/runs/52407250310) gröna efter layout- och enhetsrättningar. K19/K20: båda mätfallen inspekterade i skärmbilder på 1920×1080 och 390×844: figuren och mätstödet ryms tillsammans i projektor, navigeringen ligger i normalt flöde på mobil. Mobilens Jafla-etikett stack dock ut ur knappen: sparad kaskadrättning f8d7df0, nytt regressionstest och omprov krävs. K18: tidigare full fokusmatris grön på 2b81289; slutändringen av mätstödet verifierades i browser omproven, full ny matris inväntas.

K23/J15-21/J15-23: tidigare Jafla-matris och synk gröna enligt ovan, men sista gemensamma mobilrättningen i f8d7df0 och slutligt synk-/browseromprov väntar. Kontrollen av publicerad webb är Lunas uppgift. Full oberoende granskning av alla K/J15-punkter och varje visningskombination har inte attesterats. Ingen merge, ingen ny lärarattest. Fysiska filmer/demonstrationer och bokuppgifter bevaras med lärarens godkännande av tidigare originalkontroll.
