# JAFLA 2.0 – gemensam utvecklingsstatus
Lärarbeslut 2026-12-15 (Jacob). Nytt huvudspår. Utkast, ej elevgodkänd tjänst.

## Beslut och gränser
- Gemensam motor för Fy1, Fy2, Ma3c, Ma4, Ma5; bevara fungerande 1.0 och serverfritt stöd. Pausa omfattande manuell produktion av nya 1.0-installationer. Ingen automatisk versionsväxling. Äldre krav på massutrullning underordnas detta beslut; metodnorm, källtrohet, MathML, figurer, kumulativ lösning, hjälpalternativ, synk vid publicering och alla godkännandegrindar kvarstår.
- Ingen tredje kunskapsinhämtning. Samordna, källverifiera och granska befintliga kort. Inga fabricerade attester.
- Figurmotor högsta utvecklingsprioritet. Bildtolkning senare. Ingen ny server från grunden. Qwen3.6-35B-A3B-4bit via oMLX är huvudsaklig testmodell enligt lärarbeslut; ingen modelländring utan belägg.
- Ingen riktig elevtrafik före huvudmannens säkerhets- och dataskyddsbedömning. Ingen direktanslutning till privat Mac, ingen permanent elevhistorik, betyg, individuella statistikprofiler eller skyddade bedömningar. Utgående hämtning ur godkänd mellanserverkö är önskad arkitektur. Kommunens godkända infrastruktur först; Eurobase/Supabase endast efter verifierade avtal och villkor. Felkod 53003 bevisar inte avsaknad av Azure. Endast lokala syntetiska tester nu.


Pilotundantag (förtydligat lärarbeslut 2026-12-15): exakt två nya Jafla 1.0-pilotlektioner totalt utöver befintliga Newtons andra lag. Enligt verifierad kursplanering: måndag 11 januari 2027, Fy1 9.4 Kärnreaktioner och massdefekt – fortsättning (`fy1/kapitel-9/karnreaktioner/`); tisdag 12 januari 2027, Ma3c/mato1c Trigonometri i rätvinkliga trianglar – repetition (`mato1c/kapitel-4/ratvinkliga-trianglar/`). Inte två per kurs. Dessa två avgränsade serverfria piloter undantas från pausen i manuell produktion; ingen ytterligare massutrullning. Samtliga käll-, ämnes-, pedagogiska och tekniska granskningsgrindar kvarstår. Ingen generativ AI-elevtrafik eller automatisk övergång till 2.0 utan erforderliga godkännanden.

## Inventering 2026-12-15
Basrevision main da8c2f58faaece7806385648acf7ea2319b326bc. Status kontrollerad via GitHub, inte antagen från tidigare chattar:
| PR | Status | Samordning |
|---|---|---|
| #539 | sammanslagen | SymPy, återanvänd befintlig beräkningsmotor |
| #550 | stängd, ej sammanslagen | #551 är kumulativ; inte två oberoende merge |
| #551 | öppen | 218 adresser, 1132 kort, ca 1900 MathML-fragment enligt PR-underlag; adress/kort är ej godkänd ämnestäckning. approvals.json på 754a2b276bbea47944cf45eff6d3e0f2c8a7b441 faktiskt avläst: tom cards-lista |
| #552 | öppen | 100 syntetiska lärartestfall, 20 per kurs; ej bevis för modellkvalitet |
| #553 | öppen | syntetiska bildtester; bevara, senare integration |
| #554 | öppen | befintlig servergren, lokal adapter, kalkylbindning, integritetsarbete, lärarpanel, kö; rapporterade tekniska tester inkl mock; Mac-resultat dokumenterade separat |
| #555/#556 | sammanslagna | Newtons 1.0-pilot, bevaras; figurpil och layout återanvänds i ny motor |
| #557/#559 | öppna | äldre konstruktörs- och övergångsbeslut; samordna vid rebase, 15/12-beslut har företräde. Ändra inte andra konstruktörers grenar |
Källor: root AGENTS, tillgängliga kurs-AGENTS (Fy2, Ma5), Newtonpilotens kod och dokumentation, #557:s konstruktörsstandard, publiceringsflöde, pedagogisk kravspecifikation, kunskaps-README, #554:s beräkningsbindning och PR-rapport, fellogg. Fy1/mato1c/Ma4 AGENTS på förväntade sökvägar gav 404; motsvarande kurskällor och fullständigare server-/grafikinventering återstår innan deras integration. Fy1:s lokala vetenskapliga didaktiska grund v2.5 §§4, 6, 9 och 11b.5–6 kontrollerade mot figur/matematik, tecken och tänketid. Originalfilmer/PDF och fullständig källgranskning ej gjorda här.

## Arkitektur och etapper
Elevwebbens befintliga lektionsmotor -> betrodd kurs/lektion/slide-ID + versionsfingeravtryck -> central hjälp (serverfri fallback) -> vid framtida godkänd drift tillfällig autentiserad fråga/kö -> lokal server från #554 -> godkänt källurval -> Qwen föreslår strukturerat pedagogiskt svar och tillåtna verktygsanrop -> SymPy, figur- och pedagogisk motor -> bind resultat till uppgift och godkänd metod -> kontrollerad presentationsmotor -> elev. Ingen rå AI-HTML/JS/SVG, inga generella verktygsbehörigheter.
- A: delinventering ovan, ingen merge ännu. Läs källor före kursintegration. Synka källor och figur-ID i samma PR som lektionsändring.
- B: första deterministiska figurmotor, se [figurer/README.md](figurer/README.md). Numerisk JSON, SVG och MathML genererade från samma data, fyra avgränsade typer. Newtons pilspets och figur/matematik-layout återanvända. Testhärva med reglage, kumulativa steg, reset. Inga ordinarie lektioner ändrade.
- C: återanvänd #554:s adapter och SymPy, bind frågans verifierade värden till både beräkning och figur. JAFLA-TECH-002 kvarstår: fri AI-text kan motsäga kontrollerad beräkning; avvisa eller ersätt osäker text med betrodda strukturerade svar, verifiera hela elevsvaret. Ej löst här.
- D: central integration, bevara originalavatar, hjälpval, placering och aktiv slide-koppling från Newton; minst en verklig lektion per kurs, ingen manuell massändring. Ej påbörjat.
- E: verklig modell och testbank, 1/5/10/20/30 samtidiga, svarstid, kvalitet, minne och återhämtning. Ingen sådan körning i denna gren.
- F: parallell kommun-/GDPR-granskning. G elevpilot först efter godkännande. H bildtolkning och vidare figurtyper senare.
 
## Test och godkännande
Första funktionsrevisionen 7ba5666e330ac9ee85c20e4b6250f72fa35234fe: 50 JS-assertioner exekverade i utvecklingsmiljön före commit. Därefter korrigerad etikettplacering, precision, subtraktion och integralordning; dessa behöver ny körning av incheckad modul. CI 49481004006 för c2332add976e2b2eead9d1598e14247522f34e6a: 9/9 jobb godkända (Node + Chromium/WebKit 390/768/1280/1920). Lektionsstandard och Jafla publication sync också gröna på den revisionen. Faktisk visuell inspektion av fyra Chromium 390-skärmbilder (parameter 4) fann för tätt placerade integralgränser och liten kraftgeometri. Teckenkonventionen för motriktade krafter krävde dessutom rättelse. Fix i 70648b0c589518d8084b331baa4757b6985a943c och regressioner i 3c813b12251cfe3bce31c9376bb43a13910d07f3 / dd4b1614ff4679dd8adc321bf2f49bfb9ce7f662. Fellogg JAFLA-FIG-001 och JAFLA-FIG-002, kvarstår öppna för omtest och granskning. Nya tester 54 assertions samt faktisk kontroll av gränsetiketter; aktuell körning ännu ej verifierad. Ingen verklig AI-modell, ämnesattest, pedagogisk attest, säkerhetsattest, elevdrift eller publicering. Ingen kommunal attest. Begränsat stöd redovisas i figurmotorns README.
 
## Nästa konkreta arbetsuppgift
Kontrollera CI på figur-PR, inspektera renderade skärmbilder (inte enbart DOM), åtgärda etiketter/överlapp, fullständiga mellanled och figurvärden. Därefter stabilt figur-ID, återanvänd lektionsgrafik och bind validerad figur till #554:s faktiska SymPy-/frågebindning med syntetiska fall. Samordna #551/#552/#553/#554/#557/#559 utan överskrivning. Inga godkännanden innan belägg.
