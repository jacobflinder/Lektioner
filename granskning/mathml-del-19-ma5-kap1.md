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
