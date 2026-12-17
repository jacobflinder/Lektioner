# Arbetsprotokoll den 16 december 2026

Uppdraget omfattar Jafla 1.5 för vecka 3 och förbättringar i det arbetet. Separat gren codex/jafla15-vecka3 från main 9b5e92c. Newton och vecka 2-grenen är orörda. De överförda kraven är version 0.9 från PR 571; tillägget för vecka 3 är godkänt av Jacob i chatten. Full käll- och klassrumsattest är inte skapad.

## Genomförda kontroller

- 112 numeriska/vinkelkontroller med fyra variantserier, kompletterade med oberoende referensberäkningar. Ogiltig syntax, dubbla eller saknade vinklar prövade.
- 144 kombinationer av träningsområde och bredd i Chrome på Mac. 390, 768, 1280 och 1920 px. Inmatning, rätt/fel/otolkbart svar, kumulativ lösning, återgång till ursprungssvar, ny uppgift och prövning utan hjälp.
- Länk från alla åtta webblektioner kontrollerad. Uppgiftens formler visas som MathML och originalavatar laddas.
- Mobilskärmbilder för alla åtta moduler öppnade och lästa. Triangelns höjd och basförlängning förtydligad. Flödesgrafens startpunkt korrigerad till uppgiftens nollvärde. Textfigur för val i flera steg ersatt av valträd. Öppen SVG-linje fick oavsiktlig fyllning och rättades. Modulbyte via URL-fragment i samma flik rättades. Riktade webbläsarkontroller och faktisk visuell slutkontroll genomförda 17 december.

## Historik – det första fristående utkastets omfattning

Egen prövning skiljs från träning med stöd. Tidigare visade uppgifter markeras som återkallning när ingen ny variant återstår. Ett rätt svar föranleder ingen allmän kunskapsattest. Mellanledet är en faktisk kontrollerbar beräkning där det finns, och elevens ursprungssvar bevaras. En alternativfråga utan talmellanled får ingen påhittad taldiagnos.

36 avgränsade träningsområden kompletterar de åtta lektionerna. Inget påstående görs om komplett stöd för varje lektionsbild eller varje möjligt felsvar. Fria motiveringar är inte automatiskt bedömda. Symbolknappar för bråk, rötter, potenser och vinkelsvar har lagts till. Lektionsbildens byte är inte kopplat till träningsvalet. Full bild-för-bild-källgranskning och original-PDF/filmer, K01–K26, sampublicering av källkort, Safari och faktisk klassrumsprövning återstår före slutgodkänd publicering.

Den gemensamma vecka 2-motorn är kopierad exakt. Förbättringarna här gäller vecka 3-grenen; de sju referensmodulerna behöver fortsatt utvecklas och samordnas av sitt pågående arbete.


## Aktuellt – sammanförd hjälp den 17 december

Åtta hjälplägen har kopplats till samtliga 87 faktiska webblektionsbilder. Den inbäddade övningsbanken använder samma kontrollmotor, källanknutna exempel och figurer. Skydd för avslutande självkontroller, bevarat svar vid hjälpbyte/stängning och rensning vid bildbyte har prövats. All aktivitet sker lokalt utan AI-anrop, elevregister eller sparade elevsvar.

87 kopplingar provade med de ordinarie bildväljarna, inte bara genom att ändra DOM-klasser. 32 kombinationer av lektion och skärmbredd har prövat samtliga åtta hjälplägen vid 390, 768, 1280 och 1920 px. Faktiska Chrome-skärmbilder har öppnats för materialdämpning, stråldos, trigonometri och area i mobil/dator. Riktade prov av alla åtta modulers hjälplägen, övningsbredd, förhandsvisning, stängning och inga JavaScript-fel har gått igenom. Resterande genererade bilder finns för fortsatt visuell genomgång.

Rättelser under arbetet: ärvd fokusflik överlappade panelknappar och flyttades undan; areabildens egen uppgift byttes från ett vinkelval till areaberäkning; U ersätter ε för induktionsspänning enligt faktisk webblektion; typografin för sinus och inlineformler rättad; den synliga källfiguren flyttades närmare förklaringen; öppna övningar bevaras när eleven tillfälligt läser annan hjälp. Fritextsjälvtest håller jämförelseförklaringen stängd tills eleven har gjort ett eget försök. Testfel som berodde på asynkrona meddelanden eller att en alternativfråga saknar numeriskt inmatningsfält har rättats i provets handhavande utan att ta bort funktionskontroller.

Kopplingen av lektionsreglage till figurkopian är faktiskt provad i induktionslektionens tangentmodell. Escape från den inbäddade övningen stänger panelen och ger tillbaka fokus till Jafla-knappen. De nya förklaringarna är grundade i lästa webblektioner. Originalfilmer/PDF och fullständig käll-/ämnesattest är fortfarande separata öppna granskningspunkter. Ingen elevpublicering eller klassrumsprövning har genomförts.


Slutkontroll av de sparade testerna den 17 december: check-integrated, check-state, check-dynamic och check-layout godkända på sammanförd arbetskopia. Oberoende kontroll av bevarat lektions-HTML och den oförändrade 1.5-kontrollmotorn godkänd. Kontrollmotorns Git-blob är dae4c20c251a9b4fd6a89f2196d171f61f351cde i både vecka 3 och referensen från PR 571.

En fast navigeringsrad i Ma3c skymdes först av panelen. Högerkant och mellanrum rättades i tilläggets CSS, utan ändring av lektionsmotorn. Nästa-knappen är prövad med faktiska klick vid 1100, 1280 och 1920 px. Förändrad bildrubrik eller ändrat bildantal ger spärr mot felaktig bildkoppling. Den strukturella kontrollen är inte en fullständig innehållshash eller ersättning för källkortens publiceringskontroll.

87 kopplingar är funktionsprovade, medan visuell granskning av samtliga 87 bilder i samtliga tillstånd och WebKit/Safari inte är genomförd. Original-PDF/film är inte nygranskade i denna ändring. Paketet är klart för lokal jämförelse av den sammanförda funktionen, men är inte slutgodkänt för publicering eller klassrumsprövat.


Layoutändring den 17 december efter användarens önskemål. Panelen ligger nu under lektionens main i vanligt sidflöde och växer med innehållet. Tidigare regler för sidopanel och förskjuten navigeringsrad är borttagna. Versionsnumret visas inte i elevvyn. 24 kombinationer av åtta lektioner och bredderna 390, 768 och 1280 px har prövat placering, panelhöjd, återgång utan stängning, inga JavaScript-fel och bevarat övningssvar.


Publiceringsbeslut 17 december. Jacob beställer publicering av det sammanförda vecka 3-paketet. Publiceringsgranskning och avgränsningar finns i PUBLICERINGSGRANSKNING.md. Källkortens och täckningskartornas blobbar uppdaterade efter verifierad innehållsjämförelse. Induktionsbild 1–2 har samordnats med den redan beslutade handregeln i PR571 c0903d55; övriga 22 bilder är bevarade. Sök- och publiceringskontroller PASS. Chromium/WebKit har ett separat GitHub-jobb för aktuell revision före merge. Tidigare lokala statusnoteringar ovan är historik.

Ordinarie deep-review-fy2-28.cjs samordnad med handregelbeslutet utan borttagna SVG-/ämneskontroller. PASS 672 kontroller och 67 skärmbilder i installerad Chrome. Den första lokala körningen gav enbart saknad favicon.ico; omkörning med lokal server som svarar 204 för ikonförfrågan gav inga fel eller externa anrop. Publiceringssynkens första omgång på det ändrade testet krävde en explicit teknisk granskningspost för QA-filen. Posten är tillagd och den fullständiga synken omkörd.

WebKit/Linux fann mobilöverlöpning i övningsbanken på första publiceringsrevisionen. JAF-V3-001 registrerad. Flexetiketten och den inbyggda lektionsväljaren får krympa inom raden; långa texter kan brytas utan dolt innehåll. Testets breddkrav behålls och fel ger elementmått samt screenshot. WebKit/Mac passerar 144 område/bredd-kombinationer; ny Linux-omkörning krävs före merge.

Den första flexrättelsen räckte inte i Linux/WebKit. Faktiska elementrektanglar höll sig inom 390 px men dokumentets scrollbredd var 431 px. GitHub-felbilden är granskad och visar tom sidmarginal från den långa native-väljaren. Anonym överlöpning avgränsas enbart i väljarens etikett, med synlig fokusram inåt; matematik/figur/övningsinnehåll lämnas orört. Ny Linux-omkörning krävs.
