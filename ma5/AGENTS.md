# Ma5 27 – obligatoriska lektionskrav

**Jafla 1.0 (2026-12-14):** Läs [gemensamma konstruktörsstandarden](../jafla/pedagogik/JAFLA-1.0.md). Ändrad lektion och berörd statisk Jafla-hjälp sampubliceras i samma PR; bevara kursens metod, förkunskapsordning och sekretess. Ingen bred aktivering utan lektionsgranskning.

Gäller samtliga filer under ma5/ samt arbetet med kursens lektionsplanering, skapande, ändringar och QA.

**Innan arbete påbörjas: läs hela [kravspecifikationen 1.0](../granskning/ma5-27-kravspecifikation.md), [repots AGENTS.md](../AGENTS.md) och relevanta delar av [figur- och interaktionskraven](../granskning/figurer-interaktioner-instruktion.md).** Kravspecifikationen är normerande, inte en rekommendation. Följ lärarens senare uttryckliga beslut om något behöver preciseras.

- Originalets matematik, metodik, notation, mellanled, exempel, aktiviteter och introduktionsordning är miniminivån, inte ett tak. Enligt gemensamma AGENTS.md och lärarbeslut 2026-12-04 ska AI självständigt utveckla nästa naturliga steg, härledning och bevis med lärarens etablerade metod och notation. Metodtrogna kompletteringar kräver inte separat godkännande; metodbyte eller fristående nytt stoff gör det. Dokumentera och verifiera kompletteringarna. Källkartlägg före skapande och kontrollera den mot faktisk elevversion.
- NOKflex: **Gör alla angivna uppgifter på minst 3 av 5 nivåer.** Aktuella PDF-uppgiftsnummer gäller.
- Vetenskapligt förankrad didaktik: tre kontrollerbara mål, återkallning, tänketid, tydlig modellering, successivt minskat stöd, relevanta visualiseringar, meningsfull interaktivitet och återkoppling. Undvik onödig kognitiv belastning.
- Definitioner och satser före tillämpning; uppgift och relevant figur före facit; fullständig lösning efter avsiktlig handling. Ingen parallell mindmap; gamla genomgångsfilmer är källmaterial, avsedda demonstrationer bevaras; fullständigt Socrative-namn och exakt kod när det finns i originalet.
- Arbetsvy med korrekt arbetskrav och visa/dölj lektionsspecifik sammanfattning. Återkoppla samtliga mål i avslutningen.
- Kombinatorik: tydlig och konsekvent n/k-notation; vid repetition utan ordning kort, konkret exempel och en huvudformel.
- Granska varje lektion mot samtliga 25 avsnitt i kravspecifikationen. Oberoende räknekontroll, faktisk visuell inspektion och webbläsartester i 390×844, 768, 1280×800 och 1920×1080, inklusive klassrumsvy. Dokumentera saknade källor, avvikelser och blockerande fel.
- Arbeta i undervisningsordning enligt lärarens mandat. Ändra inte andra kurser utan uppdrag. Verifiera Actions och Pages efter publicering; publicering är inte bevis på källtrohet eller lärandeeffekt.

De sju redan publicerade pilotlektionerna ska också omgranskas mot 1.0. En grön tidigare testomgång är inte ett fullständigt godkännande enligt de nya kraven.

## Avgränsning av webblektioner

Lärarbeslut 2026-12-02: skapa webblektioner för undervisningstillfällen där eleverna ska lära sig. Extra, räknestugor och veckokoll behöver inga egna webblektioner. Veckokollets länk visar läraren själv. För talföljderna 15–19 jämför Codex filmerna efter publicering enligt lärarens beslut; övriga kvalitetskrav gäller.

## Permanent standard: motiveringar och Veckokoll (lärarbeslut 2026-12-03)

- Gäller hela kursen, även redan publicerade lektioner. Komplettera befintliga genomgångar i undervisningsordning; skapa aldrig parallella lektioner. Lägg korta förklaringar, härledningar och bevis direkt vid det samband som introduceras; behåll originalets matematiska norm, tänketid och fullständiga mellanled. Längre motiveringar får öppnas vid behov.
- Inventera varje faktiskt Veckokoll mot aktuell planering och tillgängliga original-PDF:er, filmer, transkriberingar och tidigare bedömningsunderlag. Skilj tidigare års belagda innehåll från aktuell fastställd omfattning. Gissa inte och publicera aldrig bedömningsuppgifter eller facit.
- Använd lärarens godkända mönster i PR #377: vid Veckokollets ordinarie position, en fet rubrik, kort beskrivning och diskret nedåtpil per verifierad innehållspunkt. Alla punkter är stängda initialt; inom ett Veckokoll stängs föregående punkt när nästa öppnas. I utfällt läge: kort motivering/härledning/bevis med läsbara mellanled, därefter frivillig direktlänk ”Öppna i lektionen” till rätt bild och vid behov öppnad motivering. Eleven ska kunna förstå sambandet utan att lämna planeringen. Matematik och notation ska matcha lektionen exakt; verifiera även villkor. Ingen separat formelbank eller ovidkommande teori.
- Behåll datum, tider, positioner, bedömningsformer och övrig planering. Differentialekvationernas Veckokoll är villkorat; Andra chansen använder samma repetitionsunderlag utan att tilldelas obekräftat innehåll. Extra, räknestugor och Veckokoll får inga egna webblektioner.
- Granska ett Veckokoll och dess lektioner i taget: dokumentera källkarta, matematik och metodtrohet, naturlig placering, kognitiv belastning, identisk matematik i planering och lektion, stängt startläge, exklusiv öppning, direktlänkar och läsbarhet. Regressionstesta och inspektera renderade elev- och klassrumsvyer på alla fyra föreskrivna storlekar. Grön CI ersätter inte visuell granskning. Publicera först efter godkända kontroller och verifiera Pages. Redovisa uttryckligen varje kvarstående kontroll.


## Dynamiska visualiseringar (lärarbeslut 2026-12-15)

Följ [gemensam visualiseringsstandard](../AGENTS.md#dynamiska-visualiseringar-och-successiv-uppbyggnad--alla-fem-kurser-lärarbeslut-2026-12-15) och tillägget 2026-12-15 i [Ma5:s kravspecifikation](../granskning/ma5-27-kravspecifikation.md). Matematiska representationer och fullständiga algebraiska kedjor ska kunna byggas upp successivt där det behövs. Reglage uppdaterar grafik och matematik samtidigt, tidsstyrda animationer kan pausas, stegas, repeteras och återställas. Visuell och ämnesmässig slutgranskning blockerar färdigstatus vid brist. Behåll lärarens metod, bevisvillkor, tänketid och NOKflex-krav.
