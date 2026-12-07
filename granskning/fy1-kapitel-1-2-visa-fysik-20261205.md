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

## Fortsatt granskning 2026-12-05
- Tidigare originalkartor återfunna och lästa: [SI-systemet](fy1-si-systemet-gy25.md), [Densitet](fy1-densitet-gy25.md), [Mätnoggrannhet](fy1-matnoggrannhet-gy25.md) och [Storheter och enheter](fy1-storheter-och-enheter-gy25.md). De dokumenterar tidigare PDF-/film-/bokkontroll och tidigare visuell inspektion. Detta är inte ny direkt granskning av originalfilerna; nya figurer jämförs med de dokumenterade originalmomenten och oförändrad elevtext.
- GitHub Actions run 47498448103: samtliga fyra tidigare kapitel-2-sviter passerade alla fyra visningsstorlekar. Det nya testet misslyckades när Playwrights innerText användes för ett SVG-element. Rättat till textContent (samma assertion). Inga övriga testfel rapporterades i den körningen.
- SI-systemet, bild 5: originalkartan identifierar fysikens modeller (storlek, fart, klassisk fysik, relativitetsteori, kvantfysik och relativistisk kvantfysik). Samma tabell, frågor och återkoppling bevaras; figur av boll vid två tidpunkter konkretiserar storlek och rörelse utan att visa modellvalets facit. Detta är en metodtrogen vidareutveckling av det faktiskt identifierade innehållet, inte en ny separat kapitel-1-lektion. Totalt nio riktade bildkompletteringar.
- QA kompletterad med synlig figur på bild 5, dolt svar samt vertikal synlighet av SVG i dator-/projektorvy. Publicering fortfarande blockerad tills aktuell testkörning och visuell inspektion godkänts. Separat kapitel 1:s omfattning är fortfarande inte verifierad.

## Eftergranskning 2026-12-06
PR #402 är redan sammanfogad. Ny kontroll av fyra källkartor och innehållsfält i samtliga fyra lektionsskript på main jämfört med PR:s tidigare base visar oförändrade rubriker och kontrollerade innehållsfält. De nio nya komponenterna och deras centrala interaktioner renderades separat från hämtad SVG/JS-geometri i en lokal Chromium-testmiljö med relevanta breddregler (390, 768, 1280, 1920 px). 64 komponentbilder inspekterades i kontaktkartor. Detta är inte en fullständig webblektionsrendering eller direkt granskning av original-PDF/film. Två brister upptäcktes: dimensionsmodellens fasta maxbredd 290 px gav för liten figur i projektorvyn; linjalens 0 och 10 överlappade kantlinjerna. Maxbredd höjs responsivt till 420 px med höjdbegränsning; linjalens samtliga siffror placeras tydligt under linjalen med större text. De lokala komponenttesterna och provrenderingarna av rättelserna passerade. Nya regressioner kontrollerar modellens storlek och linjalsiffrornas separation i riktiga webblektioner. Inga uppgifter, metoder, slideantal eller mätgeometrier ändras. Full browser-QA och direkt originalkontroll återstår före slutgodkännande av rättelse-PR.
