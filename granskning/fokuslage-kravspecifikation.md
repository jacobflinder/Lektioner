# Gemensamt pedagogiskt fokusläge – bindande krav

Lärarbeslut 2026-12-07. Gäller Ma3c (mato1c), Ma4, Ma5, Fy1 och Fy2, alla befintliga och framtida webblektioner. Detta är ett tillägg till MathML-granskningen, aldrig en ersättning eller förenkling av något tidigare krav.

## Funktion
- Första besöket: avstängt. Aktivering/avaktivering, inställningar sparas mellan lektioner och kurser på samma webbursprung.
- Vid aktivt fokusläge: inaktiva innehållsblock har 20 % synlighet som standard, aktiva 100 %. Klick växlar blockets tillstånd oberoende av andra block. Flera aktiva samtidigt.
- Textens färg/synlighet (inklusive MathML) och grafikens synlighet (bilder, SVG, grafer, illustrationer, animationer, canvas, inbäddade modeller) ändras, inte blockets bakgrund, textstorlek, layout eller placering.
- Reglage 5–100 %, återställ synlighet till 20 %, Visa alla, Tona ned alla. Huvudrubriken på varje slide är alltid fullt synlig. Vid faktiskt slidebyte börjar alla block på den nya bilden nedtonade; ingen återställning vid vanliga reglageuppdateringar eller återkoppling på samma bild.
- Lärarens ordinarie klassrumsutrustning är **Logitech Spotlight 2 i kombination med en vanlig Logitechmus** (förtydligande 2026-12-10). Fokusläget ska fungera med båda enheterna under samma lektion, utan lägesbyte, särskild musbindning eller återställning av fokusstatus vid växling mellan enheterna. Spotlight 2 används med sina ordinarie presentations-/pekarfunktioner; musen ska kunna klicka på valfria fokusblock och vanliga kontroller. Pekskärmsstöd kvarstår. Faktisk kombinationsprovning med lärarens fysiska utrustning är separat från simulerade webbläsartester.
- Interaktiva kontroller, länkar, facitknappar, animationer, modellreglage, navigation och formulär ska behålla sitt ursprungliga beteende. Klick på en sådan kontroll får inte kapas av fokusläget; använd blockets fria yta eller en tydlig separat fokuskontroll där det behövs. Ingen ändring av dold/visad-status, ARIA, details-open eller elevens facitsekvens. Dold lösning förblir dold även med Visa alla. Avstängt läge ska ge tidigare utseende och funktion bortsett från åtkomst till fokusreglaget.
- Gemensam CSS/JS där möjligt, dokumenterade adapterval för varje lektionsmotor. Ingen ny extern tjänst eller inloggning.

## Arbetsordning och verifiering
1. Inventera alla motorer och faktiska lektions-/aktivitetssidor, även specialmotorer och inbäddade modeller.
2. Implementera gemensam funktion separat från MathML-ändringar. Pilot i minst en representativ lektion per kurs; rätta funna fel innan breddinförande.
3. Testa med Chromium och WebKit i 390×844, 768×1024, 1280×800 och 1920×1080; mus och touch; aktivering, standard 20 %, två aktiva block, 5/100 %, återställning, visa/tona ned alla, huvudrubrik, slidebyte, sparade inställningar över kursgräns, inaktivering, oförändrade färger på bakgrunder/geometri, grafik och MathML, samt bevarad dold återkoppling och fungerande modeller/navigering. Kontrollera faktiska renderade skärmbilder. Bevara samtliga tidigare testkrav. Ingen publicering av fokusläge utan godkända relevanta tester; kontrollera faktiska Pages efter merge.
4. Redovisa MathML respektive fokusläge som två oberoende statusdimensioner per lektion och del. MathML del 1–10 är redan genomförda i Chromium/Pages-spåret och måste få separat fokusuppföljning. Del 11–22 får båda granskningsspåren; ingen tidigare status återställs. En inkluderad scriptfil eller grön pilot bevisar inte att en annan lektion har granskats. Läs och uppdatera [fokuslägets lektionsregister](fokuslage-register.md) vid varje del; registrera nytillkomna lektioner. Markera inte klart förrän den enskilda sidan kontrollerats.
5. Dokumentera per lektion: integration, funktionstest, visuell kontroll, liveverifiering, commit/PR/QA, kvarstående brister. Status för fysisk kombinationsprovning med Spotlight 2 och vanlig Logitechmus separat. Kursplaneringens MathML-repetition har kvar alla tidigare krav; fokusläget gäller lektionsbilder, inte automatiskt planeringens övriga innehåll.


## Innehåll får inte försvinna – obligatorisk före/efter-kontroll

Följ [gemensam innehållskontroll](innehall-fore-efter.md) för varje lektion. Vid ren fokusintegration: exakt jämförelse av befintlig kod och lektionsdata, plus renderad jämförelse av ursprunglig version mot fokus AV och fokus PÅ + Visa alla; testa alla bilder, visningssteg och återkoppling. Kontrollera att dold information fortfarande är dold och att den går att öppna som tidigare. Ingen ny färdigstatus eller publicering vid oförklarad differens.


## Godkänt klickbeteende för facit, länkar och kontroller (2026-12-07)

Läraren godkände pilotplanen: befintliga interaktioner har företräde. Vanligt text-, matematik- eller grafikblock växlar fokus. Visa lösning/återkoppling och Visa nästa steg ska öppna exakt ursprungligen avsett innehåll och ge det 100 % synlighet direkt, med ett klick. En nyöppnad lösning eller ett nyöppnat led blir ett självständigt fokusblock som kan tonas ned med ett senare klick. Tidigare synliga block behåller sitt tillstånd. Dölj lösning döljer som tidigare; återöppning ger 100 %. Knappar, länkar och modellreglage förblir fullt synliga och har oförändrade klickmål och funktioner. En länk ska öppnas med ett klick, inte växla fokus. Visa alla öppnar aldrig ett dolt facit; Tona ned alla påverkar endast redan synligt innehåll. Vid slidebyte nollställs fokusblocken, inte originalmotorns tillstånd utöver dess ordinarie beteende. Kontrollera detta i samtliga lektionsmotorer innan breddinförande, även med mus/touch.


## Pedagogiska fokusblock – godkänt 2026-12-07

Fokusgrupperingen följer genomgången, inte HTML-strukturen: ett sammanhängande teori-/resonemangsstycke, en punkt i en lista, uppgift skild från lösning, ett beräkningsled i taget, hel figur med tillhörande bildtext samt ett separat framklickat lösningssteg. Granska naturlig indelning bild för bild; inga nästlade fokusblock eller delvis tända meningar. Uppdatera respektive pilot tillsammans med dess ordinarie MathML-del, inte en separat pilotomgång. Del 11 innehåller Polynomfunktioner; övriga piloters tidigare fokusstatus är inte ett MathML-godkännande eller godkännande av den nya blockindelningen.

## Fysisk kombinationsprovning – Spotlight 2 + Logitechmus

På en representativ lektion per kurs: aktivera fokusläge, kontrollera 20 %, klicka med mus på två oberoende text-/matematik-/grafikblock, använd Spotlight 2:s ordinarie funktioner för pekning och bildväxling och återgå till musen. Kontrollera att enhetsväxling utan bildbyte bevarar fokusstatus, att ett faktiskt bildbyte återställer blocken enligt ordinarie krav, och att facit, steg, länkar, modellreglage, Visa alla, Tona ned alla och reglaget fungerar. Kontrollera även att Spotlight-markering/förstoring inte stör musens klickmål när funktionerna används tillsammans. Dokumentera den faktiska utrustningen, webbläsaren och resultatet. Godkänn inte hårdvaran enbart från Playwright-test. Detta är ett förtydligande av lärarens arbetsmiljö, inte en ändring av elevinnehåll eller tidigare webbläsarkrav.

**Lärarens besked 2026-12-10:** Kombinationen Spotlight 2 och vanlig Logitechmus fungerar redan i dagens undervisning och är inte ett problem. Ingen särskild hårdvaruanpassning eller ny fysisk provomgång är en blockerande del av MathML-/fokusleveransen. Bevara ordinarie pekar-, klick- och navigeringsfunktioner och slutför webbläsar-/livekontrollerna. Detta besked gäller befintlig arbetsmiljö, inte ett påstående om separat fysisk provning av varje ny lektionsversion.
