# Del 21 – Ma5 kapitel 3–4: MathML och fokus

Baslinje `444d8faef261de2f2d02cc02a4f61fc3fca08fd1` (samordnad del 20, ännu ej mergad). 10 lektionssidor, 94 bilder. 43 statiska notationsträffar konverterade enligt [exakt ändringsjournal](mathml-del-21-andringar.json). Samma befintliga lektionsmotor, grafmotorer, värden, lösningsmetoder, bokuppgifter och dolda facit. Fokus integrerat genom kapitel 3–4-adaptern. Kvarstår dynamiska grafvärden, figurers notation, testmatris och manuell visuell kontroll. Ej slutgodkänd, ej publicerad. Del 22 orörd; ingen merge före särskilt publiceringsuppdrag.

| Lektion | Bilder | Konverteringar |
|---|---:|---:|
| ma5/kapitel-3/implicit-derivering/index.html | 11 | 3 |
| ma5/kapitel-3/partiell-integration/index.html | 11 | 2 |
| ma5/kapitel-3/repetition/index.html | 9 | 1 |
| ma5/kapitel-3/substitution/index.html | 9 | 2 |
| ma5/kapitel-4/homogena-andra-ordningen/index.html | 10 | 7 |
| ma5/kapitel-4/homogena-forsta-ordningen/index.html | 8 | 8 |
| ma5/kapitel-4/inhomogena-andra-ordningen/index.html | 9 | 8 |
| ma5/kapitel-4/inhomogena-forsta-ordningen/index.html | 9 | 2 |
| ma5/kapitel-4/primitiva-funktioner/index.html | 9 | 6 |
| ma5/kapitel-4/verifiering/index.html | 9 | 4 |

## Ny före/efter-verifiering
8 webbläsarkonfigurationer, exakt källjournal, semantisk text och modellgeometri, separat fokus AV/PÅ/visa alla, 5/20/100 % och oförändrad layout/bakgrund. Öppnar och stänger alla originalfacit. Samtliga reglage min/mitt/max och reset i derivata- och differentialekvationsmodeller, oberoende kontroll av sekantlutning, startvärden och 5 grafpunkter i alla sju differentialekvationsmodeller. Befintliga kapitelregressioner kvarstår. Ingen färdigstatus före verifiering.

## Första renderade kontrollen och konkreta rättningar
48182671606 Chromium 390: samtliga tio godkända. WebKit 390: åtta godkända, två faktiska layoutfel. Artefakt 16228670809 inspekterad. Implicit derivering bild 6: sista min i volymtillväxtens enhetskedja går till x=394. Dela endast den befintliga enhetskedjan vid likhetstecknen, samma matematik, upprätta enheter och mellanrum. Partiell integration bild 2: produktregeln i klassrumsvyn ger dokumentbredd 406 px; endast den befintliga formeln får läsbar mobiltypografi 16–18 px. Ingen metod eller facit ändrad. Ny kontroll krävs.

## Modellnotation och integration
Del 20:s senaste adapter och tester från 4aef0e0 införs byteidentiskt genom mergecommit. Derivata-/differentialekvationsmodellerna behåller sin befintliga beräkningsmotor; nya MathML-noder skapas från de befintliga faktiska modellvärdena, inklusive sekantens lutning och startvärden. SVG:s ursprungliga etiketter och koordinater bevaras; synlig etikett är native MathML foreignObject vid exakt ursprungsposition. Test av synlig glyph och faktisk containment i figuren; äldre numeriska förväntningar kvar via semantisk hjälpare. Ingen ny elevberäkning. Visuell inspektion och omtest krävs. Ingen publicering.

## Fördjupad notationskontroll och WebKit
Ytterligare 38 källuttryck konverterade, bland annat produktnotation, trigonometriska funktioner, differentialer och enheter. I WebKit blev etiketten −22.25 bredare som MathML än som SVG-text i homogena-andra-ordningen, bild 8. Grafetikettens placering och vid behov storlek anpassas nu till den befintliga axelmarginalen. Kurvans koordinater, axelvärden och beräkningar är oförändrade. Del 20:s senaste källrättningar är integrerade. Ingen publicering.

## Språklig slutkontroll
Åtta förekomster av det svenska pronomenet du återställda till vanlig text i substitution. Fem matematiska förekomster av differentialen du behålls som MathML, samt de sammansatta differentialuttrycken. Ingen ändring av text eller lösningsmetod. Netto 73 statiska konverteringar i del 21.


## Samordnad slutkontroll 2026-12-09

Den tidigare head `59e03ebb2d1ebad4c127615033f0defb7afe65d3` är verifierad mot faktiska Actions-jobb: 8/8 PASS i 48186927182 (Chromium/WebKit i 390/768/1280/1920), samt befintliga Ma5-regressioner. 10 lektionssidor, 94 bilder, 73 statiska källnotationer efter språklig slutkontroll. Integrerar därefter del 20 med del 19:s riktade fokusfix och förstärkta regression. Alla del 21:s lektionsfiler, grafberäkningar, modelladapter och källjournal bevaras byteidentiskt. Ny integrerad QA krävs före publicering. Del 22 orörd.
