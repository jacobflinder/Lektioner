# Del 22B – Ma4 kursplanering

Baslinje `adcf33f2fc9dac4b551ce01b3267c808dc075ce6`. Inledande statisk inventering: 567 befintliga math-element, 175 data-rep-formula, 38 SVG, 90 details. Matematik i löptext, rubriker, givna värden, enheter, figurer och beräkningssteg måste granskas separat. Första riktade rättningen: 102 exakta textnoder, 296 explicita matematikspann till native MathML. Oförändrade ord, tal, uttryck, villkor, metoder, uppgifter, datum och länkar; exakt före/efter-ledger. Ingen konvertering av vanlig prosatext. Inline-CSS endast för nya markerade uttryck; befintlig blockmatematik lämnas oförändrad. Kvarstår: fullständigt test av nya uttrycks semantik och layout, genomgång av resterande textnoder, befintliga 175 data-rep-formula inklusive operatornamn och bråk, liggande stolen, SVG-etiketter, NP-kopior samt visuell kontroll, regressionsmatris och faktisk publicering. Ej slutgodkänd, ej publicerad. Del 22A har publicerats och byteverifierats separat.

Ej träffade textnoder (ingen gissad ersättning):
- Sätt f(x) = cos x. Använd samma differenskvot och additionsformeln för cosinus. Här är x och h i radianer.

## Andra riktade rättningen
Liggande stolens samtliga 21 synliga icke-tomma celler får native MathML utan att tabellceller, kolumner, operationer eller rader förändras. Vinkeltabellens rad- och kolumnrubriker konverteras. Två återstående prosastycken konverteras med exakt källtext. Totalt 133 journalförda textnoder och 334 explicita spann. Den visuella tabellgeometrin måste verifieras; ingen slutgodkänd status.

## Första renderade kontrollen
Ny 8-delad testmatris jämför samtliga 77 ursprungliga repetitionspunkter, 8 kombinationsuppgifter och 77 NP-kopior mot låst föreversion (162 öppnade tillstånd per miljö). Verifierar semantisk text, beräkningsled, länkar, tabellstruktur, SVG-geometri, nya MathML-spannens tokenföljd, aritet och layout. Tidigare testsele läser korrekt även MathML i summary, utan att förväxla rubrikmatematik med öppnat svar. Matrisen måste faktiskt passera. SVG-etiketter och befintlig dynamisk MathML återstår; del 22B fortfarande ej slutgodkänd.

## SVG och tidigare MathML
73 gradtal i befintliga mn-noder delas i tal + gradsymbol, 1 sammansatta enhetsuttryck får native bråk/potens. Sju uttryck i den äldre formelrenderingen får explicita operatornamn och derivataprimer utan att ändra källformeln. 100 granskade distinkta matematiska etiketter (331 förekomster) återges genom MathML-overlay; sex vanliga förklarande etiketter förblir text. Originalets SVG-text, koordinater, kurvor och färger bevaras som jämförelsebaslinje. NP-kopior bygger egna synliga etiketter. Ny QA kontrollerar att alla avsedda etiketter faktiskt renderas och stannar i SVG. Om en etikett inte kan visas läsbart lämnas originalet synligt och QA flaggar bristen. Inte slutgodkänt före faktisk visuell och funktionell kontroll.

### Regression efter figurkonvertering
Chromium 390/768/1280/1920 godkända i körning 48246451567. WebKit flaggade två längre uttryck i rotationsvolymbilden (r=f(x), f(x)=3−x). Etikettboxarna får extra bredd med oförändrad ankare/figurkoordinat och fortsatt kontroll mot SVG:s gränser. Ny kontroll krävs före publicering.

### Visuell kontroll i WebKit
Alla åtta jobb i 48247028930 godkända efter etikettbreddsrättningen; ordinarie repetitionsregression också godkänd. Den faktiska mobilbilden visade däremot att CSS-värdet `inline math` gav egna rader för inline-formler i WebKit. Rättat till `inline-block`, med explicit kontroll av både beräknat display-värde och radgeometrin i rotationsvolymens mening. Ny matris samt visuell kontroll krävs. Ingen ändring av ämnesinnehållet.

## Slutstatus 2026-12-09
Publicerad [#478](https://github.com/jacobflinder/Lektioner/pull/478), merge `6ffebe56704f8fc75f3095326647df364dd976bb`. Slutlig [matris](https://github.com/jacobflinder/Lektioner/actions/runs/48249063874) 8/8, 1296 före/efter-jämförelser; [repetition](https://github.com/jacobflinder/Lektioner/actions/runs/48249063942) grön; [exakt live](https://github.com/jacobflinder/Lektioner/actions/runs/48250726121) 8/8. Slutliga mobil- och desktopbilder i WebKit och Chromium kontrollerade. Orange radieetikett i rotationsbilden ligger nära den ursprungliga sneda linjen men är läsbar; ursprunglig geometri bevarad. Tidigare WebKit-avvikelse rättad. 334 inline-uttryck, 73 gradtal, en enhet, sju dynamiska formelrättningar, 331 etikettförekomster. Ingen ändring av metod/innehåll.
