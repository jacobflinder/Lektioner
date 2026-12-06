# Del 1 – Fy2 kapitel 4: MathML
Status 2026-12-06: fyra lektioner mergade och publicerade, del 1 ännu inte färdig. Statisk inventering enligt faktiskt länkade lektioner. Varje feltyp nedan är en startpunkt, inte en uttömmande lista. Öppna alla bilder, svar och reglage i browser-QA. Kontrollera alla tillhörande JS-filer och källkartor.

| Lektion (slug) | Tidigare identifierade fel/kontrollpunkter | Status |
|---|---|---|
| elektromagnetiska-vagor | Enheter, beräkningar delvis utanför MathML, modellvärden | Inventerad |
| interferens-spalt-gitter | Vägskillnad, interferensvillkor, dynamiska värden och index | Inventerad |
| diffraktion | Ordningsnummer och dynamiskt beräknade minimilägen | Inventerad |
| cd-laboration | Vägskillnad, våglängd, destruktiv interferens | Inventerad |
| brytningslagen | Brytningslag, n=c/v, dynamisk modell | Mergad #427; 11/11 QA och live-sajttest godkända |
| raknestuga-v7-v8 | Ingen tydlig första träff; kontrollera elevtext och material | Inventerad |
| veckokoll-vagegenskaper | Ingen tydlig första träff; bevara bedömningssekretess | Inventerad |
| andra-chansen-em-vagor | Ingen tydlig första träff; bevara bedömningssekretess | Inventerad |
| temperaturstralning | Planck, Stefan–Boltzmann, Wien, index, enheter och modellvärden | Mergad #425, 11/11 QA gröna; fyra format visuellt granskade; live-PASS 390/1280 |
| fotoelektrisk-effekt | Energiekvationer, tröskelfrekvens, utträdesarbete | Mergad #427; 11/11 QA och live-sajttest godkända |
| compton-parbildning-annihilation | Fotonenergi, rörelsemängd, massa–energi | Typografirättning, QA återstår |
| veckokoll-fotoeffekt | Formler, index, energi; bevara bedömningssekretess | Inventerad |
| rontgen | Energisamband, minsta våglängd, spänning | Typografirättning, QA återstår |
| partiklars-vagegenskaper | de Broglie, rörelsemängd | Mergad #427; 11/11 QA och live-sajttest godkända |
| atomens-elektronstruktur | Kvanttal, energinivåer och enheter | Typografirättning, QA återstår |
| kvanttal-pauliprincipen | Kvanttal, underskal, elektronnotation | Typografirättning, QA återstår |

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
