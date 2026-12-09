# Del 20 – Ma5 kapitel 2: MathML och fokus

Baslinje `c42aa9b2b0667cb2cff32f08b42cf3f9a05b40eb` (samordnad del 19, ännu inte mergad). 13 lektionssidor, 118 bilder. Uttryck jämförs mot befintlig tidigare lektionsversion, inte ny originalproduktion enligt avgränsningen i 22-delarsjournalen. Exakta källändringar i [ändringsjournal](mathml-del-20-andringar.json). 42 statiska notationsträffar konverterade. Samma befintliga lektionsmotor, målvärden, matematiska metoder, bokuppgifter och dolda facit. Fokus integrerat för kapitel 2 via gemensam Ma5-adapter, utan ändring av del 19:s adapterbeteende. Alla modeller och dynamiska textvärden, SVG/HTML-figurer, resterande notation, full testmatris och manuell bildgranskning återstår. Ej slutgodkänd, ej publicerad. Lärarbeslut: del 22 lämnas helt orörd, ingen merge innan separat publiceringsuppdrag.

| Lektion | Bilder | Konverteringar |
|---|---:|---:|
| ma5/kapitel-2/bevis/direkta/index.html | 8 | 0 |
| ma5/kapitel-2/bevis/indirekta/index.html | 9 | 2 |
| ma5/kapitel-2/bevis/induktion/exempel/index.html | 6 | 0 |
| ma5/kapitel-2/bevis/induktion/index.html | 9 | 27 |
| ma5/kapitel-2/delbarhet-och-primtal/index.html | 9 | 1 |
| ma5/kapitel-2/gemensamma-och-icke-gemensamma-faktorer/index.html | 9 | 1 |
| ma5/kapitel-2/kongruens-och-modulorakning/index.html | 12 | 0 |
| ma5/kapitel-2/talfoljder/aritmetiska/index.html | 8 | 2 |
| ma5/kapitel-2/talfoljder/geometriska/index.html | 11 | 1 |
| ma5/kapitel-2/talfoljder/inledning/index.html | 11 | 2 |
| ma5/kapitel-2/talfoljder/rekursionsformler/index.html | 9 | 6 |
| ma5/kapitel-2/talfoljder/tillampningar/index.html | 8 | 0 |
| ma5/kapitel-2/talsystem-med-olika-baser/index.html | 9 | 0 |

## Ny före/efter-verifiering
8 webbläsarkonfigurationer, exakt källjournal, semantisk text och modellgeometri, separat fokus AV/PÅ/visa alla, 5/20/100 % och oförändrad layout/bakgrund. Alla öppningsbara svar; verkliga interaktioner med primtalsval, käpphästar, klocka, Hanoi (1/3/5 brickor), induktionskedja och talföljdernas visningssteg; oberoende numeriska kontrollvärden. Tester måste passera innan någon färdigstatus. Ny matris körs efter commit; befintliga kapitelregressioner kvarstår.

## Dynamiska modeller och grafiskt fokus
Befintliga modeller räknar och uppdaterar exakt som tidigare. Ny avgränsad MathML-adapter formaterar faktiska modellvärden från DOM efter deras ordinarie uppdatering: P(n) med oförändrade visat/återstår-symboler, käpphästarnas tider, klockans cykel, Hanoi-brickor och drag, följdtermer och delsummor. Matematisk etikett återger exakt källtext. Grafikmarkeringar i HTML-modeller ger fokus på själva figuren; interaktiva Hanoi-knappar förblir fullt synliga enligt kontrollkravet. Gemensam fokusadapter känner igen ny modellåterkoppling och separata figurer. Två äldre testskript läser samma originalnotation via semantisk hjälpare. Ingen ny elevberäkning, inga modellvärden eller facit ändrade. Ny QA och visuellt belägg krävs.

## Första fulla körningens fel
48182555993 Chromium 390: 11/13 godkända. Induktionsfördjupningens yttre details innehåller endast fyra fortfarande stängda delbevis; inget elevfacit får öppnas där. Testet kräver nu synliga nästlade summary-kontroller i detta enda tillstånd och kontrollerar sedan att varje faktiskt öppnat delbevis är fullt synligt. Geometriska delsummevärden har CSSOM:s decimalavrundning; toleransen är 0,0001 procentenhet för summerade renderade segmentbredder, fortfarande oberoende exakt geometrisk formel, samtliga termer och faktisk kontroll av resultat. Ingen elevkod i denna commit. Ny QA krävs.

## Fördjupad notationskontroll
Ytterligare 90 exakta källuttryck konverterade, bland annat mängder, logiska symboler, talföljder, villkoret 0 < k < 1 och ekonomiska enheter. Äldre repetitionsregression jämför fortfarande samtliga ursprungliga beräkningsled; den nya inline-notationen k ≠ 1 kontrolleras separat. Planeringen (del 22) är orörd.


## Samordnad slutkontroll 2026-12-09

Den tidigare head `d56b7770855faf79e7fe9186d060d17bdb5ce458` är nu verifierad mot faktiska Actions-jobb: 8/8 PASS i 48185429325 (Chromium/WebKit i 390/768/1280/1920), samt Ma5:s tidigare talteori-, mängdlära-, bevis-, talföljds- och pilotregressioner. 132 statiska källnotationer (42 + 90), 13 lektionssidor och 118 bilder. Tidigare dokumenterad mobilinspektion finns i PR #475. Integrerar därefter del 19:s riktade fokusfix och förstärkta regression utan att ersätta kapitel 2:s dynamiska modelladapter, lektionsfiler eller källjournal. Ny integrerad QA krävs före publicering. Del 22 orörd.


## Slutpublicering 2026-12-09

Lärarbeslut: original-PDF:er fanns lokalt vid skapandet; i denna avgränsade MathML- och fokusgranskning jämförs befintlig webblektion före/efter. Metod och innehåll får inte ändras. Ingen ny fullständig originalgranskning påstås. 13/13 lektionssidor och 118 bilder, 8/8 testmatris [48233745973](https://github.com/jacobflinder/Lektioner/actions/runs/48233745973), alla klassrumsmobilbilder inspekterade i översikt och riktade öppnade lösningar. PR #475 mergad i publiceringsordning, merge `9100714ebfd9286f610d5eb68da2111c175b9666`. Gemensam slutlig Pages-byteverifiering [48239868049](https://github.com/jacobflinder/Lektioner/actions/runs/48239868049) PASS på `8448301d05dbabd0b7a741735f421f1066515436`: 52/52 filer, alla 33 Ma5-sidor och 19 lokala beroenden. Fysisk Spotlight 2 och klassrumsprövning separat; del 22 orörd.
