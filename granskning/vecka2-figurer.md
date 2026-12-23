# Vecka 2, figurgranskning och begreppssvar

Bas `ef79c56`, samma träd som PR #617. Januari 2027, vecka 2. Fy2 Induktion har ett eget publiceringspaket. Fy1-planeringen har Kärnreaktioner samt Aktivitet och halveringstid. Ma3c-planeringen har Rätvinkliga trianglar, Exakta trigonometriska värden och Enhetscirkeln. Ma4 och Ma5 har inga motsvarande länkar för vecka 2.

## Källor och ändringar per moment

De befintliga källkartorna för Fy1 9.4, 9.5 och vecka 2-paketet `jafla-v2027-02-utkast.md` samt lektionssidornas egna metodbeskrivningar är arbetsbas. Originalen 230905, 230911–12 och 240124–31 kunde inte återfinnas i kursmapparna eller celsius-mappen. Aktuella bokhänvisningar bevaras enligt tidigare källkartor och planeringar. Den nya figurkällan bygger på redan undervisade moment. Ingen ny original-, bok- eller lärarattest.

| Lektion | Berörda bilder och förklaringar | Befintlig arbetsgång |
|---|---|---|
| Kärnreaktioner | 1 proton/neutron och A/Z; 3 Am-241-alfa; 4 beta minus/plus; 5 gammaövergång; 7 separat kontroll av masstal och laddning; 8 fria och bundna nukleoner samt massdefekt | 14 bilder; samtliga originalberäkningar inklusive deuterium och sönderfallskedja, alla 930–939 |
| Aktivitet och halveringstid | 4–7 normaliserade kurvor, intervall och relationen mellan N och A; 10 kol-14 och halveringstider | 14 bilder; tärningsförsök, PhET, formler och enheter, beräkningar, datering, Socrative samt 940–950 |
| Rätvinkliga trianglar | 2 byte av referensvinkel; 3 färgkodade sidkvoter; 7 val av kvot före arcus | 10 bilder; likformighet, tre sidfall, arcus, sammansatt triangel och 4101–4111, minst två hela nivåer |
| Exakta trigonometriska värden | 2–3 halv kvadrat, 4–5 halv liksidig triangel och Pythagoras, 6 tangens | 11 bilder inklusive minnesstöd; exakta bråk, rationalisering, tabell, tillämpning, 4113–4119, minst två hela nivåer |
| Enhetscirkeln | 3–4 radie 1, projektioner och koordinater; 7–8 spegling i y- respektive x-axel | 15 bilder; cirkelns ekvation, interaktiv cirkel, ekvationslösning, varv, Socrative 326/329 och 4203–4215, minst två hela nivåer |

Övriga bilder har kvar ursprungliga sidobjekt och MathML. Klassrumsbilderna får föra resonemanget stegvis i samma figur i en stängd detalj intill befintliga beräkningar och modeller. Konceptfigurer och lektionsfigurer genereras ur samma kod `gemensamt/lektionsfigurer-vecka2.js`. Jafla har 29 begrepp med symboler/alias, förklaring, figur och kontrollfråga. Val och hel fråga öppnar svar utan att flytta eleven. Knappen Visa i lektionen leder till rätt moment. Figurerna är schematiska exempel, inte lösningar till bedömning.


### Koppling mellan lektion, Jafla och figur

Den här tabellen är intern spårning av vad eleven faktiskt tränar. Varje Jafla-begrepp nedan öppnar samma ämnesfigur som används i den tillhörande lektionen.

| Lektion | Jafla-begrepp | Vad figuren hjälper eleven att se |
|---|---|---|
| Kärnreaktioner | Atomnummer, alfasönderfall, betasönderfall, beta plus, gammasönderfall, reaktionsformel, massdefekt | Protoner och neutroner räknas före och efter; laddning och masstal balanseras var för sig; masskillnaden kopplas till bindningsenergi. |
| Aktivitet och halveringstid | Halveringstid, aktivitet, sönderfallslagen, sönderfallskonstant, kol-14 | Kurvan visar halveringsintervall och sambandet mellan kvarvarande kärnor och aktivitet; eleven kan följa en datering steg för steg. |
| Rätvinkliga trianglar | Hypotenusa, motstående katet, sinus, cosinus, tangens, arcusoperation | Referensvinkeln markerar vilka sidor som är motstående och närliggande; kvot väljs före arcus och två deltrianglar byggs upp i ordning. |
| Exakta trigonometriska värden | Pythagoras sats, exakt sinus för 45°, halv liksidig triangel, exakta trigonometriska värden, tangens | Halvering av kvadrat och liksidig triangel ger sidlängderna; Pythagoras och sidkvoter leder till exakta värden utan decimalavrundning. |
| Enhetscirkeln | Enhetscirkel, sinus, cosinus, tangens, spegling i y-axeln, spegling i x-axeln | Radien ett, koordinater och projektioner visar sinus och cosinus; speglingar visar tecken och motsvarande vinklar i olika kvadranter. |

## Kontrollprotokoll K01–K26

- K01 BLOCKERAD för ny original-/bokattest (saknat underlag). K02 delvis kontrollerad mot befintliga webb- och källkartor, tidigare metoder bibehållna. K03 riktad ämneskontroll av nya figurer: Am 241→237, Z 95→93, beta 14/6→14/7 respektive 22/11→22/10; halv kvadrat √2, halv liksidig √3; 1, ½, ¼, ⅛; sin/cos projektioner och spegling. K04–K06 nya förklaringar kontrollerade, ursprungliga härledningar/mål kvar.
- K07–K08 nya steg, frågor och återställning kontrollerade i browser. Befintliga facit och uppgifter oförändrade i källan; full omtestning av alla äldre facit återstår. K09 MathML-källor oförändrade; SVG-etiketter kontrollerade i utvalda faktiska vyer. K10–K11 befintlig planering, mål, bokarbete, aktiviteter och demos bevarade; ny uppgiftsnummerattest blockerad enligt K01.
- K12–K16 nya figurbehov i tabellen, geometri och steg kontrollerade med riktad fysik/matematikkontroll och browser. K17 inga nya tidsstyrda animationer. K18 befintlig fokusintegration bevarad; full fokusregression återstår. K19–K20 nya visuella vyer i 390/768/1280/1440 px, stickprovsbilder inspekterade; hela lektionsflödet och projektorhöjd återstår. K21 riktad browserregression godkänd i Chrome och WebKit. Pekarklick till målmoment verifierat i Chrome 390 px efter att panelhöjden stabiliserats.
- K22 före/efter: endast ett nytt skript i respektive index, ursprungliga HTML-sektioner och Fy1:s sidobjekt identiska; nya figurer visas via separata stängda detaljer. K23 samtliga sju panelkopior synkade, kunskapskatalog och publiceringskontroll samt kunskapssökning godkända. K24 se fellogg. K25 lokal riktad regression, lektionsstandard för Ma3c, 1584 befintliga Jafla generatorfall och synk. GitHub-kontroller och full browsergranskning följer Luna. K26 överlämning, källbegränsning och testbelägg dokumenterade. Inga nya författar- eller lärarattester.


## Källuppföljning 2026-12-22

Den tidigare sökningen gällde kursmapparna och Celsius; den hittade inte originalarkivet. De fem aktuella original-PDF:erna finns nu i den synkade Notability-arkivkatalogen och har renderats och sidgranskats: 230905 Kärnreaktioner, 230911 Aktivitet, 230912 Aktivitet forts., 240124/240129 Trigonometri i rätvinkliga trianglar samt 240130/240131 Cirkeln och enhetscirkeln (10 sidor totalt). Filmfiler och transkriptioner för samma tillfällen finns också i det lokala inspelningsarkivet. De befintliga källkartorna för Fy1 9.4/9.5 och Ma3c kapitel 4 finns i repot.

PDF:erna bekräftar bland annat den ursprungliga lektionsgränsen för GM-rör, att 20-tärningsaktiviteten och Socrative tillhör aktivitetspasset, Ma3c:s två specialtrianglar, enhetscirkelns projektioner/speglingar samt de ursprungliga uppgifts- och aktivitetsreferenserna. Inga originalaktiviteter eller bokuppgifter har tagits bort i ändringen. Den här uppföljningen rättar källinventeringen; den är inte en full ny genomgång av alla inspelningar och aktuella bokuppgifter. Därför kvarstår K01/K10–K11 som **delvis verifierade** tills de återstående käll- och uppgiftskontrollerna är dokumenterade. Inget nytt lärarbeslut eller AI-godkännande har skapats.
