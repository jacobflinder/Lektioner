# Verifiering – rätvinkliga trianglar, VT27

2026-12-25. Status: SLUTGRANSKAD – PUBLICERING BEGÄRD. PR [#622](https://github.com/jacobflinder/Lektioner/pull/622). Ingen AI-attest.

## Version och reproduktion

Bas: `4d0ef91a04073e161c15e5a78a32fb2fd472758d`. GitHub-källcheckpoint `3b299f3b867c9cda093450e01531b087a7863d3b` är trädidentisk med lokala `73c952ce`. Källfilernas slutliga blobbar finns i [källmanifestet](ratvinkliga-trianglar-kallmanifest.json). Efter checkpointen flyttades det långa hypotenusanamnet fritt från sidan; en uttrycklig geometriassertion och separat omtest tillkom. Ingen ändrad matematik eller övningsbank.

Testmiljö: macOS, Node 22.24.0, Python 3.11, Playwright 1.56.1, Chromium 141 och Playwright WebKit. Reell browserrendering mot lokal HTTP-server, inte en mockad DOM. Projektor är en viewport i 1920×1080; fysisk utrustning och elever är inte provade. Reducerad rörelse samt repetitions- och klassrumsläge ingår i huvudmatrisen.

Från reporoten, med Playwright installerat och lokal server på port 8123:

```sh
python3 -m http.server 8123 --bind 127.0.0.1
# I en annan terminal; ENGINE=chromium/webkit och WIDTH=320/390/768/1280/1920:
node .github/qa/ma3c-vt27-ratvinkliga.cjs
node .github/qa/ma3c-vt27-jafla15.cjs
node .github/qa/jafla-ratvinkliga-trianglar.cjs
node .github/qa/visualisering-ratvinkliga-trianglar.cjs
# QA_BROWSER=chromium/webkit; QA_WIDTH=390/768/1280/1920:
node .github/qa/ma3c-kap4-standard-01.cjs
python3 .github/qa/ma3c-vt27-matematik.py
node .github/qa/jafla15-week.cjs --static
node jafla/pedagogik/sync-jafla15.mjs --check
node jafla/kunskap/build-catalog.mjs --write
node jafla/kunskap/test-search.mjs
node jafla/kunskap/test-publication.mjs
node jafla/kunskap/check-publication.mjs 4d0ef91a04073e161c15e5a78a32fb2fd472758d
```

WIDTH=320 används i VT27-testet och figurtestet; övriga standardmått är 390×844, 768×1024, 1280×800 och 1920×1080. I CI ligger skärmbilder i jobbets artifact. Installera samma Playwright-version; sätt NODE_PATH om paketet installeras utanför repot.

## Faktiskt genomförda kontroller

| Kontroll | Omfattning | Resultat |
|---|---|---|
| Samlad browsermatris | 30 körningar: VT27 2 motorer×5 bredder; före/efter 2×4; lektionsstandard 2×4; äldre Jafla-regression 2×2 (390/1280). | 30/30 PASS på checkpointens innehåll. [Maskinell sammanställning](ratvinkliga-trianglar-testresultat.json). |
| Slutlig etikettplacering | Ny geometriassertion för hypotenusanamnet; VT27 omtest på slutliga källblobbar. | 10/10 PASS på slutliga källblobbar, 770 kontroller per körning (7 700 totalt); ingen överkorsning vid A/B. |
| Själva elevbesluten | Alla sidroller rätt/fel, vinkelbyte/omförsök, tre definitioners markeringar, alla funktionsval, stegvis lösning/reset, öppna/stäng härledningar/bevis, vinkelbyte i samma komplementtriangel. | PASS i huvudmatrisen. |
| Reglage och matematik | Skala 1/1,5/2/2,5/3; arcus 10/42/80°×sin/cos/tan×båda riktningar; konstant hypotenusa; alla fyra BCD-vyer. | Oberoende geometri och numerik PASS. Ingen punkt flyttas vid isolering. |
| Dold återkoppling och fokus | Fokus av vid start; Visa alla öppnar inte facit; öppnade led läsbara; inga nästlade fokusblock; samtliga tidigare lösningsled kvar. | PASS. WebKit-knappens verkliga träffyta korrigerad. |
| Jafla | Alla 10 bildkopplingar, samtliga gamla stödval, tre svarsalternativ och återkoppling, enklare/egna exempel, nya varianter, kumulativa steg, separat slutbildsskydd. | PASS i den befintliga Jafla-regressionen. |
| Begrepp och frågor | Alla 14 begrepp och deras figurer/kontrollfrågor, första bokstaven, radering, tangentbordsval, hela efterfrågade elevfrågor, okänd fråga, inget oönskat bildbyte, aktuell källfigur i stödet. | PASS i VT27-testet. |
| Bevarad Jafla 1.5-inmatning | Fyra beräkningsbilder: otolkbar syntax, felsvar, diagnostik, paus utan ändrat svar, rätt svar med enhet, kumulativ lösning och ny uppgift. | PASS i Chromium och WebKit vid 390 px. Native touch på sid-/resetknappar och tangentbord på vinkelreglaget ingår. |
| Gemensam veckoregression | Rätvinkliga huvudfigurer ersätter extrakopior i testet; samma prov av begrepp, återställning, navigation och figurer. Fyra andra moduler oförändrade. | Alla fem moduler PASS i Chromium/WebKit, 390 px. |
| Samtliga 108 befintliga uppgifter | Oberoende kontroll från figurens givna värden: Pythagoras, sidroller, skala, funktion, algebra, vinkel, bråk och sammansatt figur. | PASS, inga gamla uppgiftstexter/facit/ledtrådar/återkopplingar ändrade. |
| Matematikmotor | 1 584 generatorfall; 804 avrundade felsvar; 12 tvetydiga felmatchningar; 4 688 kontrollfrågor; äldre banker i strukturkontroll. | Befintlig statisk regression PASS. Ingen ny matematisk parser. |
| Säkerhet | Sandbox allow-scripts, ingen parent-DOM/lokal lagring/nätåtkomst från panelen; inga externa sidresurser. Ändrad HTML respektive visualiseringsfil hindrar Jafla-start. | PASS; inga integritetsskydd försvagade. |
| Versionsbindning och bibliotek | Sju omgranskade kort; exakta MathML-utdrag; katalog, sökning, publiceringspolicy, källa/delta och sju synkade panelkopior. | PASS lokalt; approvals.json oförändrad och inga godkända AI-kort. |
| Syntax/struktur | JS-syntax, Python-matematiktest, lektionsstandard och git diff --check. | PASS. |

## Matematiska värden och metod

Oberoende beräknat: 9·tan 36° = 6,538882752… cm; 14·cos 52° = 8,619260655… cm; 8/sin 35° = 13,947574365… dm; arccos(12/20) = 53,130102354…°. BCD: B = 24,775140569…°, C = 12,094757077…°, D = 143,130102354…°. Ingen användning av avrundade mellanvärden krävs i den symboliska kedjan. Pythagoras följt av cosinus/arccos, vinkelskillnad och vinkelsumma är bevarat. Alla ursprungliga MathML-uttryck och BCD-bildens hela ursprungliga HTML jämförs mot baslinjen; tillagda algebraiska led redovisas separat.

Komplementbeviset bygger på vinkelsumman och att samma katet är motstående till v och närliggande till den andra spetsiga vinkeln. Villkoret spetsig vinkel och gemensam hypotenusa finns med. Skalsambandet förutsätter positiv faktor. Inga numeriska modellkontroller kallas allmänt bevis.

## Visuell kontroll och återstående avgränsningar

Faktiska öppnade bilder och slutkedjor granskade, inte bara elementförekomst: samtliga tio bilder i datorvy, mobila vyer inklusive 320 px och projektorvyer. Skala, A/B-byte, kvotmarkering, arcusändlägen, full BCD-kedja, stödfigurer och utfälld slutkontroll ingår. Regressionen sparar även surfplatta och båda motorerna. Kontrollerna fångade och rättade korsad hypotenusaetikett, intern MathML-klippning, för liten figurtext och WebKits rullningslist vid fokusknappen. Se [arcus](bilder/arcus-webkit-1280.png), [BCD i projektorformat](bilder/bcd-chromium-1920.png) och [hypotenusa på smal mobil](bilder/hypotenusa-chromium-320.png).

Naturlig vertikal rullning behövs när alla definitioner, fördjupningar eller hela slutkontrollen öppnas. Den fasta navigeringen kan i en fullsidesskärmbild ligga över en rad vid den aktuella scrollpositionen; innehållet är åtkomligt genom vanlig rullning. Fokus behöver inte vara aktiverat för läsning. Oberoende granskare bör bedöma genomgångens tempo och användning av de utfällbara delarna på Jacobs projektor.

Tidigare körningar behålls som rättelsehistorik, inte som godkännande: äldre standardtest klickade på ett innerfacit medan ytterdelen var stängd; nu undantas just dolda föräldratillstånd och innerfacit öppnas/provas uttryckligen i VT27-testet. Inga force-klick eller borttagna innehållsassertioner. Två Chromium-mobilstarter uteblev vid parallell uppstart i den lokala miljön; samma produktversion passerade separata omtester. Orsaken fastställdes inte. Slutmatrisen med separata mobilstarter passerade; följ CI:s isolerade jobb vid slutgranskningen.

Aktuell boks faktiska uppgiftsinnehåll och lektionsoriginal har inte kunnat granskas lokalt. Bokhänvisningar bekräftas av Jacobs uppdrag och planeringen. Ingen elevprövning, fysisk projektor, Spotlight/Logitechmus, ny originalfilmattest eller verifiering på publicerad elevsida har genomförts. GitHub Actions är ett separat spår och får inte räknas som PASS innan respektive jobb är klart på slutlig PR-revision.

## K01–K26

| ID | Status | Belägg/avgränsning |
|---|---|---|
| K01 | EJ KONTROLLERAD | Tillgänglig kod, didaktik, planering och källkarta kontrollerade; själva originalet saknas. Jacobs uttryckliga reservregel använd. |
| K02 | PASS | Samma ordning, värden, algebra och Pythagoras/arccos. Ingen metodkonflikt eller ny standardmetod. |
| K03 | PASS | Oberoende kontroll av 108 uppgifter och fyra grundexempel samt BCD. |
| K04 | PASS | Två bevarade härledningar och nytt villkorat komplementbevis, tillgängliga på bild 3. |
| K05 | PASS | Start/återblick, tre identiska mål i början/slut, tre individuella kontrollmoment. |
| K06 | PASS | Bildkartan dokumenterar A–D och elevbeslut; kort huvudspår, separat fördjupning/boktid. |
| K07 | PASS | Rätt/fel, omförsök, dolt facit och skyddad slutkontroll browserprovade. |
| K08 | PASS | Alla gamla led kvar, nya led i båda ekvationsleden, kumulativa prefix/reset. |
| K09 | PASS | MathML i uttryck och dynamiska tal; intern etikettklippning mätt och rättad. |
| K10 | EJ KONTROLLERAD | Sid-/nivåintervall verifierade mot uppdrag/planering; faktisk bok ej tillgänglig. Alla deluppgifter, minst två hela nivåer och läxa kvar. |
| K11 | PASS | Inga ursprungliga aktiviteter borttagna. Ingen Socrative finns i baslektion/källkarta; ingen kod uppfunnen. |
| K12 | PASS | Behov inventerat på alla tio bilder och i Jafla. Exit kräver elevens egen figur. |
| K13 | PASS | Skal-/vinkelgeometri, konstanta punkter och etiketter granskade och omräknade. |
| K14 | PASS | Samma värden/sidor i figur, beräkning och aktuellt Jafla-stöd. |
| K15 | PASS | Kumulativa steg och bevis; numeriska svar dolda före visning. |
| K16 | PASS | Geometri och MathML ändras samtidigt i skala/arcus. |
| K17 | PASS | Manuella reglage/klick, reset och repetition. Ingen tidsstyrd rörelse att pausa. |
| K18 | PASS | Gemensam fokusmotor och panel bevarade; verkligt WebKit-klick rättat; inga nästlade block/facitläckor. |
| K19 | PASS | Lokala renderingar och etikettkontroller; lång öppnad helhet använder vertikal rullning. |
| K20 | PASS | Faktisk browsermatris och bildinspektion; fysisk projektor/klassrum redovisas separat. |
| K21 | PASS | Navigation, lärarstöd, lägen, kontroller, keyboard/touch, reset, resurser och JS-fel kontrollerade. Tidigare parallella startobservationer redovisade ovan. |
| K22 | PASS | Alla tio bilder, uttryck och 108 övningar jämförda. Endast dokumenterade tillägg/flytt av dubbelpaneler. |
| K23 | PASS | Källkort, digest, katalog och synk lokalt gröna; inga AI-godkännanden. |
| K24 | PASS | Fellogg RT-001–003 och rättelsehistorik; K01/K10 kvar inför slutgodkännande. |
| K25 | EJ KONTROLLERAD | Lokal regression och GitHub-källträd verifierade. Slutlig CI ska avläsas; publicerad adress kontrolleras efter merge. |
| K26 | PASS | Bildkarta, tester, källluckor, återanvändbar standard och nästa steg dokumenterade. |

## J15-01–J15-24

| ID | Status | Belägg/avgränsning |
|---|---|---|
| J15-01 | PASS | Bildkarta och sju kort; källluckan enligt K01 uttrycklig. |
| J15-02 | PASS | Metod, ordning, notation och 108 bevarade uppgifter. |
| J15-03 | PASS | Samtliga bildförklaringar/varför/förkunskaper genomlästa; mer konkreta tal och mindre upprepning. |
| J15-04 | PASS | Alla befintliga stödvägar browserprovade; slutkontroll skyddad. |
| J15-05 | PASS | Fyra egeninmatningsvägar och motsvarande statiska generatorfall. |
| J15-06 | PASS | MathML-preview, otolkbar/rätt inmatning; befintlig inmatningsmotor bevarad. |
| J15-07 | PASS | Statik: ekvivalens, form, avrundning, enheter och domän; faktisk rätt enhet i browser. |
| J15-08 | PASS | Oväntad syntax bedöms inte som rätt/fel; browserprov med x. |
| J15-09 | PASS | Sid-/kvot-/algebramissförstånd i bildkartan; befintlig felsvarsmatris bevarad. |
| J15-10 | PASS | Gamla felsvar/återkopplingar oförändrade; statiska fel- och tvetydighetsfall passerar. |
| J15-11 | PASS | Oväntat felsvar startar diagnostik i browser; statiskt 4 688 kontrollfrågor. |
| J15-12 | PASS | Bildspecifikt algebra-/förkunskapsstöd och bevarad diagnostik. |
| J15-13 | PASS | Paus lämnar ursprungssvaret oförändrat; rättning kräver nytt eget svar. |
| J15-14 | PASS | Kumulativa lösningar i lektion, gamla övningar och egeninmatning. |
| J15-15 | PASS | Facitdöljning, egen preview och slutkontroll prövade. |
| J15-16 | PASS | Visuellt behov per bild; ingen extra dekorativ exitfigur. |
| J15-17 | PASS | Faktiska geometrier och samma givna tal, inkl. etikettmätning. |
| J15-18 | PASS | Reglage/reset/markering direkt och synkront. |
| J15-19 | PASS | Befintliga nivåer/varianter bevarade, oberoende numerik och variationsregression. Ingen ny nivåattest från elevresultat. |
| J15-20 | PASS | Ny uppgift återställer svar och steg; gamla exempel och självtest separerade. |
| J15-21 | PASS | Reproducerbar synk för alla sju; ingen ny parser/CAS. |
| J15-22 | PASS | Sandbox/nät/lagring och versionskontroll prövade; ingen generativ AI. |
| J15-23 | PASS | Två motorer/fem bredder, båda lägen, fokus och verklig bildgranskning lokalt. |
| J15-24 | EJ KONTROLLERAD | Slutgranskning av tillgängligt underlag genomförd. Full original-/bokkontroll och klassrumsprövning saknas. |

## Slutgranskning och CI 2026-12-25

PR-revision d3237132 hade fem felande arbetsflöden. Jaflas frågeguide väntade inte på listans innehåll och förväntade sex begrepp för trianglarna i stället för fjorton. Den äldre figurkontrollen sökte sidnamn före visning. Två standardkontroller jämförde MathML med olika mellanrumselement. Före/efter-testet tillämpade nya breddkrav även på historisk kod, som redan hade en 375 px bred vy vid 320 px. Kraven gäller fortsatt fullt ut för den nya vyn. Historisk vy används för innehållsjämförelse.

Efter rättelse passerade figurtestet vid 320 px i Chromium och WebKit med 1 434 kontroller per motor. Båda standardtesterna passerade i Chromium 390 px, inklusive kapitelkontrollen för nio lektioner. Frågeguiden omtestas med väntan på synliga alternativ. Ny CI kör hela matrisen på rättad revision. Kontroll av Pages följer efter merge.
