# Del 1 – Fy2 kapitel 4: MathML
Status 2026-12-06: 16/16 typografikontrollerade, 13 rättade och publicerade, tre utan matematisk notation. Chromium-QA och senaste livekontroll godkända. WebKit separat i del 22. Detta är inte ny fullständig originalgranskning.

| Lektion (slug) | Tidigare identifierade fel/kontrollpunkter | Status |
|---|---|---|
| elektromagnetiska-vagor | Enheter, beräkningar delvis utanför MathML, modellvärden | #432 mergad, PR/postmerge QA och live gröna |
| interferens-spalt-gitter | Vägskillnad, interferensvillkor, dynamiska värden och index | #431 mergad, PR/postmerge QA och live gröna |
| diffraktion | Ordningsnummer och dynamiskt beräknade minimilägen | #430 mergad, PR/postmerge QA och live gröna |
| cd-laboration | Vägskillnad, våglängd, destruktiv interferens | #429 mergad, PR/postmerge QA och live gröna |
| brytningslagen | Brytningslag, n=c/v, dynamisk modell | Mergad #427; 11/11 QA och live-sajttest godkända |
| raknestuga-v7-v8 | Ingen tydlig första träff; kontrollera elevtext och material | Ingen matematisk notation; support-QA och live gröna |
| veckokoll-vagegenskaper | Ingen tydlig första träff; bevara bedömningssekretess | Ingen matematisk notation; support-QA och live gröna |
| andra-chansen-em-vagor | Ingen tydlig första träff; bevara bedömningssekretess | Ingen matematisk notation; support-QA och live gröna |
| temperaturstralning | Planck, Stefan–Boltzmann, Wien, index, enheter och modellvärden | Mergad #425, 11/11 QA gröna; fyra format visuellt granskade; live-PASS 390/1280 |
| fotoelektrisk-effekt | Energiekvationer, tröskelfrekvens, utträdesarbete | Mergad #427; 11/11 QA och live-sajttest godkända |
| compton-parbildning-annihilation | Fotonenergi, rörelsemängd, massa–energi | #428 mergad, PR-QA och live gröna |
| veckokoll-fotoeffekt | Formler, index, energi; bevara bedömningssekretess | #429 mergad, PR/postmerge QA och live gröna |
| rontgen | Energisamband, minsta våglängd, spänning | #428 mergad, PR-QA grön; senare livejobb gröna |
| partiklars-vagegenskaper | de Broglie, rörelsemängd | Mergad #427; 11/11 QA och live-sajttest godkända |
| atomens-elektronstruktur | Kvanttal, energinivåer och enheter | #428 mergad, PR-QA och live gröna |
| kvanttal-pauliprincipen | Kvanttal, underskal, elektronnotation | #428 mergad, PR-QA och live gröna |

## Första rättningsutkastet: temperaturstrålning
Filer: fy2/kapitel-4/temperaturstralning/index.html, _shared/models.js (enbart temperaturmodellen och dess beskrivning), qa/concept-browser.cjs (enbart temperaturgrenen).
Källkarta för typografireparationen mot befintlig webblektion (inte ett nytt lektionsinnehåll):
- Bild 1 startfråga, 2 mål: bevarade; målets fotonformel får MathML.
- Bild 3 PhET-demo: bevarad länk, frågan om våglängden vid max får index.
- Bild 4 Plancks kvanta: bevarad text, 0 K samt tre separata ekvationer blir native MathML.
- Bild 5 observation: bevarad aktivitet; T sätts som variabel.
- Bild 6 Stefan–Boltzmann: bevarade definitioner, konstant 5,67·10^-8, enheter och båda kvotstegen; riktiga bråk och exponenter.
- Bild 7 Wien: bevarad konstant 2,90·10^-3, båda formlerna och frågor/svar; riktiga index, exponenter och bråk.
- Bild 8 modell: samma Planckprofil, reglage 3000–7000 K, konstant 2,898·10^-3, beräkningsalgoritm och facit efter klick; modellerad graf får tre MathML-etiketter, reglage och svar MathML. Observera att den fasta förlagans 2,90 och modellens 2,898 är oförändrade.
- Bild 9 jämförelse, 10 bokarbete/Socrative, 11 slutkontroll: bevarade; K, symboler och fotonenergi sätts i MathML. Ingen ändring av uppgiftsnummer eller Socrative-kod.

Nytt regressionsutkast: befintlig QA behåller antal bilder, navigation, tänketid, dimensioner, screenshots, övriga fysiktester. För temperaturmodellen kontrolleras 3000, 4500, 6000 och 7000 K (966, 644, 483 och 414 nm), faktiska MathML-noder, grafetiketter, reglage samt råa textnoder. Bekräfta att browser-testet fungerar; det är inte körverifierat än. Kontrollera native MathML med foreignObject visuellt i Chromium och WebKit på alla storlekar. Kontrollera oförändrat innehåll mot original/källkarta innan publicering. Original-PDF/film för temperaturstrålning har inte hämtats i denna typografiomgång; detta hindrar slutgodkännande enligt AGENTS.md.

Nästa steg: öppna PR och kontrollera Actions för exakta commit. Utred eventuella testfel utan att sänka kraven. Hämta original och jämför. Fortsätt med resterande lektioner i tabellen och dokumentera per lektion före/efter, test, källstatus och publiceringsstatus. Gör inte del 1 klar innan alla 16 sidor har verifierats.

## Fortsättning 2026-12-06
Temperaturstrålning: #425 mergad 1186672bbdb8df0a661485af6e85ea544114ac0e; tidigare verifierad KALLKARTA.md jämförd. Alla 11 PR-jobb gröna, run 47698279820, 76 skärmdumpar i fyra format visuellt kontrollerade. Original-PDF/film ej återöppnad; avgränsad typografireparation, inte ny källgodkänning av hela lektionen. Publicerad temperaturlektion PASS vid 390 och 1280 i run 47698567765; hela sajttestet föll på separat HTTP 503 i Fy1 aktivitet-och-halveringstid. 

Brytningslagen, fotoelektrisk effekt, partiklars vågegenskaper: befintliga KALLKARTA.md kontrollerade. Explicit native MathML i formler, inline, modellresultat och relevanta grafetiketter, bevarade beräkningsalgoritmer. Kompletterade befintliga tester utan att ta bort fysikaliska kontroller. Arbetsgren qa/mathml-fy2-kap4-brytning-foto-materie; QA och skärmdumpar återstår, inte publicerade. Kontrollera alla tillstånd, särskilt nollvinkel, fotoeffektens tröskel och våglängd mot fart.

## Nästa atomfysikgrupp
#427 mergad d0b3e479c05a70a5d57442b0524be3df9682c4ce; 12/12 efter merge, inklusive live 47699836778. Fy1:s tidigare 503 återkom inte i den godkända körningen.
Compton: energibalans, vektorpilar, partikelnotation, vilomassa, dynamisk spridningsenergi. Röntgen: gränsvåglängd, hela 33 kV-kedjan, vilomassaenergi, modell och spektrum. Bohr: nivåindex, samtliga Balmerled, nivåfigurer och modell. Pauli: kvanttal, underskal, bråk och spinndiagram. Alla tal, fysikaliska samband, bokuppgifter, demonstrationer, Socrative och navigeringsordning bevaras; nivåfigurens avskiljande punkt ersätts med kolon så att den inte läses som multiplikation. Källkartor jämförda; original-PDF/filmer ej återfunna vid filsökning. Avgränsad typografireparation, inte full källomgranskning. Chromium QA och visuell kontroll återstår; WebKit separat.

Visuell kontroll av första #428-artefakter fann två för breda Balmerled på mobil. Delade vid befintliga =/≈ med flexrad som bryts vid behov; samtliga termer bevarade. Etiketterna (väte)/(emission) återförda intill sambanden. Röntgenfigurens avklippta fotonetikett högerjusterad. Ny kontroll av synlig MathML mot svarsrutans faktiska gränser efter öppning/reglage; dessutom andra svarsknappen i röntgen. Ny QA krävs före merge.


#428 mergad 24ae8568fd26e8ee8c1f6941392bd2dbf3a50eee; 11/11 QA gröna, granskade renderade bilder vid 390/768/1280/1920. Livekontroll 47701040290. Nästa: CD-laboration (variabler, mått, figurer, del B med riktiga bråk) och Veckokoll fotoeffekt (generell efterrepetition, formler och grafnotation). Befintliga källkartor jämförda. En specifik hänvisning till en uppgifts graf ersätts med generellt undervisat grafresonemang för att undvika förhandsledtråd; inga provuppgifter/facit publiceras. Räknestuga, EM-veckokoll och Andra chansen: läst samtliga fem bilder per sida, inga matematiska uttryck utanför vanlig löpande text med endast sid-/uppgiftsnummer. Gemensam support-QA utökad. Ej publicerad ny grupp.


## Slutstatus för del 1, 2026-12-06
Lärarbeslut: ren MathML-korrigering av befintligt källgranskat elevmaterial. Ingen ny originalgranskning krävs. Äldre statusnoteringar ovan är historik. #429: 129e2fc4f4bcc70c827c31783371a28baf2076cd, live 47701468294. #430 Diffraktion: b6609b7b5a6710735fdfa4d45bf8ffc0de761275, PR 47705158848/47705158855, live 47705415490, visuell kontroll 56 bilder i fyra format, 79 MathML-element och mätfigurer/reglage. #431 Interferens: 0e8403d43d75c906573a4714eb7ca0eaf308d778, PR 47705568574, postmerge 47706010935, live 47706010893, 114 MathML-element; båda beräkningskedjor och modell kontrollerade. #432 EM-vågor: 2bcc5eb7f5ed191b4e6b7811aa6e4aeba4813caa, PR 47705970928, postmerge 47706227954 och live 47706227959 samtliga gröna; fyra format visuellt granskade (artefakt 16010968451). Projektorbild 4:s vertikala spill rättat, inga testkrav sänkta. 112 MathML-element; samtliga modeller och lösningskedjor bevarade. Inga ändrade Socrative-koder eller uppgiftsnummer. Tidigare tillfälliga HTTP 503 återkom inte i senare gröna livejobb. Separat WebKit-verifiering kvar i del 22.
