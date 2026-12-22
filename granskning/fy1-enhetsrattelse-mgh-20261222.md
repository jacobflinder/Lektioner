# Fy1 kapitel 5 – rättelse av höjdenheten i mgh

Datum: 2026-12-22

## Fynd och ändringar

Tre tidigare verifierade P1-fel i lösningsled använde joule för höjden trots att figuren anger meter. Rättelsen byter bara enhetstypen för höjdfaktorn:

- **Effekt och verkningsgrad – Beräkna hissens verkningsgrad:** 15 J → 15 m i faktorn Wp = mgh.
- **Extra övning – energi – Från motor till lyft:** 2,0 J → 2,0 m.
- **Extra övning – vinschens effekt – Samma last, samma höjd:** 2,0 J → 2,0 m.

Kontrollräkning: 500 kg × 9,82 m/s² × 15 m = 73 650 J, 5,0 kg × 9,82 m/s² × 2,0 m = 98,2 J och 20 kg × 9,82 m/s² × 2,0 m = 392,8 J. Enheterna ger kg × m/s² × m = J, så dimensionskedjan stämmer efter ändringen. Angivna tal och fortsatta beräkningssteg är oförändrade.

## Regression och avgränsning

Tre Playwright-kontroller testar det öppnade mellanledet och bekräftar höjden i meter samt resultatet i joule. Den befintliga exakta källsnapshoten uppdateras med endast dessa tre dokumenterade textbyten; andra ändringar i lektionsfilerna avvisas av regressionen. Befintliga kontroller och övriga lektionsinnehåll behålls. Jaflas metodkort och källbindningar uppdateras till den ändrade källan; publication review är avgränsad till denna rättelse.

Detta dokument verifierar inte hela Fy1 Åk1 eller samtliga punkter K01–K26. CI-körning, visuell kontroll av renderade bilder och kontroll av publicerad version återstår innan felloggens poster kan stängas. Ingen lärarattest eller AI-approval skapas.

## Berörda filer

- De tre lektionsfilerna under fy1/kapitel-5/.
- De tre motsvarande Playwright-filerna under fy1/kapitel-5/qa/.
- jafla/kunskap/knowledge.json och jafla/kunskap/publication-reviews.json.
- granskning/FELLOGG.md.
