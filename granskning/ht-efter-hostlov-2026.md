# Granskningsstatus: lektioner efter höstlovet till jullovet

## Omfattning

PR #613 omfattar 43 befintliga lektionssidor: Ma3c 16, Ma4 9, Fy1 10 och Fy2 8. Ändringen lägger till föregående-lektionskopplad startfråga och klickbar återblick samt Jafla V4-koppling med sidans aktiva figur och MathML där stödet finns. Ma4:s befintliga webblektion används som jämförelsegrund enligt lärarens beslut. Kraftmoment läggs inte till som en extra Fy2 Gy11-lektion.

Detta beskriver den ändring som finns i PR-grenen, inte en fullständig färdigattest av alla 43 lektioner. PR #613 är ännu inte sammanslagen eller publicerad.

## Checklista K01–K26

| Punkt | Status för de 43 lektionerna |
| --- | --- |
| K01 Originaltrohet | Inte fullständigt granskad mot PDF, film, transkription och lärobok. Ma4 använder publicerad webblektion enligt beslut. |
| K02 Metodtrohet | Inte fullständigt granskad mot lärarens original/metod för alla ämnen. |
| K03 Ämnesriktighet | Oberoende kontrollräkning av samtliga exempel, uppgifter, facit och modeller återstår. |
| K04 Bevis och härledningar | Inventering och placering av klickbara, fullständiga bevis/härledningar återstår. |
| K05 Lektionsstruktur | Avgränsad granskning av nya startfrågor och föregående-lektionskoppling finns. Samma tre mål i början och slutet med kontrollerad uppgiftskoppling är inte fullständigt verifierat. |
| K06 Elevaktivitet | Inte fullständigt granskad. |
| K07 Återkoppling | Inte fullständigt granskad. |
| K08 Fullständiga lösningar | Inte fullständigt granskad. |
| K09 MathML | Bryggorna använder prosa; lektionssidornas och Jaflas återkopplings MathML är inte manuellt kontrollerad i alla tillstånd. |
| K10 Bokarbete och läxor | Sidornas hänvisningar, uppgiftsnummer och veckorytm behöver jämföras mot gällande planering och bok. |
| K11 Undervisningsaktiviteter | Socrative, demonstrationer och laborationer behöver stämmas av mot original och planering. |
| K12 Visualiseringsbehov | Bild-för-bild-inventering återstår. |
| K13 Korrekt grafik | Matematik/fysik, geometri, pilar och etiketter behöver granskas i varje relevant figur. |
| K14 Grafik och matematik tillsammans | Givna värden, beteckningar och beräkningar behöver stämmas av tillsammans. |
| K15 Successiv uppbyggnad | Facit, matematik och figurer behöver kontrolleras för varje steg och tillstånd. |
| K16 Dynamiska modeller | Full kontroll av reglage mot både figur och matematik återstår. |
| K17 Animationer | Lärarstyrt tempo, stegning, paus, repetition och återställning behöver inventeras där relevant. |
| K18 Pedagogiskt fokusläge | Integration finns, men innehåll och 20-procentsnivån behöver visuellt verifieras per sida och block. |
| K19 Visuell läsbarhet | Rendering och överlapp behöver granskas för samtliga sidor. |
| K20 Faktisk visuell granskning | Mobil, surfplatta, dator, projektor samt klassrums- och repetitionsläge återstår. |
| K21 Funktionalitet | Full kontroll med mus, tangentbord och beröring återstår. |
| K22 Före/efter-jämförelse | Jämförelse av allt innehåll, alla aktiviteter, lösningsled och tillstånd återstår. |
| K23 Jafla och sampublicering | Nio Ma4 kapitel 4-kort har kompletterats och källbindningen kontrollerats av byggkontrollerna. Full kortgranskning och AI-/lärarattest saknas; den begärda kompletta Jafla-sampubliceringen är inte verifierad. |
| K24 Fellogg | Fynd ska loggas och omtestas. De kända CI- och granskningluckorna är dokumenterade; full lektionsvis fellogg saknas. |
| K25 Regression och publicering | CI och publicerad Pages SHA är inte verifierade. PR #613 är öppen. |
| K26 Slutrapport | Slutrapport efter full granskning och publicering återstår. |

## Jafla

PR #613 kopplar in Jafla V4 för berörda sidor och håller nya kort källbundna. Den begärda kompletta sampubliceringen av Jafla 1.0, 1.5 och de senare dynamik-, matematik- och öppna-frågor-förbättringarna är inte verifierad i detta paket. Kunskapskorten för de nio Ma4 kapitel 4-sidorna har kompletterats från respektive webblektion, men de är inte lärarattesterade.

## Publiceringsbeslut

Publicera inte detta paket ännu. Följande återstår: full lektionsvis K01–K26-granskning eller dokumenterad ej tillämplighet med belägg, fullständig Jafla-omfattning, visuella kontroller, gröna CI-kontroller, hantering av alla felloggsposter samt verifiering av den publicerade webbversionens commit-SHA. Den befintliga granskningen av startbryggan täcker inte dessa krav.
