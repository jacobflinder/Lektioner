# Sol · PR #653 · Jafla 1.7–1.8
Bas: main 9eb1cb44. Arbetsrevision för Luna; inga ändringar på main. Originalkontroll enligt tidigare dokumentation och Jacobs reservregel; ingen ny direkt originalkontroll. Ordinarie index och undervisningsskript oförändrade.

## 33 bilder
Tidigare pilotkarta, återanvänd som kontrollunderlag. Per bild anges tidigare avsedd hjälpväg; endast uttryckliga ändringar nedan är verifierade på kodnivå i denna revision.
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

## Ändringar
- SI bild 3: ms, m/s och Mm/s separeras. SI bild 6: samma värde i mg, sista nollan visar precision, inte större massa. Bild 8: registrera faktiskt visad förklaring om volym.
- Densitet bild 4: håll literfrågan skild från materialfiguren. Ny volymkontroll i förklaringen med svar 2 000, 20, 200 och återkoppling om kant/lager/höjd. Tidigare massaövningar och formelomskrivningskontroller kvar; ytterligare variant med 2,7 g/cm³ och 20 cm³ (54 g), inklusive de tre angivna felmönstren. Efter eget försök kan tidigare SI-förklaring erbjudas.
- Ma3c: registrera rotförlängning när relevant steg visats; återblick efter en relevant uppgift, med aktuell rot två eller tre. Kodad återkoppling från eget svar i den sandboxade ramen; endast validerade meddelanden från ramen och aktuell bild. Inga svarskopior skickas till minnesmodulen. Återblick visar varför samma positiva rot över sig själv är 1.
- Gemensamt: arbetsminne för felmönster, stöd, självständigt förstaförsök, nedtoning efter två egna lyckade försök. Lokal testprofil på localhost, ej aktivering på GitHub Pages. Radering, avstängning, gallring, klassrumsspärr, begränsade kodvärden. Ingen minnesserver.
- SI-regressionen: tre godkända Jafla-resursers antal och ordning kontrolleras; HTML och lektionsskript för två piloter låses mot den publicerade godkända revisionen. Övriga lektioner behåller historisk jämförelse. Fy2 Brytningslagen ligger utanför uppdraget; tidigare webbkontroll rapporterade navigation i tre piloter som godkänd, fel i Fy2. Ingen rättelse där.

## Testbevis
Lokalt: 468 numeriska generatorfall (12 startvärden, tre nivåer), parser, ekvationer, precision, typade enheter och 85 oberoende matematiska prov passerar. Synk av sju genererade kopior och källbindning av 205 poster passerar. Ny J18-enhetstest: vitlista, opt-in, 30 dagar, isolering, radering, nekad lagring, stöd/framsteg och nollställning passerar.
Körbara Chromium/WebKit-prov är kopplade till GitHub Actions, inklusive persistent testprofil, omstart, SI→Densitet, återblick, klassrum och radering samt Ma3c:s rotbråksåterblick. Webbläsare saknas i den lokala exekveringsmiljön; inga nya skärmbilder eller webbläsarresultat intygas innan körningen är grön.

## J18-01–06
| Krav | Byggt | Verifiering |
|---|---|---|
| J18-01 | Gemensam modul, samma origin och profil | Enhetsprov PASS; riktig browseromstart återstår |
| J18-02 | Endast kod, steg, grovt datum; rubriker lokalt | Enhetsprov PASS; kontroll av samtliga visade steg återstår |
| J18-03 | Frivillig återblick efter eget försök; koppling SI→Densitet, rotbråk | Enhetsprov av logik PASS; elevvägar inklusive bevarat utkast återstår |
| J18-04 | Insyn, enskild radering, allt, avstängning, TTL | Enhetsprov PASS; renderad kontroll återstår |
| J18-05 | Av från början; localhost-only; individuellt läge | Enhetsprov PASS; klassrum, profilbyte och visuell kontroll återstår |
| J18-06 | Vitlista, hanterad lagringsvägran, färsk läsning | Enhetsprov PASS; två flikar och nätverksinspektion återstår |

## Lokal start för Luna
Checka ut PR-huvudet. Kör `python3 -m http.server 8123 --bind 127.0.0.1` från repo-roten. Öppna /fy1/kapitel-2/si-systemet/ på 127.0.0.1:8123, välj repetition och öppna Jafla. Under Jaflas minne på den här enheten aktiveras testminnet. Ingen aktivering på produktionsorigin. Gå vidare enligt Astra. För rensning: Stäng av och radera minnet. Ny profil ger separat minne.

Format: `jafla18.explanations.v1` med `v:1, enabled:true, items:[{code,step,day}]`. Maximalt sex ämnesposter, endast kända steg; datum i hela dygn; 30 dagar konfigurerbart i modulen. Rensning av webbplatsdata tar bort minnet. Arbetsminne i RAM; inga namn, konton eller råa svar. 

Riskunderlag (inte juridiskt godkännande): delad profil ger inte elevseparation; andra skript på samma origin kan tekniskt läsa localStorage. Radering krävs vid delad profil. Huvudman/dataskyddsombud bedömer ändamål, rättslig grund, åtkomst, retention, behov av konsekvensbedömning och eventuell webbläsarsynk före aktivering. Ingen generell utrullning eller elevaktivering.

## Kontrollmatris – 57 per pilot
Tidigare Luna-belägg listas som historiska i källrapporten. Denna revision får inte tillgodoräkna tidigare webbläsarpass utan omprov. Lokal testframgång är inte ett fullständigt godkännande av någon hel kontrollpunkt.
| Krav | SI | D | Ma3c | Tidigare belägg / kontrollbehov |
|---|---|---|---|---|
| K01 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Källkarta och bas jämförda. Tidigare Fy1-beslut gäller; ny bokkontroll och direkt Ma3c-originalkontroll saknas. |
| K02 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Index är byteidentiska med basen. Sambanden i stödet är riktade till de etablerade metoderna. Full originaljämförelse saknas. |
| K03 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Oberoende prov 85 och 468 generatorfall passerar. Samtliga äldre uppgifter och lösningar är inte omräknade. |
| K04 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Kubens tre dimensioner, densitetens omskrivning och de två specialtrianglarna omräknade. Alla äldre härledningar saknar nytt belägg. |
| K05 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Bild 1 och 11 i Fy1 visar tre mål och motsvarande kontroll. Ma3c har mål på bild 1 och uppgifter på bild 11; visas i bildproven. |
| K06 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Båda Fy1 har tänketid och gemensam modell. Ma3c har beslut före lösning. Alla lärar- och elevvägar återstår. |
| K07 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Riktade prov av felsvar och skyddad vy passerar. Alla svarsalternativ och återkopplingsvägar är inte provade. |
| K08 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Kub, densitet och rotbråk har sammanhängande steg. Äldre lösningskedjor är inte fullständigt omräknade. |
| K09 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Upprätta enheter och matematiska bråk kontrollerade i riktade fall. Alla etiketter, dynamiska värden och svar kräver inspektion. |
| K10 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Bokhänvisningar är bevarade från basen. Aktuell upplaga och samtliga uppgifter har inte verifierats mot boken. |
| K11 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Socrative på SI 9, mätaktivitet på D 9 och bokarbete på M 11 bevarade. Aktivitetskod och originalens alla moment ej nyverifierade. |
| K12 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Startbilder och centrala figurer har inspekterats. Bildvis behovsprövning av samtliga interaktioner återstår. |
| K13 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Kvadratens diagonal, triangelns höjd och lika volymer kontrollerade. Övriga geometriska lägen behöver full kontroll. |
| K14 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Ljusets enheter, densitetens lutning och sidrollerna vid 30°/60° jämförda i riktade fall. Alla modellfall återstår. |
| K15 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Ma3c:s diagonal och höjd byggs stegvis; tidigare led finns kvar. Samtliga lösningsvägar är inte inspekterade. |
| K16 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Reglage och modeller bevarade. Alla ändlägen, mellanlägen och kombinationer har inte omprovats visuellt. |
| K17 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Återgång och stegning provas i riktad matris med reducerad rörelse. Normal rörelse och alla återställningar återstår. |
| K18 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Gemensam fokusfunktion är synkroniserad. Full visuell kontroll av 20/100-procentslägena och tangentbord återstår. |
| K19 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Bildurval i fyra bredder inspekterat. Taxietikettens överlappning rättad. Full inspektion i samtliga kombinationer återstår. |
| K20 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Bildinsamling omfattar 107 tillstånd per bredd och motor. Inspektion gjord i urval. Alla åtta kombinationer och representativa tillstånd är ännu inte färdiggranskade. |
| K21 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Riktad pilotmatris omfattar klick, hjälp, återgång och figursteg. Alla diskreta kontroller, länkar och inmatningssätt återstår. |
| K22 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Index identiska mot Astra; ändrade JS- och stödfiler jämförda. Full rendering av alla relevanta interaktioner återstår. |
| K23 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Versionsbindning och synk kontrollerade lokalt, 205 bindningar över 1 415 poster och sju genererade kopior. Ingen ny AI-attest. |
| K24 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | J17-SOL-08 och J17-LUNA-09 loggade. Kvarstående kontrollgränser redovisas här; slutrevisionens omprov krävs. |
| K25 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | PR är utkast. Relevant full regression på slutrevisionen, main och Pages återstår. Ingen sammanslagning. |
| K26 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Denna rapport och Sols karta finns. Fullständig slutgrind, publicerad revision och lärarens beslut återstår. |
| J15-01 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | 33-bildskarta finns, med källbegränsningarna ovan. |
| J15-02 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Ordinarie index oförändrade. Nya steg använder etablerade samband. Direkt originaljämförelse saknas. |
| J15-03 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Literomvandling, omskrivning och rotbråk förklaras med varför. Alla hjälpsvar ej lästa. |
| J15-04 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Riktade hjälpval och skyddade vyer testade. Alla hjälpval på varje bild återstår. |
| J15-05 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Egna svar provas i riktade pilotvägar och generatorfall. Full kontroll av alla svarsmängder återstår. |
| J15-06 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Parser och MathML-förhandsvisning kontrollerade. Beröring och samtliga renderade notationer återstår. |
| J15-07 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Riktade ekvations-, enhets- och precisionsprov passerar. Alla relevanta domän- och ekvivalensfall återstår. |
| J15-08 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Lokala prov av syntax, parentes och division med noll. Alla felvägar i renderad vy är inte provade. |
| J15-09 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Felmönster för densitet och trigonometriska kvoter finns. Full felsvarsmatris saknas. |
| J15-10 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Rätt svar prövas före felkandidat i lokala prov. Tvetydiga fall behöver fullständig genomgång. |
| J15-11 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Densitetens formelomskrivning och Ma3c:s sidroll har riktade följdfrågor. Alla oväntade fel återstår. |
| J15-12 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Riktad hjälp till mellanled och förkunskap finns. Alla stöd- och omförsöksvägar återstår. |
| J15-13 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Återgång med bevarat svar och enhet prövad i Fy1. Ma3c och alla avbrottslägen återstår. |
| J15-14 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Tidigare steg behålls i de inspekterade förklaringarna. Samtliga kedjor återstår. |
| J15-15 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Skyddade uppföljningar jämförda med basen; facitdöljning i alla interaktionslägen återstår. |
| J15-16 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Kuber, graf och specialtrianglar har riktade figurer. Full behovsinventering per bild återstår. |
| J15-17 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Pythagoras och densitetsgrafens etikett kontrollerade. Alla figurers geometri återstår. |
| J15-18 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Gemensam modell och återställning finns. Ändlägen och kombinationer behöver full omkontroll. |
| J15-19 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | 468 Fy1-fall över 12 startvärden och tre nivåer passerar. Full progression i alla pilotvägar återstår. |
| J15-20 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Rätt med stöd skiljs från eget försök i riktade prov. Alla övergångar till ny uppgift återstår. |
| J15-21 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Sju genererade kopior och källbindning kontrollerade med synk- och registerprov. |
| J15-22 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Lokal begränsad parser och inga nya externa anrop i ändringarna. Full nätverks- och lagringskontroll återstår. |
| J15-23 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Riktad fyrbreddsmatris och inspekterade bildurval finns. Full K20-inspektion återstår. |
| J15-24 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Fellogg och kodprov finns. Slutgrind och lärarens beslut om standarden återstår. |
| J17-01 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Lokala frågor, figurer och återgång har riktade webbläsarprov. Alla ingångar och fokuslägen återstår. |
| J17-02 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Riktade frågor om liter, prefix och rotbråk kontrollerade. Alla sök- och hjälpsvar är inte genomlästa. |
| J17-03 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Ma3c:s konstruktionssteg har särskilda markeringar. Pekmål efter all rullning, ändrad bredd och reducerad rörelse återstår. Ma3c:s tidigare brist är rättad i kod. |
| J17-04 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Parser, symboler, precision och MathML prövade lokalt och i urval i webbläsare. Full visuell notation återstår. |
| J17-05 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Densitetens felaktiga omskrivning upptäcks i riktat prov. Alla felkategorier och mellanled återstår. |
| J17-06 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | 468 numeriska generatorfall passerar. Full elevprogression och Ma3c:s samtliga vägar återstår. |
| J17-07 | OMPRÖVAS | OMPRÖVAS | OMPRÖVAS | Versionssynk och lokal kod kontrollerade. Fullt nätverks-, lagrings- och säkerhetsprov återstår. |

## Fellogg för denna revision
- J18-SOL-01: minne kunde annars räknas vid panelöppning; registrering av förklaringssteg.
- J18-SOL-02: raderade poster får inte ligga kvar som aktiv återblick; rensning vid storage-event och lokala knappar.
- J18-SOL-03: minnet får inte synas i klassrum; kontroll vid lägesbyte, sidutträde och reset.
- J18-SOL-04: tidigare QA jämförde mot HTML före godkända Jafla-resurser; ny låst pilotbas, övriga kontroller bevarade.
- J18-SOL-05: lokal miljö saknar körbar Chromium och WebKit. Browserprov har lagts till i CI men är inte bekräftade i denna rapport.

**Publiceringsgrind:** Luna måste kontrollera kvarstående punkter, korrigera fynd samt köra hela browser- och visuella matrisen. Ingen elevpublicering eller standardattest från Sol.

## Uppföljning av omprov
- Funktionsrevision b714aec74ccdb59c68fc7acb6fe494cfad49c0a0: Chromium, jobb 164098732908, PASS J17 samtliga tre piloter och fyra bredder, samt J18 SI→Densitet efter webbläsaromstart, återblick, klassrum, radering, Ma3c rotbråksåterblick. Skärmbilder inspekterade. Fynd: återblicken i Ma3c låg efter hela ramen. Rättad i nästa kodrevision så att den ligger direkt under elevens aktuella återkoppling med pekanimation och MathML. Radera alla förklaringar behåller den lokala testinställningen; stäng av raderar och inaktiverar. Promptens rotbråk återges som MathML. Lokala omprov passerar. Ny browserkörning krävs för rättelserna.
- Publiceringsregistret uppdaterat för delade källor och berörda pilotlektioner. Övriga två Ma3c-paneler är byteidentiska. Katalog, sökprov, policyprov och aktuell registerkontroll passerar lokalt utan AI-godkännanden.

## Senare beslut från Jacob
Lokalt minne ska vara på i individuellt läge även i elevdrift. Standard är nu på, med separat avstängning och radering. Avstängning lämnar enbart en lokal inställning med enabled=false så att valet består. Klassrumsläget läser och skapar inga personliga påminnelser. Tidigare krav på avstängd elevdrift har ersatts av det nya beslutet. Delad webbläsarprofil innebär delat minne. Huvudmannens dataskyddsbedömning är inte verifierad här. Nya webbläsarprov krävs för detta beslut.
