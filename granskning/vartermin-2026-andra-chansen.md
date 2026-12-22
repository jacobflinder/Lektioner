# Granskningsanteckning: vårterminen och Andra chansen

## Omfattning

- **Fy1 Åk1: 29 lektioner.** De färdigställs som repetitions- och stödkedja inför Andra chansen. De är inte schemalagda som ordinarie Fy1-undervisning efter påsklovet i år.
- **Ordinarie vårplanering: 27 lektioner** fram till sommarlovet: Ma4 (11), Ma5 (11) och Fy2 (5).
- Kraftmoment ligger i Fy1 Gy25 och finns därför i Fy1-stödet. Ingen separat Gy11-lektion om kraftmoment läggs till i Fy2.
- Ingen Ma3c-lektion har lagts till i vårpaketet.

## Ändringar som ingår

- Varje sida får en startfråga eller en tydlig föregående-lektionsfråga. En klickbar återblick är dold från början, så eleven kan tänka först. I de 52 nya V4-rutterna kräver det stegvisa lösningsstödet ett eget försök; de fyra befintliga panelerna lämnas orörda. Befintliga startfrågor och lektionsinnehåll bevaras.
- Startfrågor och återblickar har granskats mot föregående undervisning. Tre Ma5-övergångar har förtydligats: induktionsbevis till kontroll av en primitiv funktion, kopplingen från implicit derivering till partiell integration och metodvalet från partiell integration till substitution. **Fy1 Åk1:s SI-systemet är första passet i Andra chansen-kedjan.** Åk 1-planeringen namnger ingen föregående lektion där; den obelagda etiketten ”Fysikens mätstorheter” är borttagen och starten aktiverar i stället tidigare mätkunskaper. Startbryggan använder ord i stället för formler; matematiken ligger kvar i lektionssidans MathML och Jafla hämtar MathML från den aktiva lektionsbilden.
- 52 sidor binds till Jafla V4:s aktuella sidkälla. Fyra sidor behåller sina redan fungerande paneler (tre Ma4-sidor med egen Jafla-startare och Fy1 Newtons andra lag med sin anpassade panel), så att ingen dubbel panel läggs till.
- Jafla-stödet använder fyra steg, avgränsade frågor och elevförsök före lösningsstöd. När matematisk notation eller en figur finns på lektionsbilden hämtas den från samma källa. Befintliga avatarlägen och panelbeteenden återanvänds.
- Källversioner, sidkort och granskningsposter binds till de aktuella filerna. Granskningsposterna avser denna avgränsade ändring, inte en ny fullständig attest av allt lektionsinnehåll.

## Kontroller och kvarstående arbete

| Område | Status i denna ändring |
| --- | --- |
| Startfråga och återblick | 55 namngivna föregångare plus ett första-pass-undantag för SI-systemet; strukturen kontrolleras för alla 56 sidor. |
| Jafla och sidkälla | 52 nya sidkopplingar plus fyra befintliga paneler. Källhashar och route-mappning kontrolleras i CI. |
| Stegvis stöd, MathML och figurer | Fyra steg och elevförsök testas automatiskt. Figurer och notation läses från sidans aktuella innehåll där de finns. |
| K05/K09, bryggtext och matematisk typografi | Alla startövergångar har granskats; de tre rättade Ma5-frågorna är dokumenterade i felloggen. Bryggtexten innehåller inte längre otypograferade formler. Lektionsmatematik visas från MathML-källan; faktisk browserrendering väntar på CI. |
| Responsiv visning | De nya startfrågorna och Jafla-knapparna kontrolleras vid 390, 768, 1280 och 1920 px i Chromium och WebKit. |
| Regression och publicering | PR-kontrollerna måste vara gröna; den publicerade GitHub Pages-versionen verifieras efter sammanslagning. |
| K01 och K03, originaljämförelse och full kontrollräkning | Lektionernas grundsidor ändras inte i denna ändring. Ma4 använder den redan granskade webblektionen enligt lärarens instruktion. Full omkontroll mot PDF, film, transkription, lärobok och varje facit har inte gjorts för alla övriga kurser i denna avgränsade ändring. |
| K10 och K11, bokarbete och aktiviteter | Befintliga uppgifter och aktiviteter lämnas kvar. Bokuppgifter, Socrative och laborationer har inte genomförts på nytt. |
| K16, K17 och K20, dynamik och klassrumsvy | Delade Jafla-/fokusfunktioner och befintliga modeller lämnas kvar. Automatisk layoutkontroll ersätter inte fysisk granskning med projektor, surfplatta och beröring. |

K05-undantag: första SI-passet har ingen namngiven föregående lektion i den tillgängliga Åk 1-planeringen. Det räknas därför som aktivering av tidigare kunskaper, inte som en verifierad länk till en viss föregångare.

### Källstickprov 2026-12-22

- **Fy1 Åk1, SI-systemet → Densitet → Mätnoggrannhet:** planeringen placerar lektionerna 20, 23 respektive 27 januari. Övergångsfrågorna följer ordningen: först tidigare mätkunskaper, därefter massa vid samma volym, sedan redovisad precision och värdesiffror. Jag jämförde de två senare bryggorna med respektive webblektions källkartor och originaltranskriptionen för Mätnoggrannhet.
- **K03-stickprov i Mätnoggrannhet:** fotbollens densitetsintervall räknades om från originalets omkrets- och massagränser. Det ger 0,0740877–0,0819859 g/cm³ och därmed 0,078 ± 0,004 g/cm³, i linje med webblektionen.
- Detta är riktade stickprov för K05 och en beräkning i K03. Det ersätter inte full K01–K26-granskning av de tre lektionerna eller de övriga 53 sidorna; visuell kontroll av de nya bryggorna inväntar browser-QA.

Granskningsunderlaget för de ursprungliga planeringarna finns bland annat i `granskning/fy1-*-gy25.md`, `granskning/ma4-15-filmer-pdf-till-webb-2026-11-25.md`, `granskning/ma5-20-22-bevis.md`, `granskning/ma5-23-26-derivator-integraler.md`, `granskning/ma5-27-32-differentialekvationer.md` och `granskning/vecka10-12-fy2.md`. Dessa används som tidigare underlag; deras äldre status är inte bevis på att varje ny K01–K26-punkt nu är manuellt verifierad.

## Lektionslista

### Fy1 Åk1 – Andra chansen (29)

- 2. SI-systemet (`fy1/kapitel-2/si-systemet/`)
- Densitet (`fy1/kapitel-2/densitet/`)
- Mätnoggrannhet och värdesiffror (`fy1/kapitel-2/matnoggrannhet/`)
- Konsten att lösa uppgifter – storheter och enheter (`fy1/kapitel-2/storheter-och-enheter/`)
- 3. Hastighet (`fy1/kapitel-3/hastighet/`)
- s–t-graf (`fy1/kapitel-3/s-t-graf/`)
- Acceleration och tyngdacceleration (`fy1/kapitel-3/acceleration/`)
- v–t-graf och a–t-graf (`fy1/kapitel-3/v-t-och-a-t-grafer/`)
- Hastigheten för en vagn – fortsättning (`fy1/kapitel-3/hastigheten-for-en-vagn/`)
- Konstant acceleration (`fy1/kapitel-3/konstant-acceleration/`)
- Veckokoll – parvis (`fy1/kapitel-4/newtons-forsta-lag/`)
- Newtons andra lag (`fy1/kapitel-4/newtons-andra-lag/`)
- Laboration – olika krafter, eller räknestuga vid behov (`fy1/kapitel-4/olika-krafter/`)
- Försök med vagn och vikt (`fy1/kapitel-4/vagn-och-vikt/`)
- Extra övning – Newtons första och andra lag (`fy1/kapitel-4/extra-ovning-newtons-lagar/`)
- Tyngdkraft och normalkraft (`fy1/kapitel-4/tyngdkraft-och-normalkraft/`)
- Laboration 13 – PhET (`fy1/kapitel-4/phet-newtons-andra-lag/`)
- Diverse krafter – Hookes lag och gravitationslagen (`fy1/kapitel-4/hookes-lag-och-gravitationslagen/`)
- Friktion (`fy1/kapitel-4/friktion/`)
- Lutande plan (`fy1/kapitel-4/lutande-plan/`)
- Kraftmoment och tyngdpunkt (`fy1/kapitel-4/kraftmoment-och-tyngdpunkt/`)
- Extra övning – kraftkapitlet (`fy1/kapitel-4/extra-ovning-kraftkapitlet/`)
- 5. Arbete och energi (`fy1/kapitel-5/arbete-och-energi/`)
- Bokarbete, Socrative och fotad uppgift (`fy1/kapitel-5/bokarbete-arbete-och-energi/`)
- Läges- och rörelseenergi (`fy1/kapitel-5/lage-och-rorelseenergi/`)
- Effekt och verkningsgrad (`fy1/kapitel-5/effekt-och-verkningsgrad/`)
- Extra övning – arbete, energi och effekt (`fy1/kapitel-5/extra-ovning-energi/`)
- Extra övning – vagnens energi (`fy1/kapitel-5/extra-vagnens-energi/`)
- Extra övning – vinschens effekt (`fy1/kapitel-5/extra-vinschens-effekt/`)

### Ma4 – vårplanering (11)

- Förskjutna kurvor (`ma4/kapitel-1/forskjutna-kurvor/`)
- Kurvan y = a sin x + b cos x (`ma4/kapitel-1/summan-av-sinus-och-cosinus/`)
- Tangensfunktioner (`ma4/kapitel-1/tangensfunktioner/`)
- Radianer och trigonometriska ekvationer (`ma4/kapitel-1/radianer-och-trigonometriska-ekvationer/`)
- Trigonometriska modeller (`ma4/kapitel-1/trigonometriska-modeller/`)
- Deriveringsregler I – repetition (`ma4/kapitel-2/deriveringsregler-repetition/`)
- Derivatan av sinus och cosinus (`ma4/kapitel-2/derivatan-av-sinus-och-cosinus/`)
- Kedjeregeln (`ma4/kapitel-2/kedjeregeln/`)
- Produktregeln (`ma4/kapitel-2/produktregeln/`)
- Kvotregeln (`ma4/kapitel-2/kvotregeln/`)
- Derivatan av exponential- och logaritmfunktioner (`ma4/kapitel-2/derivatan-av-exponential-och-logaritmfunktioner/`)

### Ma5 – vårplanering (11)

- Fler exempel med lösningar (`ma5/kapitel-2/bevis/induktion/exempel/`)
- Repetition av derivator (`ma5/kapitel-3/repetition/`)
- Implicit derivering (`ma5/kapitel-3/implicit-derivering/`)
- Partiell integration (`ma5/kapitel-3/partiell-integration/`)
- Integrering med substitution (`ma5/kapitel-3/substitution/`)
- Differentialekvationer och primitiva funktioner (`ma5/kapitel-4/primitiva-funktioner/`)
- Verifiering av en lösning (`ma5/kapitel-4/verifiering/`)
- Homogena differentialekvationer – första ordningen (`ma5/kapitel-4/homogena-forsta-ordningen/`)
- Inhomogena differentialekvationer – första ordningen (`ma5/kapitel-4/inhomogena-forsta-ordningen/`)
- Andra ordningens differentialekvation (`ma5/kapitel-4/homogena-andra-ordningen/`)
- Inhomogena differentialekvationer – andra ordningen (`ma5/kapitel-4/inhomogena-andra-ordningen/`)

### Fy2 – vårplanering (5)

- Röntgenstrålning (`fy2/kapitel-4/rontgen/`)
- Partiklars vågegenskaper (`fy2/kapitel-4/partiklars-vagegenskaper/`)
- Atomens elektronstruktur och spektrum (`fy2/kapitel-4/atomens-elektronstruktur/`)
- Kvanttal och Pauliprincipen (`fy2/kapitel-4/kvanttal-pauliprincipen/`)
- Utforska ett område av universum (`fy2/kapitel-5/grupparbete/`)
