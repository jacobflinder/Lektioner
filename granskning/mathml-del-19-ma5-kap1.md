# Del 19 – Ma5 kapitel 1: pågående MathML- och fokusgranskning

Baslinje `bd49046fbfea053dbe9ef49a67e0d4bc6e653493`. Tio befintliga lektioner, 90 bilder. Samma befintliga motor (Ma4 kapitel 1 lesson.js), två använder practice.js, tre använder mängdlära.js; lokala modellscript oförändrade. Lådprincipen tidigare fokus-pilot, nu samma pedagogiska gruppering som resten av kapitlet. Nio nya fokusanslutningar, 20 % standard i gemensam motor. Kapitelopt-in återanvänder Ma4:s naturliga grupper med särskilt bevarade Ma5-modeller (.ma5-grid, .pascal).

## Första källkodsgranskning och konkreta rättningar
- introduktion: 6 bilder; 0 utvalda uttryck konverterade till native MathML.
- ladprincipen: 7 bilder; 5 utvalda uttryck konverterade till native MathML.
- multiplikations-och-additionsprincipen: 9 bilder; 2 utvalda uttryck konverterade till native MathML.
- permutationer: 10 bilder; 9 utvalda uttryck konverterade till native MathML.
- kombinationer: 10 bilder; 6 utvalda uttryck konverterade till native MathML.
- kombinatorik-och-sannolikhetslara: 11 bilder; 2 utvalda uttryck konverterade till native MathML.
- binomialsatsen: 9 bilder; 25 utvalda uttryck konverterade till native MathML.
- mangder-grundbegrepp: 10 bilder; 0 utvalda uttryck konverterade till native MathML.
- mangdoperatorer: 9 bilder; 2 utvalda uttryck konverterade till native MathML.
- venndiagram: 9 bilder; 0 utvalda uttryck konverterade till native MathML.

Totalt 51 statiska konverteringar; faktorial, potenser, binomialkoefficienter, villkor, kardinalitet och lådprincipens hela 10=n·k+1. Ingen ny metod, inget nytt facit. Exakt infognings-/ersättningsjournal. Gamla beräkningssteg, figurer, aktiviteter, uppgifter, källtext och kontrollmotorer bevaras utom avsiktlig typografi. Text för inmatning i Desmos/GeoGebra har avsiktligt lämnats som skrivbar syntax. Inte fullständigt granskad: kvarvarande löptext, matematisk notation i rubriker/navigering, SVG-etiketter, dynamiska Pascal- och andra modelltexter, mängdrepresentationer och fokusblock måste inspekteras. Ej fullständig original-PDF-/filmgranskning, inte slutgodkänd ämnesgranskning. Källunderlaget för fullständig originalkontroll saknas i denna genomgång. Full före/efter, samtliga interaktioner, klassrumsvyer, visuell kontroll och faktisk publicering återstår. Del 17 och 18 måste vara verifierat publicerade före del 19. Fysisk Spotlight 2 provas separat.

## Ny före/efter-testmatris
8 jobb Chromium/WebKit × fyra storlekar. Exakt källjournal, semantisk text och kontrollstatus, geometri, synlig matematik, fokusblock, native details, upptäckta modellknappar och formulär, arbets- och klassrumsvyer. Sparar renderade före/efter och öppnade svar i alla fyra storlekar. Testselen är ny och ännu ej verifierad. Modellspecifika oberoende numeriska assertioner, jump-link, full reglage-/sparinställningskontroll och manuell bildgranskning återstår; befintlig QA ersätts inte.

## Andra riktade rättningen
Lådprincipen: båda måtten 2 m i kvadraten renderas som native MathML med upprätt enhet. Sannolikhet: träddiagrammets sex ½ ersätts visuellt av riktiga MathML-bråk i SVG foreignObject; ursprungliga textankare och geometri bevaras för kontroll. Mängdoperatorer: snitt/union/differens tillsammans med listade serienamn (upprätt mtext, radbrytning mellan element). Binomialsatsen: (a+b)^n och b^k i löptext samt Pascals dynamiska radnummer, tal och status blir MathML. Befintliga modellvärden och interaktioner bevaras, exakta ändringar i ledger. Ny körning krävs, SVG-geometri och synliga MathML-mått kontrolleras. Ingen slutgodkänd visuell granskning.

## Kontroll av verkligt tillgängliga original-PDF:er och testtäckning
Biblioteket innehåller aktuella NaTe23-PDF:er för de sju kombinatoriklektionerna; första sidan i varje har lästs och jämförts mot den nya webbkoden. Intro: Q7ZET1 och genomgång 3365 bevarade. Lådprincipen 1101–1113, Multiplikations- och additionsprincipen 1114–1128, Permutationer 1129–1143, Kombinationer 1144–1155, Kombinatorik och sannolikhetslära 1156–1165 och 1166–1174, Binomialsatsen 1183–1194 matchar. Binomialsatsens PDF innehåller även punkt 0 Fredagssmys (YouTube McfjfIMxSAY), som inte finns i befintlig webblektion. Avsikten/innehållet är ännu ej verifierat; ingen film tillagd automatiskt i den typografiska rättningen. Full PDF-/filmgranskning av alla originalmoment återstår; tre mängdlära-PDF:er hittades inte vid bibliotekssökning. Detta ersätter tidigare uppgift om helt saknat originalunderlag. Första matrisen på b5e50b0 har två godkända storleksjobb (Chromium 1920, WebKit 768). Senaste elevversion d86f5ff väntar på QA. Testtäckning förstärkt så modeller inuti öppningsbara svar verkligen körs, även nästlade details. Tillagda oberoende numeriska assertioner för 24 klädutfall och Pascals koefficienter/positioner. Ingen elevkod ändrad i denna commit. Ny verifiering krävs.

## Mobil klassrumsvy – Binomialsatsen bild 6
734916c: Chromium 768/1280/1920 och WebKit 1920 gröna. Chromium 390 passerar nio lektioner men i binomialsatsen bild 6 sticker den sista parentesen i den utvecklade produkten ut till x=429 px i klassrumsvyn. Bevarar exakt vänsterled, likhetstecken och alla fem faktorer; radbrytning möjlig vid likhetstecknet, högerledets typografi anpassas med minst 16 px. Samma semantiska etikett och exakt källjournal. Ingen lösning avslöjas, ingen metod ändrad. Ny visuell kontroll och full matris krävs. Övriga WebKit-jobb avbrutna, inte godkända.

## WebKit mobil, öppnad första lösningen på bild 6
7e6fa90: Chromium 390 passerar alla tio lektioner. WebKit 390 passerar nio; i Binomialsatsen bild 6 när metod 1 öppnas hamnar de två sista glyferna y² utanför 390 px. Det redan befintliga beräkningsledet delas vid sina tre ursprungliga likhetstecken till tre separata, fullständigt läsbara MathML-rader. Exakt samma tokenföljd, samtliga mellanled och samma öppningsbara svar; ingen ny metod eller förenkling. Källjournal uppdaterad och ny QA krävs.

## Integrering inför publiceringsordning 17 → 18 → 19
4d42c2a: 8/8 före/efter-jobb godkända i 48104502862, mängdlära PR-QA 48104515374 och talteori/pilot push-QA gröna. Del 19 staplas på del 18:s verifieringsgren d5753c0. Enda överlappande fil mot gemensam bas är gemensamt/fokuslage.js. Tre Ma5-specifika ändringar appliceras ordagrant på del 18:s motor, så att del 17 och 18 inte skrivs över. Alla tio Ma5 HTML-filer, källjournal och testsele bevaras med identiska blob-SHA. Ny integrerad QA krävs. Detta är inte publicering; PR #474 får inte mergas före verifierad publicering av #473. Fullständig manuell bildgranskning återstår.

## Avgränsad reståtgärd före publicering
Renderad inventering i 48139617603 (8/8 godkända) visar kvarvarande statiska uttryck i de granskade lektionerna. Native MathML för 0! = 1 och binomialpotens i rubriker, kontrollvärde 540, n/k-definitioner och symbollegender för klädval/Venn. Rubrikernas exakta ursprungliga navigeringsetiketter behålls via data-menu-title och jämförs i QA. Den avsedda Desmos-inmatningen 9!/(9−3)! behålls som skrivbar kod; verbala förklaringen Snitt = båda. Union = minst en. är prosa, inte en beräkning. Samtliga exakta ändringar i källjournalen. [["permutationer",1],["binomialsatsen",1],["kombinationer",1],["kombinatorik-och-sannolikhetslara",2],["multiplikations-och-additionsprincipen",3],["venndiagram",3]]. Ny QA krävs. Ingen förändring av lösningsmetod, uppgifter, återkoppling eller publiceringsordning.

## Verifierad Ma5-version och uppdaterad integration
83da1d2: samtliga åtta matrisjobb 48145675400 samt samtliga tre Ma5-regressioner 48145675356, 48145675424 och 48145675590 godkända. Alla tio Ma5 HTML-filer, fokusmotor, källjournal och testsele är byteidentiska när 18 senare rättningar i del 18 integreras från 41fd0a5. Inga överlappande filer i de två ändringsmängderna mot d5753c0. Del 19 är ännu inte publicerad; inväntar verifierad del 18 och visuell slutkontroll.

## Samordnad slutkontroll
Del 18:s två senare, avgränsade CSS-rättningar och dess journal är integrerade byteidentiskt från 922bf65. Ingen Ma5-elevfil, fokusmotor eller Ma5-test ändrad. Publiceringsordning oförändrad.

## Integrering av de senaste avgränsade Ma4-rättningarna
4ba6287 har 8/8 före/efter-jobb 48153511109 och samtliga push/PR-regressioner gröna. De fem senare Ma4-filerna från 7bd18c5 integreras byteidentiskt, utan överlapp mot Ma5-ändringarna. Alla Ma5-elevfiler, fokusmotor och testsele är oförändrade. Ingen del 19-publicering före del 18. Ny integrerad kontroll krävs.


## Verifiering och riktad fokusåtgärd 2026-12-09

Del 18:s faktiska publicerade webbplats verifierad i 48172586490. Del 19:s samordnade head `c42aa9b2b0667cb2cff32f08b42cf3f9a05b40eb` har 8/8 PASS i 48171975839; diff mot main omfattar endast del 19 och dess gemensamma fokusintegration. Chromium 390-artefakt 16222367908 har inspekterats via mobilöversikter i klassrumsvy för alla 90 bilder. Ny konkret brist i fokusmotorn identifierad vid kodgranskning: Ma5 kapitel 1:s redan synliga `.practice-status` följdes inte vid ändrad återkoppling. Efter manuell nedtoning av föregående svar kunde nästa ändrade svar förbli nedtonat. Inkluderar Ma5 kapitel 1 i befintlig återkopplingsdetektor; ingen ändrad elevmatematik, svarstext, lektionsfil eller modell. Regression provar fel → manuellt nedtonad återkoppling → rätt → manuellt nedtonad återkoppling → fel, i mus- och touchkonfigurationer. Ny matris krävs. Full visuell inspektion av alla återkopplingslägen och storlekar återstår; originalunderlag för mängdläran har ännu inte återfunnits och binomialsatsens äldre Fredagssmys-punkt är inte verifierad. Del 22 orörd.

- 2026-12-09: Mobilinspektionen visade att HTML/CSS-ritade mängdfigurer inte tonades ned tillsammans med sina etiketter. Fokusmotorn känner nu igen Venn-, delmängds-, mängdrings- och hårfigurer i Ma5 kapitel 1; nya visade Vennregioner aktiverar tillhörande figur. Utökad QA kontrollerar figurens faktiska opacitet och nyvisade regioner. Inget lektionsinnehåll eller originalmetod ändrat. Ny testmatris krävs före publicering.


## Slutpublicering 2026-12-09

Lärarbeslut: original-PDF:er fanns lokalt vid skapandet; i denna avgränsade MathML- och fokusgranskning jämförs befintlig webblektion före/efter. Metod och innehåll får inte ändras. Ingen ny fullständig originalgranskning påstås. 10/10 lektionssidor och 90 bilder, 8/8 testmatris [48233730931](https://github.com/jacobflinder/Lektioner/actions/runs/48233730931), alla klassrumsmobilbilder inspekterade i översikt och riktade öppnade lösningar. PR #474 mergad i publiceringsordning, merge `303df4133e0e1c469d02c4c107e69a2c3bd9c7d8`. Gemensam slutlig Pages-byteverifiering [48239868049](https://github.com/jacobflinder/Lektioner/actions/runs/48239868049) PASS på `8448301d05dbabd0b7a741735f421f1066515436`: 52/52 filer, alla 33 Ma5-sidor och 19 lokala beroenden. Fysisk Spotlight 2 och klassrumsprövning separat; del 22 orörd.
