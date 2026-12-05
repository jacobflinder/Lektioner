# Fy1 kapitel 4 – visa fysik (2026-12-05)

## Underlag och avgränsning
Lärarens uppdrag: förbättra det kraftkapitel som hittills finns, efter SI-systemet och rörelsekapitlet. Alla 13 befintliga elevsidor i kraftkapitlet inventerade i undervisningsordning. Inga nya parallella lektioner. Läst AGENTS.md, figurinstruktionen, kursbibliotek och webbplanering, samtliga 13 lektionsskript och respektive befintliga QA-skript. Tidigare dokumenterade originalkartor:
- [Vagn, acceleration och Newton I–II](fy1-vagn-acceleration-newtons-lagar-gy25.md)
- [Kraftförsök, repetition och Newton III](fy1-kraftforsok-repetition-newton-3-gy25.md)
- [Tyngdkraft, PhET, Hooke, gravitation och friktion](fy1-tyngdkraft-phet-hooke-gravitation-friktion-gy25.md)
- [Lutande plan, kraftmoment och repetition](fy1-lutande-plan-kraftmoment-repetition-arbete-gy25.md)

Kartorna dokumenterar tidigare granskning av original-PDF, filmer, transkriptioner och bok. Originalfilerna för dessa pass var inte direkt åtkomliga i denna omgång. Ny direkt originalkontroll kan därför inte påstås. Förbättringarna utgår från de kartlagda momenten och befintlig elevtext; inga alternativa lösningsmetoder införs.

## Ändringskarta
| Lektion | Bild | Bevarat och metodtrogen vidareutveckling |
|---|---:|---|
| Krafter och Newtons första lag | 2 | Befintlig klossdemo: träklossens olika undersidor, 500 g tillägg och horisontell dynamometer visas som faktisk försöksuppställning, före förutsägelsernas återkoppling. |
| | 3 | Samma tre kraftfall. Normalkraft från kontaktytan, lodräta pilar något sidoförskjutna för läsbarhet; samma belopp. Efter elevens försök visas också schematiska lägen vid lika tidsintervall: vila, jämn rörelse och bromsning efter att draget upphört. |
| Newtons andra lag | 3 | Rondellfrågan får en topvy med tangentiella hastigheter, utan facit om accelerationens riktning. |
| | 4 | Samma filmvärden, kraftpilar och beräkningar. Accelerationspil på egen gemensam skala efter aktivt val, från noll till 3 m/s² samt fallet med 130 kg. |
| Laboration – olika krafter | 4 | Originalstationer 4–6, boll i snöre, luftkuddepuck och raket utan motorpådrag illustreras utan facitpilar. |
| | 6 | Originalstationer 9–10, kula i två snören och planka på två bockar visas för elevens friläggning. Alla tio stationer bevarade. |
| Försök med vagn och vikt | 4 | Samma 250 g vagn; avgränsad vagn med tråd genom systemgränsen. Lärarens ordning hela systemet före vagnen ensam bevarad. |
| Extra övning Newton I–II | 2 | Samma massa på jorden och månen, olika g och uppgiftens värden. Inget facit i figuren. |
| | 4 | Två vagnar vid lika tidsintervall, jämn rörelse respektive minskande fart. Eleven bestämmer resultanten. |
| Newtons tredje lag | 2 | Samma kraftpar 60 N och massreglage. Separata accelerationspilar med gemensam accelerationsskala: lika krafter men olika acceleration vid olika massa. |
| | 3 | Fjäderns högra anslutning når den andra kraftsensorn i demonstrationsfiguren. |
| | 4 | Hand och bord separeras i två figurer med markerad kontaktpunkt. Eleven ritar själv kraftparet. |
| | 5 | Simmare och person på rullskridskor vid vägg konkretiserar befintliga exempel, före svar. |
| Tyngdkraft och normalkraft | 2 | Två föremål med olika massor vid samma fallhöjd. Bevarar förklaringen med a=mg/m. |
| | 7 | Hiss, person och våg samt uppåtriktad hastighet; eleven avgör acceleration och kraftbalans när hissen bromsar. |
| Laboration 13 – PhET | 2 | Schematisk uppställning för originalets 40 kg och 150 N. PhET och alla mätuppgifter bevaras; ingen påhittad avläsning. |
| Hookes lag och gravitationslagen | 3 | Fysisk fjäder med obelastad referens och centimeterskala följer samma Δl=F/k som grafen. Val av fjäder och belastning bevaras. Dold lösning visas på begäran; responsiv placering. |
| | 6 | Centrumavstånd R och 2R visas skalriktigt i den befintliga härledningsfrågan. |
| Friktion | 1 | Samma pulka med två alternativa snörriktningar; inte två samtidiga drag. |
| | 7 | Last på ett accelererande flak. Friktionens riktning ska fortfarande bestämmas av eleverna. |
| Lutande plan | 3 | Ny jämförelsemodell för just de tre redan behandlade fallen. Längs planet är utför positivt. Illustrativa Fₓ=5 N och Ffr=3,5,7 N, samma skala och nettokraft efter eget försök. Klossen antas redan glida utför. |
| Kraftmoment och tyngdpunkt | 3 | Samma kraft och vinkel i två geometriska representationer: vinkelrät momentarm respektive kraftkomposant. Ingen ny lösningsmetod. |
| Extra övning kraftkapitlet | 2 | Två kälkar med två systemgränser, jämför vad som är internt och externt. |
| | 4 | Befintligt snörkraftsreglage, nu även de givna friktionskrafterna. Samma skala 3 SVG-enheter/N för drag, friktion och snörkraft; snörkraftspilarna är förskjutna i höjd för läsbarhet. |

Totalt 24 bildytor ändrade av 113 befintliga bilder (10+10+9+8+8+9+9+8+9+9+8+8+8). Övriga bilder behålls eftersom de redan har en relevant representation eller är mål, bokarbete, muntliga resonemang eller redovisning där en ny figur inte tillför det aktuella syftet. Denna riktade omgranskning är inte ett nytt slutgodkännande av alla oförändrade figurer. Inga nya slides, inga nya Socrative-pass eller laborationer. Samtliga tre mål per pass, bokhänvisningar, instruktioner, beräkningar och ordningsföljder bevarade.

## Kontroll
- Exekverade faktisk lektionsdata före och efter med oförändrade gemensamma lektionshjälpare och begränsad DOM-stubb. Samtliga 13 bildantal lika; samtliga 113 bildobjekt identiska bortsett från de 24 sidorepresentationerna. Ytterligare justeringar gäller endast figurernas geometri och layout samt modellernas anslutning. Syntaxkontroll genom JS-kompilering för alla ändrade skript och det nya testet.
- Oberoende räknefall: Newton II 50/50=1, 100/50=2, 150/50=3, 106/130≈0,815 m/s²; Newton III 60/60=1 respektive 60/120=0,5 m/s²; Hooke 2/50=0,04 m, 2/100=0,02 m; centrumavståndet 2R ger g/4; lutningsfallen 5−3=2, 5−5=0, 5−7=−2 N; kälkar med 16/20/24 N ger a=1,2/2,0/2,8 m/s² och Fₛ=9,6/12,0/14,4 N. Momentarmens fotpunkt i den nya 45°-figuren är (88,30), O=(24,94), kraftlinjen går genom (152,94) med riktning (1,1); (64,−64)·(1,1)=0. 
- Ny separat lesson-visa-fysik.cjs under kapitel 4 ingår i befintlig Fy1-workflow genom globben lesson-*.cjs. Kontrollerar 24 ändrade bildytor vid 390×844, 768×1024, 1280×800 och 1920×1080; skärmbilder, horisontell klippning, kritisk SVG:s nederkant vid dator/projektor, geometriska räknefall, tänketid och återställning. Befintliga 13 testsviter är orörda.
- Publiceringsstopp tills faktiskt aktuella browser-QA och visuell inspektion godkänts. Det går inte att påstå ny direkt kontroll mot originalfilmer/PDF:er eller faktiskt se elevernas förståelse i klassrummet. Ingen ändring av delade komponenter eller andra kapitel.

## Slutkontroll av den riktade visuella revisionen
GitHub Actions 47530754393, kodcommit ad546f31ce961fafa15a5f3ea5eb8d0bf21d72c4, slutförd med success. Alla 13 ursprungliga lektionssviter och den nya riktade sviten passerade. Artifakt 15937133669 hämtades och öppnades: 140 faktiska renderade PNG-skärmbilder i kapitel-4-visa-fysik, 35 per visningsstorlek. Visuell inspektion av dessa i 390×844, 768×1024, 1280×800 och 1920×1080 genomförd, inklusive startlägen och visad återkoppling för de ändrade modellerna. Figurerna, reglagen, riktningarna och responsiv placering framgår; inga blockerande visuella avvikelser i de inspekterade vyerna. På mobil kräver långa bilder vertikal scroll. Särskilt kontrollerades fjäderns förlängning och graf, systemgränser, accelerationspilar, friktionsfallen och momentarmen. Originalkällkontroll för denna begränsade visuella revision bygger på de tidigare dokumenterade originalkartorna och exakt bevarad elevtext, lösningsgång och uppgiftslista; inte en ny direkt kontroll av originalfilmer eller PDF. Ingen ny metod eller ändring av centralt stoff. Denna revision kan publiceras utan att påstå ny fullständig originalgranskning eller klassrumsvalidering. Kontroll av Pages efter merge återstår.
