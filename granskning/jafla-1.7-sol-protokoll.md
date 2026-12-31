# Sol · Jafla 1.7 piloter

Utgångspunkt Astras arbetsversion PR 651, 34d1b4884a10cdfa097260188f8dde7157a55ffc. Ingen ändring på main. Överlämningsversion 2026-12-31, PR #652 (utkast). Funktionsrevision `cae0de4bbcffd87ea0202fd2a87650313a211082`; senare ren dokumentationscommit ändrar inte testad kod. Sols genomförda arbete dokumenteras här. Luna gör oberoende slutgranskning, rättar återstående brister och lämnar förhandsvisningar till Jacob. Ingen elevpublicering eller generell standardattest.

## Innehållskarta

Fy1 bygger på tidigare dokumenterade originalkontroller i fy1-si-systemet-gy25.md, fy1-densitet-gy25.md, fy1-luna-jafla-650.md. Ma3c bygger på ma3c-vt27/vecka-02-03/exakta-varden-overlamning.md. Ingen ny direkt originalfilm har kontrollerats. Ordinarie index-HTML och matematik i genomgångarna är byte-identiska med Astras bas. Förtydliganden nedan sker i övningsstödet.

| Bild | SI-systemet | Densitet | Exakta värden |
|---|---|---|---|
| 1 | Negativ exponent, invers; självtest och mål | Lika volym, olika massa; förutsäg | Lika vinklar/kateter; lokal fråga |
| 2 | Grundenheter och härledd fart, kvot | Fart, 3600 s och 1000 m; ny uppgift | Kvadrat, diagonal och Pythagoras; lokal fråga |
| 3 | Prefix, ms och m/s, kilo; nya varianter | Värdesiffror; egna svar | 45°, exakt kvot; skilj 30°/45° |
| 4 | Ljusets sträcka, s = vt; nya varianter | Literfråga separat från lika kuber; massa och enhet | Halv liksidig triangel, höjd; lokal fråga |
| 5 | Storlek och fart; befintlig begreppsövning | Omvandling g/cm³ till kg/dm³ och kg/m³; flera varianter | 30°/60°, sidroll och komplement; två frågeingångar |
| 6 | Värdesiffror; egna svar | Omskrivning ρV=m, sökt volym; mellanfrågor | Tangens som kvot av sinus/cosinus; lokal fråga |
| 7 | Prefix och tiopotens, egna svar | Proportionalitet/taxi; befintlig förklaring | Tabell, 0°/90°, 15 figurförklaringar bevarade |
| 8 | Längd, area, volym; kontrollfrågor för tre riktningar | Lutning Δm/ΔV, gemensamma axlar; nya varianter | Förlängning med √2 eller √3; separata frågeingångar |
| 9 | Socrative, ingen Jafla-facitvisning | Gruppaktivitet, våg och linjal; befintlig förklaring | Exakta sidlängder och elevens metodval före lösning |
| 10 | Bokarbete och läxa; befintligt stöd | Bokarbete och läxa; befintligt stöd | Minnesstöd; härleda med trianglar |
| 11 | Slutkontroll skyddad | Slutkontroll skyddad | Bokarbete och mål skyddade |

## Före/efter och bevis
- Fy1: tidigare olika inmatning jämfört med Ma3c, färre dynamiska uppgifter och enklare återkoppling. Nu samma återanvändbara parser/MathML, egna svar och tydliga enhetsval, 13 räknesekvenser med 12 reproducerbara startvärden och tre nivåer. Kontroll av värdesiffror skiljer 0,0052 från 0,00520; sista nollan är inte en kosmetisk detalj. Förklaringar ligger kvar när nästa steg öppnas. Ny uppgift, enhet, paus/återgång och stöd skiljer elevens första försök från rätt med hjälp.
- Densitet: lokal literfråga är inte samma fråga som att jämföra kuber. Vid fel m = ρ/V prövas vad eleven behöver göra med nämnaren; ekvationskontroll testar varje övergång för positiva storheter inom det avgränsade sambandet. Exempel: 2,7 g/cm³ · 20 cm³ = 54 g. För 1 dm³ gäller (10 cm)³ = 1 000 cm³; 1 cm³ = 1 mL. Enheter är upprätta, snedstreck i sammansatt enhet, matematiska kvoter med bråkstreck.
- SI: förväxling av m-prefix och meter, tecken på exponent, värdesiffror, längd/area/volym. Kontrollera 10² respektive 10³, inte samma omräkningsfaktor för alla dimensioner. Ljusets sträcka använder s = vt. Ordinarie genomgång är lärarledd, individuell träning därefter.
- Ma3c: gamla J15-övningar och tabellens 15 hjälplänkar kvar. Separata lokala frågor på samma bild, få samtidiga val, rätt bildfigur återges. Exakt sin 45° = √2/2; 1/√2 är samma värde men kan behöva förlängas, 0,7071 är närmevärde. Vid 1/2 prövas möjlig förväxling med 30°. Bild 9: 1/2 = a/12 → 12 · 1/2 = 12 · a/12 → a = 6 cm; b = 6√3 cm. Inga nya konkurrerande metoder.
- Visuellt: tidigare enhet på egen rad, dubbla knappar och kvarvarande allmän uppmuntran i lokalt Ma3c-stöd. Efter: samma MathML-grupp, en Ny uppgift-knapp, större fält, endast relevanta steg och originalavataren nära nytt matematiskt led. Fyrbreddstest bekräftar ingen övergripande horisontell överströmning i de riktade fallen. Se fellogg J17-SOL-01–07.

## Reproducerbara testbevis
- Lokalt på funktionsrevisionen: `node .github/qa/jafla17-unit.cjs` PASS 468 självständigt beräknade numeriska fall samt parser, rötter, typed units, precision, progression och begränsade ekvationsövergångar. `node jafla/pedagogik/sync-jafla15.mjs --check` PASS sju kopior. `node jafla/vecka4/build-live-source-versions.mjs --check` PASS 205 bindningar/1415 poster. 
- [Publication sync på slutkod](https://github.com/jacobflinder/Lektioner/actions/runs/52961911992) PASS. [Lektionsstandard](https://github.com/jacobflinder/Lektioner/actions/runs/52961912147) PASS.
- [J17 pilotmatris på funktionsrevisionen](https://github.com/jacobflinder/Lektioner/actions/runs/52961911997): Chromium och WebKit 390/768/1280/1920, 800 px höjd, reducerad rörelse, båda PASS. Artefakter j17-chromium och j17-webkit: 32 faktiska skärmbilder (per motor 4 vardera SI-svar, Densitet-svar, exakt bråksteg, exakt figur), Sol inspekterade översikter från alla 32. Denna matris testar riktade elevvägar, inte varje tänkbart tillstånd.
- [J15-regression, närmast föregående kodrevision](https://github.com/jacobflinder/Lektioner/actions/runs/52961042718): 9/9 jobb PASS, båda motorerna vid alla fyra bredder samt CAS-kandidat. Det kumulativa innehållsprovet ignorerar endast den avsiktligt flyttade avatarens element och kräver separat rätt pekmål. [Omprov på funktionsrevisionen](https://github.com/jacobflinder/Lektioner/actions/runs/52961912052) ska också läsas innan godkännande.
- [Fy1 kapitel 2](https://github.com/jacobflinder/Lektioner/actions/runs/52961912005), [Ma3c exakt](https://github.com/jacobflinder/Lektioner/actions/runs/52961912010), [Ma3c kapitel 4](https://github.com/jacobflinder/Lektioner/actions/runs/52961912007): kontrollera slutstatus för rätt kodrevision. Äldre funktionsrevision 6827c40: 16 av 17 workflows gröna; J15-fel numera rättat enligt föregående rad. Sol inspekterade där de 24 riktade pilotbilderna och 33 startbilder på utvalda bredder. Detta ersätter inte full K20.
- Lokalt saknas körbar Chromium; installation HTTP 403. Faktisk rendering hämtad från Actions, inte simulerad i en egen webbläsare. Ingen elev- eller projektorprövning har gjorts.
- Index-HTML för samtliga tre piloter är identisk med Astras bas (git diff). Bokhänvisningar och ordinarie lösningar har inte ändrats. Ny originalfilm och ny kontroll av bokupplaga har inte gjorts; följ Jacobs tidigare reservbeslut. Tidigare dokumenterad källa är inte samma sak som ny oberoende kontroll.

## Kontrollmatris
Varje status gäller **Sols** kontroll på funktionsrevisionen och respektive pilot, inte en slutattest. P = PASS (angivet belägg), E = EJ KONTROLLERAD fullständigt, Å = ÅTGÄRD KRÄVS. E kan innehålla delprov; se belägg. Lunas tre kolumner lämnas avsiktligt tomma. SI = SI-systemet, D = Densitet, M = Exakta trigonometriska värden. Se Astras protokoll för fullständig kravtext.

| Krav | Sol SI | Sol D | Sol M | Belägg och avgränsning | Luna SI | Luna D | Luna M |
|---|---|---|---|---|---|---|---|
| K01 | E | E | E | Källkarta ovan; tidigare originalkontroller, inte ny direkt kontroll. | | | |
| K02 | P | P | P | Identiska index-HTML; nya stöd följer givna samband, Pythagoras och trigonometriska kvoter. | | | |
| K03 | E | E | E | 468 numeriska fall; exaktvärdesprov; inte samtliga befintliga lösningar omräknade på nytt. | | | |
| K04 | E | E | E | Nya härledningar för kub, densitetsformel och rotbråk; full käll- och bevisrevision återstår. | | | |
| K05 | P | P | P | Mål och slutkontroll bevarade; karta bild 1 och 11. | | | |
| K06 | E | E | E | Eget försök, paus, nya nivåer och lokal hjälp; full elevvägsgranskning återstår. | | | |
| K07 | E | E | E | Riktat J17-test, skydd bevarat; alla vägar ännu ej oberoende provade. | | | |
| K08 | E | E | E | Nya matematiska lösningsrader; samtliga äldre kedjor inte omverifierade. | | | |
| K09 | E | E | E | MathML, precision, enheter och riktade bilder; alla etiketter och tillstånd återstår. | | | |
| K10 | E | E | E | Äldre bokdata bevarad; ingen ny bokupplagekontroll. | | | |
| K11 | P | P | P | Befintliga aktiviteter oförändrade i HTML; SI Socrative, D mätaktivitet, M bokarbete. | | | |
| K12 | E | E | E | Visuell karta och lokala figurer; kontrollera varje förklaringsbehov. | | | |
| K13 | E | E | E | Figurens grundkälla identisk; ingen full geometrisk omkontroll. | | | |
| K14 | E | E | E | Riktade exempel och bilder; alla modellfall återstår. | | | |
| K15 | E | E | E | J17 kumulativa steg och bakåt; exakt figurväg behöver mer riktad markering. | | | |
| K16 | E | E | E | Modeller bevarade; full tillståndsmatris återstår. | | | |
| K17 | E | E | E | Steg och reducerad rörelse i båda motorerna; normal gest och alla resetfall kontrolleras. | | | |
| K18 | E | E | E | Gemensamt fokus synkat; fullständig visuell omkontroll återstår. | | | |
| K19 | E | E | Å | 32 aktuella översikter; M sticky navigering över figur i helsidesskärmbild behöver kontroll i faktisk viewport. | | | |
| K20 | E | E | E | Äldre och aktuella artefakter delinspekterade; ej alla bilder × vyer × motorer. | | | |
| K21 | E | E | E | Riktade funktioner PASS Chromium; samtliga diskreta kontroller och nätverksprov återstår. | | | |
| K22 | E | E | E | Identiska index-HTML och innehållskarta; ej fullständig före/efter-rendering. | | | |
| K23 | P | P | P | Versionsbindning, publication sync PASS, ingen ny AI-attest. | | | |
| K24 | E | E | Å | Fellogg 01–07; öppet exakt pekmål och figurförklaringsdjup, se nedan. | | | |
| K25 | E | E | E | PR-utkast, funktions-SHA och Actions ovan; ingen merge eller Pages. | | | |
| K26 | E | E | E | Sols överlämning, Lunas kontroll och Jacobs beslut öppna. | | | |
| J15-01 | E | E | E | 33-bildskarta ovan, reservregel på original. | | | |
| J15-02 | P | P | P | Index oförändrade; metodtroget riktat stöd. | | | |
| J15-03 | E | E | Å | Text och matematik kompletterade i lokala vägar; exakt figurhjälp ännu för kort. | | | |
| J15-04 | E | E | E | Äldre hjälpval bevarade; skyddade bilder och alla val omprovas. | | | |
| J15-05 | P | P | P | Eget svar, SI 8 / D 4 / M 3 passerade i Chromium. | | | |
| J15-06 | E | E | E | Gemensam förhandsvisning, typed units och rötter; bred fullvisuell kontroll återstår. | | | |
| J15-07 | E | E | E | Avgränsade korrekta och felaktiga uttryck samt precision; inga generella ekvivalenslöften. | | | |
| J15-08 | P | P | P | Gemensam parser och enhetsprov: ofullständig syntax, noll i nämnare och stödgräns. | | | |
| J15-09 | E | E | E | 13 Fy1-sekvenser, M 45°/30°; full felsvarsmatris behöver dubbelkontrolleras. | | | |
| J15-10 | E | E | E | Rätt värde före felkandidat; riktad D division och M vinkelförväxling. | | | |
| J15-11 | E | E | E | Fy1 valda mellanfrågor och M tidigare diagnostik; alla okända svar ej provade. | | | |
| J15-12 | E | E | E | Förkunskap, ledtråd, stöd; ej varje mellanledsvariant. | | | |
| J15-13 | P | P | E | Chromium återgång med exakt bevarat input/enhet i båda Fy1. M äldre regressionsprov. | | | |
| J15-14 | E | E | E | Kumulativa räkneled och punktvis pekning; genomgång av alla kedjor återstår. | | | |
| J15-15 | E | E | E | Inga ändringar i ordinarie skydd; alla tillstånd återstår. | | | |
| J15-16 | E | E | Å | Befintliga modeller; M lokal figurväg behöver mer visuell didaktik. | | | |
| J15-17 | E | E | E | Figurkoppling bevarad; alla geometriska fall återstår. | | | |
| J15-18 | E | E | E | Befintliga interaktioner bevarade; ej full omverifiering. | | | |
| J15-19 | P | P | E | 468 Fy1-fall över variant och nivå; M äldre J15-prov och ny regression. | | | |
| J15-20 | E | E | E | Stöd räknas inte som eget förstaförsök; prova hela elevvägen efter hjälp. | | | |
| J15-21 | P | P | P | Gemensam byggkälla och synk PASS; ingen ny generell CAS. | | | |
| J15-22 | E | E | E | Lokal kod, begränsad parser; full nätverks-/lagringsgranskning återstår. | | | |
| J15-23 | E | E | E | Riktad fyrbreddsmatris; ej full K20. | | | |
| J15-24 | E | E | E | Fellogg, version och tester; kvarvarande slutkontroll. | | | |
| J17-01 | E | E | E | Lokala ingångar, återgång till svar, M kontextbyte i riktad test; alla tillstånd återstår. | | | |
| J17-02 | E | E | Å | Riktade frågor och begrepp; M figurvägens korta svar behöver stegvis varför. | | | |
| J17-03 | E | E | Å | Ny text och svar får avatar; M bild 2 figurhjälp visar kopia men handen står vid text, inte exakt sida/punkt. | | | |
| J17-04 | E | E | E | Parser/MathML och enheter PASS riktat; all visuell notation ej attesterad. | | | |
| J17-05 | E | E | E | D positiva densitetsekvationer; ingen fri CAS; full diagnostikmatris återstår. | | | |
| J17-06 | E | E | E | Fy1 generator 468 fall; verifiera hela elevprogressionen och M varianter. | | | |
| J17-07 | E | E | E | Synk PASS, lokal kod; full sekretess- och nätverkskontroll återstår. | | | |

## Förhandsvisning — inte elevpublicerad
Hämta PR #652/branch `sol/jafla-1.7-piloter`, verifiera revision, kör `python3 -m http.server 8123 --bind 127.0.0.1` från repo-roten:
- http://127.0.0.1:8123/fy1/kapitel-2/si-systemet/
- http://127.0.0.1:8123/fy1/kapitel-2/densitet/
- http://127.0.0.1:8123/mato1c/kapitel-4/exakta-trigonometriska-varden/?larare=1

Dessa är lokala granskningsadresser, inte fungerande publika länkar utan server. Actions-artefakterna ovan är tillgänglig granskningsdokumentation. För reproduktion: använd Playwright 1.56.1, kör `BROWSER=chromium node .github/qa/jafla17-browser.cjs` och motsvarande webkit. Samma port som ovan.

## Luna — arbetsorder och stoppgrind
1. Kontrollera slutkodens status för alla relevanta Actions. Rätta röda regressioner, bevara originaltestens innebörd. Kontrollera även att dokumentationscommit inte ändrat functional tree.
2. Börja med M bild 2 och övriga figurvägar: den aktuella figurkopian kan visa den tidigare konstruktionsfasen medan texten nämner diagonalen. Gör förklaringens steg tydliga och tillståndstrogna; markera rätt katet/vinkel/axel i figuren, placera avataren intill rätt detalj utan överlappning. Ingen påståendeförklaring. Kontrollera M sticky navigering i faktisk viewport och efter scroll. Dessa är öppna granskningsfynd, inte godkända undantag.
3. Använd fulla protokollet; välj själv nya elevsvar och felaktiga mellanled (inklusive avrundning, enhetsbyte, otolkbar syntax och fel kalibrering). Säkerställ att fråga, figur och huvudknapp ger olika och rätt stöd, inklusive svag elev och fördjupning för stark elev. Läs alla begrepp och härledningar. Kontrollera varje nytt pekmål och positiva miner.
4. Fyll varje Luna-kolumn med status och separat bevisrad för bild/steg; gör självständigt K01–26, J15-01–24, J17-01–07 samt komplett före/efter i klassrum och repetition på de åtta kombinationerna. Där tidigare originalkontroll används, märk reservregeln; vid verklig konflikt STOPP och fråga Jacob.
5. Åtgärda samtliga kvarvarande fel, bokför och omprova. Lämna Jacob tre granskningsbara förhandsvisningar av exakt slutrevision. Ingen publicering eller generell 1.7-attest innan Jacob har godkänt dem. Detta är överlämning till oberoende granskning, inte färdigstatus för standarden.
