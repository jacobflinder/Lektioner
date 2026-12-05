# Fy1 kapitel 1–2 – visa fysik, riktad omgranskning 2026-12-05

## Underlag och avgränsning
AGENTS.md (inklusive lärarbeslut 2026-12-04 om metodtrogen vidareutveckling), granskning/figurer-interaktioner-instruktion.md, de fyra befintliga kapitel-2-lektionsfilerna, deras gemensamma lektionsskal, aktuella kursplaneringen och befintliga QA-skript har granskats. Planen för Na25 åk 1 börjar med fyra lektionspass i kapitel 2. De ursprungliga PDF:erna och filmerna har inte kunnat granskas här. Före/efter-jämförelsen gäller därför befintlig webbversion, inte oberoende verifiering mot originalundervisningen.

Kapitel 1 har inte lokaliserats i kursbiblioteket, kursplaneringens lektionslänkar eller sökningen efter Fy1-grenar/PR:er. Det finns inget separat verifierat lektionsunderlag att redigera. SI-systemet innehåller sedan tidigare en bild om fysikens modeller; detta bevisar inte att hela kapitel 1 är täckt. Skapa ingen parallell eller gissad kapitel-1-lektion.

## Källkarta och riktade åtgärder
| Lektion | Bild | Bevarat innehåll / visuell förbättring |
|---|---:|---|
| SI-systemet | 4 | Samma ljusuppgift, samma beräkningssteg. Ersätter schematisk strecklinje med sändare, mottagare, riktad ljuspuls och sökt avstånd; inget facit i figuren. |
| SI-systemet | 8 | Samma längd-, area- och volymomvandlingar. Delar varje kant i tio; visar 9, 18 respektive 54 inre linjer i sträcka/kvadrat/kubens tre synliga ytor. Rätt dimensionsetikett följer valet. |
| Densitet | 1 | Samma startfråga; två lika stora trä-/metallklossar visas före återkoppling. |
| Densitet | 4 | Samma definition och materialvärden; lika stora volymer vatten och aluminium jämförs med deras massor. |
| Densitet | 9 | Samma fysiska gruppmätning, tabell och regressionsdemo; synlig uppställning för våg och linjal. |
| Mätnoggrannhet | 1 | Samma startfråga och mål; ny mätmodell av samma metallbit med 1 cm eller 1 mm skalsteg. Avläsning efter aktivt val, med uttrycklig avrundning till skalstreck; skiljer upplösning från garanterad noggrannhet. |
| Storheter och enheter | 2 | Samma enheter, gruppdiskussion och återkoppling. Ny kontroll av instrumentval med återkoppling först efter klick. |
| Storheter och enheter | 3 | Samma fyra verkliga mätningar; illustrerar de fyra faktiska uppställningarna. |

Alla övriga bilders innehåll är oförändrat. Inga nya slides, inga nya Socrative/labbar och inga ändrade metoder eller uppgiftsnummer. Ny kursbibliotekslänk till fyra befintliga kapitel-2-lektioner.

## Verifierat i arbetsgrenen
- JS-syntax: samtliga fyra lektionsskript och det nya QA-skriptet har kompilerats utan syntaxfel.
- Lektionsdata före/efter genererad från JS i begränsad DOM-stubb: 11 + 11 + 9 + 8 = 39 bilder; samtliga titlar, brödtexter, stegvisa lösningar, mål, aktiviteter och bokinstruktioner är identiska. Endast sidorepresentationerna på ovanstående åtta bilder skiljer sig.
- Linjalens objektlängd är 217,6/340 × 10 cm = 6,4 cm; vid avrundning till närmaste helt centimeter blir 6 cm. Samma objektgeometri oavsett skalsteg.
- Ny regression lesson-visa-fysik.cjs kompletterar befintliga tester utan att avaktivera någon kontroll. Testar figurernas närvaro, linjalgeometri, rätt/fel och återställning, dimensionslinjer, dolda svar samt horisontell layout vid 390, 768, 1280 och 1920 px. Skärmbilder sparas som CI-artifakt.
- Faktiska webbläsartester, visuell inspektion i klassrumsvy och originaltrohet mot PDF/film återstår. Inga slutgodkännanden. Publiceringsstopp tills obligatoriska kontroller har genomförts.
