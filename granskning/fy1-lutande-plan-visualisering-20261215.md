# Lutande plan – visualiseringsrevision 2026-12-15

Lärarbeslut om visualisering i alla fem kurser, PR #562. Ändringar i PR #561. Begränsad vidareutveckling av redan publicerad undervisning; ingen ny metod eller nytt stoff. Källunderlag: tidigare [originalkarta](fy1-lutande-plan-kraftmoment-repetition-arbete-gy25.md) (Impuls 1 avsnitt 4.8, exempel 4.32–4.33, film/transkription 221128), [föregående kapitelgranskning](fy1-kapitel-4-visa-fysik-20261205.md), aktuell Na25-planering (s. 131–135, uppgifter 466–475) och lärarens uppladdade Worldwise-demofilm. Direkt tillgång till 221128-originalet och bokavsnittet saknas i denna revision; inte påstådd ny fullständig originalkontroll. Filmen inspirerar geometri och stegvis visning, men trissfallet och andra nya specialfall förs inte in.

| Bild | Före/efter, enligt aktuell elevkod och tidigare källkarta |
|---|---|
| 1 Start och mål | Startfråga, tre mål, massan 200 g, planka 2,0 m/0,50 m bevarade. Måttetiketter och vinkelbåge förtydligade. |
| 2 Dela upp tyngdkraften | Formler Fx=mg sin α, Fy=mg cos α, förutsägelse vid 30° och Fg=10 N bevarade. Reglage 0–45° i stället för 15/30/45°, axlar vrids med planet, α i komposanttriangeln, komposanter skiljs från krafter och värden uppdateras samtidigt efter avsiktlig visning. Normalvillkoret förtydligat. 0° används enbart som geometriskt gränsläge. |
| 3 Jämför krafterna | Bevarad jämförelse 5 N utför mot 3/5/7 N friktion uppför, positivt utför, dold resultant och återkoppling om fart. Horisontellt uträtad axel ersatt med faktisk 30°-ramp. Kraftpilarna längs samma riktning, resultat separat. |
| 4 Plankan höjs en halv meter | Hela ursprungliga räknekedjan oförändrad: sin α=0,25; tröghetslagen; friktion cirka 0,49 N. Samma mått. |
| 5 Konstant fart | Hela ursprungliga kedjan oförändrad: sin α=0,35, α≈20,5°, μ=tan α≈0,37. Samma mått. |
| 6 Skjut en låda uppför | Hela kedjan oförändrad: 120 kg, 4,0 m/1,0 m, μ=0,26, Fskjut≈590 N. |
| 7 Bokarbete | Exakt bevarad text, s. 131–135, samtliga 466–475, sammanfattning och länkar. |
| 8 Avstämning | Exakt bevarade tre mål, frågor, svar och uppgiftsreferenser. |

Kontroll på källkod: målblock, samtliga tre räkneexempel, bokarbete och slutkontroll är byte-för-byte oförändrade i lektionsskriptet. Ingen Socrative/lab tillagd. Ingen ändring av planering, navigation eller delad elevkod. Tidigare påstående i PR #561 om saknad normalmarkör rättas: diagramhjälparens standardvärde är force, så den ursprungliga pilspetsreferensen var redan giltig. Det verkliga fyndet var visuell förenkling och otillräcklig dynamisk geometri.

Jafla: tre tidigare kort om komposanter, metoder och bokarbete omgranskade mot skriptet; komposantkortet förtydligar den nya representationen, övriga metodtexter bevarade. Ny källblob och versionspost, ingen lärarattest eller elev-AI.

Fortsatt verifiering: riktad Chromium/WebKit-QA på 390, 768, 1280, 1920 px, samtliga åtta bilder, faktiska reglage- och friktionslägen, fokusläge/repetition, och tidigare regressionssviter. Faktiskt renderade skärmbilder ska granskas innan merge. Stäng inte felloggen förrän rättelse och livevisning är verifierade.

Första faktiska browserkörningen 49479789263: riktade kontroller passerade i Chromium/WebKit vid 390, 768, 1280 och 1920 px. Faktiska bildutdrag inspekterades på mobil/dator i båda motorerna. Upptäckta etikettkollisioner korrigerades; den äldre 46-vinkelregressionens felaktigt dubbel-escapade regexp rättades utan att ta bort geometrikontroller. Ny revision ska testas separat. Ingen färdigstatus på grundval av första körningen.

Andra visuella körningen 49480546010: WebKit passerade samtliga fyra storlekar. Inspekterade faktiska måttfigurer, 0/1/15/30/45°, alla friktionsfall och fokusläge; friktionsetiketterna ligger nu fritt. Reglagets vinkelvärde var nedtonat i fokusläge, och de minsta vinklarnas markeringar behövde flyttas. Även onödig vertikal yta begränsades på stor skärm. Slutlig revision har källblob 2c8762855a4c5b56fbfefe78fc70efcaa2cee6e9. Ny Jafla- och browserkontroll krävs för exakt denna revision.

WebKit i körning 49481223232 verifierade fyra storlekar, fullt synligt vinkelvärde i fokusläge, fria friktionsetiketter, korrekt småvinkelledare och kompakt projektorlayout. Rampens α flyttades tillbaka mot foten vid större vinklar efter inspektion för att hålla de två α-markeringarna visuellt åtskilda. Slutlig blob 701f14e377ac0e2daf9886de88a1ec5028187e4f. Ny exakt revision kontrolleras före merge.
