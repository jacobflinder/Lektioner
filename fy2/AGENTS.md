# Fy2 – bindande kurskrav

**Jafla 1.0 (2026-12-14):** Läs [gemensamma konstruktörsstandarden](../jafla/pedagogik/JAFLA-1.0.md). Ändrad lektion och berörd statisk Jafla-hjälp sampubliceras i samma PR; bevara kursens metod, förkunskapsordning och sekretess. Ingen bred aktivering utan lektionsgranskning.

Gäller samtliga befintliga och nya webblektioner i Fysik 2 / Fysik nivå 2, inklusive kursplanering, repetition, Andra chansen och kvalitetsgranskning. Lärarbeslut 2026-12-03. Läs och följ även [repositoryts AGENTS.md](../AGENTS.md) och kursens didaktiska källdokument. Senare uttryckliga lärarbeslut gäller före generiska mallar.

## Gemensam lektionsstandard i Fy2

Följ [standarden för alla kurser](../AGENTS.md#första-versionen-ska-vara-undervisningsklar-alla-kurser-lärarbeslut-2026-12-11). Använd aktuell bok för uppgiftsnumren och kalla den ”boken” i elevvyn. Lektionsmål och uppgiftsnummer ska stämma med kursplaneringen, och samma mål med tillhörande bokuppgifter ska visas på varje lektions sista bild. För kapitel 1–2 anges uppgiftsnummer i planeringen. Universum genomförs som grupparbete. Lärarens original och mindmap styr metod och undervisningsordning.

## Källtrohet och fysikalisk förståelse

- Förbättra befintliga lektioner, inte parallella versioner. Inventera originalfilmer, PDF, transkriptioner, laborationer, demonstrationer och aktuell planering. Upprätta källkarta med begrepp, formler, motiveringar, härledningar, modellvillkor, beräkningsmetoder, figurer, observationer och elevaktiviteter. Markera bevarat, didaktiskt förbättrat och föreslagen avvikelse.
- Motivera centrala samband där de introduceras, före första tillämpningen: varför, betydelsen av storheterna, hur de påverkar varandra, villkoren samt relevant figur, modell eller observation. Välj kort fysikalisk/geometrisk förklaring eller fullständig matematisk härledning på originalets nivå. Längre motiveringar får öppnas vid behov. Bevara lärarens metod, notation, teckenkonventioner, räkneordning, tänketid och elevaktivitet. Ingen ny specialteori eller konkurrerande metod utan uttryckligt godkännande.
- Bevara datum, klockslag, positioner, originalets Socrative, demonstrationer och laborationer. Kontrollera läxor och bokuppgifter mot kursens aktuella bok och senaste lärarbeslut. Skapa inga nya bedömningstillfällen. Inga skyddade provuppgifter eller facit får publiceras, inte heller i GitHub-utkast eller QA-data.

## Permanent standard för Veckokoll och Andra chansen

- Inventera varje faktiskt enskilt Veckokoll (första chansen) i aktuell planering och undervisningen som hör till det. Övriga koll behålls i planeringen men ska inte klassas som enskilda eller automatiskt få samma repetitionsblock. Tillgång till själva bedömningsuppgifterna är inte ett krav: verifierat undervisningsinnehåll får utgöra repetitionsunderlag. Ange inte specifik provavgränsning utan belägg; skilj repetitionsområde från fastställd omfattning. Om original eller nödvändig metodinformation saknas, dokumentera luckan och låt den blockera färdigpublicering för berörd del.
- Följ lärarens godkända visuella och interaktiva mönster i [PR #377](https://github.com/jacobflinder/Lektioner/pull/377). Vid respektive Veckokollets befintliga position: fet rubrik, mycket kort konkret förmågebeskrivning och diskret nedåtpil per verifierad innehållspunkt. Alla är stängda initialt; inom respektive Veckokoll stängs föregående punkt när en ny öppnas. I utfällt läge: kort fysikalisk förklaring, relevant formel eller fullständig härledning, korrekt figur när den behövs och sist frivillig verifierad direktlänk med exakt text ”Öppna i lektionen”. Länken ska öppna rätt lektionsbild och vid behov motiveringen. Ingen påhittad lektionslänk när webblektion saknas. Lärarens senare önskemål: självbärande repetitionspunkter utan lektionslänkar som standard; lägg bara till en sådan länk om läraren uttryckligen önskar det.
- Tre informationsnivåer: överblick över förmågor, förståelse av samband direkt i planeringen, fördjupning i befintlig lektion/demo/exempel. Håll ord, figur och matematik samman. Undvik formelbanker, långa felanalyser och irrelevanta specialfall. Använd lektionens fysik som källa; verifiera identisk notation, modellvillkor och beräkningsmetod i båda vyerna.
- Andra chansen anges enbart som ”Andra chansen” vid sin befintliga position, utan eget repetitionsblock, upprepad sammanfattning, formelsamling eller härledning. Repetitionsunderlaget finns redan vid första chansen. Bevara datum, klockslag och plats. Uppfinn inte avgränsningar eller skapa nya bedömningstillfällen.

## Härledningar (lärarbeslut 2026-12-04)

- Sammanfattningar ska innehålla fullständiga matematiska eller geometriska härledningar av samband som kan härledas med kursens redan etablerade kunskaper. Visa utgångssamband, insättning, betydelsebärande mellanled och slutsats. Definitioner förklaras, grundläggande naturlagar motiveras med observationer och modeller. Inför inte högre matematik eller konkurrerande metoder utan verifierat originalstöd. Om en full härledning kräver ännu inte undervisad teori, ange modellens villkor och motivera fysikaliskt i stället; dokumentera gränsen.

## Publiceringsgrind

Arbeta område för område. Kontrollera original-till-webb-kartan, fullständighet, fysik/matematik, metoder, tecken, riktningar, skalor, figurer, modellvillkor, mellanled, naturlig placering, kognitiv belastning och tänketid. Kontrollera planeringens oförändrade schemadata och samstämmighet med lektionen. Regressionstesta stängt startläge, exklusiv öppning, länkmål, eventuella öppnade motiveringar, matematik och overflow. Inspektera faktiska renderade vyer för mobil, surfplatta, dator och projektor. Kör relevanta befintliga QA-kommandon; grön CI ensam räcker inte. Bevara parallellt arbete, verifiera Pages efter publicering och redovisa utfört, kvarstående samt blockerande kontroller. En obestämd central avvikelse eller saknat nödvändigt originalunderlag blockerar färdigstatus och publicering.

## Inventering 2026-12-04 (lärarens korrigering, arbetsindex, inte provavgränsningar)

Läraren har 2026-12-04 uttryckligen fastställt de enskilda Veckokollen: 2026 v45 (mekaniska vågor), v50 (elektromagnetism); 2027 v3 (induktion), v7 (elektromagnetiska vågor), v12 (fotoelektrisk effekt), samt Andra chansen v10 2027 för elektromagnetiska vågor. Det är fem ordinarie enskilda Veckokoll och ett Andra chansen-tillfälle. Övriga planerade koll (2026 v38, v40, v42, v48; 2027 v16) bevaras men är inte enskilda Veckokoll enligt lärarens korrigering. Exakt fem repetitionsblock, ett vid varje enskilt Veckokoll (första chansen). Andra chansen får inget eget repetitionsblock. Vecka 16 är obekräftad och ingår inte i repetitionsarbetet; inga övriga avgränsningar eller bedömningsformer antas. Aktuell publiceringsstatus för kapitel 1–2 framgår av kursplaneringen. Arbetsindexet innebär inte att något Veckokoll har slutgranskats.


## Dynamiska visualiseringar (lärarbeslut 2026-12-15)

Följ den [gemensamma bindande visualiseringsstandarden](../AGENTS.md#dynamiska-visualiseringar-och-successiv-uppbyggnad--alla-fem-kurser-lärarbeslut-2026-12-15). Gäller nyproduktion och omgranskning. Visa hur fenomen, modeller, geometri och matematiska värden förändras i samma tillstånd; ge eleverna en förutsägelse före återkoppling. Använd successiv uppbyggnad av figurer, krafter/fält, härledningar och algebra där den stärker förståelsen. Lärarstyrd tidsanimation med paus, steg, repetition och återställning; verifiera faktiskt renderad ämnesriktighet även under förändringen och med fokusläge. Bevara originalets stoff, metoder, demos, aktiviteter och beräkningsordning.
