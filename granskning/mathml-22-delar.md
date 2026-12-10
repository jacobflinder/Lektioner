# MathML – samtliga kurser, 22 delar

Beslut av Jacob 2026-12-06. Repo: jacobflinder/Lektioner. Detta är arbetsjournal och överlämningspunkt, inte ett slutgodkännande. Läs AGENTS.md och kursens egna AGENTS/kravspecifikationer först. Elevsidan är inte en källa till att originalet är korrekt återgivet. Ändra inte matematisk/fysikalisk metod, lösningsordning, värden, elevaktiviteter eller facit för att åtgärda typografi. Avvikelse kräver dokumentation och godkännande enligt AGENTS.md.

## Avgränsning, uttryckligt lärarbeslut 2026-12-06
Detta är en matematisk typografi-/MathML-rättning av tidigare källgranskade lektioner. Originalen fanns vid skapandet; ny sökning efter original-PDF/filmer ingår inte. Befintlig lektion och tidigare källkarta är baslinje för att bevara alla metoder, uttryck, värden, lösningsled, uppgifter, elevaktiviteter och tänketid. Att originalen inte kan återöppnas stoppar inte en ren typografireparation. Dokumentera verkliga innehållskonflikter separat. Detta ersätter tidigare krav i denna journal på ny originalgranskning för denna avgränsade rättning.

## Bindande typografikrav
All matematisk notation ska vara semantisk och läsbar MathML i det faktiskt renderade gränssnittet: även inline i löpande text, rubriker, givna värden, målsättningar, frågor, svarsalternativ, återkoppling, diagram, axlar, modeller, reglage, tabeller, facit, lärarvy och arbetsvy samt repetition i planering. Korrekt fungerande LaTeX-rendering till MathML kan accepteras om den faktiskt ger korrekt semantisk MathML. Använd inte rå Unicode-index/exponenter, vanlig kursiv eller snedstreck som ersättning för matematik. Enheter upprätta, variabler kursiva, korrekta operatorer och mellanrum, riktiga mfrac/msub/msup/msqrt/mroot m.m. Separera oberoende ekvationer och bevara alla avgörande mellanled. SVG/Canvas-etiketter kräver visuell och semantisk kontroll; skapa vid behov HTML/MathML-overlay eller en robust SVG foreignObject-lösning som provas även i Safari/WebKit. Vanliga sidnummer, uppgiftsnummer, datum, klockslag, ordningsnummer och rena navigationssiffror är inte matematiska uttryck. För enkla axeltickar och symboler: kontrollera betydelsen och dokumentera eventuella verkliga tekniska begränsningar; markera inte undantag som godkända på eget initiativ.

## Status per del
Avstämd 2026-12-10; tabellen redovisar det avgränsade MathML-spåret och status för retroaktiv QA. Inte ett nytt ämnesgodkännande. Full gemensam slutregression och fysisk Spotlight 2 redovisas separat. Se lektionsregistret för individuella belägg.
| Del | Kurs | Avgränsning | Inventerade lektions-/aktivitetssidor | Status |
|---:|---|---|---:|---|
| 1 | Fy2 | kapitel-4 | 16 | 16/16 publicerade; 22F1–F4: Chromium/WebKit 8/8 per underdel; senaste gemensamma slutverifiering kvar |
| 2 | Fy2 | kapitel-3 | 11 | 11/11 publicerade; 22F5–F7B: Chromium/WebKit 8/8 per underdel; senaste gemensamma slutverifiering kvar |
| 3 | Fy1 | kapitel-2 | 4 | 4/4 publicerade; 22G1: Chromium/WebKit godkända, gemensam live PASS; slutregression kvar |
| 4 | Fy1 | kapitel-3 | 6 | 6/6 publicerade; 22G2: Chromium/WebKit godkända, gemensam live PASS; slutregression kvar |
| 5 | Fy1 | kapitel-4 | 13 | 13/13 publicerade; 22G3: Chromium/WebKit godkända, gemensam live PASS; slutregression kvar |
| 6 | Fy1 | kapitel-5 | 13 | 13/13 publicerade #502; för- och eftermatris 8/8, riktad efter-QA 13/13 och live PASS |
| 7 | Fy1 | kapitel-6 | 5 | 5/5 publicerade #500; 22G5 för- och eftermatris 8/8 PASS inklusive live |
| 8 | Fy1 | kapitel-7 | 5 | 5/5 publicerade #500; 22G5 för- och eftermatris 8/8 PASS inklusive live |
| 9 | Fy1 | kapitel-8 | 6 | 6/6 publicerade; 22G6: Chromium/WebKit godkända, gemensam live PASS; slutregression kvar; separat innehållsfråga #463 |
| 10 | Fy1 | kapitel-9 | 9 | 9/9 publicerade #499; 22G7 för- och eftermatris 8/8 PASS inklusive live |
| 11 | Ma3c | kapitel-1 | 15 | 15/15 publicerade och liveverifierade via #465; MathML/fokus/före-efter 120/120, 21/21 byteexakta filer, 30/30 live navigation; [deljournal](mathml-del-11-ma3c-kap1.md) |
| 12 | Ma3c | kapitel-2 | 10 | 10/10 publicerade och byteverifierade via #466; MathML/fokus/före-efter 80/80, 15/15 livefiler; [deljournal](mathml-del-12-ma3c-kap2.md) |
| 13 | Ma3c | kapitel-3 | 16 | 16/16 publicerade via #467, 128/128 före/efter och fokus, 32/32 livekontroller; [deljournal](mathml-del-13-ma3c-kap3.md) |
| 14 | Ma3c | kapitel-4 | 9 | 9/9 publicerade via #468, 72/72 premerge-QA, Pages, 18/18 live navigation och 15/15 byteexakta filer godkända; [deljournal](mathml-del-14-ma3c-kap4.md) |
| 15 | Ma4 | kapitel-1 | 15 | 15/15 publicerade via #469, 120/120 före/efter och fokus, live verifierad; [deljournal](mathml-del-15-ma4-kap1.md) |
| 16 | Ma4 | kapitel-2 | 12 | 12/12 publicerade och liveverifierade via #470, 96/96 före/efter- och fokusfall, 24/24 livekontroller; [deljournal](mathml-del-16-ma4-kap2.md) |
| 17 | Ma4 | kapitel-3 | 7 | 7/7 publicerade #472; slutheadens 8/8 PASS efter riktat WebKit-omtest, tidigare live PASS |
| 18 | Ma4 | kapitel-4 | 15 | 15/15 publicerade #473; 8/8 PASS och live PASS; riktad rättning av polär multiplikation/division i #501 mergad, gemensam live PASS |
| 19 | Ma5 | kapitel-1 | 10 | 10/10 publicerade #474; 90 bilder; 8/8 QA [48233730931](https://github.com/jacobflinder/Lektioner/actions/runs/48233730931); exakt live [48239868049](https://github.com/jacobflinder/Lektioner/actions/runs/48239868049) |
| 20 | Ma5 | kapitel-2 | 13 | 13/13 publicerade #475; 118 bilder; 8/8 QA [48233745973](https://github.com/jacobflinder/Lektioner/actions/runs/48233745973); exakt live [48239868049](https://github.com/jacobflinder/Lektioner/actions/runs/48239868049) |
| 21 | Ma5 | kapitel-3–4 | 10 | 10/10 publicerade #476; 94 bilder; 8/8 QA [48233758774](https://github.com/jacobflinder/Lektioner/actions/runs/48233758774); exakt live [48239868049](https://github.com/jacobflinder/Lektioner/actions/runs/48239868049) |
| 22 | Alla | planeringar + slutkontroll + Fy2 kap 5 grupparbete | 1 | 22A–H publicerade; G4/G5/G7/H eftermatriser 8/8; 22I första fulla live-matris 223/223 lektioner i åtta miljöer; två Ma5-navigationer underkända i 390, rättnings-PR #504 |

Summa 221 inventerade lektions-/aktivitetssidor och fem kursplaneringar enligt översikterna. Fy2 kapitel 5-grupparbete ligger i del 22 så att inget glöms. Fy2 kapitel 1–2 saknade publicerade lektionslänkar vid inventeringen; kontrollera åter om de tillkommit. Fy1 PhET-PDF ligger utanför HTML-inventeringen men måste kontrolleras separat om typografikravet tillämpas där. Inventeringen var en statisk kontroll, inte ett bevis för att alla träffar är renderade fel eller att alla fel hittats. Del 1 genomförd i Chromium och verifierad live; separat WebKit-verifiering kvar som övergripande kontroll i del 22. Inga påståenden om ny fullständig originalgranskning.

## Rättningsflöde per del
1. Hämta senaste main; kontrollera öppna PR och parallella arbeten. Skapa separat branch per del. Arbeta inte på gamla main-snapshots eller över andra ändringar.
2. Inventera samtliga lektionsvägar från aktuell kursöversikt, alla relevanta HTML/JS/JSON/CSS och generatorer. Spara per lektion: fil, bild/element, exakta före-uttryck, avsedd MathML, tillstånd, status. Jämför med befintlig tidigare källgranskad lektion och källkarta; kontrollera att innehåll och metod inte ändras. Ny originalgranskning ingår inte enligt uttryckligt lärarbeslut.
3. Bygg semantisk MathML explicit eller med en strikt verifierad hjälpfunktion. Undvik en global regex som chansar på betydelsen i svensk prosa. Behåll siffror, tecken, villkor, parenteser, enheter och lösningskedjor. Ingen ny metod i typografireparationen. Lösning visas först på samma sätt som före.
4. Kör befintliga browser-QA från .github/workflows och lägg till gemensam regressionskontroll av textnoder UTANFÖR math, inte bara antal math-element. Testa alla bilder, svar/återkoppling, reglage i min/mitt/max och gränsfall, tabelluppdateringar, lärar-/elev-/arbetsvy, figurer och skärmdumpar i 390, 768, 1280, 1920 px. Kontrollera även WebKit där möjligt. En maskinell träff är en kandidat; granska manuellt och dokumentera eventuella falska positiva, utan att försvaga testet.
5. Kontrollera källtrohet, matematiska/fysikaliska samband, tillgänglighet, att inga synliga facit visas för tidigt och att ingen formel klipps eller ger horisontell scroll. Markera status separat: inventerad / kodändrad / testad / källverifierad / granskad / mergad / Pages verifierad. Ingen slutgodkänning med blockerare.
6. Commit med lektion och regressionstest atomärt, öppna PR, kontrollera Actions och skärmdumpar; inga delversioner på main. Mergning först när grindarna är uppfyllda. Kontrollera Pages på live-URL och spara commit, PR, Actions-run, testresultat, datum, avvikelser och återstående fel per lektion.
7. Uppdatera denna journal i samma arbetsflöde. Ny chatt läser journalen och öppnar aktuell PR, hämtar senaste main och fortsätter från första ej verifierade del, inte från början. En publicerad lektion är inte automatiskt godkänd.

## Överlämning 2026-12-06
Del 1: #425, #427–432 är mergade, alla relevanta Chromium-QA och senaste live 47706227959 godkända. Se deljournal. Del 2 aktiv: #433, qa/mathml-fy2-kap3-vaxelstrom. Läs granskning/mathml-del-02-fy2-kap3.md samt #426 för aktuell status. Samordna befintliga automatiseringar/PR för Fy1 kap 2 och 4. Inga ändringar på main före godkända relevanta tester. Separat WebKit-verifiering förs till del 22, så att den inte fördröjer publicering av rena typografireparationer med godkänd Chromium- och livekontroll.

## Instruktion att ge ny chatt/Codex
"Läs AGENTS.md och granskning/mathml-22-delar.md i jacobflinder/Lektioner (om ej mergad, öppna qa/mathml-all-courses-22). Läs aktuell deljournal, PR och senaste main. Fortsätt från första ej färdiga del. Åtgärda alla typer av matematik utanför semantisk MathML, bevara Jacobs matematik, kör befintliga och nya webbläsartester, publicera bara efter full verifiering och dokumentera varje lektion och nästa steg. Ändra inte status till klar utan belägg."

## Överlämning 2026-12-07
Del 2: #433 och #435 mergade, live 47754263631 godkänd för båda. Postmerge kapitel-QA 47754263943 pågår. #436 aktiv (head c3c9d7372fd5e2f783dceda23f41fa5bb7a6d72f, PR-QA 47754599932); se deljournal för återstående arbete. För visuell kontroll: hämta Actions-artefakten med GitHub-anslutningens download_workflow_artifact; ZIP-filen monteras i /mnt/data. Läs PNG-filerna med container/PIL, visa och inspektera skärmdumparna direkt. Stanna inte vid konstaterandet att arkivet finns. Arbeta på andra oberoende lektioner medan CI pågår.

2026-12-07 senare: #436 och #437 mergade och live 47757323310 godkänd för båda, postmerge 47757323117 pågår. #438 head 0cb4de845ba3a375d44056add31131e7b1854307, ny CI. Läs deljournalen för kvarvarande inline-/WebKit- och visuell kontroll. Del 2 inte slutgodkänd.

## Aktuell överlämning – Fy1 kapitel 2
Se [del 3](mathml-del-03-fy1-kap2.md). Arbetsgren qa/mathml-fy1-kap2-samlad samlar fyra öppna PR:er. Kontrollera #426 för senaste status. Inte publicerat.


## Aktuell avstämning 2026-12-07 – del 9 mergad
Äldre överlämningar ovan är historik. Status i tabellen avstämd mot #426, aktuella PR och main. Del 1–8: 73 sidor tidigare verifierat publicerade. Del 2 #455, merge e78a875c, live 47821239511; del 3 #447 merge 9ba373f, live 47794760665; del 4 #448 merge 0ebd9a1, live 47788415698. Samlad del 1–6 live 47809223375; del 7 live 47815195474, full regression 47815195513; del 8 live 47826630726, full gren-QA 47825644021, postmerge full avbruten. WebKit återstår i del 22; inte globalt slutgodkänt.

Del 9 #458: exakt testad head 9048a2a0b1daea36bca382faabe78c9078291cfc, merge 77034b03bbfec438bff9f8eb17c5daa5afac1273. Riktad QA [47845407496](https://github.com/jacobflinder/Lektioner/actions/runs/47845407496) 6/6 success, full grenregression [47845407210](https://github.com/jacobflinder/Lektioner/actions/runs/47845407210) success. Visuell QA från tidigare dokumenterade slutartefakter (ej ny egen bildinspektion). Samtliga sex är mergade, live ännu ej bekräftad:

| Lektion | Typografiarbete | Slutartefakt enligt #426 | Gren-QA | Live |
|---|---|---|---|---|
| Coulombs lag | Modellvärden, SVG, lärarstödets tidigare publicerade teckenkonvention | Samlad artefaktuppsättning i #426 | PASS | Pågår |
| Potential | Modell, etiketter, korrigerad överlappning bild 5/6 | Samlad artefaktuppsättning i #426 | PASS | Pågår |
| Elektriska fält | Dynamiska symboler, belopp, minsta källavstånd | Samlad artefaktuppsättning i #426 | PASS | Pågår |
| Elektriska kretsar | Semantiska ström-/spänningsetiketter, lärarstöd | Samlad artefaktuppsättning i #426 | PASS | Pågår |
| Effekt | Resistansetikett, överlappning bild 4/5, geometrisk regression | Samlad artefaktuppsättning i #426 | PASS | Pågår |
| Serie/parallell | Modellvärden, etiketter, lärarstöd | Samlad artefaktuppsättning i #426 | PASS | Pågår |

Postmerge riktad 47862230940, full 47862230865, live 47862230816 pågår. Ingen slutgodkänning före livekontroll. Del 10 #459 redan påbörjad i separat gren av parallell körning; ingen merge före verifiering av del 9. Inga nya original-PDF/filmer sökta.


### Uppföljning av del 9 – live och verklig rest
Live [47862230816](https://github.com/jacobflinder/Lektioner/actions/runs/47862230816) success för 77034b03: jobblogg 146779071935, samtliga sex sidor PASS i 390 och 1280 px (12/12). Riktad postmerge [47862230940](https://github.com/jacobflinder/Lektioner/actions/runs/47862230940) success; bred postmerge 47862230865 följs. Egen visuell kontroll av Coulomb-artefakt 16072470403, mobil och desktop, fann råa uttryck i startfrågor, givna värden, lösningsled, modellåterkoppling och metodstöd. Atomär rättningscommit `4f7cdfde9c421ee4f4ceb02221b05b6e3ff68e00` i [#461](https://github.com/jacobflinder/Lektioner/pull/461): fem filer, semantiska inline-noder, bråk, potenser och enheter; utökade DOM- och modellgränsfallstester. Riktad 47863292056 och bred 47863292006 inväntas. Coulomb ej slutgodkänd, inte heller del 9 som helhet; kontrollera nya artefakter och live efter eventuell merge. Samtliga sex publiceringsrader ovan har nu live PASS 390/1280 för #458, inklusive Coulombs dåvarande version. WebKit återstår.


### Del 9 – slutrest efter #461
Se [deljournal för Fy1 kapitel 8](mathml-del-09-fy1-kap8.md) med lektionsvis inventering, ändringar och bevis. Innehållsfråga separat #463. Äldre status ovan är historik. Ingen merge av #459 före del 9:s verifiering.


### Del 9 – verifierad slutleverans 2026-12-07
#462 mergad b9fc1952d926b16cdc3766abd9befdfa6e03dc0c. Riktad QA 47877619472 6/6, full gren-QA 47877619310 success; identiskt git-träd 63700cbb93dc0b537e8ccc2fcf056a608b518e6d efter merge. Live 47881819925 success, 533/533 filer exakt match och 12/12 kapitelkontroller i mobil/desktop, 68/68 bilder navigerbara. Visuell granskning i mobil och projektor, 607 semantiska figuretiketter per bredd i fyra bredder. [Deljournal](mathml-del-09-fy1-kap8.md) har exakta jobb, bildartefakter och lektions-URL:er. 79/221 inventerade sidor publicerade/verifierade inom Chromium/Pages-spåret. WebKit/Safari i del 22, separat innehållsfråga #463. Del 10 #459 hålls separat.


### Del 10 – verifierad leverans 2026-12-07
#459 mergad `d8fd4b4c053472bf600dd0eccd82beb0af0e8d3f`, testad head `15bfa9da74ee5569bbc671a529491d8f9eeb384a`. [Riktad QA 47894649854](https://github.com/jacobflinder/Lektioner/actions/runs/47894649854) 8/8, [full gren-QA 47894649711](https://github.com/jacobflinder/Lektioner/actions/runs/47894649711) success, inklusive projektorlayout. [Pages 47898765314](https://github.com/jacobflinder/Lektioner/actions/runs/47898765314) success, [live 47898770137](https://github.com/jacobflinder/Lektioner/actions/runs/47898770137) success: exakt 533/533 filer, 378 browserkontroller för 189 sidor, noll layoutvarningar, 18/18 kontroller för kapitel 9 (102 bilder). Postmerge riktad 47898770220: 7/8 success, 1 pågående vid dokumentation; bred postmerge 47898770709 separat pågående. Egen visuell inspektion av alla nio lektioners slutartefakter och projektorvyer. 88/221 sidor publicerade/verifierade inom Chromium/Pages-spåret. Ny originalgranskning ej ingående enligt lärarbeslut; WebKit/Safari i del 22. Nästa del 11, Ma3c kapitel 1, inte påbörjad i denna körning.


## Tillägg 2026-12-07 – gemensamt pedagogiskt fokusläge

MathML-statusen i tabellen ovan är oförändrad. Ett andra granskningsspår för samtliga fem kurser är beställt enligt [bindande fokuskrav](fokuslage-kravspecifikation.md). Vid beslutet: **MathML 10/22 delar, 88/221 sidor; fokusläge 0 godkända lektioner**. Del 1–10 (88 sidor) ska återbesökas för fokus; del 11–22 får båda granskningsspåren. Separat lektionsvis inventering, status, bevis och restlista i [fokusläge-register.md](fokuslage-register.md). Läs registret vid varje överlämning, även om annan chatt/automation driver MathML. Ingen försvagning av MathML, källtrohet, regression eller publiceringsgrind. Pilot fem kurser före breddinförande.


## Tillägg – obligatorisk före/efter-kontroll 2026-12-07

Följ [innehållsjämförelsen](innehall-fore-efter.md) per lektion. Del 1–10 återkontrolleras mot respektive dokumenterade föreversion i samband med fokusuppföljningen; del 11–22 granskas före ny publicering. Befintlig MathML-status behålls, men tidigare gröna tester räknas inte automatiskt som bevis på den nya kontrollen. Redovisa saknade/ändrade/tillkomna innehållspunkter, före-/eftercommit och renderade bevis separat.


## Fokusläge: pilot publicerad

PR #464 mergad och Pages verifierat enligt [fokusregistret](fokuslage-register.md). Fem pilotlektioner passerade 40/40 funktion, 40/40 före/efter och 40/40 livefunktion; 218 kandidater kvar för fokus. Fortsätt del 11 med båda spåren och separat dokumentation av bevarat innehåll. Fysisk Spotlight 2 återstår. Pilotstatus ändrar inte tidigare MathML-status.


## Del 11 – publicerad och verifierad

15 lektioner, 151 bilder, 120/120 lektionsfall i båda webbläsarna och fyra storlekar. [Deljournal](mathml-del-11-ma3c-kap1.md), [PR #465](https://github.com/jacobflinder/Lektioner/pull/465), [QA 47931236008](https://github.com/jacobflinder/Lektioner/actions/runs/47931236008), [live 47932936932](https://github.com/jacobflinder/Lektioner/actions/runs/47932936932) och [ordinarie live QA 47932771732](https://github.com/jacobflinder/Lektioner/actions/runs/47932771732) godkända. 103/221 MathML-sidor publicerade (WebKit del 1–10 kvar i del 22); 19/223 fokusintegrerade med verifierad funktion och publicering, inklusive fyra övriga tidigare piloter, vilka ska uppdateras i respektive ordinarie del. Nästa del 12, Ma3c kapitel 2. Ingen separat pilotomgång. Fysisk Spotlight 2 och native select-plattformstext redovisas separat. Ingen ny bevakning.


## Del 12 – publicerad och verifierad

10 lektioner, 102 bilder, 80/80 lektionsfall i båda webbläsarna och fyra storlekar. [Deljournal](mathml-del-12-ma3c-kap2.md), [PR #466](https://github.com/jacobflinder/Lektioner/pull/466), [full premerge QA 47996989731](https://github.com/jacobflinder/Lektioner/actions/runs/47996989731), [Pages 47998101307](https://github.com/jacobflinder/Lektioner/actions/runs/47998101307) och [live-byte-QA 47998102333](https://github.com/jacobflinder/Lektioner/actions/runs/47998102333) godkända. 15/15 livefiler exakt match. 113/221 MathML-sidor publicerade/verifierade inom respektive spår, 29/223 fokusintegrerade och byteverifierade (inklusive tidigare piloter). [Ordinarie webbplats-QA 47998102366](https://github.com/jacobflinder/Lektioner/actions/runs/47998102366) success: 533/533 filer, 189 lektioner, 378 browserkontroller, noll layoutvarningar. Del 12: 20/20 live navigation i 390 och 1280, 102 lektionsbilder per bredd. Nästa del 13, Ma3c kapitel 3. Fysisk Spotlight 2 återstår separat; ingen ny originalomsökning. Ingen schemalagd bevakning.

## Del 14 – publicerad och liveverifierad
9/9 lektioner, 92 bilder, 72/72 före/efter- och fokusfall. [PR #468](https://github.com/jacobflinder/Lektioner/pull/468), [deljournal](mathml-del-14-ma3c-kap4.md). 122/221 MathML-sidor, 38/223 fokusintegrerade och liveverifierade (inklusive tidigare piloter). Del 13 och 15 är ännu inte slutgodkända.

## Del 13 – publicerad och liveverifierad
#467 mergad `b34068b86a7827f796c02769bcb1e1e2b5eaba71`. Testad head d6f9d39b; 16 lektioner, 170 bilder, 128/128 lektionsfall i fyra bredder och båda webbläsarna, kapitelregression 48029629606 och ordinarie QA 48029629491 godkända. [QA 48029629488](https://github.com/jacobflinder/Lektioner/actions/runs/48029629488), [live 48033584806](https://github.com/jacobflinder/Lektioner/actions/runs/48033584806). Livejobbet verifierade 535 filer, 189 sidor, 378 browserkontroller och 0 layoutvarningar, inklusive 32/32 kontroller för kapitel 3 (integralberäkning har avvikande navigeringsmotor och kontrollerades bild för bild i premerge). Per-lektion och visuell evidens i [PR-kommentar 7513086767](https://github.com/jacobflinder/Lektioner/pull/467#issuecomment-7513086767). 138/221 MathML-sidor, 54/223 fokusintegrerade och liveverifierade inklusive tidigare piloter; fysisk Spotlight 2 separat. Del 15 #469 arbetar vidare med sista typografiresterna på 7cf292b.

## Del 15 – publicerad och liveverifierad
#469 mergad `cce8e598486cf79d691f583d665a224aa67a2eda`. Testad head 7cf292b; 15 lektioner, 151 bilder, 120/120 lektionsfall i fyra bredder och båda webbläsarna. [QA 48034588427](https://github.com/jacobflinder/Lektioner/actions/runs/48034588427), [live 48036164275](https://github.com/jacobflinder/Lektioner/actions/runs/48036164275). Kapitel-, repetitions- och bred Ma4-QA gröna, även postmerge. Första liveförsöket fick HTTP 503 i Ma3c kapitel 4; omtestets jobb 147380062392 verifierade exakt mergecommit, 536 filer, 189 lektioner, 378 browserkontroller och 0 layoutvarningar. Visuell evidens och avgränsningar i [PR-kommentar 7513455616](https://github.com/jacobflinder/Lektioner/pull/469#issuecomment-7513455616). 153/221 MathML-sidor, 68/223 fokusintegrerade och liveverifierade inklusive tidigare piloter. Del 16 #470 påbörjad från `cce8e598486cf79d691f583d665a224aa67a2eda`. Fysisk Spotlight 2 separat.

## Del 16 – publicerad och liveverifierad
#470 mergad `c62b088cfabc1dcc58647bb49bbb4449239c8e13`. Testad head 665cbd08: 12 lektioner, 130 bilder, 96/96 lektionsfall och 593 interaktionssteg per browser/bredd (4744 totalt). [QA 48055038931](https://github.com/jacobflinder/Lektioner/actions/runs/48055038931), [live 48056829639](https://github.com/jacobflinder/Lektioner/actions/runs/48056829639). Kapitel-QA 48055038963, repetitions-QA 48055038802 och bred Ma4-QA 48055038877 gröna före merge. Livejobbet 147444401323 verifierade exakt mergecommit, 537 filer, 189 sidor, 378 browserkontroller och 0 layoutvarningar, inklusive 24/24 för del 16. [slutgranskning](https://github.com/jacobflinder/Lektioner/pull/470#issuecomment-7516450729); [deljournal](mathml-del-16-ma4-kap2.md). 165/221 MathML-sidor, 80/223 fokusintegrerade och liveverifierade inklusive tidigare piloter. Fysisk Spotlight 2 och native select-plattformstext redovisas separat. Ingen ny originalomsökning. Nästa del 17.

## Del 16 – efterkontroll stängd; del 17 påbörjad
#471 mergad `d913b59844bae049e16e98f693a5aec9ab364758`. Samtliga fyra mergecommitkontroller gröna (48067257710, 48067258322, 48067257858 och [live 48067257683](https://github.com/jacobflinder/Lektioner/actions/runs/48067257683)). Live 24/24 för del 16, 537 filer totalt, 378 browserkontroller, 0 layoutvarningar. Del 17 #472 skapad som draft från exakt denna baslinje: sju integrallektioner, 70 bilder. Ingen publicering av del 17 innan samtliga egna granskningsgrindar passerat. Ingen ändring av publicerade totalsiffror.


## Del 19–21 – slutpublicering 2026-12-09

Del 19 `303df4133e0e1c469d02c4c107e69a2c3bd9c7d8`, del 20 `9100714ebfd9286f610d5eb68da2111c175b9666`, del 21 `8448301d05dbabd0b7a741735f421f1066515436`. Publiceringsordning bevarad; del 19 och 20:s livepiloter godkända före nästa merge. Del 21:s två sista QA-filer ändrar inte den redan godkända elevkoden. Gemensam [exakt HTTPS-kontroll](https://github.com/jacobflinder/Lektioner/actions/runs/48239868049) PASS: 52/52 filer, 33 lektionssidor samt 19 lokala beroenden. Ingen ny originalgranskning enligt lärarbeslut 2026-12-09; före/efter jämför befintliga webblektioner, metod och innehåll bevaras. Samtliga tre delmatriser 8/8. Del 22 fortsatt orörd. Fysisk Spotlight 2 och klassrumsprövning separat.

## Del 22 – påbörjad enligt lärarbeslut 2026-12-09
Del 22A Ma3c-planering färdig, publicerad och liveverifierad i [#477](https://github.com/jacobflinder/Lektioner/pull/477). [Deljournal](mathml-del-22a-ma3c-planering.md). Del 22B Ma4-planering i [draft #478](https://github.com/jacobflinder/Lektioner/pull/478), ännu inte publicerad: 334 inline-uttryck, 73 gradtal, en enhet, sju dynamiska formelrättningar samt 331 SVG-etiketter. Chromium 4/4 godkända före sista WebKit-rättning; två långa etiketter i rotationsvolymen flaggade. Head `762771254e5cb9ee648017b4c5c297ba68e4dbe1` med breddrättning och [ny matris](https://github.com/jacobflinder/Lektioner/actions/runs/48247028930). Kvar: 22B slutkontroll och publicering; 22C Ma5-planering; 22D Fy1-planering; 22E Fy2-planering; 22F Fy2 retroaktiv MathML/fokus/WebKit; 22G Fy1 retroaktiv MathML/fokus/WebKit; 22H nytillkomna lektioner och Fy2 kap5; 22I gemensam slutkontroll. Inga nya originalkrav för redan producerade lektioner om metod och innehåll förblir identiska. Del 22 som helhet är inte färdig.

## Del 22 – fortsättning 2026-12-09
22A–D publicerade och liveverifierade (4/9 underdelar). 22B [#478](https://github.com/jacobflinder/Lektioner/pull/478), merge `6ffebe56704f8fc75f3095326647df364dd976bb`, matris 48249063874 och live 48250726121 (8/8 vardera). 22C [#479](https://github.com/jacobflinder/Lektioner/pull/479), merge `84448b28ff9a2d553e2e101536a4f1768b8fc46c`, matris 48249375827 och live 48250864430. 22D [#480](https://github.com/jacobflinder/Lektioner/pull/480), merge `4f1aabd0fcd79bb75eabffaf8e830554b9440623`, matris 48249779260 och live 48250979996. B–D visuellt kontrollerade; metod, befintliga repetitionstexter, pass, prov, uppgifter och länkar bevarade. Ma5:s ännu saknade repetitionskort för andra Veckokoll tillhör separat innehållsuppdrag.
22E [draft #481](https://github.com/jacobflinder/Lektioner/pull/481): 230 inline-uttryck, 196 figuretiketter (78 distinkta), 42 repetitionskort och 179 befintliga blockformler, 72 pass och 33 figurer. Första matris 48251786151: Chromium 4/4 och ordinarie planeringskontroll 48251786029 godkända; WebKit flaggade Δf i fotoeffektgrafen. Riktad etikettboxrättning `d374ea842c6a16413030ad0b5e7d9e5dc335ffc7`; omtest och visuell kontroll krävs. Ej publicerad. Därefter 22F–I enligt föregående avsnitt. Ingen ny originalgranskning i denna avgränsade typografi-/fokusinsats. Fysisk Spotlight 2/klassrum separat.

## Del 22E klar – 22F1 påbörjad
22E publicerad [#481](https://github.com/jacobflinder/Lektioner/pull/481), merge `ff8403f69e060985ce4235e3a6b0e974ee5d889a`. Slutlig [matris 48254859862](https://github.com/jacobflinder/Lektioner/actions/runs/48254859862) 8/8, ordinarie planeringsregression 48254859795 PASS, [exakt live 48255645049](https://github.com/jacobflinder/Lektioner/actions/runs/48255645049) PASS. Visuellt granskade 42 WebKit-mobilkort och slutlig fotoeffektgraf 390/1280; två etikettplaceringar förbättrade. Alla fem planeringarna 22A–E publicerade och liveverifierade. 22F1 draft [#482](https://github.com/jacobflinder/Lektioner/pull/482) head `32c9528a9eef4999e8348c134baac91f07561e08`: åtta lektioner med gemensam kapitel 4-motor, 91 bilder, fokusadapter och exakt före/efter-test. [Matris 48255984684](https://github.com/jacobflinder/Lektioner/actions/runs/48255984684) pågår; övriga Fy2-motorer, historisk MathML-före/efter, Fy1, nytillkomna sidor och slutkontroll återstår. Ej godkänd 22F.

## 22F1 klar – 22F2 mergad – 22F3 påbörjad
22F1 [#482](https://github.com/jacobflinder/Lektioner/pull/482) merge `46f86542066bf8d86ac9c78d1a92e4746a716d9c`, [slutmatris 48270519086](https://github.com/jacobflinder/Lektioner/actions/runs/48270519086) 8/8, [exakt live 48272246690](https://github.com/jacobflinder/Lektioner/actions/runs/48272246690) 8/8. Åtta Fy2-lektioner, 91 bilder, visuell mobilgranskning och historisk källjämförelse. 22F2 [#483](https://github.com/jacobflinder/Lektioner/pull/483) merge `2b5dfc41ab7b0f1eeac419c1b141e5bae081a8a5`, [matris 48272743154](https://github.com/jacobflinder/Lektioner/actions/runs/48272743154) 8/8, fem sidor och 27 bilder visuellt kontrollerade, live 48273460780 återstår. 22F3 draft [#484](https://github.com/jacobflinder/Lektioner/pull/484) head `e363e54fb66843224645eed9a0924b8c9c836d5b`, diffraktion nio bilder, tre reglage, [matris 48273346069](https://github.com/jacobflinder/Lektioner/actions/runs/48273346069) pågår. Därefter EM-vågor, befintlig interferenspilot, Fy2 kap3 och övriga avgränsningar. Del 22F inte klar som helhet; fysisk Spotlight 2 och full historisk renderjämförelse kvarstår.

22F2 nu publicerad och liveverifierad: 48273460780 8/8. Del 22F1–2: totalt 13 sidor, 118 bilder. 22F3 aktuell head `d6d9262f3c5abfb053f093030ba39bc092825cdd`: Chromium godkänd i tidigare två matriser; WebKit flaggar 1 px intern MathML-metrik i bild 8. Explicit mrow-gruppering och noddiagnostik tillagda; ny QA krävs. Ej publicerad 22F3.

## 22F3 publicerad – 22F4 omtest
22F3 [#484](https://github.com/jacobflinder/Lektioner/pull/484) merge `c613d2e96475573528f55ce1808f634ad11572c3`, matris 48274241932 8/8 och visuell mobilgranskning av nio bilder, fyra svar, modell. Exakt live 48304496119 först 6/8, riktat omtest 8/8 totalt. Ma3c del11, Ma5 del19–21 och Fy2 22F2 omtestade efter initialt avvikande byteversion av gemensam fokusmotor; 48304496169, 48304496019 och 48304496089 nu PASS. 22F1–3 totalt 14 sidor, 127 bilder. 22F4 [draft #485](https://github.com/jacobflinder/Lektioner/pull/485) 20 bilder, EM-vågor och interferens, första matris 48307257845 7/8; WebKit 390 flaggade 80 W i löptext. Lokal typografirättning `bd6d6cb5b02e6a8c64fcd2e6e556265544f8f472`, omtest 48307872334. Historisk källjämförelse mot b6609b7b5a6710735fdfa4d45bf8ffc0de761275: 20 bilder, oförändrade geometriska SVG-delar, externa länkar, räkneled och modellalgoritmer. Endast tidigare formatering av formler, avläsningar, etiketter (inklusive dynamisk våglängdsetikett flyttad 14 SVG-enheter) samt nu fokusintegration/mobiltypografi. Full historisk renderjämförelse och fysisk Spotlight 2 ej gjorda. Kap3 inventerat: 11 sidor, flera motorer (statiska bilder, dynamiska content.js och en återanvänd slidecontainer). Nästa etapp behöver motortrogna adaptrar, inte blanketändring. Ej färdig 22F4 eller hela 22F.

## 22F4 mergad – slutmatris och visuell kontroll
[#485](https://github.com/jacobflinder/Lektioner/pull/485), head `09bae0b9f89291677540cabba6215e2504a23956`, merge `8c442fedf9addabd6313e60cce4c9c4f4d6edec4`. Sista lokaltypografiska rättningen på EM bild 3: .practice .eq math .98em under 480 px; hela areaformeln ryms i svarsrutans innehållskant. [Slutmatris 48308755691](https://github.com/jacobflinder/Lektioner/actions/runs/48308755691) 8/8 PASS, 20 bilder × 8 miljöer = 160 bildkontroller, 100 interaktionssteg per miljö = 800; ordinarie kapitel-QA 48308755954 PASS. Visuell mobil- och desktopgranskning av alla 20 bilder samt öppnade svar (artefakter 16285542608, 16288370315); slutlig fullstorlekskontroll av EM bild 3 från 16288080256. Tre råtextträffar är förklarande löptext i anslutning till MathML. Oförändrade beräkningar, villkor, fulla lösningskedjor, bokuppgifter och modellalgoritmer enligt källjämförelsen. Full historisk renderjämförelse, fysisk Spotlight 2 och klassrumsprov återstår. Live-matris 48309433231 startad; ännu inte fullständigt verifierad. Kapitel 4: 16 sidor, 147 bilder mergade efter QA, 14 sidor/127 bilder tidigare liveverifierade. Kap3 inventerat, ej ändrat. Del 22F som helhet ej klar.


## 22F4 livegodkänd; 22F5 driftsatt; 22F6 i granskningsgren
22F4 [live 48309433231](https://github.com/jacobflinder/Lektioner/actions/runs/48309433231) 8/8 PASS efter omtest. Kapitel 4 totalt 16 sidor, 147 bilder. 22F5 [#486](https://github.com/jacobflinder/Lektioner/pull/486), merge `bb69705cfa02ce4efe3c8a4f1f26e84b15f6771f`, testad head `7c1734bcfacb6f6a5b8dda9a448c9ac4b7324944`. 10 bilder, 4 modeller, 76 interaktionssteg per miljö. [QA 48316955385](https://github.com/jacobflinder/Lektioner/actions/runs/48316955385) 8/8 PASS; riktad kapitel-QA 48316955413 och klassrum/repetition 48316955461 PASS. Visuell mobil/desktop 16292146277 och 16293930111, historisk källjämförelse mot 2bcc5eb7f5ed191b4e6b7811aa6e4aeba4813caa. Explicit mrow-gruppering utan ändrad matematik; SVG-metrik i lokala koordinater. [Pages 48318016659](https://github.com/jacobflinder/Lektioner/actions/runs/48318016659) deploy PASS. Första byteexakta kontrollen 48318017449 föll innan Pages deploy fick runner; omtest startat efter deploy, inte ännu PASS.

22F6 [draft #487](https://github.com/jacobflinder/Lektioner/pull/487), 26 bilder över magnetism, elektriska fält, räknestuga; klassrum/repetition, bevarad offlineexport, dynamisk återkoppling. Första matrisen 48318692979 fann befintlig måttetikett 4,0 cm utanför magnetism-SVG och falsk positiv synlighet för innehåll i stängd details. Rättat på `c5e6a720d97bd9ee4d99de129e20483e626ac035` och separat ledger; [ny matris 48320749497](https://github.com/jacobflinder/Lektioner/actions/runs/48320749497). Ej mergad. Nästa 22F7: sju dynamiska sidor, 98 bilder, [inventering](mathml-del-22f7-dynamiska-inventering.md). 22G–I och full historisk renderjämförelse/fysisk Spotlight 2 återstår. Inga felaktiga slutgodkännanden.


## Aktuell avstämning 2026-12-10 – 22G/H/I (ersätter äldre statusuppgifter)

MathML och fokus följs separat i deljournalerna och [lektionsregistret](fokuslage-register.md). Avgränsningen är typografi och fokus med befintliga tidigare källgranskade lektioner som baslinje; ingen ny fullständig originalgranskning. Alla sju Fy1-källgrenar och specialsidor har 8/8 dokumenterade matriser. G1–G3/G6 finns i main och tidigare gemensam live PASS [48523788157](https://github.com/jacobflinder/Lektioner/actions/runs/48523788157). G5/G7 är mergade i #500/#499 efter nya huvudgrensmatriser; senaste Pages/live inväntas. G4 och H har godkända källgrenar och visuellt belägg, men deras huvudgrensbaserade PR #502/#501 måste passera nya tester innan merge. 22I:s inventering är korrigerad för nio djupa Ma5-lektionsvägar och två navigationshubbar: 223 faktiska undervisningssidor och 29 navigationssidor på kontrollerad main, totalt 252 sidvisningar per miljö. Ny förprovning [48539400417](https://github.com/jacobflinder/Lektioner/actions/runs/48539400417) inväntas. Del 17: tidigare fullmatris och visuella belägg, slutheadens före/efter-matris avbruten; ordinarie regression och gemensam live PASS. Exakt evidenslucka ska följas upp. Inga nya elevfiler eller godkännanden i denna registerändring.


## Avstämning 2026-12-10 – eftermatriser och aktuell rest

[22G5 eftermatris](https://github.com/jacobflinder/Lektioner/actions/runs/48537927204) nu 8/8 PASS efter riktat omtest. #502 G4 publicerad, live 48555496712 PASS och riktad efter-QA 13/13; full eftermatris 48555496760 inväntas. 22H #501 8/8 PASS före merge. 22I lokal förprovning 48544226725 PASS. Äldre röda 22F-eftermatriser har 128/128 godkända browsersteg; 68 jobb föll endast i exakt livebytefas, se [slutjournalen](mathml-del-22i-slutkontroll.md). Aktuell inventering 223 lektions-/aktivitetssidor, 29 navigationssidor; ursprungliga 221-räkningen ovan är historisk. Inga nya original- eller hårdvarugodkännanden.


## Avstämning – samtliga elevpaket live, slutverifiering kvar

#501 mergad `bc04d0cabb3226b4231947b867ab5c9b25b43b57`; [gemensam live 48559228603](https://github.com/jacobflinder/Lektioner/actions/runs/48559228603) PASS 541/541 filer, 378/378 webbläsarkontroller, noll layoutvarningar. Full G4 eftermatris och bred Fy1-QA PASS. H:s detaljerade eftermatris 48559228350 inte färdig; två miljöer PASS, WebKit 1920 funktion PASS men äldre byteverifiering röd, fem köade. 22I #503 ändrar endast testkod och granskningsdokument; slutteststart kan ske parallellt med kvarvarande H-kontroller utan ändrade elevbytes. Se [slutjournal](mathml-del-22i-slutkontroll.md). Alla åtta miljöer, faktisk bildgranskning och individuell evidens kvar som krav före slutgodkännande. Ingen ny fysisk Spotlight-provning som blockerare enligt lärarbesked, ingen ny knappfunktion.


## Avstämning – första femkurs-slutkontrollen

Slutmatris 48566652171: 597/597 exakt live, 2012/2016 breda sidkontroller PASS; alla 223 lektions-/aktivitetssidor PASS i åtta miljöer. Två navigationssidor i Ma5 har dokumentbredd 397 respektive 522 vid 390. #504 rättar dem, full relevant branch-QA och efterföljande slutmatris krävs. 22H eftermatris 48559228350 nu 8/8 PASS. Kvarvarande fel och arbetsgång i [mobilrestjournalen](mathml-del-22i-ma5-mobilrest.md). Ingen ny originalgranskning eller ny fysisk hårdvarugrind, oförändrade skärmkrav.
