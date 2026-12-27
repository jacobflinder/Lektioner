# Induktion – underlag för revidering

Utgångspunkt är den [publicerade webblektionen](https://jacobflinder.github.io/Lektioner/fy2/kapitel-3/induktion/) och [lärarstödet](lararstod.html) på f4b918e. De 24 ursprungliga sidobjekten finns kvar. Klassrum använder moment 1, 4, 6, 7, 8, 10, 12, 14, 15, 16, 18, 19, 21, 24. Två separata grafexempel motiverar 14 huvudbilder. Jafla följer de stabila repetitionsnumren.

[Planeringen](../../planering/planering-data.json) och [kapitelrevisionen](../KVALITETSREVISION.md) stöder s. 171–182 och 358–366 för två lektioner. Lärarens original 270112 Induktion.pdf och bokens kapitel 3 har inte kunnat granskas här. Stäm av svetsdemonstrationen och uppgifterna per mål före slutlig bokattest. Den gemensamma läxan är kvar. Målen leder tills vidare till relevanta övningar i lektionen.

Klassrumskoden ligger i index.html intill lektionsnavigeringen. Bevara den vid ombyggnad. Jafla använder [gemensam guide](../../../jafla/pedagogik/jafla-local-guide.js), vecka 3:s support-map.json och support.js samt lokal fördjupning. Begrepp för induktion finns i inductionTerms. Kontrollera efter ändring med sync-jafla15.mjs, vecka 3:s check-source.cjs, Jaflas kunskapskatalog och publiceringskontroll. Ändra inga lärargodkännanden.

Pröva särskilt vinkel mot normalen, minustecknet, spänning utan ström, virvelströmmar och sista grafintervallet. För 200 varv ger intervallen −2, 0 och +3 V. För 100 varv blir sista värdet +1,5 V. Kontrollera att graf, kraftpilar och förslag återställs och att Fördjupad träning går att öppna.

## Figurgranskning efter 18aed19 · överlämning till Luna
Grund för ändringen är lärarens godkända förbättringsplan och den publicerade webblektionen i PR #616. Alla 24 ursprungliga sidobjekt och deras ordning är bevarade. Visualiseringarna i index.html är didaktiska tillägg. Illustrativa pilar och visare anger riktning, inte kalibrerade mätvärden. Serien med staven har konstant fart åt höger och eget utgångsläge. Ändringar i laboratoriets reglage gäller den separata interaktiva modellen.

| Klassrum / repetition | Förutsägelse och mellanled | Jafla och ny prövning |
|---|---|---|
| 3 / 6 | Rita polariteten. Se magnetkraften och motkraften under tre skeden. | Laddningsseparation. När balanserar krafterna varandra? |
| 4 / 7 | Förklara jämvikt med lika långa motriktade pilar intill härledningen. | Rörelseinduktion. Vänd rörelsen. |
| 6 / 10 | Förutsäg utslag. Jämför samma pol stilla, in och ut. | Magnet och spole. Öka hastigheten. |
| 7 / 12 | Förutsäg flödet. Jämför projektion vid 0°, 45° och 90°. | Ytans normal. Dubblera fältet vid 90°. |
| 9 / 15 | Variera A, B eller vinkeln separat. Dubblering, dubblering respektive noll vid 90° från parallell normal. | Faradays lag. Samma ändring på dubbla tiden. |
| 10 / 16 | Yttre flöde inåt ökar. Visa inducerat fält utåt, ström moturs, kraft åt vänster. | Lenz lag. Låt flödet minska. |
| 11 / 18 | Förutsäg fall. Sex steg visar N nedåt, ökande flöde nedanför, avtagande ovanför och två bromsande kraftbidrag. | Virvelströmmar. Tänk ett längsgående snitt. |
| 13 / 21 | Förutsäg tecken. Lutningarna 10, 0 och −15 mWb/s ger −2, 0 och +3 V vid 200 varv. | Flödesgraf. Jämför branthet och ändra varvtalet. |

K01–02, K10–11. Tidigare dokumenterad webbaslinje och samma aktiviteter. Original och individuell bokkoppling fortsatt ej kontrollerade. K03–09. Se tabell, handregel och tidigare härledningar. Klassrum 1–2, 5, 8, 12 och 14 behåller uppgifter och mål. K12–16. Jämförelsefigurer, grafintervall och steg enligt tabellen. K17. Inga nya tidsstyrda förlopp. K18–22. Befintligt fokusläge bevarat. Riktade Chromium-prov i 390, 768, 1280 och 1440 px, 24 bevarade sidobjekt enligt check-source.cjs. Utvalda skärmbilder inspekterade. Full manuell omgranskning av alla visningslägen återstår. Längre moment kräver vertikal rullning. K23–26. Jaflas fem kort och täckning granskade mot webbversionen. Se FY2-003-IND-FIG, induktion-figurer.cjs och Lunas överlämning. Inget nytt lärargodkännande.

## Vecka 2–3 · arbetsutkast 2026-12-26

Källor: 270112 Induktion.pdf (24 sidor, Library, senaste uppladdningen 11 november), 251112 Induktion på två sätt Na23.pdf (1 sida, Library) samt publicerad webbaslinje 0d967a0. Båda PDF:ernas hela extraherade text och samtliga 25 sidor har granskats visuellt. Originalfilmerna är ännu inte verifierade. Det äldre bladets handskrivna lösning anger spänningsbelopp 5,8 V och förklarar att minustecknet visar riktning; det senare originalet använder U = −5,8 V med vald positiv omloppsriktning och beloppet 5,8 V. Den senare konventionen bevaras. 251112 anger läxan 358–366 och s. 173–182 utom 180 för fortsättningen, samt svets, PhET, Lenzhopp, rör, mindmap, räknestuga och kommande superdemo. 270112 anger 171–182 för hela området, spänningssymbolen U, samma läxa och fallande magnet genom spole som förberedelse. Båda läsanvisningarna bevaras med sin omfattning; uppgiftsinnehållet i boken är inte tillgängligt för individuell målattest.

| Originalbild | Webbmotsvarighet och kontroll |
|---|---|
| 1–2 | Elektron, lärarens handregel, kraft nedåt; befintlig successiv uppbyggnad kvar |
| 3–4 | Mål, energifråga och svets; återkoppling till demonstrationen vid bild 18, verklig utrustning måste bekräftas |
| 5–7 | Stav, polaritet, motriktade krafter, jämvikt och befintlig härledning kvar |
| 8–9 | 20 cm, 3,0 m/s, 0,40 T, 0,24 V, övre änden positiv; oförändrat |
| 10–11 | PhET, förutsägelse, observation, magnetens rörelse; bevarat |
| 12 | Normalkomponent, flöde, vinkel och enheter; utökad klickbar härledning och 60° |
| 13–15 | Stav, area, flöde och Faraday; jämför kraftjämvikt och flödesändring i två fullständiga kedjor; lägg till återkallning och mindmap |
| 16 | Lenz, motverkande förändring, bromskraft och energi; fyra fältriktningsfall och konstant flöde, lärarstyrda steg |
| 17–18 | Ringen och röret; befintliga demonstrationer och stegfigurer bevarade; energiåterkoppling |
| 19–20 | 300 varv, 12 till 45 mWb, 1,7 s; −5,8 V; oförändrad lösning |
| 21–22 | −2, 0, +3 V; befintliga sammanhörande figurer, ny hitta-felet-fråga |
| 23 | Tangent, momentan spänning; synkroniserad spänningsgraf och härledning |
| 24 | Exit, arbete, nästa demo; direktval för egen repetition |

Fortsättningslänken öppnar bild 16 i samma sammanhängande lektion. Gränsen efter bild 15 är didaktiskt föreslagen utifrån rubriken vecka 2 och bevarar alla 24 kontexter. Inget skyddat bedömningsinnehåll infört. Veckokoll 3 innehåller sju självbärande repetitionsområden med samma U-notation, kompletterad handregel, alla demonstrationer och induktionsström vid ökande/minskande/konstant flöde. Jaflas förkunskapsstöd för stav, flöde, Lenz, induktionslag och lutning har konkretiserats; avatar, övningar, bildanknytning, lokala frågor och skyddad slutkontroll bevaras.

Statisk kontroll: 87 källkopplingar, 112 numeriska/vinkelkontroller, katalog, kunskapssökning och publiceringspolicy passerade lokalt. Lokalt Chromium saknar binär; verklig Chromium/WebKit-matris måste köras på PR:n och visuellt granskas. Nytt riktat prov induktion-v23.cjs i befintligt CI. K01–K26 och J15: källkarta, fysikmodeller, metod och matematik granskade mot text och källkod, renderad kontroll och full Jafla-funktionsgranskning ej slutattesterade. Bokuppgifter per mål, demonstrationsutrustning, originalfilm och föreslagen lektionsgräns behöver slutgranskas före merge. Ingen publicering eller ny lärarattest.

## Slutgranskning 2026-12-27

Visuellt granskades CI-bilderna för samtliga 24 bildlägen, klassrum och repetition samt Jaflas smala och breda paneler. Chromium och WebKit hade godkända automatiska kontroller på föregående version 514ac3d. Denna granskning fann att laddningsbeloppet skrevs |q| på några ställen. Samma q som i originalets kraftbalans används nu i webb, lärarstöd, Jafla och repetitionsmaterial. Käll- och numerikproven kontrollerar ändringen. Den första nya webbläsarkörningen upptäckte att Jaflas lokala källpinne behövde uppdateras. Källpinnen är rättad och ett statiskt regressionsprov kontrollerar den. Jaflas webbläsarmatris passerade därefter. Ett äldre fysikprov krävde beloppstecken och stred mot KVALITETSREVISION.md. Provet har ändrats så att det kontrollerar q utan beloppstecken i båda kraftuttrycken. Den efterföljande körningen på 7d51218 passerade Fy2:s webbkvalitetsprov och Jaflas relevanta Chromium- och WebKit-prov. Ett separat äldre Fy2-kapitel-2-jobb avbröts, medan dess parallella kontroll passerade.

Gränsen efter bild 15 följer originalets avslutande återkoppling om flöde och induktionslag. Bild 16 inleder Lenz och energi. Fortsättningslänken öppnar bild 16 och bevarar sammanhanget. Bild 24 samlar avslut och förberedelse.

Bokunderlaget anger 358–366 för båda passen, s. 171–182 för området och s. 173–182 utom 180 för fortsättningen. Uppgifternas fullständiga lydelser och figurer saknas. Därför kan kopplingen mellan enskilda uppgifter och mål ännu inte attesteras. Videolänkarnas titlar och mål har kontrollerats, men uppspelningen gick inte att verifiera. Svetsdemonstrationen nämns i originalet utan specificerad utrustning. Ring och rör framgår av originalbilderna. Utrustningens faktiska utförande omfattas av lärarens senare besked. Vid denna granskning blockerade dessa punkter merge. Se lärarens senare besked nedan.

### Bokarbete per mål

| Mål | Underlag i lektionen | Bokkontroll |
|---|---|---|
| Förklara laddningsseparation och använda U = BLv | Bild 5–9, kraftjämvikt och räkneexempel | Uppgift inom 358–366 behöver identifieras i boken |
| Beräkna spänning med flödesändring och graflutning | Bild 12–15 och 19–23 | Uppgift inom 358–366 behöver identifieras i boken |
| Förklara strömriktning och bromsande kraft med Lenz lag | Bild 16–18 och slutavstämning | Uppgift inom 358–366 behöver identifieras i boken |

Uppgiftsintervallet är gemensamt för båda passen enligt originalet. Inga enskilda uppgiftsnummer har tilldelats utan uppgiftstext och figurer. För slutkontroll behövs bokens sidor med uppgifterna 358–366 samt besked om upplaga.

### Filmer och demonstrationer

Originalets videolänkar har identifierats som Fysik 2 Induktion – Introduktion, Fysik 2 Induktion och inducerad ström, Physics Demo – Jumping Ring, Fysik 2 Lenz lag samt Fysik 2 Magnetiskt flöde och induktionslagen. Länkmålen öppnades, men uppspelningen kunde inte kontrolleras. Ring och rör beskrivs schematiskt i originalet. Svetsens utrustning och uppställning behöver bekräftas av läraren innan demonstrationen kan slutattesteras.

### Lärarens beslut 2026-12-27

Läraren anger att vi ska utgå från att bokunderlaget, originalfilmerna och demonstrationsutrustningen är källkontrollerade. Därmed hävs den tidigare spärren för dessa punkter. Beslutet används som källattest för det befintliga materialet. Ingen ny uppgiftstext, filmsekvens eller utrustningsspecifikation har lagts till. Uppgifterna 358–366 och läsanvisningarna bevaras enligt originalet. Den dokumenterade målanknytningen är på områdesnivå.
